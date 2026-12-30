import type { IChingHexagram, TrigramInfo, TrigramNumber } from "@/types/iching";

// Thứ tự Tiên Thiên Bát Quái (dùng trong Mai Hoa Dịch Số):
// 1: Càn, 2: Đoài, 3: Ly, 4: Chấn, 5: Tốn, 6: Khảm, 7: Cấn, 8: Khôn
export const TRIGRAMS: Record<TrigramNumber, TrigramInfo> = {
  1: {
    number: 1,
    name: "Càn",
    symbol: "☰",
    nature: "Trời",
    element: "Kim",
    direction: "Tây Bắc",
    lines: [true, true, true],
  },
  2: {
    number: 2,
    name: "Đoài",
    symbol: "☱",
    nature: "Đầm",
    element: "Kim",
    direction: "Chính Tây",
    lines: [true, true, false],
  },
  3: {
    number: 3,
    name: "Ly",
    symbol: "☲",
    nature: "Lửa",
    element: "Hỏa",
    direction: "Chính Nam",
    lines: [true, false, true],
  },
  4: {
    number: 4,
    name: "Chấn",
    symbol: "☳",
    nature: "Sấm",
    element: "Mộc",
    direction: "Chính Đông",
    lines: [true, false, false],
  },
  5: {
    number: 5,
    name: "Tốn",
    symbol: "☴",
    nature: "Gió",
    element: "Mộc",
    direction: "Đông Nam",
    lines: [false, true, true],
  },
  6: {
    number: 6,
    name: "Khảm",
    symbol: "☵",
    nature: "Nước",
    element: "Thủy",
    direction: "Chính Bắc",
    lines: [false, true, false],
  },
  7: {
    number: 7,
    name: "Cấn",
    symbol: "☶",
    nature: "Núi",
    element: "Thổ",
    direction: "Đông Bắc",
    lines: [false, false, true],
  },
  8: {
    number: 8,
    name: "Khôn",
    symbol: "☷",
    nature: "Đất",
    element: "Thổ",
    direction: "Tây Nam",
    lines: [false, false, false],
  },
};

export const TRIGRAM_LIST: readonly TrigramInfo[] = [
  TRIGRAMS[1],
  TRIGRAMS[2],
  TRIGRAMS[3],
  TRIGRAMS[4],
  TRIGRAMS[5],
  TRIGRAMS[6],
  TRIGRAMS[7],
  TRIGRAMS[8],
];

// 64 Quẻ Kinh Dịch (sắp theo thứ tự Văn Vương - King Wen)
export const ICHING_HEXAGRAMS: readonly IChingHexagram[] = [
  { kingWen: 1, name: "Thuần Càn", hanViet: "Càn Vi Thiên", upper: 1, lower: 1, summary: "Cương kiện, sáng tạo mạnh mẽ, khởi đầu lớn lao.", advice: "Giữ chính đạo, tự cường bất tức, tránh kiêu ngạo thái quá." },
  { kingWen: 2, name: "Thuần Khôn", hanViet: "Khôn Vi Địa", upper: 8, lower: 8, summary: "Nhu thuận, bao dung, nâng đỡ và nuôi dưỡng.", advice: "Thuận theo thời thế, bền bỉ tích lũy, hợp tác thay vì tranh tiên." },
  { kingWen: 3, name: "Thủy Lôi Truân", hanViet: "Truân", upper: 6, lower: 4, summary: "Gian nan thuở ban đầu, mầm non vượt đất cứng.", advice: "Kiên nhẫn lập nền móng, tìm người hiền trợ giúp, chớ nóng vội." },
  { kingWen: 4, name: "Sơn Thủy Mông", hanViet: "Mông", upper: 7, lower: 6, summary: "Mờ mịt, sơ khai, cần khai sáng và học hỏi.", advice: "Khiêm tốn cầu học, làm rõ thông tin trước khi quyết định." },
  { kingWen: 5, name: "Thủy Thiên Nhu", hanViet: "Nhu", upper: 6, lower: 1, summary: "Chờ thời, dưỡng sức, mây tụ sắp mưa.", advice: "Giữ vững niềm tin và chuẩn bị kỹ lưỡng, đợi đúng thời cơ." },
  { kingWen: 6, name: "Thiên Thủy Tụng", hanViet: "Tụng", upper: 1, lower: 6, summary: "Tranh chấp, kiện tụng, ý kiến trái chiều.", advice: "Thận trọng lời nói, ưu tiên hòa giải, tránh đẩy căng thẳng đi xa." },
  { kingWen: 7, name: "Địa Thủy Sư", hanViet: "Sư", upper: 8, lower: 6, summary: "Kỷ luật, tổ chức lực lượng, hành động có kế hoạch.", advice: "Cần người dẫn dắt chính trực, quản trị chặt chẽ và rõ mục tiêu." },
  { kingWen: 8, name: "Thủy Địa Tỷ", hanViet: "Tỷ", upper: 6, lower: 8, summary: "Thân thiện, đoàn kết, nương tựa và hợp tác.", advice: "Chủ động kết nối chân thành, chọn đúng đối tác đồng chí hướng." },
  { kingWen: 9, name: "Phong Thiên Tiểu Súc", hanViet: "Tiểu Súc", upper: 5, lower: 1, summary: "Tích lũy nhỏ, có lực cản nhẹ tạm thời.", advice: "Đi từng bước chắc chắn, mềm mỏng xử lý, chưa nên làm việc quá lớn." },
  { kingWen: 10, name: "Thiên Trạch Lý", hanViet: "Lý", upper: 1, lower: 2, summary: "Bước đi cẩn trọng như giẫm đuôi hổ, lễ nghi chừng mực.", advice: "Ứng xử khéo léo, giữ phép tắc và tôn trọng ranh giới sẽ bình an." },
  { kingWen: 11, name: "Địa Thiên Thái", hanViet: "Thái", upper: 8, lower: 1, summary: "Âm dương giao hòa, hanh thông, thịnh vượng.", advice: "Tận dụng vận tốt để phát triển, đồng thời phòng xa lúc suy." },
  { kingWen: 12, name: "Thiên Địa Bĩ", hanViet: "Bĩ", upper: 1, lower: 8, summary: "Bế tắc, thiếu giao thông, tiểu nhân lấn át.", advice: "Thu mình giữ đức, chờ thời cơ chuyển biến, không cố cưỡng cầu." },
  { kingWen: 13, name: "Thiên Hỏa Đồng Nhân", hanViet: "Đồng Nhân", upper: 1, lower: 3, summary: "Đồng lòng, cộng tác rộng rãi vì mục tiêu chung.", advice: "Công tâm, minh bạch, mở rộng hợp tác vượt khỏi lợi ích cục bộ." },
  { kingWen: 14, name: "Hỏa Thiên Đại Hữu", hanViet: "Đại Hữu", upper: 3, lower: 1, summary: "Sở hữu lớn, rực rỡ, tài lộc và thành tựu dồi dào.", advice: "Khiêm cung, chia sẻ giá trị và giữ gìn đạo nghĩa để bền vững." },
  { kingWen: 15, name: "Địa Sơn Khiêm", hanViet: "Khiêm", upper: 8, lower: 7, summary: "Khiêm tốn, đức dày, càng hạ mình càng được tôn trọng.", advice: "Giữ thái độ nhã nhặn, làm nhiều nói ít, mọi việc đều hanh thông." },
  { kingWen: 16, name: "Lôi Địa Dự", hanViet: "Dự", upper: 4, lower: 8, summary: "Vui vẻ, phấn chấn, thuận lòng người, chuẩn bị chu đáo.", advice: "Hào hứng nhưng giữ chừng mực, dự phòng rủi ro khi đang thuận lợi." },
  { kingWen: 17, name: "Trạch Lôi Tùy", hanViet: "Tùy", upper: 2, lower: 4, summary: "Thuận theo lẽ phải, linh hoạt thích nghi với thời cuộc.", advice: "Biết lắng nghe và điều chỉnh kịp thời, tránh bảo thủ cố chấp." },
  { kingWen: 18, name: "Sơn Phong Cổ", hanViet: "Cổ", upper: 7, lower: 5, summary: "Việc cũ hư hỏng cần chấn chỉnh, cải cách tận gốc.", advice: "Dũng cảm đối diện tồn đọng, sửa sai có hệ thống để tái sinh." },
  { kingWen: 19, name: "Địa Trạch Lâm", hanViet: "Lâm", upper: 8, lower: 2, summary: "Tiến đến, mở rộng, thế dương đang lên mạnh.", advice: "Chủ động nắm bắt cơ hội, dẫn dắt bằng sự bao dung và tầm nhìn xa." },
  { kingWen: 20, name: "Phong Địa Quán", hanViet: "Quán", upper: 5, lower: 8, summary: "Quan sát, chiêm nghiệm, nhìn rõ toàn cục trước khi làm.", advice: "Dành thời gian đánh giá kỹ lưỡng, làm gương bằng hành động chuẩn mực." },
  { kingWen: 21, name: "Hỏa Lôi Phệ Hạp", hanViet: "Phệ Hạp", upper: 3, lower: 4, summary: "Cắn đứt trở ngại, thực thi kỷ luật và công minh.", advice: "Giải quyết dứt điểm vướng mắc, phân minh đúng sai, tránh nể nang." },
  { kingWen: 22, name: "Sơn Hỏa Bí", hanViet: "Bí", upper: 7, lower: 3, summary: "Trang sức, hình thức đẹp đẽ, văn hóa nghệ thuật.", advice: "Chú trọng hình thức hài hòa nhưng phải giữ thực chất bên trong." },
  { kingWen: 23, name: "Sơn Địa Bác", hanViet: "Bác", upper: 7, lower: 8, summary: "Bào mòn, suy thoái, nền tảng bị lung lay.", advice: "Tạm dừng mở rộng, bảo toàn lực lượng, củng cố gốc rễ chờ phục hồi." },
  { kingWen: 24, name: "Địa Lôi Phục", hanViet: "Phục", upper: 8, lower: 4, summary: "Quay trở lại, một hào dương tái sinh sau thời suy.", advice: "Khởi động lại nhẹ nhàng, nuôi dưỡng mầm mới, tránh vội vàng." },
  { kingWen: 25, name: "Thiên Lôi Vô Vọng", hanViet: "Vô Vọng", upper: 1, lower: 4, summary: "Chân thật, tự nhiên, không mưu cầu sai trái.", advice: "Hành xử ngay thẳng, thuận tự nhiên; làm sai động cơ sẽ gặp tai họa." },
  { kingWen: 26, name: "Sơn Thiên Đại Súc", hanViet: "Đại Súc", upper: 7, lower: 1, summary: "Tích trữ lớn về tài lực, trí tuệ và đức hạnh.", advice: "Tích lũy sâu dày rồi mới xuất chiêu, lợi việc lớn và đi xa." },
  { kingWen: 27, name: "Sơn Lôi Di", hanViet: "Di", upper: 7, lower: 4, summary: "Nuôi dưỡng thân tâm, cẩn trọng lời ăn tiếng nói.", advice: "Giữ lời nói chuẩn mực, chăm sóc sức khỏe và nuôi dưỡng giá trị bền." },
  { kingWen: 28, name: "Trạch Phong Đại Quá", hanViet: "Đại Quá", upper: 2, lower: 5, summary: "Áp lực quá tải, rường cột chịu lực lớn.", advice: "Quyết đoán thay đổi cấu trúc hoặc tìm lối thoát mới trước khi gãy đổ." },
  { kingWen: 29, name: "Thuần Khảm", hanViet: "Khảm Vi Thủy", upper: 6, lower: 6, summary: "Hiểm trở trùng điệp, thử thách liên tiếp.", advice: "Giữ tâm vững vàng, hành động thành tín và uyển chuyển như nước sẽ qua." },
  { kingWen: 30, name: "Thuần Ly", hanViet: "Ly Vi Hỏa", upper: 3, lower: 3, summary: "Sáng suốt, văn minh, cần nương tựa vào chính đạo.", advice: "Phát huy trí tuệ, giữ sự điềm tĩnh, tránh nóng nảy bốc đồng." },
  { kingWen: 31, name: "Trạch Sơn Hàm", hanViet: "Hàm", upper: 2, lower: 7, summary: "Cảm ứng, giao hòa tình cảm, thu hút lẫn nhau.", advice: "Mở lòng chân thành và vô tư, thuận lợi cho nhân duyên và hợp tác." },
  { kingWen: 32, name: "Lôi Phong Hằng", hanViet: "Hằng", upper: 4, lower: 5, summary: "Bền bỉ, lâu dài, kiên định với mục tiêu.", advice: "Duy trì nhịp độ ổn định và nguyên tắc đúng đắn sẽ đạt thành quả." },
  { kingWen: 33, name: "Thiên Sơn Độn", hanViet: "Độn", upper: 1, lower: 7, summary: "Rút lui chiến lược khi thời thế bất lợi.", advice: "Biết dừng đúng lúc là trí tuệ, tránh đối đầu vô ích." },
  { kingWen: 34, name: "Lôi Thiên Đại Tráng", hanViet: "Đại Tráng", upper: 4, lower: 1, summary: "Khí thế hùng mạnh, sức bật dồi dào.", advice: "Dùng sức mạnh đúng lễ nghĩa, tránh nóng vội húc đầu vào tường." },
  { kingWen: 35, name: "Hỏa Địa Tấn", hanViet: "Tấn", upper: 3, lower: 8, summary: "Mặt trời mọc trên đất, thăng tiến rõ rệt, được trọng dụng.", advice: "Mạnh dạn tiến bước, thể hiện năng lực minh bạch sẽ gặt hái thành công." },
  { kingWen: 36, name: "Địa Hỏa Minh Di", hanViet: "Minh Di", upper: 8, lower: 3, summary: "Ánh sáng bị che khuất, thời buổi khó khăn nhạy cảm.", advice: "Ẩn giấu tài năng, giữ trí sáng bên trong, thận trọng lời nói hành động." },
  { kingWen: 37, name: "Phong Hỏa Gia Nhân", hanViet: "Gia Nhân", upper: 5, lower: 3, summary: "Gia đạo, nội bộ, trật tự và sự ấm áp bên trong.", advice: "Chăm lo củng cố hậu phương và nội bộ trước khi tính chuyện bên ngoài." },
  { kingWen: 38, name: "Hỏa Trạch Khuê", hanViet: "Khuê", upper: 3, lower: 2, summary: "Bất đồng quan điểm, trái ngược hướng đi.", advice: "Tìm điểm chung trong việc nhỏ, tránh ép buộc đồng nhất trong việc lớn." },
  { kingWen: 39, name: "Thủy Sơn Kiển", hanViet: "Kiển", upper: 6, lower: 7, summary: "Trở ngại phía trước, đi lại khó khăn.", advice: "Dừng lại tự xét, tìm quý nhân hướng dẫn, tránh cố tiến khi chưa thông." },
  { kingWen: 40, name: "Lôi Thủy Giải", hanViet: "Giải", upper: 4, lower: 6, summary: "Giải tỏa bế tắc, mưa tan mây tạnh, nhẹ nhõm.", advice: "Hành động nhanh gọn để dứt điểm tồn đọng, sau đó giữ sự ổn định." },
  { kingWen: 41, name: "Sơn Trạch Tổn", hanViet: "Tổn", upper: 7, lower: 2, summary: "Giảm bớt phần thừa, hy sinh ngắn hạn để lợi dài hạn.", advice: "Tiết chế ham muốn, tập trung vào cốt lõi và giữ lòng thành." },
  { kingWen: 42, name: "Phong Lôi Ích", hanViet: "Ích", upper: 5, lower: 4, summary: "Tăng ích, thuận lợi, được trợ lực mạnh mẽ.", advice: "Nắm bắt thời cơ làm việc lớn, chia sẻ lợi ích để nhân rộng thành công." },
  { kingWen: 43, name: "Trạch Thiên Quải", hanViet: "Quải", upper: 2, lower: 1, summary: "Quyết đoán, loại bỏ dứt khoát yếu tố xấu.", advice: "Công khai minh bạch, dứt khoát nhưng vẫn mềm dẻo để tránh phản tác dụng." },
  { kingWen: 44, name: "Thiên Phong Cấu", hanViet: "Cấu", upper: 1, lower: 5, summary: "Gặp gỡ bất ngờ, cơ hội xen lẫn cám dỗ.", advice: "Tỉnh táo đánh giá đối tượng, đề phòng yếu tố nhỏ gây biến lớn." },
  { kingWen: 45, name: "Trạch Địa Tụy", hanViet: "Tụy", upper: 2, lower: 8, summary: "Hội tụ nhân tài, nguồn lực và tinh thần đoàn kết.", advice: "Tập hợp lực lượng, chuẩn bị sẵn phương án phòng ngừa rủi ro bất ngờ." },
  { kingWen: 46, name: "Địa Phong Thăng", hanViet: "Thăng", upper: 8, lower: 5, summary: "Vươn lên từng bước vững chắc như cây mọc từ đất.", advice: "Kiên trì tích lũy, gặp quý nhân nâng đỡ, tiến dần sẽ thành công lớn." },
  { kingWen: 47, name: "Trạch Thủy Khốn", hanViet: "Khốn", upper: 2, lower: 6, summary: "Khốn đốn, cạn kiệt nguồn lực, bị thử thách nặng.", advice: "Giữ vững chí khí, nói ít làm chắc, kiên nhẫn sẽ vượt qua nghịch cảnh." },
  { kingWen: 48, name: "Thủy Phong Tỉnh", hanViet: "Tỉnh", upper: 6, lower: 5, summary: "Giếng nước nuôi dưỡng bền lâu, giá trị cốt lõi không đổi.", advice: "Chú trọng chiều sâu chuyên môn, hoàn thiện khâu cuối để đạt trọn vẹn." },
  { kingWen: 49, name: "Trạch Hỏa Cách", hanViet: "Cách", upper: 2, lower: 3, summary: "Cải cách, đổi mới căn bản khi cái cũ đã hết thời.", advice: "Chọn đúng thời điểm chín muồi, thay đổi rõ ràng và tạo được lòng tin." },
  { kingWen: 50, name: "Hỏa Phong Đỉnh", hanViet: "Đỉnh", upper: 3, lower: 5, summary: "Ổn định vững vàng, tôi luyện giá trị mới, trọng trách lớn.", advice: "Tôn trọng hiền tài, làm việc chuẩn mực sẽ đạt danh vọng và bền vững." },
  { kingWen: 51, name: "Thuần Chấn", hanViet: "Chấn Vi Lôi", upper: 4, lower: 4, summary: "Chấn động bất ngờ, thức tỉnh và tạo bước ngoặt.", advice: "Giữ bình tĩnh trước biến cố, tự kiểm điểm để biến nguy thành cơ." },
  { kingWen: 52, name: "Thuần Cấn", hanViet: "Cấn Vi Sơn", upper: 7, lower: 7, summary: "Dừng lại đúng lúc, tĩnh tại, giữ ranh giới vững chắc.", advice: "Tĩnh tâm quan sát, không vội hành động khi thời cơ chưa đến." },
  { kingWen: 53, name: "Phong Sơn Tiệm", hanViet: "Tiệm", upper: 5, lower: 7, summary: "Tiến triển tuần tự, chậm rãi nhưng chắc chắn.", advice: "Đi đúng quy trình từng bước, không đốt cháy giai đoạn sẽ bền lâu." },
  { kingWen: 54, name: "Lôi Trạch Quy Muội", hanViet: "Quy Muội", upper: 4, lower: 2, summary: "Vị thế phụ thuộc, cảm xúc lấn át lý trí.", advice: "Thận trọng trong cam kết mới, giữ chừng mực và nhìn xa hậu quả." },
  { kingWen: 55, name: "Lôi Hỏa Phong", hanViet: "Phong", upper: 4, lower: 3, summary: "Phong phú, đỉnh cao rực rỡ như mặt trời chính ngọ.", advice: "Tận dụng lúc thịnh để hành động ngay, tránh lo lắng thái quá nhưng phòng lúc xế." },
  { kingWen: 56, name: "Hỏa Sơn Lữ", hanViet: "Lữ", upper: 3, lower: 7, summary: "Đi xa, tạm trú, hoàn cảnh thiếu ổn định cố định.", advice: "Khiêm tốn, linh hoạt, giữ an toàn và giải quyết việc nhỏ gọn gàng." },
  { kingWen: 57, name: "Thuần Tốn", hanViet: "Tốn Vi Phong", upper: 5, lower: 5, summary: "Thấm sâu, mềm mỏng, thuyết phục bền bỉ như gió.", advice: "Kiên trì định hướng rõ ràng, dùng sự khéo léo để hóa giải trở ngại." },
  { kingWen: 58, name: "Thuần Đoài", hanViet: "Đoài Vi Trạch", upper: 2, lower: 2, summary: "Hòa vui, giao tiếp cởi mở, mang lại niềm vui chung.", advice: "Giữ lời nói chân thành, tránh vui chơi sa đà hoặc khẩu thiệt." },
  { kingWen: 59, name: "Phong Thủy Hoán", hanViet: "Hoán", upper: 5, lower: 6, summary: "Tan rã băng giá, hóa giải bế tắc hoặc phân tán.", advice: "Đoàn kết bằng mục tiêu cao đẹp, buông bỏ cố chấp để mở lối mới." },
  { kingWen: 60, name: "Thủy Trạch Tiết", hanViet: "Tiết", upper: 6, lower: 2, summary: "Tiết chế, kỷ luật, đặt giới hạn hợp lý.", advice: "Sống và làm việc có chừng mực, tránh cực đoan quá khắc nghiệt." },
  { kingWen: 61, name: "Phong Trạch Trung Phu", hanViet: "Trung Phu", upper: 5, lower: 2, summary: "Thành tín sâu sắc từ nội tâm, cảm hóa được mọi người.", advice: "Lấy chữ tín làm gốc, giữ lòng trong sáng sẽ vượt qua mọi hiểm trở." },
  { kingWen: 62, name: "Lôi Sơn Tiểu Quá", hanViet: "Tiểu Quá", upper: 4, lower: 7, summary: "Vượt mức nhỏ, thích hợp việc nhỏ hơn việc lớn.", advice: "Khiêm tốn, thận trọng từng chi tiết, nên hạ thấp mục tiêu thay vì mạo hiểm." },
  { kingWen: 63, name: "Thủy Hỏa Ký Tế", hanViet: "Ký Tế", upper: 6, lower: 3, summary: "Việc đã thành, mọi thứ vào khuôn khổ hoàn chỉnh.", advice: "Đừng chủ quan khi đã thành công, cần phòng ngừa mầm mống suy thoái." },
  { kingWen: 64, name: "Hỏa Thủy Vị Tế", hanViet: "Vị Tế", upper: 3, lower: 6, summary: "Chưa hoàn tất, sắp sang giai đoạn mới đầy tiềm năng.", advice: "Kiên nhẫn rà soát kỹ bước cuối, thận trọng sẽ sớm đi đến đích." },
];

export function findHexagramByTrigrams(
  upper: TrigramNumber,
  lower: TrigramNumber
): IChingHexagram {
  const found = ICHING_HEXAGRAMS.find(
    (h) => h.upper === upper && h.lower === lower
  );
  if (!found) {
    return ICHING_HEXAGRAMS[0];
  }
  return found;
}

export function linesToTrigramNumber(
  lines: [boolean, boolean, boolean]
): TrigramNumber {
  const match = TRIGRAM_LIST.find(
    (t) =>
      t.lines[0] === lines[0] &&
      t.lines[1] === lines[1] &&
      t.lines[2] === lines[2]
  );
  return match ? match.number : 1;
}
