import { DIRECTION_OPTIONS } from "@/data/bat-cuc-linh-so";
import { TRIGRAMS } from "@/data/iching-hexagrams";
import {
  calculateMaiHoaByNumbers,
  calculateMaiHoaByTrigrams,
  type MaiHoaVariant,
} from "@/lib/methods/mai-hoa";
import type { EarthlyBranchIndex } from "@/types/divination";
import type { MaiHoaResult, TrigramNumber } from "@/types/iching";
import type { OmenSelectionPayload } from "@/types/number-divination";

function vietDichOrderOf(trigram: TrigramNumber, variant: MaiHoaVariant): number {
  if (variant === "viet-dich") {
    if (trigram === 5) return 4; // Tốn = 4
    if (trigram === 4) return 5; // Chấn = 5
  }
  return trigram;
}

/**
 * Lập quẻ Mai Hoa theo 4 phương thức Tùy Tượng (tự động khớp Hệ Việt Dịch hoặc Thiệu Khang Tiết)
 */
export function calculateMaiHoaByOmen(
  payload: OmenSelectionPayload,
  hourChi: EarthlyBranchIndex,
  variant: MaiHoaVariant
): { result: MaiHoaResult; formulaSummary: string } {
  if (payload.method === "object-direction") {
    const dirMeta =
      DIRECTION_OPTIONS.find((d) => d.id === payload.directionId) ??
      DIRECTION_OPTIONS[0];
    const upper = payload.objectTrigram;
    const lower =
      variant === "viet-dich" ? dirMeta.lacVietTrigram : dirMeta.classicTrigram;
    const movingRaw =
      vietDichOrderOf(upper, variant) +
      vietDichOrderOf(lower, variant) +
      hourChi;

    const result = calculateMaiHoaByTrigrams(upper, lower, movingRaw);
    const dirSystem =
      variant === "viet-dich" ? "Hậu Thiên Lạc Việt" : "Hậu Thiên Văn Vương";
    return {
      result,
      formulaSummary: `Thượng quái: ${TRIGRAMS[upper].name} (Đối tượng) · Hạ quái: ${TRIGRAMS[lower].name} (${dirMeta.label} theo ${dirSystem}) · Hào động: ${result.movingLine}.`,
    };
  }

  if (payload.method === "count-sound") {
    const safeA = Math.max(1, Math.floor(Math.abs(payload.countA)) || 1);
    const safeB = payload.useTwoCounts
      ? Math.max(1, Math.floor(Math.abs(payload.countB)) || 1)
      : hourChi;

    const result = calculateMaiHoaByNumbers(
      safeA,
      safeB,
      payload.useTwoCounts ? hourChi : undefined,
      variant
    );
    const detail = payload.useTwoCounts
      ? `Số 1 = ${safeA} (Thượng) · Số 2 = ${safeB} (Hạ) · + Giờ (${hourChi}) → Hào ${result.movingLine} động.`
      : `Số đếm = ${safeA} (Thượng) · Giờ Chi = ${hourChi} (Hạ) → Hào ${result.movingLine} động.`;
    return { result, formulaSummary: detail };
  }

  if (payload.method === "text-phrase") {
    const cleaned = payload.phrase.trim();
    const words = cleaned.split(/\s+/).filter(Boolean);
    let upperVal = 1;
    let lowerVal = 1;

    if (words.length >= 2) {
      const mid = Math.floor(words.length / 2);
      const leftText = words.slice(0, mid).join("");
      const rightText = words.slice(mid).join("");
      upperVal = Math.max(1, leftText.length);
      lowerVal = Math.max(1, rightText.length);
    } else {
      const chars = cleaned.replace(/\s+/g, "");
      const mid = Math.floor(chars.length / 2);
      upperVal = Math.max(1, mid || chars.length || 1);
      lowerVal = Math.max(1, chars.length - mid || 1);
    }

    const result = calculateMaiHoaByNumbers(upperVal, lowerVal, hourChi, variant);
    return {
      result,
      formulaSummary: `Trắc tự «${cleaned || "ý niệm"}»: Vế trước (${upperVal} ký tự) → Thượng quái · Vế sau (${lowerVal} ký tự) → Hạ quái · + Giờ (${hourChi}) → Hào ${result.movingLine} động.`,
    };
  }

  // color-weather
  const upper = payload.colorTrigram;
  const lower = payload.weatherTrigram;
  const movingRaw =
    vietDichOrderOf(upper, variant) + vietDichOrderOf(lower, variant) + hourChi;
  const result = calculateMaiHoaByTrigrams(upper, lower, movingRaw);
  return {
    result,
    formulaSummary: `Màu sắc: ${TRIGRAMS[upper].name} (Thượng) · Hiện tượng: ${TRIGRAMS[lower].name} (Hạ) · + Giờ (${hourChi}) → Hào ${result.movingLine} động.`,
  };
}
