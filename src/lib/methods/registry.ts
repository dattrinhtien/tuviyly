import type { DivinationMethodId, DivinationMethodMeta } from "@/types/divination";

export const DIVINATION_METHODS: readonly DivinationMethodMeta[] = [
  {
    id: "lvdt",
    name: "Lạc Việt Độn Toán",
    shortName: "Lạc Việt Độn Toán",
    phase: 1,
    tagline: "Bát Môn + Lục Nhâm (có tính Năm) · 48 Quẻ & 3 Quẻ Độn",
    description:
      "Phương pháp chính thức phục hồi theo nguyên lý Hậu Thiên Lạc Việt phối Hà Đồ: Bát Môn làm Quẻ Ngoại (hoàn cảnh), Lục Nhâm làm Quẻ Nội (bản chất).",
    usesTimeInput: true,
  },
  {
    id: "luc-nham-nam",
    name: "Lục Nhâm Tiểu Độn (Nam)",
    shortName: "Lục Nhâm Nam",
    phase: 1,
    tagline: "Lý Thuần Phong · Không tính Năm (Tháng – Ngày – Giờ)",
    description:
      "Dị bản lưu truyền phổ biến ở Miền Nam: khởi tháng Giêng tại Đại An, luận Ngày là Chủ (mình), Giờ là Khách (việc), Tháng phụ trợ.",
    usesTimeInput: true,
  },
  {
    id: "bat-mon-nam",
    name: "Bát Môn Ghép Tháng Mộ",
    shortName: "Bát Môn (4 mùa)",
    phase: 1,
    tagline: "Thuận theo 4 mùa · Ghép tháng Mộ vào tháng Vượng",
    description:
      "Cách tính Bát Môn phối theo 4 mùa (tháng 2/3 đồng cung Thương, 5/6 Cảnh, 8/9 Kinh, 11/12 Hưu) để đối chiếu với phép độn thuận.",
    usesTimeInput: true,
  },
  {
    id: "mai-hoa",
    name: "Mai Hoa Dịch Số",
    shortName: "Mai Hoa Dịch Số",
    phase: 2,
    tagline: "Thiệu Khang Tiết · 4=Chấn, 5=Tốn · Chủ–Hỗ–Biến",
    description:
      "Lập quẻ Kinh Dịch theo thời gian Âm lịch hoặc hai con số bất kỳ (4=Chấn, 5=Tốn), phân tích Ngũ hành Thể – Dụng qua Quẻ Chủ, Quẻ Hỗ và Quẻ Biến.",
    usesTimeInput: true,
  },
  {
    id: "mai-hoa-viet-dich",
    name: "Mai Hoa Việt Dịch",
    shortName: "Mai Hoa Việt Dịch",
    phase: 2,
    tagline: "Việt Dịch · 4=Tốn, 5=Chấn · Chủ–Hỗ–Biến",
    description:
      "Lập quẻ Mai Hoa theo thứ tự Bát Quái Việt Dịch (1=Càn, 2=Đoài, 3=Ly, 4=Tốn, 5=Chấn, 6=Khảm, 7=Cấn, 8=Khôn), hỗ trợ lập theo Thời gian hoặc 2 Con số.",
    usesTimeInput: true,
  },
  {
    id: "iching-coin",
    name: "Gieo Quẻ Kinh Dịch (3 Xu)",
    shortName: "Gieo 3 Đồng Xu",
    phase: 2,
    tagline: "Lục Hào cơ bản · Gieo 6 lần lập Quẻ Chủ & Quẻ Biến",
    description:
      "Mô phỏng gieo 3 đồng xu 6 lần từ hào Sơ lên hào Thượng để xác định hào Âm/Dương, hào Động và biến hóa sang Quẻ Biến.",
    usesTimeInput: false,
  },
];

export const METHOD_MAP: Record<DivinationMethodId, DivinationMethodMeta> =
  Object.fromEntries(
    DIVINATION_METHODS.map((m) => [m.id, m])
  ) as Record<DivinationMethodId, DivinationMethodMeta>;
