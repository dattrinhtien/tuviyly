"use client";

import { cn } from "@/lib/utils";

interface HexagramLinesProps {
  lines: boolean[]; // 6 lines from bottom (index 0) to top (index 5)
  movingLines?: number[]; // 1-based line numbers
  compact?: boolean;
}

export function HexagramLines({
  lines,
  movingLines = [],
  compact = false,
}: HexagramLinesProps) {
  // Display from top (line 6) down to bottom (line 1)
  const displayOrder = [5, 4, 3, 2, 1, 0];

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center",
        compact ? "gap-1.5 w-20" : "gap-2 w-28"
      )}
      aria-label="Hình tượng 6 hào quẻ Dịch"
    >
      {displayOrder.map((idx) => {
        const isYang = lines[idx] ?? true;
        const lineNumber = idx + 1;
        const isMoving = movingLines.includes(lineNumber);

        return (
          <div
            key={lineNumber}
            className="flex w-full items-center"
            title={isMoving ? `Hào ${lineNumber} động` : `Hào ${lineNumber}`}
          >
            {isYang ? (
              <div
                className={cn(
                  "w-full rounded-xs transition-colors",
                  compact ? "h-2" : "h-2.5",
                  isMoving ? "bg-amber-600" : "bg-foreground/85"
                )}
              />
            ) : (
              <div className="flex w-full items-center justify-between gap-2">
                <div
                  className={cn(
                    "w-[44%] rounded-xs transition-colors",
                    compact ? "h-2" : "h-2.5",
                    isMoving ? "bg-amber-600" : "bg-foreground/85"
                  )}
                />
                <div
                  className={cn(
                    "w-[44%] rounded-xs transition-colors",
                    compact ? "h-2" : "h-2.5",
                    isMoving ? "bg-amber-600" : "bg-foreground/85"
                  )}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
