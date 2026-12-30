"use client";

import { useState } from "react";
import { BookmarkPlus, Check } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { addJournalEntry } from "@/lib/journal-storage";
import type { JournalModuleId } from "@/types/divination";

interface SaveJournalButtonProps {
  methodId: JournalModuleId;
  methodName: string;
  question: string;
  solarLabel: string;
  lunarLabel: string;
  resultTitle: string;
  resultSummary: string;
  externalOmen?: string;
  className?: string;
}

export function SaveJournalButton({
  methodId,
  methodName,
  question,
  solarLabel,
  lunarLabel,
  resultTitle,
  resultSummary,
  externalOmen,
  className,
}: SaveJournalButtonProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    addJournalEntry({
      methodId,
      methodName,
      question,
      solarLabel,
      lunarLabel,
      resultTitle,
      resultSummary,
      externalOmen,
      notes: "",
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Button
      type="button"
      size="sm"
      variant={saved ? "secondary" : "outline"}
      onClick={handleSave}
      className={className}
    >
      {saved ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-700" />
          Đã lưu vào Nhật ký
        </>
      ) : (
        <>
          <BookmarkPlus className="h-3.5 w-3.5" />
          Lưu vào Nhật ký
        </>
      )}
    </Button>
  );
}
