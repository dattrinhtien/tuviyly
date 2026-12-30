import type { JournalEntry } from "@/types/divination";

const STORAGE_KEY = "lvdt_divination_journal_v1";

function isJournalEntry(value: unknown): value is JournalEntry {
  if (typeof value !== "object" || value === null) return false;
  const obj = value as Record<string, unknown>;
  return (
    typeof obj.id === "string" &&
    typeof obj.createdAt === "string" &&
    typeof obj.methodId === "string" &&
    typeof obj.methodName === "string" &&
    typeof obj.question === "string" &&
    typeof obj.resultTitle === "string"
  );
}

export function loadJournalEntries(): JournalEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isJournalEntry);
  } catch {
    return [];
  }
}

export function saveJournalEntries(entries: JournalEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore localStorage quota errors
  }
}

export function addJournalEntry(
  entry: Omit<JournalEntry, "id" | "createdAt">
): JournalEntry {
  const newEntry: JournalEntry = {
    ...entry,
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
  const current = loadJournalEntries();
  saveJournalEntries([newEntry, ...current]);
  return newEntry;
}

export function updateJournalNote(id: string, notes: string): JournalEntry[] {
  const next = loadJournalEntries().map((item) =>
    item.id === id ? { ...item, notes } : item
  );
  saveJournalEntries(next);
  return next;
}

export function deleteJournalEntry(id: string): JournalEntry[] {
  const next = loadJournalEntries().filter((item) => item.id !== id);
  saveJournalEntries(next);
  return next;
}

export function importJournalJson(jsonText: string): {
  entries: JournalEntry[];
  addedCount: number;
} {
  const parsed: unknown = JSON.parse(jsonText);
  if (!Array.isArray(parsed)) {
    throw new Error("Tệp JSON phải là danh sách các bản ghi nhật ký.");
  }
  const validIncoming = parsed.filter(isJournalEntry);
  const existing = loadJournalEntries();
  const existingIds = new Set(existing.map((e) => e.id));
  const uniqueNew = validIncoming.filter((e) => !existingIds.has(e.id));
  const merged = [...uniqueNew, ...existing];
  saveJournalEntries(merged);
  return { entries: merged, addedCount: uniqueNew.length };
}
