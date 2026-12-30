"use client";

import { LvdtDiagram } from "@/components/divination/lvdt-diagram";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import { getElementBadgeClass } from "@/lib/five-elements";
import { cn } from "@/lib/utils";
import type { BatMonName, BatMonNamResult } from "@/types/divination";

interface BatMonNamViewProps {
  result: BatMonNamResult;
}

export function BatMonNamView({ result }: BatMonNamViewProps) {
  const steps = [
    { label: "Bước 1 · Cung Tháng (4 mùa)", palace: result.monthPalace },
    { label: "Bước 2 · Cung Ngày (tiến 1 cung)", palace: result.dayPalace },
    { label: "Bước 3 · Cung Giờ (Quẻ kết quả)", palace: result.hourPalace },
  ];

  return (
    <div className="space-y-5">
      <Card className="border-primary/25">
        <CardHeader className="border-b border-border bg-muted/40 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <Badge variant="default">Bát Môn Ghép Tháng Mộ · 4 Mùa</Badge>
              <CardTitle className="mt-2 text-2xl text-primary">
                Quẻ {result.hourPalace.name} ({result.hourPalace.element})
              </CardTitle>
            </div>
            <Badge variant="outline">
              Phương vị: {result.hourPalace.direction}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-5">
          <div className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
            <strong className="text-foreground">Quy tắc tháng Mộ:</strong>{" "}
            {result.seasonNote}
          </div>

          {result.boundaryNextHour && (
            <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-3.5 text-xs text-amber-950">
              <strong>Giờ Khe:</strong> Quẻ giờ kế tiếp là{" "}
              <strong>{result.boundaryNextHour.name}</strong> (
              {result.boundaryNextHour.element}).
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {steps.map((step, idx) => (
              <div
                key={step.label}
                className={cn(
                  "rounded-xl border p-4",
                  idx === 2
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background/60"
                )}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {step.label}
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="font-serif text-lg font-bold text-foreground">
                    {step.palace.name}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                      getElementBadgeClass(step.palace.element)
                    )}
                  >
                    {step.palace.element}
                  </span>
                </div>
                <div className="mt-2 text-[11px] text-muted-foreground">
                  Độ số: {step.palace.numbers.join(", ")} · {step.palace.direction}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">
              Diễn giải cung {result.hourPalace.name}
            </div>
            <p className="text-sm leading-relaxed text-foreground">
              {result.hourPalace.description}
            </p>
          </div>
        </CardContent>
      </Card>

      <LvdtDiagram activeBatMon={result.hourPalace.name as BatMonName} />
    </div>
  );
}
