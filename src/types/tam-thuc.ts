import type { DivinationSchool } from "@/types/age";

export interface SolarTermInfo {
  index: number; // 0..23 (0 = Xuân Phân, 18 = Đông Chí, 6 = Hạ Chí)
  name: string;
  sunLongitude: number;
  isYangDun: boolean; // Đông Chí -> trước Hạ Chí
  yuenJu: [number, number, number]; // [Thượng Nguyên, Trung Nguyên, Hạ Nguyên]
  monthGeneralChi: string; // Nguyệt Tướng (cho Đại Lục Nhâm)
}

export interface FourPillarsBasic {
  solarDate: string;
  solarTime: string;
  yearCan: string;
  yearChi: string;
  monthCan: string;
  monthChi: string;
  dayCan: string;
  dayChi: string;
  hourCan: string;
  hourChi: string;
  hourChiIndex: number; // 0..11
  dayChiIndex: number; // 0..11
  dayCanIndex: number; // 0..9
  hourCanIndex: number; // 0..9
  solarTerm: SolarTermInfo;
  hourXunShou: string; // Tuần Thủ giờ (Giáp Tý, Giáp Tuất...)
  hourXunLeadStem: string; // Mậu, Kỷ, Canh, Tân, Nhâm, Quý
  hourVoidBranches: [string, string]; // Tuần Không giờ
  dayVoidBranches: [string, string]; // Tuần Không ngày
  horseBranch: string; // Dịch Mã giờ
}

export interface KyMonPalace {
  palaceNum: number; // 1..9 (Lạc Thư)
  guaTraditional: string;
  guaLacViet: string;
  direction: string;
  earthStem: string;
  heavenStem: string;
  star: string;
  starTier: "Cát" | "Bình" | "Hung";
  door: string;
  doorTier: "Cát" | "Bình" | "Hung";
  deity: string;
  isVoid: boolean;
  isHorse: boolean;
  isZhiFu: boolean;
  isZhiShi: boolean;
}

export interface KyMonResult {
  pillars: FourPillarsBasic;
  school: DivinationSchool;
  dunType: "Dương Độn" | "Âm Độn";
  yuenLabel: "Thượng Nguyên" | "Trung Nguyên" | "Hạ Nguyên";
  juNumber: number; // 1..9
  zhiFuStar: string;
  zhiShiDoor: string;
  palaces: Record<number, KyMonPalace>; // key 1..9
  bestDirections: string[];
  summary: string;
}

export interface LucNhamLesson {
  index: 1 | 2 | 3 | 4;
  label: string;
  lower: string; // Địa bàn hoặc Can ngày
  upper: string; // Thiên bàn
  general: string; // 12 Thiên Tướng
  relation: string;
}

export interface LucNhamTransmission {
  stage: "Sơ Truyền (Khởi đầu)" | "Trung Truyền (Diễn biến)" | "Mạt Truyền (Kết cục)";
  branch: string;
  general: string;
  liuQin: string; // Lục Thân (Phụ Mẫu, Huynh Đệ, Tử Tôn, Thê Tài, Quan Quỷ)
  note: string;
}

export interface DaiLucNhamResult {
  pillars: FourPillarsBasic;
  monthGeneral: string;
  isDaytime: boolean;
  nobleBranch: string;
  heavenToEarth: Array<{ earth: string; heaven: string; general: string }>;
  fourLessons: [LucNhamLesson, LucNhamLesson, LucNhamLesson, LucNhamLesson];
  threeTransmissions: [
    LucNhamTransmission,
    LucNhamTransmission,
    LucNhamTransmission,
  ];
  patternName: string;
  summary: string;
}

export interface ThaiAtPalaceCell {
  palaceNum: number; // 1..9
  direction: string;
  guaLabel: string;
  deities: string[];
  isThaiAtHere: boolean;
}

export interface ThaiAtResult {
  pillars: FourPillarsBasic;
  school: DivinationSchool;
  targetYear: number;
  juNumber: number; // 1..72
  thaiAtPalace: number;
  vanXuongPalace: number;
  thuyKichPalace: number;
  chuToan: number;
  khachToan: number;
  dinhToan: number;
  verdictLabel: string;
  palaces: Record<number, ThaiAtPalaceCell>;
  summary: string;
}
