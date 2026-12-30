"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Baby, Sparkles } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { getRatingBadgeClass } from "@/components/age/pair-detail-card";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { YearInput } from "@/components/age/year-input";
import { scanBestBirthYears } from "@/lib/age/family-analysis";
import { cn } from "@/lib/utils";
import type {
  DivinationSchool,
  FamilyProfileInput,
  Gender,
  SclvPreset,
} from "@/types/age";

interface BirthYearTabProps {
  profile: FamilyProfileInput;
  school: DivinationSchool;
  onJumpToSclv: (preset: SclvPreset) => void;
}

export function BirthYearTab({
  profile,
  school,
  onJumpToSclv,
}: BirthYearTabProps) {
  const [startYear, setStartYear] = useState<number>(2026);
  const [endYear, setEndYear] = useState<number>(2035);

  const candidates = useMemo(
    () =>
      scanBestBirthYears({
        husbandYear: profile.husbandYear,
        wifeYear: profile.wifeYear,
        existingChildren: profile.children,
        startYear,
        endYear,
        school,
      }),
    [profile, startYear, endYear, school]
  );

  const top3 = candidates.slice(0, 3);

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Tìm trước năm sinh con hợp tuổi Bố, Mẹ và anh chị để đón thêm thành viên mới giúp gia đạo vững vàng, hóa giải xung khắc."
        steps="Nhập khoảng năm dự sinh (VD: 2026–2035) → so sánh 2 cột Bé Trai và Bé Gái → bấm «Lọc tháng cấn bầu SCLV» ngay trên năm ưng ý."
        goodResult="Ưu tiên Top 3 năm có điểm toàn gia từ 65–80/100 trở lên (Cát / Đại Cát) và điểm cặp Mẹ – Con cao."
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Baby className="h-5 w-5 text-primary" />
            Chọn Năm Sinh Con Tối Ưu Toàn Gia
          </CardTitle>
          <p className="text-xs text-muted-foreground">
            Đang tính theo Bố ({profile.husbandYear}), Mẹ ({profile.wifeYear})
            {profile.children.length > 0
              ? ` và ${profile.children.length} con hiện tại`
              : ""}{" "}
            (chỉnh sửa tuổi bố mẹ ở Tab «Luận Gia Đình»).
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-foreground">
                Từ năm dự sinh
              </label>
              <YearInput
                value={startYear}
                onChange={setStartYear}
                min={1950}
                max={2090}
                className="mt-1"
                placeholder="VD: 2026"
                ariaLabel="Từ năm dự sinh"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground">
                Đến năm dự sinh
              </label>
              <YearInput
                value={endYear}
                onChange={setEndYear}
                min={1950}
                max={2090}
                className="mt-1"
                placeholder="VD: 2035"
                ariaLabel="Đến năm dự sinh"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top 3 năm đẹp nhất */}
      {top3.length > 0 && (
        <div className="grid gap-4 md:grid-cols-3">
          {top3.map((item, idx) => (
            <Card
              key={item.year}
              className={cn(
                idx === 0 && "border-primary/40 bg-primary/[0.03]"
              )}
            >
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    <Sparkles className="h-3.5 w-3.5" />
                    Top {idx + 1}
                  </span>
                  <Badge className="text-xs">{item.canChi}</Badge>
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-foreground">
                    Năm {item.year}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.napAmName} ({item.napAmElement})
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-lg border border-border bg-card p-2">
                    <div className="font-medium text-muted-foreground">
                      Bé Trai
                    </div>
                    <div className="mt-0.5 text-base font-bold text-foreground">
                      {item.boyScore}/100
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Mẹ {item.boyMotherScore} · Cha {item.boyFatherScore}
                    </div>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-2">
                    <div className="font-medium text-muted-foreground">
                      Bé Gái
                    </div>
                    <div className="mt-0.5 text-base font-bold text-foreground">
                      {item.girlScore}/100
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      Mẹ {item.girlMotherScore} · Cha {item.girlFatherScore}
                    </div>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  className="w-full"
                  onClick={() =>
                    onJumpToSclv({
                      husbandYear: profile.husbandYear,
                      wifeYear: profile.wifeYear,
                      targetBirthYear: item.year,
                      targetGender: item.bestGender,
                    })
                  }
                >
                  Lọc tháng cấn bầu SCLV ({item.bestGender === "Nam" ? "Trai" : "Gái"})
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Bảng xếp hạng đầy đủ */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Bảng Xếp Hạng Tất Cả Các Năm ({candidates.length} năm)
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Năm / Can Chi</th>
                <th className="py-2 pr-3 font-semibold">Nạp Âm</th>
                <th className="py-2 pr-3 font-semibold">Bé Trai (Toàn gia)</th>
                <th className="py-2 pr-3 font-semibold">Bé Gái (Toàn gia)</th>
                <th className="py-2 text-right font-semibold">Lọc SCLV</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {candidates.map((item) => {
                const triggerSclv = (g: Gender) =>
                  onJumpToSclv({
                    husbandYear: profile.husbandYear,
                    wifeYear: profile.wifeYear,
                    targetBirthYear: item.year,
                    targetGender: g,
                  });

                return (
                  <tr key={item.year} className="hover:bg-muted/30">
                    <td className="py-2.5 pr-3 font-semibold text-foreground">
                      {item.year} · {item.canChi}
                    </td>
                    <td className="py-2.5 pr-3 text-muted-foreground">
                      {item.napAmName}
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge
                        className={cn(
                          "text-[11px]",
                          getRatingBadgeClass(item.boyRating)
                        )}
                      >
                        {item.boyScore}/100 · {item.boyRating}
                      </Badge>
                    </td>
                    <td className="py-2.5 pr-3">
                      <Badge
                        className={cn(
                          "text-[11px]",
                          getRatingBadgeClass(item.girlRating)
                        )}
                      >
                        {item.girlScore}/100 · {item.girlRating}
                      </Badge>
                    </td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex gap-1.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-[11px]"
                          onClick={() => triggerSclv("Nam")}
                        >
                          Trai
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-[11px]"
                          onClick={() => triggerSclv("Nữ")}
                        >
                          Gái
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
