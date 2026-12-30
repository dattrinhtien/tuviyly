import type { FiveElement, YinYang } from "./divination";

export type TrigramNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface TrigramInfo {
  number: TrigramNumber; // Tiên Thiên: 1 Càn, 2 Đoài, 3 Ly, 4 Chấn, 5 Tốn, 6 Khảm, 7 Cấn, 8 Khôn
  name: string;
  symbol: string;
  nature: string;
  element: FiveElement;
  direction: string;
  lines: [boolean, boolean, boolean]; // bottom to top: true = Dương (—), false = Âm (- -)
}

export interface LacVietTrigramInfo {
  number: TrigramNumber; // Khớp key của TRIGRAMS (1 Càn, 2 Đoài, 3 Ly, 4 Chấn, 5 Tốn, 6 Khảm, 7 Cấn, 8 Khôn)
  vietDichOrder: TrigramNumber; // Thứ tự lập quẻ Việt Dịch (4 Tốn, 5 Chấn)
  name: string;
  symbol: string;
  nature: string;
  element: FiveElement; // Hành chính theo Hậu Thiên Lạc Việt
  napQuaiLabel: string; // VD: "Âm Kim đới Thủy", "Âm Hỏa đới Thổ", "Âm Kim", "Âm Mộc"...
  polarity: YinYang;
  virtue: string; // Đức quẻ ngắn gọn
  people: string;
  body: string;
  animals: string;
  objects: string;
  color: string;
  direction: string; // Phương vị Hậu Thiên Lạc Việt
  keywords: readonly string[]; // Từ khóa nhận diện Ngoại ứng
}

export type HaoTrend = "tốt" | "trung-tính" | "nghiêng-hung";

export interface HaoTextEntry {
  index: 1 | 2 | 3 | 4 | 5 | 6;
  name: string; // Sơ Cửu, Lục Nhị, Cửu Tam...
  han: string;
  hanViet: string;
  meaning: string;
  trend: HaoTrend;
}

export interface HexagramScripture {
  kingWen: number;
  thoanTu: {
    han: string;
    hanViet: string;
    meaning: string;
  };
  haoTu: [
    HaoTextEntry,
    HaoTextEntry,
    HaoTextEntry,
    HaoTextEntry,
    HaoTextEntry,
    HaoTextEntry,
  ];
  luanLacViet: string;
}

export interface OmenMatch {
  trigramNumber: TrigramNumber;
  trigramName: string;
  symbol: string;
  matchedKeywords: string[];
  appearsIn: ("Chính" | "Hỗ" | "Biến")[];
}

export interface MaiHoaLacVietAnalysis {
  verdictBadge: "Điềm tốt" | "Trung tính" | "Nghiêng khó";
  mainUpper: LacVietTrigramInfo;
  mainLower: LacVietTrigramInfo;
  nuclearUpper: LacVietTrigramInfo;
  nuclearLower: LacVietTrigramInfo;
  changedUpper: LacVietTrigramInfo;
  changedLower: LacVietTrigramInfo;
  // Lời đoán 5 phần
  hinhTuong: string;
  banChat: string;
  dienBien: string;
  dienTienCuoi: string;
  tongHop: string;
  // Luận chi tiết 6 tiêu chí
  ducQueThangGiang: string;
  yangCount: number;
  yinCount: number;
  tuongTacThuongHa: string;
  tuongTacBadge: string;
  dangAmDuongKhacSat: string;
  dacChinhLines: string[];
  thatChinhLines: string[];
  movingLineName: string;
  movingLineShiftText: string;
  movingLineShiftGood: boolean;
  muaVuongText: string;
  omenMatches: OmenMatch[];
  scriptureMain: HexagramScripture;
  scriptureChanged: HexagramScripture;
  movingHaoText: HaoTextEntry;
}

export interface IChingHexagram {
  kingWen: number;
  name: string;
  hanViet: string;
  upper: TrigramNumber;
  lower: TrigramNumber;
  summary: string;
  advice: string;
}

export interface CoinLineValue {
  lineIndex: 1 | 2 | 3 | 4 | 5 | 6;
  coins: [number, number, number]; // 3 = ngửa (Dương), 2 = sấp (Âm)
  sum: 6 | 7 | 8 | 9; // 6: Lão Âm (động), 7: Thiếu Dương, 8: Thiếu Âm, 9: Lão Dương (động)
  isYang: boolean;
  isMoving: boolean;
  label: string;
}

export interface MaiHoaResult {
  mode: "time" | "number";
  upperNumber: number;
  lowerNumber: number;
  movingLine: 1 | 2 | 3 | 4 | 5 | 6;
  mainHexagram: IChingHexagram;
  nuclearHexagram: IChingHexagram;
  changedHexagram: IChingHexagram;
  mainLines: boolean[]; // 6 lines bottom -> top
  nuclearLines: boolean[];
  changedLines: boolean[];
  /** Càn/Khôn vô hỗ: khi quẻ chính là Thuần Càn hoặc Thuần Khôn, Quẻ Hỗ lấy hào 2-3-4 (Hạ) & 3-4-5 (Thượng) của Quẻ Biến */
  nuclearFromChanged?: boolean;
  tiTrigram: TrigramInfo; // Thể quái
  yongTrigram: TrigramInfo; // Dụng quái
  tiYongRelation: string;
  tiYongVerdict: string;
}

export interface MaiHoaClassicStage {
  stageLabel: string;
  trigramSummary: string;
  relation: string;
  meaning: string;
  tone: "tốt" | "trung-tính" | "xấu";
}

export interface MaiHoaClassicAnalysis {
  verdictBadge: string;
  verdictTone: "tốt" | "trung-tính" | "xấu";
  overallSummary: string;
  stageMain: MaiHoaClassicStage;
  stageNuclear: MaiHoaClassicStage;
  stageChanged: MaiHoaClassicStage;
  seasonState: "Vượng" | "Tướng" | "Hưu" | "Tù" | "Tử";
  seasonExplanation: string;
  supportCount: number;
  drainCount: number;
  partyExplanation: string;
  movingHaoText: HaoTextEntry;
  scriptureMain: HexagramScripture;
}

export interface IChingCoinResult {
  lines: CoinLineValue[];
  mainHexagram: IChingHexagram;
  changedHexagram: IChingHexagram | null;
  movingLines: number[];
  mainLines: boolean[];
  changedLines: boolean[] | null;
}
