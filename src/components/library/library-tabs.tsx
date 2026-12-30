"use client";

import { useMemo, useState } from "react";
import { BookOpen, Search } from "lucide-react";
import { HexagramLines } from "@/components/divination/hexagram-lines";
import { IChingScripturePanel } from "@/components/divination/iching-scripture-panel";
import { BatCucDictionary } from "@/components/library/bat-cuc-dictionary";
import { LacVietReference } from "@/components/library/lac-viet-reference";
import { MethodGuidesList } from "@/components/library/method-guides-list";
import { PalacesList } from "@/components/library/palaces-list";
import { SolarHourTable } from "@/components/library/solar-hour-table";
import { TamThucDictionary } from "@/components/library/tam-thuc-dictionary";
import { TrachNhatDictionary } from "@/components/library/trach-nhat-dictionary";
import { TrigramOmenDictionary } from "@/components/library/trigram-omen-dictionary";
import { TuViDictionary } from "@/components/library/tu-vi-dictionary";
import { WesternDictionary } from "@/components/library/western-dictionary";
import { Badge, Button, Card, CardContent } from "@/components/ui/primitives";
import { ICHING_HEXAGRAMS, TRIGRAMS } from "@/data/iching-hexagrams";
import { getHexagramScripture } from "@/data/iching-texts";
import { LVDT_HEXAGRAMS } from "@/data/lvdt-dictionary";
import { cn } from "@/lib/utils";

type LibraryDivision = "guides" | "phuong-dong" | "phuong-tay";

type EasternTab =
  | "tu-vi-ref"
  | "lvdt-48"
  | "palaces"
  | "lac-viet-ref"
  | "trigram-omens"
  | "iching-64"
  | "trach-nhat-ref"
  | "tam-thuc-ref"
  | "bat-cuc"
  | "solar-hours";

const EASTERN_LAC_VIET_TABS: Array<{ id: EasternTab; label: string }> = [
  { id: "tu-vi-ref", label: "Tử Vi & Y Lý" },
  { id: "lvdt-48", label: "48 Quẻ Lạc Việt" },
  { id: "palaces", label: "8 Bát Môn & 6 Lục Nhâm" },
  { id: "lac-viet-ref", label: "Lạc Thư & Hà Đồ" },
  { id: "trigram-omens", label: "Tượng Bát Quái" },
];

const EASTERN_CLASSIC_TABS: Array<{ id: EasternTab; label: string }> = [
  { id: "iching-64", label: "64 Quẻ Kinh Dịch" },
  { id: "trach-nhat-ref", label: "12 Trực & 28 Sao" },
  { id: "tam-thuc-ref", label: "Từ Điển Tam Thức" },
  { id: "bat-cuc", label: "Bát Cực Linh Số" },
  { id: "solar-hours", label: "Bảng Giờ Mặt Trời VN" },
];

export function LibraryTabs() {
  const [division, setDivision] = useState<LibraryDivision>("guides");
  const [easternTab, setEasternTab] = useState<EasternTab>("lvdt-48");
  const [query, setQuery] = useState<string>("");
  const [polarityFilter, setPolarityFilter] = useState<"all" | "Dương" | "Âm">(
    "all"
  );
  const [selectedKingWen, setSelectedKingWen] = useState<number | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredLvdt = useMemo(() => {
    return LVDT_HEXAGRAMS.filter((item) => {
      if (polarityFilter !== "all" && item.yearPolarity !== polarityFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [polarityFilter, normalizedQuery]);

  const filteredIChing = useMemo(() => {
    if (!normalizedQuery) return ICHING_HEXAGRAMS;
    return ICHING_HEXAGRAMS.filter(
      (h) =>
        h.name.toLowerCase().includes(normalizedQuery) ||
        h.hanViet.toLowerCase().includes(normalizedQuery) ||
        h.summary.toLowerCase().includes(normalizedQuery) ||
        String(h.kingWen) === normalizedQuery
    );
  }, [normalizedQuery]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Thư Viện &amp; Từ Điển Lý Học Đông – Tây
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tra cứu cẩm nang các phương pháp dự báo, từ điển Phương Đông (Hệ Lạc
          Việt &amp; Hệ Truyền Thống) và từ điển Phương Tây.
        </p>
      </div>

      {/* 3 Phân khu ngang hàng: Cẩm Nang · Phương Đông · Phương Tây */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {(
          [
            {
              id: "guides",
              title: "Cẩm Nang Phương Pháp",
              sub: "Nguồn gốc · Ý nghĩa · Cách lập & luận",
            },
            {
              id: "phuong-dong",
              title: "Từ Điển Phương Đông",
              sub: "Hệ Lạc Việt (NVTA) & Hệ Truyền Thống",
            },
            {
              id: "phuong-tay",
              title: "Từ Điển Phương Tây",
              sub: "Thần Số Học · 12 Cung Hoàng Đạo",
            },
          ] as const
        ).map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDivision(d.id)}
            className={cn(
              "rounded-xl border p-3.5 text-left transition-all cursor-pointer",
              division === d.id
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted/40"
            )}
          >
            <div className="font-serif text-sm font-bold sm:text-base">
              {d.title}
            </div>
            <div
              className={cn(
                "mt-0.5 text-[11px]",
                division === d.id
                  ? "text-primary-foreground/90"
                  : "text-muted-foreground"
              )}
            >
              {d.sub}
            </div>
          </button>
        ))}
      </div>

      {/* Phân khu 1: Cẩm Nang Phương Pháp */}
      {division === "guides" && <MethodGuidesList />}

      {/* Phân khu 2: Phương Đông (gộp Hệ Lạc Việt & Hệ Truyền Thống rõ ràng) */}
      {division === "phuong-dong" && (
        <div className="space-y-5">
          <div className="grid gap-3 lg:grid-cols-2">
            <div className="rounded-xl border border-emerald-300/80 bg-emerald-50/75 p-3">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-emerald-900">
                Hệ Lạc Việt (Nguyễn Vũ Tuấn Anh)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EASTERN_LAC_VIET_TABS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEasternTab(item.id)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      easternTab === item.id
                        ? "border-emerald-700 bg-emerald-700 text-white shadow-xs"
                        : "border-emerald-200 bg-white text-foreground hover:border-emerald-400"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-amber-300/80 bg-amber-50/75 p-3">
              <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-amber-950">
                Hệ Truyền Thống (Phổ Biến)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {EASTERN_CLASSIC_TABS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEasternTab(item.id)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                      easternTab === item.id
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-amber-200 bg-white text-foreground hover:border-amber-400"
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {(easternTab === "lvdt-48" || easternTab === "iching-64") && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    easternTab === "lvdt-48"
                      ? "Tìm theo tên quẻ hoặc từ khóa (ví dụ: Đỗ Đại An, công danh...)"
                      : "Tìm theo tên quẻ, số quẻ (1-64) hoặc ý nghĩa..."
                  }
                  className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {easternTab === "lvdt-48" && (
                <div className="inline-flex rounded-lg border border-border bg-muted p-0.5 text-xs">
                  {(["all", "Dương", "Âm"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPolarityFilter(p)}
                      className={cn(
                        "rounded-md px-3 py-1.5 font-medium transition-colors cursor-pointer",
                        polarityFilter === p
                          ? "bg-card text-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      {p === "all" ? "Tất cả (48)" : `Năm ${p} (24)`}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {easternTab === "lvdt-48" && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {filteredLvdt.map((hex) => (
                <Card key={hex.name}>
                  <CardContent className="space-y-2 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-base font-bold text-primary">
                        {hex.name}
                      </h3>
                      <Badge variant="outline">Năm {hex.yearPolarity}</Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      {hex.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {easternTab === "tu-vi-ref" && <TuViDictionary />}
          {easternTab === "palaces" && <PalacesList />}
          {easternTab === "lac-viet-ref" && <LacVietReference />}
          {easternTab === "trigram-omens" && <TrigramOmenDictionary />}
          {easternTab === "trach-nhat-ref" && <TrachNhatDictionary />}
          {easternTab === "tam-thuc-ref" && <TamThucDictionary />}
          {easternTab === "bat-cuc" && <BatCucDictionary />}
          {easternTab === "solar-hours" && <SolarHourTable />}

          {easternTab === "iching-64" && (
            <div className="space-y-4">
              {selectedKingWen !== null && (
                <div className="space-y-2">
                  <div className="flex justify-end">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedKingWen(null)}
                    >
                      Đóng kinh văn quẻ #{selectedKingWen}
                    </Button>
                  </div>
                  <IChingScripturePanel
                    hexagramName={
                      ICHING_HEXAGRAMS[selectedKingWen - 1]?.name ?? ""
                    }
                    scripture={getHexagramScripture(selectedKingWen)}
                    defaultOpen
                  />
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredIChing.map((hex) => {
                  const upperT = TRIGRAMS[hex.upper];
                  const lowerT = TRIGRAMS[hex.lower];
                  const lines = [...lowerT.lines, ...upperT.lines];
                  return (
                    <Card key={hex.kingWen}>
                      <CardContent className="space-y-3 pt-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[11px] font-semibold text-muted-foreground">
                              Quẻ #{hex.kingWen} · {upperT.name}/{lowerT.name}
                            </span>
                            <h3 className="font-serif text-base font-bold text-primary">
                              {hex.name}
                            </h3>
                          </div>
                          <HexagramLines lines={lines} compact />
                        </div>
                        <p className="text-xs leading-relaxed text-foreground/90">
                          {hex.summary}
                        </p>
                        <p className="border-t border-border pt-2 text-[11px] text-muted-foreground">
                          <strong>Lời khuyên:</strong> {hex.advice}
                        </p>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="w-full"
                          onClick={() => setSelectedKingWen(hex.kingWen)}
                        >
                          <BookOpen className="h-3.5 w-3.5" />
                          Xem Thoán từ &amp; 6 Hào từ
                        </Button>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Phân khu 3: Phương Tây */}
      {division === "phuong-tay" && <WesternDictionary />}
    </div>
  );
}
