import type {
  DivinationSchool,
  FiveElement,
  Gender,
  PersonProfile,
  RatingLevel,
} from "@/types/age";
import type { BatMonName, LucNhamName } from "@/types/divination";
import type { MaiHoaResult, TrigramNumber } from "@/types/iching";

export type NumberCategory = "phone" | "bank" | "plate" | "house" | "other";

export type BatCucStarName =
  | "Sinh Khí"
  | "Thiên Y"
  | "Diên Niên"
  | "Phục Vị"
  | "Tuyệt Mệnh"
  | "Ngũ Quỷ"
  | "Lục Sát"
  | "Họa Hại";

export interface BatCucPairItem {
  rawPair: string;
  normalizedPair: string;
  star: BatCucStarName;
  isAuspicious: boolean;
  level: 1 | 2 | 3 | 4; // 1 = năng lượng mạnh nhất
  score: number;
  meaning: string;
  hasZeroHidden: boolean;
  hasFiveBridge: boolean;
}

export interface NumberMaiHoaLayer {
  score: number; // 0..100
  firstHalfDigits: string;
  secondHalfDigits: string;
  firstSum: number;
  secondSum: number;
  totalSum: number;
  maiHoaResult: MaiHoaResult;
  tiElement: FiveElement;
  yongElement: FiveElement;
  changedYongElement: FiveElement;
  mainTiYongLabel: string;
  changedTiYongLabel: string;
  ownerFitNote: string | null;
}

export interface NumberDonToanLayer {
  score: number; // 0..100
  batMon: BatMonName;
  batMonElement: FiveElement;
  batMonNote: string;
  lucNham: LucNhamName;
  lucNhamElement: FiveElement;
  fullName: string;
  outerInnerRelation: string;
  dictionaryMeaning: string;
  isTraditionalMapping: boolean;
}

export interface NumberBatCucLayer {
  score: number; // 0..100
  pairs: BatCucPairItem[];
  auspiciousCount: number;
  inauspiciousCount: number;
  endingPair: BatCucPairItem | null;
  summary: string;
}

export interface NumberYinYangHaDoLayer {
  score: number; // 0..100
  oddCount: number;
  evenCount: number;
  balanceLabel: string;
  elementCounts: Record<FiveElement, number>;
  dominantElement: FiveElement;
  missingElements: FiveElement[];
  ownerFitNote: string | null;
}

export interface NumberAnalysisResult {
  rawInput: string;
  digits: string;
  category: NumberCategory;
  school: DivinationSchool;
  ownerProfile: PersonProfile | null;
  totalScore: number; // 0..100
  rating: RatingLevel;
  layer1MaiHoa: NumberMaiHoaLayer;
  layer2DonToan: NumberDonToanLayer;
  layer3BatCuc: NumberBatCucLayer;
  layer4YinYangHaDo: NumberYinYangHaDoLayer;
  summaryPoints: string[];
  advice: string;
}

export interface NumberAnalysisInput {
  rawInput: string;
  category: NumberCategory;
  school: DivinationSchool;
  ownerYear?: number | null;
  ownerGender?: Gender;
}

export type OmenInputMethod =
  | "object-direction"
  | "count-sound"
  | "text-phrase"
  | "color-weather";

export interface OmenSelectionPayload {
  method: OmenInputMethod;
  objectTrigram: TrigramNumber;
  directionId: DirectionId;
  countA: number;
  countB: number;
  useTwoCounts: boolean;
  phrase: string;
  colorTrigram: TrigramNumber;
  weatherTrigram: TrigramNumber;
}

export type DirectionId =
  | "bac"
  | "dong-bac"
  | "dong"
  | "dong-nam"
  | "nam"
  | "tay-nam"
  | "tay"
  | "tay-bac";
