"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Trash2, Upload } from "lucide-react";
import { Badge, Button, Card, CardContent } from "@/components/ui/primitives";
import {
  deleteJournalEntry,
  importJournalJson,
  loadJournalEntries,
  updateJournalNote,
} from "@/lib/journal-storage";
import { DIVINATION_METHODS } from "@/lib/methods/registry";
import type { JournalEntry, JournalModuleId } from "@/types/divination";

const EXTRA_MODULE_FILTERS: Array<{ id: JournalModuleId; name: string }> = [
  { id: "tu-vi", name: "Tử Vi Y Lý" },
  { id: "trach-nhat", name: "Trạch Nhật (Xem Ngày)" },
  { id: "tam-thuc", name: "Tam Thức (Kỳ Môn · Lục Nhâm · Thái Ất)" },
  { id: "luan-tuoi", name: "Luận Tuổi & SCLV" },
  { id: "day-so", name: "Phân Tích Dãy Số" },
  { id: "phuong-tay", name: "Phương Tây (Thần Số & Chiêm Tinh)" },
];

export function JournalManager() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [methodFilter, setMethodFilter] = useState<"all" | JournalModuleId>(
    "all"
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setEntries(loadJournalEntries());
  }, []);

  const filtered =
    methodFilter === "all"
      ? entries
      : entries.filter((e) => e.methodId === methodFilter);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(entries, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `nhat-ky-don-toan-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      const text = await file.text();
      const { entries: merged, addedCount } = importJournalJson(text);
      setEntries(merged);
      setStatusMessage(`Đã nhập thành công ${addedCount} bản ghi mới.`);
    } catch {
      setStatusMessage("Tệp JSON không hợp lệ, vui lòng kiểm tra lại.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Nhật Ký Độn Quẻ &amp; Nghiệm Chứng
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Dữ liệu lưu cục bộ trên trình duyệt của bạn. Bạn có thể xuất tệp JSON
            để sao lưu hoặc chuyển sang thiết bị khác.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={entries.length === 0}
          >
            <Download className="h-4 w-4" />
            Xuất JSON
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-4 w-4" />
            Nhập JSON
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              void handleImportFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>

      {statusMessage && (
        <div className="rounded-lg border border-primary/25 bg-primary/5 px-4 py-2.5 text-xs text-foreground">
          {statusMessage}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <select
          aria-label="Lọc theo phương pháp"
          value={methodFilter}
          onChange={(e) =>
            setMethodFilter(e.target.value as "all" | JournalModuleId)
          }
          className="h-9 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground focus:border-primary focus:outline-none"
        >
          <option value="all">Tất cả phân hệ &amp; phương pháp ({entries.length})</option>
          {EXTRA_MODULE_FILTERS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
          {DIVINATION_METHODS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            Chưa có bản ghi nào trong nhật ký. Hãy sử dụng bất kỳ bộ môn nào (Tử Vi, Trạch Nhật, Lập Quẻ, Tam Thức, Luận Tuổi, Dãy Số, Phương Tây) và nhấn{" "}
            <strong>Lưu vào Nhật ký</strong>.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((entry) => (
            <Card key={entry.id}>
              <CardContent className="space-y-3 pt-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="default">{entry.methodName}</Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(entry.createdAt).toLocaleString("vi-VN")}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-primary">
                      {entry.resultTitle}
                    </h3>
                    <div className="text-xs text-muted-foreground">
                      <strong>Câu hỏi:</strong> {entry.question}
                    </div>
                    {entry.externalOmen && (
                      <div className="text-xs text-muted-foreground">
                        <strong>Ngoại ứng:</strong> {entry.externalOmen}
                      </div>
                    )}
                    <div className="text-[11px] text-muted-foreground">
                      {entry.lunarLabel} · ({entry.solarLabel})
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Xóa bản ghi"
                    onClick={() => setEntries(deleteJournalEntry(entry.id))}
                  >
                    <Trash2 className="h-4 w-4 text-rose-600" />
                  </Button>
                </div>

                <p className="rounded-lg bg-muted/50 p-3 text-xs leading-relaxed text-foreground/90">
                  {entry.resultSummary}
                </p>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Ghi chú luận đoán &amp; kết quả nghiệm chứng thực tế
                  </label>
                  <textarea
                    rows={2}
                    value={entry.notes}
                    onChange={(e) =>
                      setEntries(updateJournalNote(entry.id, e.target.value))
                    }
                    placeholder="Ghi lại diễn biến thực tế để đối chiếu độ ứng nghiệm..."
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
