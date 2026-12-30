"use client";

import { Compass, Hand, Palette, RotateCcw, Type } from "lucide-react";
import {
  COLOR_OMEN_OPTIONS,
  DIRECTION_OPTIONS,
  OBJECT_OMEN_OPTIONS,
  WEATHER_OMEN_OPTIONS,
} from "@/data/bat-cuc-linh-so";
import { Button, Card, CardContent } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { MaiHoaVariant } from "@/lib/methods/mai-hoa";
import type {
  OmenInputMethod,
  OmenSelectionPayload,
} from "@/types/number-divination";

interface OmenInputPanelProps {
  payload: OmenSelectionPayload;
  variant: MaiHoaVariant;
  formulaSummary: string;
  onChange: (next: OmenSelectionPayload) => void;
}

const OMEN_METHODS: Array<{
  id: OmenInputMethod;
  label: string;
  icon: typeof Compass;
}> = [
  { id: "object-direction", label: "Người/Vật + Hướng", icon: Compass },
  { id: "count-sound", label: "Đếm Số / Tiếng Động", icon: Hand },
  { id: "text-phrase", label: "Chữ / Ý Niệm", icon: Type },
  { id: "color-weather", label: "Màu Sắc & Hiện Tượng", icon: Palette },
];

export function OmenInputPanel({
  payload,
  variant,
  formulaSummary,
  onChange,
}: OmenInputPanelProps) {
  const isVietDich = variant === "viet-dich";

  return (
    <Card className="border-primary/25 bg-primary/[0.02]">
      <CardContent className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-sm font-semibold text-foreground">
              Tùy Tượng Lập Quẻ (
              {isVietDich
                ? "Hệ Lạc Việt · Hậu Thiên Lạc Việt"
                : "Hệ Phổ Biến · Hậu Thiên Văn Vương"}
              )
            </div>
            <p className="text-xs text-muted-foreground">
              Chọn dấu hiệu vừa gặp tức thời — hệ thống tự quy về Thượng quái,
              Hạ quái và Hào động theo giờ hiện tại.
            </p>
          </div>
        </div>

        {/* 4 nút chọn cách Tùy Tượng */}
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {OMEN_METHODS.map((m) => {
            const Icon = m.icon;
            const active = payload.method === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onChange({ ...payload, method: m.id })}
                className={cn(
                  "flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* 1. Người / Vật + Phương hướng */}
        {payload.method === "object-direction" && (
          <div className="space-y-4">
            <div>
              <div className="mb-2 text-xs font-semibold text-foreground">
                Bước 1 · Chọn Đối tượng / Sự vật vừa gặp (Thượng quái):
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {OBJECT_OMEN_OPTIONS.map((opt) => {
                  const active = payload.objectTrigram === opt.trigram;
                  return (
                    <button
                      key={opt.trigram}
                      type="button"
                      onClick={() =>
                        onChange({ ...payload, objectTrigram: opt.trigram })
                      }
                      className={cn(
                        "rounded-lg border p-2.5 text-left transition-colors cursor-pointer",
                        active
                          ? "border-primary bg-primary/10"
                          : "border-border bg-card hover:bg-muted/40"
                      )}
                    >
                      <div className="text-xs font-semibold text-foreground">
                        {opt.title}
                      </div>
                      <div className="mt-0.5 text-[11px] text-muted-foreground">
                        {opt.subtitle}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold text-foreground">
                Bước 2 · Chọn Phương hướng xuất hiện / đi về (Hạ quái —{" "}
                {isVietDich
                  ? "Khôn Đông Nam · Tốn Tây Nam"
                  : "Tốn Đông Nam · Khôn Tây Nam"}
                ):
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {DIRECTION_OPTIONS.map((dir) => {
                  const active = payload.directionId === dir.id;
                  return (
                    <button
                      key={dir.id}
                      type="button"
                      onClick={() =>
                        onChange({ ...payload, directionId: dir.id })
                      }
                      className={cn(
                        "rounded-lg border px-2 py-2 text-center text-xs font-medium transition-colors cursor-pointer",
                        active
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-card text-foreground hover:bg-muted/50"
                      )}
                    >
                      {dir.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* 2. Đếm số lượng / Tiếng động + Tap Counter */}
        {payload.method === "count-sound" && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="button"
                size="lg"
                onClick={() =>
                  onChange({ ...payload, countA: payload.countA + 1 })
                }
              >
                <Hand className="h-4 w-4" />
                Chạm để đếm (+1) · Hiện tại: {payload.countA}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onChange({ ...payload, countA: 1 })}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Đặt lại 1
              </Button>
              <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-foreground">
                <input
                  type="checkbox"
                  checked={payload.useTwoCounts}
                  onChange={(e) =>
                    onChange({ ...payload, useTwoCounts: e.target.checked })
                  }
                  className="h-4 w-4 accent-primary"
                />
                Nhập 2 số riêng biệt
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-foreground">
                  Số thứ nhất (số vật / số tiếng động → Thượng quái)
                </label>
                <input
                  type="number"
                  min={1}
                  value={payload.countA}
                  onChange={(e) =>
                    onChange({
                      ...payload,
                      countA: Math.max(1, Number(e.target.value) || 1),
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold"
                />
              </div>
              {payload.useTwoCounts && (
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Số thứ hai (→ Hạ quái)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={payload.countB}
                    onChange={(e) =>
                      onChange({
                        ...payload,
                        countB: Math.max(1, Number(e.target.value) || 1),
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-semibold"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* 3. Chữ / Ý niệm */}
        {payload.method === "text-phrase" && (
          <div>
            <label className="text-xs font-semibold text-foreground">
              Nhập cụm từ / câu hỏi bất chợt hiện lên trong đầu:
            </label>
            <input
              type="text"
              value={payload.phrase}
              onChange={(e) => onChange({ ...payload, phrase: e.target.value })}
              placeholder="VD: Ký hợp đồng, Đi xa, Mở cửa hàng..."
              className="mt-1.5 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
            />
          </div>
        )}

        {/* 4. Màu sắc & Hiện tượng */}
        {payload.method === "color-weather" && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-foreground">
                Màu sắc nổi bật vừa nhìn thấy (Thượng quái)
              </label>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {COLOR_OMEN_OPTIONS.map((c) => {
                  const active = payload.colorTrigram === c.trigram;
                  return (
                    <button
                      key={c.trigram}
                      type="button"
                      onClick={() =>
                        onChange({ ...payload, colorTrigram: c.trigram })
                      }
                      className={cn(
                        "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer",
                        active
                          ? "border-primary bg-primary/10 font-semibold"
                          : "border-border bg-card hover:bg-muted/40"
                      )}
                    >
                      <span
                        className={cn(
                          "h-3.5 w-3.5 shrink-0 rounded-full border",
                          c.swatchClass
                        )}
                      />
                      <span>{c.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">
                Thời tiết / Hiện tượng lúc lập quẻ (Hạ quái)
              </label>
              <div className="mt-2 grid grid-cols-1 gap-1.5">
                {WEATHER_OMEN_OPTIONS.map((w) => {
                  const active = payload.weatherTrigram === w.trigram;
                  return (
                    <button
                      key={w.trigram}
                      type="button"
                      onClick={() =>
                        onChange({ ...payload, weatherTrigram: w.trigram })
                      }
                      className={cn(
                        "rounded-lg border px-2.5 py-1.5 text-left text-xs transition-colors cursor-pointer",
                        active
                          ? "border-primary bg-primary/10 font-semibold"
                          : "border-border bg-card hover:bg-muted/40"
                      )}
                    >
                      {w.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="rounded-lg border border-border bg-card px-3 py-2 text-xs text-muted-foreground">
          <strong className="text-primary">Quy đổi hiện tại:</strong>{" "}
          {formulaSummary}
        </div>
      </CardContent>
    </Card>
  );
}
