import {
  findHexagramByTrigrams,
  linesToTrigramNumber,
  TRIGRAMS,
} from "@/data/iching-hexagrams";
import { describeTiYongRelation } from "@/lib/five-elements";
import type { EarthlyBranchIndex } from "@/types/divination";
import type { MaiHoaResult, TrigramNumber } from "@/types/iching";

export type MaiHoaVariant = "thieu-khang-tiet" | "viet-dich";

function modTrigram(value: number, variant: MaiHoaVariant): TrigramNumber {
  const rem = (((value - 1) % 8) + 8) % 8;
  const raw = (rem + 1) as TrigramNumber;
  if (variant === "viet-dich") {
    // Mai Hoa Việt Dịch: 4 = Tốn (index 5 trong TRIGRAMS), 5 = Chấn (index 4 trong TRIGRAMS)
    if (raw === 4) return 5;
    if (raw === 5) return 4;
  }
  return raw;
}

function modMovingLine(value: number): 1 | 2 | 3 | 4 | 5 | 6 {
  const rem = (((value - 1) % 6) + 6) % 6;
  return (rem + 1) as 1 | 2 | 3 | 4 | 5 | 6;
}

function buildMaiHoaFromValues(
  mode: "time" | "number",
  upperRaw: number,
  lowerRaw: number,
  movingRaw: number,
  variant: MaiHoaVariant
): MaiHoaResult {
  const upperNumber = modTrigram(upperRaw, variant);
  const lowerNumber = modTrigram(lowerRaw, variant);
  const movingLine = modMovingLine(movingRaw);

  const upperTrigram = TRIGRAMS[upperNumber];
  const lowerTrigram = TRIGRAMS[lowerNumber];

  const mainHexagram = findHexagramByTrigrams(upperNumber, lowerNumber);
  const mainLines: boolean[] = [...lowerTrigram.lines, ...upperTrigram.lines];

  // Quẻ Biến: Đảo hào động
  const changedLines = mainLines.map((val, idx) =>
    idx === movingLine - 1 ? !val : val
  );
  const changedLower = linesToTrigramNumber([
    changedLines[0],
    changedLines[1],
    changedLines[2],
  ]);
  const changedUpper = linesToTrigramNumber([
    changedLines[3],
    changedLines[4],
    changedLines[5],
  ]);
  const changedHexagram = findHexagramByTrigrams(changedUpper, changedLower);

  // Quẻ Hỗ: Hạ quái = hào 2,3,4; Thượng quái = hào 3,4,5.
  // Ngoại lệ kinh điển "Càn Khôn vô hỗ, hỗ kỳ biến quái": nếu quẻ chính là Thuần Càn (1/1) hoặc Thuần Khôn (8/8) thì rút Quẻ Hỗ từ Quẻ Biến.
  const nuclearFromChanged =
    (upperNumber === 1 && lowerNumber === 1) ||
    (upperNumber === 8 && lowerNumber === 8);
  const nuclearSourceLines = nuclearFromChanged ? changedLines : mainLines;
  const nuclearLower = linesToTrigramNumber([
    nuclearSourceLines[1],
    nuclearSourceLines[2],
    nuclearSourceLines[3],
  ]);
  const nuclearUpper = linesToTrigramNumber([
    nuclearSourceLines[2],
    nuclearSourceLines[3],
    nuclearSourceLines[4],
  ]);
  const nuclearHexagram = findHexagramByTrigrams(nuclearUpper, nuclearLower);
  const nuclearLines: boolean[] = [
    ...TRIGRAMS[nuclearLower].lines,
    ...TRIGRAMS[nuclearUpper].lines,
  ];

  // Hào động ở Hạ (1..3) => Hạ là Dụng, Thượng là Thể; ngược lại Thượng là Dụng, Hạ là Thể
  const tiTrigram = movingLine <= 3 ? upperTrigram : lowerTrigram;
  const yongTrigram = movingLine <= 3 ? lowerTrigram : upperTrigram;
  const { relation, verdict } = describeTiYongRelation(
    tiTrigram.element,
    yongTrigram.element
  );

  return {
    mode,
    upperNumber,
    lowerNumber,
    movingLine,
    mainHexagram,
    nuclearHexagram,
    changedHexagram,
    mainLines,
    nuclearLines,
    changedLines,
    nuclearFromChanged,
    tiTrigram,
    yongTrigram,
    tiYongRelation: relation,
    tiYongVerdict: verdict,
  };
}

export function calculateMaiHoaByTime(
  yearChi: EarthlyBranchIndex,
  month: number,
  day: number,
  hourChi: EarthlyBranchIndex,
  variant: MaiHoaVariant = "thieu-khang-tiet"
): MaiHoaResult {
  const upperRaw = yearChi + month + day;
  const lowerRaw = upperRaw + hourChi;
  return buildMaiHoaFromValues("time", upperRaw, lowerRaw, lowerRaw, variant);
}

export function calculateMaiHoaByNumbers(
  firstNumber: number,
  secondNumber: number,
  hourChi?: EarthlyBranchIndex,
  variant: MaiHoaVariant = "thieu-khang-tiet"
): MaiHoaResult {
  const safeFirst = Math.max(1, Math.floor(Math.abs(firstNumber)) || 1);
  const safeSecond = Math.max(1, Math.floor(Math.abs(secondNumber)) || 1);
  const movingRaw = safeFirst + safeSecond + (hourChi ?? 0);
  return buildMaiHoaFromValues(
    "number",
    safeFirst,
    safeSecond,
    movingRaw,
    variant
  );
}

/**
 * Lập quẻ Mai Hoa trực tiếp từ Thượng quái & Hạ quái đã quy đổi (dùng cho Tùy Tượng Lập Quẻ).
 * Không đảo lại 4↔5 vì TrigramNumber truyền vào đã là quái đích chính xác.
 */
export function calculateMaiHoaByTrigrams(
  upperNumber: TrigramNumber,
  lowerNumber: TrigramNumber,
  movingRaw: number
): MaiHoaResult {
  return buildMaiHoaFromValues(
    "number",
    upperNumber,
    lowerNumber,
    Math.max(1, Math.floor(Math.abs(movingRaw)) || 1),
    "thieu-khang-tiet"
  );
}
