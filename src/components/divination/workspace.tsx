"use client";

import { useEffect, useMemo, useState } from "react";
import { BookmarkPlus, Check } from "lucide-react";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { BatMonNamView } from "@/components/divination/bat-mon-nam-view";
import { IChingCoinView } from "@/components/divination/iching-coin-view";
import { LucNhamNamView } from "@/components/divination/luc-nham-nam-view";
import { LvdtResultView } from "@/components/divination/lvdt-result-view";
import { MaiHoaView } from "@/components/divination/mai-hoa-view";
import { MaiHoaVietDichView } from "@/components/divination/mai-hoa-viet-dich-view";
import { MethodSelector } from "@/components/divination/method-selector";
import { OmenInputPanel } from "@/components/divination/omen-input-panel";
import { TimeInputPanel } from "@/components/divination/time-input-panel";
import { FortuneScoreBanner } from "@/components/ui/fortune-score-banner";
import { ModuleAiChatPanel } from "@/components/shared/module-ai-chat-panel";
import { Button } from "@/components/ui/primitives";
import {
  scoreBatMonNamResult,
  scoreIChingCoinResult,
  scoreLucNhamNamResult,
  scoreLvdtResult,
  scoreMaiHoaClassicResult,
  scoreMaiHoaVietDichResult,
} from "@/lib/fortune-scoring";
import { addJournalEntry } from "@/lib/journal-storage";
import {
  getBranchName,
  getYearPolarityByChi,
  solarInputToLunarDateTime,
} from "@/lib/lunar-calendar";
import { calculateBatMonNam } from "@/lib/methods/bat-mon-nam";
import {
  evaluateCoinHexagram,
  tossAllSixLines,
  tossSingleLine,
} from "@/lib/methods/iching-coin";
import { calculateLucNhamNam } from "@/lib/methods/luc-nham-nam";
import { calculateLvdt } from "@/lib/methods/lvdt";
import {
  calculateMaiHoaByNumbers,
  calculateMaiHoaByTime,
} from "@/lib/methods/mai-hoa";
import { analyzeMaiHoaClassic } from "@/lib/methods/mai-hoa-classic-analysis";
import { analyzeMaiHoaLacViet } from "@/lib/methods/mai-hoa-lac-viet";
import { calculateMaiHoaByOmen } from "@/lib/methods/mai-hoa-omen";
import { METHOD_MAP } from "@/lib/methods/registry";
import type {
  DivinationInput,
  DivinationMethodId,
  LunarDateTime,
} from "@/types/divination";
import type { CoinLineValue } from "@/types/iching";
import type { OmenSelectionPayload } from "@/types/number-divination";

const METHOD_QUICK_GUIDES: Record<
  DivinationMethodId,
  { title: string; purpose: string; steps: string; goodResult: string }
> = {
  lvdt: {
    title: "Lạc Việt Độn Toán",
    purpose:
      "Dự báo nhanh cát hung và diễn biến của một sự việc cụ thể (công việc, giao dịch, đi xa, sức khỏe, tìm đồ) theo nguyên lý Hậu Thiên Lạc Việt phối Hà Đồ.",
    steps:
      "Ghi câu hỏi ngắn → giữ nguyên thời điểm hiện tại (hoặc chọn ngày giờ phát sinh sự việc) → đọc Quẻ Gốc (Bát Môn – Lục Nhâm) và 3 Quẻ Độn tiếp nối.",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 45% Ngũ hành Ngoại–Nội + 35% Bản chất cặp cung Bát Môn & Lục Nhâm + 20% Xu hướng 3 Quẻ Độn.",
  },
  "mai-hoa-viet-dich": {
    title: "Mai Hoa Việt Dịch (Hệ Lạc Việt)",
    purpose:
      "Luận sâu 3 chặng Hiện tại (Quẻ Chủ) – Quá trình (Quẻ Hỗ) – Kết quả (Quẻ Biến) theo nạp quái Hậu Thiên Lạc Việt (4=Tốn, 5=Chấn) kết hợp Ngoại Ứng.",
    steps:
      "Nhập câu hỏi và dấu hiệu Ngoại Ứng vừa gặp → chọn khởi theo Ngày Giờ hoặc bật «Tùy Tượng & Đếm Số» → xem 5 phần luận giải và Kinh văn cổ.",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 35% Thượng–Hạ Lạc Việt + 25% Xu thế Quẻ Biến + 20% Đẳng Âm–Dương (tránh khắc sát) + 20% Đắc chính hào động & Ngoại Ứng.",
  },
  "mai-hoa": {
    title: "Mai Hoa Dịch Số (Thiệu Khang Tiết)",
    purpose:
      "Xem diễn biến sự việc theo chuẩn Mai Hoa kinh điển (4=Chấn, 5=Tốn), lấy tương quan Thể – Dụng Ngũ hành làm trọng tâm dự đoán.",
    steps:
      "Nhập câu hỏi → chọn khởi quẻ theo Thời gian, nhập 2 con số, hoặc bật «Tùy Tượng & Đếm Số» → đọc Thể–Dụng Quẻ Chủ, Hỗ, Biến và Hào từ động.",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 40% Thể–Dụng Quẻ Chủ + 30% Thể–Dụng Quẻ Biến + 15% Thể–Dụng Quẻ Hỗ + 15% Vượng–Tướng theo mùa.",
  },
  "luc-nham-nam": {
    title: "Lục Nhâm Tiểu Độn (Miền Nam)",
    purpose:
      "Bấm độn nhanh cát hung trong ngày (xuất hành, gặp gỡ, ký kết ngắn hạn) chỉ dùng Tháng, Ngày, Giờ Âm lịch theo lối dân gian Nam Bộ.",
    steps:
      "Chọn ngày giờ Âm/Dương lịch cần xem → đối chiếu ngay cung Ngày (bối cảnh) và cung Giờ (kết quả).",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 40% Cung Ngày (bối cảnh) + 60% Cung Giờ (kết cục; ưu tiên Đại An, Tốc Hỷ, Tiểu Cát).",
  },
  "bat-mon-nam": {
    title: "Bát Môn Ghép Tháng Mộ (Miền Nam)",
    purpose:
      "Xem nhanh trạng thái mở hay đóng của sự việc (nên tiến hành, chờ đợi hay tạm dừng) theo phép ghép 4 mùa dân gian.",
    steps:
      "Chọn thời điểm cần xem → hệ thống tự ghép tháng theo mùa và tính ra cửa Bát Môn kết quả.",
    goodResult:
      "Tổng điểm ≥ 65/100 (100% theo bản chất 8 cửa: Sinh 92, Khai 88, Đỗ 85, Cảnh 80 là Cát; Thương, Hưu, Kinh, Tử là bất lợi).",
  },
  "iching-coin": {
    title: "Gieo Quẻ Kinh Dịch (3 Đồng Xu)",
    purpose:
      "Hỏi những vấn đề trọng đại, dài hạn cần soi chiếu sâu vào triết lý 64 quẻ Chu Dịch (hỗ trợ 0 đến 6 hào động).",
    steps:
      "Tĩnh tâm nghĩ rõ 1 câu hỏi duy nhất → bấm «Gieo từng hào» (6 lần) hoặc «Gieo cả 6 hào» → mở phần Kinh văn cổ để đọc Thoán từ & Hào từ động.",
    goodResult:
      "Tổng điểm ≥ 65/100 (Cát / Đại Cát). Tỷ trọng: 45% Quẻ Chủ + 35% Quẻ Biến + 20% Đắc chính hào động (nếu 0 hào động lấy 100% Quẻ Chủ).",
  },
};

const INITIAL_OMEN: OmenSelectionPayload = {
  method: "object-direction",
  objectTrigram: 1,
  directionId: "dong-nam",
  countA: 3,
  countB: 6,
  useTwoCounts: false,
  phrase: "Ký hợp đồng",
  colorTrigram: 3,
  weatherTrigram: 5,
};

const INITIAL_INPUT: DivinationInput = {
  question: "",
  externalOmen: "",
  inputMode: "solar",
  hourMode: "solar-vn",
  solarDate: "2026-01-01",
  solarTime: "08:00",
  lunarYearChi: 6,
  lunarMonth: 10,
  lunarDay: 5,
  lunarHourChi: 5,
  lunarYearNumber: 2025,
};

function buildNowInput(): DivinationInput {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const solarDate = `${y}-${m}-${d}`;
  const solarTime = `${hh}:${mm}`;
  const lunar = solarInputToLunarDateTime(solarDate, solarTime, "solar-vn");

  return {
    question: "",
    externalOmen: "",
    inputMode: "solar",
    hourMode: "solar-vn",
    solarDate,
    solarTime,
    lunarYearChi: lunar.yearChiIndex,
    lunarMonth: lunar.month,
    lunarDay: lunar.day,
    lunarHourChi: lunar.hourChiIndex,
    lunarYearNumber: lunar.year,
  };
}

export function DivinationWorkspace() {
  const [activeMethod, setActiveMethod] = useState<DivinationMethodId>("lvdt");
  const [input, setInput] = useState<DivinationInput>(INITIAL_INPUT);
  const [maiHoaMode, setMaiHoaMode] = useState<"time" | "number">("time");
  const [maiHoaSource, setMaiHoaSource] = useState<"standard" | "omen">("standard");
  const [omenPayload, setOmenPayload] = useState<OmenSelectionPayload>(INITIAL_OMEN);
  const [maiHoaNumA, setMaiHoaNumA] = useState<number>(8);
  const [maiHoaNumB, setMaiHoaNumB] = useState<number>(12);
  const [coinLines, setCoinLines] = useState<CoinLineValue[]>([]);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  useEffect(() => {
    setInput(buildNowInput());
  }, []);

  const resolvedLunar: LunarDateTime = useMemo(() => {
    if (input.inputMode === "solar") {
      return solarInputToLunarDateTime(
        input.solarDate,
        input.solarTime,
        input.hourMode
      );
    }
    return {
      year: input.lunarYearNumber ?? 0,
      month: input.lunarMonth,
      day: input.lunarDay,
      isLeapMonth: false,
      yearCan: "",
      yearChi: getBranchName(input.lunarYearChi),
      yearChiIndex: input.lunarYearChi,
      yearPolarity: getYearPolarityByChi(input.lunarYearChi),
      hourChi: getBranchName(input.lunarHourChi),
      hourChiIndex: input.lunarHourChi,
      isBoundaryHour: false,
      nextHourChiIndex: null,
      nextHourChi: null,
    };
  }, [input]);

  const lvdtResult = useMemo(
    () =>
      calculateLvdt(
        resolvedLunar.yearChiIndex,
        resolvedLunar.month,
        resolvedLunar.day,
        resolvedLunar.hourChiIndex,
        resolvedLunar.nextHourChiIndex,
        resolvedLunar.boundaryRole ?? "after"
      ),
    [resolvedLunar]
  );

  const lucNhamNamResult = useMemo(
    () =>
      calculateLucNhamNam(
        resolvedLunar.month,
        resolvedLunar.day,
        resolvedLunar.hourChiIndex,
        resolvedLunar.nextHourChiIndex
      ),
    [resolvedLunar]
  );

  const batMonNamResult = useMemo(
    () =>
      calculateBatMonNam(
        resolvedLunar.month,
        resolvedLunar.day,
        resolvedLunar.hourChiIndex,
        resolvedLunar.nextHourChiIndex
      ),
    [resolvedLunar]
  );

  const omenClassicEval = useMemo(
    () =>
      calculateMaiHoaByOmen(
        omenPayload,
        resolvedLunar.hourChiIndex,
        "thieu-khang-tiet"
      ),
    [omenPayload, resolvedLunar.hourChiIndex]
  );

  const omenVietDichEval = useMemo(
    () =>
      calculateMaiHoaByOmen(
        omenPayload,
        resolvedLunar.hourChiIndex,
        "viet-dich"
      ),
    [omenPayload, resolvedLunar.hourChiIndex]
  );

  const maiHoaResult = useMemo(
    () =>
      maiHoaSource === "omen"
        ? omenClassicEval.result
        : maiHoaMode === "time"
          ? calculateMaiHoaByTime(
              resolvedLunar.yearChiIndex,
              resolvedLunar.month,
              resolvedLunar.day,
              resolvedLunar.hourChiIndex,
              "thieu-khang-tiet"
            )
          : calculateMaiHoaByNumbers(
              maiHoaNumA,
              maiHoaNumB,
              resolvedLunar.hourChiIndex,
              "thieu-khang-tiet"
            ),
    [maiHoaSource, omenClassicEval, maiHoaMode, maiHoaNumA, maiHoaNumB, resolvedLunar]
  );

  const maiHoaVietDichResult = useMemo(
    () =>
      maiHoaSource === "omen"
        ? omenVietDichEval.result
        : maiHoaMode === "time"
          ? calculateMaiHoaByTime(
              resolvedLunar.yearChiIndex,
              resolvedLunar.month,
              resolvedLunar.day,
              resolvedLunar.hourChiIndex,
              "viet-dich"
            )
          : calculateMaiHoaByNumbers(
              maiHoaNumA,
              maiHoaNumB,
              resolvedLunar.hourChiIndex,
              "viet-dich"
            ),
    [maiHoaSource, omenVietDichEval, maiHoaMode, maiHoaNumA, maiHoaNumB, resolvedLunar]
  );

  const maiHoaClassicAnalysis = useMemo(
    () => analyzeMaiHoaClassic(maiHoaResult, resolvedLunar.month),
    [maiHoaResult, resolvedLunar.month]
  );

  const maiHoaLacVietAnalysis = useMemo(
    () =>
      analyzeMaiHoaLacViet(
        maiHoaVietDichResult,
        resolvedLunar.month,
        input.externalOmen
      ),
    [maiHoaVietDichResult, resolvedLunar.month, input.externalOmen]
  );

  const coinResult = useMemo(
    () => evaluateCoinHexagram(coinLines),
    [coinLines]
  );

  const currentMeta = METHOD_MAP[activeMethod];

  const handleSaveJournal = () => {
    let resultTitle = "";
    let resultSummary = "";

    if (activeMethod === "lvdt") {
      resultTitle = lvdtResult.main.fullName;
      resultSummary =
        lvdtResult.main.hexagramEntry?.description ??
        lvdtResult.main.elementRelation;
    } else if (activeMethod === "luc-nham-nam") {
      resultTitle = `Ngày ${lucNhamNamResult.dayPalace.name} – Giờ ${lucNhamNamResult.hourPalace.name}`;
      resultSummary = lucNhamNamResult.summary;
    } else if (activeMethod === "bat-mon-nam") {
      resultTitle = `Quẻ ${batMonNamResult.hourPalace.name}`;
      resultSummary = batMonNamResult.hourPalace.description;
    } else if (activeMethod === "mai-hoa") {
      resultTitle = `${maiHoaResult.mainHexagram.name} → ${maiHoaResult.changedHexagram.name} (${maiHoaClassicAnalysis.movingHaoText.name})`;
      resultSummary = `${maiHoaClassicAnalysis.verdictBadge} · ${maiHoaClassicAnalysis.overallSummary}`;
    } else if (activeMethod === "mai-hoa-viet-dich") {
      resultTitle = `${maiHoaVietDichResult.mainHexagram.name} → ${maiHoaVietDichResult.changedHexagram.name} (${maiHoaLacVietAnalysis.movingLineName})`;
      resultSummary = `${maiHoaLacVietAnalysis.verdictBadge} · ${maiHoaLacVietAnalysis.tongHop}`;
    } else if (activeMethod === "iching-coin") {
      if (!coinResult) return;
      resultTitle = coinResult.changedHexagram
        ? `${coinResult.mainHexagram.name} → ${coinResult.changedHexagram.name}`
        : coinResult.mainHexagram.name;
      resultSummary = coinResult.mainHexagram.summary;
    }

    addJournalEntry({
      methodId: activeMethod,
      methodName: currentMeta.name,
      question: input.question.trim() || "(Không ghi câu hỏi)",
      externalOmen: input.externalOmen.trim() || undefined,
      lunarLabel: `Năm ${resolvedLunar.yearChi}, Tháng ${resolvedLunar.month}, Ngày ${resolvedLunar.day}, Giờ ${resolvedLunar.hourChi}`,
      solarLabel:
        input.inputMode === "solar"
          ? `${input.solarDate} ${input.solarTime}`
          : "Nhập trực tiếp Âm lịch",
      resultTitle,
      resultSummary,
      notes: "",
    });

    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const activeScoreSummary = useMemo(() => {
    if (activeMethod === "lvdt") return scoreLvdtResult(lvdtResult);
    if (activeMethod === "luc-nham-nam")
      return scoreLucNhamNamResult(lucNhamNamResult);
    if (activeMethod === "bat-mon-nam")
      return scoreBatMonNamResult(batMonNamResult);
    if (activeMethod === "mai-hoa")
      return scoreMaiHoaClassicResult(maiHoaResult, maiHoaClassicAnalysis);
    if (activeMethod === "mai-hoa-viet-dich")
      return scoreMaiHoaVietDichResult(
        maiHoaVietDichResult,
        maiHoaLacVietAnalysis
      );
    if (activeMethod === "iching-coin" && coinResult)
      return scoreIChingCoinResult(coinResult);
    return null;
  }, [
    activeMethod,
    lvdtResult,
    lucNhamNamResult,
    batMonNamResult,
    maiHoaResult,
    maiHoaClassicAnalysis,
    maiHoaVietDichResult,
    maiHoaLacVietAnalysis,
    coinResult,
  ]);

  const canSave = activeMethod !== "iching-coin" || coinResult !== null;

  return (
    <div className="space-y-6">
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Lập Quẻ Đa Phương Pháp
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Chọn phương pháp dự báo phù hợp — nhập thời gian một lần, đối chiếu linh hoạt giữa 6 bộ môn.
            </p>
          </div>
          <Button
            type="button"
            variant={savedNotice ? "secondary" : "default"}
            disabled={!canSave}
            onClick={handleSaveJournal}
          >
            {savedNotice ? (
              <>
                <Check className="h-4 w-4 text-emerald-600" />
                Đã lưu vào Nhật ký
              </>
            ) : (
              <>
                <BookmarkPlus className="h-4 w-4" />
                Lưu quẻ vào Nhật ký
              </>
            )}
          </Button>
        </div>

        <MethodSelector
          activeMethod={activeMethod}
          onSelect={setActiveMethod}
        />

        <TabGuideBox
          title={
            (activeMethod === "mai-hoa" || activeMethod === "mai-hoa-viet-dich") &&
            maiHoaSource === "omen"
              ? `${METHOD_QUICK_GUIDES[activeMethod].title} · Tùy Tượng`
              : METHOD_QUICK_GUIDES[activeMethod].title
          }
          purpose={
            (activeMethod === "mai-hoa" || activeMethod === "mai-hoa-viet-dich") &&
            maiHoaSource === "omen"
              ? "Khởi quẻ tức thời từ dấu hiệu Ngoại Ứng vừa bắt gặp (người/vật + hướng, đếm tiếng động, cụm từ hoặc màu sắc) mà không cần bấm ngày giờ."
              : METHOD_QUICK_GUIDES[activeMethod].purpose
          }
          steps={
            (activeMethod === "mai-hoa" || activeMethod === "mai-hoa-viet-dich") &&
            maiHoaSource === "omen"
              ? "Chọn 1 trong 4 cách Tùy Tượng bên dưới (chạm chọn thẻ đối tượng, phương hướng, chạm đếm nhịp hoặc gõ cụm từ) → hệ thống tự lập quẻ ngay."
              : METHOD_QUICK_GUIDES[activeMethod].steps
          }
          goodResult={METHOD_QUICK_GUIDES[activeMethod].goodResult}
        />
      </section>

      <TimeInputPanel
        input={input}
        resolvedLunar={resolvedLunar}
        showTimeControls={currentMeta.usesTimeInput}
        showOmenInput={activeMethod === "mai-hoa-viet-dich"}
        onChange={setInput}
        onResetNow={() => setInput(buildNowInput())}
      />

      {(activeMethod === "mai-hoa" || activeMethod === "mai-hoa-viet-dich") && (
        <div className="space-y-3">
          <div className="inline-flex rounded-xl border border-border bg-card p-1">
            <Button
              type="button"
              size="sm"
              variant={maiHoaSource === "standard" ? "default" : "ghost"}
              onClick={() => setMaiHoaSource("standard")}
            >
              Khởi Quẻ Theo Ngày Giờ / 2 Số
            </Button>
            <Button
              type="button"
              size="sm"
              variant={maiHoaSource === "omen" ? "default" : "ghost"}
              onClick={() => setMaiHoaSource("omen")}
            >
              Tùy Tượng &amp; Đếm Số (Ngoại Ứng)
            </Button>
          </div>

          {maiHoaSource === "omen" && (
            <OmenInputPanel
              payload={omenPayload}
              variant={
                activeMethod === "mai-hoa-viet-dich"
                  ? "viet-dich"
                  : "thieu-khang-tiet"
              }
              formulaSummary={
                activeMethod === "mai-hoa-viet-dich"
                  ? omenVietDichEval.formulaSummary
                  : omenClassicEval.formulaSummary
              }
              onChange={setOmenPayload}
            />
          )}
        </div>
      )}

      <section className="space-y-4">
        {activeScoreSummary && (
          <FortuneScoreBanner summary={activeScoreSummary} />
        )}
        {activeMethod === "lvdt" && <LvdtResultView result={lvdtResult} />}
        {activeMethod === "luc-nham-nam" && (
          <LucNhamNamView result={lucNhamNamResult} />
        )}
        {activeMethod === "bat-mon-nam" && (
          <BatMonNamView result={batMonNamResult} />
        )}
        {activeMethod === "mai-hoa" && (
          <MaiHoaView
            result={maiHoaResult}
            analysis={maiHoaClassicAnalysis}
            titleLabel="Mai Hoa Dịch Số (4=Chấn, 5=Tốn)"
            mode={maiHoaMode}
            numA={maiHoaNumA}
            numB={maiHoaNumB}
            onModeChange={setMaiHoaMode}
            onNumbersChange={(a, b) => {
              setMaiHoaNumA(a);
              setMaiHoaNumB(b);
            }}
          />
        )}
        {activeMethod === "mai-hoa-viet-dich" && (
          <MaiHoaVietDichView
            result={maiHoaVietDichResult}
            analysis={maiHoaLacVietAnalysis}
            externalOmen={input.externalOmen}
            mode={maiHoaMode}
            numA={maiHoaNumA}
            numB={maiHoaNumB}
            onModeChange={setMaiHoaMode}
            onNumbersChange={(a, b) => {
              setMaiHoaNumA(a);
              setMaiHoaNumB(b);
            }}
          />
        )}
        {activeMethod === "iching-coin" && (
          <IChingCoinView
            lines={coinLines}
            result={coinResult}
            onTossNext={() => {
              if (coinLines.length < 6) {
                const nextIdx = (coinLines.length + 1) as 1 | 2 | 3 | 4 | 5 | 6;
                setCoinLines([...coinLines, tossSingleLine(nextIdx)]);
              }
            }}
            onTossAll={() => setCoinLines(tossAllSixLines())}
            onReset={() => setCoinLines([])}
          />
        )}
      </section>

      <ModuleAiChatPanel
        moduleName="Lập Quẻ & Độn Toán"
        schoolLabel={activeMethod}
        contextSummary={JSON.stringify({
          cauHoi: input.question || "(Không nhập)",
          phuongPhap: activeMethod,
          diemTongHop: activeScoreSummary,
          amLich: `${resolvedLunar.day}/${resolvedLunar.month}/${resolvedLunar.year} (${resolvedLunar.yearCan} ${resolvedLunar.yearChi}, Giờ ${resolvedLunar.hourChi})`,
          ketQua:
            activeMethod === "lvdt"
              ? {
                  queChinh: lvdtResult.main.fullName,
                  yNghia: lvdtResult.main.hexagramEntry?.description,
                  quanHe: lvdtResult.main.elementRelation,
                  queDon: lvdtResult.subHexagrams.map((q) => q.fullName),
                }
              : activeMethod === "luc-nham-nam"
                ? lucNhamNamResult
                : activeMethod === "bat-mon-nam"
                  ? batMonNamResult
                  : activeMethod === "mai-hoa"
                    ? { quai: maiHoaResult.mainHexagram?.name, bien: maiHoaResult.changedHexagram?.name, theDung: maiHoaResult.tiYongVerdict }
                    : activeMethod === "mai-hoa-viet-dich"
                      ? { quai: maiHoaVietDichResult.mainHexagram?.name, bien: maiHoaVietDichResult.changedHexagram?.name, phanTich: maiHoaLacVietAnalysis.dienTienCuoi }
                      : { quai: coinResult?.mainHexagram?.name, bien: coinResult?.changedHexagram?.name },
        })}
        suggestedQuestions={[
          "Quẻ này dự báo diễn biến sắp tới và điểm cần lưu ý nhất là gì?",
          "Nếu xét về công việc / tài chính hoặc ký kết hợp đồng thì nên tiến hay chờ?",
          "Có cách hóa giải hoặc chọn thời điểm/hướng nào để tăng cát khí cho quẻ này?",
          "Phân tích kỹ hơn mối quan hệ Ngũ hành / Thể Dụng của quẻ hiện tại.",
        ]}
      />
    </div>
  );
}
