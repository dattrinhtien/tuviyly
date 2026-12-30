import type { FamilyProfileInput } from "@/types/age";

const STORAGE_KEY = "vian_family_profile_v1";

export const DEFAULT_FAMILY_PROFILE: FamilyProfileInput = {
  husbandYear: 1982,
  wifeYear: 1984,
  children: [],
};

export function loadFamilyProfile(): FamilyProfileInput {
  if (typeof window === "undefined") return DEFAULT_FAMILY_PROFILE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_FAMILY_PROFILE;
    const parsed = JSON.parse(raw) as Partial<FamilyProfileInput>;
    if (
      typeof parsed.husbandYear !== "number" ||
      typeof parsed.wifeYear !== "number"
    ) {
      return DEFAULT_FAMILY_PROFILE;
    }
    const children = Array.isArray(parsed.children)
      ? parsed.children
          .filter(
            (c): c is { id: string; year: number; gender: "Nam" | "Nữ" } =>
              typeof c?.id === "string" &&
              typeof c?.year === "number" &&
              (c?.gender === "Nam" || c?.gender === "Nữ")
          )
          .slice(0, 5)
      : [];
    return {
      husbandYear: clampYear(parsed.husbandYear),
      wifeYear: clampYear(parsed.wifeYear),
      children,
    };
  } catch {
    return DEFAULT_FAMILY_PROFILE;
  }
}

export function saveFamilyProfile(profile: FamilyProfileInput): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

export function clampYear(year: number): number {
  if (!Number.isFinite(year)) return 1990;
  return Math.max(1900, Math.min(2100, Math.round(year)));
}
