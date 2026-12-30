import {
  NUMEROLOGY_MEANINGS,
  PERSONAL_YEAR_MEANINGS,
  PYTHAGORAS_ARROWS_META,
} from "@/data/numerology-data";
import type {
  CoreNumber,
  NumerologyResult,
  PinnacleCycle,
  PythagorasArrow,
} from "@/types/western";

const LETTER_VALUES: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

const BASE_VOWELS = new Set(["A", "E", "I", "O", "U"]);

/** Chuẩn hóa họ tên tiếng Việt về chữ in hoa A–Z không dấu */
export function normalizeVietnameseName(raw: string): string {
  return raw
    .replace(/Đ/g, "D")
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sumDigitsOfNumber(n: number): number {
  let s = 0;
  let cur = Math.abs(Math.floor(n));
  while (cur > 0) {
    s += cur % 10;
    cur = Math.floor(cur / 10);
  }
  return s;
}

export function reduceToCoreNumber(n: number, keepMaster = true): CoreNumber {
  let cur = Math.max(1, Math.floor(Math.abs(n)));
  while (cur > 9) {
    if (keepMaster && (cur === 11 || cur === 22 || cur === 33)) {
      return cur as CoreNumber;
    }
    cur = sumDigitsOfNumber(cur);
  }
  return (cur || 1) as CoreNumber;
}

function reduceSingleDigit(n: number): number {
  let cur = Math.abs(Math.floor(n));
  while (cur > 9) {
    cur = sumDigitsOfNumber(cur);
  }
  return cur;
}

function isVowelInWord(word: string, idx: number): boolean {
  const ch = word[idx];
  if (BASE_VOWELS.has(ch)) return true;
  if (ch !== "Y") return false;
  // Quy tắc Pythagoras cho Y: là nguyên âm khi từ không có nguyên âm A/E/I/O/U liền kề
  const prev = idx > 0 ? word[idx - 1] : "";
  const next = idx < word.length - 1 ? word[idx + 1] : "";
  return !BASE_VOWELS.has(prev) && !BASE_VOWELS.has(next);
}

export function calculateNumerology(params: {
  fullName: string;
  birthDate: string; // YYYY-MM-DD
  targetYear: number;
}): NumerologyResult | null {
  const parts = params.birthDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const [yy, mm, dd] = parts;
  if (yy < 1900 || yy > 2100 || mm < 1 || mm > 12 || dd < 1 || dd > 31) {
    return null;
  }

  const normalizedName = normalizeVietnameseName(params.fullName);
  const words = normalizedName.split(" ").filter(Boolean);

  // 1. Đường đời (Life Path): rút gọn riêng từng thành phần ngày/tháng/năm rồi cộng
  const dReduced = reduceToCoreNumber(dd);
  const mReduced = reduceToCoreNumber(mm);
  const yReduced = reduceToCoreNumber(sumDigitsOfNumber(yy));
  const lifePath = reduceToCoreNumber(dReduced + mReduced + yReduced);

  // 2. Sứ mệnh (Expression), Linh hồn (Soul Urge), Nhân cách (Personality)
  let allSum = 0;
  let vowelSum = 0;
  let consonantSum = 0;

  for (const word of words) {
    let wAll = 0;
    let wVowel = 0;
    let wCons = 0;
    for (let i = 0; i < word.length; i++) {
      const val = LETTER_VALUES[word[i]] ?? 0;
      if (!val) continue;
      wAll += val;
      if (isVowelInWord(word, i)) wVowel += val;
      else wCons += val;
    }
    allSum += reduceToCoreNumber(wAll);
    if (wVowel > 0) vowelSum += reduceToCoreNumber(wVowel);
    if (wCons > 0) consonantSum += reduceToCoreNumber(wCons);
  }

  const expression = allSum > 0 ? reduceToCoreNumber(allSum) : lifePath;
  const soulUrge = vowelSum > 0 ? reduceToCoreNumber(vowelSum) : expression;
  const personality =
    consonantSum > 0 ? reduceToCoreNumber(consonantSum) : expression;
  const birthdayNumber = reduceToCoreNumber(dd);

  // 3. Năm Cá Nhân (Personal Year)
  const pySum =
    reduceSingleDigit(dd) +
    reduceSingleDigit(mm) +
    reduceSingleDigit(sumDigitsOfNumber(params.targetYear));
  const personalYear = reduceSingleDigit(pySum) || 9;
  const personalYearMeaning =
    PERSONAL_YEAR_MEANINGS[personalYear] ?? PERSONAL_YEAR_MEANINGS[1];

  // 4. Biểu đồ Ngày sinh Pythagoras 3×3 (1..9)
  const gridCounts: Record<number, number> = {
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0,
  };
  const dateDigits = `${dd}${mm}${yy}`;
  for (const ch of dateDigits) {
    const num = Number(ch);
    if (num >= 1 && num <= 9) {
      gridCounts[num]++;
    }
  }

  const arrows: PythagorasArrow[] = [];
  for (const meta of PYTHAGORAS_ARROWS_META) {
    const [a, b, c] = meta.digits;
    if (gridCounts[a] > 0 && gridCounts[b] > 0 && gridCounts[c] > 0) {
      arrows.push({
        id: meta.id,
        digits: meta.digits,
        name: meta.strengthName,
        type: "strength",
        description: meta.strengthDesc,
      });
    } else if (
      gridCounts[a] === 0 &&
      gridCounts[b] === 0 &&
      gridCounts[c] === 0
    ) {
      arrows.push({
        id: meta.id,
        digits: meta.digits,
        name: meta.emptyName,
        type: "empty",
        description: meta.emptyDesc,
      });
    }
  }

  // 5. 4 Đỉnh cao (Pinnacles) & 4 Thử thách (Challenges)
  const d1 = reduceSingleDigit(dd);
  const m1 = reduceSingleDigit(mm);
  const y1 = reduceSingleDigit(sumDigitsOfNumber(yy));
  const lpSingle = reduceSingleDigit(lifePath);

  const p1End = 36 - lpSingle;
  const p2End = p1End + 9;
  const p3End = p2End + 9;

  const p1Num = reduceToCoreNumber(m1 + d1);
  const p2Num = reduceToCoreNumber(d1 + y1);
  const p3Num = reduceToCoreNumber(p1Num + p2Num);
  const p4Num = reduceToCoreNumber(m1 + y1);

  const c1Num = Math.abs(m1 - d1);
  const c2Num = Math.abs(d1 - y1);
  const c3Num = Math.abs(c1Num - c2Num);
  const c4Num = Math.abs(m1 - y1);

  const pinnacles: PinnacleCycle[] = [
    {
      cycle: 1,
      ageRange: `0 – ${p1End} tuổi`,
      pinnacleNumber: p1Num,
      challengeNumber: c1Num,
      meaning: NUMEROLOGY_MEANINGS[p1Num].title,
    },
    {
      cycle: 2,
      ageRange: `${p1End + 1} – ${p2End} tuổi`,
      pinnacleNumber: p2Num,
      challengeNumber: c2Num,
      meaning: NUMEROLOGY_MEANINGS[p2Num].title,
    },
    {
      cycle: 3,
      ageRange: `${p2End + 1} – ${p3End} tuổi`,
      pinnacleNumber: p3Num,
      challengeNumber: c3Num,
      meaning: NUMEROLOGY_MEANINGS[p3Num].title,
    },
    {
      cycle: 4,
      ageRange: `Từ ${p3End + 1} tuổi trở đi`,
      pinnacleNumber: p4Num,
      challengeNumber: c4Num,
      meaning: NUMEROLOGY_MEANINGS[p4Num].title,
    },
  ];

  return {
    fullName: params.fullName.trim() || "Người dùng",
    normalizedName,
    birthDate: params.birthDate,
    lifePath,
    expression,
    soulUrge,
    personality,
    birthdayNumber,
    personalYear,
    personalYearTarget: params.targetYear,
    personalYearMeaning,
    gridCounts,
    arrows,
    pinnacles,
  };
}
