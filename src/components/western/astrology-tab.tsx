"use client";

import { useMemo, useState } from "react";
import { Heart, Moon, Sun, Sunrise } from "lucide-react";
import { getRatingBadgeClass } from "@/components/age/pair-detail-card";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { VIETNAM_CITIES, ZODIAC_SIGNS } from "@/data/astrology-data";
import {
  calculateAstrologyChart,
  calculateSynastry,
} from "@/lib/western/astrology-engine";
import { cn } from "@/lib/utils";
import type { AstrologyChartResult } from "@/types/western";

function ZodiacWheelSvg({ chart }: { chart: AstrologyChartResult }) {
  const cx = 110;
  const cy = 110;
  const outerR = 96;
  const innerR = 64;

  const angleFor = (signIdx: number, deg: number) =>
    ((signIdx * 30 + deg - 90) * Math.PI) / 180;

  const markers = [
    {
      label: "☉",
      title: "Mặt Trời",
      ang: angleFor(chart.sunSign.index, chart.sunDegree),
      color: "#d97706",
    },
    {
      label: "☽",
      title: "Mặt Trăng",
      ang: angleFor(chart.moonSign.index, chart.moonDegree),
      color: "#2d6436",
    },
    {
      label: "↑",
      title: "Cung Mọc",
      ang: angleFor(chart.ascendantSign.index, chart.ascendantDegree),
      color: "#15803d",
    },
  ];

  return (
    <svg viewBox="0 0 220 220" className="mx-auto h-52 w-52">
      <circle
        cx={cx}
        cy={cy}
        r={outerR}
        fill="#f8fbff"
        stroke="#2d6436"
        strokeWidth="1.5"
      />
      <circle
        cx={cx}
        cy={cy}
        r={innerR}
        fill="#ffffff"
        stroke="#cddbeb"
        strokeWidth="1"
      />

      {ZODIAC_SIGNS.map((sign) => {
        const startAng = ((sign.index * 30 - 90) * Math.PI) / 180;
        const midAng = (((sign.index * 30 + 15) - 90) * Math.PI) / 180;
        const x1 = cx + innerR * Math.cos(startAng);
        const y1 = cy + innerR * Math.sin(startAng);
        const x2 = cx + outerR * Math.cos(startAng);
        const y2 = cy + outerR * Math.sin(startAng);
        const lx = cx + ((innerR + outerR) / 2) * Math.cos(midAng);
        const ly = cy + ((innerR + outerR) / 2) * Math.sin(midAng);

        const isHighlighted =
          sign.id === chart.sunSign.id ||
          sign.id === chart.moonSign.id ||
          sign.id === chart.ascendantSign.id;

        return (
          <g key={sign.id}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#cddbeb"
              strokeWidth="0.9"
            />
            <text
              x={lx}
              y={ly + 4}
              textAnchor="middle"
              className={cn(
                "text-[12px]",
                isHighlighted ? "fill-primary font-bold" : "fill-slate-500"
              )}
            >
              {sign.symbol}
            </text>
          </g>
        );
      })}

      {markers.map((m, idx) => {
        const r = innerR - 14 - idx * 14;
        const mx = cx + r * Math.cos(m.ang);
        const my = cy + r * Math.sin(m.ang);
        return (
          <g key={m.title}>
            <circle cx={mx} cy={my} r="8" fill={m.color} />
            <text
              x={mx}
              y={my + 3.5}
              textAnchor="middle"
              className="fill-white text-[9px] font-bold"
            >
              {m.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function AstrologyTab() {
  const [subMode, setSubMode] = useState<"chart" | "synastry">("chart");
  const [birthDate, setBirthDate] = useState<string>("1982-10-07");
  const [birthTime, setBirthTime] = useState<string>("10:30");
  const [cityId, setCityId] = useState<string>("hanoi");

  const [partnerDate, setPartnerDate] = useState<string>("1992-09-20");
  const [partnerTime, setPartnerTime] = useState<string>("14:00");
  const [partnerCityId, setPartnerCityId] = useState<string>("hanoi");

  const chartA = useMemo(
    () => calculateAstrologyChart({ birthDate, birthTime, cityId }),
    [birthDate, birthTime, cityId]
  );

  const chartB = useMemo(
    () =>
      subMode === "synastry"
        ? calculateAstrologyChart({
            birthDate: partnerDate,
            birthTime: partnerTime,
            cityId: partnerCityId,
          })
        : null,
    [subMode, partnerDate, partnerTime, partnerCityId]
  );

  const synastry = useMemo(
    () => (chartA && chartB ? calculateSynastry(chartA, chartB) : null),
    [chartA, chartB]
  );

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Lập bộ ba trụ cột Chiêm Tinh Phương Tây (Mặt Trời · Mặt Trăng · Cung Mọc) theo kinh độ thiên văn chuẩn múi giờ Việt Nam (UTC+7), hoặc xem độ tương hợp (Synastry) giữa 2 người."
        steps="Chọn chế độ «Bản Đồ Sao Cá Nhân» hoặc «Tương Hợp 2 Người» → nhập Ngày sinh, Giờ sinh và khu vực sinh tại Việt Nam."
        goodResult="Hiểu rõ 3 lớp tính cách: Mặt Trời (bản ngã cốt lõi), Mặt Trăng (nhu cầu cảm xúc) và Cung Mọc (ấn tượng bên ngoài). Khi xem tương hợp, từ 65/100 trở lên là rất hòa hợp."
      />

      <div className="inline-flex rounded-xl border border-border bg-card p-1">
        <Button
          type="button"
          size="sm"
          variant={subMode === "chart" ? "default" : "ghost"}
          onClick={() => setSubMode("chart")}
        >
          <Sun className="h-4 w-4" />
          Bản Đồ Sao Cá Nhân (Big Three)
        </Button>
        <Button
          type="button"
          size="sm"
          variant={subMode === "synastry" ? "default" : "ghost"}
          onClick={() => setSubMode("synastry")}
        >
          <Heart className="h-4 w-4" />
          Tương Hợp 2 Người (Synastry)
        </Button>
      </div>

      {/* Form nhập liệu */}
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground">
                {subMode === "synastry" ? "Người 1 · Ngày sinh" : "Ngày sinh Dương lịch"}
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">
                Giờ sinh (UTC+7)
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">
                Khu vực sinh (tính Cung Mọc)
              </label>
              <select
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
              >
                {VIETNAM_CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {subMode === "synastry" && (
            <div className="grid gap-3 border-t border-border pt-4 sm:grid-cols-3">
              <div>
                <label className="text-xs font-semibold text-foreground">
                  Người 2 · Ngày sinh
                </label>
                <input
                  type="date"
                  value={partnerDate}
                  onChange={(e) => setPartnerDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground">
                  Giờ sinh (UTC+7)
                </label>
                <input
                  type="time"
                  value={partnerTime}
                  onChange={(e) => setPartnerTime(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground">
                  Khu vực sinh
                </label>
                <select
                  value={partnerCityId}
                  onChange={(e) => setPartnerCityId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
                >
                  {VIETNAM_CITIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Kết quả Cá nhân */}
      {subMode === "chart" && chartA && (
        <div className="space-y-4">
          <Card className="border-primary/25 bg-primary/[0.02]">
            <CardContent className="grid items-center gap-6 p-5 md:grid-cols-12">
              <div className="md:col-span-4">
                <ZodiacWheelSvg chart={chartA} />
                <div className="mt-2 flex justify-center gap-3 text-[11px] font-medium">
                  <span className="text-amber-700">☉ Mặt Trời</span>
                  <span className="text-primary">☽ Mặt Trăng</span>
                  <span className="text-emerald-700">↑ Cung Mọc</span>
                </div>
              </div>
              <div className="space-y-3 md:col-span-8">
                <p className="text-sm leading-relaxed text-foreground">
                  {chartA.bigThreeSynthesis}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-3 text-xs">
                  <div className="rounded-lg border border-amber-200 bg-amber-50/60 p-3">
                    <div className="flex items-center gap-1 font-semibold text-amber-900">
                      <Sun className="h-3.5 w-3.5" /> Mặt Trời (Sun)
                    </div>
                    <div className="mt-1 font-serif text-base font-bold text-foreground">
                      {chartA.sunSign.symbol} {chartA.sunSign.nameVi}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {chartA.sunDegree}° · {chartA.sunSign.element} ·{" "}
                      {chartA.sunSign.ruler}
                    </div>
                  </div>
                  <div className="rounded-lg border border-sky-200 bg-sky-50/60 p-3">
                    <div className="flex items-center gap-1 font-semibold text-primary">
                      <Moon className="h-3.5 w-3.5" /> Mặt Trăng (Moon)
                    </div>
                    <div className="mt-1 font-serif text-base font-bold text-foreground">
                      {chartA.moonSign.symbol} {chartA.moonSign.nameVi}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {chartA.moonDegree}° · {chartA.moonSign.element}
                    </div>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3">
                    <div className="flex items-center gap-1 font-semibold text-emerald-800">
                      <Sunrise className="h-3.5 w-3.5" /> Cung Mọc (ASC)
                    </div>
                    <div className="mt-1 font-serif text-base font-bold text-foreground">
                      {chartA.ascendantSign.symbol} {chartA.ascendantSign.nameVi}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {chartA.ascendantDegree}° · {chartA.ascendantSign.element}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3 text-xs leading-relaxed">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  ☉ Bản Ngã (Mặt Trời {chartA.sunSign.nameVi})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-muted-foreground">
                <p>{chartA.sunSign.sunSummary}</p>
                <p>
                  <strong className="text-foreground">Thế mạnh:</strong>{" "}
                  {chartA.sunSign.strengths}
                </p>
                <p>
                  <strong className="text-foreground">Sự nghiệp &amp; Tình cảm:</strong>{" "}
                  {chartA.sunSign.careerLove}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  ☽ Nội Tâm (Mặt Trăng {chartA.moonSign.nameVi})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-muted-foreground">
                <p>{chartA.moonSign.moonSummary}</p>
                <p>
                  <strong className="text-foreground">Cần lưu ý:</strong>{" "}
                  {chartA.moonSign.weaknesses}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">
                  ↑ Phong Thái (Cung Mọc {chartA.ascendantSign.nameVi})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-muted-foreground">
                <p>{chartA.ascendantSign.ascendantSummary}</p>
                <p>
                  <strong className="text-foreground">Phẩm chất:</strong>{" "}
                  {chartA.ascendantSign.modality} · Hành tinh chủ quản:{" "}
                  {chartA.ascendantSign.ruler}.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {/* Kết quả Tương Hợp 2 Người */}
      {subMode === "synastry" && synastry && (
        <Card className="border-primary/25 bg-primary/[0.03]">
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Độ Tương Hợp Chiêm Tinh (Synastry)
                </div>
                <div className="mt-1 font-serif text-xl font-bold text-foreground">
                  {synastry.personA.sunSign.symbol}{" "}
                  {synastry.personA.sunSign.nameVi} &amp;{" "}
                  {synastry.personB.sunSign.symbol}{" "}
                  {synastry.personB.sunSign.nameVi}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-3xl font-bold text-foreground">
                  {synastry.score}/100
                </span>
                <Badge
                  className={cn("text-xs", getRatingBadgeClass(synastry.rating))}
                >
                  {synastry.rating}
                </Badge>
              </div>
            </div>
            <p className="text-sm text-foreground">{synastry.summary}</p>
            <p className="rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground">
              <strong className="text-primary">Lời khuyên:</strong>{" "}
              {synastry.advice}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
