"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui/primitives";
import { LAC_VIET_TRIGRAM_TABLE_ORDER } from "@/data/lac-viet-trigrams";

const CLASSIC_DIRECTION_BY_NAME: Record<string, string> = {
  Càn: "Tây Bắc",
  Khôn: "Tây Nam",
  Chấn: "Chính Đông",
  Tốn: "Đông Nam",
  Khảm: "Chính Bắc",
  Ly: "Chính Nam",
  Cấn: "Đông Bắc",
  Đoài: "Chính Tây",
};

export function TrigramOmenDictionary() {
  const [query, setQuery] = useState<string>("");
  const q = query.trim().toLowerCase();

  const items = useMemo(() => {
    if (!q) return LAC_VIET_TRIGRAM_TABLE_ORDER;
    return LAC_VIET_TRIGRAM_TABLE_ORDER.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.nature.toLowerCase().includes(q) ||
        t.people.toLowerCase().includes(q) ||
        t.objects.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q) ||
        t.animals.toLowerCase().includes(q) ||
        t.color.toLowerCase().includes(q) ||
        t.keywords.some((kw) => kw.toLowerCase().includes(q))
    );
  }, [q]);

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tra nhanh tượng ngoại ứng (VD: cha, xe, mưa, đỏ, chó, giấy tờ, tây nam...)"
          className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {items.map((t) => {
          const classicDir = CLASSIC_DIRECTION_BY_NAME[t.name] ?? t.direction;
          const dirSwapped = classicDir !== t.direction;

          return (
            <Card key={t.name}>
              <CardContent className="space-y-2.5 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl text-primary">{t.symbol}</span>
                    <h3 className="font-serif text-base font-bold text-foreground">
                      {t.name} ({t.nature})
                    </h3>
                  </div>
                  <Badge>{t.napQuaiLabel}</Badge>
                </div>

                <div className="flex flex-wrap gap-1.5 text-[11px] text-muted-foreground">
                  <span>
                    Số Tiên Thiên: <strong>{t.number}</strong> · Việt Dịch:{" "}
                    <strong>{t.vietDichOrder}</strong>
                  </span>
                  <span>·</span>
                  <span>
                    Hướng Lạc Việt: <strong>{t.direction}</strong>
                    {dirSwapped && ` (Văn Vương: ${classicDir})`}
                  </span>
                </div>

                <div className="space-y-1 leading-relaxed text-muted-foreground">
                  <p>
                    <strong className="text-foreground">Đức tính:</strong>{" "}
                    {t.virtue}
                  </p>
                  <p>
                    <strong className="text-foreground">Người:</strong>{" "}
                    {t.people}
                  </p>
                  <p>
                    <strong className="text-foreground">Sự vật:</strong>{" "}
                    {t.objects}
                  </p>
                  <p>
                    <strong className="text-foreground">Cơ thể · Động vật:</strong>{" "}
                    {t.body} · {t.animals}
                  </p>
                  <p>
                    <strong className="text-foreground">Màu sắc:</strong>{" "}
                    {t.color}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
