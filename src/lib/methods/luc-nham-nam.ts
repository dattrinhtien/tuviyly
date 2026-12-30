import { LUC_NHAM_MAP, LUC_NHAM_ORDER } from "@/data/lvdt-dictionary";
import { describeOuterInnerRelation } from "@/lib/five-elements";
import type { EarthlyBranchIndex, LucNhamNamResult } from "@/types/divination";

// Phương pháp Lục Nhâm Tiểu Độn lưu truyền ở Miền Nam (Lý Thuần Phong - PDF mục 2-1-2)
// Khởi tháng Giêng tại Đại An (không tính Năm).
// Ngày là Chủ (mình), Giờ là Khách (việc), Tháng phụ trợ theo tuổi.
export function calculateLucNhamNam(
  month: number,
  day: number,
  hourChi: EarthlyBranchIndex,
  nextHourChi: EarthlyBranchIndex | null = null
): LucNhamNamResult {
  const monthIdx = (((month - 1) % 6) + 6) % 6;
  const dayIdx = (((monthIdx + day - 1) % 6) + 6) % 6;
  const hourIdx = (((dayIdx + hourChi - 1) % 6) + 6) % 6;

  const monthPalace = LUC_NHAM_MAP[LUC_NHAM_ORDER[monthIdx]];
  const dayPalace = LUC_NHAM_MAP[LUC_NHAM_ORDER[dayIdx]];
  const hourPalace = LUC_NHAM_MAP[LUC_NHAM_ORDER[hourIdx]];

  const relation = describeOuterInnerRelation(
    hourPalace.element,
    dayPalace.element
  );

  const summary = `Ngày ${dayPalace.name} (${dayPalace.element} – Chủ/Mình) gặp Giờ ${hourPalace.name} (${hourPalace.element} – Khách/Việc): ${relation}. Tháng ${monthPalace.name} (${monthPalace.element}) đóng vai trò phụ trợ.`;

  let boundaryNextHour = null;
  if (nextHourChi && nextHourChi !== hourChi) {
    const nextIdx = (((dayIdx + nextHourChi - 1) % 6) + 6) % 6;
    boundaryNextHour = LUC_NHAM_MAP[LUC_NHAM_ORDER[nextIdx]];
  }

  return {
    monthPalace,
    dayPalace,
    hourPalace,
    summary,
    boundaryNextHour,
  };
}
