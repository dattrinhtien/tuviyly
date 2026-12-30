"use client";

import { AlertTriangle, Calendar, Clock, RotateCcw } from "lucide-react";
import { EARTHLY_BRANCHES } from "@/data/solar-hours";
import { Badge, Button, Card, CardContent } from "@/components/ui/primitives";
import type {
  DivinationInput,
  EarthlyBranchIndex,
  HourMode,
  LunarDateTime,
} from "@/types/divination";

interface TimeInputPanelProps {
  input: DivinationInput;
  resolvedLunar: LunarDateTime;
  showTimeControls: boolean;
  showOmenInput?: boolean;
  onChange: (next: DivinationInput) => void;
  onResetNow: () => void;
}

export function TimeInputPanel({
  input,
  resolvedLunar,
  showTimeControls,
  showOmenInput = false,
  onChange,
  onResetNow,
}: TimeInputPanelProps) {
  const updateField = <K extends keyof DivinationInput>(
    key: K,
    value: DivinationInput[K]
  ) => {
    onChange({ ...input, [key]: value });
  };

  return (
    <Card>
      <CardContent className="space-y-4 pt-5">
        <div>
          <label
            htmlFor="divination-question"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground"
          >
            Câu hỏi / Sự việc cần dự báo
          </label>
          <input
            id="divination-question"
            type="text"
            value={input.question}
            onChange={(e) => updateField("question", e.target.value)}
            placeholder="Ví dụ: Công việc hợp tác sắp tới có thuận lợi không?"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        {showOmenInput && (
          <div>
            <label
              htmlFor="divination-omen"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-muted-foreground"
            >
              Điều bất chợt cảm ứng lúc gieo — Ngoại ứng (tùy chọn)
            </label>
            <input
              id="divination-omen"
              type="text"
              value={input.externalOmen}
              onChange={(e) => updateField("externalOmen", e.target.value)}
              placeholder="Ví dụ: thấy chim bay vào, nghe tiếng cười, số 7, màu đỏ..."
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>
        )}

        {showTimeControls && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
              <div className="inline-flex rounded-lg border border-border bg-muted p-0.5">
                <button
                  type="button"
                  onClick={() => updateField("inputMode", "solar")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    input.inputMode === "solar"
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Theo Dương lịch
                </button>
                <button
                  type="button"
                  onClick={() => updateField("inputMode", "lunar")}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    input.inputMode === "lunar"
                      ? "bg-card text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Nhập trực tiếp Âm lịch
                </button>
              </div>

              <div className="flex items-center gap-2">
                {input.inputMode === "solar" && (
                  <select
                    aria-label="Chế độ tính giờ"
                    value={input.hourMode}
                    onChange={(e) =>
                      updateField("hourMode", e.target.value as HourMode)
                    }
                    className="h-8 rounded-lg border border-border bg-card px-2.5 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
                  >
                    <option value="solar-vn">Giờ Mặt Trời VN (PDF tr.22)</option>
                    <option value="standard">Giờ Quy Ước Chung</option>
                  </select>
                )}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onResetNow}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Hiện tại
                </Button>
              </div>
            </div>

            {input.inputMode === "solar" ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" /> Ngày Dương lịch
                  </label>
                  <input
                    type="date"
                    value={input.solarDate}
                    onChange={(e) => updateField("solarDate", e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Clock className="h-3.5 w-3.5" /> Giờ địa phương
                  </label>
                  <input
                    type="time"
                    value={input.solarTime}
                    onChange={(e) => updateField("solarTime", e.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Năm (Địa Chi)
                  </label>
                  <select
                    value={input.lunarYearChi}
                    onChange={(e) =>
                      updateField(
                        "lunarYearChi",
                        Number(e.target.value) as EarthlyBranchIndex
                      )
                    }
                    className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
                  >
                    {EARTHLY_BRANCHES.map((b) => (
                      <option key={b.index} value={b.index}>
                        {b.index}. {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Tháng Âm
                  </label>
                  <select
                    value={input.lunarMonth}
                    onChange={(e) =>
                      updateField("lunarMonth", Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                      <option key={m} value={m}>
                        Tháng {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Ngày Âm
                  </label>
                  <select
                    value={input.lunarDay}
                    onChange={(e) =>
                      updateField("lunarDay", Number(e.target.value))
                    }
                    className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
                  >
                    {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
                      <option key={d} value={d}>
                        Ngày {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-muted-foreground">
                    Giờ Âm
                  </label>
                  <select
                    value={input.lunarHourChi}
                    onChange={(e) =>
                      updateField(
                        "lunarHourChi",
                        Number(e.target.value) as EarthlyBranchIndex
                      )
                    }
                    className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm focus:border-primary focus:outline-none"
                  >
                    {EARTHLY_BRANCHES.map((b) => (
                      <option key={b.index} value={b.index}>
                        {b.index}. {b.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/70 px-3.5 py-2.5 text-xs">
              <span className="font-semibold text-foreground">Âm lịch quy đổi:</span>
              <Badge variant="outline">
                Năm {resolvedLunar.yearCan ? `${resolvedLunar.yearCan} ` : ""}
                {resolvedLunar.yearChi} ({resolvedLunar.yearPolarity})
              </Badge>
              <Badge variant="outline">
                Tháng {resolvedLunar.month}
                {resolvedLunar.isLeapMonth ? " (nhuận)" : ""}
              </Badge>
              <Badge variant="outline">Ngày {resolvedLunar.day}</Badge>
              <Badge variant="default">
                Giờ {resolvedLunar.hourChi} ({resolvedLunar.hourChiIndex})
              </Badge>
              {resolvedLunar.isBoundaryHour && (
                <Badge variant="warning" className="ml-auto">
                  <AlertTriangle className="h-3 w-3" />
                  Đang ở Giờ Khe (giao giờ)
                </Badge>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
