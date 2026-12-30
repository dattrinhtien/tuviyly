"use client";

import { useMemo, useState } from "react";
import { Hash, Scale, Sparkles } from "lucide-react";
import { getRatingBadgeClass } from "@/components/age/pair-detail-card";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { YearInput } from "@/components/age/year-input";
import { NumberDetailLayers } from "@/components/number/number-detail-layers";
import { ScoreCharts } from "@/components/number/score-charts";
import { ModuleAiChatPanel } from "@/components/shared/module-ai-chat-panel";
import { SaveJournalButton } from "@/components/shared/save-journal-button";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { analyzeNumberSequence } from "@/lib/number/number-analysis";
import { cn } from "@/lib/utils";
import type { DivinationSchool, Gender } from "@/types/age";
import type { NumberCategory } from "@/types/number-divination";

const CATEGORY_OPTIONS: Array<{ id: NumberCategory; label: string; placeholder: string }> = [
  { id: "phone", label: "Số điện thoại", placeholder: "VD: 0912 345 678" },
  { id: "bank", label: "Tài khoản ngân hàng", placeholder: "VD: 1903 6868 8888" },
  { id: "plate", label: "Biển số xe", placeholder: "VD: 30K-688.86" },
  { id: "house", label: "Số nhà / Căn hộ", placeholder: "VD: 1806 hoặc 245" },
  { id: "other", label: "Dãy số khác", placeholder: "VD: 868686" },
];

export function NumberWorkspace() {
  const [tab, setTab] = useState<"single" | "compare">("single");
  const [school, setSchool] = useState<DivinationSchool>("lac-viet");
  const [category, setCategory] = useState<NumberCategory>("phone");
  const [rawInput, setRawInput] = useState<string>("0912688686");
  const [useOwner, setUseOwner] = useState<boolean>(false);
  const [ownerYear, setOwnerYear] = useState<number>(1982);
  const [ownerGender, setOwnerGender] = useState<Gender>("Nam");
  const [compareText, setCompareText] = useState<string>(
    "0912688686\n0988131419\n0904218179"
  );

  const singleResult = useMemo(
    () =>
      analyzeNumberSequence({
        rawInput,
        category,
        school,
        ownerYear: useOwner ? ownerYear : null,
        ownerGender,
      }),
    [rawInput, category, school, useOwner, ownerYear, ownerGender]
  );

  const compareResults = useMemo(() => {
    const lines = compareText
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean)
      .slice(0, 8);
    return lines
      .map((line) =>
        analyzeNumberSequence({
          rawInput: line,
          category,
          school,
          ownerYear: useOwner ? ownerYear : null,
          ownerGender,
        })
      )
      .filter((r): r is NonNullable<typeof r> => r !== null)
      .sort((a, b) => b.totalScore - a.totalScore);
  }, [compareText, category, school, useOwner, ownerYear, ownerGender]);

  const currentCat =
    CATEGORY_OPTIONS.find((c) => c.id === category) ?? CATEGORY_OPTIONS[0];

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Chấm điểm và luận giải trường năng lượng của số điện thoại, tài khoản ngân hàng, biển số xe theo cả 4 tầng (Mai Hoa, Bát Môn – Lục Nhâm, Bát Cực Linh Số, Âm Dương – Hà Đồ)."
        steps="Chọn hệ phái (Lạc Việt của Nguyễn Vũ Tuấn Anh hoặc Hệ Phổ Biến) → nhập 1 dãy số (hoặc dán nhiều số để so sánh) → bật «Đối chiếu tuổi chủ nhân» nếu muốn xem độ hợp mệnh."
        goodResult="Tổng điểm từ 65/100 trở lên (Cát / Đại Cát), biểu đồ 4 trục đều đặn và cặp đuôi Bát Cực rơi vào Cát tinh (Thiên Y, Sinh Khí, Diên Niên)."
      />

      {/* Thanh chuyển Tab + Chọn Hệ Phái */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-border bg-card p-1">
          <Button
            type="button"
            size="sm"
            variant={tab === "single" ? "default" : "ghost"}
            onClick={() => setTab("single")}
          >
            <Hash className="h-4 w-4" />
            Phân Tích 1 Dãy Số
          </Button>
          <Button
            type="button"
            size="sm"
            variant={tab === "compare" ? "default" : "ghost"}
            onClick={() => setTab("compare")}
          >
            <Scale className="h-4 w-4" />
            So Sánh Nhiều Số
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {singleResult && (
            <SaveJournalButton
              methodId="day-so"
              methodName={`Phân Tích Dãy Số (${school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Truyền Thống"})`}
              question={`Chấm điểm ${category}: ${singleResult.rawInput}`}
              solarLabel={new Date().toISOString().slice(0, 10)}
              lunarLabel={singleResult.ownerProfile ? `Chủ nhân: ${singleResult.ownerProfile.canChi}` : "Không đối chiếu tuổi"}
              resultTitle={`${singleResult.rawInput} · ${singleResult.totalScore}/100 (${singleResult.rating})`}
              resultSummary={`Mai Hoa ${singleResult.layer1MaiHoa.score} · Độn Toán ${singleResult.layer2DonToan.score} (${singleResult.layer2DonToan.fullName}) · Bát Cực ${singleResult.layer3BatCuc.score} · Hà Đồ ${singleResult.layer4YinYangHaDo.score}`}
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
              Hệ Phổ Biến (Truyền Thống)
            </Button>
          </div>
        </div>
      </div>

      {/* Form nhập liệu */}
      <Card>
        <CardContent className="space-y-4 p-5">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground">
                Loại dãy số
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as NumberCategory)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {tab === "single" && (
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-foreground">
                  Nhập dãy số cần phân tích (tự động lọc chữ cái &amp; dấu cách)
                </label>
                <input
                  type="text"
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value)}
                  placeholder={currentCat.placeholder}
                  className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 font-mono text-sm font-semibold tracking-wider focus:border-primary focus:outline-none"
                />
              </div>
            )}
          </div>

          {tab === "compare" && (
            <div>
              <label className="text-xs font-semibold text-foreground">
                Dán danh sách các số cần so sánh (mỗi dòng 1 số, tối đa 8 số)
              </label>
              <textarea
                rows={4}
                value={compareText}
                onChange={(e) => setCompareText(e.target.value)}
                placeholder={"0912688686\n0988131419\n0904218179"}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 font-mono text-sm focus:border-primary focus:outline-none"
              />
            </div>
          )}

          {/* Tùy chọn đối chiếu năm sinh chủ nhân */}
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-muted/20 p-3">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-foreground">
              <input
                type="checkbox"
                checked={useOwner}
                onChange={(e) => setUseOwner(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              Đối chiếu hợp mệnh chủ nhân (
              {school === "lac-viet"
                ? "Lạc Thư Hoa Giáp"
                : "Lục Thập Hoa Giáp"}
              )
            </label>

            {useOwner && (
              <div className="flex flex-wrap items-center gap-2">
                <div className="w-28">
                  <YearInput
                    value={ownerYear}
                    onChange={setOwnerYear}
                    ariaLabel="Năm sinh chủ nhân"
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
                {singleResult?.ownerProfile && (
                  <span className="text-xs text-muted-foreground">
                    {singleResult.ownerProfile.canChi} ·{" "}
                    {singleResult.ownerProfile.napAmName} · Cung{" "}
                    {singleResult.ownerProfile.menhQuai}
                  </span>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Kết quả Tab 1 */}
      {tab === "single" &&
        (singleResult ? (
          <div className="space-y-6">
            <ScoreCharts result={singleResult} />
            <NumberDetailLayers result={singleResult} />
          </div>
        ) : (
          <Card>
            <CardContent className="p-6 text-center text-sm text-muted-foreground">
              Vui lòng nhập ít nhất 2 chữ số để bắt đầu phân tích.
            </CardContent>
          </Card>
        ))}

      {/* Kết quả Tab 2: So sánh nhiều số */}
      {tab === "compare" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4 text-primary" />
              Bảng Xếp Hạng So Sánh ({compareResults.length} số)
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-2 pr-3 font-semibold">#</th>
                  <th className="py-2 pr-3 font-semibold">Dãy số</th>
                  <th className="py-2 pr-3 font-semibold">Tổng điểm</th>
                  <th className="py-2 pr-3 font-semibold">Mai Hoa (30%)</th>
                  <th className="py-2 pr-3 font-semibold">Độn Toán (25%)</th>
                  <th className="py-2 pr-3 font-semibold">Bát Cực (25%)</th>
                  <th className="py-2 pr-3 font-semibold">Hà Đồ (20%)</th>
                  <th className="py-2 text-right font-semibold">Xem kỹ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {compareResults.map((item, idx) => (
                  <tr
                    key={`${item.rawInput}-${idx}`}
                    className={cn(idx === 0 && "bg-emerald-50/50")}
                  >
                    <td className="py-2.5 pr-3 font-bold text-primary">
                      #{idx + 1}
                    </td>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-foreground">
                      {item.rawInput}
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge
                        className={cn(
                          "text-[11px]",
                          getRatingBadgeClass(item.rating)
                        )}
                      >
                        {item.totalScore}/100 · {item.rating}
                      </Badge>
                    </td>
                    <td className="py-2.5 pr-3">{item.layer1MaiHoa.score}</td>
                    <td className="py-2.5 pr-3">
                      {item.layer2DonToan.score} ({item.layer2DonToan.fullName})
                    </td>
                    <td className="py-2.5 pr-3">
                      {item.layer3BatCuc.score} (
                      {item.layer3BatCuc.endingPair?.star ?? "—"})
                    </td>
                    <td className="py-2.5 pr-3">
                      {item.layer4YinYangHaDo.score}
                    </td>
                    <td className="py-2.5 text-right">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-7 px-2.5 text-[11px]"
                        onClick={() => {
                          setRawInput(item.rawInput);
                          setTab("single");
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

      {singleResult && (
        <ModuleAiChatPanel
          moduleName="Phân Tích Dãy Số (SĐT · STK · Biển Số)"
          schoolLabel={school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Truyền Thống"}
          contextSummary={JSON.stringify({
            daySo: singleResult.rawInput,
            loai: category,
            tongDiem: singleResult.totalScore,
            xepLoai: singleResult.rating,
            maiHoa: singleResult.layer1MaiHoa.score,
            donToan: `${singleResult.layer2DonToan.score} (${singleResult.layer2DonToan.fullName})`,
            batCuc: `${singleResult.layer3BatCuc.score} (Đuôi ${singleResult.layer3BatCuc.endingPair?.star ?? "—"})`,
            haDo: singleResult.layer4YinYangHaDo.score,
            chuNhan: singleResult.ownerProfile ? `${singleResult.ownerProfile.canChi} (${singleResult.ownerProfile.napAmName})` : null,
          })}
          suggestedQuestions={[
            "Dãy số này hợp nhất với mục đích gì (kinh doanh, tài lộc hay ổn định gia đạo)?",
            "Cặp số đuôi Bát Cực Linh Số của dãy này có điểm mạnh và điểm cần tránh gì?",
            "Nếu dãy số có điểm chưa đẹp ở một tầng, có cần đổi số không hay chỉ là tham khảo?",
            "Với bản mệnh chủ nhân hiện tại, hành Ngũ hành của dãy số tương sinh hay tương khắc?",
          ]}
        />
      )}
    </div>
  );
}
