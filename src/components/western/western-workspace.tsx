"use client";

import { useState } from "react";
import { Hash, Sparkles } from "lucide-react";
import { AstrologyTab } from "@/components/western/astrology-tab";
import { NumerologyTab } from "@/components/western/numerology-tab";
import { ModuleAiChatPanel } from "@/components/shared/module-ai-chat-panel";
import { SaveJournalButton } from "@/components/shared/save-journal-button";
import { cn } from "@/lib/utils";

export function WesternWorkspace() {
  const [tab, setTab] = useState<"numerology" | "astrology">("numerology");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-border bg-white/95 p-1.5 shadow-xs sm:inline-flex">
          <button
            type="button"
            onClick={() => setTab("numerology")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm cursor-pointer",
              tab === "numerology"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Hash className="h-4 w-4" />
            Thần Số Học (Pythagoras)
          </button>
          <button
            type="button"
            onClick={() => setTab("astrology")}
            className={cn(
              "flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-colors sm:text-sm cursor-pointer",
              tab === "astrology"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Sparkles className="h-4 w-4" />
            Chiêm Tinh Học (12 Cung)
          </button>
        </div>

        <SaveJournalButton
          methodId="phuong-tay"
          methodName={tab === "numerology" ? "Thần Số Học Pythagoras" : "Chiêm Tinh Học 12 Cung"}
          question={`Tra cứu ${tab === "numerology" ? "Thần Số Học" : "Bản Đồ Sao Chiêm Tinh"}`}
          solarLabel={new Date().toISOString().slice(0, 10)}
          lunarLabel="Hệ Phương Tây"
          resultTitle={tab === "numerology" ? "Hồ sơ Thần Số Học Pythagoras" : "Bản đồ sao Sun · Moon · Ascendant"}
          resultSummary="Lưu dấu mốc tra cứu Phương Tây để theo dõi và ghi chú nghiệm chứng."
        />
      </div>

      {tab === "numerology" ? <NumerologyTab /> : <AstrologyTab />}

      <ModuleAiChatPanel
        moduleName={`Phương Tây (${tab === "numerology" ? "Thần Số Học Pythagoras" : "Chiêm Tinh Học 12 Cung"})`}
        schoolLabel="Pythagoras & Western Astrology"
        contextSummary={`Người dùng đang xem tab ${tab === "numerology" ? "Thần Số Học Pythagoras (Đường Đời, Sứ Mệnh, Linh Hồn, Biểu Đồ Ngày Sinh, 4 Đỉnh Cao)" : "Chiêm Tinh Học (Sun Sign, Moon Sign, Ascendant/Cung Mọc, Bản Đồ Sao & Synastry)"}.`}
        suggestedQuestions={[
          "Số Đường Đời / Cung Mọc có ý nghĩa thực tế gì cho định hướng nghề nghiệp?",
          "Cách kết hợp góc nhìn Thần Số Học / Chiêm Tinh phương Tây với Tử Vi phương Đông?",
          "Trong giai đoạn Đỉnh Cao & Năm Cá Nhân hiện tại nên tập trung phát triển điều gì?",
          "Giải thích ý nghĩa tương hợp (Synastry) giữa Sun, Moon và Ascendant trong mối quan hệ.",
        ]}
      />
    </div>
  );
}
