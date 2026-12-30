export interface TuViMainStarEntry {
  name: string;
  group: "Tử Vi Tinh Hệ" | "Thiên Phủ Tinh Hệ";
  element: string;
  meaning: string;
  yLyOrgan: string;
}

export interface TuViPalaceEntry {
  name: string;
  role: string;
  yLyNote: string;
}

export interface TuViSchoolDiffEntry {
  aspect: string;
  lacViet: string;
  dauSo: string;
}

export const TUVI_MAIN_STARS: readonly TuViMainStarEntry[] = [
  { name: "Tử Vi", group: "Tử Vi Tinh Hệ", element: "Kỷ Thổ (Âm Thổ)", meaning: "Đế tinh, chủ tôn quý, lãnh đạo, che chở và hóa giải hung ách.", yLyOrgan: "Tỳ Vị, trung khí, hệ tiêu hóa và sức đề kháng tổng thể." },
  { name: "Thiên Cơ", group: "Tử Vi Tinh Hệ", element: "Ất Mộc (Âm Mộc)", meaning: "Thiện tinh, mưu trí, cơ biến, nghiên cứu, kỹ thuật và di chuyển.", yLyOrgan: "Can Đởm, hệ thần kinh trung ương, mất ngủ hoặc căng thẳng." },
  { name: "Thái Dương", group: "Tử Vi Tinh Hệ", element: "Bính Hỏa (Dương Hỏa)", meaning: "Quý tinh, quang minh, công danh, phụ thân, nam giới và danh tiếng.", yLyOrgan: "Tâm mạch, huyết áp, thị lực (mắt trái) và dương khí." },
  { name: "Vũ Khúc", group: "Tử Vi Tinh Hệ", element: "Tân Kim (Âm Kim)", meaning: "Tài tinh, cương nghị, thực hành, tài chính và kỷ luật.", yLyOrgan: "Phế, đường hô hấp, xoang mũi và gân xương." },
  { name: "Thiên Đồng", group: "Tử Vi Tinh Hệ", element: "Nhâm Thủy (Dương Thủy)", meaning: "Phúc tinh, ôn hòa, hưởng thụ, thay đổi chỗ ở/công việc.", yLyOrgan: "Thận thủy, bàng quang, tai và chứng đầy trướng." },
  { name: "Liêm Trinh", group: "Tử Vi Tinh Hệ", element: "Đinh Hỏa (Âm Hỏa)", meaning: "Tù tinh/Thứ đào hoa, nguyên tắc, pháp luật, nhiệt huyết.", yLyOrgan: "Tâm hỏa, huyết dịch, dễ viêm nhiễm, dị ứng, huyết áp." },
  { name: "Thiên Phủ", group: "Thiên Phủ Tinh Hệ", element: "Mậu Thổ (Dương Thổ)", meaning: "Lệnh tinh/Kho tài, ổn định, bảo thủ, quản lý tài sản.", yLyOrgan: "Tỳ Vị, dạ dày, tạng phủ tích trữ dinh dưỡng." },
  { name: "Thái Âm", group: "Thiên Phủ Tinh Hệ", element: "Quý Thủy (Âm Thủy)", meaning: "Phú tinh, nhu thuận, điền trạch, mẫu thân, nữ giới.", yLyOrgan: "Thận âm, nội tiết, phụ khoa, thị lực (mắt phải)." },
  { name: "Tham Lang", group: "Thiên Phủ Tinh Hệ", element: "Giáp Mộc / Quý Thủy", meaning: "Đào hoa tinh, giao tế, tham vọng, đa tài, tu hành.", yLyOrgan: "Can Thận, rối loạn chuyển hóa, gan nhiễm mỡ." },
  { name: "Cự Môn", group: "Thiên Phủ Tinh Hệ", element: "Quý Thủy (Âm Thủy)", meaning: "Ám tinh, ngôn ngữ, biện luận, nghiên cứu chuyên sâu, dễ thị phi.", yLyOrgan: "Khẩu khí, thực quản, dạ dày, đường ruột và phổi." },
  { name: "Thiên Tướng", group: "Thiên Phủ Tinh Hệ", element: "Nhâm Thủy (Dương Thủy)", meaning: "Ấn tinh, trung hậu, phụ tá, giữ chữ tín và hình thức.", yLyOrgan: "Thận bàng quang, da liễu, sưng phù hoặc thấp khớp." },
  { name: "Thiên Lương", group: "Thiên Phủ Tinh Hệ", element: "Mậu Thổ / Ất Mộc", meaning: "Ấm tinh, y dược, giáo dục, thọ tinh, giải ách.", yLyOrgan: "Tỳ Vị, vùng ngực bụng, có khả năng gặp thầy thuốc giỏi." },
  { name: "Thất Sát", group: "Thiên Phủ Tinh Hệ", element: "Canh Kim (Dương Kim)", meaning: "Tướng tinh, quyết đoán, khai phá, cô độc, biến động mạnh.", yLyOrgan: "Phế kim, đại tràng, thương tích ngoại khoa, phẫu thuật." },
  { name: "Phá Quân", group: "Thiên Phủ Tinh Hệ", element: "Quý Thủy (Âm Thủy)", meaning: "Hao tinh, cải cách, phá cũ lập mới, hành động mạnh.", yLyOrgan: "Thận thủy, răng xương, hao tổn khí huyết nếu hãm địa." },
];

export const TUVI_PALACES: readonly TuViPalaceEntry[] = [
  { name: "Mệnh", role: "Cốt lõi bản thể, tính cách, năng lực và xu hướng cuộc đời.", yLyNote: "Thể chất bẩm sinh và sức đề kháng gốc." },
  { name: "Phụ Mẫu", role: "Cha mẹ, cấp trên, bề trên và phúc phần thừa hưởng.", yLyNote: "Yếu tố di truyền gia đình." },
  { name: "Phúc Đức", role: "Tâm linh, dòng họ, tinh thần và hậu vận.", yLyNote: "Trạng thái tinh thần, an thần và giấc ngủ." },
  { name: "Điền Trạch", role: "Nhà cửa, đất đai, môi trường sống và tài sản cố định.", yLyNote: "Phong thủy nơi ở tác động sức khỏe." },
  { name: "Quan Lộc", role: "Sự nghiệp, công danh, phương pháp làm việc.", yLyNote: "Áp lực nghề nghiệp (stress, lao lực)." },
  { name: "Nô Bộc", role: "Bạn bè, đồng nghiệp, cộng sự, nhân sự.", yLyNote: "Mối quan hệ hỗ trợ hoặc lây nhiễm." },
  { name: "Thiên Di", role: "Môi trường bên ngoài, xuất hành, giao tiếp xã hội.", yLyNote: "Nguy cơ tai nạn, thay đổi thủy thổ." },
  { name: "Tật Ách", role: "Bệnh tật, tai ách, điểm yếu tiềm ẩn của cơ thể.", yLyNote: "Cung trọng tâm chẩn đoán tạng phủ Đông Y." },
  { name: "Tài Bạch", role: "Tiền bạc, cách kiếm tiền và quản lý tài chính.", yLyNote: "Nguồn lực chăm sóc y tế, dinh dưỡng." },
  { name: "Tử Tức", role: "Con cái, hậu duệ, khả năng sinh sản và sáng tạo.", yLyNote: "Hệ sinh sản, nội tiết." },
  { name: "Phu Thê", role: "Hôn nhân, người phối ngẫu và đời sống tình cảm.", yLyNote: "Hòa khí gia đạo ảnh hưởng tâm lý." },
  { name: "Huynh Đệ", role: "Anh chị em, bạn thân, quỹ tiền mặt lưu động.", yLyNote: "Thể chất tương đồng cùng huyết thống." },
];

export const TUVI_SCHOOL_DIFFS: readonly TuViSchoolDiffEntry[] = [
  {
    aspect: "Hoa Giáp & Cục",
    lacViet: "Lạc Thư Hoa Giáp: hoán đổi 12 cặp Thủy ↔ Hỏa (ví dụ 1982 Nhâm Tuất = Thiên Thượng Hỏa).",
    dauSo: "Lục Thập Hoa Giáp truyền thống (ví dụ 1982 Nhâm Tuất = Đại Hải Thủy).",
  },
  {
    aspect: "Vòng Tràng Sinh",
    lacViet: "Hỏa(2) khởi Dần, Thủy(6) khởi Thân, Kim(4) & Thổ(5) khởi Tỵ, Mộc(3) khởi Hợi.",
    dauSo: "Thủy/Thổ khởi Thân, Kim khởi Tỵ, Hỏa khởi Dần, Mộc khởi Hợi.",
  },
  {
    aspect: "An Hỏa Tinh",
    lacViet: "Tam hợp Hợi–Mão–Mùi khởi Hỏa Tinh tại Dậu.",
    dauSo: "Tam hợp Hợi–Mão–Mùi khởi Hỏa Tinh tại Dần.",
  },
  {
    aspect: "Tứ Hóa (Can Tân)",
    lacViet: "Can Tân: Cự Môn Hóa Lộc, Thái Dương Hóa Quyền, Văn Khúc Hóa Khoa, Văn Xương Hóa Kỵ.",
    dauSo: "Can Tân (Tân Biên): Hóa Quyền tại Thiên Lương.",
  },
  {
    aspect: "Giờ Sinh & Múi Giờ",
    lacViet: "Hiệu chỉnh múi giờ lịch sử VN 1947–1975 (Miền Nam UTC+8), Dạ Tý +1 ngày Âm, Giờ Khe (±10p) dựng song song 2 lá số.",
    dauSo: "Áp dụng chung cùng tầng hiệu chỉnh giờ sinh chuẩn xác trên hệ thống.",
  },
];
