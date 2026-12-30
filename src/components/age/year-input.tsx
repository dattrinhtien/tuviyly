"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface YearInputProps {
  value: number;
  onChange: (year: number) => void;
  min?: number;
  max?: number;
  className?: string;
  placeholder?: string;
  ariaLabel?: string;
}

/**
 * Ô nhập năm 4 chữ số mượt mà:
 * - Cho phép xóa trắng và gõ từng chữ số tự do (không ép nhảy về 1900 khi đang gõ)
 * - Cập nhật ngay khi gõ đủ 4 số hợp lệ trong [min, max]
 * - Tự chuẩn hóa về [min, max] hoặc khôi phục giá trị cũ khi blur / nhấn Enter
 */
export function YearInput({
  value,
  onChange,
  min = 1900,
  max = 2100,
  className,
  placeholder = "VD: 1990",
  ariaLabel,
}: YearInputProps) {
  const [draft, setDraft] = useState<string>(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commitDraft = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      setDraft(String(value));
      return;
    }
    const parsed = Number.parseInt(trimmed, 10);
    if (!Number.isFinite(parsed)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.max(min, Math.min(max, parsed));
    setDraft(String(clamped));
    if (clamped !== value) {
      onChange(clamped);
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      maxLength={4}
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={draft}
      onChange={(e) => {
        const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 4);
        setDraft(digitsOnly);
        if (digitsOnly.length === 4) {
          const parsed = Number.parseInt(digitsOnly, 10);
          if (parsed >= min && parsed <= max) {
            onChange(parsed);
          }
        }
      }}
      onBlur={() => commitDraft(draft)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          commitDraft(draft);
        }
      }}
      className={cn(
        "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium focus:border-primary focus:outline-none",
        className
      )}
    />
  );
}
