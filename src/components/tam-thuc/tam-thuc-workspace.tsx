"use client";

import { useEffect, useMemo, useState } from "react";
import { Compass, Grid3x3, Layers, RotateCcw } from "lucide-react";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { ModuleAiChatPanel } from "@/components/shared/module-ai-chat-panel";
import { SaveJournalButton } from "@/components/shared/save-journal-button";
import { DaiLucNhamTab } from "@/components/tam-thuc/dai-luc-nham-tab";
import { KyMonTab } from "@/components/tam-thuc/ky-mon-tab";
import { ThaiAtTab } from "@/components/tam-thuc/thai-at-tab";
import { FortuneScoreBanner } from "@/components/ui/fortune-score-banner";
import { Button, Card, CardContent } from "@/components/ui/primitives";
import {
  scoreDaiLucNhamResult,
  scoreKyMonResult,
  scoreThaiAtBalance,
} from "@/lib/fortune-scoring";
import { calculateDaiLucNham } from "@/lib/tam-thuc/dai-luc-nham";
import { calculateKyMon } from "@/lib/tam-thuc/ky-mon";
import { calculateThaiAt } from "@/lib/tam-thuc/thai-at";
import { cn } from "@/lib/utils";
import type { DivinationSchool } from "@/types/age";

type TamThucTabId = "ky-mon" | "dai-luc-nham" | "thai-at";

const TAM_THUC_GUIDES: Record<
  TamThucTabId,
  { title: string; purpose: string; steps: string; goodResult: string }
> = {
  "ky-mon": {
    title: "Kỳ Môn Độn Giáp (Thời Gia Kỳ Môn)",
    purpose:
      "Chọn phương hướng hành động tốt nhất, thời cơ đàm phán, xuất hành, ký kết hoặc tìm người/đồ theo 9 cung Cửu Tinh – Bát Môn – Bát Thần.",
    steps:
      "Chọn Hệ Lạc Việt hoặc Hệ Truyền Thống → nhập Ngày & Giờ xem (hệ thống tự tính 24 Tiết khí & Cục số 1–9) → xem bàn 9 cung và mục Phương hướng cát lợi.",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 40% Cung Trực Sử (Cửa Cát/Hung & Không Vong) + 35% Cung Trực Phù (Cửu Tinh & Bát Thần) + 25% Số phương hướng cát khả dụng.",
  },
  "dai-luc-nham": {
    title: "Đại Lục Nhâm (Tứ Khóa · Tam Truyền)",
    purpose:
      "Phân tích sâu diễn biến 3 chặng (Khởi đầu – Diễn biến – Kết cục), tâm ý đối phương và vai trò Quý Nhân trong các sự việc phức tạp.",
    steps:
      "Nhập Ngày & Giờ xem → hệ thống tự lấy Nguyệt Tướng gia Thời lập Thiên Địa Bàn, rút Tứ Khóa, Tam Truyền và 12 Thiên Tướng.",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 35% Sơ Truyền + 25% Trung Truyền + 40% Mạt Truyền (kết cục — ưu tiên Tử Tôn / Thê Tài phối Quý Nhân, Thanh Long, Lục Hợp).",
  },
  "thai-at": {
    title: "Thái Ất Thần Số (Thái Ất Cửu Cung)",
    purpose:
      "Quan sát đại cục vận khí năm/thời điểm theo chu kỳ 72 Cục để quyết định nên giữ thế Chủ (ổn định, phòng thủ) hay thế Khách (tiên phong, mở rộng).",
    steps:
      "Chọn Hệ Lạc Việt hoặc Hệ Truyền Thống → nhập Năm/Ngày/Giờ cần xem → đối chiếu vị trí Thái Ất, Văn Xương và 2 thanh chỉ số đối trọng Thế Chủ vs Thế Khách (0–100).",
    goodResult:
      "Quy đổi 2 thanh đối trọng 0–100 (từ Chủ Toán & Khách Toán): Thế Chủ cao hơn lợi cho giữ ổn định/nội lực; Thế Khách cao hơn lợi cho tiên phong/mở rộng; cân bằng là Hòa cục.",
  },
};

export function TamThucWorkspace() {
  const [tab, setTab] = useState<TamThucTabId>("ky-mon");
  const [school, setSchool] = useState<DivinationSchool>("lac-viet");
  const [solarDate, setSolarDate] = useState<string>("2026-01-01");
  const [solarTime, setSolarTime] = useState<string>("09:00");

  const setNow = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setSolarDate(`${y}-${m}-${d}`);
    setSolarTime(`${hh}:${mm}`);
  };

  useEffect(() => {
    setNow();
  }, []);

  const kyMonResult = useMemo(
    () => calculateKyMon({ solarDate, solarTime, school }),
    [solarDate, solarTime, school]
  );

  const daiLucNhamResult = useMemo(
    () => calculateDaiLucNham(solarDate, solarTime),
    [solarDate, solarTime]
  );

  const thaiAtResult = useMemo(
    () => calculateThaiAt({ solarDate, solarTime, school }),
    [solarDate, solarTime, school]
  );

  const activePillars = kyMonResult?.pillars ?? null;

  const currentGuide = TAM_THUC_GUIDES[tab];

  return (
    <div className="space-y-6">
      {/* Thanh 3 Tab + Chọn Hệ Phái */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-white/95 p-1 shadow-xs">
          {(
            [
              { id: "ky-mon", label: "Kỳ Môn Độn Giáp", icon: Grid3x3 },
              { id: "dai-luc-nham", label: "Đại Lục Nhâm", icon: Layers },
              { id: "thai-at", label: "Thái Ất Thần Số", icon: Compass },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm",
                  tab === item.id
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SaveJournalButton
            methodId="tam-thuc"
            methodName={`Tam Thức · ${tab === "ky-mon" ? "Kỳ Môn Độn Giáp" : tab === "dai-luc-nham" ? "Đại Lục Nhâm" : "Thái Ất Thần Số"}`}
            question={`Lập bàn ${tab === "ky-mon" ? "Kỳ Môn" : tab === "dai-luc-nham" ? "Đại Lục Nhâm" : "Thái Ất"} (${school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Truyền Thống"})`}
            solarLabel={`${solarDate} ${solarTime}`}
            lunarLabel={activePillars ? `Tiết ${activePillars.solarTerm.name} · ${activePillars.dayCan} ${activePillars.dayChi}` : solarDate}
            resultTitle={
              tab === "ky-mon" && kyMonResult
                ? `${kyMonResult.dunType} ${kyMonResult.juNumber} Cục · Trực Sử ${kyMonResult.zhiShiDoor}`
                : tab === "dai-luc-nham" && daiLucNhamResult
                  ? `${daiLucNhamResult.patternName} · Nguyệt Tướng ${daiLucNhamResult.monthGeneral}`
                  : thaiAtResult
                    ? `Thái Ất Cục ${thaiAtResult.juNumber} · Chủ ${thaiAtResult.chuToan} / Khách ${thaiAtResult.khachToan}`
                    : "Bàn Tam Thức"
            }
            resultSummary={
              tab === "ky-mon" && kyMonResult
                ? kyMonResult.summary
                : tab === "dai-luc-nham" && daiLucNhamResult
                  ? daiLucNhamResult.summary
                  : thaiAtResult?.summary ?? ""
            }
          />
          <div className="inline-flex rounded-xl border border-primary/25 bg-white/95 p-1 shadow-xs">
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

      {/* Hướng dẫn riêng cho đúng bộ môn đang chọn */}
      <TabGuideBox
        title={currentGuide.title}
        purpose={currentGuide.purpose}
        steps={currentGuide.steps}
        goodResult={currentGuide.goodResult}
      />

      {/* Chọn thời gian */}
      <Card>
        <CardContent className="space-y-3 p-4">
          <div className="flex flex-wrap items-end gap-3">
            <div className="min-w-[160px] flex-1">
              <label className="text-xs font-semibold text-foreground">
                Ngày Dương lịch
              </label>
              <input
                type="date"
                value={solarDate}
                onChange={(e) => setSolarDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
              />
            </div>
            <div className="min-w-[130px] flex-1">
              <label className="text-xs font-semibold text-foreground">
                Giờ địa phương (UTC+7)
              </label>
              <input
                type="time"
                value={solarTime}
                onChange={(e) => setSolarTime(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium"
              />
            </div>
            <Button type="button" variant="outline" onClick={setNow}>
              <RotateCcw className="h-4 w-4" />
              Hiện tại
            </Button>
          </div>

          {activePillars && (
            <div className="flex flex-wrap gap-2 rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
              <span>
                <strong className="text-foreground">Tứ Trụ:</strong> Năm{" "}
                {activePillars.yearCan} {activePillars.yearChi} · Tháng{" "}
                {activePillars.monthCan} {activePillars.monthChi} · Ngày{" "}
                {activePillars.dayCan} {activePillars.dayChi} · Giờ{" "}
                {activePillars.hourCan} {activePillars.hourChi}
              </span>
              <span>·</span>
              <span>
                Tiết khí:{" "}
                <strong className="text-primary">
                  {activePillars.solarTerm.name}
                </strong>
              </span>
            </div>
          )}
        </CardContent>
      </Card>

      {tab === "ky-mon" && kyMonResult && (
        <div className="space-y-4">
          <FortuneScoreBanner summary={scoreKyMonResult(kyMonResult)} />
          <KyMonTab result={kyMonResult} />
        </div>
      )}
      {tab === "dai-luc-nham" && daiLucNhamResult && (
        <div className="space-y-4">
          <FortuneScoreBanner summary={scoreDaiLucNhamResult(daiLucNhamResult)} />
          <DaiLucNhamTab result={daiLucNhamResult} />
        </div>
      )}
      {tab === "thai-at" && thaiAtResult && (
        <div className="space-y-4">
          {(() => {
            const bal = scoreThaiAtBalance(thaiAtResult);
            return (
              <Card className="border-primary/35 bg-gradient-to-br from-white to-[#edf4fc]">
                <CardContent className="space-y-3 p-4 text-xs">
                  <div className="font-bold uppercase tracking-wide text-primary">
                    Chỉ Số Đối Trọng Chủ – Khách (0–100)
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <div className="flex justify-between font-semibold">
                        <span>Thế Chủ (Ổn định / Thủ)</span>
                        <span className="text-primary">{bal.chuPct}/100</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${bal.chuPct}%` }}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between font-semibold">
                        <span>Thế Khách (Tiên phong / Công)</span>
                        <span className="text-emerald-700">{bal.khachPct}/100</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-emerald-600"
                          style={{ width: `${bal.khachPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{bal.label}</p>
                </CardContent>
              </Card>
            );
          })()}
          <ThaiAtTab result={thaiAtResult} />
        </div>
      )}

      <ModuleAiChatPanel
        moduleName={`Tam Thức (${tab === "ky-mon" ? "Kỳ Môn Độn Giáp" : tab === "dai-luc-nham" ? "Đại Lục Nhâm" : "Thái Ất Thần Số"})`}
        schoolLabel={school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Truyền Thống"}
        contextSummary={JSON.stringify({
          ngayGio: `${solarDate} ${solarTime}`,
          tietKhi: activePillars?.solarTerm.name,
          tuTru: activePillars
            ? `${activePillars.yearCan} ${activePillars.yearChi} · ${activePillars.monthCan} ${activePillars.monthChi} · ${activePillars.dayCan} ${activePillars.dayChi} · ${activePillars.hourCan} ${activePillars.hourChi}`
            : null,
          ketQua:
            tab === "ky-mon" && kyMonResult
              ? {
                  cuc: `${kyMonResult.dunType} ${kyMonResult.juNumber} Cục (${kyMonResult.yuenLabel})`,
                  trucPhu: kyMonResult.zhiFuStar,
                  trucSu: kyMonResult.zhiShiDoor,
                  cungTot: Object.values(kyMonResult.palaces)
                    .filter((p) => p.doorTier === "Cát")
                    .map((p) => `${p.direction}: ${p.door} + ${p.star}`),
                }
              : tab === "dai-luc-nham" && daiLucNhamResult
                ? {
                    nguyetTuong: daiLucNhamResult.monthGeneral,
                    tamTruyen: daiLucNhamResult.threeTransmissions.map((t) => `${t.stage}: ${t.branch} (${t.liuQin} · ${t.general})`),
                    phuongPhap: daiLucNhamResult.patternName,
                  }
                : thaiAtResult
                  ? {
                      cuc: thaiAtResult.juNumber,
                      chuToan: thaiAtResult.chuToan,
                      khachToan: thaiAtResult.khachToan,
                      dinhToan: thaiAtResult.dinhToan,
                    }
                  : null,
        })}
        suggestedQuestions={[
          "Giải thích ý nghĩa tổng quát của cục/bàn Tam Thức vừa lập ở thời điểm này.",
          "Trong Kỳ Môn / Lục Nhâm / Thái Ất này, nên chọn hướng nào hoặc thế chủ/khách ra sao?",
          "Có dấu hiệu Không Vong, Hắc Đạo hay trở ngại nào cần đề phòng không?",
          "Áp dụng kết quả Tam Thức này cho công việc kinh doanh / xuất hành như thế nào?",
        ]}
      />
    </div>
  );
}
