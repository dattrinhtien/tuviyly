import type { EarthlyBranchIndex } from "@/types/divination";

export interface SolarHourSlot {
  branchIndex: EarthlyBranchIndex;
  branchName: string;
  startMinute: number; // minutes from 00:00 (0..1439)
  endMinute: number; // inclusive minute; may be < startMinute when crossing midnight
  label: string;
}

export const EARTHLY_BRANCHES: readonly {
  index: EarthlyBranchIndex;
  name: string;
  standardRange: string;
}[] = [
  { index: 1, name: "Tý", standardRange: "23:00 – 00:59" },
  { index: 2, name: "Sửu", standardRange: "01:00 – 02:59" },
  { index: 3, name: "Dần", standardRange: "03:00 – 04:59" },
  { index: 4, name: "Mão", standardRange: "05:00 – 06:59" },
  { index: 5, name: "Thìn", standardRange: "07:00 – 08:59" },
  { index: 6, name: "Tỵ", standardRange: "09:00 – 10:59" },
  { index: 7, name: "Ngọ", standardRange: "11:00 – 12:59" },
  { index: 8, name: "Mùi", standardRange: "13:00 – 14:59" },
  { index: 9, name: "Thân", standardRange: "15:00 – 16:59" },
  { index: 10, name: "Dậu", standardRange: "17:00 – 18:59" },
  { index: 11, name: "Tuất", standardRange: "19:00 – 20:59" },
  { index: 12, name: "Hợi", standardRange: "21:00 – 22:59" },
];

export const HEAVENLY_STEMS: readonly string[] = [
  "Giáp",
  "Ất",
  "Bính",
  "Đinh",
  "Mậu",
  "Kỷ",
  "Canh",
  "Tân",
  "Nhâm",
  "Quý",
];

// Bảng tra giờ mặt trời tại Việt Nam (trang 22 PDF Lạc Việt Độn Toán)
// Mỗi tháng lưu mốc phút bắt đầu của Giờ Tý (so với 00:00, có thể âm nếu bắt đầu ngày hôm trước: ví dụ 23g20 = -40)
export const VN_SOLAR_TY_START_OFFSET_MINUTES: Record<number, number> = {
  1: -40, // 23g20 - 1g19
  2: -60, // 23g00 - 0g59
  3: -30, // 23g30 - 1g29
  4: -20, // 23g40 - 1g39
  5: 20, // 0g20 - 2g19
  6: -20, // 23g40 - 1g39
  7: -30, // 23g30 - 1g29
  8: -60, // 23g00 - 0g59
  9: -40, // 23g20 - 1g19
  10: -60, // 23g00 - 0g59
  11: -80, // 22g40 - 0g39
  12: -60, // 23g00 - 0g59
};

function formatMinute(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${h}g${m.toString().padStart(2, "0")}`;
}

export function getSolarHourTableForMonth(solarMonth: number): SolarHourSlot[] {
  const month = Math.min(12, Math.max(1, solarMonth));
  const tyStart = VN_SOLAR_TY_START_OFFSET_MINUTES[month] ?? -60;

  return EARTHLY_BRANCHES.map((branch, idx) => {
    const startRaw = tyStart + idx * 120;
    const endRaw = startRaw + 119;
    const startMinute = ((startRaw % 1440) + 1440) % 1440;
    const endMinute = ((endRaw % 1440) + 1440) % 1440;
    return {
      branchIndex: branch.index,
      branchName: branch.name,
      startMinute,
      endMinute,
      label: `${formatMinute(startMinute)} – ${formatMinute(endMinute)}`,
    };
  });
}
