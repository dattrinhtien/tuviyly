import { VIETNAM_CITIES, ZODIAC_SIGNS } from "@/data/astrology-data";
import { scoreToRating } from "@/lib/age/pair-scoring";
import type {
  AstrologyChartResult,
  SynastryResult,
  WesternElement,
  ZodiacSignMeta,
} from "@/types/western";

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

function normalizeDeg(deg: number): number {
  return ((deg % 360) + 360) % 360;
}

/** Tính Julian Day từ UTC Date */
function getJulianDayUtc(
  yy: number,
  mm: number,
  dd: number,
  hourUtc: number
): number {
  let y = yy;
  let m = mm;
  if (m <= 2) {
    y -= 1;
    m += 12;
  }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return (
    Math.floor(365.25 * (y + 4716)) +
    Math.floor(30.6001 * (m + 1)) +
    dd +
    hourUtc / 24 +
    B -
    1524.5
  );
}

/** Kinh độ hoàng đạo Mặt Trời (Jean Meeus — chính xác ~0.01°) */
function computeSunLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const L0 = normalizeDeg(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = normalizeDeg(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mrad = M * DEG2RAD;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mrad) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * Mrad) +
    0.000289 * Math.sin(3 * Mrad);
  return normalizeDeg(L0 + C);
}

/** Kinh độ hoàng đạo Mặt Trăng (Meeus rút gọn — chính xác ~0.5°–1°) */
function computeMoonLongitude(jd: number): number {
  const T = (jd - 2451545.0) / 36525.0;
  const L1 = normalizeDeg(218.3164477 + 481267.88123421 * T);
  const D = normalizeDeg(297.8501921 + 445267.1114034 * T) * DEG2RAD;
  const M = normalizeDeg(357.5291092 + 35999.0502909 * T) * DEG2RAD;
  const Mp = normalizeDeg(134.9633964 + 477198.8675055 * T) * DEG2RAD;
  const F = normalizeDeg(93.272095 + 483202.0175233 * T) * DEG2RAD;

  const lon =
    L1 +
    6.288774 * Math.sin(Mp) +
    1.274027 * Math.sin(2 * D - Mp) +
    0.658314 * Math.sin(2 * D) +
    0.213618 * Math.sin(2 * Mp) -
    0.185116 * Math.sin(M) -
    0.114332 * Math.sin(2 * F) +
    0.058793 * Math.sin(2 * D - 2 * Mp) +
    0.057066 * Math.sin(2 * D - M - Mp) +
    0.053322 * Math.sin(2 * D + Mp);
  return normalizeDeg(lon);
}

/** Kinh độ Cung Mọc (Ascendant) theo Local Sidereal Time & vĩ độ */
function computeAscendantLongitude(
  jd: number,
  latDeg: number,
  lonDeg: number
): number {
  const T = (jd - 2451545.0) / 36525.0;
  const gmst = normalizeDeg(
    280.46061837 +
      360.98564736629 * (jd - 2451545.0) +
      0.000387933 * T * T
  );
  const lstRad = normalizeDeg(gmst + lonDeg) * DEG2RAD;
  const epsRad = (23.439291 - 0.0130042 * T) * DEG2RAD;
  const latRad = latDeg * DEG2RAD;

  const y = Math.cos(lstRad);
  const x = -(
    Math.sin(lstRad) * Math.cos(epsRad) +
    Math.tan(latRad) * Math.sin(epsRad)
  );
  const asc = normalizeDeg(Math.atan2(y, x) * RAD2DEG);
  return asc;
}

function longitudeToZodiac(lon: number): {
  sign: ZodiacSignMeta;
  degree: number;
} {
  const norm = normalizeDeg(lon);
  const idx = Math.floor(norm / 30) % 12;
  return {
    sign: ZODIAC_SIGNS[idx] ?? ZODIAC_SIGNS[0],
    degree: Math.round((norm % 30) * 10) / 10,
  };
}

export function calculateAstrologyChart(params: {
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:MM (giờ địa phương VN UTC+7)
  cityId: string;
}): AstrologyChartResult | null {
  const dParts = params.birthDate.split("-").map(Number);
  const tParts = params.birthTime.split(":").map(Number);
  if (dParts.length !== 3 || dParts.some((n) => !Number.isFinite(n))) return null;
  const [yy, mm, dd] = dParts;
  const hh = Number.isFinite(tParts[0]) ? tParts[0] : 12;
  const min = Number.isFinite(tParts[1]) ? tParts[1] : 0;

  const city =
    VIETNAM_CITIES.find((c) => c.id === params.cityId) ?? VIETNAM_CITIES[0];

  // Quy đổi sang giờ UTC (VN = UTC+7)
  const localHour = hh + min / 60;
  const utcHour = localHour - 7;
  const jd = getJulianDayUtc(yy, mm, dd, utcHour);

  const sun = longitudeToZodiac(computeSunLongitude(jd));
  const moon = longitudeToZodiac(computeMoonLongitude(jd));
  const asc = longitudeToZodiac(
    computeAscendantLongitude(jd, city.lat, city.lon)
  );

  const elementCounts: Record<WesternElement, number> = {
    Lửa: 0,
    Đất: 0,
    Khí: 0,
    Nước: 0,
  };
  elementCounts[sun.sign.element]++;
  elementCounts[moon.sign.element]++;
  elementCounts[asc.sign.element]++;

  let dominantElement: WesternElement = sun.sign.element;
  let bestCount = 0;
  (["Lửa", "Đất", "Khí", "Nước"] as const).forEach((el) => {
    if (elementCounts[el] > bestCount) {
      bestCount = elementCounts[el];
      dominantElement = el;
    }
  });

  const bigThreeSynthesis = `Bộ ba cốt lõi (Big Three): Mặt Trời ${sun.sign.nameVi} (bản ngã ${sun.sign.element}) · Mặt Trăng ${moon.sign.nameVi} (nội tâm ${moon.sign.element}) · Cung Mọc ${asc.sign.nameVi} (phong thái bên ngoài ${asc.sign.element}). Nguyên tố nổi trội là ${dominantElement}.`;

  return {
    birthDate: params.birthDate,
    birthTime: params.birthTime,
    cityLabel: city.label,
    sunSign: sun.sign,
    sunDegree: sun.degree,
    moonSign: moon.sign,
    moonDegree: moon.degree,
    ascendantSign: asc.sign,
    ascendantDegree: asc.degree,
    elementCounts,
    dominantElement,
    bigThreeSynthesis,
  };
}

function scoreElementPair(a: WesternElement, b: WesternElement): {
  score: number;
  label: string;
} {
  if (a === b) {
    return { score: 92, label: `Cùng nguyên tố ${a} — đồng điệu sâu sắc` };
  }
  const compatible =
    (a === "Lửa" && b === "Khí") ||
    (a === "Khí" && b === "Lửa") ||
    (a === "Đất" && b === "Nước") ||
    (a === "Nước" && b === "Đất");
  if (compatible) {
    return { score: 86, label: `${a} – ${b} tương trợ hoàn hảo` };
  }
  const tension =
    (a === "Lửa" && b === "Nước") ||
    (a === "Nước" && b === "Lửa") ||
    (a === "Đất" && b === "Khí") ||
    (a === "Khí" && b === "Đất");
  if (tension) {
    return {
      score: 48,
      label: `${a} – ${b} khác biệt mạnh, cần nhường nhịn & thấu hiểu`,
    };
  }
  return {
    score: 68,
    label: `${a} – ${b} bổ sung góc nhìn mới mẻ cho nhau`,
  };
}

export function calculateSynastry(
  personA: AstrologyChartResult,
  personB: AstrologyChartResult
): SynastryResult {
  const diff = Math.abs(personA.sunSign.index - personB.sunSign.index);
  const dist = Math.min(diff, 12 - diff);

  let aspectName = "Góc trung tính";
  let aspectScore = 65;
  if (dist === 0) {
    aspectName = "Trùng tụ (Conjunction · 0°) — Đồng điệu bản chất";
    aspectScore = 84;
  } else if (dist === 4) {
    aspectName = "Tam hợp (Trine · 120°) — Hài hòa tự nhiên nhất";
    aspectScore = 95;
  } else if (dist === 2) {
    aspectName = "Lục hợp (Sextile · 60°) — Hỗ trợ & truyền cảm hứng";
    aspectScore = 86;
  } else if (dist === 6) {
    aspectName = "Đối đỉnh (Opposition · 180°) — Hút nhau như nam châm";
    aspectScore = 76;
  } else if (dist === 3) {
    aspectName = "Vuông góc (Square · 90°) — Nhiều thử thách để trưởng thành";
    aspectScore = 46;
  } else {
    aspectName = "Bán lục hợp / Bất đồng bộ (30°/150°) — Cần học cách thích nghi";
    aspectScore = 58;
  }

  const sunEl = scoreElementPair(
    personA.sunSign.element,
    personB.sunSign.element
  );
  const moonEl = scoreElementPair(
    personA.moonSign.element,
    personB.moonSign.element
  );
  const ascEl = scoreElementPair(
    personA.ascendantSign.element,
    personB.ascendantSign.element
  );

  const score = Math.round(
    aspectScore * 0.35 + sunEl.score * 0.25 + moonEl.score * 0.25 + ascEl.score * 0.15
  );
  const rating = scoreToRating(score);

  const summary = `Mặt Trời ${personA.sunSign.nameVi} – ${personB.sunSign.nameVi} tạo góc ${aspectName}. Cảm xúc nội tâm (Mặt Trăng ${personA.moonSign.nameVi} – ${personB.moonSign.nameVi}): ${moonEl.label.toLowerCase()}.`;
  const advice =
    score >= 80
      ? "Cặp đôi có độ tương hợp rất cao cả về mục tiêu sống lẫn nhịp điệu cảm xúc — dễ đồng hành bền lâu."
      : score >= 65
        ? "Mối quan hệ thuận hòa và bổ trợ tốt; chỉ cần tôn trọng phong cách giao tiếp riêng của mỗi người."
        : "Hai bạn có nhiều điểm khác biệt thú vị nhưng dễ va chạm khi nóng vội — chìa khóa là lắng nghe nhu cầu cảm xúc (Cung Mặt Trăng) của nhau.";

  return {
    personA,
    personB,
    score,
    rating,
    aspectName,
    elementHarmony: sunEl.label,
    summary,
    advice,
  };
}
