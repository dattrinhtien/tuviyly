import {
  BAT_CUC_PAIR_MAP,
  BAT_CUC_STAR_META,
} from "@/data/bat-cuc-linh-so";
import { TRIGRAMS } from "@/data/iching-hexagrams";
import { LAC_VIET_TRIGRAMS } from "@/data/lac-viet-trigrams";
import {
  BAT_MON_MAP,
  BAT_MON_ORDER,
  LUC_NHAM_MAP,
  LUC_NHAM_ORDER,
  LVDT_HEXAGRAM_MAP,
} from "@/data/lvdt-dictionary";
import { getElementRelation, scoreToRating } from "@/lib/age/pair-scoring";
import { buildPersonProfile } from "@/lib/age/person-profile";
import { describeOuterInnerRelation } from "@/lib/five-elements";
import { calculateMaiHoaByNumbers } from "@/lib/methods/mai-hoa";
import type { DivinationSchool, FiveElement, PersonProfile } from "@/types/age";
import type { BatMonName, LucNhamName } from "@/types/divination";
import type { TrigramNumber } from "@/types/iching";
import type {
  BatCucPairItem,
  NumberAnalysisInput,
  NumberAnalysisResult,
  NumberBatCucLayer,
  NumberDonToanLayer,
  NumberMaiHoaLayer,
  NumberYinYangHaDoLayer,
} from "@/types/number-divination";

const ALL_ELEMENTS: readonly FiveElement[] = ["Kim", "Mộc", "Thủy", "Hỏa", "Thổ"];

/** Ngũ hành Bát Môn theo Lạc Thư Văn Vương (Hệ Phổ Biến) */
const CLASSIC_BAT_MON_ELEMENT: Record<BatMonName, FiveElement> = {
  Sinh: "Thổ",   // Cấn Thổ
  Thương: "Mộc", // Chấn Mộc
  Đỗ: "Mộc",     // Tốn Mộc
  Cảnh: "Hỏa",   // Ly Hỏa
  Tử: "Thổ",     // Khôn Thổ
  Kinh: "Kim",   // Đoài Kim
  Khai: "Kim",   // Càn Kim
  Hưu: "Thủy",   // Khảm Thủy
};

const BAT_MON_NATURE_SCORE: Record<BatMonName, number> = {
  Sinh: 92,
  Đỗ: 85,
  Khai: 88,
  Cảnh: 80,
  Thương: 45,
  Hưu: 42,
  Kinh: 35,
  Tử: 28,
};

const LUC_NHAM_NATURE_SCORE: Record<LucNhamName, number> = {
  "Đại An": 92,
  "Tốc Hỷ": 88,
  "Tiểu Cát": 84,
  "Lưu Niên": 45,
  "Xích Khẩu": 34,
  "Vô Vong": 28,
};

export function extractDigits(raw: string): string {
  return raw.replace(/\D/g, "");
}

function sumDigits(digits: string): number {
  let total = 0;
  for (const ch of digits) {
    total += Number(ch);
  }
  return total;
}

function getTrigramElementBySchool(
  num: TrigramNumber,
  school: DivinationSchool
): FiveElement {
  return school === "lac-viet"
    ? LAC_VIET_TRIGRAMS[num].element
    : TRIGRAMS[num].element;
}

function scoreTiYongRelation(
  tiEl: FiveElement,
  yongEl: FiveElement
): { score: number; label: string } {
  const rel = getElementRelation(tiEl, yongEl);
  if (rel === "Sinh ngược") {
    return { score: 95, label: `Dụng (${yongEl}) sinh Thể (${tiEl}) — Đại Cát` };
  }
  if (rel === "Bình hòa") {
    return { score: 82, label: `Thể – Dụng tỷ hòa (${tiEl}) — Cát` };
  }
  if (rel === "Khắc thuận") {
    return { score: 72, label: `Thể (${tiEl}) khắc Dụng (${yongEl}) — Chủ động đạt việc` };
  }
  if (rel === "Sinh thuận") {
    return { score: 50, label: `Thể (${tiEl}) sinh Dụng (${yongEl}) — Sinh xuất, cần bỏ sức` };
  }
  return { score: 24, label: `Dụng (${yongEl}) khắc Thể (${tiEl}) — Áp lực, trở ngại` };
}

function scoreOuterInner(
  outerEl: FiveElement,
  innerEl: FiveElement
): number {
  const rel = getElementRelation(outerEl, innerEl);
  if (rel === "Sinh thuận") return 95;  // Ngoại sinh Nội
  if (rel === "Bình hòa") return 80;    // Tỷ hòa
  if (rel === "Khắc ngược") return 70;  // Nội khắc Ngoại
  if (rel === "Sinh ngược") return 52;  // Nội sinh Ngoại
  return 26;                            // Ngoại khắc Nội
}

/** Lớp 1 (30%): Quẻ Mai Hoa & Thể–Dụng từ Dãy Số */
function evaluateLayer1MaiHoa(
  digits: string,
  school: DivinationSchool,
  owner: PersonProfile | null
): NumberMaiHoaLayer {
  const mid = Math.floor(digits.length / 2);
  const firstHalfDigits = mid > 0 ? digits.slice(0, mid) : digits;
  const secondHalfDigits = mid > 0 ? digits.slice(mid) : digits;

  const firstSum = Math.max(1, sumDigits(firstHalfDigits));
  const secondSum = Math.max(1, sumDigits(secondHalfDigits));
  const totalSum = Math.max(1, firstSum + secondSum);

  const variant = school === "lac-viet" ? "viet-dich" : "thieu-khang-tiet";
  const maiHoaResult = calculateMaiHoaByNumbers(
    firstSum,
    secondSum,
    undefined,
    variant
  );

  const tiNum =
    maiHoaResult.movingLine <= 3
      ? maiHoaResult.mainHexagram.upper
      : maiHoaResult.mainHexagram.lower;
  const yongNum =
    maiHoaResult.movingLine <= 3
      ? maiHoaResult.mainHexagram.lower
      : maiHoaResult.mainHexagram.upper;
  const nuclearYongNum =
    maiHoaResult.movingLine <= 3
      ? maiHoaResult.nuclearHexagram.lower
      : maiHoaResult.nuclearHexagram.upper;
  const changedYongNum =
    maiHoaResult.movingLine <= 3
      ? maiHoaResult.changedHexagram.lower
      : maiHoaResult.changedHexagram.upper;

  const tiElement = getTrigramElementBySchool(tiNum, school);
  const yongElement = getTrigramElementBySchool(yongNum, school);
  const nuclearYongElement = getTrigramElementBySchool(nuclearYongNum, school);
  const changedYongElement = getTrigramElementBySchool(changedYongNum, school);

  const mainEval = scoreTiYongRelation(tiElement, yongElement);
  const nuclearEval = scoreTiYongRelation(tiElement, nuclearYongElement);
  const changedEval = scoreTiYongRelation(tiElement, changedYongElement);

  let score =
    mainEval.score * 0.45 + changedEval.score * 0.35 + nuclearEval.score * 0.2;

  let ownerFitNote: string | null = null;
  if (owner) {
    const rel = getElementRelation(tiElement, owner.napAmElement);
    if (rel === "Sinh thuận") {
      score += 8;
      ownerFitNote = `Quẻ Thể (${tiElement}) sinh bản mệnh chủ nhân (${owner.napAmName}) — rất trợ mệnh.`;
    } else if (rel === "Bình hòa") {
      score += 4;
      ownerFitNote = `Quẻ Thể (${tiElement}) tỷ hòa với bản mệnh (${owner.napAmName}) — hài hòa, dễ dùng.`;
    } else if (rel === "Khắc thuận") {
      score -= 8;
      ownerFitNote = `Quẻ Thể (${tiElement}) khắc bản mệnh (${owner.napAmName}) — hơi tạo sức ép cho chủ nhân.`;
    } else if (rel === "Sinh ngược") {
      score -= 2;
      ownerFitNote = `Bản mệnh (${owner.napAmName}) sinh xuất cho Quẻ Thể (${tiElement}) — dùng cần bền bỉ.`;
    } else {
      score += 2;
      ownerFitNote = `Bản mệnh (${owner.napAmName}) chế ngự được Quẻ Thể (${tiElement}) — chủ nhân làm chủ được số.`;
    }
  }

  return {
    score: Math.max(10, Math.min(100, Math.round(score))),
    firstHalfDigits,
    secondHalfDigits,
    firstSum,
    secondSum,
    totalSum,
    maiHoaResult,
    tiElement,
    yongElement,
    changedYongElement,
    mainTiYongLabel: mainEval.label,
    changedTiYongLabel: changedEval.label,
    ownerFitNote,
  };
}

/** Lớp 2 (25%): Bát Môn – Lục Nhâm & Ngoại–Nội */
function evaluateLayer2DonToan(
  firstSum: number,
  secondSum: number,
  school: DivinationSchool
): NumberDonToanLayer {
  const bmRem = firstSum % 8;
  const batMon: BatMonName = bmRem === 0 ? "Hưu" : BAT_MON_ORDER[bmRem - 1];
  const lnRem = secondSum % 6;
  const lucNham: LucNhamName = lnRem === 0 ? "Vô Vong" : LUC_NHAM_ORDER[lnRem - 1];

  const bmMeta = BAT_MON_MAP[batMon];
  const lnMeta = LUC_NHAM_MAP[lucNham];
  const batMonElement =
    school === "lac-viet" ? bmMeta.element : CLASSIC_BAT_MON_ELEMENT[batMon];
  const lucNhamElement = lnMeta.element;

  const fullName = `${batMon} ${lucNham}`;
  const dictEntry = LVDT_HEXAGRAM_MAP[fullName];
  const outerInnerRelation = describeOuterInnerRelation(
    batMonElement,
    lucNhamElement
  );

  const relationScore = scoreOuterInner(batMonElement, lucNhamElement);
  const natureAvg =
    (BAT_MON_NATURE_SCORE[batMon] + LUC_NHAM_NATURE_SCORE[lucNham]) / 2;
  const score = Math.round(relationScore * 0.55 + natureAvg * 0.45);

  return {
    score: Math.max(10, Math.min(100, score)),
    batMon,
    batMonElement,
    batMonNote:
      school === "lac-viet"
        ? `Hà Đồ Lạc Việt (${bmMeta.direction}, số ${bmMeta.numbers.join("/")})`
        : `Lạc Thư Phổ Biến (${batMon} thuộc ${batMonElement})`,
    lucNham,
    lucNhamElement,
    fullName,
    outerInnerRelation,
    dictionaryMeaning:
      dictEntry?.description ??
      `${batMon} (${batMonElement}) phối ${lucNham} (${lucNhamElement}).`,
    isTraditionalMapping: school === "pho-bien",
  };
}

/** Lớp 3 (25%): Bát Cực Linh Số (Du Niên 8 sao theo cặp số liền kề) */
function evaluateLayer3BatCuc(digits: string): NumberBatCucLayer {
  const pairs: BatCucPairItem[] = [];

  // Rút gọn chuỗi số theo nguyên lý Bát Cực: 0 ẩn khí, 5 làm cầu nối giữa 2 số khác 0/5
  const nonZeroFive: Array<{ digit: string; index: number }> = [];
  for (let i = 0; i < digits.length; i++) {
    const ch = digits[i];
    if (ch !== "0" && ch !== "5") {
      nonZeroFive.push({ digit: ch, index: i });
    }
  }

  for (let i = 0; i < nonZeroFive.length - 1; i++) {
    const curr = nonZeroFive[i];
    const next = nonZeroFive[i + 1];
    const between = digits.slice(curr.index + 1, next.index);
    const hasZeroHidden = between.includes("0");
    const hasFiveBridge = between.includes("5");
    const rawPair = digits.slice(curr.index, next.index + 1);
    const normalizedPair = `${curr.digit}${next.digit}`;

    const match = BAT_CUC_PAIR_MAP[normalizedPair];
    if (!match) continue;

    const meta = BAT_CUC_STAR_META[match.star];
    let pairScore = meta.baseScore - (match.level - 1) * 4;
    if (hasZeroHidden && meta.isAuspicious) pairScore -= 8;
    if (hasFiveBridge && meta.isAuspicious) pairScore += 3;

    pairs.push({
      rawPair,
      normalizedPair,
      star: match.star,
      isAuspicious: meta.isAuspicious,
      level: match.level,
      score: Math.max(12, Math.min(100, Math.round(pairScore))),
      meaning: meta.meaning,
      hasZeroHidden,
      hasFiveBridge,
    });
  }

  if (pairs.length === 0) {
    return {
      score: 60,
      pairs: [],
      auspiciousCount: 0,
      inauspiciousCount: 0,
      endingPair: null,
      summary: "Dãy số quá ngắn hoặc toàn số 0/5, chưa đủ cặp tạo trường Du Niên.",
    };
  }

  const auspiciousCount = pairs.filter((p) => p.isAuspicious).length;
  const inauspiciousCount = pairs.length - auspiciousCount;
  const avgAll = pairs.reduce((s, p) => s + p.score, 0) / pairs.length;
  const endingPair = pairs[pairs.length - 1];

  // 60% trung bình toàn dãy + 40% cặp kết cục cuối dãy
  const score = Math.round(avgAll * 0.6 + endingPair.score * 0.4);
  const summary = `Gồm ${auspiciousCount} cặp Cát tinh và ${inauspiciousCount} cặp Hung tinh; cặp kết cục cuối là ${endingPair.rawPair} (${endingPair.star}).`;

  return {
    score: Math.max(10, Math.min(100, score)),
    pairs,
    auspiciousCount,
    inauspiciousCount,
    endingPair,
    summary,
  };
}

function digitToHaDoElement(digit: string): FiveElement {
  switch (digit) {
    case "1":
    case "6":
      return "Thủy";
    case "2":
    case "7":
      return "Hỏa";
    case "3":
    case "8":
      return "Mộc";
    case "4":
    case "9":
      return "Kim";
    default:
      return "Thổ"; // 5, 0
  }
}

/** Lớp 4 (20%): Cân bằng Âm Dương & Ngũ hành Hà Đồ */
function evaluateLayer4YinYangHaDo(
  digits: string,
  owner: PersonProfile | null
): NumberYinYangHaDoLayer {
  let oddCount = 0;
  let evenCount = 0;
  const elementCounts: Record<FiveElement, number> = {
    Kim: 0,
    Mộc: 0,
    Thủy: 0,
    Hỏa: 0,
    Thổ: 0,
  };

  for (const ch of digits) {
    const n = Number(ch);
    if (n % 2 === 1) oddCount++;
    else evenCount++;
    elementCounts[digitToHaDoElement(ch)]++;
  }

  const ratio = oddCount / Math.max(1, digits.length);
  const diffFromHalf = Math.abs(ratio - 0.5);
  let balanceScore = 96;
  let balanceLabel = "Cân bằng Âm – Dương rất đẹp";
  if (diffFromHalf <= 0.12) {
    balanceScore = 96;
    balanceLabel = "Cân bằng Âm – Dương rất đẹp";
  } else if (diffFromHalf <= 0.25) {
    balanceScore = 78;
    balanceLabel = ratio > 0.5 ? "Hơi thiên Dương (năng động)" : "Hơi thiên Âm (điềm tĩnh)";
  } else {
    balanceScore = 50;
    balanceLabel =
      ratio > 0.5 ? "Thuần Dương nhiều (nên tiết chế)" : "Thuần Âm nhiều (thiếu lực đẩy)";
  }

  let dominantElement: FiveElement = "Thổ";
  let maxCnt = -1;
  const missingElements: FiveElement[] = [];
  for (const el of ALL_ELEMENTS) {
    if (elementCounts[el] > maxCnt) {
      maxCnt = elementCounts[el];
      dominantElement = el;
    }
    if (elementCounts[el] === 0) {
      missingElements.push(el);
    }
  }

  const diversityCount = 5 - missingElements.length;
  let elementScore = 55 + diversityCount * 8; // đủ 5 hành -> 95
  let ownerFitNote: string | null = null;

  if (owner) {
    const rel = getElementRelation(dominantElement, owner.napAmElement);
    if (rel === "Sinh thuận") {
      elementScore += 12;
      ownerFitNote = `Dãy số vượng hành ${dominantElement} sinh cho bản mệnh ${owner.napAmName} (${owner.napAmElement}) — rất hợp bổ mệnh.`;
    } else if (rel === "Bình hòa") {
      elementScore += 6;
      ownerFitNote = `Dãy số vượng hành ${dominantElement} tỷ hòa với bản mệnh ${owner.napAmName} — ổn định.`;
    } else if (rel === "Khắc thuận") {
      elementScore -= 14;
      ownerFitNote = `Dãy số vượng hành ${dominantElement} khắc bản mệnh ${owner.napAmName} — chưa thật thuận.`;
    } else {
      ownerFitNote = `Dãy số vượng hành ${dominantElement} tương tác ở mức trung tính với bản mệnh ${owner.napAmName}.`;
    }
  }

  const score = Math.round(
    balanceScore * 0.45 + Math.max(20, Math.min(100, elementScore)) * 0.55
  );

  return {
    score: Math.max(10, Math.min(100, score)),
    oddCount,
    evenCount,
    balanceLabel,
    elementCounts,
    dominantElement,
    missingElements,
    ownerFitNote,
  };
}

export function analyzeNumberSequence(
  input: NumberAnalysisInput
): NumberAnalysisResult | null {
  const digits = extractDigits(input.rawInput);
  if (digits.length < 2) return null;

  const ownerProfile =
    input.ownerYear && input.ownerYear >= 1900 && input.ownerYear <= 2100
      ? buildPersonProfile(
          input.ownerYear,
          input.ownerGender ?? "Nam",
          input.school
        )
      : null;

  const layer1MaiHoa = evaluateLayer1MaiHoa(digits, input.school, ownerProfile);
  const layer2DonToan = evaluateLayer2DonToan(
    layer1MaiHoa.firstSum,
    layer1MaiHoa.secondSum,
    input.school
  );
  const layer3BatCuc = evaluateLayer3BatCuc(digits);
  const layer4YinYangHaDo = evaluateLayer4YinYangHaDo(digits, ownerProfile);

  // Trọng số 4 lớp: Mai Hoa 30% + Bát Môn Lục Nhâm 25% + Bát Cực 25% + Âm Dương Hà Đồ 20%
  const totalScore = Math.round(
    layer1MaiHoa.score * 0.3 +
      layer2DonToan.score * 0.25 +
      layer3BatCuc.score * 0.25 +
      layer4YinYangHaDo.score * 0.2
  );
  const rating = scoreToRating(totalScore);

  const summaryPoints = [
    `Mai Hoa (${input.school === "lac-viet" ? "Việt Dịch" : "Thiệu Khang Tiết"}): Quẻ ${layer1MaiHoa.maiHoaResult.mainHexagram.name} → ${layer1MaiHoa.maiHoaResult.changedHexagram.name} (${layer1MaiHoa.mainTiYongLabel}).`,
    `Bát Môn – Lục Nhâm: ${layer2DonToan.fullName} (${layer2DonToan.outerInnerRelation}).`,
    `Bát Cực Linh Số: ${layer3BatCuc.summary}`,
    `Âm Dương – Hà Đồ: ${layer4YinYangHaDo.oddCount} Dương / ${layer4YinYangHaDo.evenCount} Âm (${layer4YinYangHaDo.balanceLabel}), vượng hành ${layer4YinYangHaDo.dominantElement}.`,
  ];

  const advice =
    totalScore >= 80
      ? "Dãy số có trường khí rất đẹp, đồng thuận cao cả về Quẻ Dịch, Bát Môn – Lục Nhâm lẫn Bát Cực Linh Số — rất đáng ưu tiên sử dụng lâu dài."
      : totalScore >= 65
        ? "Dãy số đạt mức Cát, các yếu tố chính thuận hòa, có thể dùng tốt cho giao dịch và công việc thường ngày."
        : totalScore >= 45
          ? "Dãy số ở mức Trung Bình (có cả điểm cát và điểm cần tiết chế). Nếu đang chọn số mới, bạn nên so sánh thêm 2–3 ứng viên khác ở tab «So Sánh Nhiều Số»."
          : "Dãy số có nhiều điểm xung khắc ở Quẻ Thể–Dụng hoặc cặp đuôi Hung tinh — nếu được chọn mới thì nên cân nhắc số khác thuận hơn.";

  return {
    rawInput: input.rawInput,
    digits,
    category: input.category,
    school: input.school,
    ownerProfile,
    totalScore,
    rating,
    layer1MaiHoa,
    layer2DonToan,
    layer3BatCuc,
    layer4YinYangHaDo,
    summaryPoints,
    advice,
  };
}
