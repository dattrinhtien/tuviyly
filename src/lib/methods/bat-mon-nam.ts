import { BAT_MON_MAP, BAT_MON_ORDER } from "@/data/lvdt-dictionary";
import type { BatMonNamResult, EarthlyBranchIndex } from "@/types/divination";

// Bát Môn Độn Giáp Miền Nam - Cách 1 ghép tháng Mộ (PDF mục 2-2-2-1):
// Tháng 1: Sinh (0) | 2,3: Thương (1) | 4: Đỗ (2) | 5,6: Cảnh (3)
// Tháng 7: Tử (4)   | 8,9: Kinh (5)   | 10: Khai (6) | 11,12: Hưu (7)
const MONTH_TO_BAT_MON_INDEX: Record<number, { idx: number; note: string }> = {
  1: { idx: 0, note: "Tháng 1 (Đầu Xuân – Mộc) khởi tại cung Sinh." },
  2: { idx: 1, note: "Tháng 2 & 3 (Xuân – Mộc) đồng cung tại Thương." },
  3: { idx: 1, note: "Tháng 3 (Mộ của Xuân) ghép cùng tháng 2 tại Thương." },
  4: { idx: 2, note: "Tháng 4 (Đầu Hạ – Hỏa) tại cung Đỗ." },
  5: { idx: 3, note: "Tháng 5 & 6 (Hạ – Hỏa) đồng cung tại Cảnh." },
  6: { idx: 3, note: "Tháng 6 (Mộ của Hạ) ghép cùng tháng 5 tại Cảnh." },
  7: { idx: 4, note: "Tháng 7 (Đầu Thu – Kim) tại cung Tử." },
  8: { idx: 5, note: "Tháng 8 & 9 (Thu – Kim) đồng cung tại Kinh." },
  9: { idx: 5, note: "Tháng 9 (Mộ của Thu) ghép cùng tháng 8 tại Kinh." },
  10: { idx: 6, note: "Tháng 10 (Đầu Đông – Thủy) tại cung Khai." },
  11: { idx: 7, note: "Tháng 11 & 12 (Đông – Thủy) đồng cung tại Hưu." },
  12: { idx: 7, note: "Tháng 12 (Mộ của Đông) ghép cùng tháng 11 tại Hưu." },
};

export function calculateBatMonNam(
  month: number,
  day: number,
  hourChi: EarthlyBranchIndex,
  nextHourChi: EarthlyBranchIndex | null = null
): BatMonNamResult {
  const safeMonth = Math.min(12, Math.max(1, month));
  const monthInfo = MONTH_TO_BAT_MON_INDEX[safeMonth] ?? {
    idx: 0,
    note: "Khởi tại cung Sinh.",
  };

  const monthIdx = monthInfo.idx;
  // Tiến 1 cung từ cung tháng làm ngày mùng 1, đếm thuận đến ngày cần toán
  const dayIdx = (((monthIdx + day) % 8) + 8) % 8;
  // Tiến 1 cung từ cung ngày làm giờ Tý, đếm thuận đến giờ cần toán
  const hourIdx = (((dayIdx + hourChi) % 8) + 8) % 8;

  const monthPalace = BAT_MON_MAP[BAT_MON_ORDER[monthIdx]];
  const dayPalace = BAT_MON_MAP[BAT_MON_ORDER[dayIdx]];
  const hourPalace = BAT_MON_MAP[BAT_MON_ORDER[hourIdx]];

  let boundaryNextHour = null;
  if (nextHourChi && nextHourChi !== hourChi) {
    const nextIdx = (((dayIdx + nextHourChi) % 8) + 8) % 8;
    boundaryNextHour = BAT_MON_MAP[BAT_MON_ORDER[nextIdx]];
  }

  return {
    monthPalace,
    dayPalace,
    hourPalace,
    seasonNote: monthInfo.note,
    boundaryNextHour,
  };
}
