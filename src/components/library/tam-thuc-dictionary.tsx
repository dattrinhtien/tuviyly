"use client";

import { useState } from "react";
import { Badge, Card, CardContent } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

const NINE_STARS = [
  { name: "Thiên Bồng", palace: "Cung 1 · Khảm", tier: "Hung", desc: "Chủ mưu lược lớn, biến động mạnh, mạo hiểm; gặp cát môn thì thành đại sự." },
  { name: "Thiên Nhuế", palace: "Cung 2 · Khôn", tier: "Hung", desc: "Chủ bệnh tật, vấn đề tồn đọng, nhưng rất lợi cho cầu học, kết giao bằng hữu." },
  { name: "Thiên Xung", palace: "Cung 3 · Chấn", tier: "Cát", desc: "Nhanh nhẹn, quyết đoán, xung phong khởi sự, hợp mở đường và xuất hành." },
  { name: "Thiên Phụ", palace: "Cung 4 · Tốn", tier: "Cát", desc: "Văn xương, học vấn, giáo dục, quý nhân chỉ dẫn và kế hoạch tinh tế." },
  { name: "Thiên Cầm", palace: "Cung 5 · Trung", tier: "Cát", desc: "Trung chính, bao dung, làm mọi việc đều vững vàng, hóa hung thành cát." },
  { name: "Thiên Tâm", palace: "Cung 6 · Càn", tier: "Cát", desc: "Lãnh đạo, y dược chữa bệnh, quản trị, lập mưu chiến lược dài hạn." },
  { name: "Thiên Trụ", palace: "Cung 7 · Đoài", tier: "Hung", desc: "Kiên cố, tranh biện, phá cũ lập mới; lợi cho phòng thủ và sửa chữa." },
  { name: "Thiên Nhậm", palace: "Cung 8 · Cấn", tier: "Cát", desc: "Bền bỉ, nhân hậu, điền sản – nhà đất, từng bước tích lũy vững chắc." },
  { name: "Thiên Anh", palace: "Cung 9 · Ly", tier: "Bình", desc: "Danh tiếng, văn thư, sáng tạo rực rỡ nhưng dễ nóng vội." },
] as const;

const EIGHT_DEITIES_DESC = [
  { name: "Trực Phù", tier: "Cát", desc: "Đứng đầu Bát Thần — quý nhân lớn nhất, bách hung tiêu tán." },
  { name: "Đằng Xà", tier: "Hung", desc: "Biến hóa bất lường, lo âu, dễ gặp chuyện vòng vo hoặc hư ảo." },
  { name: "Thái Âm", tier: "Cát", desc: "Âm thầm nâng đỡ, mưu sự kín đáo, quý nhân nữ trợ giúp." },
  { name: "Lục Hợp", tier: "Cát", desc: "Hòa hợp, ký kết, hôn nhân, môi giới, hợp tác đôi bên cùng lợi." },
  { name: "Bạch Hổ", tier: "Hung", desc: "Cương mãnh, áp lực lớn, cần đề phòng va chạm hoặc sức khỏe." },
  { name: "Huyền Vũ", tier: "Hung", desc: "Mập mờ, thất thoát, cần kiểm tra kỹ giấy tờ và tránh cả tin." },
  { name: "Cửu Địa", tier: "Cát", desc: "Kiên định, phòng thủ, tích trữ, bất động sản, làm chậm mà chắc." },
  { name: "Cửu Thiên", tier: "Cát", desc: "Bay cao, mở rộng, xuất hành xa, truyền thông và đột phá mạnh." },
] as const;

const TWELVE_GENERALS_DESC = [
  { name: "Quý Nhân", tier: "Cát", desc: "Bậc tôn quý, cấp trên hỗ trợ, hóa giải khó khăn." },
  { name: "Đằng Xà", tier: "Hung", desc: "Kinh ngạc, bất an, giấc mơ hoặc chuyện kỳ lạ." },
  { name: "Chu Tước", tier: "Hung", desc: "Văn thư, tin tức, lời nói — dễ sinh tranh luận nếu gặp khắc." },
  { name: "Lục Hợp", tier: "Cát", desc: "Giao dịch, hợp tác, hôn nhân, thành công nhờ đồng đội." },
  { name: "Câu Trận", tier: "Hung", desc: "Trì trệ, vướng mắc thủ tục, tranh chấp đất đai/công việc." },
  { name: "Thanh Long", tier: "Cát", desc: "Tài lộc, hỷ sự, thăng tiến, cơ hội mới tốt đẹp." },
  { name: "Thiên Không", tier: "Hung", desc: "Hứa suông, thiếu thực chất, dễ hụt kỳ vọng." },
  { name: "Bạch Hổ", tier: "Hung", desc: "Gấp gáp, bệnh tật, va chạm — cần cẩn trọng hành động." },
  { name: "Thái Thường", tier: "Cát", desc: "Yến tiệc, lễ nghi, y phục, niềm vui gia đình." },
  { name: "Huyền Vũ", tier: "Hung", desc: "Ám muội, hao tài, đề phòng gian dối hoặc mất mát." },
  { name: "Thái Âm", tier: "Cát", desc: "Che chở kín đáo, mưu sự tế nhị, lợi cho việc ẩn." },
  { name: "Thiên Hậu", tier: "Cát", desc: "Ân huệ, phụ nữ quý nhân, bảo vệ gia đạo êm ấm." },
] as const;

export function TamThucDictionary() {
  const [sub, setSub] = useState<"kymon" | "lucnham">("kymon");

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-lg border border-border bg-muted p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setSub("kymon")}
          className={cn(
            "rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer",
            sub === "kymon"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Kỳ Môn · Cửu Tinh &amp; Bát Thần
        </button>
        <button
          type="button"
          onClick={() => setSub("lucnham")}
          className={cn(
            "rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer",
            sub === "lucnham"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          Đại Lục Nhâm · 12 Thiên Tướng
        </button>
      </div>

      {sub === "kymon" && (
        <div className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {NINE_STARS.map((s) => (
              <Card key={s.name}>
                <CardContent className="space-y-1.5 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm font-bold text-primary">
                      {s.name}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {s.palace} · {s.tier}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{s.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {EIGHT_DEITIES_DESC.map((d) => (
              <Card key={d.name}>
                <CardContent className="space-y-1 p-3.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-foreground">{d.name}</span>
                    <Badge
                      className={cn(
                        "text-[10px]",
                        d.tier === "Cát"
                          ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                          : "border-rose-300 bg-rose-50 text-rose-800"
                      )}
                    >
                      {d.tier}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{d.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {sub === "lucnham" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TWELVE_GENERALS_DESC.map((g, idx) => (
            <Card key={g.name}>
              <CardContent className="space-y-1 p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-sm font-bold text-foreground">
                    {idx + 1}. {g.name}
                  </span>
                  <Badge
                    className={cn(
                      "text-[10px]",
                      g.tier === "Cát"
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-rose-300 bg-rose-50 text-rose-800"
                    )}
                  >
                    {g.tier}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{g.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
