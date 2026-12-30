"use client";

import { useState } from "react";
import { Badge, Card, CardContent } from "@/components/ui/primitives";
import { ZODIAC_SIGNS } from "@/data/astrology-data";
import { NUMEROLOGY_MEANINGS } from "@/data/numerology-data";
import { cn } from "@/lib/utils";
import type { CoreNumber } from "@/types/western";

const CORE_NUMBERS: readonly CoreNumber[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33,
];

export function WesternDictionary() {
  const [sub, setSub] = useState<"numerology" | "zodiac">("numerology");

  return (
    <div className="space-y-5">
      <div className="inline-flex rounded-lg border border-border bg-muted p-0.5 text-xs">
        <button
          type="button"
          onClick={() => setSub("numerology")}
          className={cn(
            "rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer",
            sub === "numerology"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          12 Con Số Thần Số Học (1–9 · 11/22/33)
        </button>
        <button
          type="button"
          onClick={() => setSub("zodiac")}
          className={cn(
            "rounded-md px-3.5 py-1.5 font-medium transition-colors cursor-pointer",
            sub === "zodiac"
              ? "bg-card text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          12 Cung Hoàng Đạo Phương Tây
        </button>
      </div>

      {sub === "numerology" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CORE_NUMBERS.map((num) => {
            const item = NUMEROLOGY_MEANINGS[num];
            const isMaster = num >= 11;
            return (
              <Card
                key={num}
                className={cn(isMaster && "border-primary/35 bg-primary/[0.02]")}
              >
                <CardContent className="space-y-2 p-4 text-xs leading-relaxed">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-serif text-base font-bold text-primary">
                      Số {item.number} · {item.title}
                    </h3>
                    {isMaster && <Badge className="text-[10px]">Master</Badge>}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {item.keywords.map((kw) => (
                      <Badge key={kw} variant="outline" className="text-[10px]">
                        {kw}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Thế mạnh:</strong>{" "}
                    {item.strengths}
                  </p>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Thử thách:</strong>{" "}
                    {item.challenges}
                  </p>
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">Nghề hợp:</strong>{" "}
                    {item.career}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {sub === "zodiac" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ZODIAC_SIGNS.map((z) => (
            <Card key={z.id}>
              <CardContent className="space-y-2 p-4 text-xs leading-relaxed">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl text-primary">{z.symbol}</span>
                    <div>
                      <h3 className="font-serif text-base font-bold text-foreground">
                        {z.nameVi} ({z.nameEn})
                      </h3>
                      <div className="text-[11px] text-muted-foreground">
                        {z.dateRange} · {z.ruler}
                      </div>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px]">
                    {z.element} · {z.modality}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{z.sunSummary}</p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Mặt Trăng:</strong>{" "}
                  {z.moonSummary}
                </p>
                <p className="text-muted-foreground">
                  <strong className="text-foreground">Cung Mọc:</strong>{" "}
                  {z.ascendantSummary}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
