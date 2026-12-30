"use client";

import { Coins, RefreshCw, Sparkles } from "lucide-react";
import { HexagramLines } from "@/components/divination/hexagram-lines";
import { IChingScripturePanel } from "@/components/divination/iching-scripture-panel";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import { getHexagramScripture } from "@/data/iching-texts";
import type { CoinLineValue, IChingCoinResult } from "@/types/iching";

interface IChingCoinViewProps {
  lines: CoinLineValue[];
  result: IChingCoinResult | null;
  onTossNext: () => void;
  onTossAll: () => void;
  onReset: () => void;
}

export function IChingCoinView({
  lines,
  result,
  onTossNext,
  onTossAll,
  onReset,
}: IChingCoinViewProps) {
  const isComplete = lines.length === 6;

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle>Gieo 3 Đồng Xu (6 Lần từ Hào 1 đến Hào 6)</CardTitle>
              <p className="mt-1 text-xs text-muted-foreground">
                Tập trung tư tưởng vào câu hỏi, nhấn gieo từng hào hoặc gieo nhanh cả 6 hào.
                Mặt Ngửa = 3 (Dương), Mặt Sấp = 2 (Âm).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {!isComplete && (
                <Button type="button" onClick={onTossNext}>
                  <Coins className="h-4 w-4" />
                  Gieo Hào {lines.length + 1}
                </Button>
              )}
              <Button type="button" variant="secondary" onClick={onTossAll}>
                <Sparkles className="h-4 w-4" />
                Gieo nhanh 6 hào
              </Button>
              {lines.length > 0 && (
                <Button type="button" variant="outline" onClick={onReset}>
                  <RefreshCw className="h-4 w-4" />
                  Làm lại
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {lines.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border bg-muted/30 py-10 text-center text-sm text-muted-foreground">
              Chưa gieo hào nào. Nhấn <strong>Gieo Hào 1</strong> để bắt đầu.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {[...lines].reverse().map((line) => (
                <div
                  key={line.lineIndex}
                  className="flex items-center justify-between rounded-lg border border-border bg-background/70 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-foreground">
                      Hào {line.lineIndex}
                    </div>
                    <div className="text-muted-foreground">{line.label}</div>
                  </div>
                  <div className="flex items-center gap-1">
                    {line.coins.map((c, i) => (
                      <span
                        key={i}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold ${
                          c === 3
                            ? "border-amber-400 bg-amber-50 text-amber-900"
                            : "border-slate-300 bg-slate-100 text-slate-700"
                        }`}
                      >
                        {c === 3 ? "N" : "S"}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {result && (
        <Card className="border-primary/25">
          <CardHeader className="border-b border-border bg-muted/40 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge variant="default">
                  {result.movingLines.length > 0
                    ? `Hào động: ${result.movingLines.join(", ")}`
                    : "Quẻ Tĩnh (không có hào động)"}
                </Badge>
                <CardTitle className="mt-2 text-2xl text-primary">
                  {result.mainHexagram.name}
                  {result.changedHexagram
                    ? ` → ${result.changedHexagram.name}`
                    : ""}
                </CardTitle>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border bg-background/70 p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Quẻ Chủ (Hiện tại)
                </div>
                <div className="mt-1 font-serif text-lg font-bold">
                  #{result.mainHexagram.kingWen}. {result.mainHexagram.name}
                </div>
                <div className="my-4 flex justify-center">
                  <HexagramLines
                    lines={result.mainLines}
                    movingLines={result.movingLines}
                  />
                </div>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {result.mainHexagram.summary}
                </p>
                <p className="mt-2 border-t border-border pt-2 text-xs text-muted-foreground">
                  <strong>Lời khuyên:</strong> {result.mainHexagram.advice}
                </p>
              </div>

              {result.changedHexagram && result.changedLines ? (
                <div className="rounded-xl border border-primary/25 bg-primary/5 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                    Quẻ Biến (Xu hướng kết quả)
                  </div>
                  <div className="mt-1 font-serif text-lg font-bold text-primary">
                    #{result.changedHexagram.kingWen}.{" "}
                    {result.changedHexagram.name}
                  </div>
                  <div className="my-4 flex justify-center">
                    <HexagramLines
                      lines={result.changedLines}
                      movingLines={result.movingLines}
                    />
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/90">
                    {result.changedHexagram.summary}
                  </p>
                  <p className="mt-2 border-t border-primary/20 pt-2 text-xs text-muted-foreground">
                    <strong>Lời khuyên:</strong> {result.changedHexagram.advice}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/20 p-6 text-center text-sm text-muted-foreground">
                  Quẻ không có hào động (Quẻ Tĩnh). Luận chính theo tượng và lời
                  quẻ của <strong>{result.mainHexagram.name}</strong>.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {result && (
        <IChingScripturePanel
          hexagramName={result.mainHexagram.name}
          scripture={getHexagramScripture(result.mainHexagram.kingWen)}
          movingLines={result.movingLines}
        />
      )}
    </div>
  );
}
