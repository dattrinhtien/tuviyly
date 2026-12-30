export type FiveElement = "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ";

export type YinYang = "Dương" | "Âm";

export type EarthlyBranchIndex =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12;

export type BatMonName =
  | "Sinh"
  | "Thương"
  | "Đỗ"
  | "Cảnh"
  | "Tử"
  | "Kinh"
  | "Khai"
  | "Hưu";

export type LucNhamName =
  | "Đại An"
  | "Lưu Niên"
  | "Tốc Hỷ"
  | "Xích Khẩu"
  | "Tiểu Cát"
  | "Vô Vong";

export type DivinationMethodId =
  | "lvdt"
  | "luc-nham-nam"
  | "bat-mon-nam"
  | "mai-hoa"
  | "mai-hoa-viet-dich"
  | "iching-coin";

export type HourMode = "solar-vn" | "standard";

export interface LunarDateTime {
  year: number;
  month: number;
  day: number;
  isLeapMonth: boolean;
  yearCan: string;
  yearChi: string;
  yearChiIndex: EarthlyBranchIndex;
  yearPolarity: YinYang;
  hourChi: string;
  hourChiIndex: EarthlyBranchIndex;
  isBoundaryHour: boolean;
  boundaryRole?: "before" | "after";
  nextHourChiIndex: EarthlyBranchIndex | null;
  nextHourChi: string | null;
}

export interface DivinationInput {
  question: string;
  externalOmen: string;
  inputMode: "solar" | "lunar";
  hourMode: HourMode;
  solarDate: string; // YYYY-MM-DD
  solarTime: string; // HH:mm
  lunarYearChi: EarthlyBranchIndex;
  lunarMonth: number; // 1..12
  lunarDay: number; // 1..30
  lunarHourChi: EarthlyBranchIndex;
  lunarYearNumber?: number;
}

export interface PalaceMeta {
  index: number;
  name: string;
  element: FiveElement;
  polarity: YinYang;
  meaningPolarity?: YinYang;
  numbers: number[];
  direction: string;
  color: string;
  description: string;
}

export interface LvdtHexagramEntry {
  name: string;
  batMon: BatMonName;
  lucNham: LucNhamName;
  yearPolarity: YinYang;
  description: string;
}

export interface LvdtComputedHexagram {
  label: string;
  offset: number;
  batMon: BatMonName;
  lucNham: LucNhamName;
  fullName: string;
  batMonMeta: PalaceMeta;
  lucNhamMeta: PalaceMeta;
  hexagramEntry: LvdtHexagramEntry | null;
  elementRelation: string;
}

export interface LvdtResult {
  yearPolarity: YinYang;
  main: LvdtComputedHexagram;
  subHexagrams: LvdtComputedHexagram[];
  boundaryNextMain: LvdtComputedHexagram | null;
  boundaryRole?: "before" | "after";
}

export interface LucNhamNamResult {
  monthPalace: PalaceMeta;
  dayPalace: PalaceMeta;
  hourPalace: PalaceMeta;
  summary: string;
  boundaryNextHour: PalaceMeta | null;
}

export interface BatMonNamResult {
  monthPalace: PalaceMeta;
  dayPalace: PalaceMeta;
  hourPalace: PalaceMeta;
  seasonNote: string;
  boundaryNextHour: PalaceMeta | null;
}

export interface DivinationMethodMeta {
  id: DivinationMethodId;
  name: string;
  shortName: string;
  phase: 1 | 2;
  tagline: string;
  description: string;
  usesTimeInput: boolean;
}

export type JournalModuleId =
  | DivinationMethodId
  | "tu-vi"
  | "trach-nhat"
  | "tam-thuc"
  | "luan-tuoi"
  | "day-so"
  | "phuong-tay";

export interface JournalEntry {
  id: string;
  createdAt: string;
  methodId: JournalModuleId;
  methodName: string;
  question: string;
  externalOmen?: string;
  lunarLabel: string;
  solarLabel: string;
  resultTitle: string;
  resultSummary: string;
  notes: string;
}
