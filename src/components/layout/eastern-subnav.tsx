"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck2,
  Compass,
  Grid3x3,
  Hash,
  ScrollText,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Tử Vi Y Lý tại trang chủ (/), tiếp theo là Trạch Nhật và các bộ môn Phương Đông */
const EASTERN_ITEMS = [
  { href: "/", label: "Tử Vi Y Lý", shortLabel: "Tử Vi", icon: ScrollText },
  { href: "/trach-nhat", label: "Trạch Nhật", shortLabel: "Trạch Nhật", icon: CalendarCheck2 },
  { href: "/lap-que", label: "Lập Quẻ & Độn Toán", shortLabel: "Lập Quẻ", icon: Compass },
  { href: "/tam-thuc", label: "Tam Thức", shortLabel: "Tam Thức", icon: Grid3x3 },
  { href: "/luan-tuoi", label: "Luận Tuổi & SCLV", shortLabel: "Luận Tuổi", icon: Users },
  { href: "/day-so", label: "Dãy Số", shortLabel: "Dãy Số", icon: Hash },
] as const;

export function EasternSubnav() {
  const pathname = usePathname();

  return (
    <div className="rounded-xl border border-border bg-[#eaf2ea] p-1.5 shadow-sm print:hidden">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="hidden rounded-md bg-primary/15 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-primary lg:inline">
          Phương Đông
        </span>
        {EASTERN_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3",
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-white/90 text-foreground/80 hover:bg-white hover:text-primary"
              )}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{item.label}</span>
              <span className="sm:hidden">{item.shortLabel}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
