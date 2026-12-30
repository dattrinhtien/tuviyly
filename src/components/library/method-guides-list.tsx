"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Search,
} from "lucide-react";
import { Badge, Button, Card, CardContent } from "@/components/ui/primitives";
import { METHOD_GUIDES, type MethodGuideGroup } from "@/data/method-guides";
import { cn } from "@/lib/utils";

const GROUP_COUNT = (g: MethodGuideGroup) =>
  METHOD_GUIDES.filter((item) => item.group === g).length;

const GROUP_FILTERS: Array<{ id: "all" | MethodGuideGroup; label: string }> = [
  { id: "all", label: `Tất cả (${METHOD_GUIDES.length})` },
  { id: "lap-que", label: `Tử Vi · Lập Quẻ · Trạch Nhật · Tam Thức (${GROUP_COUNT("lap-que")})` },
  { id: "luan-tuoi", label: `Luận Tuổi & SCLV (${GROUP_COUNT("luan-tuoi")})` },
  { id: "day-so", label: `Dãy Số (${GROUP_COUNT("day-so")})` },
  { id: "phuong-tay", label: `Phương Tây (${GROUP_COUNT("phuong-tay")})` },
];

export function MethodGuidesList() {
  const [group, setGroup] = useState<"all" | MethodGuideGroup>("all");
  const [query, setQuery] = useState<string>("");
  const [expandedId, setExpandedId] = useState<string | null>("lvdt");

  const q = query.trim().toLowerCase();
  const filtered = useMemo(() => {
    return METHOD_GUIDES.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.origin.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.methodology.toLowerCase().includes(q)
      );
    });
  }, [group, q]);

  return (
    <div className="space-y-5">
      <Card className="border-primary/20 bg-primary/[0.03]">
        <CardContent className="flex items-start gap-2.5 p-4 text-xs leading-relaxed text-muted-foreground">
          <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <p>
            <strong className="text-foreground">
              Cẩm nang nhập môn cho người nghiên cứu &amp; thực hành:
            </strong>{" "}
            Mỗi phương pháp dưới đây được tóm gọn theo đúng 5 phần —{" "}
            <em>Nguồn gốc · Ý nghĩa · Nguyên lý · Cách lập · Cách luận</em> — giúp
            bạn hiểu bản chất và tự thực hành chuẩn xác.
          </p>
        </CardContent>
      </Card>

      {/* Tìm kiếm & Lọc nhóm */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm phương pháp (VD: Lạc Việt, Mai Hoa, Lục Nhâm, Bát Cực, SCLV...)"
            className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {GROUP_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setGroup(f.id)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                group === f.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Danh sách 10 phương pháp */}
      <div className="space-y-3">
        {filtered.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <Card key={item.id} className="overflow-hidden">
              <button
                type="button"
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-muted/40 cursor-pointer"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-base font-bold text-primary">
                      {item.name}
                    </h3>
                    <Badge variant="outline" className="text-[11px]">
                      {item.schoolTag}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.meaning}
                  </p>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                )}
              </button>

              {isOpen && (
                <CardContent className="space-y-4 border-t border-border bg-muted/15 p-4 text-xs leading-relaxed">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-3">
                      <div className="font-semibold text-primary">
                        1. Nguồn gốc &amp; Trường phái
                      </div>
                      <p className="mt-1 text-foreground/90">{item.origin}</p>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-3">
                      <div className="font-semibold text-primary">
                        2. Nguyên lý &amp; Phương pháp
                      </div>
                      <p className="mt-1 text-foreground/90">
                        {item.methodology}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-lg border border-border bg-card p-3">
                      <div className="font-semibold text-primary">
                        3. Cách lập / Các bước thực hiện
                      </div>
                      <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-foreground/90">
                        {item.howToCast.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-3">
                      <div className="font-semibold text-primary">
                        4. Cách luận giải &amp; Điểm cốt lõi
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-foreground/90">
                        {item.howToInterpret.map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Link href={item.href}>
                      <Button type="button" size="sm">
                        Thực hành phương pháp này
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
