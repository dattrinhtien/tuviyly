import {
  BRANCHES_META,
  CLASSIC_GUA_BY_NUMBER,
  CLASSIC_NAP_AM_PAIRS,
  LAC_VIET_GUA_BY_NUMBER,
  NAP_AM_PAIRS,
  STEMS_META,
  TRACH_GROUP_BY_GUA,
} from "@/data/lac-viet-age-tables";
import type {
  DivinationSchool,
  Gender,
  GuaName,
  PersonProfile,
} from "@/types/age";

/**
 * Tính Cung Phi theo Hệ Lạc Việt (7=Ly, 9=Đoài) hoặc Hệ Phổ Biến (7=Đoài, 9=Ly).
 * (Nam 5→Khôn, Nữ 5→Cấn).
 */
export function computeCungPhi(
  year: number,
  gender: Gender,
  school: DivinationSchool = "lac-viet"
): GuaName {
  const s = ((year % 9) + 9) % 9 || 9;
  let num = gender === "Nam" ? (11 - s) % 9 : (4 + s) % 9;
  if (num <= 0) num += 9;
  if (num === 5) {
    num = gender === "Nam" ? 2 : 8;
  }
  const map =
    school === "lac-viet" ? LAC_VIET_GUA_BY_NUMBER : CLASSIC_GUA_BY_NUMBER;
  return map[num] ?? "Khảm";
}

export function computeLacVietCungPhi(year: number, gender: Gender): GuaName {
  return computeCungPhi(year, gender, "lac-viet");
}

export function buildPersonProfile(
  year: number,
  gender: Gender,
  school: DivinationSchool = "lac-viet"
): PersonProfile {
  const canIdx = (((year - 4) % 10) + 10) % 10;
  const chiIdx = (((year - 4) % 12) + 12) % 12;
  const sexagenaryIdx = (((year - 4) % 60) + 60) % 60;

  const stem = STEMS_META[canIdx] ?? STEMS_META[0];
  const branch = BRANCHES_META[chiIdx] ?? BRANCHES_META[0];
  const napAmTable =
    school === "lac-viet" ? NAP_AM_PAIRS : CLASSIC_NAP_AM_PAIRS;
  const napAm = napAmTable[Math.floor(sexagenaryIdx / 2)] ?? napAmTable[0];
  const menhQuai = computeCungPhi(year, gender, school);
  const menhTrach = TRACH_GROUP_BY_GUA[menhQuai];

  return {
    year,
    gender,
    can: stem.name,
    chi: branch.name,
    canChi: `${stem.name} ${branch.name}`,
    canElement: stem.element,
    canPolarity: stem.polarity,
    haDoElement: stem.haDoElement,
    haDoPalace: stem.haDoPalace,
    haDoNumber: stem.haDoNumber,
    haDoPolarity: stem.haDoPolarity,
    chiElement: branch.element,
    chiPolarity: branch.polarity,
    napAmName: napAm.name,
    napAmElement: napAm.element,
    napAmPolarity: stem.polarity, // Can Dương -> Mệnh Dương, Can Âm -> Mệnh Âm
    menhQuai,
    menhTrach,
  };
}
