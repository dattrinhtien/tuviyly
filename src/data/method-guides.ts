export type MethodGuideGroup = "lap-que" | "luan-tuoi" | "day-so" | "phuong-tay";

export interface MethodGuideItem {
  id: string;
  name: string;
  group: MethodGuideGroup;
  schoolTag: string;
  href: string;
  origin: string;
  meaning: string;
  methodology: string;
  howToCast: string[];
  howToInterpret: string[];
}

export const METHOD_GUIDES: readonly MethodGuideItem[] = [
  {
    id: "tu-vi-y-ly",
    name: "0. Tử Vi Đẩu Số & Tử Vi Lạc Việt (Tích hợp Y Lý AI)",
    group: "lap-que",
    schoolTag: "Song hệ · Tử Vi Đẩu Số & Lạc Việt",
    href: "/",
    origin:
      "Kết tinh giữa Tử Vi Đẩu Số kinh điển (Tân Biên) và hệ thống Tử Vi Lạc Việt (hiệu chỉnh theo Hậu Thiên Lạc Việt), kết hợp chẩn đoán thể chất – tạng phủ Đông Y bằng trí tuệ nhân tạo.",
    meaning:
      "Lập lá số 12 cung Thiên Bàn – Địa Bàn để khảo cứu toàn diện bản mệnh, tính cách, công danh, gia đạo, đại hạn – lưu niên và căn cơ ngũ tạng, bệnh tật, dưỡng sinh Đông Y.",
    methodology:
      "An 14 Chính tinh, hơn 100 Phụ tinh, Vòng Tràng Sinh, Tuần–Triệt, Chủ Mệnh–Chủ Thân và 9 sao Lưu niên theo Năm–Tháng–Ngày–Giờ sinh (hỗ trợ hiệu chỉnh Múi giờ lịch sử 1947–1975 và Giờ Mặt Trời Thực).",
    howToCast: [
      "Chọn hệ phái (Tử Vi Đẩu Số hoặc Tử Vi Lạc Việt), nhập Họ tên, Giới tính, Ngày/Tháng/Năm và Giờ:Phút sinh cùng Nơi sinh.",
      "Nhấn «Lập Lá Số Tử Vi» để dựng lá số 12 cung; nếu rơi vào Giờ Khe (±10 phút) hệ thống dựng song song 2 lá số để đối chiếu.",
      "Nhấp vào bất kỳ cung nào để xem thế Tam Phương Tứ Chính (Cung chiếu, Tam hợp, Nhị hợp), rồi chọn tab Luận Giải Tổng Quan, Y Lý & Sức Khỏe hoặc Hỏi Đáp AI.",
    ],
    howToInterpret: [
      "Xem trước mối quan hệ Bản Mệnh – Cục (Cục sinh Mệnh, Mệnh Cục bình hòa là thuận), vị trí Cung Mệnh – Cung Thân và tổ hợp Chính tinh đắc/miếu địa.",
      "Trong Y Lý: đối chiếu ngũ hành Bản Mệnh với các bộ sát tinh hội tụ tại Mệnh – Thân – Tật Ách để nhận diện tạng phủ dễ suy yếu (Can, Tâm, Tỳ, Phế, Thận).",
      "Theo dõi Đại hạn 10 năm, Tiểu hạn và 9 sao Lưu niên để chủ động phòng bệnh và nắm bắt thời cơ.",
    ],
  },
  {
    id: "lvdt",
    name: "1. Lạc Việt Độn Toán (Chính thức)",
    group: "lap-que",
    schoolTag: "Hệ Lạc Việt · Nguyễn Vũ Tuấn Anh",
    href: "/lap-que",
    origin:
      "Do nhà nghiên cứu Nguyễn Vũ Tuấn Anh (Thiên Sứ) khôi phục và hệ thống hóa dựa trên nguyên lý «Hậu Thiên Lạc Việt phối Hà Đồ», kết hợp 8 cung Bát Môn (ngoại) với 6 cung Lục Nhâm (nội).",
    meaning:
      "Dự báo nhanh diễn biến một sự việc cụ thể theo thời điểm phát sinh (công việc, giao dịch, đi xa, sức khỏe, tìm đồ…), cho thấy cả hoàn cảnh bên ngoài lẫn nội lực bên trong.",
    methodology:
      "Lấy 8 cung Bát Môn (Sinh, Thương, Đỗ, Cảnh, Tử, Kinh, Khai, Hưu) an theo độ số Hà Đồ Lạc Việt làm Quẻ Ngoại (Dương), phối với 6 cung Lục Nhâm (Đại An, Lưu Niên, Tốc Hỷ, Xích Khẩu, Tiểu Cát, Vô Vong) làm Quẻ Nội (Âm).",
    howToCast: [
      "Quy đổi thời điểm xem sang Năm (Chi 1–12), Tháng, Ngày Âm lịch và Giờ Mặt Trời Việt Nam (bảng Sư phụ Thiên Sứ).",
      "Tính Quẻ Ngoại (Bát Môn) = (Tháng + Ngày + Giờ) chia 8 lấy dư (dư 0 là Hưu).",
      "Tính Quẻ Nội (Lục Nhâm) = (Chi Năm + Tháng + Ngày + Giờ − 3) chia 6 lấy dư (dư 0 là Vô Vong).",
      "Lập thêm 3 Quẻ Độn (cộng lần lượt +1, +2, +3) để xem diễn biến tiếp nối; nếu rơi vào Giờ Khe (±5 phút giao giờ) thì xem thêm quẻ giờ kế tiếp làm kết quả.",
    ],
    howToInterpret: [
      "Đọc trước lời luận gốc của quẻ ghép (trong 48 quẻ chia theo Năm Dương / Năm Âm).",
      "Xét Ngũ hành Ngoại – Nội: Ngoại sinh Nội là thuận nhất (hoàn cảnh nâng đỡ); Nội khắc Ngoại là tự chủ vượt khó; Ngoại khắc Nội là trở ngại cần thận trọng.",
      "Kết hợp ý nghĩa 3 Quẻ Độn để thấy đường đi của sự việc từ khởi đầu đến kết thúc.",
    ],
  },
  {
    id: "luc-nham-nam",
    name: "2. Lục Nhâm Tiểu Độn (Miền Nam)",
    group: "lap-que",
    schoolTag: "Dân gian truyền thống",
    href: "/lap-que",
    origin:
      "Bắt nguồn từ Đại Lục Nhâm cổ điển, được tinh giản thành phép bấm độn 6 cung trên đốt ngón tay (Tiểu Lục Nhâm) rất phổ biến tại Nam Bộ.",
    meaning:
      "Xem nhanh cát hung trong ngày, xuất hành, gặp gỡ, ký kết ngắn hạn hoặc hỏi một việc đơn giản cần câu trả lời tức thì.",
    methodology:
      "Chỉ dùng Tháng, Ngày, Giờ Âm lịch (không cộng Năm) bấm xoay vòng trên 6 cung: Đại An → Lưu Niên → Tốc Hỷ → Xích Khẩu → Tiểu Cát → Vô Vong.",
    howToCast: [
      "Khởi Tháng 1 từ cung Đại An, đếm thuận đến Tháng xem.",
      "Từ cung Tháng khởi Ngày 1, đếm thuận đến Ngày xem.",
      "Từ cung Ngày khởi Giờ Tý (1), đếm thuận đến Giờ xem → được cung Ngày và cung Giờ.",
    ],
    howToInterpret: [
      "Đại An (bình yên), Tốc Hỷ (tin vui nhanh), Tiểu Cát (thuận lợi, có tài lộc nhỏ) là 3 cung Cát.",
      "Lưu Niên (chậm trễ), Xích Khẩu (tranh cãi, thị phi), Vô Vong (trống rỗng, hao hụt) là 3 cung Hung.",
      "Đối chiếu cung Ngày (bối cảnh) với cung Giờ (kết cục) để quyết định nên tiến hay tạm hoãn.",
    ],
  },
  {
    id: "bat-mon-nam",
    name: "3. Bát Môn Ghép Tháng Mộ (Miền Nam)",
    group: "lap-que",
    schoolTag: "Dân gian truyền thống",
    href: "/lap-que",
    origin:
      "Phép độn 8 cửa (Bát Môn) lưu truyền trong dân gian miền Nam, gom 12 tháng thành 4 nhóm theo 4 mùa (Tứ Quý Mộ) để bấm độn nhanh.",
    meaning:
      "Đánh giá nhanh trạng thái đóng/mở của sự việc (nên khởi sự, chờ đợi hay rút lui) và phương hướng thuận lợi.",
    methodology:
      "Nhóm 3 tháng một mùa vào 1 cung khởi cố định rồi đếm tiếp Ngày và Giờ theo vòng 8 cửa (Sinh, Thương, Đỗ, Cảnh, Tử, Kinh, Khai, Hưu).",
    howToCast: [
      "Xác định nhóm mùa của Tháng Âm lịch (Xuân 1–3, Hạ 4–6, Thu 7–9, Đông 10–12).",
      "Từ cung khởi của mùa, đếm thuận theo Ngày Âm lịch rồi đếm tiếp theo Giờ Chi để ra cửa Bát Môn kết quả.",
    ],
    howToInterpret: [
      "Các cửa Cát: Sinh (khởi đầu tốt), Đỗ (thành đạt), Cảnh (vui vẻ, danh tiếng), Khai (hanh thông, đi xa tốt).",
      "Các cửa Hung/Trệ: Thương (tổn thương, buồn phiền), Tử (chấm dứt), Kinh (bất ngờ, lo âu), Hưu (ngưng trệ, nên nghỉ).",
    ],
  },
  {
    id: "mai-hoa-classic",
    name: "4. Mai Hoa Dịch Số (Thiệu Khang Tiết)",
    group: "lap-que",
    schoolTag: "Hệ Phổ Biến · Kinh Dịch Tống Nho",
    href: "/lap-que",
    origin:
      "Tương truyền do danh Nho Thiệu Ung (Thiệu Khang Tiết, đời Bắc Tống) sáng lập, dựa trên Tiên Thiên Bát Quái và thuyết Thể – Dụng Ngũ hành.",
    meaning:
      "Dự đoán sâu sắc toàn bộ tiến trình một sự việc qua 3 giai đoạn: Hiện tại (Quẻ Chủ) → Quá trình (Quẻ Hỗ) → Kết quả (Quẻ Biến).",
    methodology:
      "Dùng thứ tự Tiên Thiên phổ biến (1 Càn, 2 Đoài, 3 Ly, 4 Chấn, 5 Tốn, 6 Khảm, 7 Cấn, 8 Khôn) và Ngũ hành Hậu Thiên Văn Vương (Càn/Đoài Kim, Ly Hỏa, Chấn/Tốn Mộc, Khảm Thủy, Cấn/Khôn Thổ).",
    howToCast: [
      "Theo thời gian: Thượng quái = (Chi Năm + Tháng + Ngày) mod 8; Hạ quái = (Thượng + Giờ) mod 8; Hào động = Hạ raw mod 6.",
      "Hoặc theo 2 số ngẫu nhiên: Số 1 làm Thượng quái, Số 2 làm Hạ quái, (Số 1 + Số 2 + Giờ) mod 6 làm Hào động.",
      "Từ Quẻ Chủ rút ra Quẻ Hỗ (hào 2–3–4 làm Hạ, hào 3–4–5 làm Thượng) và đảo hào động để lập Quẻ Biến.",
    ],
    howToInterpret: [
      "Quái không có hào động là Thể (bản thân/chủ thể), quái có hào động là Dụng (sự việc/hoàn cảnh).",
      "Dụng sinh Thể (Đại Cát), Thể–Dụng tỷ hòa (Cát), Thể khắc Dụng (chủ động đạt việc), Thể sinh Dụng (hao sức), Dụng khắc Thể (Hung).",
      "Xét thêm Vượng–Tướng–Hưu–Tù–Tử theo mùa (tháng Âm lịch) và đọc Thoán từ, Hào từ động của 64 quẻ Kinh Dịch.",
    ],
  },
  {
    id: "mai-hoa-viet-dich",
    name: "5. Mai Hoa Việt Dịch (Hậu Thiên Lạc Việt)",
    group: "lap-que",
    schoolTag: "Hệ Lạc Việt · Nguyễn Vũ Tuấn Anh",
    href: "/lap-que",
    origin:
      "Ứng dụng học thuyết Hậu Thiên Lạc Việt phối Hà Đồ vào Mai Hoa Dịch Số, hiệu chỉnh thứ tự lập quẻ và nạp Ngũ hành Bát Quái theo văn minh Lạc Việt.",
    meaning:
      "Luận giải đa chiều cả Kinh Dịch cổ điển lẫn khí hóa Ngũ hành Lạc Việt, đặc biệt nhấn mạnh yếu tố Ngoại Ứng và Đẳng Âm–Dương khắc sát.",
    methodology:
      "Đảo thứ tự lập quẻ 4 = Tốn, 5 = Chấn; đổi vị trí Khôn (Đông Nam · Âm Hỏa đới Thổ) ↔ Tốn (Tây Nam · Âm Kim); Càn (Tây Bắc · Âm Kim đới Thủy); Cấn (Đông Bắc · Âm Mộc).",
    howToCast: [
      "Lập Thượng quái, Hạ quái, Hào động tương tự Mai Hoa nhưng áp dụng bảng số 4 = Tốn, 5 = Chấn.",
      "Ghi nhận thêm Ngoại Ứng (dấu hiệu/sự vật/màu sắc bất chợt xuất hiện lúc lập quẻ) để hệ thống đối chiếu tự động.",
    ],
    howToInterpret: [
      "Xét tương tác Ngũ hành Thượng–Hạ theo nạp quái Lạc Việt (lưu ý lớp khí đới Thổ của Khôn và đới Thủy của Càn).",
      "Phân biệt Khắc Sát (đồng cực Dương–Dương hoặc Âm–Âm khắc nhau là nặng) với Khắc có điều tiết (khác cực Âm–Dương).",
      "Xem độ Đắc chính của hào động (hào bất chính động thành chính là điềm chuyển tốt) và đối chiếu Ngoại Ứng.",
    ],
  },
  {
    id: "tuy-tuong",
    name: "6. Tùy Tượng Lập Quẻ (Ngoại Ứng · Đếm Số · Trắc Tự)",
    group: "lap-que",
    schoolTag: "Cả Hệ Lạc Việt & Hệ Phổ Biến",
    href: "/lap-que",
    origin:
      "Tinh hoa ứng dụng linh hoạt của Mai Hoa Dịch Số: «Tượng có trước, Quẻ có sau» — vạn vật động tĩnh tại thời khắc khởi niệm đều mang thông tin dự báo.",
    meaning:
      "Dùng khi gặp một dấu hiệu bất ngờ (người bước vào, tiếng động lạ, màu sắc nổi bật, một cụm từ chợt nghĩ tới) mà muốn lập quẻ ngay không cần bấm ngày giờ.",
    methodology:
      "Quy đổi trực tiếp Đối tượng + Phương hướng (la bàn Hậu Thiên), Số đếm/Tiếng động, Cụm từ (Trắc tự), hoặc Màu sắc + Hiện tượng thành Thượng quái & Hạ quái, cộng Giờ hiện tại để tìm Hào động.",
    howToCast: [
      "Vào trang Lập Quẻ → chọn Mai Hoa Việt Dịch (Hệ Lạc Việt) hoặc Mai Hoa Dịch Số (Hệ Phổ Biến).",
      "Bật công tắc «Tùy Tượng & Đếm Số» → chọn 1 trong 4 cách (Người/Vật + Hướng, Chạm đếm nhịp, Gõ cụm từ, hoặc Màu sắc + Thời tiết).",
    ],
    howToInterpret: [
      "Hệ thống tự động quy về Quẻ Chủ – Hỗ – Biến và luận theo đúng chuẩn Mai Hoa của hệ phái bạn đang chọn.",
      "Lưu ý: Chỉ lập quẻ khi tâm niệm rõ ràng và dấu hiệu thực sự nổi bật (bất động bất chiêm).",
    ],
  },
  {
    id: "iching-coin",
    name: "7. Gieo Quẻ Kinh Dịch (3 Đồng Xu)",
    group: "lap-que",
    schoolTag: "Chu Dịch cổ điển",
    href: "/lap-que",
    origin:
      "Bắt nguồn từ phép bói cỏ thi cổ đại (Chu Dịch), được Kinh Phòng và các Dịch gia đời Hán–Đường chuẩn hóa bằng 3 đồng xu (Lục Hào / Tiền Quái).",
    meaning:
      "Hỏi những vấn đề trọng đại, dài hạn cần soi chiếu sâu vào triết lý và lời khuyên của 64 quẻ Kinh Dịch (có thể có 0, 1 hoặc nhiều hào động).",
    methodology:
      "Gieo 3 đồng xu 6 lần từ dưới lên (hào Sơ → hào Thượng). Mỗi mặt Sấp/Ngửa cho tổng điểm 6 (Lão Âm – động), 7 (Thiếu Dương – tĩnh), 8 (Thiếu Âm – tĩnh), 9 (Lão Dương – động).",
    howToCast: [
      "Tĩnh tâm, nghĩ rõ một câu hỏi duy nhất, bấm «Gieo từng hào» (6 lần) hoặc «Gieo cả 6 hào».",
      "Các hào 6 và 9 là hào động (biến sang cực đối lập để tạo Quẻ Biến).",
    ],
    howToInterpret: [
      "0 hào động: đọc Thoán từ Quẻ Chủ. 1 hào động: lấy Hào từ động làm trọng tâm.",
      "2–3 hào động: kết hợp Hào từ động và đối chiếu Quẻ Chủ → Quẻ Biến.",
      "4–6 hào động: lấy Quẻ Biến làm xu thế chính để định hướng hành động.",
    ],
  },
  {
    id: "luan-tuoi",
    name: "8. Luận Tuổi Lạc Việt (Gia Đình · Sinh Con · Kết Hôn)",
    group: "luan-tuoi",
    schoolTag: "Hỗ trợ cả Hệ Lạc Việt & Hệ Phổ Biến",
    href: "/luan-tuoi",
    origin:
      "Hệ thống phân tích tương tác tuổi gia đình theo tài liệu Luận Tuổi Lạc Việt, đánh giá đồng bộ toàn gia thay vì chỉ nhìn rời rạc từng cặp Địa Chi xung khắc.",
    meaning:
      "Đánh giá hòa hợp vợ chồng, cha mẹ – con cái, anh chị em; chọn năm sinh con tối ưu hóa giải gia đạo; và lọc nhanh tuổi kết hôn hợp nhất.",
    methodology:
      "Chấm điểm theo 3 trụ cột có trọng số: Thiên Can & Hà Đồ (40%) > Thân Mệnh & Cung Phi (35%) > Địa Chi (25%), tách riêng 3 ma trận theo đúng vai vế (Vợ–Chồng, Cha/Mẹ–Con, Anh/Chị–Em).",
    howToCast: [
      "Vào trang Luận Tuổi → chọn Hệ Lạc Việt (Lạc Thư Hoa Giáp đổi Thủy–Hỏa · Cung Phi 7=Ly, 9=Đoài) hoặc Hệ Phổ Biến.",
      "Nhập năm sinh 4 chữ số của Chồng, Vợ và các con (0–5 con) để xem điểm tổng quan, hoặc chuyển Tab 2/3 để quét Top năm sinh con / tuổi kết hôn.",
    ],
    howToInterpret: [
      "Thang điểm 0–100: từ 65 trở lên (Cát / Đại Cát) là thuận hòa.",
      "Gia đình chưa có con lấy Chồng–Vợ làm trọng (Can chồng sinh vợ, Mệnh vợ dưỡng chồng).",
      "Gia đình đã có con lấy Con út làm mắt xích quyết định (ưu tiên Mẹ–Con út đạt mức Cát trở lên).",
    ],
  },
  {
    id: "sclv",
    name: "9. Sinh Con Trai/Gái (SCLV · 3 Tầng A + B + C)",
    group: "luan-tuoi",
    schoolTag: "Tài liệu SCLV · Chuẩn hóa Lịch Âm–Dương",
    href: "/luan-tuoi",
    origin:
      "Tổng hợp 3 phương pháp kinh nghiệm dân gian Việt – Hoa (Cộng tuổi vợ chồng, Bảng Hoàng Cung, Bài thơ tháng sinh tuổi mẹ) theo nguyên tắc giao thoa đa điều kiện trong tài liệu SCLV.",
    meaning:
      "Hỗ trợ vợ chồng tham khảo lập kế hoạch chọn tháng Âm lịch cấn bầu (thụ thai) thuận lợi cho Bé Trai hoặc Bé Gái, hoặc đối chiếu dự đoán khi đã mang thai.",
    methodology:
      "Giao thoa 3 tầng độc lập: Tầng A (cộng tuổi ta vợ chồng trừ 40 → 9 → 8, quy ước A2 tháng 11–12 ngoài năm), Tầng B (Bảng Hoàng Cung 18–45 tuổi mẹ), Tầng C (tuổi mẹ năm sinh & tháng sinh cùng chẵn/lẻ = Trai), kết hợp lịch Âm–Dương tính thai kỳ 266 ngày có xử lý tháng nhuận.",
    howToCast: [
      "Vào trang Luận Tuổi → Tab «Sinh Con Trai/Gái (SCLV)» (hoặc bấm trực tiếp nút «Lọc tháng cấn bầu SCLV» từ Tab Chọn Năm Sinh Con).",
      "Nhập năm sinh Bố, Mẹ, năm dự sinh và giới tính mong muốn → hệ thống quét toàn bộ tháng cấn bầu Âm lịch kèm khoảng ngày Dương lịch tương ứng.",
    ],
    howToInterpret: [
      "Ưu tiên các tháng tô xanh đạt đồng thuận 3/3 (thỏa mãn cả A, B, C).",
      "Lưu ý: Đây là công cụ tham khảo theo kinh nghiệm cổ học, không thay thế chẩn đoán y khoa; mọi sự thuận tự nhiên là tốt nhất.",
    ],
  },
  {
    id: "day-so",
    name: "10. Phân Tích Dãy Số 4 Lớp (SIM · STK · Biển Số Xe)",
    group: "day-so",
    schoolTag: "Hỗ trợ cả Hệ Lạc Việt & Hệ Phổ Biến",
    href: "/day-so",
    origin:
      "Mô hình tổng hợp đa tầng của Vi An Y Quán, kết hợp Kinh Dịch Mai Hoa, Bát Môn – Lục Nhâm, Bát Cực Linh Số (Du Niên) và Độ số Hà Đồ để đánh giá dãy số khách quan, có biểu đồ trực quan.",
    meaning:
      "Chấm điểm cát hung cho số điện thoại, số tài khoản ngân hàng, biển số xe, số nhà và so sánh xếp hạng cùng lúc 2–8 số ứng viên để chọn số hợp tuổi nhất.",
    methodology:
      "Số hóa trên thang 0–100 với 4 lớp tỷ trọng: Lớp 1 Mai Hoa Thể–Dụng (30%) + Lớp 2 Bát Môn – Lục Nhâm (25%) + Lớp 3 Bát Cực Linh Số (25%) + Lớp 4 Âm Dương & Ngũ hành Hà Đồ (20%).",
    howToCast: [
      "Vào trang Dãy Số → chọn Hệ Lạc Việt (NVTA) hoặc Hệ Phổ Biến.",
      "Nhập 1 dãy số (hoặc dán danh sách nhiều số ở Tab «So Sánh Nhiều Số»), tùy chọn bật «Đối chiếu hợp mệnh chủ nhân» theo năm sinh.",
    ],
    howToInterpret: [
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát) và biểu đồ Radar 4 trục cân đối là dãy số đẹp.",
      "Kiểm tra kỹ 3 điểm vàng: Quẻ Thể–Dụng (Chủ & Biến) không bị khắc sát, cặp đuôi Bát Cực rơi vào Cát tinh (Thiên Y, Sinh Khí, Diên Niên), và Ngũ hành nổi trội tương sinh với bản mệnh chủ nhân.",
    ],
  },
  {
    id: "trach-nhat",
    name: "11. Trạch Nhật — Xem & Lọc Ngày Giờ Tốt Xấu",
    group: "lap-que",
    schoolTag: "Hỗ trợ cả Hệ Lạc Việt & Hệ Truyền Thống",
    href: "/trach-nhat",
    origin:
      "Kết hợp tinh hoa Đổng Công Trạch Nhật, Kiến Trừ Thập Nhị Trực, Nhị Thập Bát Tú, Hoàng Đạo – Hắc Đạo và nguyên tắc chọn ngày cưới gả của Lạc Việt.",
    meaning:
      "Chọn ngày giờ tốt nhất cho việc trọng đại (cưới hỏi, khai trương, động thổ, nhập trạch, xuất hành, ký hợp đồng, chữa bệnh) phù hợp với tuổi gia chủ.",
    methodology:
      "Tính Can Chi Ngày/Tháng/Năm theo Julian Day Number, 12 Trực, 28 Sao, 12 Giờ Hoàng/Hắc Đạo, hướng Hỷ/Tài Thần, lọc ngày đại kỵ (Tam Nương, Nguyệt Kỵ, Sát Chủ, Thọ Tử) và đối chiếu Nạp Âm + Địa Chi tuổi gia chủ.",
    howToCast: [
      "Vào trang Trạch Nhật → chọn Hệ Lạc Việt hoặc Hệ Truyền Thống.",
      "Chọn Loại việc, Ngày cần xem (hoặc chuyển Tab «Quét Lọc Ngày Đẹp» để tự động chấm điểm 14–60 ngày tới) và bật «Đối chiếu tuổi gia chủ».",
    ],
    howToInterpret: [
      "Ưu tiên ngày ≥ 65/100 (Cát / Đại Cát), không phạm ngày đại kỵ, không Chính Xung tuổi chủ và dùng khung Giờ Hoàng Đạo.",
      "Riêng cưới hỏi: Hệ Lạc Việt áp dụng Nam xem Năm (tránh Tam Tai/Đại Kỵ, không xét Kim Lâu), Nữ xem Tháng–Ngày tốt; Hệ Truyền Thống đối chiếu thêm Kim Lâu.",
    ],
  },
  {
    id: "numerology",
    name: "12. Thần Số Học (Pythagoras)",
    group: "phuong-tay",
    schoolTag: "Phương Tây · Hệ Pythagoras",
    href: "/phuong-tay",
    origin:
      "Bắt nguồn từ triết gia – nhà toán học Hy Lạp cổ đại Pythagoras (~570 TCN) với quan niệm mọi quy luật vũ trụ và tâm lý con người đều biểu hiện qua rung động của các con số 1–9 và số Bậc Thầy 11, 22, 33.",
    meaning:
      "Thấu hiểu bản chất tính cách, sứ mệnh nghề nghiệp, động lực nội tâm, điểm mạnh/trục trống trong biểu đồ ngày sinh và chu kỳ 4 đỉnh cao – Năm Cá Nhân.",
    methodology:
      "Rút gọn ngày sinh Dương lịch và quy đổi chữ cái họ tên (chuẩn hóa tiếng Việt không dấu theo bảng A–Z = 1..9) thành 6 chỉ số cốt lõi, kết hợp lưới 3×3 Pythagoras và 4 chu kỳ đỉnh cao.",
    howToCast: [
      "Vào trang Phương Tây → Tab «Thần Số Học (Pythagoras)».",
      "Nhập Họ tên đầy đủ, Ngày sinh Dương lịch và Năm muốn xem vận trình (Năm Cá Nhân).",
    ],
    howToInterpret: [
      "Số Đường Đời là trục chính của cả cuộc đời; Sứ Mệnh là cách bạn đóng góp ra xã hội; Linh Hồn là điều khiến bạn thật sự hạnh phúc bên trong.",
      "Xem Biểu đồ 3×3 để biết các Mũi tên sức mạnh cần phát huy và trục trống cần rèn luyện bổ sung.",
    ],
  },
  {
    id: "astrology",
    name: "13. Chiêm Tinh Học Phương Tây (12 Cung Hoàng Đạo)",
    group: "phuong-tay",
    schoolTag: "Phương Tây · Hoàng Đạo Nhiệt Đới",
    href: "/phuong-tay",
    origin:
      "Hình thành từ nền thiên văn Lưỡng Hà – Hy Lạp cổ đại (Ptolemy, Tetrabiblos), chia vòng Hoàng đạo 360° thành 12 cung gắn với 4 nguyên tố Lửa – Đất – Khí – Nước.",
    meaning:
      "Phân tích 3 lớp tính cách cốt lõi (Big Three: Mặt Trời · Mặt Trăng · Cung Mọc) và đánh giá độ tương hợp (Synastry) giữa 2 người.",
    methodology:
      "Tính trực tiếp kinh độ hoàng đạo Mặt Trời, Mặt Trăng và Cung Mọc (Ascendant) theo công thức thiên văn Jean Meeus quy đổi đúng múi giờ Việt Nam (UTC+7) và tọa độ Bắc/Trung/Nam.",
    howToCast: [
      "Vào trang Phương Tây → Tab «Chiêm Tinh Học (12 Cung)».",
      "Nhập Ngày sinh, Giờ sinh và Khu vực sinh để lập vòng tròn 12 Cung Hoàng Đạo, hoặc chuyển chế độ «Tương Hợp 2 Người (Synastry)».",
    ],
    howToInterpret: [
      "Mặt Trời thể hiện bản ngã & mục tiêu sống; Mặt Trăng thể hiện nhu cầu cảm xúc; Cung Mọc thể hiện phong thái giao tiếp ban đầu.",
      "Khi xem tương hợp, góc Tam Hợp (120°) và Lục Hợp (60°) cùng sự hài hòa giữa 2 Cung Mặt Trăng là dấu hiệu bền vững nhất.",
    ],
  },
  {
    id: "ky-mon",
    name: "14. Kỳ Môn Độn Giáp (Thời Gia Kỳ Môn)",
    group: "lap-que",
    schoolTag: "Tam Thức · Hỗ trợ Lạc Việt & Truyền Thống",
    href: "/tam-thuc",
    origin:
      "Đứng đầu Tam Thức cổ điển, kết hợp Thiên văn (24 Tiết khí), Cửu Cung Lạc Thư, Tam Kỳ (Ất–Bính–Đinh), Lục Nghi, Cửu Tinh, Bát Môn và Bát Thần.",
    meaning:
      "Chọn phương hướng hành động tốt nhất, thời cơ đàm phán, kinh doanh, xuất hành, tìm người/đồ và phân tích thế trận đa chiều.",
    methodology:
      "Xác định Dương Độn / Âm Độn và Cục số (1–9) theo 24 Tiết khí & Thượng/Trung/Hạ Nguyên; an Địa Bàn, xoay Thiên Bàn (Trực Phù gia Thời Can), Nhân Bàn (Trực Sử) và Thần Bàn trên 9 cung.",
    howToCast: [
      "Vào trang Tam Thức → Tab «Kỳ Môn Độn Giáp» → chọn Hệ Lạc Việt hoặc Hệ Truyền Thống.",
      "Nhập Ngày & Giờ Dương lịch (hệ thống tự tính Tiết khí, Tứ Trụ, Cục số, Tuần Không và Mã Tinh).",
    ],
    howToInterpret: [
      "Ưu tiên các phương hướng có 3 Cửa Cát (Khai, Hưu, Sinh) hội Cát Tinh (Thiên Tâm, Thiên Nhậm, Thiên Phụ, Thiên Xung) và không bị Tuần Không.",
      "Xem cung Trực Phù (đại thế/quý nhân) và cung Trực Sử (tiến độ thực thi).",
    ],
  },
  {
    id: "dai-luc-nham",
    name: "15. Đại Lục Nhâm (Tứ Khóa · Tam Truyền)",
    group: "lap-que",
    schoolTag: "Tam Thức Cổ Điển",
    href: "/tam-thuc",
    origin:
      "Bộ môn tinh vi nhất trong Tam Thức về luận nhân sự, tâm lý và diễn biến chi tiết của sự kiện, dựa trên Nguyệt Tướng gia Thời.",
    meaning:
      "Phân tích sâu diễn biến 3 chặng (Sơ Truyền – Trung Truyền – Mạt Truyền), vai trò Quý Nhân và 12 Thiên Tướng trong các vụ việc phức tạp.",
    methodology:
      "Lấy Nguyệt Tướng (theo Trung khí mặt trời) đặt lên Chi Giờ xem lập Thiên Địa Bàn → rút Tứ Khóa từ Can/Chi Ngày → tìm Tam Truyền theo phép Tặc Khắc / Tỷ Dụng và an 12 Thiên Tướng từ Quý Nhân Ngày/Đêm.",
    howToCast: [
      "Vào trang Tam Thức → Tab «Đại Lục Nhâm» → nhập Ngày & Giờ xem.",
      "Hệ thống tự động xuất Tam Truyền, Tứ Khóa và toàn bộ Thiên Địa Bàn 12 cung.",
    ],
    howToInterpret: [
      "Sơ Truyền là khởi phát, Trung Truyền là quá trình, Mạt Truyền là kết cục.",
      "Gặp Lục Thân Tử Tôn / Thê Tài phối Quý Nhân, Thanh Long, Lục Hợp là dấu hiệu rất thuận lợi.",
    ],
  },
  {
    id: "thai-at",
    name: "16. Thái Ất Thần Số (Thái Ất Cửu Cung)",
    group: "lap-que",
    schoolTag: "Tam Thức · Hỗ trợ Lạc Việt & Truyền Thống",
    href: "/tam-thuc",
    origin:
      "Một trong Tam Thức cổ đại chuyên quan sát vận khí vĩ mô và tương quan Chủ – Khách theo chu kỳ 72 Cục và hành trình 3 năm/cung của sao Thái Ất.",
    meaning:
      "Xem đại cục năm/thời điểm để quyết định nên giữ thế Chủ (ổn định, phòng thủ, củng cố nội lực) hay thế Khách (tiên phong, mở rộng, đổi mới).",
    methodology:
      "Tính Thái Ất Cục (1–72), định vị Thái Ất, Văn Xương, Thủy Kích trên Cửu Cung và đối chiếu 3 con số Chủ Toán – Khách Toán – Định Toán.",
    howToCast: [
      "Vào trang Tam Thức → Tab «Thái Ất Thần Số» → nhập Năm/Ngày/Giờ cần xem.",
    ],
    howToInterpret: [
      "Chủ Toán lớn hơn Khách Toán: lợi cho bên chủ động giữ vững hiện trạng và củng cố nội lực.",
      "Khách Toán lớn hơn Chủ Toán: lợi cho người khởi xướng, đi xa, mở hướng mới.",
    ],
  },
] as const;
