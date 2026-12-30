"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarHeart, CheckCircle2, Info, Sparkles } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { SclvHoangCungTable } from "@/components/age/sclv-hoang-cung-table";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { YearInput } from "@/components/age/year-input";
import {
  planSclvConceptionMonths,
  predictSclvFromConception,
} from "@/lib/age/sclv-engine";
import { cn } from "@/lib/utils";
import type { Gender, SclvMode, SclvPreset } from "@/types/age";

interface SclvTabProps {
  defaultHusbandYear: number;
  defaultWifeYear: number;
  preset: SclvPreset | null;
}

export function SclvTab({
  defaultHusbandYear,
  defaultWifeYear,
  preset,
}: SclvTabProps) {
  const [mode, setMode] = useState<SclvMode>("plan");
  const [husbandYear, setHusbandYear] = useState<number>(defaultHusbandYear);
  const [wifeYear, setWifeYear] = useState<number>(defaultWifeYear);
  const [targetBirthYear, setTargetBirthYear] = useState<number>(2027);
  const [targetGender, setTargetGender] = useState<Gender>("Nam");
  const [conceptionYear, setConceptionYear] = useState<number>(2026);
  const [conceptionMonth, setConceptionMonth] = useState<number>(6);

  useEffect(() => {
    if (!preset) return;
    setMode("plan");
    setHusbandYear(preset.husbandYear);
    setWifeYear(preset.wifeYear);
    setTargetBirthYear(preset.targetBirthYear);
    setTargetGender(preset.targetGender);
  }, [preset]);

  const planItems = useMemo(
    () =>
      mode === "plan"
        ? planSclvConceptionMonths({
            husbandYear,
            wifeYear,
            targetBirthYear,
            targetGender,
          })
        : [],
    [mode, husbandYear, wifeYear, targetBirthYear, targetGender]
  );

  const prediction = useMemo(
    () =>
      mode === "predict"
        ? predictSclvFromConception({
            husbandYear,
            wifeYear,
            conceptionLunarYear: conceptionYear,
            conceptionLunarMonth: conceptionMonth,
          })
        : null,
    [mode, husbandYear, wifeYear, conceptionYear, conceptionMonth]
  );

  const highlightMotherAge =
    mode === "plan"
      ? targetBirthYear - wifeYear
      : conceptionYear - wifeYear + 1;

  const optimalCount = planItems.filter((i) => i.matchedTarget).length;

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Lọc tháng Âm lịch thụ thai (cấn bầu) thuận lợi để sinh Bé Trai hoặc Bé Gái theo ý muốn, hoặc đối chiếu dự đoán khi đã mang thai."
        steps="Chọn chế độ «Chọn tháng cấn bầu» (lập kế hoạch) hoặc «Dự đoán giới tính» → nhập năm sinh Bố, Mẹ và năm dự sinh → xem khoảng ngày Dương lịch tương ứng."
        goodResult="Ưu tiên các tháng tô màu xanh đạt đồng thuận 3/3 (thỏa mãn cả 3 phương pháp A, B, C). Hệ thống tự động xử lý cả năm có tháng nhuận."
      />

      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CalendarHeart className="h-5 w-5 text-primary" />
              Sinh Con Trai/Gái (SCLV)
            </CardTitle>
          </div>

          <div className="inline-flex rounded-lg border border-border bg-muted/40 p-1">
            <Button
              type="button"
              size="sm"
              variant={mode === "plan" ? "default" : "ghost"}
              onClick={() => setMode("plan")}
            >
              Chọn tháng cấn bầu
            </Button>
            <Button
              type="button"
              size="sm"
              variant={mode === "predict" ? "default" : "ghost"}
              onClick={() => setMode("predict")}
            >
              Dự đoán giới tính
            </Button>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-foreground">
                Năm sinh Bố
              </label>
              <YearInput
                value={husbandYear}
                onChange={setHusbandYear}
                min={1950}
                max={2050}
                className="mt-1"
                ariaLabel="Năm sinh Bố"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">
                Năm sinh Mẹ
              </label>
              <YearInput
                value={wifeYear}
                onChange={setWifeYear}
                min={1950}
                max={2050}
                className="mt-1"
                ariaLabel="Năm sinh Mẹ"
              />
            </div>

            {mode === "plan" ? (
              <>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Năm dự sinh (Âm lịch)
                  </label>
                  <YearInput
                    value={targetBirthYear}
                    onChange={setTargetBirthYear}
                    min={2000}
                    max={2080}
                    className="mt-1"
                    placeholder="VD: 2027"
                    ariaLabel="Năm dự sinh"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Giới tính mong muốn
                  </label>
                  <select
                    value={targetGender}
                    onChange={(e) => setTargetGender(e.target.value as Gender)}
                    className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
                  >
                    <option value="Nam">Bé Trai (Nam)</option>
                    <option value="Nữ">Bé Gái (Nữ)</option>
                  </select>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Năm cấn bầu (Âm lịch)
                  </label>
                  <YearInput
                    value={conceptionYear}
                    onChange={setConceptionYear}
                    min={2000}
                    max={2080}
                    className="mt-1"
                    placeholder="VD: 2026"
                    ariaLabel="Năm cấn bầu"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground">
                    Tháng cấn bầu (Âm lịch)
                  </label>
                  <select
                    value={conceptionMonth}
                    onChange={(e) => setConceptionMonth(Number(e.target.value))}
                    className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
                  >
                    {Array.from({ length: 12 }, (_, idx) => idx + 1).map((m) => (
                      <option key={m} value={m}>
                        Tháng {m} Âm lịch
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Kết quả Chế độ 1: Lập kế hoạch */}
      {mode === "plan" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center justify-between gap-2 text-base">
              <span>
                Lịch Cấn Bầu Để Sinh {targetGender === "Nam" ? "Bé Trai" : "Bé Gái"}{" "}
                Năm {targetBirthYear}
              </span>
              <Badge className="text-xs">
                <Sparkles className="h-3 w-3" />
                {optimalCount} tháng đồng thuận tối ưu
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">Tháng cấn bầu (ÂL)</th>
                  <th className="py-2 pr-3 font-semibold">Khoảng Dương lịch</th>
                  <th className="py-2 pr-3 font-semibold">Dự sinh (ÂL)</th>
                  <th className="py-2 pr-3 font-semibold">Tầng A</th>
                  <th className="py-2 pr-3 font-semibold">Tầng B</th>
                  <th className="py-2 pr-3 font-semibold">Tầng C</th>
                  <th className="py-2 text-right font-semibold">Đồng thuận</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {planItems.map((item) => (
                  <tr
                    key={`${item.conceptionLunarYear}-${item.conceptionLunarMonth}`}
                    className={cn(
                      item.matchedTarget
                        ? "bg-emerald-50/70"
                        : "hover:bg-muted/30"
                    )}
                  >
                    <td className="py-2.5 pr-3 font-semibold text-foreground">
                      Tháng {item.conceptionLunarMonth}/{item.conceptionLunarYear}
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">
                      {item.conceptionSolarRange}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="font-medium text-foreground">
                        T{item.expectedBirthLunarMonth}
                        {item.expectedBirthIsLeap ? " (nhuận)" : ""}/
                        {item.expectedBirthLunarYear}
                      </span>
                      {item.hasLeapMonthBetween && (
                        <span className="ml-1 rounded bg-amber-100 px-1 py-0.5 text-[10px] text-amber-900">
                          có tháng nhuận
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 pr-3">
                      {item.layerA.predictedGender === "Nam" ? "Trai" : "Gái"}{" "}
                      <span className="text-muted-foreground">
                        (dư {item.layerA.remainder})
                      </span>
                    </td>
                    <td className="py-2.5 pr-3">
                      {item.layerB.predictedGender
                        ? item.layerB.predictedGender === "Nam"
                          ? "Trai"
                          : "Gái"
                        : "Ngoài 18–45t"}
                    </td>
                    <td className="py-2.5 pr-3">
                      {item.layerC.predictedGender === "Nam" ? "Trai" : "Gái"}
                    </td>
                    <td className="py-2.5 text-right">
                      <Badge
                        className={cn(
                          "text-[11px]",
                          item.matchedTarget
                            ? "border-emerald-300 bg-emerald-100 text-emerald-900"
                            : item.matchCount >= 2
                              ? "border-amber-300 bg-amber-50 text-amber-900"
                              : "border-border bg-muted text-muted-foreground"
                        )}
                      >
                        {item.matchedTarget && (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {item.matchCount}/{item.maxAvailableLayers}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* Kết quả Chế độ 2: Dự đoán */}
      {mode === "predict" && prediction && (
        <Card className="border-primary/25 bg-primary/[0.03]">
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Kết Quả Đối Chiếu 3 Tầng SCLV
                </div>
                <div className="mt-1 font-serif text-xl font-bold text-foreground">
                  Cấn bầu Tháng {prediction.conceptionLunarMonth}/
                  {prediction.conceptionLunarYear} ÂL → Dự sinh Tháng{" "}
                  {prediction.expectedBirthLunarMonth}
                  {prediction.expectedBirthIsLeap ? " (nhuận)" : ""}/
                  {prediction.expectedBirthLunarYear} ÂL
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Khoảng sinh Dương lịch dự kiến:{" "}
                  {prediction.expectedBirthSolarRange}
                  {prediction.hasLeapMonthBetween
                    ? " (đã tự động trừ 1 tháng do gặp tháng nhuận Âm lịch)"
                    : ""}
                </p>
              </div>
              <Badge className="text-xs">
                Đồng thuận {prediction.matchCount}/{prediction.maxAvailableLayers}{" "}
                tầng
              </Badge>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-border bg-card p-3 text-xs">
                <div className="font-semibold text-primary">
                  Tầng A · Cộng tuổi vợ chồng (A2)
                </div>
                <div className="mt-1 text-base font-bold text-foreground">
                  {prediction.layerA.predictedGender === "Nam"
                    ? "Bé Trai"
                    : "Bé Gái"}
                </div>
                <p className="mt-1 text-muted-foreground">
                  {prediction.layerA.stepsText} → dư {prediction.layerA.remainder}{" "}
                  ({prediction.layerA.isEven ? "Chẵn" : "Lẻ"}), sinh{" "}
                  {prediction.layerA.isInYear
                    ? "trong năm (T1–10)"
                    : "ngoài năm (T11–12)"}
                  .
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-3 text-xs">
                <div className="font-semibold text-primary">
                  Tầng B · Bảng Hoàng Cung
                </div>
                <div className="mt-1 text-base font-bold text-foreground">
                  {prediction.layerB.predictedGender
                    ? prediction.layerB.predictedGender === "Nam"
                      ? "Bé Trai"
                      : "Bé Gái"
                    : "Ngoài phạm vi 18–45 tuổi"}
                </div>
                <p className="mt-1 text-muted-foreground">
                  Tuổi mẹ năm cấn bầu: {prediction.layerB.motherConceptionAge} tuổi
                  ta · Tháng {prediction.layerB.conceptionLunarMonth} Âm lịch.
                </p>
              </div>

              <div className="rounded-lg border border-border bg-card p-3 text-xs">
                <div className="font-semibold text-primary">
                  Tầng C · Tháng sinh theo tuổi mẹ (C1+T1)
                </div>
                <div className="mt-1 text-base font-bold text-foreground">
                  {prediction.layerC.predictedGender === "Nam"
                    ? "Bé Trai"
                    : "Bé Gái"}
                </div>
                <p className="mt-1 text-muted-foreground">
                  Tuổi mẹ năm sinh: {prediction.layerC.motherBirthAge} · Tháng sinh{" "}
                  {prediction.layerC.birthLunarMonth} ÂL →{" "}
                  {prediction.layerC.isSameParity
                    ? "cùng chẵn/lẻ (Trai)"
                    : "khác chẵn/lẻ (Gái)"}
                  .
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <SclvHoangCungTable highlightAge={highlightMotherAge} />

      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong>Lưu ý tham khảo:</strong> Phương pháp Sinh Con Lạc Việt (SCLV)
          được số hóa theo tài liệu cổ học &amp; kinh nghiệm dân gian để tham khảo
          lập kế hoạch. Kết quả không thay thế chẩn đoán y khoa; đúng như lời dặn
          của tác giả tài liệu gốc: <em>“Mọi chuyện thuận tự nhiên là tốt nhất”</em>.
        </p>
      </div>
    </div>
  );
}
