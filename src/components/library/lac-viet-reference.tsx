"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@/components/ui/primitives";
import {
  BRANCHES_META,
  CLASSIC_NAP_AM_PAIRS,
  NAP_AM_PAIRS,
  STEMS_META,
} from "@/data/lac-viet-age-tables";
import { cn } from "@/lib/utils";

export function LacVietReference() {
  const [query, setQuery] = useState<string>("");
  const [onlySwapped, setOnlySwapped] = useState<boolean>(false);

  const hoaGiapRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NAP_AM_PAIRS.map((lvPair, idx) => {
      const classicPair = CLASSIC_NAP_AM_PAIRS[idx];
      const stem1 = STEMS_META[(idx * 2) % 10].name;
      const chi1 = BRANCHES_META[(idx * 2) % 12].name;
      const stem2 = STEMS_META[(idx * 2 + 1) % 10].name;
      const chi2 = BRANCHES_META[(idx * 2 + 1) % 12].name;
      const canChiPair = `${stem1} ${chi1} · ${stem2} ${chi2}`;
      const isSwapped = lvPair.element !== classicPair.element;
      const sampleYear1 = 1924 + idx * 2;
      const sampleYear2 = 1984 + idx * 2;

      return {
        index: idx + 1,
        canChiPair,
        sampleYears: `${sampleYear1}/${sampleYear1 + 1}, ${sampleYear2}/${sampleYear2 + 1}`,
        lvName: lvPair.name,
        lvElement: lvPair.element,
        classicName: classicPair.name,
        classicElement: classicPair.element,
        isSwapped,
      };
    }).filter((row) => {
      if (onlySwapped && !row.isSwapped) return false;
      if (!q) return true;
      return (
        row.canChiPair.toLowerCase().includes(q) ||
        row.lvName.toLowerCase().includes(q) ||
        row.classicName.toLowerCase().includes(q) ||
        row.sampleYears.includes(q)
      );
    });
  }, [query, onlySwapped]);

  return (
    <div className="space-y-6">
      {/* 1. 10 Thiên Can trên Hà Đồ Lạc Việt */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            10 Thiên Can Phối Độ Số Hà Đồ Lạc Việt
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Thiên Can</th>
                <th className="py-2 pr-3 font-semibold">Bản hành Can</th>
                <th className="py-2 pr-3 font-semibold">Độ số Hà Đồ</th>
                <th className="py-2 pr-3 font-semibold">Cung Hà Đồ</th>
                <th className="py-2 font-semibold">Hành trên Hà Đồ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {STEMS_META.map((s) => (
                <tr key={s.name} className="hover:bg-muted/30">
                  <td className="py-2 pr-3 font-semibold text-foreground">
                    {s.name} ({s.polarity})
                  </td>
                  <td className="py-2 pr-3">{s.element}</td>
                  <td className="py-2 pr-3 font-bold text-primary">
                    Số {s.haDoNumber}
                  </td>
                  <td className="py-2 pr-3">{s.haDoPalace}</td>
                  <td className="py-2 font-medium text-foreground">
                    {s.haDoPolarity} {s.haDoElement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* 2. Cung Phi đối chiếu 2 hệ */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Đối Chiếu Cung Phi &amp; Hậu Thiên: Hệ Lạc Việt vs Hệ Phổ Biến
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-xs sm:grid-cols-2">
          <div className="rounded-lg border border-primary/25 bg-primary/[0.03] p-3.5 space-y-1.5">
            <div className="font-semibold text-primary">
              Hệ Lạc Việt (Nguyễn Vũ Tuấn Anh)
            </div>
            <p className="text-muted-foreground">
              • <strong>Cung Phi:</strong> Số <strong>7 = Ly</strong> (Hỏa), Số{" "}
              <strong>9 = Đoài</strong> (Kim).
            </p>
            <p className="text-muted-foreground">
              • <strong>Hậu Thiên Bát Quái:</strong> Đổi chỗ{" "}
              <strong>Khôn ↔ Tốn</strong> (Khôn ở Đông Nam số 2 · Âm Hỏa đới
              Thổ; Tốn ở Tây Nam số 4 · Âm Kim; Càn Tây Bắc số 6 · Âm Kim đới
              Thủy; Cấn Đông Bắc số 8 · Âm Mộc).
            </p>
            <p className="text-muted-foreground">
              • <strong>Lạc Thư Hoa Giáp:</strong> Đổi chỗ toàn bộ 6 cặp{" "}
              <strong>Thủy ↔ Hỏa</strong> (VD: 1982 Nhâm Tuất → Thiên Thượng
              Hỏa).
            </p>
          </div>

          <div className="rounded-lg border border-border bg-muted/20 p-3.5 space-y-1.5">
            <div className="font-semibold text-foreground">
              Hệ Phổ Biến (Truyền Thống)
            </div>
            <p className="text-muted-foreground">
              • <strong>Cung Phi:</strong> Số <strong>7 = Đoài</strong> (Kim),
              Số <strong>9 = Ly</strong> (Hỏa).
            </p>
            <p className="text-muted-foreground">
              • <strong>Hậu Thiên Văn Vương:</strong> Tốn ở Đông Nam (Mộc), Khôn
              ở Tây Nam (Thổ), Càn ở Tây Bắc (Kim), Cấn ở Đông Bắc (Thổ).
            </p>
            <p className="text-muted-foreground">
              • <strong>Lục Thập Hoa Giáp:</strong> Giữ nguyên bảng nạp âm cổ
              điển (VD: 1982 Nhâm Tuất → Đại Hải Thủy).
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 3. Bảng 30 cặp Hoa Giáp đối chiếu 2 hệ */}
      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">
              Bảng 60 Hoa Giáp Đối Chiếu (Lạc Thư Hoa Giáp vs Lục Thập Hoa Giáp)
            </CardTitle>
            <label className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-foreground">
              <input
                type="checkbox"
                checked={onlySwapped}
                onChange={(e) => setOnlySwapped(e.target.checked)}
                className="h-4 w-4 accent-primary"
              />
              Chỉ hiện 12 cặp đổi Thủy ↔ Hỏa
            </label>
          </div>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm theo Can Chi, năm sinh (VD: 1982, Nhâm Tuất, Hỏa, Thủy...)"
              className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3.5 text-sm focus:border-primary focus:outline-none"
            />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <table className="w-full min-w-[660px] text-left text-xs">
            <thead>
              <tr className="border-b border-border text-muted-foreground">
                <th className="py-2 pr-3 font-semibold">Cặp Can Chi</th>
                <th className="py-2 pr-3 font-semibold">Năm tiêu biểu</th>
                <th className="py-2 pr-3 font-semibold">
                  Lạc Thư Hoa Giáp (Lạc Việt)
                </th>
                <th className="py-2 font-semibold">
                  Lục Thập Hoa Giáp (Phổ Biến)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {hoaGiapRows.map((row) => (
                <tr
                  key={row.index}
                  className={cn(
                    row.isSwapped ? "bg-amber-50/60" : "hover:bg-muted/30"
                  )}
                >
                  <td className="py-2 pr-3 font-semibold text-foreground">
                    {row.canChiPair}
                  </td>
                  <td className="py-2 pr-3 text-muted-foreground">
                    {row.sampleYears}
                  </td>
                  <td className="py-2 pr-3 font-semibold text-primary">
                    {row.lvName}
                    {row.isSwapped && (
                      <Badge className="ml-1.5 text-[10px]" variant="warning">
                        Đổi Thủy↔Hỏa
                      </Badge>
                    )}
                  </td>
                  <td className="py-2 text-muted-foreground">
                    {row.classicName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
