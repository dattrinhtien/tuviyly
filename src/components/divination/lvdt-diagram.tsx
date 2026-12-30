"use client";

import { BAT_MON_MAP, LUC_NHAM_MAP } from "@/data/lvdt-dictionary";
import { getElementBadgeClass } from "@/lib/five-elements";
import { cn } from "@/lib/utils";
import type { BatMonName, LucNhamName } from "@/types/divination";

interface LvdtDiagramProps {
  activeBatMon?: BatMonName | null;
  activeLucNham?: LucNhamName | null;
}

// Bố cục 3x3 đồ hình Bát Môn phối Hà Đồ (PDF trang 10 — Bắc ở trên, Nam ở dưới, Đông bên phải, Tây bên trái)
const BAT_MON_GRID: (BatMonName | null)[] = [
  "Khai",
  "Hưu",
  "Sinh",
  "Kinh",
  null,
  "Thương",
  "Tử",
  "Cảnh",
  "Đỗ",
];

// Bố cục 2x3 đồ hình Lục Nhâm (theo PDF trang 4)
const LUC_NHAM_GRID: LucNhamName[] = [
  "Lưu Niên",
  "Tốc Hỷ",
  "Xích Khẩu",
  "Đại An",
  "Vô Vong",
  "Tiểu Cát",
];

export function LvdtDiagram({ activeBatMon, activeLucNham }: LvdtDiagramProps) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-serif text-sm font-semibold text-foreground">
            Đồ hình Bát Môn (Quẻ Ngoại · Dương)
          </h4>
          <span className="text-[11px] text-muted-foreground">Thuận kim đồng hồ</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {BAT_MON_GRID.map((name, idx) => {
            if (!name) {
              return (
                <div
                  key={`center-${idx}`}
                  className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 p-2.5 text-center"
                >
                  <span className="font-serif text-xs font-semibold text-muted-foreground">
                    Trung Cung
                  </span>
                  <span className="text-[10px] text-muted-foreground">5 · 10 Thổ</span>
                </div>
              );
            }
            const meta = BAT_MON_MAP[name];
            const isActive = activeBatMon === name;
            return (
              <div
                key={name}
                className={cn(
                  "flex flex-col items-center justify-center rounded-lg border p-2.5 text-center transition-all",
                  isActive
                    ? "border-primary bg-primary/10 ring-2 ring-primary/30 shadow-xs"
                    : "border-border bg-background/60"
                )}
              >
                <span
                  className={cn(
                    "font-serif text-sm font-bold",
                    isActive ? "text-primary" : "text-foreground"
                  )}
                >
                  {name}
                </span>
                <span
                  className={cn(
                    "mt-1 rounded-full border px-1.5 py-0.2 text-[10px] font-medium",
                    getElementBadgeClass(meta.element)
                  )}
                >
                  {meta.element} · {meta.numbers.join(",")}
                </span>
                <span className="mt-0.5 text-[10px] text-muted-foreground">
                  {meta.direction}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-4">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-serif text-sm font-semibold text-foreground">
            Đồ hình Lục Nhâm (Quẻ Nội · Âm)
          </h4>
          <span className="text-[11px] text-muted-foreground">Khởi Tý tại Đại An</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {LUC_NHAM_GRID.map((name) => {
            const meta = LUC_NHAM_MAP[name];
            const isActive = activeLucNham === name;
            return (
              <div
                key={name}
                className={cn(
                  "flex flex-col items-center justify-center rounded-lg border p-3 text-center transition-all",
                  isActive
                    ? "border-primary bg-primary/10 ring-2 ring-primary/30 shadow-xs"
                    : "border-border bg-background/60"
                )}
              >
                <span
                  className={cn(
                    "font-serif text-sm font-bold",
                    isActive ? "text-primary" : "text-foreground"
                  )}
                >
                  {name}
                </span>
                <span
                  className={cn(
                    "mt-1 rounded-full border px-1.5 py-0.2 text-[10px] font-medium",
                    getElementBadgeClass(meta.element)
                  )}
                >
                  {meta.element} · {meta.numbers.join(",")}
                </span>
                <span className="mt-0.5 text-[10px] text-muted-foreground">
                  {meta.direction}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
