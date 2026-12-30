import { lookupHoangCung } from "@/data/lac-viet-age-tables";
import { convertSolarToLunarDate } from "@/lib/lunar-calendar";
import type {
  Gender,
  SclvLayerAResult,
  SclvLayerBResult,
  SclvLayerCResult,
  SclvMonthPlanItem,
} from "@/types/age";

const GESTATION_DAYS = 266; // Thai kỳ chuẩn tính từ ngày thụ thai (38 tuần)

function formatSolarShort(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = d.getFullYear();
  return `${dd}/${mm}/${yy}`;
}

function addDays(date: Date, days: number): Date {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  next.setDate(next.getDate() + days);
  return next;
}

/**
 * Tìm khoảng ngày Dương lịch tương ứng với 1 tháng Âm lịch (không nhuận) của năm Âm lịch.
 * Quét trực tiếp qua convertSolarToLunarDate đã kiểm chứng UTC+7.
 */
function findLunarMonthSolarBounds(
  lunarYear: number,
  lunarMonth: number
): { start: Date; mid: Date; end: Date } | null {
  // Tháng 1 Âm lịch luôn nằm khoảng giữa tháng 1 -> cuối tháng 2 Dương lịch; tháng 12 kéo sang đầu năm sau
  const searchStart = new Date(lunarYear, 0, 1);
  const searchEnd = new Date(lunarYear + 1, 2, 15);

  let start: Date | null = null;
  let end: Date | null = null;

  for (
    let cur = new Date(searchStart.getTime());
    cur <= searchEnd;
    cur.setDate(cur.getDate() + 1)
  ) {
    const l = convertSolarToLunarDate(
      cur.getDate(),
      cur.getMonth() + 1,
      cur.getFullYear()
    );
    if (l.year === lunarYear && l.month === lunarMonth && !l.isLeapMonth) {
      if (!start) start = new Date(cur.getTime());
      end = new Date(cur.getTime());
    } else if (start) {
      break;
    }
  }

  if (!start || !end) return null;
  const midTime = Math.round((start.getTime() + end.getTime()) / 2);
  return { start, mid: new Date(midTime), end };
}

function hasLeapMonthInInterval(start: Date, end: Date): boolean {
  for (
    let cur = new Date(start.getTime());
    cur <= end;
    cur.setDate(cur.getDate() + 7)
  ) {
    const l = convertSolarToLunarDate(
      cur.getDate(),
      cur.getMonth() + 1,
      cur.getFullYear()
    );
    if (l.isLeapMonth) return true;
  }
  return false;
}

/**
 * Tầng A — Cộng tuổi âm lịch vợ chồng (tuổi ta), trừ 40, trừ luân phiên 9 -> 8 (chỉ trừ khi > 9 và > 8).
 * Quy ước Trong năm / Ngoài năm theo A2 (lý thuyết):
 *   - Sinh tháng 1..10 Âm lịch = Trong năm (Chẵn -> Trai, Lẻ -> Gái)
 *   - Sinh tháng 11..12 Âm lịch = Ngoài năm (Chẵn -> Gái, Lẻ -> Trai)
 */
export function evaluateSclvLayerA(params: {
  husbandYear: number;
  wifeYear: number;
  birthLunarYear: number;
  birthLunarMonth: number;
}): SclvLayerAResult {
  const { husbandYear, wifeYear, birthLunarYear, birthLunarMonth } = params;
  const husbandAge = birthLunarYear - husbandYear + 1;
  const wifeAge = birthLunarYear - wifeYear + 1;
  const sumAge = Math.max(2, husbandAge + wifeAge);

  const steps: string[] = [`${husbandAge} + ${wifeAge} = ${sumAge}`];
  let r = sumAge;
  while (r > 40) {
    r -= 40;
    steps.push(`− 40 = ${r}`);
  }

  let sub = 9;
  while (r > sub) {
    r -= sub;
    steps.push(`− ${sub} = ${r}`);
    sub = sub === 9 ? 8 : 9;
  }

  const isEven = r % 2 === 0;
  const isInYear = birthLunarMonth <= 10; // Lựa chọn A2 (lý thuyết)
  const predictedGender: Gender = isInYear
    ? isEven
      ? "Nam"
      : "Nữ"
    : isEven
      ? "Nữ"
      : "Nam";

  return {
    husbandAge,
    wifeAge,
    sumAge,
    remainder: r,
    isEven,
    isInYear,
    predictedGender,
    stepsText: steps.join(" → "),
  };
}

/** Tầng B — Bảng Hoàng Cung (tuổi mẹ lúc cấn bầu × tháng cấn bầu Âm lịch) */
export function evaluateSclvLayerB(params: {
  wifeYear: number;
  conceptionLunarYear: number;
  conceptionLunarMonth: number;
}): SclvLayerBResult {
  const motherConceptionAge = params.conceptionLunarYear - params.wifeYear + 1;
  const predictedGender = lookupHoangCung(
    motherConceptionAge,
    params.conceptionLunarMonth
  );
  return {
    motherConceptionAge,
    conceptionLunarMonth: params.conceptionLunarMonth,
    predictedGender,
    inRange: predictedGender !== null,
  };
}

/**
 * Tầng C — Quy tắc C1 + T1:
 *   - T1: Tuổi mẹ tính theo năm sinh con (birthLunarYear - wifeYear + 1)
 *   - C1: Tổng (68 + N - a) chẵn (tức tuổi mẹ & tháng sinh cùng chẵn hoặc cùng lẻ) -> Trai; lẻ -> Gái
 */
export function evaluateSclvLayerC(params: {
  wifeYear: number;
  birthLunarYear: number;
  birthLunarMonth: number;
}): SclvLayerCResult {
  const motherBirthAge = params.birthLunarYear - params.wifeYear + 1;
  const formulaSum = 68 + params.birthLunarMonth - motherBirthAge;
  const isSameParity = Math.abs(formulaSum) % 2 === 0;
  const predictedGender: Gender = isSameParity ? "Nam" : "Nữ";

  return {
    motherBirthAge,
    birthLunarMonth: params.birthLunarMonth,
    formulaSum,
    isSameParity,
    predictedGender,
  };
}

/** Chế độ 1: Lập kế hoạch chọn tháng cấn bầu để sinh vào năm mục tiêu */
export function planSclvConceptionMonths(params: {
  husbandYear: number;
  wifeYear: number;
  targetBirthYear: number;
  targetGender: Gender;
}): SclvMonthPlanItem[] {
  const { husbandYear, wifeYear, targetBirthYear, targetGender } = params;
  const items: SclvMonthPlanItem[] = [];

  // Quét từ tháng 3 năm trước đến tháng 5 năm targetBirthYear (vì thai kỳ ~9 tháng Âm)
  const candidates: Array<{ y: number; m: number }> = [];
  for (let m = 2; m <= 12; m++) candidates.push({ y: targetBirthYear - 1, m });
  for (let m = 1; m <= 6; m++) candidates.push({ y: targetBirthYear, m });

  for (const cand of candidates) {
    const bounds = findLunarMonthSolarBounds(cand.y, cand.m);
    if (!bounds) continue;

    const expectedBirthStart = addDays(bounds.start, GESTATION_DAYS);
    const expectedBirthMid = addDays(bounds.mid, GESTATION_DAYS);
    const expectedBirthEnd = addDays(bounds.end, GESTATION_DAYS);

    const birthLunar = convertSolarToLunarDate(
      expectedBirthMid.getDate(),
      expectedBirthMid.getMonth() + 1,
      expectedBirthMid.getFullYear()
    );

    if (birthLunar.year !== targetBirthYear) continue;

    const hasLeapMonthBetween = hasLeapMonthInInterval(
      bounds.mid,
      expectedBirthMid
    );

    const layerA = evaluateSclvLayerA({
      husbandYear,
      wifeYear,
      birthLunarYear: birthLunar.year,
      birthLunarMonth: birthLunar.month,
    });
    const layerB = evaluateSclvLayerB({
      wifeYear,
      conceptionLunarYear: cand.y,
      conceptionLunarMonth: cand.m,
    });
    const layerC = evaluateSclvLayerC({
      wifeYear,
      birthLunarYear: birthLunar.year,
      birthLunarMonth: birthLunar.month,
    });

    let matchCount = 0;
    if (layerA.predictedGender === targetGender) matchCount++;
    if (layerB.predictedGender === targetGender) matchCount++;
    if (layerC.predictedGender === targetGender) matchCount++;
    const maxAvailableLayers = layerB.inRange ? 3 : 2;

    items.push({
      conceptionLunarYear: cand.y,
      conceptionLunarMonth: cand.m,
      conceptionSolarRange: `${formatSolarShort(bounds.start)} – ${formatSolarShort(bounds.end)}`,
      expectedBirthLunarYear: birthLunar.year,
      expectedBirthLunarMonth: birthLunar.month,
      expectedBirthIsLeap: birthLunar.isLeapMonth,
      expectedBirthSolarRange: `${formatSolarShort(expectedBirthStart)} – ${formatSolarShort(expectedBirthEnd)}`,
      hasLeapMonthBetween,
      layerA,
      layerB,
      layerC,
      matchCount,
      maxAvailableLayers,
      matchedTarget: matchCount === maxAvailableLayers,
    });
  }

  return items;
}

/** Chế độ 2: Dự đoán giới tính khi đã biết tháng cấn bầu Âm lịch */
export function predictSclvFromConception(params: {
  husbandYear: number;
  wifeYear: number;
  conceptionLunarYear: number;
  conceptionLunarMonth: number;
}): SclvMonthPlanItem | null {
  const bounds = findLunarMonthSolarBounds(
    params.conceptionLunarYear,
    params.conceptionLunarMonth
  );
  if (!bounds) return null;

  const expectedBirthStart = addDays(bounds.start, GESTATION_DAYS);
  const expectedBirthMid = addDays(bounds.mid, GESTATION_DAYS);
  const expectedBirthEnd = addDays(bounds.end, GESTATION_DAYS);

  const birthLunar = convertSolarToLunarDate(
    expectedBirthMid.getDate(),
    expectedBirthMid.getMonth() + 1,
    expectedBirthMid.getFullYear()
  );

  const layerA = evaluateSclvLayerA({
    husbandYear: params.husbandYear,
    wifeYear: params.wifeYear,
    birthLunarYear: birthLunar.year,
    birthLunarMonth: birthLunar.month,
  });
  const layerB = evaluateSclvLayerB({
    wifeYear: params.wifeYear,
    conceptionLunarYear: params.conceptionLunarYear,
    conceptionLunarMonth: params.conceptionLunarMonth,
  });
  const layerC = evaluateSclvLayerC({
    wifeYear: params.wifeYear,
    birthLunarYear: birthLunar.year,
    birthLunarMonth: birthLunar.month,
  });

  const boyVotes =
    (layerA.predictedGender === "Nam" ? 1 : 0) +
    (layerB.predictedGender === "Nam" ? 1 : 0) +
    (layerC.predictedGender === "Nam" ? 1 : 0);
  const maxAvailableLayers = layerB.inRange ? 3 : 2;
  const girlVotes = maxAvailableLayers - boyVotes;
  const matchCount = Math.max(boyVotes, girlVotes);

  return {
    conceptionLunarYear: params.conceptionLunarYear,
    conceptionLunarMonth: params.conceptionLunarMonth,
    conceptionSolarRange: `${formatSolarShort(bounds.start)} – ${formatSolarShort(bounds.end)}`,
    expectedBirthLunarYear: birthLunar.year,
    expectedBirthLunarMonth: birthLunar.month,
    expectedBirthIsLeap: birthLunar.isLeapMonth,
    expectedBirthSolarRange: `${formatSolarShort(expectedBirthStart)} – ${formatSolarShort(expectedBirthEnd)}`,
    hasLeapMonthBetween: hasLeapMonthInInterval(bounds.mid, expectedBirthMid),
    layerA,
    layerB,
    layerC,
    matchCount,
    maxAvailableLayers,
    matchedTarget: matchCount === maxAvailableLayers,
  };
}
