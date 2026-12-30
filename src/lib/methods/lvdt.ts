import {
  BAT_MON_MAP,
  BAT_MON_ORDER,
  LUC_NHAM_MAP,
  LUC_NHAM_ORDER,
  LVDT_HEXAGRAM_MAP,
} from "@/data/lvdt-dictionary";
import { describeOuterInnerRelation } from "@/lib/five-elements";
import { getYearPolarityByChi } from "@/lib/lunar-calendar";
import type {
  BatMonName,
  EarthlyBranchIndex,
  LucNhamName,
  LvdtComputedHexagram,
  LvdtResult,
} from "@/types/divination";

function getBatMonByRemainder(sum: number): BatMonName {
  const rem = ((sum % 8) + 8) % 8;
  return rem === 0 ? "Hưu" : BAT_MON_ORDER[rem - 1];
}

function getLucNhamByRemainder(sum: number): LucNhamName {
  const rem = ((sum % 6) + 6) % 6;
  return rem === 0 ? "Vô Vong" : LUC_NHAM_ORDER[rem - 1];
}

export function computeSingleLvdtHexagram(
  yearChi: EarthlyBranchIndex,
  month: number,
  day: number,
  hourChi: EarthlyBranchIndex,
  offset: number,
  label: string
): LvdtComputedHexagram {
  const batMon = getBatMonByRemainder(month + day + hourChi + offset);
  const lucNham = getLucNhamByRemainder(
    yearChi + month + day + hourChi + offset - 3
  );
  const fullName = `${batMon} ${lucNham}`;
  const batMonMeta = BAT_MON_MAP[batMon];
  const lucNhamMeta = LUC_NHAM_MAP[lucNham];
  const hexagramEntry = LVDT_HEXAGRAM_MAP[fullName] ?? null;
  const elementRelation = describeOuterInnerRelation(
    batMonMeta.element,
    lucNhamMeta.element
  );

  return {
    label,
    offset,
    batMon,
    lucNham,
    fullName,
    batMonMeta,
    lucNhamMeta,
    hexagramEntry,
    elementRelation,
  };
}

export function calculateLvdt(
  yearChi: EarthlyBranchIndex,
  month: number,
  day: number,
  hourChi: EarthlyBranchIndex,
  nextHourChi: EarthlyBranchIndex | null = null,
  boundaryRole: "before" | "after" = "after"
): LvdtResult {
  const yearPolarity = getYearPolarityByChi(yearChi);
  const main = computeSingleLvdtHexagram(
    yearChi,
    month,
    day,
    hourChi,
    0,
    "Quẻ Gốc"
  );

  const subHexagrams: LvdtComputedHexagram[] = [1, 2, 3].map((offset) =>
    computeSingleLvdtHexagram(
      yearChi,
      month,
      day,
      hourChi,
      offset,
      `Quẻ Độn ${offset}`
    )
  );

  const boundaryNextMain =
    nextHourChi && nextHourChi !== hourChi
      ? computeSingleLvdtHexagram(
          yearChi,
          month,
          day,
          nextHourChi,
          0,
          boundaryRole === "before" ? "Quẻ Giờ Khe (Giờ Trước)" : "Quẻ Giờ Khe (Kết Quả)"
        )
      : null;

  return {
    yearPolarity,
    main,
    subHexagrams,
    boundaryNextMain,
    boundaryRole,
  };
}
