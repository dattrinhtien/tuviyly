import {
  findHexagramByTrigrams,
  linesToTrigramNumber,
} from "@/data/iching-hexagrams";
import type { CoinLineValue, IChingCoinResult } from "@/types/iching";

export function tossSingleLine(
  lineIndex: 1 | 2 | 3 | 4 | 5 | 6
): CoinLineValue {
  const coins: [number, number, number] = [
    Math.random() < 0.5 ? 2 : 3,
    Math.random() < 0.5 ? 2 : 3,
    Math.random() < 0.5 ? 2 : 3,
  ];
  const sum = (coins[0] + coins[1] + coins[2]) as 6 | 7 | 8 | 9;
  const isYang = sum === 7 || sum === 9;
  const isMoving = sum === 6 || sum === 9;

  const labelMap: Record<6 | 7 | 8 | 9, string> = {
    6: "Lão Âm (6 – Động)",
    7: "Thiếu Dương (7 – Tĩnh)",
    8: "Thiếu Âm (8 – Tĩnh)",
    9: "Lão Dương (9 – Động)",
  };

  return {
    lineIndex,
    coins,
    sum,
    isYang,
    isMoving,
    label: labelMap[sum],
  };
}

export function tossAllSixLines(): CoinLineValue[] {
  const indices: (1 | 2 | 3 | 4 | 5 | 6)[] = [1, 2, 3, 4, 5, 6];
  return indices.map((idx) => tossSingleLine(idx));
}

export function evaluateCoinHexagram(
  lines: CoinLineValue[]
): IChingCoinResult | null {
  if (lines.length !== 6) return null;

  const mainLines = lines.map((l) => l.isYang);
  const lower = linesToTrigramNumber([mainLines[0], mainLines[1], mainLines[2]]);
  const upper = linesToTrigramNumber([mainLines[3], mainLines[4], mainLines[5]]);
  const mainHexagram = findHexagramByTrigrams(upper, lower);

  const movingLines = lines
    .filter((l) => l.isMoving)
    .map((l) => l.lineIndex);

  if (movingLines.length === 0) {
    return {
      lines,
      mainHexagram,
      changedHexagram: null,
      movingLines: [],
      mainLines,
      changedLines: null,
    };
  }

  const changedLines = lines.map((l) => (l.isMoving ? !l.isYang : l.isYang));
  const changedLower = linesToTrigramNumber([
    changedLines[0],
    changedLines[1],
    changedLines[2],
  ]);
  const changedUpper = linesToTrigramNumber([
    changedLines[3],
    changedLines[4],
    changedLines[5],
  ]);
  const changedHexagram = findHexagramByTrigrams(changedUpper, changedLower);

  return {
    lines,
    mainHexagram,
    changedHexagram,
    movingLines,
    mainLines,
    changedLines,
  };
}
