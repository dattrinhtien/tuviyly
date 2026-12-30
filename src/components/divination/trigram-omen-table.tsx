"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { LAC_VIET_TRIGRAM_TABLE_ORDER } from "@/data/lac-viet-trigrams";
import { cn } from "@/lib/utils";
import type { OmenMatch, TrigramNumber } from "@/types/iching";

interface TrigramOmenTableProps {
  externalOmen: string;
  omenMatches: OmenMatch[];
  presentTrigrams: TrigramNumber[];
}

export function TrigramOmenTable({
  externalOmen,
  omenMatches,
  presentTrigrams,
}: TrigramOmenTableProps) {
  const [open, setOpen] = useState<boolean>(false);
  const matchedSet = new Set(omenMatches.map((m) => m.trigramNumber));

  return (
    <div className="space-y-3">
      {externalOmen.trim() && (
        <div className="rounded-xl border border-primary/25 bg-primary/5 p-3.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Đối chiếu Ngoại ứng: “{externalOmen.trim()}”
          </div>
          {omenMatches.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {omenMatches.map((m) => (
                <div
                  key={m.trigramNumber}
                  className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-[11px]"
                >
                  <span className="font-semibold text-foreground">
                    {m.symbol} {m.trigramName}
                  </span>{" "}
                  <span className="text-muted-foreground">
                    (khớp: {m.matchedKeywords.join(", ")})
                  </span>
                  {m.appearsIn.length > 0 ? (
                    <Badge variant="default" className="ml-1.5">
                      Có trong {m.appearsIn.join(" · ")}
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="ml-1.5">
                      Ngoài quẻ
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-1 text-muted-foreground">
              Chưa nhận diện từ khóa trực tiếp — bạn có thể mở Bảng Tượng Bát Quái bên dưới để đối ứng theo cảm nhận.
            </p>
          )}
        </div>
      )}

      <div className="rounded-xl border border-border bg-card">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/40 cursor-pointer"
        >
          <span className="font-serif font-semibold">
            Bảng tượng Bát quái Hậu Thiên Lạc Việt (đối ứng Ngoại ứng)
          </span>
          {open ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>

        {open && (
          <div className="border-t border-border p-3">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border bg-muted/60 text-muted-foreground">
                    <th className="px-2.5 py-2 font-semibold">Quái</th>
                    <th className="px-2.5 py-2 font-semibold">Người</th>
                    <th className="px-2.5 py-2 font-semibold">Thân thể</th>
                    <th className="px-2.5 py-2 font-semibold">Con vật</th>
                    <th className="px-2.5 py-2 font-semibold">Sự vật</th>
                    <th className="px-2.5 py-2 font-semibold">Màu · Phương</th>
                  </tr>
                </thead>
                <tbody>
                  {LAC_VIET_TRIGRAM_TABLE_ORDER.map((t) => {
                    const inHex = presentTrigrams.includes(t.number);
                    const matched = matchedSet.has(t.number);
                    return (
                      <tr
                        key={t.number}
                        className={cn(
                          "border-b border-border last:border-b-0",
                          matched
                            ? "bg-amber-50/70"
                            : inHex
                              ? "bg-primary/5"
                              : ""
                        )}
                      >
                        <td className="px-2.5 py-2 align-top">
                          <div className="font-serif font-bold text-foreground">
                            {t.name} {t.symbol}
                          </div>
                          <div className="text-[10px] text-muted-foreground">
                            {t.nature} · {t.element}
                          </div>
                          {inHex && (
                            <span className="mt-0.5 inline-block text-[10px] font-semibold text-primary">
                              ● Có trong quẻ
                            </span>
                          )}
                        </td>
                        <td className="px-2.5 py-2 align-top">{t.people}</td>
                        <td className="px-2.5 py-2 align-top">{t.body}</td>
                        <td className="px-2.5 py-2 align-top">{t.animals}</td>
                        <td className="px-2.5 py-2 align-top">{t.objects}</td>
                        <td className="px-2.5 py-2 align-top">
                          <div>{t.color}</div>
                          <div className="text-[11px] font-medium text-primary">
                            {t.direction}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-2.5 text-[11px] italic text-muted-foreground">
              Cách dùng: điều bất chợt thấy/nghe lúc gieo ứng với quái nào; nếu quái đó có mặt trong Chính·Hỗ·Biến thì là chỉ dấu cảm ứng giúp chốt lời giải.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
