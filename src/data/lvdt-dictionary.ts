import type { BatMonName, LucNhamName, LvdtHexagramEntry, PalaceMeta } from "@/types/divination";

export const BAT_MON_ORDER: readonly BatMonName[] = [
  "Sinh", "Thương", "Đỗ", "Cảnh", "Tử", "Kinh", "Khai", "Hưu",
];

export const LUC_NHAM_ORDER: readonly LucNhamName[] = [
  "Đại An", "Lưu Niên", "Tốc Hỷ", "Xích Khẩu", "Tiểu Cát", "Vô Vong",
];

export const BAT_MON_LIST: readonly PalaceMeta[] = [
  {
    "index": 1,
    "name": "Sinh",
    "element": "Mộc",
    "polarity": "Âm",
    "meaningPolarity": "Dương",
    "numbers": [
      8
    ],
    "direction": "Đông Bắc",
    "color": "Xanh lá mạ, xanh non",
    "description": "Sinh nghĩa là: Sống, là sự bắt đầu (cho một việc, một cái gì đó), là ý tưởng ban đầu, là mầm cây, là cỏ, là cây nhỏ, là loại cây mềm yếu (cây Liễu chẳng hạn), là mùa xuân, là sự hứa hẹn, là hy vọng… Cung Sinh là Âm Mộc (độ số Hà Đồ 8, phương vị Đông Bắc), nhưng nghĩa Sinh thuộc Dương Mộc. Về màu sắc là xanh lá mạ, xanh non."
  },
  {
    "index": 2,
    "name": "Thương",
    "element": "Mộc",
    "polarity": "Dương",
    "meaningPolarity": "Âm",
    "numbers": [
      3
    ],
    "direction": "Chính Đông",
    "color": "Xanh lá cây sậm",
    "description": "Thương nghĩa là: Buồn, là thuộc trạng thái tình cảm, là cây lớn, là sự phát triển sung mãn sắp chuyển sang giai đoạn suy vi. Cung Thương là Dương Mộc (độ số Hà Đồ 3, phương vị Chính Đông), nhưng nghĩa của Thương thuộc Âm Mộc. Về màu sắc là xanh lá cây sậm."
  },
  {
    "index": 3,
    "name": "Đỗ",
    "element": "Hỏa",
    "polarity": "Âm",
    "meaningPolarity": "Dương",
    "numbers": [
      2
    ],
    "direction": "Đông Nam",
    "color": "Đỏ",
    "description": "Đỗ nghĩa là: Đạt, là sự thành đạt, là kết quả tốt đẹp, là được việc, là quý nhân phù trợ. Cung Đỗ là Âm Hoả (độ số Hà Đồ 2, phương vị Đông Nam), nhưng nghĩa của Đỗ thuộc Dương Hoả. Về màu sắc là màu đỏ."
  },
  {
    "index": 4,
    "name": "Cảnh",
    "element": "Hỏa",
    "polarity": "Dương",
    "meaningPolarity": "Âm",
    "numbers": [
      7
    ],
    "direction": "Chính Nam",
    "color": "Đỏ nâu",
    "description": "Cảnh nghĩa là: Đi chơi ở trong sự nhàn hạ, phong lưu. Là từ xa tới, là du lịch, là đi xa, là vẻ đẹp, là nhà đẹp, cao rộng có vườn cây hoặc nội thất rực rỡ. Cung Cảnh thuộc Dương Hoả (độ số Hà Đồ 7, phương vị Chính Nam), nhưng nghĩa của Cảnh thuộc Âm Hoả. Về màu sắc là màu đỏ nâu. Cảnh vì mang nghĩa Âm Hỏa – chính vị Khôn Thổ (Theo Hậu thiên Lạc Việt) – nên còn có ý nghĩa là Âm Thổ: miếng đất đẹp."
  },
  {
    "index": 5,
    "name": "Tử",
    "element": "Kim",
    "polarity": "Âm",
    "meaningPolarity": "Dương",
    "numbers": [
      4
    ],
    "direction": "Tây Nam",
    "color": "Trắng",
    "description": "Tử nghĩa là: Chết, sự chấm dứt, kết thúc, là cắt đứt, là sát phạt, là tiền bạc tài sản lưu động, là người làm nghề cơ khí, kim khí, là võ nghiệp, nếu là bác sĩ thì liên quan đến mổ xẻ, là nghe… Cung Tử thuộc Âm Kim (độ số Hà Đồ 4, phương vị Tây Nam), nhưng nghĩa của Tử thuộc Dương Kim. Về màu sắc là màu trắng. Tử cũng còn có nghĩa là con cái."
  },
  {
    "index": 6,
    "name": "Kinh",
    "element": "Kim",
    "polarity": "Dương",
    "meaningPolarity": "Âm",
    "numbers": [
      9
    ],
    "direction": "Chính Tây",
    "color": "Trắng xám",
    "description": "Kinh nghĩa là: Kinh sợ, đột ngột, sự bất ngờ, là giật gân, là người làm việc táo bạo, mạo hiểm … Cung Kinh thuộc Dương Kim (độ số Hà Đồ 9, phương vị Chính Tây), nhưng nghĩa của Kinh thuộc Âm Kim. Về màu sắc là trắng xám."
  },
  {
    "index": 7,
    "name": "Khai",
    "element": "Thủy",
    "polarity": "Âm",
    "meaningPolarity": "Dương",
    "numbers": [
      6
    ],
    "direction": "Tây Bắc",
    "color": "Xanh dương, đen bóng",
    "description": "Khai nghĩa là dòng nước chảy, là sự khai thông, là trôi đi, là thoát khỏi sự bế tắc, là đi xa thuận lợi, … Cung Khai thuộc Âm Thuỷ (độ số Hà Đồ 6, phương vị Tây Bắc), nhưng nghĩa của Khai thuộc Dương Thuỷ. Về màu sắc là xanh dương, là đen bóng."
  },
  {
    "index": 8,
    "name": "Hưu",
    "element": "Thủy",
    "polarity": "Dương",
    "meaningPolarity": "Âm",
    "numbers": [
      1
    ],
    "direction": "Chính Bắc",
    "color": "Đen xỉn, xanh đen",
    "description": "Hưu nghĩa là: Nghỉ, sự ngưng trệ, sự nghỉ ngơi do bất lực, kiệt sức, là bế tắc. Cung Hưu thuộc Dương Thuỷ (độ số Hà Đồ 1, phương vị Chính Bắc), nhưng nghĩa của Hưu thuộc Âm Thuỷ. Về màu là màu đen xỉn, xanh đen."
  }
];

export const LUC_NHAM_LIST: readonly PalaceMeta[] = [
  {
    "index": 1,
    "name": "Đại An",
    "element": "Thổ",
    "polarity": "Dương",
    "numbers": [
      5
    ],
    "direction": "Trung tâm",
    "color": "Vàng thổ",
    "description": "Đại an thuộc Dương Thổ, nghĩa là bình yên lớn. Tính chất chậm chạp nhưng chắc chắn, thuộc về tài sản là nhà đất lớn, là miếng đất hoặc vùng đất lớn, là nguồn lợi ổn định, chắc chắn. Về người là bậc quân tử chín chắn, nữ hiền hậu tính cách điềm đạm, là người đầy đặn, béo tốt. Về công việc là sự ổn định, là người làm tại nơi trung tâm, có quyền chức địa vị. Về nơi làm việc là cơ quan hoặc bộ phận quan trọng. Về bệnh liên quan đến dạ dày hoặc tỳ.Về phương vị là nơi trung tâm. Về màu sắc là màu vàng thổ. Độ số là 5"
  },
  {
    "index": 2,
    "name": "Lưu Niên",
    "element": "Thủy",
    "polarity": "Âm",
    "numbers": [
      1,
      6
    ],
    "direction": "Bắc / Tây Bắc",
    "color": "Đen, xanh dương",
    "description": "Lưu niên thuộc Thuỷ, nghĩa là giữ lại thời gian. Có tính hiểm độc, lừa dối, âm mưu, là mưu toan, là sự do dự, lo lắng. Thuộc về tài sản là thất thoát, phá sản. Thuộc về sự việc là trì trệ. Là công việc không chính danh, có tính phiêu lưu mạo hiểm, là phi pháp, phi đạo đức. Là chết chóc tai nạn. Về bệnh thì liên quan đến máu huyết hoặc thận. Về phương vị là phương Bắc hoặc Tây Bắc. Về màu là màu đen hoặc xanh dương. Về độ số là 1 và 6."
  },
  {
    "index": 3,
    "name": "Tốc Hỷ",
    "element": "Hỏa",
    "polarity": "Dương",
    "numbers": [
      2,
      7
    ],
    "direction": "Nam / Đông Nam",
    "color": "Đỏ",
    "description": "Tốc hỷ thuộc Hoả, nghĩa là sự vui vẻ, may mắn, là nhanh chóng, là tốt đẹp sáng sủa. Về người là quí nhân hay giúp đỡ người khác, là người thông minh, tài cao học rộng. Về công việc là chính danh, về học vấn là sự thành đạt, có học vị cao, là những dịch vụ phục vụ cho vẻ đẹp, cho nhu cầu tinh thần. Về hiện tượng là thuộc về văn hóa, giáo dục. Là người mang những giá trị tinh thần cao quí. Về bệnh liên quan đến tim hoặc tinh thần. Về màu sắc là màu đỏ, về phương vị là hướng Nam hoặc Đông Nam. Về độ số là 2 và 7."
  },
  {
    "index": 4,
    "name": "Xích Khẩu",
    "element": "Kim",
    "polarity": "Âm",
    "numbers": [
      4,
      9
    ],
    "direction": "Tây / Tây Nam",
    "color": "Trắng, xám trắng",
    "description": "Xích khẩu thuộc Kim. Nghĩa là sự tranh luận, cãi nhau, tiếng ồn ào, tiếng động. Về sự việc là tranh chấp kiện tụng. Về nghề nghiệp là nghề liên quan đến kim khí, máy móc; liên quan đến miệng như: dạy học, luật sư, quảng cáo, thông tin… Về người là người hay nói, lý luận khúc chiết, là người thấp, đầy đặn, nhiều lý trí. Về bệnh tật là bệnh liên quan đến phổi, tai, xương cốt. Về hướng là hướng Tây hoặc Tây Nam. Về màu sắc là màu trắng hoặc xám trắng. Về độ số là 4 và 9."
  },
  {
    "index": 5,
    "name": "Tiểu Cát",
    "element": "Mộc",
    "polarity": "Dương",
    "numbers": [
      3,
      8
    ],
    "direction": "Đông / Đông Bắc",
    "color": "Xanh lá cây",
    "description": "Tiểu cát thuộc Mộc. Nghĩa là niềm vui nhỏ, là tin tức vui, là tình cảm, tình yêu, sự quí mến. Về sự vật là sách vở, là tri thức, học hành, là cây cối. Về người là người giàu tình cảm, là hôn nhân, tình duyên. Về nghề nghiệp là người buôn bán nhỏ, có tiểu lợi, là người làm ăn liên quan đến gỗ cây, sách vở, tri thức… Về hình thể là người yểu điệu, mình dây, duyên dáng; đàn ông cao gầy có tính hiền, ham học hỏi. Về bệnh liên quan đến gan.Về hướng là hướng Đông hoặc Đông Bắc. Về màu sắc là màu xanh lá cây. Về độ số là 3 và 8."
  },
  {
    "index": 6,
    "name": "Vô Vong",
    "element": "Thổ",
    "polarity": "Âm",
    "numbers": [
      10
    ],
    "direction": "Cạnh trung tâm, phía dưới",
    "color": "Vàng đất xỉn",
    "description": "Vô vong thuộc Âm Thổ. Nghĩa là không được việc gì, hoặc không sao cả; là đất bỏ hoang. Về người là người vô tích sự, thất nghiệp. Gặp hạn thì hoá giải. Về màu sắc là màu vàng đất xỉn. Về phương vị là ở cạnh nơi trung tâm, ở phía dưới, là nền nhà. Về độ số là 10."
  }
];

export const LVDT_HEXAGRAMS: readonly LvdtHexagramEntry[] = [
  {
    "name": "Đỗ Tiểu Cát",
    "batMon": "Đỗ",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Dương",
    "description": "Quẻ Đỗ Tiểu Cát: Tiểu Cát Mộc sinh Đỗ Hoả. Nội sinh ngoại. Việc thành đạt co cố gắng, Tiểu lợi."
  },
  {
    "name": "Đỗ Đại An",
    "batMon": "Đỗ",
    "lucNham": "Đại An",
    "yearPolarity": "Dương",
    "description": "Quẻ Đỗ Đại An: Đỗ Hoả sinh Đại An Thổ. Ngoại sinh nội. Thuận lợi, Tốt. Chủ về Công danh tài lợi."
  },
  {
    "name": "Đỗ Tốc Hỷ",
    "batMon": "Đỗ",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Dương",
    "description": "Quẻ Đỗ Tốc Hỷ: Đỗ Hoả ngang hoà Tốc Hỷ Hoả. Hoà hợp, đồng thuận. Mọi việc tốt đẹp. Chủ về công danh, tiếng tăm, tri tuệ.."
  },
  {
    "name": "Cảnh Xích Khẩu",
    "batMon": "Cảnh",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Dương",
    "description": "Quẻ Cảnh Xích Khẩu: Âm Hoả đới Thổ vừa khắc vừa sinh Xích Khẩu Kim."
  },
  {
    "name": "Cảnh Vô Vong",
    "batMon": "Cảnh",
    "lucNham": "Vô Vong",
    "yearPolarity": "Dương",
    "description": "Quẻ Cảnh Vô Vong: Âm Hoả đới Thổ sinh Vô Vong Thổ. Ngoại sinh nội. Điều kiện thuận lợi cho hoàn cảnh tự thân vốn không khả quan. Chủ quý nhân phù trợ."
  },
  {
    "name": "Cảnh Lưu Niên",
    "batMon": "Cảnh",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Dương",
    "description": "Quẻ Cảnh Lưu Niên: Âm Hoả đới Thổ xung khắc Lưu Niên Thuỷ. Hình thức bên ngoài tốt đẹp không thể hiện nội dung bên trong đang xấu."
  },
  {
    "name": "Tử Tốc Hỷ",
    "batMon": "Tử",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Dương",
    "description": "Quẻ Tử Tốc Hỷ: Tốc Hỷ Hoả khắc Tử Kim. Nội lục mạnh khắc chế được hoàn cảnh không thuận lợi. Chủ sự cố gắng vượt lên hoàn cảnh."
  },
  {
    "name": "Tử Tiểu Cát",
    "batMon": "Tử",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Dương",
    "description": "Quẻ Tử Tiểu Cát: Tử Kim khắc Tiểu Cát Mộc. Hoàn cảnh không thuận lợi. Thiệt hại nhỏ. Chủ tình cảm suy."
  },
  {
    "name": "Tử Đại An",
    "batMon": "Tử",
    "lucNham": "Đại An",
    "yearPolarity": "Dương",
    "description": "Quẻ Tử Đại An: Đại An Thổ sinh Tử Kim. Chủ sinh xuất bất lợi. Sự nghiệp hao tổn, nhưng không đáng kể."
  },
  {
    "name": "Kinh Lưu Niên",
    "batMon": "Kinh",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Dương",
    "description": "Quẻ Kinh Lưu Niên: Kinh Kim sinh Lưu Niên Thuỷ. Chủ bất ngờ suy bại lớn."
  },
  {
    "name": "Kinh Xích Khẩu",
    "batMon": "Kinh",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Dương",
    "description": "Quẻ Kinh Xích Khẩu: Hai hành Kim ngang hoà. Chủ bất ngờ gây tranh chấp lớn. Về số mệnh tuỳ câu hỏi chủ bất ngờ có tài lộc lớn nhưng không dễ dàng."
  },
  {
    "name": "Kinh Vô Vong",
    "batMon": "Kinh",
    "lucNham": "Vô Vong",
    "yearPolarity": "Dương",
    "description": "Quẻ Kinh Vô Vong: Vô Vong Âm Thổ sinh xuất Kinh Kim. Tượng vàng nổi trên mặt đất. Đem thân dâng hiến cho đời. Tuy có tiêng vang, nhưng việc không thành."
  },
  {
    "name": "Khai Đại An",
    "batMon": "Khai",
    "lucNham": "Đại An",
    "yearPolarity": "Dương",
    "description": "Quẻ Khai Đại An: Đại An Thổ khắc Khai Thuỷ. Tượng nước chảy thông trên mặt đất. Từ từ, thận trong việc thành. Quẻ Dịch tương ứng Thuỷ Địa Sư."
  },
  {
    "name": "Khai Tốc Hỷ",
    "batMon": "Khai",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Dương",
    "description": "Quẻ Khai Tốc Hỷ: Khai Thuỷ khắc Tốc Hỷ Hoả. Tượng dòng suối đẹp chảy ảo ạt. Mọi việc hanh thông vì tương ứng tính chất tốt của quẻ. Nhưng thành việc phải biết dừng."
  },
  {
    "name": "Khai Tiểu Cát",
    "batMon": "Khai",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Dương",
    "description": "Quẻ Khai Tiểu Cát: Khai Thuỷ sinh Tiểu Cát Mộc. Ngoịa sinh nội. Hoàn cảnh tốt cho bản thể. Phát chậm, nhưng chắc chắn."
  },
  {
    "name": "Hưu Lưu Niên",
    "batMon": "Hưu",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Dương",
    "description": "Quẻ Hưu Lưu Niên: Lưỡng Thuỷ thuỷ triệt. Quẻ xấu, lo buồn thế cuộc, thời vận."
  },
  {
    "name": "Hưu Xích Khẩu",
    "batMon": "Hưu",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Dương",
    "description": "Quẻ Hưu Xích Khẩu: Xích khẩu Kim sinh Hưu Thuỷ tù. Chủ sự lưỡng lự, tranh chấp nôpị bộ và không còn cơ hội."
  },
  {
    "name": "Hưu Vô Vong",
    "batMon": "Hưu",
    "lucNham": "Vô Vong",
    "yearPolarity": "Dương",
    "description": "Quẻ Hưu Vô Vong: Tượng nước chảy ngầm dưới đất. Không dùng được việc gì."
  },
  {
    "name": "Sinh Đại An",
    "batMon": "Sinh",
    "lucNham": "Đại An",
    "yearPolarity": "Dương",
    "description": "Quẻ Sinh Đại An: Sinh Mộc khắc Đại An Thổ. Tượng bãi cỏ xanh tốt rộng lớn. Quẻ tốt , chậm chắc chắn sẽ thảnh công. Khó khăn không đáng kể."
  },
  {
    "name": "Sinh Tốc Hỷ",
    "batMon": "Sinh",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Dương",
    "description": "Quẻ Sinh Tốc Hỷ: Sinh Mộc sinh Tốc Hỷ Hoả. Tượng cỏ khô đốt lửa. Điều kiện tuy thuận lợi nhưng klhông thoả mãn nhu cầu. Nôn nóng thất bại."
  },
  {
    "name": "Sinh Tiểu Cát",
    "batMon": "Sinh",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Dương",
    "description": "Quẻ Sinh Tiểu Cát: Lưỡng Mộc thành Lâm. Quẻ tốt.  Mọi việc tiệm tiến hanh thông, do tính của mộc phát chậm. Phải biết thuận thế phát triển."
  },
  {
    "name": "Thương Lưu Niên",
    "batMon": "Thương",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Dương",
    "description": "Quẻ Thương Lưu Niên: Lưu Niên Thuỷ sinh Thương Mộc. Hoàn cảnh buồn bã, khiến lo lắng không yên. Mưu sự cũng thất bại. Phải chờ đợi."
  },
  {
    "name": "Thương Xích Khẩu",
    "batMon": "Thương",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Dương",
    "description": "Quẻ Thương Xích Khẩu: Xích khẩu Kim khắc thương Mộc. Chủ tranh chấp tổn hại. Việc thành nhưng bất lợi về tình."
  },
  {
    "name": "Thương Vô Vong",
    "batMon": "Thương",
    "lucNham": "Vô Vong",
    "yearPolarity": "Dương",
    "description": "Quẻ Thương Vô Vong: Thương Mộc khắc Vô Vong Thổ. Tượng nhà tranh xiêu veo, sụp nát. Việc buồn không thành."
  },
  {
    "name": "Đỗ Lưu Niên",
    "batMon": "Đỗ",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Âm",
    "description": "Quẻ Đỗ Lưu Niên: Lưu Niên thuỷ khắc Đỗ Hoả. Nội khắc ngoại. Hình thức không phản ánh nội dung. Cẩn thận với hình thức bên ngoài của đối tượng."
  },
  {
    "name": "Đỗ Xích Khẩu",
    "batMon": "Đỗ",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Âm",
    "description": "Quẻ Đỗ Xích Khẩu: Ngoại khắc nội. Bề ngoài tuy nhiệt tình, nhưng bên trong còn phân vân chưa quyết. Cuối cùng sẽ đạt. Thích hợp với việc tiệc tùng, ăn nhâu, tranh luận, bàn cãi."
  },
  {
    "name": "Đỗ Vô Vong",
    "batMon": "Đỗ",
    "lucNham": "Vô Vong",
    "yearPolarity": "Âm",
    "description": "Quẻ Đỗ Vô Vong: Ngoại sinh nội. Một kẻ được nâng đỡ nhiệt tình,nhưng nội lực yếu. Cuối cùng không được việc."
  },
  {
    "name": "Cảnh Tiểu Cát",
    "batMon": "Cảnh",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Âm",
    "description": "Quẻ Cảnh Tiểu Cát: Nội sinh ngoại với ý nghĩa Cảnh Âm Hỏa, Nội khắc Ngoại với ý nghĩa Cảnh Âm Thổ Khôn chính vị. Nếu Hỏa Vượng thì nội sinh ngoại. Hỏa mộ thì nội khắc ngoại. Thích hợp với du lịch, đi chơi xa. Làm ăn xa Tiểu Lợi."
  },
  {
    "name": "Cảnh Đại An",
    "batMon": "Cảnh",
    "lucNham": "Đại An",
    "yearPolarity": "Âm",
    "description": "Quẻ Cảnh Đại An: Ngoại sinh nội. Công việc thuận lợi. Lợi kiến Đại Nhân. Sự thăng quan tiến chức, công việc thuận lợi. Diễn tiến chậm như chắc chắn."
  },
  {
    "name": "Cảnh Tốc Hỷ",
    "batMon": "Cảnh",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Âm",
    "description": "Quẻ Cảnh Tốc Hỷ: Nôi sinh Ngoại. Âm Dương tương hợp. Đi xa vui vẻ. Mọi chuyện tốt đẹp, bản thân có hao tổn, nhưng hại nhỏ, lợi lớn."
  },
  {
    "name": "Tử Lưu Niên",
    "batMon": "Tử",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Âm",
    "description": "Quẻ Tử Lưu Niên: Ngoại sinh nội. Kim Sinh Thủy. Hoàn cảnh bi đát, bế tắc dẫn đến bất lợi cho chủ thể. Chủ sự chết chóc, đau buồn. Thích hợp với những việc không chính danh. Nhưng hậu quả cũng rất xấu sau này. Thí dụ như đi buôn lậu. Gặp quẻ này sẽ thoát nạn tức thời. Nhưng cuối cùng sự việc cũng bị phanh phui. Hậu quả nặng nề. Quẻ nqaỳ khuyên người nên thận trọng, cân nhắc, suy nghĩ chín chắn trước khi quyết định công việc. Lợi cho sự im lặng, nghiên cứu, tư duy. Nhưng rất chậm."
  },
  {
    "name": "Tử Xích Khẩu",
    "batMon": "Tử",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Âm",
    "description": "Quẻ Tử Xích Khẩu: Nội ngoại ngang hòa. Quẻ Thuần kim. Hình tượng của sự kiện cáo, tranh chấp quyết liệt, chiến tranh tàn khốc. Hùn hạp làm ăn bất lợi, tiền bạc hao tán."
  },
  {
    "name": "Tử Vô Vong",
    "batMon": "Tử",
    "lucNham": "Vô Vong",
    "yearPolarity": "Âm",
    "description": "Quẻ Tử Vô Vong: Nội sinh ngoại. Hoàn cảnh bế tắc, không được việc. Bi đát , hao tổn. Nhưng cuối cùng vượt qua được."
  },
  {
    "name": "Kinh Tiểu Cát",
    "batMon": "Kinh",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Âm",
    "description": "Quẻ Kinh Tiểu Cát: Ngoại khắc nội. Dương Kim khắc Mộc. Khắc sát Dương Mộc, nhưng không khắc Âm Mộc. Chủ sự bất ngờ liên quan đến, học hành , thi cử, giấy tờ....Sẽ thất tình do sự kiện bất ngờ (Trường hợp tình duyên đang nồng thắm), nhưng có tình duyên bất ngờ, hoặc chuyển biến bất ngờ về tình cảm (Nếu đang bất lợi về tình duyên)."
  },
  {
    "name": "Kinh Đại An",
    "batMon": "Kinh",
    "lucNham": "Đại An",
    "yearPolarity": "Âm",
    "description": "Quẻ Kinh Đại An: Nội sinh ngoại. Chủ sự bất ngờ ở trong bề trên có lợi cho đương số (Chủ thể coi bói). Động đất lớn nhưng không gây tác hại. Về nhà cửa thì nguy nga tráng lệ."
  },
  {
    "name": "Kinh Tốc Hỷ",
    "batMon": "Kinh",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Âm",
    "description": "Quẻ Kinh Tốc Hỷ: Nội Khắc Ngoại. Chủ tin vui bất ngờ. Sự kiện bất ngờ. Nếu đang vui vẻ, gặp quẻ này thì niềm vui không hoàn hảo."
  },
  {
    "name": "Khai Lưu Niên",
    "batMon": "Khai",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Âm",
    "description": "Quẻ Khai Lưu Niên: Quẻ thuần thủy. Tương đương với quẻ thuần Khảm trong Kinh Dịch. Thành đạt nhờ tư duy sâu sắc. Cần thận trọng với chính mình. Vượng vào Xuân Thu."
  },
  {
    "name": "Khai Xích Khẩu",
    "batMon": "Khai",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Âm",
    "description": "Quẻ Khai Xích Khẩu: Nội sinh Ngoại. Chủ sự tranh luận thành công, danh tiếng. Thuận cho việc quảng cáo, du lịch, hội thảo, họp mặt; kinh doang du lịch lữ hành, nhà hàng. Hùn hạp thành công. Đầu tư lúc đầu hao tốn nhưng sau phát triển..."
  },
  {
    "name": "Khai Vô Vong",
    "batMon": "Khai",
    "lucNham": "Vô Vong",
    "yearPolarity": "Âm",
    "description": "Quẻ Khai Vô Vong: Nội khắc ngoại. Nhưng Âm Thổ không khắc Dương Thủy. Tượng nước chảy trên lòng sông. Việc hanh thông, nhưng chủ thể không lợi. Tượng của việc làm phúc, từ thiện, nên hậu vận tốt đẹp. Quẻ này tượng cho người quân tử \"Lo trước cái lo của thiên hạ. Vui sau cái vui của thiên hạ\". Kẻ tiểu nhân không dùng được."
  },
  {
    "name": "Hưu Tốc Hỷ",
    "batMon": "Hưu",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Âm",
    "description": "Quẻ Hưu Tốc Hỷ: Ngoại khắc nội. Nhưng Âm Thủy không khắc Dương Hỏa. Hình ảnh: Quân tử được thời (Hỏa Vượng), đem điều chính giáo hóa tiểu nhân. Thất thể (Hỏa suy) giữ mình ẩn dật. Lòng không thay đổi."
  },
  {
    "name": "Hưu Tiểu Cát",
    "batMon": "Hưu",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Âm",
    "description": "Quẻ Hưu Tiểu Cát: Ngoại sinh nội. Bế tắc nhất thời. sau tốt. Chủ sự kiên trì sẽ thành công."
  },
  {
    "name": "Hưu Đại An",
    "batMon": "Hưu",
    "lucNham": "Đại An",
    "yearPolarity": "Âm",
    "description": "Quẻ Hưu Đại An: Nội khắc ngoại. Điều kiện bất lợi. kiên trì sẽ thành công."
  },
  {
    "name": "Sinh Lưu Niên",
    "batMon": "Sinh",
    "lucNham": "Lưu Niên",
    "yearPolarity": "Âm",
    "description": "Quẻ Sinh Lưu Niên: Nội sinh ngoại. Hoàn cảnh thuận lợi. Nhưng trong lòng hồ nghi, không quyết đoán. Chuyện xấu mới đến. Cần suy ngẫm chín chắn."
  },
  {
    "name": "Sinh Xích Khẩu",
    "batMon": "Sinh",
    "lucNham": "Xích Khẩu",
    "yearPolarity": "Âm",
    "description": "Quẻ Sinh Xích Khẩu: Nội khắc ngoại. Việc quyết tâm thì sẽ thành, cần bàn bạc kỹ lưỡng. Lợi đến từ tiền bạc, quan hệ. Cẩn thận tranh chấp cữ cãi liên quan đến giấy tờ."
  },
  {
    "name": "Sinh Vô Vong",
    "batMon": "Sinh",
    "lucNham": "Vô Vong",
    "yearPolarity": "Âm",
    "description": "Quẻ Sinh Vô Vong: Ngoại khắc nội. Ngoại lực yếu không được việc, không khắc được. Hy vọng đến, nhưng việc không thành. Lợi cho việc Thổ mộc (Sửa chữa nhà cửa)."
  },
  {
    "name": "Thương Tốc Hỷ",
    "batMon": "Thương",
    "lucNham": "Tốc Hỷ",
    "yearPolarity": "Âm",
    "description": "Quẻ Thương Tốc Hỷ: Ngoại sinh nội. Hoàn cảnh tuy khó khăn, nhưng nhờ trí tuệ và sự trong sáng sẽ thành công. ứng xử vui vẻ. Giống như một người bị chủ nợ đến đòi, tiếp họ vui vẻ, cứ hoàn cảnh thực mà khất nợ, sẽ qua được."
  },
  {
    "name": "Thương Tiểu Cát",
    "batMon": "Thương",
    "lucNham": "Tiểu Cát",
    "yearPolarity": "Âm",
    "description": "Quẻ Thương Tiểu Cát: Nội ngoại ngang hòa. Vượng vào mùa Đông - Xuân. Hợp Hợi Mão Mùi, Thân Tý Thìn. Chuyện tình cảm buồn. Nhưng có hậu về sau. Sự việc thành nhưng chậm."
  },
  {
    "name": "Thương Đại An",
    "batMon": "Thương",
    "lucNham": "Đại An",
    "yearPolarity": "Âm",
    "description": "Quẻ Thương Đại An: Ngoại khắc nội. lợi việc Thổ Mộc (Xây dựng nhà cửa). Chuyện buồn, thương tổn. Nhưng quẻ nội mạnh sẽ qua."
  }
];

export const BAT_MON_MAP: Record<BatMonName, PalaceMeta> = Object.fromEntries(
  BAT_MON_LIST.map((item) => [item.name, item])
) as Record<BatMonName, PalaceMeta>;

export const LUC_NHAM_MAP: Record<LucNhamName, PalaceMeta> = Object.fromEntries(
  LUC_NHAM_LIST.map((item) => [item.name, item])
) as Record<LucNhamName, PalaceMeta>;

export const LVDT_HEXAGRAM_MAP: Record<string, LvdtHexagramEntry> = Object.fromEntries(
  LVDT_HEXAGRAMS.map((item) => [item.name, item])
);
