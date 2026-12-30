"use client";

import { useMemo, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { BatCucStarName } from "@/types/number-divination";

interface BatCucDetailEntry {
  star: BatCucStarName;
  group: "Cát Tinh" | "Hung Tinh";
  isAuspicious: boolean;
  element: string;
  levels: [string, string, string, string];
  personality: string;
  wealthCareer: string;
  loveHealth: string;
  comboTip: string;
}

const BAT_CUC_DICTIONARY: readonly BatCucDetailEntry[] = [
  {
    star: "Thiên Y",
    group: "Cát Tinh",
    isAuspicious: true,
    element: "Thổ",
    levels: ["13 · 31", "68 · 86", "49 · 94", "27 · 72"],
    personality: "Thông minh, thiện lương, bao dung, dễ tin người và có trực giác tốt.",
    wealthCareer: "Chủ về chính tài vượng, tiền bạc hanh thông, dễ được khách hàng/đối tác tin tưởng và có thành quả tài chính rõ rệt.",
    loveHealth: "Tình cảm chân thành, dễ gặp nhân duyên tốt; lưu ý huyết áp và tuần hoàn máu nếu quá nhiều Thiên Y liên tiếp.",
    comboTip: "Đi sau Sinh Khí (vd: 14–13, 67–68) tạo thế Quý nhân dẫn tài; đi sau Tuyệt Mệnh giúp hóa giải hao tài.",
  },
  {
    star: "Sinh Khí",
    group: "Cát Tinh",
    isAuspicious: true,
    element: "Mộc",
    levels: ["14 · 41", "67 · 76", "39 · 93", "28 · 82"],
    personality: "Lạc quan, cởi mở, giao tiếp khéo, tinh thần tích cực và luôn nhìn thấy cơ hội.",
    wealthCareer: "Quý nhân phù trợ mạnh, mở rộng mạng lưới quan hệ, thuận lợi cho kinh doanh, dịch vụ và đối ngoại.",
    loveHealth: "Gia đạo vui vẻ, tâm lý thoải mái; lưu ý hệ tiêu hóa/dạ dày nếu làm việc thất thường.",
    comboTip: "Tổ hợp đẹp nhất: Sinh Khí + Thiên Y + Diên Niên (quý nhân → sinh tài → giữ tài bền vững).",
  },
  {
    star: "Diên Niên",
    group: "Cát Tinh",
    isAuspicious: true,
    element: "Kim",
    levels: ["19 · 91", "78 · 87", "34 · 43", "26 · 62"],
    personality: "Chính trực, có trách nhiệm, năng lực chuyên môn và khả năng quản lý cao.",
    wealthCareer: "Sự nghiệp vững vàng, giữ tiền giỏi, hợp vị trí lãnh đạo, điều hành và xây dựng uy tín lâu dài.",
    loveHealth: "Chung thủy nhưng đôi khi hơi nguyên tắc; dễ căng thẳng vai gáy, cột sống, mất ngủ do ôm đồm việc.",
    comboTip: "Cấp 1 (19/91) rất mạnh cho người làm quản lý; phụ nữ không nên dùng quá nhiều 19/91 vì dễ vất vả gánh vác.",
  },
  {
    star: "Phục Vị",
    group: "Cát Tinh",
    isAuspicious: true,
    element: "Mộc",
    levels: ["11 · 22", "88 · 99", "66 · 77", "33 · 44"],
    personality: "Điềm tĩnh, kiên trì, cẩn trọng, thích sự an toàn và suy xét kỹ trước khi làm.",
    wealthCareer: "Thu nhập ổn định, tích lũy chậm mà chắc; hợp công việc nghiên cứu, chuyên môn sâu, hành chính.",
    loveHealth: "Bền bỉ nhưng hơi thụ động trong giao tiếp; lưu ý suy nghĩ nhiều gây mệt mỏi tinh thần.",
    comboTip: "Phục Vị kéo dài năng lượng của sao đứng ngay trước nó: đứng sau Cát tinh thì kéo dài may mắn, đứng sau Hung tinh lại kéo dài áp lực.",
  },
  {
    star: "Tuyệt Mệnh",
    group: "Hung Tinh",
    isAuspicious: false,
    element: "Kim",
    levels: ["12 · 21", "69 · 96", "48 · 84", "37 · 73"],
    personality: "Quyết đoán, dám nghĩ dám làm, phản ứng nhanh nhưng dễ cực đoan, cố chấp.",
    wealthCareer: "Kiếm tiền nhanh theo sóng/đầu tư mạo hiểm nhưng rất khó giữ tiền, dễ hao tài lớn nếu đứng ở cặp đuôi.",
    loveHealth: "Tình cảm dễ nóng nảy, thiếu kiên nhẫn; chú ý gan, thận và tai nạn bất ngờ khi đi lại.",
    comboTip: "Cần có Thiên Y (vd: 21–13, 69–68) đi ngay phía sau để chuyển sức bật mạo hiểm thành tài lộc bền vững.",
  },
  {
    star: "Ngũ Quỷ",
    group: "Hung Tinh",
    isAuspicious: false,
    element: "Hỏa",
    levels: ["18 · 81", "79 · 97", "36 · 63", "24 · 42"],
    personality: "Thông minh sắc sảo, nhiều ý tưởng đột phá, thích sự mới mẻ nhưng hay thay đổi.",
    wealthCareer: "Hợp ngành sáng tạo, công nghệ, thương mại xuyên đêm; nhưng tiền bạc hay biến động bất ngờ, dễ gặp trục trặc đột xuất.",
    loveHealth: "Tình cảm dễ bất an, nghi ngờ; lưu ý tim mạch, huyết áp và giấc ngủ thất thường.",
    comboTip: "Dùng Sinh Khí + Thiên Y hoặc Diên Niên đi sau để định hướng ý tưởng thành kết quả thực tế.",
  },
  {
    star: "Lục Sát",
    group: "Hung Tinh",
    isAuspicious: false,
    element: "Thủy",
    levels: ["16 · 61", "47 · 74", "38 · 83", "29 · 92"],
    personality: "Nhạy cảm, tinh tế, có gu thẩm mỹ và sức hút giao tiếp, nhưng tâm trạng dễ dao động.",
    wealthCareer: "Thuận cho ngành làm đẹp, dịch vụ, nghệ thuật, chăm sóc khách hàng; dễ vướng chuyện rắc rối nhân sự hoặc khách hàng khó tính.",
    loveHealth: "Đào hoa nhưng dễ gặp mối quan hệ phức tạp, do dự; chú ý da liễu, hệ tiêu hóa và cảm xúc lo âu.",
    comboTip: "Kết hợp Diên Niên phía sau để tăng bản lĩnh lý trí và kiểm soát cảm xúc.",
  },
  {
    star: "Họa Hại",
    group: "Hung Tinh",
    isAuspicious: false,
    element: "Thổ",
    levels: ["17 · 71", "89 · 98", "46 · 64", "23 · 32"],
    personality: "Hoạt ngôn, thẳng thắn, giỏi thuyết trình/bán hàng nhưng dễ vạ miệng hoặc cố giữ sĩ diện.",
    wealthCareer: "Kiếm tiền bằng lời nói (tư vấn, giảng dạy, kinh doanh); nhưng dễ gặp khẩu thiệt, tranh cãi hoặc tiểu nhân.",
    loveHealth: "Hay tranh luận vặt trong gia đình; chú ý hô hấp, họng, miệng và sức đề kháng.",
    comboTip: "Kết hợp Sinh Khí + Diên Niên phía sau để biến khả năng ăn nói thành uy tín và quý nhân.",
  },
];

export function BatCucDictionary() {
  const [query, setQuery] = useState<string>("");
  const [filter, setFilter] = useState<"all" | "good" | "bad">("all");

  const q = query.trim().toLowerCase();
  const items = useMemo(() => {
    return BAT_CUC_DICTIONARY.filter((item) => {
      if (filter === "good" && !item.isAuspicious) return false;
      if (filter === "bad" && item.isAuspicious) return false;
      if (!q) return true;
      return (
        item.star.toLowerCase().includes(q) ||
        item.levels.some((lv) => lv.includes(q)) ||
        item.wealthCareer.toLowerCase().includes(q) ||
        item.personality.toLowerCase().includes(q)
      );
    });
  }, [filter, q]);

  return (
    <div className="space-y-5">
      {/* Nguyên lý cốt lõi */}
      <Card className="border-primary/20 bg-primary/[0.03]">
        <CardContent className="space-y-2 p-4 text-xs leading-relaxed text-foreground">
          <div className="flex items-center gap-1.5 font-semibold text-primary">
            <Sparkles className="h-4 w-4" />
            Nguyên Lý Tra Cứu Bát Cực Linh Số (Du Niên 8 Sao)
          </div>
          <p className="text-muted-foreground">
            Tách dãy số (SIM, tài khoản ngân hàng, biển số xe) thành từng{" "}
            <strong className="text-foreground">cặp 2 chữ số liền kề</strong> để
            tra 4 Cát tinh và 4 Hung tinh. Trong đó:{" "}
            <strong className="text-foreground">Số 0</strong> mang tính{" "}
            <em>ẩn khí / giảm lực</em> (cặp kẹp số 0 như <code>103</code> bị ẩn
            bớt lực Thiên Y), <strong className="text-foreground">Số 5</strong>{" "}
            là <em>cầu nối / khuếch đại</em> (như <code>153</code> nối mạnh sang
            Thiên Y), và{" "}
            <strong className="text-foreground">cặp số cuối dãy (đuôi số)</strong>{" "}
            quyết định hậu vận kết cục.
          </p>
        </CardContent>
      </Card>

      {/* Tìm kiếm & Lọc */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tra nhanh cặp số hoặc tên sao (VD: 68, 19, 21, Thiên Y...)"
            className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="inline-flex rounded-lg border border-border bg-muted p-0.5 text-xs">
          {(
            [
              { id: "all", label: "Tất cả (8 sao)" },
              { id: "good", label: "4 Cát tinh" },
              { id: "bad", label: "4 Hung tinh" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setFilter(opt.id)}
              className={cn(
                "rounded-md px-3 py-1.5 font-medium transition-colors cursor-pointer",
                filter === opt.id
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Danh sách 8 sao */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((item) => (
          <Card
            key={item.star}
            className={cn(
              item.isAuspicious
                ? "border-emerald-200/80"
                : "border-rose-200/80"
            )}
          >
            <CardContent className="space-y-3 p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-base font-bold text-foreground">
                    {item.star}
                  </h3>
                  <Badge
                    className={cn(
                      "text-[11px]",
                      item.isAuspicious
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-rose-300 bg-rose-50 text-rose-800"
                    )}
                  >
                    {item.group} · Hành {item.element}
                  </Badge>
                </div>
              </div>

              {/* 4 cấp cặp số */}
              <div className="grid grid-cols-4 gap-1.5">
                {item.levels.map((pairStr, idx) => (
                  <div
                    key={pairStr}
                    className={cn(
                      "rounded-lg border px-2 py-1.5 text-center",
                      item.isAuspicious
                        ? "border-emerald-200 bg-emerald-50/50"
                        : "border-rose-200 bg-rose-50/50"
                    )}
                  >
                    <div className="text-[10px] text-muted-foreground">
                      Cấp {idx + 1}
                    </div>
                    <div className="font-mono text-xs font-bold text-foreground">
                      {pairStr}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 leading-relaxed text-muted-foreground">
                <p>
                  <strong className="text-foreground">Tính cách:</strong>{" "}
                  {item.personality}
                </p>
                <p>
                  <strong className="text-foreground">Tài lộc &amp; Sự nghiệp:</strong>{" "}
                  {item.wealthCareer}
                </p>
                <p>
                  <strong className="text-foreground">Tình cảm &amp; Sức khỏe:</strong>{" "}
                  {item.loveHealth}
                </p>
                <p className="rounded-lg border border-border bg-muted/30 p-2 text-foreground">
                  <strong className="text-primary">Phối hợp / Hóa giải:</strong>{" "}
                  {item.comboTip}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
