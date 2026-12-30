import { computeFourPillars } from "@/lib/tam-thuc/solar-terms";
import type { DivinationSchool } from "@/types/age";
import type { KyMonPalace, KyMonResult } from "@/types/tam-thuc";

const QI_YI_SEQUENCE = ["Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý", "Đinh", "Bính", "Ất"] as const;

/** Vòng xoay thuận kim đồng hồ 8 cung quanh Trung cung */
const OUTER_RING = [1, 8, 3, 4, 9, 2, 7, 6] as const;

const PALACE_BASE_META: Record<
  number,
  {
    guaTrad: string;
    guaLV: string;
    dir: string;
    star: string;
    starTier: "Cát" | "Bình" | "Hung";
    door: string;
    doorTier: "Cát" | "Bình" | "Hung";
    branches: string[];
  }
> = {
  1: { guaTrad: "Khảm", guaLV: "Khảm", dir: "Chính Bắc", star: "Thiên Bồng", starTier: "Hung", door: "Hưu", doorTier: "Cát", branches: ["Tý"] },
  8: { guaTrad: "Cấn", guaLV: "Cấn", dir: "Đông Bắc", star: "Thiên Nhậm", starTier: "Cát", door: "Sinh", doorTier: "Cát", branches: ["Sửu", "Dần"] },
  3: { guaTrad: "Chấn", guaLV: "Chấn", dir: "Chính Đông", star: "Thiên Xung", starTier: "Cát", door: "Thương", doorTier: "Hung", branches: ["Mão"] },
  4: { guaTrad: "Tốn", guaLV: "Khôn", dir: "Đông Nam", star: "Thiên Phụ", starTier: "Cát", door: "Đỗ", doorTier: "Bình", branches: ["Thìn", "Tỵ"] },
  9: { guaTrad: "Ly", guaLV: "Ly", dir: "Chính Nam", star: "Thiên Anh", starTier: "Bình", door: "Cảnh", doorTier: "Bình", branches: ["Ngọ"] },
  2: { guaTrad: "Khôn", guaLV: "Tốn", dir: "Tây Nam", star: "Thiên Nhuế", starTier: "Hung", door: "Tử", doorTier: "Hung", branches: ["Mùi", "Thân"] },
  7: { guaTrad: "Đoài", guaLV: "Đoài", dir: "Chính Tây", star: "Thiên Trụ", starTier: "Hung", door: "Kinh", doorTier: "Hung", branches: ["Dậu"] },
  6: { guaTrad: "Càn", guaLV: "Càn", dir: "Tây Bắc", star: "Thiên Tâm", starTier: "Cát", door: "Khai", doorTier: "Cát", branches: ["Tuất", "Hợi"] },
  5: { guaTrad: "Trung", guaLV: "Trung", dir: "Trung Cung", star: "Thiên Cầm", starTier: "Cát", door: "—", doorTier: "Bình", branches: [] },
};

const EIGHT_DEITIES = [
  "Trực Phù",
  "Đằng Xà",
  "Thái Âm",
  "Lục Hợp",
  "Bạch Hổ",
  "Huyền Vũ",
  "Cửu Địa",
  "Cửu Thiên",
] as const;

export function calculateKyMon(params: {
  solarDate: string;
  solarTime: string;
  school: DivinationSchool;
}): KyMonResult | null {
  const pillars = computeFourPillars(params.solarDate, params.solarTime);
  if (!pillars) return null;

  const isYang = pillars.solarTerm.isYangDun;
  const dunType = isYang ? "Dương Độn" : "Âm Độn";

  // Xác định Nguyên (Thượng / Trung / Hạ) theo chu kỳ 15 ngày Can Chi Ngày (Phù Đầu)
  const daySexagenary =
    ((pillars.dayCanIndex * 6 - pillars.dayChiIndex * 5) % 60 + 60) % 60;
  const fuTouChi = Math.floor(daySexagenary / 5) * 5 % 12;
  let yuenIdx: 0 | 1 | 2 = 0;
  if ([0, 3, 6, 9].includes(fuTouChi)) yuenIdx = 0; // Tý Ngọ Mão Dậu -> Thượng Nguyên
  else if ([2, 5, 8, 11].includes(fuTouChi)) yuenIdx = 1; // Dần Thân Tỵ Hợi -> Trung Nguyên
  else yuenIdx = 2; // Thìn Tuất Sửu Mùi -> Hạ Nguyên

  const yuenLabels = ["Thượng Nguyên", "Trung Nguyên", "Hạ Nguyên"] as const;
  const yuenLabel = yuenLabels[yuenIdx];
  const juNumber = pillars.solarTerm.yuenJu[yuenIdx];

  // 1. An Địa Bàn Tam Kỳ Lục Nghi
  const earthPlate: Record<number, string> = {};
  for (let i = 0; i < 9; i++) {
    const pNum = isYang
      ? ((juNumber - 1 + i) % 9) + 1
      : (((juNumber - 1 - i) % 9) + 9) % 9 + 1;
    earthPlate[pNum] = QI_YI_SEQUENCE[i];
  }

  // 2. Tìm cung chứa Tuần Thủ giờ -> Trực Phù (sao gốc) & Trực Sử (cửa gốc)
  let xunPalace = 1;
  for (let p = 1; p <= 9; p++) {
    if (earthPlate[p] === pillars.hourXunLeadStem) {
      xunPalace = p;
      break;
    }
  }
  const effectiveXunPalace = xunPalace === 5 ? 2 : xunPalace; // Trung cung ký Khôn 2
  const zhiFuStar = PALACE_BASE_META[xunPalace].star;
  const zhiShiDoor = PALACE_BASE_META[effectiveXunPalace].door;

  // 3. Tìm cung Can Giờ trên Địa Bàn (nếu Can Giờ là Giáp -> dùng Tuần Thủ stem)
  const targetHourStem =
    pillars.hourCan === "Giáp" ? pillars.hourXunLeadStem : pillars.hourCan;
  let hourStemPalace = effectiveXunPalace;
  for (let p = 1; p <= 9; p++) {
    if (earthPlate[p] === targetHourStem) {
      hourStemPalace = p === 5 ? 2 : p;
      break;
    }
  }

  // 4. Tính bước xoay Thiên Bàn (Trực Phù gia Thời Can)
  const ringFromIdx = OUTER_RING.indexOf(effectiveXunPalace as (typeof OUTER_RING)[number]);
  const ringToIdx = OUTER_RING.indexOf(hourStemPalace as (typeof OUTER_RING)[number]);
  const starShift = (ringToIdx - ringFromIdx + 8) % 8;

  // 5. Tính cung Trực Sử (đi thuận Dương Độn / nghịch Âm Độn theo số giờ từ Tuần Thủ)
  const stepsFromXun = pillars.hourCanIndex; // Giáp=0, Ất=1..Quý=9
  const rawZhiShiPalace = isYang
    ? ((xunPalace - 1 + stepsFromXun) % 9) + 1
    : (((xunPalace - 1 - stepsFromXun) % 9) + 9) % 9 + 1;
  const zhiShiPalace = rawZhiShiPalace === 5 ? 2 : rawZhiShiPalace;
  const doorToIdx = OUTER_RING.indexOf(zhiShiPalace as (typeof OUTER_RING)[number]);
  const doorShift = (doorToIdx - ringFromIdx + 8) % 8;

  // 6. Lập đủ 9 cung
  const palaces: Record<number, KyMonPalace> = {};

  for (let idx = 0; idx < 8; idx++) {
    const pNum = OUTER_RING[idx];
    const origStarPalace = OUTER_RING[(idx - starShift + 8) % 8];
    const origDoorPalace = OUTER_RING[(idx - doorShift + 8) % 8];

    // Bát Thần: từ cung Trực Phù (hourStemPalace) đi thuận (Dương) hoặc nghịch (Âm)
    const deityOffset = isYang
      ? (idx - ringToIdx + 8) % 8
      : (ringToIdx - idx + 8) % 8;
    const deity = EIGHT_DEITIES[deityOffset];

    const base = PALACE_BASE_META[pNum];
    const starMeta = PALACE_BASE_META[origStarPalace];
    const doorMeta = PALACE_BASE_META[origDoorPalace];

    const isVoid = base.branches.some((b) =>
      pillars.hourVoidBranches.includes(b)
    );
    const isHorse = base.branches.includes(pillars.horseBranch);

    palaces[pNum] = {
      palaceNum: pNum,
      guaTraditional: base.guaTrad,
      guaLacViet: base.guaLV,
      direction: base.dir,
      earthStem: earthPlate[pNum],
      heavenStem:
        origStarPalace === 2
          ? `${earthPlate[origStarPalace]} · ${earthPlate[5]}`
          : earthPlate[origStarPalace],
      star: origStarPalace === 2 ? `${starMeta.star} · Thiên Cầm` : starMeta.star,
      starTier: starMeta.starTier,
      door: doorMeta.door,
      doorTier: doorMeta.doorTier,
      deity,
      isVoid,
      isHorse,
      isZhiFu: pNum === hourStemPalace,
      isZhiShi: pNum === zhiShiPalace,
    };
  }

  // Trung cung 5
  const midBase = PALACE_BASE_META[5];
  palaces[5] = {
    palaceNum: 5,
    guaTraditional: midBase.guaTrad,
    guaLacViet: midBase.guaLV,
    direction: midBase.dir,
    earthStem: earthPlate[5],
    heavenStem: "—",
    star: midBase.star,
    starTier: "Cát",
    door: "—",
    doorTier: "Bình",
    deity: "—",
    isVoid: false,
    isHorse: false,
    isZhiFu: false,
    isZhiShi: false,
  };

  // Chọn phương hướng cát (Cửa Khai / Hưu / Sinh không bị Tuần Không)
  const bestDirections = OUTER_RING.map((p) => palaces[p])
    .filter((p) => p.doorTier === "Cát" && !p.isVoid)
    .map(
      (p) =>
        `${p.direction} (${p.door} Môn · ${p.star} · ${p.deity})`
    );

  const summary = `Tiết ${pillars.solarTerm.name} · ${dunType} ${juNumber} Cục (${yuenLabel}). Trực Phù là ${zhiFuStar} đóng tại ${palaces[hourStemPalace].direction}, Trực Sử là ${zhiShiDoor} Môn đóng tại ${palaces[zhiShiPalace].direction}.`;

  return {
    pillars,
    school: params.school,
    dunType,
    yuenLabel,
    juNumber,
    zhiFuStar,
    zhiShiDoor,
    palaces,
    bestDirections,
    summary,
  };
}
