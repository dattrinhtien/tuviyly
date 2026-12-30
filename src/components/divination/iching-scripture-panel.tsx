"use client";

import { useState } from "react";
import { BookOpen, ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { HexagramScripture } from "@/types/iching";

interface IChingScripturePanelProps {
  hexagramName: string;
  scripture: HexagramScripture;
  movingLines?: number[];
  defaultOpen?: boolean;
}

export function IChingScripturePanel({
  hexagramName,
  scripture,
  movingLines = [],
  defaultOpen = false,
}: IChingScripturePanelProps) {
  const [open, setOpen] = useState<boolean>(defaultOpen);

  return (
    <div className="rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3.5 text-left transition-colors hover:bg-muted/40 cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-primary" />
          <span className="font-serif text-sm font-semibold text-foreground">
            Kinh văn cổ — Quẻ {hexagramName} (Thoán từ · 6 Hào từ)
          </span>
        </div>
        {open ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>

      {open && (
        <div className="space-y-3 border-t border-border px-4 py-4">
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3.5">
            <div className="text-[11px] font-bold uppercase tracking-wide text-primary">
              Thoán từ
            </div>
            <div className="mt-1 text-sm font-semibold text-foreground">
              {scripture.thoanTu.hanViet}
            </div>
            <div className="mt-0.5 text-xs text-muted-foreground">
              {scripture.thoanTu.han}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-foreground/90">
              {scripture.thoanTu.meaning}
            </p>
          </div>

          <div className="space-y-2">
            {scripture.haoTu.map((hao) => {
              const isMoving = movingLines.includes(hao.index);
              return (
                <div
                  key={hao.index}
                  className={cn(
                    "rounded-lg border p-3 text-xs transition-colors",
                    isMoving
                      ? "border-amber-400 bg-amber-50/70"
                      : "border-border bg-background/60"
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-foreground">
                      {hao.name}: {hao.hanViet}
                    </span>
                    {isMoving && (
                      <Badge variant="warning">Hào động</Badge>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                    {hao.han}
                  </div>
                  <p className="mt-1 leading-relaxed text-foreground/90">
                    {hao.meaning}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="text-[11px] italic text-muted-foreground">
            Nguyên văn Kinh Dịch cổ (Thoán từ + 6 Hào từ), bản dịch bám nghĩa gốc.
          </p>
        </div>
      )}
    </div>
  );
}
