"use client";

import { Badge, Card, CardContent } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { ThaiAtResult } from "@/types/tam-thuc";

const GRID_ORDER = [4, 9, 2, 3, 5, 7, 8, 1, 6] as const;

interface ThaiAtTabProps {
  result: ThaiAtResult;
}

export function ThaiAtTab({ result }: ThaiAtTabProps) {
  return (
    <div className="space-y-5">
      <Card className="border-primary/25 bg-primary/[0.03]">
        <CardContent className="space-y-3 p-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Thái Ất Cục {result.juNumber} / 72</Badge>
            <Badge variant="outline">
              Năm {result.targetYear} ({result.pillars.yearCan}{" "}
              {result.pillars.yearChi})
            </Badge>
          </div>
          <p className="text-sm text-foreground">{result.summary}</p>

          <div className="grid grid-cols-3 gap-3 pt-1 text-center">
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="text-[11px] text-muted-foreground">Chủ Toán</div>
              <div className="mt-1 font-serif text-2xl font-bold text-primary">
                {result.chuToan}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="text-[11px] text-muted-foreground">Khách Toán</div>
              <div className="mt-1 font-serif text-2xl font-bold text-emerald-700">
                {result.khachToan}
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="text-[11px] text-muted-foreground">Định Toán</div>
              <div className="mt-1 font-serif text-2xl font-bold text-amber-800">
                {result.dinhToan}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Thái Ất Cửu Cung 3×3 */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {GRID_ORDER.map((pNum) => {
          const cell = result.palaces[pNum];
          return (
            <div
              key={pNum}
              className={cn(
                "rounded-xl border p-3.5 text-xs",
                cell.isThaiAtHere
                  ? "border-primary bg-primary/10"
                  : pNum === 5
                    ? "border-amber-300 bg-amber-50/60"
                    : "border-border bg-card"
              )}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold text-primary">
                  Cung {cell.palaceNum} · {cell.guaLabel}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {cell.direction}
                </span>
              </div>
              <div className="mt-3 flex min-h-8 flex-wrap gap-1.5">
                {cell.deities.length > 0 ? (
                  cell.deities.map((d) => (
                    <Badge
                      key={d}
                      variant={d === "Thái Ất" ? "default" : "outline"}
                      className="text-[11px]"
                    >
                      {d}
                    </Badge>
                  ))
                ) : (
                  <span className="text-[11px] text-muted-foreground">
                    (Cung tĩnh)
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
