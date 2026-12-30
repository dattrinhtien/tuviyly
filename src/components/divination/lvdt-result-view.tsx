"use client";

import { useState } from "react";
import { Compass, Layers, Sparkles } from "lucide-react";
import { LvdtDiagram } from "@/components/divination/lvdt-diagram";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import { getElementBadgeClass } from "@/lib/five-elements";
import { cn } from "@/lib/utils";
import type { LvdtComputedHexagram, LvdtResult } from "@/types/divination";

interface LvdtResultViewProps {
  result: LvdtResult;
}

export function LvdtResultView({ result }: LvdtResultViewProps) {
  const allItems: LvdtComputedHexagram[] = [
    result.main,
    ...result.subHexagrams,
  ];
  const [selectedOffset, setSelectedOffset] = useState<number>(0);

  const activeHex =
    allItems.find((item) => item.offset === selectedOffset) ?? result.main;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {allItems.map((item) => {
          const isSelected = item.offset === selectedOffset;
          return (
            <button
              key={item.offset}
              type="button"
              onClick={() => setSelectedOffset(item.offset)}
              className={cn(
                "flex flex-col items-start rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                isSelected
                  ? "border-primary bg-primary/8 ring-2 ring-primary/25 shadow-xs"
                  : "border-border bg-card hover:bg-muted/60"
              )}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {item.label}
              </span>
              <span className="mt-1 font-serif text-base font-bold text-foreground">
                {item.fullName}
              </span>
              <div className="mt-2 flex flex-wrap gap-1">
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                    getElementBadgeClass(item.batMonMeta.element)
                  )}
                >
                  {item.batMon} ({item.batMonMeta.element})
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[10px] font-medium",
                    getElementBadgeClass(item.lucNhamMeta.element)
                  )}
                >
                  {item.lucNham} ({item.lucNhamMeta.element})
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {result.boundaryNextMain && (
        <div className="rounded-xl border border-amber-300 bg-amber-50/80 p-4 text-sm text-amber-950">
          <div className="font-semibold">
            Lưu ý Giờ Khe (giao giữa 2 giờ Âm lịch):
          </div>
          {result.boundaryRole === "before" ? (
            <p className="mt-1 text-xs leading-relaxed">
              Quẻ giờ kề trước là tiền vận/hiện trạng (
              <strong>{result.boundaryNextMain.fullName}</strong>), quẻ giờ hiện tại là kết quả (
              <strong>{result.main.fullName}</strong>):{" "}
              {result.main.hexagramEntry?.description ?? ""}
            </p>
          ) : (
            <p className="mt-1 text-xs leading-relaxed">
              Quẻ trước là tiền vận/hiện trạng (<strong>{result.main.fullName}</strong>),
              quẻ giờ kế tiếp là kết quả (
              <strong>{result.boundaryNextMain.fullName}</strong>):{" "}
              {result.boundaryNextMain.hexagramEntry?.description ?? ""}
            </p>
          )}
        </div>
      )}

      <Card className="border-primary/25">
        <CardHeader className="border-b border-border bg-muted/40 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="default">{activeHex.label}</Badge>
                <Badge variant="outline">
                  Bộ 24 quẻ Năm {result.yearPolarity}
                </Badge>
              </div>
              <CardTitle className="mt-2 text-2xl text-primary">
                {activeHex.fullName}
              </CardTitle>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <div className="font-semibold text-foreground">
                {activeHex.elementRelation}
              </div>
              <div className="mt-0.5">
                Phương vị sự kiện: {activeHex.batMonMeta.direction}
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4 pt-5">
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4">
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
              <Sparkles className="h-4 w-4" />
              Nghĩa toàn quẻ ({activeHex.fullName})
            </div>
            <p className="text-sm leading-relaxed text-foreground">
              {activeHex.hexagramEntry?.description ??
                "Chưa có mô tả cho tổ hợp quẻ này."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-background/60 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  <Compass className="h-3.5 w-3.5" />
                  Bát Môn (Quẻ Ngoại · Hoàn cảnh)
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                    getElementBadgeClass(activeHex.batMonMeta.element)
                  )}
                >
                  {activeHex.batMon} · {activeHex.batMonMeta.element}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">
                {activeHex.batMonMeta.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                <span>Độ số: {activeHex.batMonMeta.numbers.join(", ")}</span>
                <span>·</span>
                <span>Hướng: {activeHex.batMonMeta.direction}</span>
                <span>·</span>
                <span>Màu: {activeHex.batMonMeta.color}</span>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-background/60 p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  <Layers className="h-3.5 w-3.5" />
                  Lục Nhâm (Quẻ Nội · Bản chất)
                </span>
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                    getElementBadgeClass(activeHex.lucNhamMeta.element)
                  )}
                >
                  {activeHex.lucNham} · {activeHex.lucNhamMeta.element}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">
                {activeHex.lucNhamMeta.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-muted-foreground">
                <span>Độ số: {activeHex.lucNhamMeta.numbers.join(", ")}</span>
                <span>·</span>
                <span>Hướng: {activeHex.lucNhamMeta.direction}</span>
                <span>·</span>
                <span>Màu: {activeHex.lucNhamMeta.color}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <LvdtDiagram
        activeBatMon={activeHex.batMon}
        activeLucNham={activeHex.lucNham}
      />
    </div>
  );
}
