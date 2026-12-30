"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Table2 } from "lucide-react";
import { HOANG_CUNG_TABLE } from "@/data/lac-viet-age-tables";
import { cn } from "@/lib/utils";

interface SclvHoangCungTableProps {
  highlightAge?: number;
}

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

export function SclvHoangCungTable({ highlightAge }: SclvHoangCungTableProps) {
  const [open, setOpen] = useState(false);
  const ages = Object.keys(HOANG_CUNG_TABLE).map(Number);

  return (
    <div className="rounded-xl border border-border bg-card">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left hover:bg-muted/40"
      >
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Table2 className="h-4 w-4 text-primary" />
          Bảng Tra Hoàng Cung (Tầng B · Tuổi Âm Lịch Mẹ 18–45 × 12 Tháng)
        </span>
        {open ? (
          <ChevronUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>

      {open && (
        <div className="overflow-x-auto border-t border-border p-4">
          <p className="mb-3 text-xs text-muted-foreground">
            Ký hiệu: <strong className="text-sky-700">T</strong> = Bé Trai,{" "}
            <strong className="text-rose-700">G</strong> = Bé Gái. Hàng tô đậm là
            tuổi mẹ đang xét (đối chiếu khớp 4 dòng mẫu tuổi 27–30 trong tài liệu
            SCLV).
          </p>
          <table className="w-full min-w-[560px] border-collapse text-center text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-2 py-1.5 font-semibold text-foreground">
                  Tuổi mẹ
                </th>
                {MONTHS.map((m) => (
                  <th key={m} className="px-1.5 py-1.5 font-semibold">
                    T{m}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {ages.map((age) => {
                const row = HOANG_CUNG_TABLE[age] ?? "";
                const isHighlighted = highlightAge === age;
                return (
                  <tr
                    key={age}
                    className={cn(
                      isHighlighted && "bg-primary/10 font-bold"
                    )}
                  >
                    <td className="px-2 py-1 font-semibold text-foreground">
                      {age}
                    </td>
                    {MONTHS.map((m) => {
                      const ch = row[m - 1];
                      const isBoy = ch === "T";
                      return (
                        <td
                          key={m}
                          className={cn(
                            "px-1.5 py-1",
                            isBoy ? "text-sky-700" : "text-rose-700"
                          )}
                        >
                          {ch}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
