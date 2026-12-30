"use client";

import { useMemo } from "react";
import { Plus, Sparkles, Trash2, Users } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import {
  getRatingBadgeClass,
  getScoreBarClass,
  PairDetailCard,
} from "@/components/age/pair-detail-card";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { YearInput } from "@/components/age/year-input";
import { analyzeFamily } from "@/lib/age/family-analysis";
import { clampYear } from "@/lib/age/family-storage";
import { cn } from "@/lib/utils";
import type { DivinationSchool, FamilyProfileInput, Gender } from "@/types/age";

interface FamilyTabProps {
  profile: FamilyProfileInput;
  school: DivinationSchool;
  onChange: (next: FamilyProfileInput) => void;
}

export function FamilyTab({ profile, school, onChange }: FamilyTabProps) {
  const analysis = useMemo(() => analyzeFamily(profile, school), [profile, school]);

  const handleAddChild = () => {
    if (profile.children.length >= 5) return;
    const latestYear =
      profile.children.length > 0
        ? Math.max(...profile.children.map((c) => c.year)) + 3
        : Math.min(2035, Math.max(profile.husbandYear, profile.wifeYear) + 28);
    onChange({
      ...profile,
      children: [
        ...profile.children,
        {
          id: `child-${Date.now()}-${profile.children.length}`,
          year: clampYear(latestYear),
          gender: profile.children.length % 2 === 0 ? "Nam" : "Nữ",
        },
      ],
    });
  };

  const handleUpdateChild = (
    id: string,
    patch: Partial<{ year: number; gender: Gender }>
  ) => {
    onChange({
      ...profile,
      children: profile.children.map((c) =>
        c.id === id ? { ...c, ...patch } : c
      ),
    });
  };

  const handleRemoveChild = (id: string) => {
    onChange({
      ...profile,
      children: profile.children.filter((c) => c.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Xem vợ chồng và các con đang hòa hợp hay xung khắc ở điểm nào, ai đang gánh vác nhiều và hướng cân bằng gia đạo."
        steps="Nhập năm sinh Dương lịch của Chồng, Vợ → bấm «Thêm con» (nếu đã có con) → xem Điểm Tổng Quan và bấm từng cặp để đọc chi tiết."
        goodResult="Điểm từ 65/100 trở lên (Cát / Đại Cát) là gia đạo thuận hòa. Khi đã có con, ưu tiên cặp Mẹ – Con út đạt mức Cát trở lên."
      />

      {/* Form nhập hồ sơ gia đình */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              Hồ Sơ Thành Viên Gia Đình
            </CardTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              Nhập năm sinh 4 chữ số (1900–2100). Hồ sơ được tự động lưu trên
              trình duyệt và đồng bộ sang các tab khác.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleAddChild}
            disabled={profile.children.length >= 5}
          >
            <Plus className="h-4 w-4" />
            Thêm con ({profile.children.length}/5)
          </Button>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-muted/20 p-3">
              <label className="text-xs font-semibold text-foreground">
                Chồng (Nam) – Năm sinh
              </label>
              <YearInput
                value={profile.husbandYear}
                onChange={(year) => onChange({ ...profile, husbandYear: year })}
                className="mt-1.5"
                ariaLabel="Năm sinh Chồng"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                {analysis.husband.canChi} · {analysis.husband.napAmName} · Cung{" "}
                {analysis.husband.menhQuai} ({analysis.husband.menhTrach})
              </p>
            </div>

            <div className="rounded-lg border border-border bg-muted/20 p-3">
              <label className="text-xs font-semibold text-foreground">
                Vợ (Nữ) – Năm sinh
              </label>
              <YearInput
                value={profile.wifeYear}
                onChange={(year) => onChange({ ...profile, wifeYear: year })}
                className="mt-1.5"
                ariaLabel="Năm sinh Vợ"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                {analysis.wife.canChi} · {analysis.wife.napAmName} · Cung{" "}
                {analysis.wife.menhQuai} ({analysis.wife.menhTrach})
              </p>
            </div>
          </div>

          {profile.children.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {profile.children.map((child, idx) => {
                const matched = analysis.children.find((c) => c.id === child.id);
                return (
                  <div
                    key={child.id}
                    className="rounded-lg border border-border bg-card p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-foreground">
                        {matched?.label ?? `Con ${idx + 1}`}
                        {matched?.isYoungest && (
                          <Badge className="ml-1.5 text-[10px]">Con út</Badge>
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveChild(child.id)}
                        className="rounded p-1 text-muted-foreground hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Xóa con"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex gap-2">
                      <YearInput
                        value={child.year}
                        onChange={(year) =>
                          handleUpdateChild(child.id, { year })
                        }
                        className="bg-background px-2.5 py-1.5"
                        ariaLabel={`Năm sinh con ${idx + 1}`}
                      />
                      <select
                        value={child.gender}
                        onChange={(e) =>
                          handleUpdateChild(child.id, {
                            gender: e.target.value as Gender,
                          })
                        }
                        className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm font-medium focus:border-primary focus:outline-none"
                      >
                        <option value="Nam">Nam</option>
                        <option value="Nữ">Nữ</option>
                      </select>
                    </div>
                    {matched && (
                      <p className="mt-1.5 text-[11px] text-muted-foreground">
                        {matched.profile.canChi} · {matched.profile.napAmName} ·{" "}
                        {matched.profile.menhQuai}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Tổng quan gia đình */}
      <Card className="border-primary/25 bg-primary/[0.03]">
        <CardContent className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-semibold uppercase tracking-wide text-primary">
                Điểm Tổng Quan Gia Đình (Chuẩn Lạc Việt)
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl font-bold text-foreground">
                  {analysis.familyScore}
                  <span className="text-base font-normal text-muted-foreground">
                    /100
                  </span>
                </span>
                <Badge
                  className={cn(
                    "text-xs",
                    getRatingBadgeClass(analysis.familyRating)
                  )}
                >
                  {analysis.familyRating}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                {analysis.focusSummary}
              </p>
            </div>
            <div className="w-full sm:w-56">
              <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    getScoreBarClass(analysis.familyScore)
                  )}
                  style={{ width: `${analysis.familyScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2 border-t border-border/70 pt-4 text-sm leading-relaxed text-foreground">
            {analysis.narrativeParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-primary/20 bg-card p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Gợi Ý Cân Bằng &amp; Hóa Giải
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
              {analysis.remedySuggestions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Danh sách từng cặp tương tác */}
      <div className="space-y-3">
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Chi Tiết Tương Tác Từng Cặp ({analysis.pairs.length} cặp)
        </h2>
        {analysis.pairs.map((pair, idx) => (
          <PairDetailCard key={pair.id} pair={pair} defaultOpen={idx === 0} />
        ))}
      </div>
    </div>
  );
}
