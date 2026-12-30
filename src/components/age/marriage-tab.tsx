"use client";

import { useMemo, useState } from "react";
import { Heart } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/primitives";
import { PairDetailCard } from "@/components/age/pair-detail-card";
import { TabGuideBox } from "@/components/age/tab-guide-box";
import { YearInput } from "@/components/age/year-input";
import { scanMarriageYears } from "@/lib/age/family-analysis";
import { buildPersonProfile } from "@/lib/age/person-profile";
import { clampYear } from "@/lib/age/family-storage";
import type { DivinationSchool, Gender } from "@/types/age";

interface MarriageTabProps {
  defaultYear: number;
  school: DivinationSchool;
}

export function MarriageTab({ defaultYear, school }: MarriageTabProps) {
  const [selfYear, setSelfYear] = useState<number>(defaultYear);
  const [selfGender, setSelfGender] = useState<Gender>("Nam");
  const [range, setRange] = useState<number>(8);

  const selfProfile = useMemo(
    () => buildPersonProfile(selfYear, selfGender, school),
    [selfYear, selfGender, school]
  );

  const candidates = useMemo(
    () =>
      scanMarriageYears({
        selfYear,
        selfGender,
        minPartnerYear: clampYear(selfYear - range),
        maxPartnerYear: clampYear(selfYear + range),
        school,
      }),
    [selfYear, selfGender, range, school]
  );

  return (
    <div className="space-y-6">
      <TabGuideBox
        purpose="Tìm nhanh những năm sinh hợp nhất để kết hôn với bạn, giúp hai vợ chồng dễ đồng hành, hỗ trợ nhau trong cuộc sống và sự nghiệp."
        steps="Nhập năm sinh 4 chữ số của bạn → chọn giới tính và biên độ chênh lệch tuổi → xem danh sách xếp hạng từ cao xuống thấp và bấm mở chi tiết từng tuổi."
        goodResult="Các tuổi đạt từ 65/100 trở lên (Cát / Đại Cát) là rất thuận; đẹp nhất khi Thiên Can chồng sinh vợ và Thân Mệnh vợ dưỡng chồng."
      />

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-primary" />
            Chọn Tuổi Kết Hôn
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground">
                Năm sinh của bạn
              </label>
              <YearInput
                value={selfYear}
                onChange={setSelfYear}
                min={1900}
                max={2050}
                className="mt-1"
                placeholder="VD: 1995"
                ariaLabel="Năm sinh của bạn"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">
                Giới tính của bạn
              </label>
              <select
                value={selfGender}
                onChange={(e) => setSelfGender(e.target.value as Gender)}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
              >
                <option value="Nam">Nam (tìm tuổi Vợ)</option>
                <option value="Nữ">Nữ (tìm tuổi Chồng)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-foreground">
                Biên độ chênh lệch (± năm)
              </label>
              <select
                value={range}
                onChange={(e) => setRange(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none"
              >
                <option value={5}>± 5 tuổi</option>
                <option value={8}>± 8 tuổi</option>
                <option value={10}>± 10 tuổi</option>
                <option value={12}>± 12 tuổi</option>
              </select>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-muted/20 px-3.5 py-2.5 text-xs text-muted-foreground">
            <strong className="text-foreground">Bản mệnh của bạn:</strong>{" "}
            {selfProfile.canChi} ({selfProfile.year}) · {selfProfile.napAmName} ·
            Can Hà Đồ {selfProfile.haDoPalace} ({selfProfile.haDoElement}) · Cung{" "}
            {selfProfile.menhQuai} ({selfProfile.menhTrach}).
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Xếp Hạng Tuổi {selfGender === "Nam" ? "Vợ" : "Chồng"} Hợp Nhất (
          {candidates.length} tuổi)
        </h2>
        {candidates.map((item, idx) => (
          <PairDetailCard
            key={item.year}
            pair={{
              ...item.evaluation,
              label: `#${idx + 1} · ${selfGender === "Nam" ? "Vợ" : "Chồng"} ${item.profile.canChi} (${item.year})`,
            }}
            defaultOpen={idx === 0}
          />
        ))}
      </div>
    </div>
  );
}
