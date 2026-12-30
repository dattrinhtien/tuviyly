"use client";

import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import {
  TUVI_MAIN_STARS,
  TUVI_PALACES,
  TUVI_SCHOOL_DIFFS,
} from "@/data/tu-vi-dictionary";

export function TuViDictionary() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-serif">
            1. 14 Chính Tinh Tử Vi &amp; Tạng Phủ Y Lý Đông Y
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          {TUVI_MAIN_STARS.map((star) => (
            <div
              key={star.name}
              className="rounded-xl border border-border bg-[#eaf2ea]/50 p-3 text-xs space-y-1.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif text-sm font-bold text-primary">
                  {star.name}
                </span>
                <div className="flex gap-1.5">
                  <Badge variant="outline" className="text-[10px]">
                    {star.group}
                  </Badge>
                  <Badge variant="secondary" className="text-[10px]">
                    {star.element}
                  </Badge>
                </div>
              </div>
              <p className="text-foreground/90 leading-relaxed">{star.meaning}</p>
              <p className="border-t border-border/70 pt-1 text-[11px] text-[#1f5c35]">
                <strong>Y Lý:</strong> {star.yLyOrgan}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-serif">
            2. 12 Cung Địa Bàn &amp; Góc Nhìn Y Học Cổ Truyền
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {TUVI_PALACES.map((p) => (
            <div
              key={p.name}
              className="rounded-lg border border-border bg-white p-3 text-xs space-y-1"
            >
              <div className="font-serif text-sm font-bold text-[#1b4328]">
                Cung {p.name}
              </div>
              <p className="text-muted-foreground leading-relaxed">{p.role}</p>
              <p className="text-[11px] text-primary font-medium">
                Y Lý: {p.yLyNote}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-serif">
            3. Đối Chiếu Tử Vi Lạc Việt vs Tử Vi Đẩu Số (Tân Biên)
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Hạng mục</th>
                <th className="py-2 pr-3 font-semibold text-[#1f5c35]">
                  Hệ Lạc Việt
                </th>
                <th className="py-2 font-semibold text-primary">
                  Hệ Truyền Thống (Tân Biên)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {TUVI_SCHOOL_DIFFS.map((row) => (
                <tr key={row.aspect}>
                  <td className="py-2.5 pr-3 font-semibold text-foreground">
                    {row.aspect}
                  </td>
                  <td className="py-2.5 pr-3 text-foreground/90">
                    {row.lacViet}
                  </td>
                  <td className="py-2.5 text-muted-foreground">{row.dauSo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
