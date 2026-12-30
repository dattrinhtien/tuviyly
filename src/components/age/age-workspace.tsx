"use client";

import { useEffect, useState } from "react";
import { Baby, CalendarHeart, Heart, Users } from "lucide-react";
import { BirthYearTab } from "@/components/age/birth-year-tab";
import { FamilyTab } from "@/components/age/family-tab";
import { MarriageTab } from "@/components/age/marriage-tab";
import { SclvTab } from "@/components/age/sclv-tab";
import { ModuleAiChatPanel } from "@/components/shared/module-ai-chat-panel";
import { SaveJournalButton } from "@/components/shared/save-journal-button";
import { Button } from "@/components/ui/primitives";
import {
  DEFAULT_FAMILY_PROFILE,
  loadFamilyProfile,
  saveFamilyProfile,
} from "@/lib/age/family-storage";
import { cn } from "@/lib/utils";
import type {
  DivinationSchool,
  FamilyProfileInput,
  SclvPreset,
} from "@/types/age";

type AgeTabId = "family" | "birth-year" | "marriage" | "sclv";

const TABS: Array<{
  id: AgeTabId;
  label: string;
  shortLabel: string;
  icon: typeof Users;
}> = [
  { id: "family", label: "Luận Gia Đình", shortLabel: "Gia Đình", icon: Users },
  {
    id: "birth-year",
    label: "Chọn Năm Sinh Con",
    shortLabel: "Năm Sinh Con",
    icon: Baby,
  },
  {
    id: "marriage",
    label: "Chọn Tuổi Kết Hôn",
    shortLabel: "Kết Hôn",
    icon: Heart,
  },
  {
    id: "sclv",
    label: "Sinh Con Trai/Gái (SCLV)",
    shortLabel: "SCLV",
    icon: CalendarHeart,
  },
];

export function AgeWorkspace() {
  const [activeTab, setActiveTab] = useState<AgeTabId>("family");
  const [school, setSchool] = useState<DivinationSchool>("lac-viet");
  const [profile, setProfile] = useState<FamilyProfileInput>(
    DEFAULT_FAMILY_PROFILE
  );
  const [sclvPreset, setSclvPreset] = useState<SclvPreset | null>(null);

  useEffect(() => {
    setProfile(loadFamilyProfile());
  }, []);

  const handleProfileChange = (next: FamilyProfileInput) => {
    setProfile(next);
    saveFamilyProfile(next);
  };

  const handleJumpToSclv = (preset: SclvPreset) => {
    setSclvPreset(preset);
    setActiveTab("sclv");
  };

  return (
    <div className="space-y-6">
      {/* Thanh 4 Tab chuẩn Mobile-First + nút Lưu Nhật Ký */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex-1 overflow-x-auto pb-1">
          <div className="inline-flex min-w-full gap-1.5 rounded-xl border border-border bg-card p-1.5 sm:grid sm:grid-cols-4">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors sm:text-sm cursor-pointer",
                    active
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden md:inline">{tab.label}</span>
                  <span className="md:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
        <SaveJournalButton
          methodId="luan-tuoi"
          methodName={`Luận Tuổi & SCLV (${school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Phổ Biến"})`}
          question={`Hồ sơ gia đình: Chồng ${profile.husbandYear} · Vợ ${profile.wifeYear}`}
          solarLabel={new Date().toISOString().slice(0, 10)}
          lunarLabel={`Tab: ${activeTab}`}
          resultTitle={`Chồng ${profile.husbandYear} – Vợ ${profile.wifeYear}${profile.children.length ? ` (${profile.children.length} con)` : ""}`}
          resultSummary={`Lưu mốc đối chiếu tương tác gia đình / chọn năm sinh con / SCLV theo ${school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Phổ Biến"}.`}
          className="shrink-0"
        />
      </div>

      {/* Chọn Hệ Phái cho Luận Tuổi (Tab 1–3) */}
      {activeTab !== "sclv" && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-primary/20 bg-primary/[0.03] px-3.5 py-2.5">
          <div className="text-xs text-muted-foreground">
            <strong className="text-foreground">Hệ quy chiếu:</strong>{" "}
            {school === "lac-viet"
              ? "Hệ Lạc Việt (Lạc Thư Hoa Giáp đổi Thủy–Hỏa · Cung Phi 7=Ly, 9=Đoài)"
              : "Hệ Phổ Biến (Lục Thập Hoa Giáp truyền thống · Cung Phi 7=Đoài, 9=Ly)"}
          </div>
          <div className="inline-flex rounded-lg border border-border bg-card p-0.5">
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
              Hệ Phổ Biến
            </Button>
          </div>
        </div>
      )}

      {activeTab === "family" && (
        <FamilyTab
          profile={profile}
          school={school}
          onChange={handleProfileChange}
        />
      )}
      {activeTab === "birth-year" && (
        <BirthYearTab
          profile={profile}
          school={school}
          onJumpToSclv={handleJumpToSclv}
        />
      )}
      {activeTab === "marriage" && (
        <MarriageTab defaultYear={profile.husbandYear} school={school} />
      )}
      {activeTab === "sclv" && (
        <SclvTab
          defaultHusbandYear={profile.husbandYear}
          defaultWifeYear={profile.wifeYear}
          preset={sclvPreset}
        />
      )}

      <ModuleAiChatPanel
        moduleName="Luận Tuổi & Sinh Con Lạc Việt (SCLV)"
        schoolLabel={school === "lac-viet" ? "Hệ Lạc Việt" : "Hệ Phổ Biến"}
        contextSummary={JSON.stringify({
          tabDangXem: activeTab,
          boMe: { namSinhChong: profile.husbandYear, namSinhVo: profile.wifeYear, namSinhCacCon: profile.children },
          ghiChu: "Người dùng đang xem phân tích tương tác gia đình, chọn năm sinh con, tuổi kết hôn hoặc bảng SCLV.",
        })}
        suggestedQuestions={[
          "Tương tác giữa hai vợ chồng (Can, Nạp âm, Cung Phi, Địa Chi) có điểm nào thuận và nghịch?",
          "Nếu có điểm xung khắc giữa bố mẹ và con, nên cân bằng không gian sống hay màu sắc thế nào?",
          "Giải thích cách đọc bảng SCLV (Hoàng Cung + 3 tầng) để chọn tháng thụ thai phù hợp.",
          "Khi chọn năm sinh con hoặc tuổi kết hôn, ưu tiên Thiên Can hay Thân Mệnh quan trọng hơn?",
        ]}
      />
    </div>
  );
}
