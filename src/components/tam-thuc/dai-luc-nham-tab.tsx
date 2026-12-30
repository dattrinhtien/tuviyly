"use client";

import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import type { DaiLucNhamResult } from "@/types/tam-thuc";

interface DaiLucNhamTabProps {
  result: DaiLucNhamResult;
}

export function DaiLucNhamTab({ result }: DaiLucNhamTabProps) {
  return (
    <div className="space-y-5">
      <Card className="border-primary/25 bg-primary/[0.03]">
        <CardContent className="space-y-2 p-4 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Nguyệt Tướng: {result.monthGeneral}</Badge>
            <Badge variant="outline">
              Quý Nhân ({result.isDaytime ? "Ngày" : "Đêm"}): {result.nobleBranch}
            </Badge>
            <Badge variant="outline">{result.patternName}</Badge>
          </div>
          <p className="text-sm text-foreground">{result.summary}</p>
        </CardContent>
      </Card>

      {/* Tam Truyền */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            Tam Truyền (Khởi Đầu → Diễn Biến → Kết Cục)
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3 text-xs">
          {result.threeTransmissions.map((tr) => (
            <div
              key={tr.stage}
              className="rounded-xl border border-primary/20 bg-primary/[0.03] p-3.5"
            >
              <div className="font-semibold text-primary">{tr.stage}</div>
              <div className="mt-1.5 flex items-baseline justify-between">
                <span className="font-serif text-xl font-bold text-foreground">
                  {tr.branch}
                </span>
                <Badge variant="outline" className="text-[11px]">
                  {tr.general}
                </Badge>
              </div>
              <div className="mt-1.5 font-medium text-foreground">
                Lục Thân: {tr.liuQin}
              </div>
              <p className="mt-1 text-muted-foreground">{tr.note}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Tứ Khóa */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Tứ Khóa (4 Khóa Can – Chi Ngày)</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-3 lg:grid-cols-4 text-xs">
          {result.fourLessons.map((l) => (
            <div
              key={l.index}
              className="rounded-xl border border-border bg-card p-3 text-center"
            >
              <div className="text-[11px] font-semibold text-muted-foreground">
                {l.label}
              </div>
              <div className="mt-1 text-[11px] font-medium text-primary">
                {l.general}
              </div>
              <div className="mt-1 font-serif text-lg font-bold text-foreground">
                {l.upper}
              </div>
              <div className="my-1 border-t border-dashed border-border" />
              <div className="font-medium text-muted-foreground">{l.lower}</div>
              <div className="mt-1.5 text-[11px] text-emerald-800">
                {l.relation}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Thiên Địa Bàn 12 cung */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            Thiên Địa Bàn &amp; 12 Thiên Tướng
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6 text-xs">
          {result.heavenToEarth.map((cell) => (
            <div
              key={cell.earth}
              className="rounded-lg border border-border bg-muted/20 p-2.5 text-center"
            >
              <div className="text-[10px] font-semibold text-primary">
                {cell.general}
              </div>
              <div className="mt-0.5 font-serif text-sm font-bold text-foreground">
                Thiên {cell.heaven}
              </div>
              <div className="text-[11px] text-muted-foreground">
                Địa {cell.earth}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
