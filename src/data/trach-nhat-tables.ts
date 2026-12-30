import type {
  MansionMeta,
  TrachNhatEventType,
  TrucMeta,
} from "@/types/trach-nhat";

export const EVENT_TYPE_OPTIONS: ReadonlyArray<{
  id: TrachNhatEventType;
  label: string;
}> = [
  { id: "general", label: "Xem tổng quát trong ngày" },
  { id: "wedding", label: "Cưới hỏi · Ăn hỏi" },
  { id: "opening", label: "Khai trương · Mở cửa hàng" },
  { id: "groundbreaking", label: "Động thổ · Xây dựng" },
  { id: "moving", label: "Nhập trạch · Chuyển nhà" },
  { id: "travel", label: "Xuất hành · Đi xa" },
  { id: "contract", label: "Ký hợp đồng · Giao dịch" },
  { id: "medical", label: "Khởi trị · Khám chữa bệnh" },
];

/** 12 Trực Kiến Trừ theo đúng thứ tự chuẩn */
export const TWELVE_TRUC: readonly TrucMeta[] = [
  {
    name: "Kiến",
    tier: "Bình",
    summary: "Khởi đầu vượng khí, tốt cho xuất hành, gặp gỡ, nhậm chức; kỵ động thổ lớn.",
    goodFor: ["travel", "opening", "contract", "general"],
    avoidFor: ["groundbreaking"],
  },
  {
    name: "Trừ",
    tier: "Cát",
    summary: "Tống cựu nghinh tân, trừ bỏ cái xấu — rất tốt cho chữa bệnh, dọn dẹp, khởi đầu mới.",
    goodFor: ["medical", "moving", "travel", "contract", "general"],
    avoidFor: ["wedding"],
  },
  {
    name: "Mãn",
    tier: "Cát",
    summary: "Đầy đủ, viên mãn — rất đẹp cho khai trương, cưới hỏi, ký kết, nhập trạch.",
    goodFor: ["opening", "wedding", "moving", "contract", "general"],
    avoidFor: ["medical"],
  },
  {
    name: "Bình",
    tier: "Bình",
    summary: "Bình ổn, ôn hòa — hợp tu sửa nhẹ, cưới hỏi, giao dịch bình thường.",
    goodFor: ["wedding", "contract", "travel", "general"],
    avoidFor: ["groundbreaking"],
  },
  {
    name: "Định",
    tier: "Cát",
    summary: "An định, vững chắc — đại cát cho cưới hỏi, ký hợp đồng, nhập trạch, lập kế hoạch.",
    goodFor: ["wedding", "contract", "moving", "opening", "general"],
    avoidFor: ["travel"],
  },
  {
    name: "Chấp",
    tier: "Bình",
    summary: "Giữ gìn, xây nền — hợp động thổ, ký kết, thu nhận; kỵ xuất hành xa hay chuyển chỗ.",
    goodFor: ["groundbreaking", "contract", "opening"],
    avoidFor: ["moving", "travel"],
  },
  {
    name: "Phá",
    tier: "Hung",
    summary: "Xung phá (Nhật Phá) — đại kỵ cưới hỏi, khai trương, động thổ; chỉ hợp phá dỡ, chữa bệnh.",
    goodFor: ["medical"],
    avoidFor: ["wedding", "opening", "groundbreaking", "moving", "contract", "travel"],
  },
  {
    name: "Nguy",
    tier: "Hung",
    summary: "Chênh vênh, bất an — dễ phát sinh rủi ro bất ngờ, nên tránh việc trọng đại.",
    goodFor: [],
    avoidFor: ["travel", "groundbreaking", "opening", "wedding"],
  },
  {
    name: "Thành",
    tier: "Cát",
    summary: "Thành tựu viên mãn — thượng cát cho hầu hết mọi việc lớn (cưới hỏi, khai trương, nhập trạch, ký kết).",
    goodFor: ["wedding", "opening", "groundbreaking", "moving", "travel", "contract", "general"],
    avoidFor: [],
  },
  {
    name: "Thu",
    tier: "Bình",
    summary: "Thu hoạch, gom tụ — tốt cho thu tiền, ký kết, nhập kho; kỵ khởi trị bệnh.",
    goodFor: ["contract", "opening", "moving", "general"],
    avoidFor: ["medical", "groundbreaking"],
  },
  {
    name: "Khai",
    tier: "Cát",
    summary: "Khai thông, mở lối — đại cát cho khai trương, xuất hành, động thổ, cưới hỏi, ký hợp đồng.",
    goodFor: ["opening", "travel", "groundbreaking", "wedding", "contract", "moving", "general"],
    avoidFor: [],
  },
  {
    name: "Bế",
    tier: "Hung",
    summary: "Đóng kín, bế tắc — chỉ hợp đắp đê, thu dọn, nghỉ ngơi; kỵ khai trương, xuất hành, chữa bệnh.",
    goodFor: [],
    avoidFor: ["opening", "travel", "wedding", "medical", "groundbreaking"],
  },
];

/** 28 Sao Nhị Thập Bát Tú (chu kỳ 28 ngày liên tục) */
export const TWENTY_EIGHT_MANSIONS: readonly MansionMeta[] = [
  { index: 0, name: "Giác", animal: "Giao (Thuồng luồng)", element: "Mộc", isAuspicious: true, summary: "Cát tinh · Tốt cho cưới hỏi, xuất hành, xây dựng, khai trương." },
  { index: 1, name: "Cang", animal: "Long (Rồng)", element: "Kim", isAuspicious: false, summary: "Hung tinh · Kỵ cưới hỏi, động thổ, khởi công lớn." },
  { index: 2, name: "Đê", animal: "Lạc (Nhím)", element: "Thổ", isAuspicious: false, summary: "Hung tinh · Tránh cưới hỏi, xuất hành đường thủy, xây dựng." },
  { index: 3, name: "Phòng", animal: "Thố (Thỏ)", element: "Nhật", isAuspicious: true, summary: "Cát tinh · Đại cát cho cưới hỏi, nhập trạch, khai trương, xuất hành." },
  { index: 4, name: "Tâm", animal: "Hồ (Cáo)", element: "Nguyệt", isAuspicious: false, summary: "Hung tinh · Không nên khởi sự trọng đại hay kiện tụng." },
  { index: 5, name: "Vĩ", animal: "Hổ", element: "Hỏa", isAuspicious: true, summary: "Cát tinh · Rất tốt cho xây dựng, cưới hỏi, mở cửa hàng, nhậm chức." },
  { index: 6, name: "Cơ", animal: "Báo", element: "Thủy", isAuspicious: true, summary: "Cát tinh · Tốt cho kinh doanh, động thổ, khai trương, thu tài." },
  { index: 7, name: "Đẩu", animal: "Giải (Cua)", element: "Mộc", isAuspicious: true, summary: "Cát tinh · Tốt cho xây dựng, giao dịch, cưới hỏi, mở rộng sự nghiệp." },
  { index: 8, name: "Ngưu", animal: "Ngưu (Trâu)", element: "Kim", isAuspicious: false, summary: "Hung tinh · Kỵ cưới hỏi, động thổ; chỉ hợp xuất hành ngắn." },
  { index: 9, name: "Nữ", animal: "Bức (Dơi)", element: "Thổ", isAuspicious: false, summary: "Hung tinh · Tránh khởi công, cưới hỏi, ký kết lớn." },
  { index: 10, name: "Hư", animal: "Thử (Chuột)", element: "Nhật", isAuspicious: false, summary: "Hung tinh · Bất lợi cho xây dựng, cưới hỏi, khai trương." },
  { index: 11, name: "Nguy", animal: "Yến (Chim én)", element: "Nguyệt", isAuspicious: false, summary: "Hung tinh · Dễ gặp trục trặc bất ngờ, tránh việc lớn." },
  { index: 12, name: "Thất", animal: "Trư (Heo)", element: "Hỏa", isAuspicious: true, summary: "Cát tinh · Thượng cát cho cưới hỏi, xây dựng, khai trương, nhập trạch." },
  { index: 13, name: "Bích", animal: "Du (Rái cá)", element: "Thủy", isAuspicious: true, summary: "Cát tinh · Đại cát cho cưới hỏi, khai trương, xuất hành, xây nhà." },
  { index: 14, name: "Khuê", animal: "Lang (Sói)", element: "Mộc", isAuspicious: false, summary: "Hung tinh · Tốt cho học hành/viết lách, kỵ khai trương & động thổ." },
  { index: 15, name: "Lâu", animal: "Cẩu (Chó)", element: "Kim", isAuspicious: true, summary: "Cát tinh · Tốt cho cưới hỏi, xây dựng, nhập trạch, cầu tài." },
  { index: 16, name: "Vị", animal: "Trĩ (Chim trĩ)", element: "Thổ", isAuspicious: true, summary: "Cát tinh · Rất đẹp cho cưới hỏi, khai trương, xây dựng, xuất hành." },
  { index: 17, name: "Mão", animal: "Kê (Gà)", element: "Nhật", isAuspicious: false, summary: "Hung tinh · Kỵ cưới hỏi, xuất hành xa, động thổ." },
  { index: 18, name: "Tất", animal: "Ô (Quạ)", element: "Nguyệt", isAuspicious: true, summary: "Cát tinh · Đại cát cho cưới hỏi, xây dựng, khai trương, ký kết." },
  { index: 19, name: "Chủy", animal: "Hầu (Khỉ)", element: "Hỏa", isAuspicious: false, summary: "Hung tinh · Đại kỵ khởi công, nhập trạch, cưới hỏi." },
  { index: 20, name: "Sâm", animal: "Viên (Vượn)", element: "Thủy", isAuspicious: true, summary: "Cát tinh · Tốt cho kinh doanh, xuất hành, ký kết, xây dựng." },
  { index: 21, name: "Tỉnh", animal: "Ngạn (Chó sói)", element: "Mộc", isAuspicious: true, summary: "Cát tinh · Tốt cho xây dựng, khai trương, đào giếng, cầu tài." },
  { index: 22, name: "Quỷ", animal: "Dương (Dê)", element: "Kim", isAuspicious: false, summary: "Hung tinh · Tránh cưới hỏi, khai trương, động thổ lớn." },
  { index: 23, name: "Liễu", animal: "Chương (Hoẵng)", element: "Thổ", isAuspicious: false, summary: "Hung tinh · Bất lợi cho cưới hỏi, nhập trạch, khởi sự lớn." },
  { index: 24, name: "Tinh", animal: "Mã (Ngựa)", element: "Nhật", isAuspicious: false, summary: "Hung tinh · Hợp xây dựng nhẹ, kỵ cưới hỏi và giao dịch lớn." },
  { index: 25, name: "Trương", animal: "Lộc (Hươu)", element: "Nguyệt", isAuspicious: true, summary: "Cát tinh · Đại cát cho cưới hỏi, khai trương, nhập trạch, ký kết." },
  { index: 26, name: "Dực", animal: "Xà (Rắn)", element: "Hỏa", isAuspicious: false, summary: "Hung tinh · Kỵ cưới hỏi, xuất hành xa, xây nhà." },
  { index: 27, name: "Chẩn", animal: "Dẫn (Giun)", element: "Thủy", isAuspicious: true, summary: "Cát tinh · Tốt cho xuất hành, cưới hỏi, khai trương, học tập." },
];

/** 12 Thần Hoàng Đạo / Hắc Đạo */
export const TWELVE_HOANG_DAO_STARS: ReadonlyArray<{
  name: string;
  isHoangDao: boolean;
}> = [
  { name: "Thanh Long", isHoangDao: true },
  { name: "Minh Đường", isHoangDao: true },
  { name: "Thiên Hình", isHoangDao: false },
  { name: "Chu Tước", isHoangDao: false },
  { name: "Kim Quỹ", isHoangDao: true },
  { name: "Kim Đường", isHoangDao: true },
  { name: "Bạch Hổ", isHoangDao: false },
  { name: "Ngọc Đường", isHoangDao: true },
  { name: "Thiên Lao", isHoangDao: false },
  { name: "Nguyên Vũ", isHoangDao: false },
  { name: "Tư Mệnh", isHoangDao: true },
  { name: "Câu Trận", isHoangDao: false },
];

/** Hướng Hỷ Thần & Tài Thần theo 10 Thiên Can ngày */
export const DEITY_DIRECTIONS_BY_CAN: Record<
  string,
  { hyThan: string; taiThan: string }
> = {
  Giáp: { hyThan: "Đông Bắc", taiThan: "Đông Nam" },
  Ất: { hyThan: "Tây Bắc", taiThan: "Đông Nam" },
  Bính: { hyThan: "Tây Nam", taiThan: "Chính Đông" },
  Đinh: { hyThan: "Chính Nam", taiThan: "Chính Đông" },
  Mậu: { hyThan: "Đông Nam", taiThan: "Chính Bắc" },
  Kỷ: { hyThan: "Đông Bắc", taiThan: "Chính Nam" },
  Canh: { hyThan: "Tây Bắc", taiThan: "Tây Nam" },
  Tân: { hyThan: "Tây Nam", taiThan: "Tây Nam" },
  Nhâm: { hyThan: "Chính Nam", taiThan: "Chính Tây" },
  Quý: { hyThan: "Đông Nam", taiThan: "Tây Bắc" },
};

export const HOUR_BRANCH_RANGES: ReadonlyArray<{ chi: string; range: string }> = [
  { chi: "Tý", range: "23:00–01:00" },
  { chi: "Sửu", range: "01:00–03:00" },
  { chi: "Dần", range: "03:00–05:00" },
  { chi: "Mão", range: "05:00–07:00" },
  { chi: "Thìn", range: "07:00–09:00" },
  { chi: "Tỵ", range: "09:00–11:00" },
  { chi: "Ngọ", range: "11:00–13:00" },
  { chi: "Mùi", range: "13:00–15:00" },
  { chi: "Thân", range: "15:00–17:00" },
  { chi: "Dậu", range: "17:00–19:00" },
  { chi: "Tuất", range: "19:00–21:00" },
  { chi: "Hợi", range: "21:00–23:00" },
];
