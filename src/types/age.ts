export type DivinationSchool = "lac-viet" | "pho-bien";
export type FiveElement = "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ";
export type Polarity = "Dương" | "Âm";
export type Gender = "Nam" | "Nữ";

export type GuaName =
  | "Khảm"
  | "Khôn"
  | "Chấn"
  | "Tốn"
  | "Càn"
  | "Đoài"
  | "Cấn"
  | "Ly";

export type TrachGroup = "Đông Tứ Trạch" | "Tây Tứ Trạch";

export type BatTrachRelation =
  | "Sinh Khí"
  | "Thiên Y"
  | "Phúc Đức"
  | "Phục Vị"
  | "Họa Hại"
  | "Lục Sát"
  | "Tuyệt Mạng"
  | "Ngũ Quỷ";

export type ElementRelation =
  | "Sinh thuận"
  | "Sinh ngược"
  | "Khắc thuận"
  | "Khắc ngược"
  | "Bình hòa";

export type PairRole = "spouse" | "parent-child" | "sibling";

export type RatingLevel = "Đại Cát" | "Cát" | "Trung Bình" | "Bất Lợi" | "Hung";

export interface PersonProfile {
  year: number;
  gender: Gender;
  can: string;
  chi: string;
  canChi: string;
  canElement: FiveElement;
  canPolarity: Polarity;
  haDoElement: FiveElement;
  haDoPalace: string;
  haDoNumber: number;
  haDoPolarity: Polarity;
  chiElement: FiveElement;
  chiPolarity: Polarity;
  napAmName: string;
  napAmElement: FiveElement;
  napAmPolarity: Polarity;
  menhQuai: GuaName;
  menhTrach: TrachGroup;
}

export interface FamilyMemberInput {
  id: string;
  label: string;
  roleType: "husband" | "wife" | "child";
  year: number;
  gender: Gender;
}

export interface FamilyProfileInput {
  husbandYear: number;
  wifeYear: number;
  children: Array<{
    id: string;
    year: number;
    gender: Gender;
  }>;
}

export interface StemBreakdown {
  score: number; // 0..100
  canRelation: ElementRelation;
  canRelationScore: number;
  canPolarityLabel: string;
  canPolarityScore: number;
  haDoRelation: ElementRelation;
  haDoRelationScore: number;
  haDoPolarityLabel: string;
  haDoPolarityScore: number;
  isCanHop: boolean;
  isCanXung: boolean;
  hopXungScore: number;
}

export interface DestinyBreakdown {
  score: number; // 0..100
  napAmRelation: ElementRelation;
  napAmRelationScore: number;
  napAmPolarityLabel: string;
  napAmPolarityScore: number;
  batTrachRelation: BatTrachRelation;
  batTrachScore: number;
  sameTrachGroup: boolean;
}

export interface BranchBreakdown {
  score: number; // 0..100
  tags: Array<{
    label: string;
    tone: "good" | "neutral" | "bad";
  }>;
  summary: string;
}

export interface PairEvaluation {
  id: string;
  label: string;
  role: PairRole;
  personA: PersonProfile;
  personB: PersonProfile;
  genderWeightNote?: string;
  genderFactor: number; // hệ số ưu tiên vai vế & giới tính (1.0 mặc định)
  totalScore: number; // 0..100
  rating: RatingLevel;
  stem: StemBreakdown;
  destiny: DestinyBreakdown;
  branch: BranchBreakdown;
  highlights: string[];
}

export interface FamilyAnalysisResult {
  husband: PersonProfile;
  wife: PersonProfile;
  children: Array<{
    id: string;
    label: string;
    isYoungest: boolean;
    profile: PersonProfile;
  }>;
  pairs: PairEvaluation[];
  familyScore: number; // 0..100
  familyRating: RatingLevel;
  focusSummary: string;
  narrativeParagraphs: string[];
  remedySuggestions: string[];
}

export interface BirthYearCandidate {
  year: number;
  canChi: string;
  napAmName: string;
  napAmElement: FiveElement;
  boyScore: number;
  boyRating: RatingLevel;
  boyMotherScore: number;
  boyFatherScore: number;
  girlScore: number;
  girlRating: RatingLevel;
  girlMotherScore: number;
  girlFatherScore: number;
  bestGender: Gender;
  bestScore: number;
}

export interface MarriageCandidate {
  year: number;
  profile: PersonProfile;
  evaluation: PairEvaluation;
}

export type SclvMode = "plan" | "predict";

export interface SclvLayerAResult {
  husbandAge: number;
  wifeAge: number;
  sumAge: number;
  remainder: number;
  isEven: boolean;
  isInYear: boolean; // theo A2: tháng sinh 1..10 là trong năm, 11..12 là ngoài năm
  predictedGender: Gender;
  stepsText: string;
}

export interface SclvLayerBResult {
  motherConceptionAge: number;
  conceptionLunarMonth: number;
  predictedGender: Gender | null; // null nếu ngoài khoảng 18..45
  inRange: boolean;
}

export interface SclvLayerCResult {
  motherBirthAge: number;
  birthLunarMonth: number;
  formulaSum: number; // 68 + N - a
  isSameParity: boolean;
  predictedGender: Gender;
}

export interface SclvMonthPlanItem {
  conceptionLunarYear: number;
  conceptionLunarMonth: number;
  conceptionSolarRange: string;
  expectedBirthLunarYear: number;
  expectedBirthLunarMonth: number;
  expectedBirthIsLeap: boolean;
  expectedBirthSolarRange: string;
  hasLeapMonthBetween: boolean;
  layerA: SclvLayerAResult;
  layerB: SclvLayerBResult;
  layerC: SclvLayerCResult;
  matchCount: number; // 0..3
  maxAvailableLayers: number; // 3 (hoặc 2 nếu tuổi mẹ ngoài 18..45)
  matchedTarget: boolean;
}

export interface SclvPreset {
  husbandYear: number;
  wifeYear: number;
  targetBirthYear: number;
  targetGender: Gender;
}
