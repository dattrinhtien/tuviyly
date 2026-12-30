import type { DivinationSchool, FiveElement, RatingLevel } from "@/types/age";

export type TrachNhatEventType =
  | "general"
  | "wedding"
  | "opening"
  | "groundbreaking"
  | "moving"
  | "travel"
  | "contract"
  | "medical";

export interface TrucMeta {
  name: string;
  tier: "Cát" | "Bình" | "Hung";
  summary: string;
  goodFor: string[];
  avoidFor: string[];
}

export interface MansionMeta {
  index: number; // 0..27
  name: string;
  animal: string;
  element: string;
  isAuspicious: boolean;
  summary: string;
}

export interface HourFortuneItem {
  chi: string;
  timeRange: string;
  starName: string;
  isHoangDao: boolean;
}

export interface DayAnalysisResult {
  solarDate: string; // YYYY-MM-DD
  weekdayLabel: string;
  lunarDay: number;
  lunarMonth: number;
  lunarYear: number;
  isLeapMonth: boolean;
  yearCanChi: string;
  monthCanChi: string;
  dayCanChi: string;
  dayCan: string;
  dayChi: string;
  dayNapAmName: string;
  dayNapAmElement: FiveElement;
  truc: TrucMeta;
  mansion: MansionMeta;
  isHoangDaoDay: boolean;
  hoangDaoDayStar: string;
  hoangDaoHours: HourFortuneItem[];
  hyThanDirection: string;
  taiThanDirection: string;
  taboos: string[];
  ownerNote: string | null;
  eventLabel: string;
  eventFitTier: "Rất hợp" | "Dùng được" | "Nên tránh";
  eventSpecificAdvice: string;
  score: number; // 0..100
  rating: RatingLevel;
  verdictSummary: string;
  school: DivinationSchool;
}
