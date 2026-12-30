"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarCheck2,
  CalendarSearch,
  Clock,
  Compass,
  Sparkles,
} from "lucide-react";
import { getRatingBadgeClass } from "@/components/age/pair-detail-card";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { ModuleAiChatPanel } from "@/components/shared/module-ai-chat-panel";
import { SaveJournalButton } from "@/components/shared/save-journal-button";
import { YearInput } from "@/components/age/year-input";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { EVENT_TYPE_OPTIONS } from "@/data/trach-nhat-tables";
import {
  analyzeTrachNhatDay,
  scanBestDays,
} from "@/lib/trach-nhat/trach-nhat-engine";
import { cn } from "@/lib/utils";
import type { DivinationSchool, Gender } from "@/types/age";
import type { TrachNhatEventType } from "@/types/trach-nhat";

export function TrachNhatWorkspace() {
  const [tab, setTab] = useState<"day" | "scan">("day");
  const [school, setSchool] = useState<DivinationSchool>("lac-viet");
  const [solarDate, setSolarDate] = useState<string>("2026-01-01");
  const [eventType, setEventType] = useState<TrachNhatEventType>("general");
  const [scanDays, setScanDays] = useState<number>(30);
  const [useOwner, setUseOwner] = useState<boolean>(false);
  const [ownerYear, setOwnerYear] = useState<number>(1982);
  const [ownerGender, setOwnerGender] = useState<Gender>("Nam");

  useEffect(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    setSolarDate(`${y}-${m}-${d}`);
  }, []);

  const dayResult = useMemo(
    () =>
      analyzeTrachNhatDay({
        solarDate,
        eventType,
        school,
        ownerYear: useOwner ? ownerYear : null,
        ownerGender,
      }),
    [solarDate, eventType, school, useOwner, ownerYear, ownerGender]
  );

  const scannedList = useMemo(
    () =>
      tab === "scan"
        ? scanBestDays({
            startDate: solarDate,
            daysCount: scanDays,
            eventType,
            school,
            ownerYear: useOwner ? ownerYear : null,
            ownerGender,
          })
        : [],
    [tab, solarDate, scanDays, eventType, school, useOwner, ownerYear, ownerGender]
  );

  return (
    <div className="space-y-6">
      {/* Thanh Tab + Chọn Hệ Phái */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-border bg-card p-1">
          <Button
            type="button"
            size="sm"
            variant={tab === "day" ? "default" : "ghost"}
            onClick={() => setTab("day")}
          >
            <CalendarCheck2 className="h-4 w-4" />
            Xem Chi Tiết 1 Ngày
          </Button>
          <Button
            type="button"
            size="sm"
            variant={tab === "scan" ? "default" : "ghost"}
            onClick={() => setTab("scan")}
          >
            <CalendarSearch className="h-4 w-4" />
            Quét Lọc Ngày Đẹp
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {dayResult && (
            <SaveJournalButton
              methodId="trach-nhat"
              methodName={`Trạch Nhật (${school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Truyền Thống"})`}
              question={`Xem ngày ${dayResult.eventLabel}`}
              solarLabel={`${dayResult.solarDate} (${dayResult.weekdayLabel})`}
              lunarLabel={`ÂL ${dayResult.lunarDay}/${dayResult.lunarMonth}/${dayResult.lunarYear} · ${dayResult.dayCanChi}`}
              resultTitle={`${dayResult.score}/100 (${dayResult.rating}) · ${dayResult.eventFitTier}`}
              resultSummary={`Trực ${dayResult.truc.name} · Sao ${dayResult.mansion.name} · Nạp âm ${dayResult.dayNapAmName}${dayResult.taboos.length ? ` · Kỵ: ${dayResult.taboos.join(", ")}` : ""}`}
            />
          )}
          <div className="inline-flex rounded-xl border border-primary/25 bg-primary/[0.04] p-1">
          <Button
            type="button"
            size="sm"
            variant={school === "lac-viet" ? "default" : "ghost"}
            onClick={() => setSchool("lac-viet")}
          >
            Hệ Lạc Việt (NVTA)
          </Button>
          <Button
            type="button"
            size="sm"
            variant={school === "pho-bien" ? "default" : "ghost"}
            onClick={() => setSchool("pho-bien")}
          >
            Hệ Truyền Thống
          </Button>
        </div>
        </div>
      </div>

      {/* Hướng dẫn riêng cho từng chế độ: Xem 1 Ngày vs Quét Lọc Ngày Đẹp */}
      {tab === "day" ? (
        <TabGuideBox
          title="Trạch Nhật · Xem Chi Tiết 1 Ngày"
          purpose="Kiểm tra kỹ mức độ cát hung của một ngày cụ thể đã dự định (12 Trực, 28 Sao, ngày Hoàng/Hắc Đạo, 12 khung giờ tốt xấu, hướng Hỷ/Tài Thần và ngày đại kỵ)."
          steps="Chọn Hệ Lạc Việt hoặc Hệ Truyền Thống → chọn Ngày Dương lịch và Mục đích công việc → bật «Đối chiếu tuổi gia chủ» để kiểm tra xung/hợp tuổi."
          goodResult="Điểm từ 65/100 trở lên (Cát / Đại Cát), nhãn «Rất hợp» hoặc «Dùng được», không phạm ngày đại kỵ và thực hiện vào khung Giờ Hoàng Đạo tô xanh."
        />
      ) : (
        <TabGuideBox
          title="Trạch Nhật · Quét Lọc Ngày Đẹp"
          purpose="Tự động chấm điểm hàng loạt 14–60 ngày liên tiếp để tìm nhanh Top ngày tốt nhất mà không cần dò thủ công từng ngày."
          steps="Chọn Ngày bắt đầu quét, Mục đích công việc và khoảng thời gian (14 / 30 / 60 ngày) → bật «Đối chiếu tuổi gia chủ» → bấm «Chi tiết» ở ngày ưng ý để xem giờ đẹp."
          goodResult="Ưu tiên 3 dòng đầu tiên được tô xanh (điểm ≥ 72–80/100, không có ngày kỵ, không xung tuổi gia chủ)."
        />
      )}

      {/* Bộ lọc đầu vào */}
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground">
                {tab === "day" ? "Chọn ngày Dương lịch" : "Quét bắt đầu từ ngày"}
              </label>
              <input
                type="date"
                value={solarDate}
                onChange={(e) => setSolarDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">
                Mục đích / Việc cần xem
              </label>
              <select
                value={eventType}
                onChange={(e) =>
                  setEventType(e.target.value as TrachNhatEventType)
                }
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
              >
                {EVENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {tab === "scan" && (
              <div>
                <label className="text-xs font-semibold text-foreground">
                  Khoảng thời gian quét
                </label>
                <select
                  value={scanDays}
                  onChange={(e) => setScanDays(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
                >
                  <option value={14}>14 ngày tới</option>
                  <option value={30}>30 ngày tới</option>
                  <option value={60}>60 ngày tới</option>
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/20 p-3">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-foreground">
              <input
                type="checkbox"
                checked={useOwner}
                onChange={(e) => setUseOwner(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              Đối chiếu tuổi gia chủ (tránh xung tuổi &amp; xét Nạp Âm)
            </label>

            {useOwner && (
              <div className="flex flex-wrap items-center gap-2">
                <div className="w-28">
                  <YearInput
                    value={ownerYear}
                    onChange={setOwnerYear}
                    ariaLabel="Năm sinh gia chủ"
                    className="py-1.5 text-xs"
                  />
                </div>
                <select
                  value={ownerGender}
                  onChange={(e) => setOwnerGender(e.target.value as Gender)}
                  className="rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium"
                >
                  <option value="Nam">Nam</option>
                  <option value="Nữ">Nữ</option>
                </select>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tab 1: Chi tiết 1 ngày */}
      {tab === "day" && dayResult && (
        <div className="space-y-4">
          <Card className="border-primary/25 bg-primary/[0.03]">
            <CardContent className="space-y-4 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                    {dayResult.weekdayLabel} · Dương lịch {dayResult.solarDate}
                  </div>
                  <div className="mt-1 font-serif text-2xl font-bold text-foreground">
                    Âm lịch: {dayResult.lunarDay}/{dayResult.lunarMonth}
                    {dayResult.isLeapMonth ? " (nhuận)" : ""}/{dayResult.lunarYear}
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Ngày <strong className="text-foreground">{dayResult.dayCanChi}</strong> ({dayResult.dayNapAmName}) · Tháng {dayResult.monthCanChi} · Năm {dayResult.yearCanChi}
                  </p>
                </div>

                <div className="text-right">
                  <div className="font-serif text-3xl font-bold text-foreground">
                    {dayResult.score}
                    <span className="text-sm font-normal text-muted-foreground">
                      /100
                    </span>
                  </div>
                  <Badge
                    className={cn(
                      "mt-1 text-xs",
                      getRatingBadgeClass(dayResult.rating)
                    )}
                  >
                    {dayResult.rating} ·{" "}
                    {dayResult.isHoangDaoDay ? "Hoàng Đạo" : "Hắc Đạo"} (
                    {dayResult.hoangDaoDayStar})
                  </Badge>
                </div>
              </div>

              <div
                className={cn(
                  "rounded-lg border p-3.5 text-xs leading-relaxed",
                  dayResult.eventFitTier === "Rất hợp" &&
                    "border-emerald-300 bg-emerald-50/75 text-emerald-950",
                  dayResult.eventFitTier === "Dùng được" &&
                    "border-sky-300 bg-sky-50/75 text-slate-900",
                  dayResult.eventFitTier === "Nên tránh" &&
                    "border-rose-300 bg-rose-50/75 text-rose-950"
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm">
                    Đánh giá cho mục đích: {dayResult.eventLabel}
                  </strong>
                  <Badge
                    className={cn(
                      "text-[11px]",
                      dayResult.eventFitTier === "Rất hợp" &&
                        "border-emerald-400 bg-emerald-100 text-emerald-900",
                      dayResult.eventFitTier === "Dùng được" &&
                        "border-sky-400 bg-sky-100 text-sky-900",
                      dayResult.eventFitTier === "Nên tránh" &&
                        "border-rose-400 bg-rose-100 text-rose-900"
                    )}
                  >
                    {dayResult.eventFitTier}
                  </Badge>
                </div>
                <p className="mt-1.5 font-medium">{dayResult.verdictSummary}</p>
                <p className="mt-1 opacity-90">
                  {dayResult.eventSpecificAdvice}
                </p>
              </div>

              {dayResult.ownerNote && (
                <div className="rounded-lg border border-primary/20 bg-card p-3 text-xs text-primary">
                  <strong>Đối chiếu gia chủ:</strong> {dayResult.ownerNote}
                </div>
              )}

              {dayResult.taboos.length > 0 && (
                <div className="flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50/70 p-3 text-xs text-rose-900">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                  <div>
                    <strong>Lưu ý ngày kỵ:</strong>{" "}
                    {dayResult.taboos.join(" · ")}
                  </div>
                </div>
              )}

              <div className="grid gap-3 md:grid-cols-3 text-xs">
                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="font-semibold text-primary">
                    12 Trực · Trực {dayResult.truc.name} ({dayResult.truc.tier})
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {dayResult.truc.summary}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="font-semibold text-primary">
                    28 Sao · Sao {dayResult.mansion.name} (
                    {dayResult.mansion.isAuspicious ? "Cát" : "Hung"})
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {dayResult.mansion.animal} · {dayResult.mansion.summary}
                  </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="flex items-center gap-1 font-semibold text-primary">
                    <Compass className="h-3.5 w-3.5" />
                    Hướng Xuất Hành Tốt
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    • <strong>Hỷ Thần (tình duyên, vui vẻ):</strong>{" "}
                    {dayResult.hyThanDirection}
                    <br />• <strong>Tài Thần (tài lộc, giao dịch):</strong>{" "}
                    {dayResult.taiThanDirection}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 12 Giờ Hoàng Đạo / Hắc Đạo */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Clock className="h-4 w-4 text-primary" />
                12 Khung Giờ Trong Ngày (Tô xanh là Giờ Hoàng Đạo)
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 text-xs">
              {dayResult.hoangDaoHours.map((h) => (
                <div
                  key={h.chi}
                  className={cn(
                    "rounded-lg border p-2.5 text-center",
                    h.isHoangDao
                      ? "border-emerald-300 bg-emerald-50/70"
                      : "border-border bg-muted/20 text-muted-foreground"
                  )}
                >
                  <div className="font-semibold text-foreground">
                    Giờ {h.chi}
                  </div>
                  <div className="text-[11px]">{h.timeRange}</div>
                  <div
                    className={cn(
                      "mt-1 text-[10px] font-semibold",
                      h.isHoangDao ? "text-emerald-800" : "text-muted-foreground"
                    )}
                  >
                    {h.starName} · {h.isHoangDao ? "Hoàng Đạo" : "Hắc Đạo"}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tab 2: Quét lọc ngày đẹp */}
      {tab === "scan" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              Top Ngày Đẹp Nhất Trong {scanDays} Ngày Tới (Xếp hạng từ cao xuống
              thấp)
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">Ngày Dương / Âm</th>
                  <th className="py-2 pr-3 font-semibold">Can Chi · Nạp Âm</th>
                  <th className="py-2 pr-3 font-semibold">Trực / Sao</th>
                  <th className="py-2 pr-3 font-semibold">Điểm</th>
                  <th className="py-2 text-right font-semibold">Xem kỹ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {scannedList.slice(0, 15).map((item, idx) => (
                  <tr
                    key={item.solarDate}
                    className={cn(idx < 3 && "bg-emerald-50/50")}
                  >
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold text-foreground">
                        {item.solarDate} ({item.weekdayLabel})
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        ÂL {item.lunarDay}/{item.lunarMonth}/{item.lunarYear}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="font-medium text-foreground">
                        {item.dayCanChi}
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        {item.dayNapAmName}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">
                      Trực {item.truc.name} · Sao {item.mansion.name}
                      {item.taboos.length > 0 && (
                        <span className="ml-1 text-rose-600">
                          (Có {item.taboos.length} kỵ)
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge
                        className={cn(
                          "text-[11px]",
                          getRatingBadgeClass(item.rating)
                        )}
                      >
                        {item.score}/100 · {item.rating}
                      </Badge>
                    </td>
                    <td className="py-2.5 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-7 px-2.5 text-[11px]"
                        onClick={() => {
                          setSolarDate(item.solarDate);
                          setTab("day");
                        }}
                      >
                        Chi tiết
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {dayResult && (
        <ModuleAiChatPanel
          moduleName="Trạch Nhật (Xem Ngày Giờ Tốt Xấu)"
          schoolLabel={school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Truyền Thống"}
          contextSummary={JSON.stringify({
            ngayDuong: dayResult.solarDate,
            amLich: `${dayResult.lunarDay}/${dayResult.lunarMonth}/${dayResult.lunarYear}`,
            canChi: `${dayResult.dayCanChi} · Tháng ${dayResult.monthCanChi} · Năm ${dayResult.yearCanChi}`,
            napAm: dayResult.dayNapAmName,
            truc: dayResult.truc.name,
            sao: dayResult.mansion.name,
            diem: dayResult.score,
            xepLoai: dayResult.rating,
            daiKy: dayResult.taboos,
            mucDich: dayResult.eventLabel,
            phuHopViec: dayResult.eventFitTier,
            tuoiGiaChu: ownerNoteLabel(dayResult.ownerNote),
            gioHoangDao: dayResult.hoangDaoHours.filter((h) => h.isHoangDao).map((h) => `${h.chi} (${h.timeRange})`),
          })}
          suggestedQuestions={[
            "Ngày này có thực sự tốt cho việc tôi đang chọn không, nên dùng giờ Hoàng Đạo nào?",
            "Nếu bắt buộc phải làm việc vào ngày này thì cần lưu ý hóa giải điều gì?",
            "Hướng xuất hành Hỷ Thần / Tài Thần ngày này áp dụng cụ thể thế nào?",
            "So với tuổi gia chủ, ngày này có xung khắc gì đáng ngại không?",
          ]}
        />
      )}
    </div>
  );
}

function ownerNoteLabel(note: string | null): string {
  return note ?? "Không đối chiếu tuổi";
}
