"use client";

import { HexagramLines } from "@/components/divination/hexagram-lines";
import { IChingScripturePanel } from "@/components/divination/iching-scripture-panel";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import { TRIGRAMS } from "@/data/iching-hexagrams";
import { getElementBadgeClass } from "@/lib/five-elements";
import { cn } from "@/lib/utils";
import type { MaiHoaClassicAnalysis, MaiHoaResult } from "@/types/iching";

interface MaiHoaViewProps {
  result: MaiHoaResult;
  analysis: MaiHoaClassicAnalysis;
  titleLabel?: string;
  mode: "time" | "number";
  numA: number;
  numB: number;
  onModeChange: (mode: "time" | "number") => void;
  onNumbersChange: (a: number, b: number) => void;
}

function getToneClass(tone: "tốt" | "trung-tính" | "xấu"): string {
  if (tone === "tốt") return "border-emerald-300 bg-emerald-50 text-emerald-900";
  if (tone === "xấu") return "border-rose-300 bg-rose-50 text-rose-900";
  return "border-amber-300 bg-amber-50 text-amber-900";
}

export function MaiHoaView({
  result,
  analysis,
  titleLabel = "Mai Hoa Dịch Số",
  mode,
  numA,
  numB,
  onModeChange,
  onNumbersChange,
}: MaiHoaViewProps) {
  const hexCards = [
    {
      role: "Quẻ Chủ (Hiện tại)",
      hex: result.mainHexagram,
      lines: result.mainLines,
      moving: [result.movingLine],
    },
    {
      role: result.nuclearFromChanged
        ? "Quẻ Hỗ (Hỗ từ Quẻ Biến · Càn/Khôn)"
        : "Quẻ Hỗ (Quá trình)",
      hex: result.nuclearHexagram,
      lines: result.nuclearLines,
      moving: [],
    },
    {
      role: "Quẻ Biến (Kết quả)",
      hex: result.changedHexagram,
      lines: result.changedLines,
      moving: [result.movingLine],
    },
  ];

  const stages = [
    analysis.stageMain,
    analysis.stageNuclear,
    analysis.stageChanged,
  ];

  return (
    <div className="space-y-5">
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 pt-5">
          <div className="inline-flex rounded-lg border border-border bg-muted p-0.5">
            <button
              type="button"
              onClick={() => onModeChange("time")}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                mode === "time"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Lập quẻ theo Thời gian
            </button>
            <button
              type="button"
              onClick={() => onModeChange("number")}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                mode === "number"
                  ? "bg-card text-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Lập quẻ theo 2 Con số
            </button>
          </div>

          {mode === "number" && (
            <div className="flex items-center gap-2 text-xs">
              <label className="font-medium text-muted-foreground">Số Thượng:</label>
              <input
                type="number"
                min={1}
                value={numA}
                onChange={(e) =>
                  onNumbersChange(Math.max(1, Number(e.target.value) || 1), numB)
                }
                className="w-20 rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm font-semibold focus:border-primary focus:outline-none"
              />
              <label className="font-medium text-muted-foreground">Số Hạ:</label>
              <input
                type="number"
                min={1}
                value={numB}
                onChange={(e) =>
                  onNumbersChange(numA, Math.max(1, Number(e.target.value) || 1))
                }
                className="w-20 rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm font-semibold focus:border-primary focus:outline-none"
              />
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-primary/25">
        <CardHeader className="border-b border-border bg-muted/40 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">
                  {titleLabel} · {analysis.movingHaoText.name} động
                </Badge>
                <span
                  className={cn(
                    "rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                    getToneClass(analysis.verdictTone)
                  )}
                >
                  {analysis.verdictBadge}
                </span>
              </div>
              <CardTitle className="mt-2 text-2xl text-primary">
                {result.mainHexagram.name} → {result.changedHexagram.name}
              </CardTitle>
            </div>
            <div className="flex flex-wrap gap-2">
              <span
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium",
                  getElementBadgeClass(result.tiTrigram.element)
                )}
              >
                Thể: {result.tiTrigram.symbol} {result.tiTrigram.name} ({result.tiTrigram.element} · {analysis.seasonState})
              </span>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-1 text-xs font-medium",
                  getElementBadgeClass(result.yongTrigram.element)
                )}
              >
                Dụng: {result.yongTrigram.symbol} {result.yongTrigram.name} ({result.yongTrigram.element})
              </span>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-5 pt-5">
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm leading-relaxed">
            <div className="text-xs font-bold uppercase tracking-wide text-primary">
              Tổng hợp Thể – Dụng (Thiệu Khang Tiết)
            </div>
            <p className="mt-1 text-foreground">{analysis.overallSummary}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {stages.map((st) => (
              <div
                key={st.stageLabel}
                className="rounded-xl border border-border bg-background/70 p-3.5 text-xs"
              >
                <div className="font-semibold uppercase tracking-wide text-muted-foreground">
                  {st.stageLabel}
                </div>
                <div className="mt-1 font-medium text-foreground">
                  {st.trigramSummary}
                </div>
                <div className="mt-1 text-[11px] font-semibold text-primary">
                  {st.relation}
                </div>
                <p className="mt-1.5 leading-relaxed text-foreground/85">
                  {st.meaning}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-muted/30 p-3.5 text-xs leading-relaxed">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-bold uppercase tracking-wide text-muted-foreground">
                  Vượng – Tướng – Hưu – Tù – Tử (Lệnh tháng)
                </span>
                <Badge variant="outline">Thể: {analysis.seasonState}</Badge>
              </div>
              <p className="text-foreground/90">{analysis.seasonExplanation}</p>
            </div>

            <div className="rounded-xl border border-border bg-muted/30 p-3.5 text-xs leading-relaxed">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="font-bold uppercase tracking-wide text-muted-foreground">
                  Thể Đảng (Trợ Thể vs Khắc/Hao)
                </span>
                <Badge variant="outline">
                  Trợ {analysis.supportCount} · Hao/Khắc {analysis.drainCount}
                </Badge>
              </div>
              <p className="text-foreground/90">{analysis.partyExplanation}</p>
            </div>
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-xs sm:text-sm">
            <div className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
              Lời Hào Động — {analysis.movingHaoText.name}
            </div>
            <p className="mt-1 font-medium text-foreground">
              “{analysis.movingHaoText.name}: {analysis.movingHaoText.hanViet}” — {analysis.movingHaoText.meaning}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {hexCards.map((item) => {
              const upperT = TRIGRAMS[item.hex.upper];
              const lowerT = TRIGRAMS[item.hex.lower];
              return (
                <div
                  key={item.role}
                  className="flex flex-col rounded-xl border border-border bg-background/70 p-4"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {item.role}
                  </div>
                  <div className="mt-1 font-serif text-lg font-bold text-foreground">
                    #{item.hex.kingWen}. {item.hex.name}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Thượng {upperT.name} ({upperT.element}) · Hạ {lowerT.name} ({lowerT.element})
                  </div>
                  <div className="my-4 flex justify-center">
                    <HexagramLines
                      lines={item.lines}
                      movingLines={item.moving}
                      compact
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-foreground/90">
                    {item.hex.summary}
                  </p>
                  <p className="mt-2 border-t border-border pt-2 text-[11px] text-muted-foreground">
                    <strong>Lời khuyên:</strong> {item.hex.advice}
                  </p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <IChingScripturePanel
        hexagramName={result.mainHexagram.name}
        scripture={analysis.scriptureMain}
        movingLines={[result.movingLine]}
      />
    </div>
  );
}
