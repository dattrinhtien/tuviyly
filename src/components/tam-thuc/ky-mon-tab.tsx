"use client";

import { Compass } from "lucide-react";
import { Badge, Card, CardContent } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { KyMonResult } from "@/types/tam-thuc";

/** Bố cục 3×3 chuẩn Lạc Thư (Nam ở trên: 4-9-2 / 3-5-7 / 8-1-6) */
const GRID_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6] as const;

interface KyMonTabProps {
  result: KyMonResult;
}

export function KyMonTab({ result }: KyMonTabProps) {
  return (
    <div className="space-y-5">
      {/* Tóm tắt Cục Kỳ Môn */}
      <Card className="border-primary/25 bg-primary/[0.03]">
        <CardContent className="space-y-3 p-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="text-xs">
                {result.dunType} {result.juNumber} Cục
              </Badge>
              <Badge variant="outline">{result.yuenLabel}</Badge>
              <Badge variant="outline">
                Tiết {result.pillars.solarTerm.name} (
                {result.pillars.solarTerm.sunLongitude}°)
              </Badge>
            </div>
            <span className="text-muted-foreground">
              Tuần Thủ: <strong className="text-foreground">{result.pillars.hourXunShou}</strong> ({result.pillars.hourXunLeadStem}) · Tuần Không:{" "}
              <strong className="text-foreground">
                {result.pillars.hourVoidBranches.join("–")}
              </strong>{" "}
              · Mã Tinh: <strong className="text-foreground">{result.pillars.horseBranch}</strong>
            </span>
          </div>
          <p className="text-sm text-foreground">{result.summary}</p>
        </CardContent>
      </Card>

      {/* Bàn Cửu Cung 3×3 Kỳ Môn Độn Giáp */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {GRID_ORDER.map((pNum) => {
          const p = result.palaces[pNum];
          const isMid = pNum === 5;
          const guaName =
            result.school === "lac-viet" ? p.guaLacViet : p.guaTraditional;

          return (
            <div
              key={pNum}
              className={cn(
                "rounded-xl border p-3.5 transition-all",
                isMid
                  ? "border-amber-300 bg-amber-50/60"
                  : p.doorTier === "Cát" && !p.isVoid
                    ? "border-emerald-300 bg-emerald-50/50"
                    : "border-border bg-card"
              )}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-primary">
                  Cung {p.palaceNum} · {guaName} ({p.direction})
                </span>
                <div className="flex gap-1">
                  {p.isZhiFu && (
                    <span className="rounded bg-primary px-1.5 py-0.5 text-[10px] font-bold text-white">
                      Phù
                    </span>
                  )}
                  {p.isZhiShi && (
                    <span className="rounded bg-emerald-700 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      Sử
                    </span>
                  )}
                  {p.isVoid && (
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 text-[10px] font-semibold text-rose-800">
                      Không
                    </span>
                  )}
                  {p.isHorse && (
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-900">
                      Mã
                    </span>
                  )}
                </div>
              </div>

              {isMid ? (
                <div className="mt-4 text-center text-xs">
                  <div className="font-serif text-base font-bold text-amber-900">
                    {p.star}
                  </div>
                  <div className="mt-1 text-muted-foreground">
                    Địa Can Trung Cung: <strong>{p.earthStem}</strong> (ký Khôn 2)
                  </div>
                </div>
              ) : (
                <div className="mt-2.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-muted-foreground">
                      Thần: <strong className="text-foreground">{p.deity}</strong>
                    </span>
                    <span className="font-mono text-sm font-bold text-primary">
                      {p.heavenStem} / {p.earthStem}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-border/70 pt-2">
                    <span
                      className={cn(
                        "font-semibold",
                        p.starTier === "Cát"
                          ? "text-emerald-800"
                          : p.starTier === "Hung"
                            ? "text-rose-700"
                            : "text-foreground"
                      )}
                    >
                      {p.star}
                    </span>
                    <Badge
                      className={cn(
                        "text-[11px]",
                        p.doorTier === "Cát"
                          ? "border-emerald-300 bg-emerald-100 text-emerald-900"
                          : p.doorTier === "Hung"
                            ? "border-rose-300 bg-rose-50 text-rose-800"
                            : "border-amber-300 bg-amber-50 text-amber-900"
                      )}
                    >
                      {p.door} Môn
                    </Badge>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Gợi ý phương hướng cát */}
      <Card>
        <CardContent className="space-y-2 p-4 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-primary">
            <Compass className="h-4 w-4" />
            Phương Hướng Cát Lợi Trong Khung Giờ Này (Cửa Cát không bị Không Vong)
          </div>
          {result.bestDirections.length > 0 ? (
            <ul className="list-disc space-y-1 pl-4 text-foreground">
              {result.bestDirections.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground">
              Các cửa Cát đang gặp Tuần Không — nên chờ khung giờ kế tiếp hoặc
              hành sự thận trọng, giữ thế tĩnh.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
