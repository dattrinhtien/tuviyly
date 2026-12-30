import { BRANCHES_META, STEMS_META } from "@/data/lac-viet-age-tables";
import { getElementRelation } from "@/lib/age/pair-scoring";
import { computeFourPillars } from "@/lib/tam-thuc/solar-terms";
import type { FiveElement } from "@/types/age";
import type {
  DaiLucNhamResult,
  LucNhamLesson,
  LucNhamTransmission,
} from "@/types/tam-thuc";

const BRANCH_NAMES = BRANCHES_META.map((b) => b.name);

/** Can ký cung Địa Bàn chuẩn Đại Lục Nhâm */
const STEM_PALACE_BRANCH: Record<string, string> = {
  Giáp: "Dần", Ất: "Thìn", Bính: "Tỵ", Đinh: "Mùi", Mậu: "Tỵ",
  Kỷ: "Mùi", Canh: "Thân", Tân: "Tuất", Nhâm: "Hợi", Quý: "Sửu",
};

/** Quý Nhân Ngày / Đêm theo 10 Thiên Can */
const NOBLE_BRANCH: Record<string, { day: string; night: string }> = {
  Giáp: { day: "Sửu", night: "Mùi" },
  Mậu: { day: "Sửu", night: "Mùi" },
  Canh: { day: "Sửu", night: "Mùi" },
  Ất: { day: "Tý", night: "Thân" },
  Kỷ: { day: "Tý", night: "Thân" },
  Bính: { day: "Hợi", night: "Dậu" },
  Đinh: { day: "Hợi", night: "Dậu" },
  Nhâm: { day: "Tỵ", night: "Mão" },
  Quý: { day: "Tỵ", night: "Mão" },
  Tân: { day: "Ngọ", night: "Dần" },
};

const TWELVE_GENERALS = [
  "Quý Nhân", "Đằng Xà", "Chu Tước", "Lục Hợp",
  "Câu Trận", "Thanh Long", "Thiên Không", "Bạch Hổ",
  "Thái Thường", "Huyền Vũ", "Thái Âm", "Thiên Hậu",
] as const;

/** Hành chuẩn Địa Chi dùng cho Đại Lục Nhâm (Tứ Mộ thuộc Thổ) */
const CLASSIC_BRANCH_ELEMENT: Record<string, FiveElement> = {
  Tý: "Thủy", Sửu: "Thổ", Dần: "Mộc", Mão: "Mộc",
  Thìn: "Thổ", Tỵ: "Hỏa", Ngọ: "Hỏa", Mùi: "Thổ",
  Thân: "Kim", Dậu: "Kim", Tuất: "Thổ", Hợi: "Thủy",
};

function getLiuQin(dayStemEl: FiveElement, branch: string): string {
  const bEl = CLASSIC_BRANCH_ELEMENT[branch] ?? "Thổ";
  const rel = getElementRelation(dayStemEl, bEl);
  if (rel === "Sinh ngược") return "Phụ Mẫu (che chở, giấy tờ)";
  if (rel === "Bình hòa") return "Huynh Đệ (đồng hành, cạnh tranh)";
  if (rel === "Sinh thuận") return "Tử Tôn (giải họa, hanh thông)";
  if (rel === "Khắc thuận") return "Thê Tài (tài lộc, lợi ích)";
  return "Quan Quỷ (áp lực, công danh)";
}

export function calculateDaiLucNham(
  solarDate: string,
  solarTime: string
): DaiLucNhamResult | null {
  const pillars = computeFourPillars(solarDate, solarTime);
  if (!pillars) return null;

  const monthGeneral = pillars.solarTerm.monthGeneralChi;
  const mgIdx = BRANCH_NAMES.indexOf(monthGeneral);
  const hourIdx = pillars.hourChiIndex;

  // 1. Thiên Địa Bàn: đặt Nguyệt Tướng lên cung Giờ xem
  const shift = (mgIdx - hourIdx + 12) % 12;
  const heavenOfEarth = (earthBranch: string): string => {
    const eIdx = BRANCH_NAMES.indexOf(earthBranch);
    return BRANCH_NAMES[(eIdx + shift + 12) % 12];
  };

  // 2. Xác định Quý Nhân & 12 Thiên Tướng (Mão..Thân = ban ngày, Dậu..Dần = ban đêm)
  const isDaytime = hourIdx >= 3 && hourIdx <= 8;
  const nobleCfg = NOBLE_BRANCH[pillars.dayCan] ?? NOBLE_BRANCH.Giáp;
  const nobleBranch = isDaytime ? nobleCfg.day : nobleCfg.night;

  // Tìm cung Địa Bàn mà Thiên Bàn Quý Nhân đang đóng để biết thuận/nghịch
  const nobleHeavenIdx = BRANCH_NAMES.indexOf(nobleBranch);
  const nobleEarthIdx = (nobleHeavenIdx - shift + 12) % 12;
  // Địa bàn Hợi..Thìn (11,0,1,2,3,4) -> thuận; Tỵ..Tuất (5..10) -> nghịch
  const generalForward = nobleEarthIdx <= 4 || nobleEarthIdx === 11;

  const generalOfHeaven = (heavenBranch: string): string => {
    const hIdx = BRANCH_NAMES.indexOf(heavenBranch);
    const offset = generalForward
      ? (hIdx - nobleHeavenIdx + 12) % 12
      : (nobleHeavenIdx - hIdx + 12) % 12;
    return TWELVE_GENERALS[offset];
  };

  const heavenToEarth = BRANCH_NAMES.map((earth) => {
    const heaven = heavenOfEarth(earth);
    return { earth, heaven, general: generalOfHeaven(heaven) };
  });

  // 3. Lập Tứ Khóa
  const dayStemPalace = STEM_PALACE_BRANCH[pillars.dayCan] ?? "Dần";
  const dayStemEl = STEMS_META[pillars.dayCanIndex].element;

  const u1 = heavenOfEarth(dayStemPalace);
  const u2 = heavenOfEarth(u1);
  const u3 = heavenOfEarth(pillars.dayChi);
  const u4 = heavenOfEarth(u3);

  const buildLesson = (
    index: 1 | 2 | 3 | 4,
    label: string,
    lower: string,
    lowerEl: FiveElement,
    upper: string
  ): LucNhamLesson => {
    const uEl = CLASSIC_BRANCH_ELEMENT[upper] ?? "Thổ";
    const rel = getElementRelation(lowerEl, uEl);
    const relLabel =
      rel === "Khắc thuận"
        ? "Hạ khắc Thượng (Tặc)"
        : rel === "Khắc ngược"
          ? "Thượng khắc Hạ (Khắc)"
          : rel === "Sinh thuận"
            ? "Hạ sinh Thượng"
            : rel === "Sinh ngược"
              ? "Thượng sinh Hạ"
              : "Tỷ hòa";
    return {
      index,
      label,
      lower,
      upper,
      general: generalOfHeaven(upper),
      relation: relLabel,
    };
  };

  const fourLessons: [LucNhamLesson, LucNhamLesson, LucNhamLesson, LucNhamLesson] = [
    buildLesson(1, "Khóa 1 (Can Dương)", `${pillars.dayCan} (${dayStemPalace})`, dayStemEl, u1),
    buildLesson(2, "Khóa 2 (Can Âm)", u1, CLASSIC_BRANCH_ELEMENT[u1], u2),
    buildLesson(3, "Khóa 3 (Chi Dương)", pillars.dayChi, CLASSIC_BRANCH_ELEMENT[pillars.dayChi], u3),
    buildLesson(4, "Khóa 4 (Chi Âm)", u3, CLASSIC_BRANCH_ELEMENT[u3], u4),
  ];

  // 4. Rút Tam Truyền (ưu tiên Hạ khắc Thượng -> Thượng khắc Hạ -> lấy Khóa 1)
  const lowerOvercomes = fourLessons.filter((l) => l.relation.includes("Tặc"));
  const upperOvercomes = fourLessons.filter((l) => l.relation.includes("Khắc)"));

  let patternName = "Mão Tinh / Bát Chuyên (không có khắc trực tiếp)";
  let firstBranch = u1;

  if (lowerOvercomes.length === 1) {
    patternName = "Trùng Thẩm Khóa (Tặc Khắc — 1 Hạ khắc Thượng)";
    firstBranch = lowerOvercomes[0].upper;
  } else if (lowerOvercomes.length > 1) {
    patternName = "Tỷ Dụng / Thiệp Hại (nhiều Hạ khắc Thượng)";
    const matched = lowerOvercomes.find(
      (l) => BRANCH_NAMES.indexOf(l.upper) % 2 === pillars.dayCanIndex % 2
    );
    firstBranch = (matched ?? lowerOvercomes[0]).upper;
  } else if (upperOvercomes.length === 1) {
    patternName = "Nguyên Thủ Khóa (1 Thượng khắc Hạ)";
    firstBranch = upperOvercomes[0].upper;
  } else if (upperOvercomes.length > 1) {
    patternName = "Tỷ Dụng Khóa (nhiều Thượng khắc Hạ)";
    const matched = upperOvercomes.find(
      (l) => BRANCH_NAMES.indexOf(l.upper) % 2 === pillars.dayCanIndex % 2
    );
    firstBranch = (matched ?? upperOvercomes[0]).upper;
  }

  const secondBranch = heavenOfEarth(firstBranch);
  const thirdBranch = heavenOfEarth(secondBranch);

  const threeTransmissions: [
    LucNhamTransmission,
    LucNhamTransmission,
    LucNhamTransmission,
  ] = [
    {
      stage: "Sơ Truyền (Khởi đầu)",
      branch: firstBranch,
      general: generalOfHeaven(firstBranch),
      liuQin: getLiuQin(dayStemEl, firstBranch),
      note: "Dấu hiệu phát khởi ban đầu của sự việc.",
    },
    {
      stage: "Trung Truyền (Diễn biến)",
      branch: secondBranch,
      general: generalOfHeaven(secondBranch),
      liuQin: getLiuQin(dayStemEl, secondBranch),
      note: "Quá trình chuyển biến ở chặng giữa.",
    },
    {
      stage: "Mạt Truyền (Kết cục)",
      branch: thirdBranch,
      general: generalOfHeaven(thirdBranch),
      liuQin: getLiuQin(dayStemEl, thirdBranch),
      note: "Xu hướng kết quả cuối cùng.",
    },
  ];

  const summary = `Nguyệt Tướng ${monthGeneral} gia Giờ ${pillars.hourChi} (${isDaytime ? "Ban ngày" : "Ban đêm"}, Quý Nhân tại ${nobleBranch}). Cách cục: ${patternName}. Tam Truyền: ${firstBranch} → ${secondBranch} → ${thirdBranch}.`;

  return {
    pillars,
    monthGeneral,
    isDaytime,
    nobleBranch,
    heavenToEarth,
    fourLessons,
    threeTransmissions,
    patternName,
    summary,
  };
}
