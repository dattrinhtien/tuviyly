"use client";

import { Badge, Card, CardContent } from "@/components/ui/primitives";
import {
  getRatingBadgeClass,
  getScoreBarClass,
} from "@/components/age/pair-detail-card";
import { cn } from "@/lib/utils";
import type { FiveElement } from "@/types/age";
import type { NumberAnalysisResult } from "@/types/number-divination";

const ELEMENT_STYLES: Record<
  FiveElement,
  { bar: string; badge: string; nums: string }
> = {
  Thủy: { bar: "bg-sky-600", badge: "text-sky-700", nums: "1 · 6" },
  Hỏa: { bar: "bg-rose-600", badge: "text-rose-700", nums: "2 · 7" },
  Mộc: { bar: "bg-emerald-600", badge: "text-emerald-700", nums: "3 · 8" },
  Kim: { bar: "bg-amber-500", badge: "text-amber-700", nums: "4 · 9" },
  Thổ: { bar: "bg-stone-500", badge: "text-stone-700", nums: "5 · 0" },
};

const ELEMENT_ORDER: readonly FiveElement[] = [
  "Thủy",
  "Hỏa",
  "Mộc",
  "Kim",
  "Thổ",
];

function getRingStrokeColor(score: number): string {
  if (score >= 80) return "#059669"; // emerald-600
  if (score >= 65) return "#0d9488"; // teal-600
  if (score >= 45) return "#d97706"; // amber-600
  if (score >= 30) return "#ea580c"; // orange-600
  return "#e11d48"; // rose-600
}

interface ScoreChartsProps {
  result: NumberAnalysisResult;
}

export function ScoreCharts({ result }: ScoreChartsProps) {
  const layers = [
    {
      label: "Mai Hoa & Thể–Dụng",
      shortLabel: "Mai Hoa",
      weight: "30%",
      score: result.layer1MaiHoa.score,
    },
    {
      label: "Bát Môn – Lục Nhâm",
      shortLabel: "Độn Toán",
      weight: "25%",
      score: result.layer2DonToan.score,
    },
    {
      label: "Bát Cực Linh Số",
      shortLabel: "Bát Cực",
      weight: "25%",
      score: result.layer3BatCuc.score,
    },
    {
      label: "Âm Dương & Hà Đồ",
      shortLabel: "Hà Đồ",
      weight: "20%",
      score: result.layer4YinYangHaDo.score,
    },
  ];

  // Radial gauge SVG params
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (result.totalScore / 100) * circumference;

  // 4-axis Radar SVG params (center 90, 90; max radius 62)
  const cx = 90;
  const cy = 90;
  const maxR = 62;
  const radarPoints = [
    [cx, cy - (layers[0].score / 100) * maxR], // Top: Mai Hoa
    [cx + (layers[1].score / 100) * maxR, cy], // Right: Độn Toán
    [cx, cy + (layers[2].score / 100) * maxR], // Bottom: Bát Cực
    [cx - (layers[3].score / 100) * maxR, cy], // Left: Hà Đồ
  ]
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");

  const maxElCount = Math.max(
    1,
    ...ELEMENT_ORDER.map((el) => result.layer4YinYangHaDo.elementCounts[el])
  );

  return (
    <Card className="border-primary/25 bg-primary/[0.02]">
      <CardContent className="space-y-5 p-5">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          {/* Vòng tròn điểm tổng 0–100 */}
          <div className="flex flex-col items-center justify-center lg:col-span-3">
            <div className="relative flex h-32 w-32 items-center justify-center">
              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 128 128">
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-muted"
                />
                <circle
                  cx="64"
                  cy="64"
                  r={radius}
                  fill="none"
                  stroke={getRingStrokeColor(result.totalScore)}
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif text-3xl font-bold text-foreground">
                  {result.totalScore}
                </span>
                <span className="text-[11px] text-muted-foreground">/ 100</span>
              </div>
            </div>
            <Badge
              className={cn("mt-2 text-xs", getRatingBadgeClass(result.rating))}
            >
              {result.rating}
            </Badge>
            <span className="mt-1 text-[11px] text-muted-foreground">
              {result.school === "lac-viet"
                ? "Hệ Lạc Việt (NVTA)"
                : "Hệ Phổ Biến (Truyền Thống)"}
            </span>
          </div>

          {/* Biểu đồ Radar 4 trục */}
          <div className="flex flex-col items-center justify-center lg:col-span-4">
            <svg viewBox="0 0 180 180" className="h-44 w-44">
              {[0.25, 0.5, 0.75, 1].map((step) => {
                const r = maxR * step;
                const pts = `${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`;
                return (
                  <polygon
                    key={step}
                    points={pts}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    className="text-border"
                  />
                );
              })}
              <line
                x1={cx}
                y1={cy - maxR}
                x2={cx}
                y2={cy + maxR}
                stroke="currentColor"
                strokeWidth="0.8"
                className="text-border"
              />
              <line
                x1={cx - maxR}
                y1={cy}
                x2={cx + maxR}
                y2={cy}
                stroke="currentColor"
                strokeWidth="0.8"
                className="text-border"
              />
              <polygon
                points={radarPoints}
                fill="rgba(20, 86, 184, 0.20)"
                stroke="#2d6436"
                strokeWidth="2"
              />
              <text
                x={cx}
                y="16"
                textAnchor="middle"
                className="fill-foreground text-[9px] font-semibold"
              >
                Mai Hoa ({layers[0].score})
              </text>
              <text
                x="176"
                y={cy + 3}
                textAnchor="end"
                className="fill-foreground text-[9px] font-semibold"
              >
                Độn Toán ({layers[1].score})
              </text>
              <text
                x={cx}
                y="172"
                textAnchor="middle"
                className="fill-foreground text-[9px] font-semibold"
              >
                Bát Cực ({layers[2].score})
              </text>
              <text
                x="4"
                y={cy + 3}
                textAnchor="start"
                className="fill-foreground text-[9px] font-semibold"
              >
                Hà Đồ ({layers[3].score})
              </text>
            </svg>
          </div>

          {/* 4 thanh tiến độ theo tỷ trọng */}
          <div className="space-y-3 lg:col-span-5">
            {layers.map((layer) => (
              <div key={layer.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-foreground">
                    {layer.label}{" "}
                    <span className="text-muted-foreground">
                      ({layer.weight})
                    </span>
                  </span>
                  <span className="font-bold text-foreground">
                    {layer.score}/100
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      getScoreBarClass(layer.score)
                    )}
                    style={{ width: `${layer.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Biểu đồ phân bổ Ngũ hành Hà Đồ (5 cột) */}
        <div className="rounded-xl border border-border bg-card p-3.5">
          <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-foreground">
              Phân Bổ Ngũ Hành Độ Số Hà Đồ ({result.digits.length} chữ số)
            </span>
            <span className="text-muted-foreground">
              Dương (Lẻ):{" "}
              <strong className="text-foreground">
                {result.layer4YinYangHaDo.oddCount}
              </strong>{" "}
              · Âm (Chẵn):{" "}
              <strong className="text-foreground">
                {result.layer4YinYangHaDo.evenCount}
              </strong>{" "}
              — {result.layer4YinYangHaDo.balanceLabel}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {ELEMENT_ORDER.map((el) => {
              const cnt = result.layer4YinYangHaDo.elementCounts[el];
              const pct = Math.round((cnt / maxElCount) * 100);
              const style = ELEMENT_STYLES[el];
              return (
                <div
                  key={el}
                  className="flex flex-col items-center rounded-lg border border-border/70 bg-muted/20 p-2"
                >
                  <div className="flex h-16 w-full items-end justify-center">
                    <div
                      className={cn(
                        "w-6 rounded-t-md transition-all",
                        cnt > 0 ? style.bar : "bg-muted"
                      )}
                      style={{ height: `${Math.max(10, pct)}%` }}
                    />
                  </div>
                  <div className={cn("mt-1.5 text-xs font-bold", style.badge)}>
                    {el} ({cnt})
                  </div>
                  <div className="text-[10px] text-muted-foreground">
                    Số {style.nums}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nhận định nhanh */}
        <div className="rounded-xl border border-primary/20 bg-card p-3.5 text-xs leading-relaxed text-foreground">
          <strong className="text-primary">Tổng luận nhanh:</strong>{" "}
          {result.advice}
        </div>
      </CardContent>
    </Card>
  );
}
