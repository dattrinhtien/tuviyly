import type { RatingLevel } from "@/types/age";

export type CoreNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 11 | 22 | 33;

export interface NumerologyMeaning {
  number: CoreNumber;
  title: string;
  keywords: string[];
  strengths: string;
  challenges: string;
  career: string;
  advice: string;
}

export interface PythagorasArrow {
  id: string;
  digits: [number, number, number];
  name: string;
  type: "strength" | "empty";
  description: string;
}

export interface PinnacleCycle {
  cycle: 1 | 2 | 3 | 4;
  ageRange: string;
  pinnacleNumber: CoreNumber;
  challengeNumber: number;
  meaning: string;
}

export interface NumerologyResult {
  fullName: string;
  normalizedName: string;
  birthDate: string; // YYYY-MM-DD
  lifePath: CoreNumber;
  expression: CoreNumber;
  soulUrge: CoreNumber;
  personality: CoreNumber;
  birthdayNumber: CoreNumber;
  personalYear: number;
  personalYearTarget: number;
  personalYearMeaning: string;
  gridCounts: Record<number, number>; // 1..9
  arrows: PythagorasArrow[];
  pinnacles: PinnacleCycle[];
}

export type ZodiacId =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type WesternElement = "Lửa" | "Đất" | "Khí" | "Nước";
export type WesternModality = "Thống Lĩnh" | "Kiên Định" | "Linh Hoạt";

export interface ZodiacSignMeta {
  id: ZodiacId;
  index: number; // 0..11
  nameVi: string;
  nameEn: string;
  symbol: string;
  dateRange: string;
  element: WesternElement;
  modality: WesternModality;
  ruler: string;
  sunSummary: string;
  moonSummary: string;
  ascendantSummary: string;
  strengths: string;
  weaknesses: string;
  careerLove: string;
}

export interface AstrologyChartResult {
  birthDate: string;
  birthTime: string;
  cityLabel: string;
  sunSign: ZodiacSignMeta;
  sunDegree: number; // 0..29.9
  moonSign: ZodiacSignMeta;
  moonDegree: number;
  ascendantSign: ZodiacSignMeta;
  ascendantDegree: number;
  elementCounts: Record<WesternElement, number>;
  dominantElement: WesternElement;
  bigThreeSynthesis: string;
}

export interface SynastryResult {
  personA: AstrologyChartResult;
  personB: AstrologyChartResult;
  score: number; // 0..100
  rating: RatingLevel;
  aspectName: string;
  elementHarmony: string;
  summary: string;
  advice: string;
}
