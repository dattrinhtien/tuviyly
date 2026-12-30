"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { PairEvaluation, RatingLevel } from "@/types/age";

export function getRatingBadgeClass(rating: RatingLevel): string {
  switch (rating) {
    case "Đại Cát":
      return "border-emerald-300 bg-emerald-50 text-emerald-800";
    case "Cát":
      return "border-teal-300 bg-teal-50 text-teal-800";
    case "Trung Bình":
      return "border-amber-300 bg-amber-50 text-amber-900";
    case "Bất Lợi":
      return "border-orange-300 bg-orange-50 text-orange-800";
    case "Hung":
      return "border-rose-300 bg-rose-50 text-rose-800";
  }
}

export function getScoreBarClass(score: number): string {
  if (score >= 80) return "bg-emerald-600";
  if (score >= 65) return "bg-teal-600";
  if (score >= 45) return "bg-amber-500";
  if (score >= 30) return "bg-orange-500";
  return "bg-rose-600";
}

interface PairDetailCardProps {
  pair: PairEvaluation;
  defaultOpen?: boolean;
}

export function PairDetailCard({
  pair,
  defaultOpen = false,
}: PairDetailCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-xl border border-border bg-card transition-colors">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 p-4 text-left hover:bg-muted/40"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-serif text-base font-semibold text-foreground">
              {pair.label}
            </span>
            <Badge className={cn("text-xs", getRatingBadgeClass(pair.rating))}>
              {pair.rating} · {pair.totalScore}/100
            </Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {pair.personA.canChi} ({pair.personA.year}) → {pair.personB.canChi} (
            {pair.personB.year})
            {pair.genderWeightNote ? ` · ${pair.genderWeightNote}` : ""}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden w-24 sm:block">
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full", getScoreBarClass(pair.totalScore))}
                style={{ width: `${pair.totalScore}%` }}
              />
            </div>
          </div>
          {open ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          )}
        </div>
      </button>

      {open && (
        <div className="space-y-3 border-t border-border bg-muted/20 p-4 text-sm">
          <div className="grid gap-3 md:grid-cols-3">
            {/* Trụ 1: Thiên Can 40% */}
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Thiên Can (40%)
                </span>
                <span className="text-xs font-bold">{pair.stem.score}/100</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>
                  <strong className="text-foreground">Hành Can:</strong>{" "}
                  {pair.personA.can} ({pair.personA.canElement}) → {pair.personB.can} (
                  {pair.personB.canElement}):{" "}
                  <span className="font-medium text-foreground">
                    {pair.stem.canRelation}
                  </span>
                </li>
                <li>
                  <strong className="text-foreground">Âm Dương Can:</strong>{" "}
                  {pair.stem.canPolarityLabel}
                </li>
                <li>
                  <strong className="text-foreground">Can Hà Đồ (Lạc Việt):</strong>{" "}
                  {pair.personA.haDoPalace} số {pair.personA.haDoNumber} (
                  {pair.personA.haDoElement}) → {pair.personB.haDoPalace} số{" "}
                  {pair.personB.haDoNumber} ({pair.personB.haDoElement}):{" "}
                  <span className="font-medium text-foreground">
                    {pair.stem.haDoRelation}
                  </span>
                </li>
                <li>
                  <strong className="text-foreground">Hợp / Xung Can (1B):</strong>{" "}
                  {pair.stem.isCanHop
                    ? "Hợp Can (Cát)"
                    : pair.stem.isCanXung
                      ? "Xung Can (Hung)"
                      : "Bình thường"}
                </li>
              </ul>
            </div>

            {/* Trụ 2: Thân Mệnh 35% */}
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Thân Mệnh (35%)
                </span>
                <span className="text-xs font-bold">{pair.destiny.score}/100</span>
              </div>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>
                  <strong className="text-foreground">
                    Lạc Thư Hoa Giáp:
                  </strong>{" "}
                  {pair.personA.napAmName} → {pair.personB.napAmName}:{" "}
                  <span className="font-medium text-foreground">
                    {pair.destiny.napAmRelation}
                  </span>
                </li>
                <li>
                  <strong className="text-foreground">Âm Dương Mệnh:</strong>{" "}
                  {pair.destiny.napAmPolarityLabel}
                </li>
                <li>
                  <strong className="text-foreground">Cung Phi Lạc Việt:</strong>{" "}
                  {pair.personA.menhQuai} – {pair.personB.menhQuai} →{" "}
                  <span className="font-medium text-foreground">
                    {pair.destiny.batTrachRelation}
                  </span>
                </li>
                <li>
                  <strong className="text-foreground">Đông/Tây Trạch:</strong>{" "}
                  {pair.destiny.sameTrachGroup
                    ? `Cùng ${pair.personA.menhTrach}`
                    : `${pair.personA.menhTrach} – ${pair.personB.menhTrach}`}
                </li>
              </ul>
            </div>

            {/* Trụ 3: Địa Chi 25% */}
            <div className="rounded-lg border border-border bg-card p-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                  Địa Chi (25%)
                </span>
                <span className="text-xs font-bold">{pair.branch.score}/100</span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                <strong className="text-foreground">
                  {pair.personA.chi} – {pair.personB.chi}:
                </strong>{" "}
                {pair.branch.summary}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {pair.branch.tags.map((tag) => (
                  <span
                    key={tag.label}
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[11px] font-medium",
                      tag.tone === "good" &&
                        "border-emerald-300 bg-emerald-50 text-emerald-800",
                      tag.tone === "neutral" &&
                        "border-border bg-muted text-muted-foreground",
                      tag.tone === "bad" &&
                        "border-rose-300 bg-rose-50 text-rose-800"
                    )}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
