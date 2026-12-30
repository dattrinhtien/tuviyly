"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Compass, NotebookPen, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const EASTERN_PATHS = [
  "/",
  "/trach-nhat",
  "/lap-que",
  "/tam-thuc",
  "/luan-tuoi",
  "/day-so",
];

const NAV_ITEMS = [
  { href: "/", label: "Phương Đông", shortLabel: "P. Đông", icon: Compass, isEastern: true },
  { href: "/phuong-tay", label: "Phương Tây", shortLabel: "P. Tây", icon: Sparkles, isEastern: false },
  { href: "/thu-vien", label: "Thư Viện", shortLabel: "Thư Viện", icon: BookOpen, isEastern: false },
  { href: "/nhat-ky", label: "Nhật Ký", shortLabel: "Nhật Ký", icon: NotebookPen, isEastern: false },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#a5c493]/85 bg-gradient-to-r from-[#1b4328] via-[#2d6436] to-[#3f7a47] text-white shadow-md print:hidden">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        {/* Hàng 1: Logo + Brand (Desktop kèm Nav cùng 1 hàng) */}
        <div className="flex h-14 items-center justify-between gap-2 md:h-16">
          <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5">
            <div className="h-9 w-9 shrink-0 rounded-full bg-white/95 p-0.5 shadow-sm ring-2 ring-[#a5c493]/90 sm:h-10 sm:w-10">
              <Image
                src="/logo-vian.png"
                alt="Logo Vi An Y Quán"
                width={40}
                height={40}
                className="h-full w-full rounded-full object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="whitespace-nowrap font-serif text-base font-bold tracking-wide text-white sm:text-lg">
                VI AN Y QUÁN
              </div>
              <div className="whitespace-nowrap text-[10px] text-[#dcebd9]/95 sm:text-[11px]">
                Tử Vi Y Lý &amp; Lý Học Đông – Tây
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1.5 md:flex">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = item.isEastern
                ? EASTERN_PATHS.some((p) =>
                    p === "/" ? pathname === "/" : pathname.startsWith(p)
                  )
                : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-all",
                    active
                      ? "bg-white font-semibold text-[#1b4328] shadow-sm"
                      : "text-white/90 hover:bg-white/15 hover:text-white"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Mobile Navigation: 4 cột đều nhau, vừa khít 100% không bao giờ tràn/gãy */}
        <nav className="grid grid-cols-4 gap-1 border-t border-white/15 py-1.5 md:hidden">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = item.isEastern
              ? EASTERN_PATHS.some((p) =>
                  p === "/" ? pathname === "/" : pathname.startsWith(p)
                )
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-[11px] font-medium transition-all",
                  active
                    ? "bg-white font-semibold text-[#1b4328] shadow-xs"
                    : "text-white/90 hover:bg-white/15"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{item.shortLabel}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
