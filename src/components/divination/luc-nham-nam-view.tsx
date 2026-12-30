"use client";

import { LvdtDiagram } from "@/components/divination/lvdt-diagram";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import { getElementBadgeClass } from "@/lib/five-elements";
import { cn } from "@/lib/utils";
import type { LucNhamName, LucNhamNamResult } from "@/types/divination";

interface LucNhamNamViewProps {
  result: LucNhamNamResult;
}

export function LucNhamNamView({ result }: LucNhamNamViewProps) {
  const pillars = [
    {
      role: "Cung Tháng (Phụ trợ theo tuổi)",
      palace: result.monthPalace,
      highlight: false,
    },
    {
      role: "Cung Ngày (Chủ · Bản thân)",
      palace: result.dayPalace,
      highlight: true,
    },
    {
      role: "Cung Giờ (Khách · Sự việc)",
      palace: result.hourPalace,
      highlight: true,
    },
  ];

  return (
    <div className="space-y-5">
      <Card className="border-primary/25">
        <CardHeader className="border-b border-border bg-muted/40 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <Badge variant="default">Lục Nhâm Tiểu Độn · Miền Nam</Badge>
              <CardTitle className="mt-2 text-2xl text-primary">
                Ngày {result.dayPalace.name} – Giờ {result.hourPalace.name}
              </CardTitle>
            </div>
            <Badge variant="outline">Không tính Năm (chỉ Tháng–Ngày–Giờ)</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed text-foreground">
            {result.summary}
          </div>

          {result.boundaryNextHour && (
            <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-3.5 text-xs text-amber-950">
              <strong>Giờ Khe:</strong> Cung giờ kế tiếp là{" "}
              <strong>{result.boundaryNextHour.name}</strong> (
              {result.boundaryNextHour.element}).
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {pillars.map((item) => (
              <div
                key={item.role}
                className={cn(
                  "rounded-xl border p-4",
                  item.highlight
                    ? "border-primary/25 bg-background/80"
                    : "border-border bg-muted/30"
                )}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  {item.role}
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="font-serif text-lg font-bold text-foreground">
                    {item.palace.name}
                  </span>
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                      getElementBadgeClass(item.palace.element)
                    )}
                  >
                    {item.palace.element}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-foreground/85">
                  {item.palace.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <LvdtDiagram activeLucNham={result.hourPalace.name as LucNhamName} />
    </div>
  );
}
