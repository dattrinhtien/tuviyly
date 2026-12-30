"use client";

import { useMemo, useState } from "react";
import { Compass, Sparkles, TrendingUp } from "lucide-react";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { YearInput } from "@/components/age/year-input";
import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { NUMEROLOGY_MEANINGS } from "@/data/numerology-data";
import { calculateNumerology } from "@/lib/western/numerology-engine";
import { cn } from "@/lib/utils";

/** Thứ tự hiển thị chuẩn của Biểu đồ Ngày sinh Pythagoras 3×3 */
const PYTHAGORAS_GRID_LAYOUT = [
  [3, 6, 9],
  [2, 5, 8],
  [1, 4, 7],
] as const;

export function NumerologyTab() {
  const [fullName, setFullName] = useState<string>("Nguyễn Văn An");
  const [birthDate, setBirthDate] = useState<string>("1982-10-07");
  const [targetYear, setTargetYear] = useState<number>(2026);

  const result = useMemo(
    () => calculateNumerology({ fullName, birthDate, targetYear }),
    [fullName, birthDate, targetYear]
  );

  const lifePathMeta = result ? NUMEROLOGY_MEANINGS[result.lifePath] : null;

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Khám phá bản đồ tính cách, sứ mệnh, khát khao nội tâm, 4 giai đoạn đỉnh cao cuộc đời và xu thế Năm Cá Nhân theo hệ thống Thần Số Học Pythagoras."
        steps="Nhập Họ và tên tiếng Việt đầy đủ (hệ thống tự bỏ dấu chuẩn Pythagoras) → chọn Ngày sinh Dương lịch và Năm muốn xem vận trình."
        goodResult="Không có con số nào «xấu» — quan trọng là hiểu đúng điểm mạnh của Số Đường Đời, bồi đắp các trục số còn trống và hành động thuận theo nhịp Năm Cá Nhân."
      />

      {/* Form nhập liệu */}
      <Card>
        <CardContent className="grid gap-3 p-5 sm:grid-cols-3">
          <div className="sm:col-span-1">
            <label className="text-xs font-semibold text-foreground">
              Họ và tên (có dấu tiếng Việt)
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="VD: Nguyễn Văn An"
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground">
              Ngày sinh Dương lịch
            </label>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground">
              Năm xem vận (Năm Cá Nhân)
            </label>
            <YearInput
              value={targetYear}
              onChange={setTargetYear}
              min={1950}
              max={2090}
              className="mt-1"
              ariaLabel="Năm xem vận cá nhân"
            />
          </div>
        </CardContent>
      </Card>

      {result && lifePathMeta && (
        <div className="space-y-6">
          {/* 6 Chỉ số cốt lõi */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Đường Đời", val: result.lifePath, highlight: true },
              { label: "Sứ Mệnh", val: result.expression, highlight: false },
              { label: "Linh Hồn", val: result.soulUrge, highlight: false },
              { label: "Nhân Cách", val: result.personality, highlight: false },
              { label: "Ngày Sinh", val: result.birthdayNumber, highlight: false },
              {
                label: `Năm Cá Nhân ${result.personalYearTarget}`,
                val: result.personalYear,
                highlight: false,
              },
            ].map((item) => (
              <Card
                key={item.label}
                className={cn(
                  "text-center",
                  item.highlight &&
                    "border-primary bg-gradient-to-b from-primary/10 to-card"
                )}
              >
                <CardContent className="p-3.5">
                  <div className="text-[11px] font-semibold text-muted-foreground">
                    {item.label}
                  </div>
                  <div
                    className={cn(
                      "mt-1 font-serif text-3xl font-bold",
                      item.highlight ? "text-primary" : "text-foreground"
                    )}
                  >
                    {item.val}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Luận giải Số Đường Đời & Năm Cá Nhân */}
          <Card className="border-primary/25 bg-primary/[0.02]">
            <CardContent className="space-y-3 p-5 text-xs leading-relaxed">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-primary">
                    Chỉ Số Đường Đời (Life Path #{result.lifePath})
                  </div>
                  <h2 className="font-serif text-xl font-bold text-foreground">
                    {lifePathMeta.title}
                  </h2>
                </div>
                <div className="flex flex-wrap gap-1">
                  {lifePathMeta.keywords.map((kw) => (
                    <Badge key={kw} className="text-[11px]">
                      {kw}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-border bg-card p-3">
                  <strong className="text-emerald-800">Điểm mạnh nổi bật:</strong>{" "}
                  <span className="text-muted-foreground">
                    {lifePathMeta.strengths}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <strong className="text-amber-900">Thử thách cần lưu ý:</strong>{" "}
                  <span className="text-muted-foreground">
                    {lifePathMeta.challenges}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <strong className="text-primary">Nghề nghiệp phù hợp:</strong>{" "}
                  <span className="text-muted-foreground">
                    {lifePathMeta.career}
                  </span>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <strong className="text-primary">Lời khuyên phát triển:</strong>{" "}
                  <span className="text-muted-foreground">
                    {lifePathMeta.advice}
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-950">
                <div className="flex items-center gap-1.5 font-semibold">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-700" />
                  Vận trình Năm Cá Nhân {result.personalYearTarget} (Số{" "}
                  {result.personalYear}):
                </div>
                <p className="mt-1">{result.personalYearMeaning}</p>
              </div>
            </CardContent>
          </Card>

          {/* Biểu đồ Ngày sinh 3×3 Pythagoras & Mũi tên tính cách */}
          <div className="grid gap-4 lg:grid-cols-12">
            <Card className="lg:col-span-5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Compass className="h-4 w-4 text-primary" />
                  Biểu Đồ Ngày Sinh Pythagoras
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  {PYTHAGORAS_GRID_LAYOUT.flat().map((digit) => {
                    const cnt = result.gridCounts[digit] ?? 0;
                    const display = cnt > 0 ? String(digit).repeat(cnt) : "—";
                    return (
                      <div
                        key={digit}
                        className={cn(
                          "flex h-16 flex-col items-center justify-center rounded-xl border",
                          cnt > 0
                            ? "border-primary/40 bg-primary/10 text-primary"
                            : "border-dashed border-border bg-muted/30 text-muted-foreground"
                        )}
                      >
                        <span className="text-[10px] opacity-70">Ô {digit}</span>
                        <span className="font-mono text-lg font-bold tracking-wider">
                          {display}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <p className="text-[11px] text-muted-foreground">
                  Hàng trên (3–6–9): Trí tuệ · Hàng giữa (2–5–8): Tinh thần ·
                  Hàng dưới (1–4–7): Thể chất / Thực tế.
                </p>
              </CardContent>
            </Card>

            <Card className="lg:col-span-7">
              <CardHeader>
                <CardTitle className="text-base">
                  Các Mũi Tên Tính Cách ({result.arrows.length} trục nổi bật)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 text-xs">
                {result.arrows.length === 0 ? (
                  <p className="text-muted-foreground">
                    Biểu đồ ngày sinh phân bổ hài hòa, không hình thành trục trống
                    hay mũi tên cực đoan.
                  </p>
                ) : (
                  result.arrows.map((arrow) => (
                    <div
                      key={arrow.id}
                      className={cn(
                        "rounded-lg border p-3",
                        arrow.type === "strength"
                          ? "border-emerald-200 bg-emerald-50/60"
                          : "border-amber-200 bg-amber-50/60"
                      )}
                    >
                      <div className="font-semibold text-foreground">
                        {arrow.name}
                      </div>
                      <p className="mt-0.5 text-muted-foreground">
                        {arrow.description}
                      </p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* 4 Đỉnh cao & 4 Thử thách */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <TrendingUp className="h-4 w-4 text-primary" />4 Chu Kỳ Đỉnh Cao
                &amp; Thử Thách Cuộc Đời
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
              {result.pinnacles.map((p) => (
                <div
                  key={p.cycle}
                  className="rounded-xl border border-border bg-muted/20 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-primary">
                      Đỉnh cao {p.cycle}
                    </span>
                    <Badge variant="outline" className="text-[10px]">
                      {p.ageRange}
                    </Badge>
                  </div>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="font-serif text-2xl font-bold text-foreground">
                      Số {p.pinnacleNumber}
                    </span>
                    <span className="text-[11px] text-muted-foreground">
                      Thử thách: <strong>{p.challengeNumber}</strong>
                    </span>
                  </div>
                  <p className="mt-1.5 text-muted-foreground">{p.meaning}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
