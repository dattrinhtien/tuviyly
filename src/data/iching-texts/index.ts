import { HEXAGRAMS_01_16 } from "./hexagrams-01-16";
import { HEXAGRAMS_17_32 } from "./hexagrams-17-32";
import { HEXAGRAMS_33_48 } from "./hexagrams-33-48";
import { HEXAGRAMS_49_64 } from "./hexagrams-49-64";
import type { HexagramScripture } from "@/types/iching";

export const ALL_HEXAGRAM_SCRIPTURES: readonly HexagramScripture[] = [
  ...HEXAGRAMS_01_16,
  ...HEXAGRAMS_17_32,
  ...HEXAGRAMS_33_48,
  ...HEXAGRAMS_49_64,
];

const SCRIPTURE_MAP: Record<number, HexagramScripture> = Object.fromEntries(
  ALL_HEXAGRAM_SCRIPTURES.map((item) => [item.kingWen, item])
);

export function getHexagramScripture(kingWen: number): HexagramScripture {
  return SCRIPTURE_MAP[kingWen] ?? ALL_HEXAGRAM_SCRIPTURES[0];
}
