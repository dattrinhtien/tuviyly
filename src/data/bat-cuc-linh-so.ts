import type { BatCucStarName, DirectionId } from "@/types/number-divination";
import type { TrigramNumber } from "@/types/iching";

export interface BatCucStarMeta {
  star: BatCucStarName;
  isAuspicious: boolean;
  baseScore: number;
  meaning: string;
}

export const BAT_CUC_STAR_META: Record<BatCucStarName, BatCucStarMeta> = {
  "Sinh Khí": {
    star: "Sinh Khí",
    isAuspicious: true,
    baseScore: 95,
    meaning: "Quý nhân phù trợ, lạc quan, mở rộng quan hệ & cơ hội mới.",
  },
  "Thiên Y": {
    star: "Thiên Y",
    isAuspicious: true,
    baseScore: 98,
    meaning: "Chính tài vượng, tiền bạc hanh thông, tình cảm & sức khỏe tốt.",
  },
  "Diên Niên": {
    star: "Diên Niên",
    isAuspicious: true,
    baseScore: 90,
    meaning: "Sự nghiệp vững vàng, năng lực lãnh đạo, giữ tài bền lâu.",
  },
  "Phục Vị": {
    star: "Phục Vị",
    isAuspicious: true,
    baseScore: 76,
    meaning: "Ổn định, kiên trì, phù hợp tích lũy chậm chắc.",
  },
  "Họa Hại": {
    star: "Họa Hại",
    isAuspicious: false,
    baseScore: 38,
    meaning: "Dễ gặp khẩu thiệt, tranh luận, tiểu nhân hoặc sức khỏe suy giảm.",
  },
  "Lục Sát": {
    star: "Lục Sát",
    isAuspicious: false,
    baseScore: 34,
    meaning: "Tâm lý hay dao động, mối quan hệ phức tạp, dễ hao tổn cảm xúc.",
  },
  "Ngũ Quỷ": {
    star: "Ngũ Quỷ",
    isAuspicious: false,
    baseScore: 26,
    meaning: "Biến động bất ngờ, nhiều ý tưởng đột phá nhưng dễ hao tài đột xuất.",
  },
  "Tuyệt Mệnh": {
    star: "Tuyệt Mệnh",
    isAuspicious: false,
    baseScore: 22,
    meaning: "Quyết đoán mạo hiểm, đầu tư lên xuống mạnh, khó giữ tiền lâu.",
  },
};

/** Bảng 64 cặp số chuẩn Bát Cực Linh Số (kèm cấp năng lượng 1..4) */
const PAIR_GROUPS: Array<{
  star: BatCucStarName;
  levels: [string[], string[], string[], string[]];
}> = [
  {
    star: "Sinh Khí",
    levels: [
      ["14", "41"],
      ["67", "76"],
      ["39", "93"],
      ["28", "82"],
    ],
  },
  {
    star: "Thiên Y",
    levels: [
      ["13", "31"],
      ["68", "86"],
      ["49", "94"],
      ["27", "72"],
    ],
  },
  {
    star: "Diên Niên",
    levels: [
      ["19", "91"],
      ["78", "87"],
      ["34", "43"],
      ["26", "62"],
    ],
  },
  {
    star: "Phục Vị",
    levels: [
      ["11", "22"],
      ["88", "99"],
      ["66", "77"],
      ["33", "44"],
    ],
  },
  {
    star: "Tuyệt Mệnh",
    levels: [
      ["12", "21"],
      ["69", "96"],
      ["48", "84"],
      ["37", "73"],
    ],
  },
  {
    star: "Ngũ Quỷ",
    levels: [
      ["18", "81"],
      ["79", "97"],
      ["36", "63"],
      ["24", "42"],
    ],
  },
  {
    star: "Lục Sát",
    levels: [
      ["16", "61"],
      ["47", "74"],
      ["38", "83"],
      ["29", "92"],
    ],
  },
  {
    star: "Họa Hại",
    levels: [
      ["17", "71"],
      ["89", "98"],
      ["46", "64"],
      ["23", "32"],
    ],
  },
];

export const BAT_CUC_PAIR_MAP: Record<
  string,
  { star: BatCucStarName; level: 1 | 2 | 3 | 4 }
> = {};

for (const group of PAIR_GROUPS) {
  group.levels.forEach((pairs, idx) => {
    const level = (idx + 1) as 1 | 2 | 3 | 4;
    for (const pair of pairs) {
      BAT_CUC_PAIR_MAP[pair] = { star: group.star, level };
    }
  });
}

/** 8 Phương hướng — ánh xạ tự động sang Hậu Thiên Lạc Việt vs Văn Vương */
export const DIRECTION_OPTIONS: ReadonlyArray<{
  id: DirectionId;
  label: string;
  shortLabel: string;
  lacVietTrigram: TrigramNumber; // Khôn=8 ở Đông Nam, Tốn=5 ở Tây Nam
  classicTrigram: TrigramNumber; // Tốn=5 ở Đông Nam, Khôn=8 ở Tây Nam
}> = [
  { id: "bac", label: "Chính Bắc", shortLabel: "Bắc", lacVietTrigram: 6, classicTrigram: 6 },
  { id: "dong-bac", label: "Đông Bắc", shortLabel: "ĐB", lacVietTrigram: 7, classicTrigram: 7 },
  { id: "dong", label: "Chính Đông", shortLabel: "Đông", lacVietTrigram: 4, classicTrigram: 4 },
  { id: "dong-nam", label: "Đông Nam", shortLabel: "ĐN", lacVietTrigram: 8, classicTrigram: 5 },
  { id: "nam", label: "Chính Nam", shortLabel: "Nam", lacVietTrigram: 3, classicTrigram: 3 },
  { id: "tay-nam", label: "Tây Nam", shortLabel: "TN", lacVietTrigram: 5, classicTrigram: 8 },
  { id: "tay", label: "Chính Tây", shortLabel: "Tây", lacVietTrigram: 2, classicTrigram: 2 },
  { id: "tay-bac", label: "Tây Bắc", shortLabel: "TB", lacVietTrigram: 1, classicTrigram: 1 },
];

/** 8 Đối tượng Ngoại Ứng (Tùy Tượng) */
export const OBJECT_OMEN_OPTIONS: ReadonlyArray<{
  trigram: TrigramNumber;
  title: string;
  subtitle: string;
}> = [
  { trigram: 1, title: "Càn · Bậc trên / Vật tròn", subtitle: "Cha, lãnh đạo, người quyền quý, xe lớn, vàng bạc" },
  { trigram: 8, title: "Khôn · Mẹ / Đám đông", subtitle: "Mẹ, người già, đám đông, đất đai, vải vóc, vật vuông" },
  { trigram: 4, title: "Chấn · Trưởng nam / Xe cộ", subtitle: "Thanh niên, tiếng động mạnh, xe chạy, cây cao" },
  { trigram: 5, title: "Tốn · Trưởng nữ / Thư tín", subtitle: "Phụ nữ, gió, tin nhắn, cuộc gọi, vật dài, đi xa" },
  { trigram: 6, title: "Khảm · Trung nam / Nước", subtitle: "Nước, mưa, đồ uống, thuốc, sự vật ẩn khuất" },
  { trigram: 3, title: "Ly · Trung nữ / Ánh sáng", subtitle: "Lửa, đèn, giấy tờ, sách vở, điện thoại, màn hình" },
  { trigram: 7, title: "Cấn · Thiếu nam / Cửa nẻo", subtitle: "Trẻ nam, núi đá, cổng cửa, bậc thềm, chó" },
  { trigram: 2, title: "Đoài · Thiếu nữ / Tiếng nói", subtitle: "Cô gái, tiếng cười nói, kim khí, ăn uống, ca hát" },
];

/** 8 Màu sắc chủ đạo -> Bát Quái */
export const COLOR_OMEN_OPTIONS: ReadonlyArray<{
  trigram: TrigramNumber;
  label: string;
  swatchClass: string;
}> = [
  { trigram: 1, label: "Trắng sáng / Vàng kim (Càn)", swatchClass: "bg-amber-200 border-amber-400" },
  { trigram: 8, label: "Vàng đất / Nâu / Đỏ trầm (Khôn)", swatchClass: "bg-amber-700 border-amber-800" },
  { trigram: 4, label: "Xanh lá tươi (Chấn)", swatchClass: "bg-emerald-500 border-emerald-600" },
  { trigram: 5, label: "Trắng bạc / Xanh ngọc (Tốn)", swatchClass: "bg-slate-200 border-slate-400" },
  { trigram: 6, label: "Đen / Xanh dương đậm (Khảm)", swatchClass: "bg-slate-900 border-slate-950" },
  { trigram: 3, label: "Đỏ / Cam / Tím (Ly)", swatchClass: "bg-rose-600 border-rose-700" },
  { trigram: 7, label: "Xanh rêu / Xám đá (Cấn)", swatchClass: "bg-stone-500 border-stone-600" },
  { trigram: 2, label: "Trắng ngà / Hồng nhạt (Đoài)", swatchClass: "bg-pink-200 border-pink-400" },
];

/** 8 Trạng thái / Thời tiết / Hiện tượng -> Bát Quái */
export const WEATHER_OMEN_OPTIONS: ReadonlyArray<{
  trigram: TrigramNumber;
  label: string;
}> = [
  { trigram: 1, label: "Trời quang, nắng gắt, lạnh trong (Càn)" },
  { trigram: 8, label: "Âm u, mây dày, ẩm trầm (Khôn)" },
  { trigram: 4, label: "Sấm chớp, ồn ào, rung động bất ngờ (Chấn)" },
  { trigram: 5, label: "Gió thổi, chuyển động nhanh, tin đến (Tốn)" },
  { trigram: 6, label: "Mưa, ẩm ướt, trơn trượt, nước chảy (Khảm)" },
  { trigram: 3, label: "Nắng sáng, đèn rực, nóng bức (Ly)" },
  { trigram: 7, label: "Tĩnh lặng, dừng chờ, sương mù, tắc nghẽn (Cấn)" },
  { trigram: 2, label: "Mưa phùn nhẹ, rộn ràng, vui vẻ, tiệc tùng (Đoài)" },
];
