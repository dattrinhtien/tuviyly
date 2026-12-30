import type {
  BatTrachRelation,
  FiveElement,
  Gender,
  GuaName,
  Polarity,
  TrachGroup,
} from "@/types/age";

export interface StemMeta {
  name: string;
  element: FiveElement;
  polarity: Polarity;
  haDoElement: FiveElement;
  haDoPalace: string;
  haDoNumber: number;
  haDoPolarity: Polarity;
}

export const STEMS_META: readonly StemMeta[] = [
  { name: "Giáp", element: "Mộc", polarity: "Dương", haDoElement: "Thủy", haDoPalace: "Khảm", haDoNumber: 1, haDoPolarity: "Dương" },
  { name: "Ất", element: "Mộc", polarity: "Âm", haDoElement: "Hỏa", haDoPalace: "Khôn", haDoNumber: 2, haDoPolarity: "Âm" },
  { name: "Bính", element: "Hỏa", polarity: "Dương", haDoElement: "Mộc", haDoPalace: "Chấn", haDoNumber: 3, haDoPolarity: "Dương" },
  { name: "Đinh", element: "Hỏa", polarity: "Âm", haDoElement: "Kim", haDoPalace: "Tốn", haDoNumber: 4, haDoPolarity: "Âm" },
  { name: "Mậu", element: "Thổ", polarity: "Dương", haDoElement: "Thổ", haDoPalace: "Trung cung", haDoNumber: 5, haDoPolarity: "Dương" },
  { name: "Kỷ", element: "Thổ", polarity: "Âm", haDoElement: "Thủy", haDoPalace: "Càn", haDoNumber: 6, haDoPolarity: "Âm" },
  { name: "Canh", element: "Kim", polarity: "Dương", haDoElement: "Hỏa", haDoPalace: "Ly", haDoNumber: 7, haDoPolarity: "Dương" },
  { name: "Tân", element: "Kim", polarity: "Âm", haDoElement: "Mộc", haDoPalace: "Cấn", haDoNumber: 8, haDoPolarity: "Âm" },
  { name: "Nhâm", element: "Thủy", polarity: "Dương", haDoElement: "Kim", haDoPalace: "Đoài", haDoNumber: 9, haDoPolarity: "Dương" },
  { name: "Quý", element: "Thủy", polarity: "Âm", haDoElement: "Thổ", haDoPalace: "Trung cung", haDoNumber: 10, haDoPolarity: "Âm" },
] as const;

export interface BranchMeta {
  name: string;
  element: FiveElement;
  polarity: Polarity;
}

/** 12 Địa Chi theo Tứ Cục Sinh – Vượng – Mộ chuẩn Lạc Việt (khớp 2.1Mota) */
export const BRANCHES_META: readonly BranchMeta[] = [
  { name: "Tý", element: "Thủy", polarity: "Dương" },   // Dương Thủy Vượng
  { name: "Sửu", element: "Thủy", polarity: "Âm" },     // Âm Thủy Mộ
  { name: "Dần", element: "Mộc", polarity: "Dương" },   // Dương Mộc Sinh
  { name: "Mão", element: "Mộc", polarity: "Âm" },      // Âm Mộc Vượng
  { name: "Thìn", element: "Mộc", polarity: "Dương" },  // Dương Mộc Mộ
  { name: "Tỵ", element: "Hỏa", polarity: "Âm" },       // Âm Hỏa Sinh
  { name: "Ngọ", element: "Hỏa", polarity: "Dương" },   // Dương Hỏa Vượng
  { name: "Mùi", element: "Hỏa", polarity: "Âm" },      // Âm Hỏa Mộ
  { name: "Thân", element: "Kim", polarity: "Dương" },  // Dương Kim Sinh
  { name: "Dậu", element: "Kim", polarity: "Âm" },      // Âm Kim Vượng
  { name: "Tuất", element: "Kim", polarity: "Dương" },  // Dương Kim Mộ
  { name: "Hợi", element: "Thủy", polarity: "Âm" },     // Âm Thủy Sinh
] as const;

/**
 * 30 cặp Lạc Thư Hoa Giáp chuẩn Lạc Việt (đổi chỗ 6 cặp Thủy ↔ 6 cặp Hỏa).
 * Đã đối chiếu khớp 120/120 năm (1924..2043) của sheet 2.1Mota!
 */
export const NAP_AM_PAIRS: readonly { name: string; element: FiveElement }[] = [
  { name: "Hải Trung Kim", element: "Kim" },       // 00 Giáp Tý / Ất Sửu
  { name: "Giáng Hạ Thủy", element: "Thủy" },      // 01 Bính Dần / Đinh Mão (đổi với Lư Trung Hỏa)
  { name: "Đại Lâm Mộc", element: "Mộc" },         // 02 Mậu Thìn / Kỷ Tỵ
  { name: "Lộ Bàng Thổ", element: "Thổ" },         // 03 Canh Ngọ / Tân Mùi
  { name: "Kiếm Phong Kim", element: "Kim" },      // 04 Nhâm Thân / Quý Dậu
  { name: "Tuyền Trung Thủy", element: "Thủy" },   // 05 Giáp Tuất / Ất Hợi (đổi với Sơn Đầu Hỏa)
  { name: "Lư Trung Hỏa", element: "Hỏa" },        // 06 Bính Tý / Đinh Sửu (đổi với Giáng Hạ Thủy)
  { name: "Thành Đầu Thổ", element: "Thổ" },       // 07 Mậu Dần / Kỷ Mão
  { name: "Bạch Lạp Kim", element: "Kim" },        // 08 Canh Thìn / Tân Tỵ
  { name: "Dương Liễu Mộc", element: "Mộc" },      // 09 Nhâm Ngọ / Quý Mùi
  { name: "Sơn Đầu Hỏa", element: "Hỏa" },         // 10 Giáp Thân / Ất Dậu (đổi với Tuyền Trung Thủy)
  { name: "Ốc Thượng Thổ", element: "Thổ" },       // 11 Bính Tuất / Đinh Hợi
  { name: "Trường Lưu Thủy", element: "Thủy" },    // 12 Mậu Tý / Kỷ Sửu (đổi với Tích Lịch Hỏa)
  { name: "Tùng Bách Mộc", element: "Mộc" },       // 13 Canh Dần / Tân Mão
  { name: "Tích Lịch Hỏa", element: "Hỏa" },       // 14 Nhâm Thìn / Quý Tỵ (đổi với Trường Lưu Thủy)
  { name: "Sa Trung Kim", element: "Kim" },        // 15 Giáp Ngọ / Ất Mùi
  { name: "Thiên Hà Thủy", element: "Thủy" },      // 16 Bính Thân / Đinh Dậu (đổi với Sơn Hạ Hỏa)
  { name: "Bình Địa Mộc", element: "Mộc" },        // 17 Mậu Tuất / Kỷ Hợi
  { name: "Bích Thượng Thổ", element: "Thổ" },     // 18 Canh Tý / Tân Sửu
  { name: "Kim Bạch Kim", element: "Kim" },        // 19 Nhâm Dần / Quý Mão
  { name: "Đại Khê Thủy", element: "Thủy" },       // 20 Giáp Thìn / Ất Tỵ (đổi với Phúc Đăng Hỏa)
  { name: "Sơn Hạ Hỏa", element: "Hỏa" },          // 21 Bính Ngọ / Đinh Mùi (đổi với Thiên Hà Thủy)
  { name: "Đại Dịch Thổ", element: "Thổ" },        // 22 Mậu Thân / Kỷ Dậu
  { name: "Thoa Xuyến Kim", element: "Kim" },      // 23 Canh Tuất / Tân Hợi
  { name: "Tang Đố Mộc", element: "Mộc" },         // 24 Nhâm Tý / Quý Sửu
  { name: "Phúc Đăng Hỏa", element: "Hỏa" },       // 25 Giáp Dần / Ất Mão (đổi với Đại Khê Thủy)
  { name: "Sa Trung Thổ", element: "Thổ" },        // 26 Bính Thìn / Đinh Tỵ
  { name: "Đại Hải Thủy", element: "Thủy" },       // 27 Mậu Ngọ / Kỷ Mùi (đổi với Thiên Thượng Hỏa)
  { name: "Thạch Lựu Mộc", element: "Mộc" },       // 28 Canh Thân / Tân Dậu
  { name: "Thiên Thượng Hỏa", element: "Hỏa" },    // 29 Nhâm Tuất / Quý Hợi (đổi với Đại Hải Thủy)
] as const;

/** 30 cặp Lục Thập Hoa Giáp PHỔ BIẾN (Truyền thống — không đổi chỗ Thủy ↔ Hỏa) */
export const CLASSIC_NAP_AM_PAIRS: readonly { name: string; element: FiveElement }[] = [
  { name: "Hải Trung Kim", element: "Kim" },
  { name: "Lư Trung Hỏa", element: "Hỏa" },
  { name: "Đại Lâm Mộc", element: "Mộc" },
  { name: "Lộ Bàng Thổ", element: "Thổ" },
  { name: "Kiếm Phong Kim", element: "Kim" },
  { name: "Sơn Đầu Hỏa", element: "Hỏa" },
  { name: "Giản Hạ Thủy", element: "Thủy" },
  { name: "Thành Đầu Thổ", element: "Thổ" },
  { name: "Bạch Lạp Kim", element: "Kim" },
  { name: "Dương Liễu Mộc", element: "Mộc" },
  { name: "Tuyền Trung Thủy", element: "Thủy" },
  { name: "Ốc Thượng Thổ", element: "Thổ" },
  { name: "Tích Lịch Hỏa", element: "Hỏa" },
  { name: "Tùng Bách Mộc", element: "Mộc" },
  { name: "Trường Lưu Thủy", element: "Thủy" },
  { name: "Sa Trung Kim", element: "Kim" },
  { name: "Sơn Hạ Hỏa", element: "Hỏa" },
  { name: "Bình Địa Mộc", element: "Mộc" },
  { name: "Bích Thượng Thổ", element: "Thổ" },
  { name: "Kim Bạch Kim", element: "Kim" },
  { name: "Phúc Đăng Hỏa", element: "Hỏa" },
  { name: "Thiên Hà Thủy", element: "Thủy" },
  { name: "Đại Trạch Thổ", element: "Thổ" },
  { name: "Thoa Xuyến Kim", element: "Kim" },
  { name: "Tang Đố Mộc", element: "Mộc" },
  { name: "Đại Khê Thủy", element: "Thủy" },
  { name: "Sa Trung Thổ", element: "Thổ" },
  { name: "Thiên Thượng Hỏa", element: "Hỏa" },
  { name: "Thạch Lựu Mộc", element: "Mộc" },
  { name: "Đại Hải Thủy", element: "Thủy" },
] as const;

/** Cung Phi Lạc Việt (7=Ly, 9=Đoài — khớp 100% 120 năm 2.1Mota) */
export const LAC_VIET_GUA_BY_NUMBER: Record<number, GuaName> = {
  1: "Khảm",
  2: "Khôn",
  3: "Chấn",
  4: "Tốn",
  6: "Càn",
  7: "Ly",
  8: "Cấn",
  9: "Đoài",
};

/** Cung Phi Bát Trạch PHỔ BIẾN (7=Đoài, 9=Ly) */
export const CLASSIC_GUA_BY_NUMBER: Record<number, GuaName> = {
  1: "Khảm",
  2: "Khôn",
  3: "Chấn",
  4: "Tốn",
  6: "Càn",
  7: "Đoài",
  8: "Cấn",
  9: "Ly",
};

export const TRACH_GROUP_BY_GUA: Record<GuaName, TrachGroup> = {
  Khảm: "Đông Tứ Trạch",
  Ly: "Đông Tứ Trạch",
  Chấn: "Đông Tứ Trạch",
  Tốn: "Đông Tứ Trạch",
  Càn: "Tây Tứ Trạch",
  Khôn: "Tây Tứ Trạch",
  Cấn: "Tây Tứ Trạch",
  Đoài: "Tây Tứ Trạch",
};

/** Ma trận Bát Trạch 8×8 */
export const BAT_TRACH_MATRIX: Record<GuaName, Record<GuaName, BatTrachRelation>> = {
  Càn: {
    Càn: "Phục Vị", Khảm: "Lục Sát", Cấn: "Thiên Y", Chấn: "Ngũ Quỷ",
    Tốn: "Họa Hại", Ly: "Tuyệt Mạng", Khôn: "Phúc Đức", Đoài: "Sinh Khí",
  },
  Khảm: {
    Càn: "Lục Sát", Khảm: "Phục Vị", Cấn: "Ngũ Quỷ", Chấn: "Thiên Y",
    Tốn: "Sinh Khí", Ly: "Phúc Đức", Khôn: "Tuyệt Mạng", Đoài: "Họa Hại",
  },
  Cấn: {
    Càn: "Thiên Y", Khảm: "Ngũ Quỷ", Cấn: "Phục Vị", Chấn: "Lục Sát",
    Tốn: "Tuyệt Mạng", Ly: "Họa Hại", Khôn: "Sinh Khí", Đoài: "Phúc Đức",
  },
  Chấn: {
    Càn: "Ngũ Quỷ", Khảm: "Thiên Y", Cấn: "Lục Sát", Chấn: "Phục Vị",
    Tốn: "Phúc Đức", Ly: "Sinh Khí", Khôn: "Họa Hại", Đoài: "Tuyệt Mạng",
  },
  Tốn: {
    Càn: "Họa Hại", Khảm: "Sinh Khí", Cấn: "Tuyệt Mạng", Chấn: "Phúc Đức",
    Tốn: "Phục Vị", Ly: "Thiên Y", Khôn: "Ngũ Quỷ", Đoài: "Lục Sát",
  },
  Ly: {
    Càn: "Tuyệt Mạng", Khảm: "Phúc Đức", Cấn: "Họa Hại", Chấn: "Sinh Khí",
    Tốn: "Thiên Y", Ly: "Phục Vị", Khôn: "Lục Sát", Đoài: "Ngũ Quỷ",
  },
  Khôn: {
    Càn: "Phúc Đức", Khảm: "Tuyệt Mạng", Cấn: "Sinh Khí", Chấn: "Họa Hại",
    Tốn: "Ngũ Quỷ", Ly: "Lục Sát", Khôn: "Phục Vị", Đoài: "Thiên Y",
  },
  Đoài: {
    Càn: "Sinh Khí", Khảm: "Họa Hại", Cấn: "Phúc Đức", Chấn: "Tuyệt Mạng",
    Tốn: "Lục Sát", Ly: "Ngũ Quỷ", Khôn: "Thiên Y", Đoài: "Phục Vị",
  },
};

export const BAT_TRACH_SCORE: Record<BatTrachRelation, number> = {
  "Sinh Khí": 100,
  "Thiên Y": 88,
  "Phúc Đức": 78,
  "Phục Vị": 68,
  "Họa Hại": 42,
  "Lục Sát": 30,
  "Tuyệt Mạng": 18,
  "Ngũ Quỷ": 10,
};

/** 5 cặp Thiên Can Hợp (2 chiều) */
export const CAN_HOP_SET = new Set<string>([
  "Giáp Kỷ", "Kỷ Giáp",
  "Ất Canh", "Canh Ất",
  "Bính Tân", "Tân Bính",
  "Đinh Nhâm", "Nhâm Đinh",
  "Mậu Quý", "Quý Mậu",
]);

/** 10 cặp Thiên Can Xung theo lựa chọn 1B (đối xứng 2 chiều) */
export const CAN_XUNG_SET = new Set<string>([
  "Giáp Mậu", "Mậu Giáp",
  "Ất Kỷ", "Kỷ Ất",
  "Bính Canh", "Canh Bính",
  "Đinh Tân", "Tân Đinh",
  "Mậu Nhâm", "Nhâm Mậu",
  "Kỷ Quý", "Quý Kỷ",
  "Giáp Canh", "Canh Giáp",
  "Ất Tân", "Tân Ất",
  "Bính Nhâm", "Nhâm Bính",
  "Đinh Quý", "Quý Đinh",
]);

/** Quan hệ Địa Chi đã làm sạch (không trùng Lục Hại / Hình Dọc, không phạt kép Lục Hợp) */
export const TAM_HOP_SET = new Set<string>([
  "Thân Tý", "Tý Thân", "Tý Thìn", "Thìn Tý", "Thân Thìn", "Thìn Thân",
  "Dần Ngọ", "Ngọ Dần", "Ngọ Tuất", "Tuất Ngọ", "Dần Tuất", "Tuất Dần",
  "Tỵ Dậu", "Dậu Tỵ", "Dậu Sửu", "Sửu Dậu", "Tỵ Sửu", "Sửu Tỵ",
  "Hợi Mão", "Mão Hợi", "Mão Mùi", "Mùi Mão", "Hợi Mùi", "Mùi Hợi",
]);

export const LUC_HOP_SET = new Set<string>([
  "Tý Sửu", "Sửu Tý",
  "Dần Hợi", "Hợi Dần",
  "Mão Tuất", "Tuất Mão",
  "Thìn Dậu", "Dậu Thìn",
  "Tỵ Thân", "Thân Tỵ",
  "Ngọ Mùi", "Mùi Ngọ",
]);

export const CHINH_XUNG_SET = new Set<string>([
  "Tý Ngọ", "Ngọ Tý",
  "Sửu Mùi", "Mùi Sửu",
  "Dần Thân", "Thân Dần",
  "Mão Dậu", "Dậu Mão",
  "Thìn Tuất", "Tuất Thìn",
  "Tỵ Hợi", "Hợi Tỵ",
]);

export const TU_TUYET_SET = new Set<string>([
  "Tý Tỵ", "Tỵ Tý",
  "Dần Dậu", "Dậu Dần",
  "Mão Thân", "Thân Mão",
  "Ngọ Hợi", "Hợi Ngọ",
]);

export const LUC_HAI_SET = new Set<string>([
  "Tý Mùi", "Mùi Tý",
  "Sửu Ngọ", "Ngọ Sửu",
  "Dần Tỵ", "Tỵ Dần",
  "Mão Thìn", "Thìn Mão",
  "Thân Hợi", "Hợi Thân",
  "Dậu Tuất", "Tuất Dậu",
]);

/** Lục Phá thuần (loại bỏ Dần–Hợi và Tỵ–Thân đã là Lục Hợp) */
export const LUC_PHA_SET = new Set<string>([
  "Tý Dậu", "Dậu Tý",
  "Mão Ngọ", "Ngọ Mão",
  "Thìn Sửu", "Sửu Thìn",
  "Mùi Tuất", "Tuất Mùi",
]);

export const TU_HINH_BRANCHES = new Set<string>(["Thìn", "Ngọ", "Dậu", "Hợi"]);

/**
 * Bảng Hoàng Cung / Thanh Cung Đồ (Phương pháp B - SCLV)
 * Key: Tuổi âm lịch mẹ khi thụ thai (18..45)
 * Value: Chuỗi 12 ký tự cho tháng 1..12 Âm lịch ('T' = Trai, 'G' = Gái)
 * Đã đối chiếu khớp 100% 4 dòng mẫu tuổi 27, 28, 29, 30 trong sheet SCLV!
 */
export const HOANG_CUNG_TABLE: Record<number, string> = {
  18: "GTGGGGTTTTTT",
  19: "TGTTGGGTTTTG",
  20: "GTGGGTTTTTTT",
  21: "TGGGGGGGGGGG",
  22: "GTTGTGGTGGGG",
  23: "TTGGTTGGTTTT",
  24: "TGTTGGTTGGGG",
  25: "GTGTGTTGGTTT",
  26: "TGTGTTGTTGGG",
  27: "GTGTTGTTTGTT", // Trai: 2,4,5,7,8,9,11,12 (khớp SCLV)
  28: "TGTGGGTTTTGG", // Gái: 2,4,5,6,11,12 | Trai: 1,3,7,8,9,10 (khớp SCLV)
  29: "GTGTTTTTTGGG", // Gái: 1,3,10,11,12 | Trai: 2,4,5,6,7,8,9 (khớp SCLV)
  30: "TGTGGGGGGTTT", // Trai: 1,3,10,11,12 (khớp SCLV)
  31: "TGTGGGGGGGGT",
  32: "TGTGGGGGGGGT",
  33: "GTGTGGGTGGGG",
  34: "TGGGTGGGGGTT",
  35: "TTGTGGGGGGTT",
  36: "GTTGGGGGTTTT",
  37: "TGTGTTGTGGGG",
  38: "GTGTGGTTGGTT",
  39: "TGTGTTGTGGGG",
  40: "GTGTGGTTGGTT",
  41: "TGTGTGGTGGTG",
  42: "GTGTGTGGTGGT",
  43: "TGTGTGGTGGTT",
  44: "TTGTGTGGTTGG",
  45: "GTGTGGTTGGTT",
};

export function lookupHoangCung(
  motherAge: number,
  lunarMonth: number
): Gender | null {
  const row = HOANG_CUNG_TABLE[motherAge];
  if (!row || lunarMonth < 1 || lunarMonth > 12) return null;
  const ch = row[lunarMonth - 1];
  return ch === "T" ? "Nam" : "Nữ";
}
