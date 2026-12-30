import { BRANCHES_META, STEMS_META } from "@/data/lac-viet-age-tables";
import { convertSolarToLunarDate } from "@/lib/lunar-calendar";
import type { FourPillarsBasic, SolarTermInfo } from "@/types/tam-thuc";

const DEG2RAD = Math.PI / 180;

/** 24 Tiết Khí theo kinh độ Mặt Trời (0° = Xuân Phân, mỗi tiết 15°) */
const SOLAR_TERMS_24: ReadonlyArray<{
  name: string;
  isYangDun: boolean;
  yuenJu: [number, number, number];
  monthGeneralChi: string;
}> = [
  { name: "Xuân Phân", isYangDun: true, yuenJu: [3, 9, 6], monthGeneralChi: "Tuất" },
  { name: "Thanh Minh", isYangDun: true, yuenJu: [4, 1, 7], monthGeneralChi: "Tuất" },
  { name: "Cốc Vũ", isYangDun: true, yuenJu: [5, 2, 8], monthGeneralChi: "Dậu" },
  { name: "Lập Hạ", isYangDun: true, yuenJu: [4, 1, 7], monthGeneralChi: "Dậu" },
  { name: "Tiểu Mãn", isYangDun: true, yuenJu: [5, 2, 8], monthGeneralChi: "Thân" },
  { name: "Mang Chủng", isYangDun: true, yuenJu: [6, 3, 9], monthGeneralChi: "Thân" },
  { name: "Hạ Chí", isYangDun: false, yuenJu: [9, 3, 6], monthGeneralChi: "Mùi" },
  { name: "Tiểu Thử", isYangDun: false, yuenJu: [8, 2, 5], monthGeneralChi: "Mùi" },
  { name: "Đại Thử", isYangDun: false, yuenJu: [7, 1, 4], monthGeneralChi: "Ngọ" },
  { name: "Lập Thu", isYangDun: false, yuenJu: [2, 5, 8], monthGeneralChi: "Ngọ" },
  { name: "Xử Thử", isYangDun: false, yuenJu: [1, 4, 7], monthGeneralChi: "Tỵ" },
  { name: "Bạch Lộ", isYangDun: false, yuenJu: [9, 3, 6], monthGeneralChi: "Tỵ" },
  { name: "Thu Phân", isYangDun: false, yuenJu: [7, 1, 4], monthGeneralChi: "Thìn" },
  { name: "Hàn Lộ", isYangDun: false, yuenJu: [6, 9, 3], monthGeneralChi: "Thìn" },
  { name: "Sương Giáng", isYangDun: false, yuenJu: [5, 8, 2], monthGeneralChi: "Mão" },
  { name: "Lập Đông", isYangDun: false, yuenJu: [6, 9, 3], monthGeneralChi: "Mão" },
  { name: "Tiểu Tuyết", isYangDun: false, yuenJu: [5, 8, 2], monthGeneralChi: "Dần" },
  { name: "Đại Tuyết", isYangDun: false, yuenJu: [4, 7, 1], monthGeneralChi: "Dần" },
  { name: "Đông Chí", isYangDun: true, yuenJu: [1, 7, 4], monthGeneralChi: "Sửu" },
  { name: "Tiểu Hàn", isYangDun: true, yuenJu: [2, 8, 5], monthGeneralChi: "Sửu" },
  { name: "Đại Hàn", isYangDun: true, yuenJu: [3, 9, 6], monthGeneralChi: "Tý" },
  { name: "Lập Xuân", isYangDun: true, yuenJu: [8, 5, 2], monthGeneralChi: "Tý" },
  { name: "Vũ Thủy", isYangDun: true, yuenJu: [9, 6, 3], monthGeneralChi: "Hợi" },
  { name: "Kinh Trập", isYangDun: true, yuenJu: [1, 7, 4], monthGeneralChi: "Hợi" },
];

const XUN_LEAD_STEM: Record<number, { name: string; stem: string }> = {
  0: { name: "Giáp Tý", stem: "Mậu" },
  10: { name: "Giáp Tuất", stem: "Kỷ" },
  8: { name: "Giáp Thân", stem: "Canh" },
  6: { name: "Giáp Ngọ", stem: "Tân" },
  4: { name: "Giáp Thìn", stem: "Nhâm" },
  2: { name: "Giáp Dần", stem: "Quý" },
};

function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = Math.floor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  return (
    dd +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

export function sunLongitudeDeg(jdUtc: number): number {
  const T = (jdUtc - 2451545.0) / 36525.0;
  const L0 = ((280.46646 + 36000.76983 * T) % 360 + 360) % 360;
  const M = (((357.52911 + 35999.05029 * T) % 360) + 360) % 360;
  const C =
    1.914602 * Math.sin(M * DEG2RAD) +
    0.019993 * Math.sin(2 * M * DEG2RAD) +
    0.000289 * Math.sin(3 * M * DEG2RAD);
  return ((L0 + C) % 360 + 360) % 360;
}

function getVoidBranches(canIdx: number, chiIdx: number): [string, string] {
  const startChi = (chiIdx - canIdx + 12) % 12;
  const v1 = (startChi + 10) % 12;
  const v2 = (startChi + 11) % 12;
  return [BRANCHES_META[v1].name, BRANCHES_META[v2].name];
}

function getHorseBranch(chiIdx: number): string {
  // Thân Tý Thìn -> Dần; Dần Ngọ Tuất -> Thân; Tỵ Dậu Sửu -> Hợi; Hợi Mão Mùi -> Tỵ
  const mod = chiIdx % 4;
  if (mod === 0) return "Dần"; // Tý(0), Thìn(4), Thân(8)
  if (mod === 1) return "Hợi"; // Sửu(1), Tỵ(5), Dậu(9)
  if (mod === 2) return "Thân"; // Dần(2), Ngọ(6), Tuất(10)
  return "Tỵ"; // Mão(3), Mùi(7), Hợi(11)
}

export function computeFourPillars(
  solarDate: string,
  solarTime: string
): FourPillarsBasic | null {
  const dParts = solarDate.split("-").map(Number);
  const tParts = solarTime.split(":").map(Number);
  if (dParts.length !== 3 || dParts.some((n) => !Number.isFinite(n))) return null;

  const [yy, mm, dd] = dParts;
  const hh = Number.isFinite(tParts[0]) ? tParts[0] : 12;
  const min = Number.isFinite(tParts[1]) ? tParts[1] : 0;

  // Giờ Tý từ 23:00 trở đi tính sang ngày hôm sau
  const dayOffset = hh >= 23 ? 1 : 0;
  const jd = jdFromDate(dd, mm, yy) + dayOffset;
  const jdUtc = jdFromDate(dd, mm, yy) - 0.5 + (hh + min / 60 - 7) / 24;

  const sunLon = sunLongitudeDeg(jdUtc);
  const termIdx = Math.floor(sunLon / 15) % 24;
  const termRaw = SOLAR_TERMS_24[termIdx] ?? SOLAR_TERMS_24[0];
  const solarTerm: SolarTermInfo = {
    index: termIdx,
    name: termRaw.name,
    sunLongitude: Math.round(sunLon * 10) / 10,
    isYangDun: termRaw.isYangDun,
    yuenJu: termRaw.yuenJu,
    monthGeneralChi: termRaw.monthGeneralChi,
  };

  // Chuẩn Tứ Trụ theo Tiết Khí: Năm đổi tại Lập Xuân (315°), Tháng đổi tại 12 Tiết Khí
  // sunLon: 315°..345° -> Tháng Dần (solarMonthOffset=0), ..., 285°..315° -> Tháng Sửu (11)
  const solarMonthOffset = Math.floor(((sunLon - 315 + 360) % 360) / 30); // 0=Dần .. 11=Sửu
  // Nếu đang ở tháng 1 dương lịch (mm===1) hoặc đầu tháng 2 trước Lập Xuân (sunLon 270..315), tính theo năm dương trước
  const solarTermYear = mm <= 2 && sunLon >= 270 && sunLon < 315 ? yy - 1 : yy;
  const yearCanIdx = (((solarTermYear - 4) % 10) + 10) % 10;
  const yearChiIdx = (((solarTermYear - 4) % 12) + 12) % 12;

  const monthChiIdx = (solarMonthOffset + 2) % 12; // 0=Dần -> Chi 2
  const monthCanIdx = (((yearCanIdx % 5) * 2 + 2) + solarMonthOffset) % 10;

  const dayCanIdx = (((jd + 9) % 10) + 10) % 10;
  const dayChiIdx = (((jd + 1) % 12) + 12) % 12;

  const hourChiIdx = Math.floor(((hh + 1) % 24) / 2); // 23-1=Tý(0), 1-3=Sửu(1)...
  const hourCanStart = (dayCanIdx % 5) * 2; // Ngũ Thử Độn
  const hourCanIdx = (hourCanStart + hourChiIdx) % 10;

  const xunKey = (hourChiIdx - hourCanIdx + 12) % 12;
  const xunMeta = XUN_LEAD_STEM[xunKey] ?? XUN_LEAD_STEM[0];

  return {
    solarDate,
    solarTime,
    yearCan: STEMS_META[yearCanIdx].name,
    yearChi: BRANCHES_META[yearChiIdx].name,
    monthCan: STEMS_META[monthCanIdx].name,
    monthChi: BRANCHES_META[monthChiIdx].name,
    dayCan: STEMS_META[dayCanIdx].name,
    dayChi: BRANCHES_META[dayChiIdx].name,
    hourCan: STEMS_META[hourCanIdx].name,
    hourChi: BRANCHES_META[hourChiIdx].name,
    hourChiIndex: hourChiIdx,
    dayChiIndex: dayChiIdx,
    dayCanIndex: dayCanIdx,
    hourCanIndex: hourCanIdx,
    solarTerm,
    hourXunShou: xunMeta.name,
    hourXunLeadStem: xunMeta.stem,
    hourVoidBranches: getVoidBranches(hourCanIdx, hourChiIdx),
    dayVoidBranches: getVoidBranches(dayCanIdx, dayChiIdx),
    horseBranch: getHorseBranch(hourChiIdx),
  };
}
