"use client";

import { Badge } from "@/components/ui/primitives";
import { DIVINATION_METHODS, METHOD_MAP } from "@/lib/methods/registry";
import { cn } from "@/lib/utils";
import type { DivinationMethodId } from "@/types/divination";

const LAC_VIET_IDS = new Set<DivinationMethodId>([
  "lvdt",
  "mai-hoa-viet-dich",
]);

interface MethodSelectorProps {
  activeMethod: DivinationMethodId;
  onSelect: (id: DivinationMethodId) => void;
}

export function MethodSelector({
  activeMethod,
  onSelect,
}: MethodSelectorProps) {
  const currentMeta = METHOD_MAP[activeMethod];
  const lacVietMethods = DIVINATION_METHODS.filter((m) =>
    LAC_VIET_IDS.has(m.id)
  );
  const classicMethods = DIVINATION_METHODS.filter(
    (m) => !LAC_VIET_IDS.has(m.id)
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Nhánh 1: Hệ Lạc Việt (Nguyễn Vũ Tuấn Anh) — sắc Xanh Lục Bảo hài hòa */}
        <div className="space-y-2.5 rounded-xl border border-emerald-300/80 bg-gradient-to-br from-emerald-50/90 to-sky-50/70 p-3.5 shadow-xs lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-emerald-900">
              Hệ Lạc Việt (Nguyễn Vũ Tuấn Anh)
            </span>
            <Badge className="border-emerald-300 bg-emerald-100/90 text-[10px] text-emerald-900">
              Hậu Thiên Lạc Việt
            </Badge>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {lacVietMethods.map((method) => {
              const isActive = method.id === activeMethod;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => onSelect(method.id)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer",
                    isActive
                      ? "border-emerald-700 bg-gradient-to-r from-[#124ea8] to-[#137447] text-white shadow-sm"
                      : "border-emerald-200/90 bg-white/95 text-foreground hover:border-emerald-400 hover:bg-white"
                  )}
                >
                  <span className="font-serif text-sm font-bold leading-snug">
                    {method.shortName}
                  </span>
                  <span
                    className={cn(
                      "mt-1 line-clamp-2 text-[11px] leading-snug",
                      isActive ? "text-white/90" : "text-muted-foreground"
                    )}
                  >
                    {method.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Nhánh 2: Hệ Truyền Thống (Phổ Biến) — sắc Vàng Cổ Điển ấm áp */}
        <div className="space-y-2.5 rounded-xl border border-amber-300/75 bg-gradient-to-br from-amber-50/80 to-stone-50/80 p-3.5 shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wide text-amber-950">
              Hệ Truyền Thống (Phổ Biến)
            </span>
            <Badge className="border-amber-300 bg-amber-100/90 text-[10px] text-amber-950">
              Kinh Dịch &amp; Dân Gian
            </Badge>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {classicMethods.map((method) => {
              const isActive = method.id === activeMethod;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => onSelect(method.id)}
                  className={cn(
                    "flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-amber-200/90 bg-white/95 text-foreground hover:border-amber-400 hover:bg-white"
                  )}
                >
                  <span className="font-serif text-sm font-bold leading-snug">
                    {method.shortName}
                  </span>
                  <span
                    className={cn(
                      "mt-1 line-clamp-2 text-[11px] leading-snug",
                      isActive
                        ? "text-primary-foreground/90"
                        : "text-muted-foreground"
                    )}
                  >
                    {method.tagline}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-white/90 px-3.5 py-2.5 text-xs text-muted-foreground shadow-2xs">
        <Badge variant="default">{currentMeta.name}</Badge>
        <span>{currentMeta.description}</span>
      </div>
    </div>
  );
}
