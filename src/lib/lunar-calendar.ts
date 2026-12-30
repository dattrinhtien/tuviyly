import {
  EARTHLY_BRANCHES,
  HEAVENLY_STEMS,
  VN_SOLAR_TY_START_OFFSET_MINUTES,
} from "@/data/solar-hours";
import type {
  EarthlyBranchIndex,
  HourMode,
  LunarDateTime,
  YinYang,
} from "@/types/divination";

const PI = Math.PI;
const VN_TIMEZONE = 7;

function jdFromDate(dd: number, mm: number, yy: number): number {
  const a = Math.floor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  let jd =
    dd +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045;
  if (jd < 2299161) {
    jd =
      dd +
      Math.floor((153 * m + 2) / 5) +
      365 * y +
      Math.floor(y / 4) -
      32083;
  }
  return jd;
}

function newMoon(k: number): number {
  const T = k / 1236.85;
  const T2 = T * T;
  const T3 = T2 * T;
  const dr = PI / 180;
  let Jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  Jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 =
    (0.1734 - 0.000393 * T) * Math.sin(M * dr) +
    0.0021 * Math.sin(2 * dr * M);
  C1 -= 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 -= 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 += 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 -= 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 -= 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 += 0.001 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  const deltat =
    T < -11
      ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
      : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return Jd1 + C1 - deltat;
}

function sunLongitude(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525;
  const T2 = T * T;
  const dr = PI / 180;
  const M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.00029 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L = L - PI * 2 * Math.floor(L / (PI * 2));
  return L;
}

function getSunLongitudeSector(dayNumber: number, timeZone: number): number {
  return Math.floor((sunLongitude(dayNumber - 0.5 - timeZone / 24) / PI) * 6);
}

function getNewMoonDay(k: number, timeZone: number): number {
  return Math.floor(newMoon(k) + 0.5 + timeZone / 24);
}

function getLunarMonth11(yy: number, timeZone: number): number {
  const off = jdFromDate(31, 12, yy) - 2415021;
  const k = Math.floor(off / 29.530588853);
  let nm = getNewMoonDay(k, timeZone);
  const sunLong = getSunLongitudeSector(nm, timeZone);
  if (sunLong >= 9) {
    nm = getNewMoonDay(k - 1, timeZone);
  }
  return nm;
}

function getLeapMonthOffset(a11: number, timeZone: number): number {
  const k = Math.floor((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0;
  let i = 1;
  let arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
  do {
    last = arc;
    i++;
    arc = getSunLongitudeSector(getNewMoonDay(k + i, timeZone), timeZone);
  } while (arc !== last && i < 14);
  return i - 1;
}

export function convertSolarToLunarDate(
  dd: number,
  mm: number,
  yy: number,
  timeZone = VN_TIMEZONE
): { day: number; month: number; year: number; isLeapMonth: boolean } {
  const dayNumber = jdFromDate(dd, mm, yy);
  const k = Math.floor((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = getNewMoonDay(k + 1, timeZone);
  if (monthStart > dayNumber) {
    monthStart = getNewMoonDay(k, timeZone);
  }
  let a11 = getLunarMonth11(yy, timeZone);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = yy;
    a11 = getLunarMonth11(yy - 1, timeZone);
  } else {
    lunarYear = yy + 1;
    b11 = getLunarMonth11(yy + 1, timeZone);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = Math.floor((monthStart - a11) / 29);
  let isLeapMonth = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapMonthDiff = getLeapMonthOffset(a11, timeZone);
    if (diff >= leapMonthDiff) {
      lunarMonth = diff + 10;
      if (diff === leapMonthDiff) {
        isLeapMonth = true;
      }
    }
  }
  if (lunarMonth > 12) {
    lunarMonth -= 12;
  }
  if (lunarMonth >= 11 && diff < 4) {
    lunarYear -= 1;
  }
  return { day: lunarDay, month: lunarMonth, year: lunarYear, isLeapMonth };
}

export function getYearCanChi(lunarYear: number): {
  can: string;
  chi: string;
  chiIndex: EarthlyBranchIndex;
  polarity: YinYang;
} {
  const canIndex = (((lunarYear + 6) % 10) + 10) % 10;
  const chiZeroBased = (((lunarYear + 8) % 12) + 12) % 12;
  const chiIndex = (chiZeroBased + 1) as EarthlyBranchIndex;
  const can = HEAVENLY_STEMS[canIndex] ?? "Giáp";
  const chi = EARTHLY_BRANCHES[chiZeroBased]?.name ?? "Tý";
  const polarity: YinYang = chiIndex % 2 === 1 ? "Dương" : "Âm";
  return { can, chi, chiIndex, polarity };
}

export function getBranchName(index: EarthlyBranchIndex): string {
  return EARTHLY_BRANCHES[index - 1]?.name ?? "Tý";
}

export function getYearPolarityByChi(chiIndex: EarthlyBranchIndex): YinYang {
  return chiIndex % 2 === 1 ? "Dương" : "Âm";
}

export function resolveHourBranch(
  solarMonth: number,
  hour: number,
  minute: number,
  hourMode: HourMode
): {
  hourChiIndex: EarthlyBranchIndex;
  hourChi: string;
  isBoundaryHour: boolean;
  boundaryRole: "before" | "after";
  nextHourChiIndex: EarthlyBranchIndex | null;
  nextHourChi: string | null;
  lunarDayDelta: -1 | 0 | 1;
} {
  const totalMinutes = hour * 60 + minute;
  const tyStartOffset =
    hourMode === "solar-vn"
      ? (VN_SOLAR_TY_START_OFFSET_MINUTES[solarMonth] ?? -60)
      : -60;

  // Khi giờ Tý bắt đầu trước 00:00 (offset < 0), khoảng từ tyStartClock..23:59 thuộc ngày Âm hôm sau (+1)
  // Khi giờ Tý bắt đầu sau 00:00 (offset > 0, VD tháng 5 là 00:20), khoảng 00:00..(offset-1) vẫn là giờ Hợi ngày hôm trước (-1)
  const tyStartClock = ((tyStartOffset % 1440) + 1440) % 1440;
  let lunarDayDelta: -1 | 0 | 1 = 0;
  if (tyStartOffset < 0 && totalMinutes >= tyStartClock) {
    lunarDayDelta = 1;
  } else if (tyStartOffset > 0 && totalMinutes < tyStartOffset) {
    lunarDayDelta = -1;
  }

  const shiftedMinutes =
    (((totalMinutes - tyStartOffset) % 1440) + 1440) % 1440;
  const slotIndex = Math.floor(shiftedMinutes / 120) % 12;
  const minuteIntoSlot = shiftedMinutes % 120;

  const hourChiIndex = (slotIndex + 1) as EarthlyBranchIndex;
  const hourChi = getBranchName(hourChiIndex);

  // Giờ khe: trong vòng 5 phút cuối trước mốc chuyển giờ (phút 115..119) hoặc 5 phút đầu (0..4)
  const BOUNDARY_WINDOW = 5;
  let isBoundaryHour = false;
  let boundaryRole: "before" | "after" = "after";
  let nextHourChiIndex: EarthlyBranchIndex | null = null;
  let nextHourChi: string | null = null;

  if (minuteIntoSlot >= 120 - BOUNDARY_WINDOW) {
    isBoundaryHour = true;
    boundaryRole = "after";
    nextHourChiIndex = (((slotIndex + 1) % 12) + 1) as EarthlyBranchIndex;
    nextHourChi = getBranchName(nextHourChiIndex);
  } else if (minuteIntoSlot < BOUNDARY_WINDOW) {
    isBoundaryHour = true;
    boundaryRole = "before";
    // Mới bước qua mốc giao giờ: lấy giờ kề trước để đối chiếu 2 quẻ Giờ Khe
    nextHourChiIndex = (((slotIndex + 11) % 12) + 1) as EarthlyBranchIndex;
    nextHourChi = getBranchName(nextHourChiIndex);
  }

  return {
    hourChiIndex,
    hourChi,
    isBoundaryHour,
    boundaryRole,
    nextHourChiIndex,
    nextHourChi,
    lunarDayDelta,
  };
}

export function solarInputToLunarDateTime(
  solarDate: string,
  solarTime: string,
  hourMode: HourMode
): LunarDateTime {
  const [yStr, mStr, dStr] = solarDate.split("-");
  const [hStr, minStr] = solarTime.split(":");

  const year = Number(yStr) || 2026;
  const month = Number(mStr) || 1;
  const day = Number(dStr) || 1;
  const hour = Number(hStr) || 0;
  const minute = Number(minStr) || 0;

  const hourInfo = resolveHourBranch(month, hour, minute, hourMode);

  // Điều chỉnh ngày Âm lịch khi giao ngày tại giờ Tý (trước 00:00 -> +1 ngày) hoặc giờ Hợi sau 00:00 tháng 5 (-1 ngày)
  const effectiveDate = new Date(year, month - 1, day);
  if (hourInfo.lunarDayDelta !== 0) {
    effectiveDate.setDate(effectiveDate.getDate() + hourInfo.lunarDayDelta);
  }

  const lunar = convertSolarToLunarDate(
    effectiveDate.getDate(),
    effectiveDate.getMonth() + 1,
    effectiveDate.getFullYear()
  );

  const canChi = getYearCanChi(lunar.year);

  return {
    year: lunar.year,
    month: lunar.month,
    day: lunar.day,
    isLeapMonth: lunar.isLeapMonth,
    yearCan: canChi.can,
    yearChi: canChi.chi,
    yearChiIndex: canChi.chiIndex,
    yearPolarity: canChi.polarity,
    hourChi: hourInfo.hourChi,
    hourChiIndex: hourInfo.hourChiIndex,
    isBoundaryHour: hourInfo.isBoundaryHour,
    boundaryRole: hourInfo.boundaryRole,
    nextHourChiIndex: hourInfo.nextHourChiIndex,
    nextHourChi: hourInfo.nextHourChi,
  };
}
