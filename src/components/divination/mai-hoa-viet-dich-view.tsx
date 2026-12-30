"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Compass } from "lucide-react";
import { HexagramLines } from "@/components/divination/hexagram-lines";
import { IChingScripturePanel } from "@/components/divination/iching-scripture-panel";
import { TrigramOmenTable } from "@/components/divination/trigram-omen-table";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type {
  MaiHoaLacVietAnalysis,
  MaiHoaResult,
  TrigramNumber,
} from "@/types/iching";

interface MaiHoaVietDichViewProps {
  result: MaiHoaResult;
  analysis: MaiHoaLacVietAnalysis;
  externalOmen: string;
  mode: "time" | "number";
  numA: number;
  numB: number;
  onModeChange: (mode: "time" | "number") => void;
  onNumbersChange: (a: number, b: number) => void;
}

export function MaiHoaVietDichView({
  result,
  analysis,
  externalOmen,
  mode,
  numA,
  numB,
  onModeChange,
  onNumbersChange,
}: MaiHoaVietDichViewProps) {
  const [detailOpen, setDetailOpen] = useState<boolean>(false);

  const presentTrigrams: TrigramNumber[] = Array.from(
    new Set([
      result.mainHexagram.upper,
      result.mainHexagram.lower,
      result.nuclearHexagram.upper,
      result.nuclearHexagram.lower,
      result.changedHexagram.upper,
      result.changedHexagram.lower,
    ])
  );

  const hexCards = [
    {
      role: "Chính Quẻ (Hình tướng)",
      hex: result.mainHexagram,
      lines: result.mainLines,
      moving: [result.movingLine],
      upper: analysis.mainUpper,
      lower: analysis.mainLower,
    },
    {
      role: result.nuclearFromChanged
        ? "Quẻ Hỗ (Hỗ từ Quẻ Biến · Càn/Khôn)"
        : "Quẻ Hỗ (Bản chất)",
      hex: result.nuclearHexagram,
      lines: result.nuclearLines,
      moving: [],
      upper: analysis.nuclearUpper,
      lower: analysis.nuclearLower,
    },
    {
      role: "Quẻ Biến (Diễn tiến cuối)",
      hex: result.changedHexagram,
      lines: result.changedLines,
      moving: [result.movingLine],
      upper: analysis.changedUpper,
      lower: analysis.changedLower,
    },
  ];

  const verdictColor =
    analysis.verdictBadge === "Điềm tốt"
      ? "border-emerald-300 bg-emerald-50 text-emerald-900"
      : analysis.verdictBadge === "Nghiêng khó"
        ? "border-rose-300 bg-rose-50 text-rose-900"
        : "border-amber-300 bg-amber-50 text-amber-900";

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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {hexCards.map((item) => (
          <Card key={item.role} className="border-border">
            <CardContent className="flex flex-col items-center pt-5 text-center">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {item.role}
              </span>
              <div className="my-4">
                <HexagramLines lines={item.lines} movingLines={item.moving} />
              </div>
              <h3 className="font-serif text-lg font-bold text-primary">
                {item.hex.name}
              </h3>
              <div className="mt-0.5 text-xs text-muted-foreground">
                Quẻ số {item.hex.kingWen} · {item.upper.symbol} trên {item.lower.symbol} dưới
              </div>
              <div className="mt-3 w-full space-y-1 border-t border-border pt-2.5 text-left text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Thượng: {item.upper.name}</span>
                  <span className="font-semibold text-foreground">{item.upper.napQuaiLabel}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Hạ: {item.lower.name}</span>
                  <span className="font-semibold text-foreground">{item.lower.napQuaiLabel}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-primary/25">
        <CardHeader className="border-b border-border bg-muted/40 pb-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle>Kết quả cho việc hỏi</CardTitle>
            <span className={cn("rounded-full border px-3 py-0.5 text-xs font-semibold", verdictColor)}>
              {analysis.verdictBadge}
            </span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-4 text-sm leading-relaxed">
          <div className="space-y-2 rounded-xl border border-primary/20 bg-primary/5 p-4 text-xs sm:text-sm">
            <p><strong>Hình tướng sự việc</strong> — {analysis.hinhTuong}</p>
            <p><strong>Bản chất sự việc</strong> — {analysis.banChat}</p>
            <p><strong>Diễn biến</strong> — {analysis.dienBien}</p>
            <p><strong>Diễn tiến cuối cùng</strong> — {analysis.dienTienCuoi}</p>
            <p><strong>Tổng hợp</strong> — {analysis.tongHop}</p>
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50/70 p-4 text-xs sm:text-sm">
            <div className="text-[11px] font-bold uppercase tracking-wide text-amber-900">
              Diễn biến — Hào động {analysis.movingHaoText.name}
            </div>
            <p className="mt-1 font-medium text-foreground">
              “{analysis.movingHaoText.name}: {analysis.movingHaoText.hanViet}” — {analysis.movingHaoText.meaning}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-muted/40 p-4 text-xs sm:text-sm">
            <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
              Diễn tiến cuối cùng — Quẻ Biến: {result.changedHexagram.name}
            </div>
            <p className="mt-1 text-foreground/90">{analysis.scriptureChanged.luanLacViet}</p>
          </div>

          <div className="rounded-xl border border-border bg-background/70 p-4 text-xs">
            <div className="font-bold uppercase tracking-wide text-muted-foreground">
              Ứng quẻ vào việc của mình
            </div>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-foreground/90">
              <li><strong>Chính {result.mainHexagram.name}</strong> — hình tướng: có khớp cảnh việc đang bày ra trước mắt?</li>
              <li><strong>Hỗ {result.nuclearHexagram.name}</strong> — bản chất: có đúng cái đang ngầm chi phối bên trong?</li>
              <li><strong>Biến {result.changedHexagram.name}</strong> — diễn tiến cuối: có phải hướng việc đang đi tới?</li>
            </ul>
          </div>

          <TrigramOmenTable
            externalOmen={externalOmen}
            omenMatches={analysis.omenMatches}
            presentTrigrams={presentTrigrams}
          />
        </CardContent>
      </Card>

      <div className="rounded-xl border border-border bg-card">
        <button
          type="button"
          onClick={() => setDetailOpen((prev) => !prev)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3.5 text-left transition-colors hover:bg-muted/40 cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-primary" />
            <span className="font-serif text-sm font-semibold text-foreground">
              Luận chi tiết theo Ngũ hành nạp quái Lạc Việt (dành cho người nghiên cứu)
            </span>
          </div>
          {detailOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>

        {detailOpen && (
          <div className="space-y-3 border-t border-border px-4 py-4 text-xs leading-relaxed sm:text-sm">
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-3.5">
              <div className="font-serif font-bold text-primary">
                Luận Lạc Việt cho quẻ {result.mainHexagram.name}
              </div>
              <p className="mt-1 text-foreground/90">{analysis.scriptureMain.luanLacViet}</p>
              <p className="mt-2 text-foreground/90">
                <strong>Xét đức quẻ &amp; thăng giáng Âm Dương:</strong> {analysis.ducQueThangGiang}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-border p-3">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase text-muted-foreground">
                    Tương tác Thượng · Hạ quái
                  </span>
                  <Badge variant="outline">{analysis.tuongTacBadge}</Badge>
                </div>
                <p>{analysis.tuongTacThuongHa}</p>
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="mb-1 text-[11px] font-bold uppercase text-muted-foreground">
                  Đẳng Âm–Dương · Khắc sát
                </div>
                <p>{analysis.dangAmDuongKhacSat}</p>
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="mb-1 text-[11px] font-bold uppercase text-muted-foreground">
                  Hào Đắc Chính &amp; Hào Động
                </div>
                <p>
                  Đắc chính: <strong>{analysis.dacChinhLines.join(", ") || "Không"}</strong> · Thất chính:{" "}
                  <strong>{analysis.thatChinhLines.join(", ") || "Không"}</strong>.
                </p>
                <p className="mt-1">
                  Hào <strong>{analysis.movingLineName}</strong> động: {analysis.movingLineShiftText}.
                </p>
              </div>

              <div className="rounded-lg border border-border p-3">
                <div className="mb-1 text-[11px] font-bold uppercase text-muted-foreground">
                  Mùa Vượng (Lệnh tháng)
                </div>
                <p>{analysis.muaVuongText}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <IChingScripturePanel
        hexagramName={result.mainHexagram.name}
        scripture={analysis.scriptureMain}
        movingLines={[result.movingLine]}
      />
    </div>
  );
}
