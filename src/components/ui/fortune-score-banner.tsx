"use client";

import {
  getRatingBadgeClass,
  getScoreBarClass,
} from "@/components/age/pair-detail-card";
import { Badge, Card, CardContent } from "@/components/ui/primitives";
import type { FortuneScoreSummary } from "@/lib/fortune-scoring";
import { cn } from "@/lib/utils";

interface FortuneScoreBannerProps {
  summary: FortuneScoreSummary;
}

export function FortuneScoreBanner({ summary }: FortuneScoreBannerProps) {
  return (
    <Card className="border-primary/35 bg-gradient-to-br from-white to-[#edf4fc]">
      <CardContent className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-bold uppercase tracking-wide text-primary">
              {summary.title}
            </div>
            <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
              <span className="font-serif text-3xl font-bold text-foreground">
                {summary.score}
                <span className="text-sm font-normal text-muted-foreground">
                  /100
                </span>
              </span>
              <Badge
                className={cn("text-xs", getRatingBadgeClass(summary.rating))}
              >
                {summary.rating}
              </Badge>
            </div>
          </div>

          <div className="w-full sm:w-48">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  getScoreBarClass(summary.score)
                )}
                style={{ width: `${summary.score}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 text-[11px]">
          {summary.breakdown.map((b) => (
            <span
              key={b.label}
              className="rounded-lg border border-border bg-white/90 px-2.5 py-1 text-muted-foreground"
            >
              <strong className="text-foreground">{b.label}</strong> ({b.weight}):{" "}
              <strong className="text-primary">{b.score}</strong>
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
