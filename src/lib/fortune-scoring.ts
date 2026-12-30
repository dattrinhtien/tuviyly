import { getElementRelation, scoreToRating } from "@/lib/age/pair-scoring";
import type { FiveElement, RatingLevel } from "@/types/age";
import type {
  BatMonName,
  BatMonNamResult,
  LucNhamName,
  LucNhamNamResult,
  LvdtResult,
} from "@/types/divination";
import type {
  IChingCoinResult,
  MaiHoaClassicAnalysis,
  MaiHoaLacVietAnalysis,
  MaiHoaResult,
} from "@/types/iching";
import type {
  DaiLucNhamResult,
  KyMonResult,
  ThaiAtResult,
} from "@/types/tam-thuc";

export interface FortuneScoreBreakdown {
  label: string;
  weight: string;
  score: number;
}

export interface FortuneScoreSummary {
  score: number; // 0..100
  rating: RatingLevel;
  title: string;
  breakdown: FortuneScoreBreakdown[];
  note: string;
}

const BAT_MON_SCORE: Record<BatMonName, number> = {
  Sinh: 92,
  Khai: 88,
  Đỗ: 85,
  Cảnh: 80,
  Thương: 45,
  Hưu: 42,
  Kinh: 35,
  Tử: 28,
};

const LUC_NHAM_SCORE: Record<LucNhamName, number> = {
  "Đại An": 92,
  "Tốc Hỷ": 88,
  "Tiểu Cát": 84,
  "Lưu Niên": 45,
  "Xích Khẩu": 34,
  "Vô Vong": 28,
};

function scoreOuterInnerEl(outerEl: FiveElement, innerEl: FiveElement): number {
  const rel = getElementRelation(outerEl, innerEl);
  if (rel === "Sinh thuận") return 95;
  if (rel === "Bình hòa") return 80;
  if (rel === "Khắc ngược") return 70;
  if (rel === "Sinh ngược") return 52;
  return 25;
}

function scoreTiYongEl(tiEl: FiveElement, yongEl: FiveElement): number {
  const rel = getElementRelation(tiEl, yongEl);
  if (rel === "Sinh ngược") return 95; // Dụng sinh Thể
  if (rel === "Bình hòa") return 82;
  if (rel === "Khắc thuận") return 72; // Thể khắc Dụng
  if (rel === "Sinh thuận") return 50; // Thể sinh Dụng
  return 24; // Dụng khắc Thể
}

export function scoreLvdtResult(result: LvdtResult): FortuneScoreSummary {
  const outerInner = scoreOuterInnerEl(
    result.main.batMonMeta.element,
    result.main.lucNhamMeta.element
  );
  const palaceNature = Math.round(
    (BAT_MON_SCORE[result.main.batMon] + LUC_NHAM_SCORE[result.main.lucNham]) / 2
  );
  const subAvg = Math.round(
    result.subHexagrams.reduce(
      (acc, h) =>
        acc +
        (scoreOuterInnerEl(h.batMonMeta.element, h.lucNhamMeta.element) +
          (BAT_MON_SCORE[h.batMon] + LUC_NHAM_SCORE[h.lucNham]) / 2) /
          2,
      0
    ) / Math.max(1, result.subHexagrams.length)
  );

  const score = Math.round(
    outerInner * 0.45 + palaceNature * 0.35 + subAvg * 0.2
  );
  return {
    score,
    rating: scoreToRating(score),
    title: `Điểm Cát Hung · ${result.main.fullName}`,
    breakdown: [
      { label: "Ngoại–Nội Ngũ hành", weight: "45%", score: outerInner },
      { label: "Bản chất Bát Môn & Lục Nhâm", weight: "35%", score: palaceNature },
      { label: "Xu hướng 3 Quẻ Độn", weight: "20%", score: subAvg },
    ],
    note: result.main.elementRelation,
  };
}

export function scoreLucNhamNamResult(
  result: LucNhamNamResult
): FortuneScoreSummary {
  const dayScore = LUC_NHAM_SCORE[result.dayPalace.name as LucNhamName] ?? 60;
  const hourScore = LUC_NHAM_SCORE[result.hourPalace.name as LucNhamName] ?? 60;
  const score = Math.round(dayScore * 0.4 + hourScore * 0.6);
  return {
    score,
    rating: scoreToRating(score),
    title: `Điểm Cát Hung · Ngày ${result.dayPalace.name} – Giờ ${result.hourPalace.name}`,
    breakdown: [
      { label: `Cung Ngày (${result.dayPalace.name})`, weight: "40%", score: dayScore },
      { label: `Cung Giờ (${result.hourPalace.name})`, weight: "60%", score: hourScore },
    ],
    note: result.summary,
  };
}

export function scoreBatMonNamResult(
  result: BatMonNamResult
): FortuneScoreSummary {
  const doorScore = BAT_MON_SCORE[result.hourPalace.name as BatMonName] ?? 60;
  return {
    score: doorScore,
    rating: scoreToRating(doorScore),
    title: `Điểm Cát Hung · Cửa ${result.hourPalace.name}`,
    breakdown: [
      { label: `Cửa ${result.hourPalace.name}`, weight: "100%", score: doorScore },
    ],
    note: result.hourPalace.description.slice(0, 140),
  };
}

function scoreClassicStageTone(tone: "tốt" | "trung-tính" | "xấu"): number {
  if (tone === "tốt") return 88;
  if (tone === "trung-tính") return 58;
  return 28;
}

export function scoreMaiHoaClassicResult(
  result: MaiHoaResult,
  analysis: MaiHoaClassicAnalysis
): FortuneScoreSummary {
  const mainScore = scoreTiYongEl(
    result.tiTrigram.element,
    result.yongTrigram.element
  );
  const changedScore = scoreClassicStageTone(analysis.stageChanged.tone);
  const nuclearScore = scoreClassicStageTone(analysis.stageNuclear.tone);
  const seasonMap: Record<string, number> = {
    Vượng: 95,
    Tướng: 85,
    Hưu: 62,
    Tù: 42,
    Tử: 28,
  };
  const seasonScore = seasonMap[analysis.seasonState] ?? 65;

  const score = Math.round(
    mainScore * 0.4 + changedScore * 0.3 + nuclearScore * 0.15 + seasonScore * 0.15
  );
  return {
    score,
    rating: scoreToRating(score),
    title: `Điểm Cát Hung · ${result.mainHexagram.name} → ${result.changedHexagram.name}`,
    breakdown: [
      { label: "Thể–Dụng Quẻ Chủ", weight: "40%", score: mainScore },
      { label: "Thể–Dụng Quẻ Biến", weight: "30%", score: changedScore },
      { label: "Thể–Dụng Quẻ Hỗ", weight: "15%", score: nuclearScore },
      { label: `Vượng–Tướng (${analysis.seasonState})`, weight: "15%", score: seasonScore },
    ],
    note: analysis.overallSummary,
  };
}

export function scoreMaiHoaVietDichResult(
  result: MaiHoaResult,
  analysis: MaiHoaLacVietAnalysis
): FortuneScoreSummary {
  const upperLowerMap: Record<string, number> = {
    "Thượng sinh Hạ": 94,
    "Tỷ hòa": 82,
    "Hạ sinh Thượng": 60,
    "Thượng khắc Hạ": 34,
    "Hạ khắc Thượng": 30,
  };
  const upperLowerScore = upperLowerMap[analysis.tuongTacBadge] ?? 65;

  const changedScore = analysis.dienTienCuoi.includes("được nuôi dưỡng")
    ? 92
    : analysis.dienTienCuoi.includes("tỷ hòa")
      ? 80
      : analysis.dienTienCuoi.includes("làm chủ")
        ? 74
        : analysis.dienTienCuoi.includes("sinh xuất")
          ? 54
          : 34;

  const polarityScore = analysis.dangAmDuongKhacSat.includes("khắc sát mạnh")
    ? 25
    : analysis.dangAmDuongKhacSat.includes("có điều tiết")
      ? 55
      : 86;

  const lineOmenScore =
    (analysis.movingLineShiftGood ? 86 : 46) +
    (analysis.omenMatches.length > 0 ? 8 : 0);

  const score = Math.min(
    100,
    Math.round(
      upperLowerScore * 0.35 +
        changedScore * 0.25 +
        polarityScore * 0.2 +
        Math.min(100, lineOmenScore) * 0.2
    )
  );
  return {
    score,
    rating: scoreToRating(score),
    title: `Điểm Cát Hung · ${result.mainHexagram.name} → ${result.changedHexagram.name}`,
    breakdown: [
      { label: "Thượng–Hạ Lạc Việt", weight: "35%", score: upperLowerScore },
      { label: "Xu thế Quẻ Biến", weight: "25%", score: changedScore },
      { label: "Đẳng Âm–Dương", weight: "20%", score: polarityScore },
      { label: "Hào động & Ngoại ứng", weight: "20%", score: Math.min(100, lineOmenScore) },
    ],
    note: analysis.tongHop,
  };
}

/** Bảng điểm tham khảo theo tính chất cát/hung kinh điển của 64 quẻ Kinh Dịch */
const HIGH_AUSPICIOUS_KW = new Set([1, 2, 11, 13, 14, 15, 16, 19, 25, 26, 31, 32, 35, 37, 42, 45, 46, 48, 50, 53, 55, 58, 61, 63]);
const CHALLENGING_KW = new Set([3, 6, 12, 18, 23, 28, 29, 33, 36, 39, 43, 47, 51, 52, 54, 64]);

function hexagramBaseScore(kingWen: number): number {
  if (HIGH_AUSPICIOUS_KW.has(kingWen)) return 86;
  if (CHALLENGING_KW.has(kingWen)) return 38;
  return 64;
}

export function scoreIChingCoinResult(
  result: IChingCoinResult
): FortuneScoreSummary {
  const mainScore = hexagramBaseScore(result.mainHexagram.kingWen);
  const changedScore = result.changedHexagram
    ? hexagramBaseScore(result.changedHexagram.kingWen)
    : mainScore;

  // Đắc chính của các hào động
  let movingScore = 72;
  if (result.movingLines.length > 0) {
    let goodShift = 0;
    for (const pos of result.movingLines) {
      const isYang = result.mainLines[pos - 1];
      const wasProper = pos % 2 === 1 ? isYang : !isYang;
      if (!wasProper) goodShift++;
    }
    movingScore = Math.round(45 + (goodShift / result.movingLines.length) * 45);
  }

  const score =
    result.movingLines.length === 0
      ? mainScore
      : Math.round(mainScore * 0.45 + changedScore * 0.35 + movingScore * 0.2);

  return {
    score,
    rating: scoreToRating(score),
    title: result.changedHexagram
      ? `Điểm Cát Hung · ${result.mainHexagram.name} → ${result.changedHexagram.name}`
      : `Điểm Cát Hung · ${result.mainHexagram.name}`,
    breakdown:
      result.movingLines.length === 0
        ? [{ label: "Quẻ Chủ (tĩnh)", weight: "100%", score: mainScore }]
        : [
            { label: "Quẻ Chủ", weight: "45%", score: mainScore },
            { label: "Quẻ Biến", weight: "35%", score: changedScore },
            { label: `Hào động (${result.movingLines.length} hào)`, weight: "20%", score: movingScore },
          ],
    note: result.mainHexagram.summary,
  };
}

export function scoreKyMonResult(result: KyMonResult): FortuneScoreSummary {
  const allOuter = [1, 8, 3, 4, 9, 2, 7, 6].map((n) => result.palaces[n]);
  const zhiShi = allOuter.find((p) => p.isZhiShi) ?? allOuter[0];
  const zhiFu = allOuter.find((p) => p.isZhiFu) ?? allOuter[0];

  let zhiShiScore =
    zhiShi.doorTier === "Cát" ? 90 : zhiShi.doorTier === "Bình" ? 64 : 34;
  if (zhiShi.isVoid) zhiShiScore -= 18;

  const goodDeities = new Set(["Trực Phù", "Thái Âm", "Lục Hợp", "Cửu Địa", "Cửu Thiên"]);
  let zhiFuScore =
    (zhiFu.starTier === "Cát" ? 88 : zhiFu.starTier === "Bình" ? 65 : 40) +
    (goodDeities.has(zhiFu.deity) ? 8 : -10);
  zhiFuScore = Math.max(15, Math.min(100, zhiFuScore));

  const dirScore = Math.min(100, 35 + result.bestDirections.length * 22);
  const score = Math.round(
    Math.max(15, zhiShiScore) * 0.4 + zhiFuScore * 0.35 + dirScore * 0.25
  );

  return {
    score,
    rating: scoreToRating(score),
    title: `Điểm Cục Thế Kỳ Môn · ${result.dunType} ${result.juNumber} Cục`,
    breakdown: [
      { label: `Cung Trực Sử (${zhiShi.door} Môn)`, weight: "40%", score: Math.max(15, zhiShiScore) },
      { label: `Cung Trực Phù (${zhiFu.star})`, weight: "35%", score: zhiFuScore },
      { label: `Hướng Cát khả dụng (${result.bestDirections.length})`, weight: "25%", score: dirScore },
    ],
    note: result.summary,
  };
}

export function scoreDaiLucNhamResult(
  result: DaiLucNhamResult
): FortuneScoreSummary {
  const goodGenerals = new Set([
    "Quý Nhân",
    "Lục Hợp",
    "Thanh Long",
    "Thái Thường",
    "Thái Âm",
    "Thiên Hậu",
  ]);

  const scoreStage = (liuQin: string, general: string): number => {
    let base = 62;
    if (liuQin.startsWith("Tử Tôn") || liuQin.startsWith("Thê Tài")) base = 82;
    else if (liuQin.startsWith("Phụ Mẫu")) base = 74;
    else if (liuQin.startsWith("Quan Quỷ")) base = 44;
    else base = 56;
    base += goodGenerals.has(general) ? 12 : -14;
    return Math.max(15, Math.min(100, base));
  };

  const s1 = scoreStage(
    result.threeTransmissions[0].liuQin,
    result.threeTransmissions[0].general
  );
  const s2 = scoreStage(
    result.threeTransmissions[1].liuQin,
    result.threeTransmissions[1].general
  );
  const s3 = scoreStage(
    result.threeTransmissions[2].liuQin,
    result.threeTransmissions[2].general
  );

  const score = Math.round(s1 * 0.35 + s2 * 0.25 + s3 * 0.4);
  return {
    score,
    rating: scoreToRating(score),
    title: `Điểm Cát Hung · ${result.patternName}`,
    breakdown: [
      { label: `Sơ Truyền (${result.threeTransmissions[0].branch})`, weight: "35%", score: s1 },
      { label: `Trung Truyền (${result.threeTransmissions[1].branch})`, weight: "25%", score: s2 },
      { label: `Mạt Truyền (${result.threeTransmissions[2].branch})`, weight: "40%", score: s3 },
    ],
    note: result.summary,
  };
}

export function scoreThaiAtBalance(result: ThaiAtResult): {
  chuPct: number;
  khachPct: number;
  label: string;
} {
  const chuPct = Math.round((result.chuToan / 39) * 100);
  const khachPct = Math.round((result.khachToan / 39) * 100);
  return { chuPct, khachPct, label: result.verdictLabel };
}
