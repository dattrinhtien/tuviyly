import {
  BRANCHES_META,
  CHINH_XUNG_SET,
  CLASSIC_NAP_AM_PAIRS,
  LUC_HAI_SET,
  LUC_HOP_SET,
  NAP_AM_PAIRS,
  STEMS_META,
  TAM_HOP_SET,
} from "@/data/lac-viet-age-tables";
import {
  DEITY_DIRECTIONS_BY_CAN,
  EVENT_TYPE_OPTIONS,
  HOUR_BRANCH_RANGES,
  TWELVE_HOANG_DAO_STARS,
  TWELVE_TRUC,
  TWENTY_EIGHT_MANSIONS,
} from "@/data/trach-nhat-tables";
import { getElementRelation, scoreToRating } from "@/lib/age/pair-scoring";
import { buildPersonProfile } from "@/lib/age/person-profile";
import { convertSolarToLunarDate } from "@/lib/lunar-calendar";
import { sunLongitudeDeg } from "@/lib/tam-thuc/solar-terms";
import type { DivinationSchool, Gender } from "@/types/age";
import type {
  DayAnalysisResult,
  HourFortuneItem,
  TrachNhatEventType,
} from "@/types/trach-nhat";

const WEEKDAYS = [
  "Chủ Nhật",
  "Thứ Hai",
  "Thứ Ba",
  "Thứ Tư",
  "Thứ Năm",
  "Thứ Sáu",
  "Thứ Bảy",
] as const;

const TAM_NUONG_DAYS = new Set([3, 7, 13, 18, 22, 27]);
const NGUYET_KY_DAYS = new Set([5, 14, 23]);
const DUONG_CONG_KY_DAYS = new Set([
  "1-13", "2-11", "3-9", "4-7", "5-5", "6-3",
  "7-1", "7-29", "8-27", "9-25", "10-23", "11-21", "12-19",
]);

// Sát Chủ (theo Chi ngày ứng với Tháng Âm lịch 1..12)
const SAT_CHU_BY_MONTH: Record<number, string> = {
  1: "Tỵ", 2: "Tý", 3: "Mùi", 4: "Mão", 5: "Thân", 6: "Tuất",
  7: "Sửu", 8: "Hợi", 9: "Ngọ", 10: "Dậu", 11: "Dần", 12: "Thìn",
};

// Thọ Tử (theo Chi ngày ứng với Tháng Âm lịch 1..12)
const THO_TU_BY_MONTH: Record<number, string> = {
  1: "Tuất", 2: "Thìn", 3: "Hợi", 4: "Tỵ", 5: "Tý", 6: "Ngọ",
  7: "Sửu", 8: "Mùi", 9: "Dần", 10: "Thân", 11: "Mão", 12: "Dậu",
};

function jdFromGregorian(dd: number, mm: number, yy: number): number {
  const a = Math.floor((14 - mm) / 12);
  const y = yy + 4800 - a;
  const m = mm + 12 * a - 3;
  return (
    dd +
    Math.floor((153 * m + 2) / 5) +
    365 * y +
    Math.floor(y / 4) -
    Math.floor(y / 100) +
    Math.floor(y / 400) -
    32045
  );
}

function formatDateIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function analyzeTrachNhatDay(params: {
  solarDate: string; // YYYY-MM-DD
  eventType: TrachNhatEventType;
  school: DivinationSchool;
  ownerYear?: number | null;
  ownerGender?: Gender;
}): DayAnalysisResult | null {
  const parts = params.solarDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const [yy, mm, dd] = parts;
  const dateObj = new Date(yy, mm - 1, dd);
  if (Number.isNaN(dateObj.getTime())) return null;

  const jd = jdFromGregorian(dd, mm, yy);
  const lunar = convertSolarToLunarDate(dd, mm, yy);

  // Can Chi Năm & Tháng theo Tiết Khí (Lập Xuân 315° và 12 Tiết Khí) cho 12 Trực & Tứ Trụ
  const jdUtcNoon = jd - 0.5 + (12 - 7) / 24;
  const sunLon = sunLongitudeDeg(jdUtcNoon);
  const solarMonthOffset = Math.floor(((sunLon - 315 + 360) % 360) / 30); // 0=Dần..11=Sửu
  const solarTermYear = mm <= 2 && sunLon >= 270 && sunLon < 315 ? yy - 1 : yy;

  const yearCanIdx = (((solarTermYear - 4) % 10) + 10) % 10;
  const yearChiIdx = (((solarTermYear - 4) % 12) + 12) % 12;
  const yearCanChi = `${STEMS_META[yearCanIdx].name} ${BRANCHES_META[yearChiIdx].name}`;

  // Can Chi Tháng (Ngũ Hổ Độn theo Tháng Tiết Khí)
  const monthChiIdx = (solarMonthOffset + 2) % 12; // 0=Dần (2)
  const monthCanStart = ((yearCanIdx % 5) * 2 + 2) % 10;
  const monthCanIdx = (monthCanStart + solarMonthOffset) % 10;
  const monthCanChi = `${STEMS_META[monthCanIdx].name} ${BRANCHES_META[monthChiIdx].name}`;

  // Can Chi Ngày (chuẩn JDN)
  const dayCanIdx = (((jd + 9) % 10) + 10) % 10;
  const dayChiIdx = (((jd + 1) % 12) + 12) % 12;
  const dayCan = STEMS_META[dayCanIdx].name;
  const dayChi = BRANCHES_META[dayChiIdx].name;
  const dayCanChi = `${dayCan} ${dayChi}`;

  // Nạp Âm Ngày theo Hệ Lạc Việt (Lạc Thư Hoa Giáp) hoặc Hệ Phổ Biến (Lục Thập Hoa Giáp)
  const daySexagenary = (((jd + 49) % 60) + 60) % 60;
  const napAmTable =
    params.school === "lac-viet" ? NAP_AM_PAIRS : CLASSIC_NAP_AM_PAIRS;
  const dayNapAm = napAmTable[Math.floor(daySexagenary / 2)] ?? napAmTable[0];

  // 12 Trực
  const trucIdx = (dayChiIdx - monthChiIdx + 12) % 12;
  const truc = TWELVE_TRUC[trucIdx];

  // 28 Sao
  const mansionIdx = (((jd + 11) % 28) + 28) % 28;
  const mansion = TWENTY_EIGHT_MANSIONS[mansionIdx];

  // Ngày Hoàng Đạo / Hắc Đạo
  const thanhLongStart = ((lunar.month - 1) % 6) * 2;
  const hdDayIdx = (dayChiIdx - thanhLongStart + 12) % 12;
  const hdDayMeta = TWELVE_HOANG_DAO_STARS[hdDayIdx];

  // 12 Giờ Hoàng Đạo / Hắc Đạo
  const hourThanhLongStart = (((dayChiIdx % 6) * 2) + 8) % 12;
  const hoangDaoHours: HourFortuneItem[] = HOUR_BRANCH_RANGES.map((hb, idx) => {
    const sIdx = (idx - hourThanhLongStart + 12) % 12;
    const star = TWELVE_HOANG_DAO_STARS[sIdx];
    return {
      chi: hb.chi,
      timeRange: hb.range,
      starName: star.name,
      isHoangDao: star.isHoangDao,
    };
  });

  // Hướng Hỷ Thần & Tài Thần
  const deity = DEITY_DIRECTIONS_BY_CAN[dayCan] ?? {
    hyThan: "Đông Bắc",
    taiThan: "Đông Nam",
  };

  // Ngày đại kỵ
  const taboos: string[] = [];
  if (TAM_NUONG_DAYS.has(lunar.day)) {
    taboos.push(`Ngày Tam Nương (mùng ${lunar.day} ÂL)`);
  }
  if (NGUYET_KY_DAYS.has(lunar.day)) {
    taboos.push(`Ngày Nguyệt Kỵ (mùng ${lunar.day} ÂL)`);
  }
  if (SAT_CHU_BY_MONTH[lunar.month] === dayChi) {
    taboos.push(`Ngày Sát Chủ (${dayChi} tháng ${lunar.month})`);
  }
  if (THO_TU_BY_MONTH[lunar.month] === dayChi) {
    taboos.push(`Ngày Thọ Tử (${dayChi} tháng ${lunar.month})`);
  }
  if (!lunar.isLeapMonth && DUONG_CONG_KY_DAYS.has(`${lunar.month}-${lunar.day}`)) {
    taboos.push(`Ngày Dương Công Kỵ Nhật (${lunar.day}/${lunar.month} ÂL)`);
  }

  const eventLabel =
    EVENT_TYPE_OPTIONS.find((e) => e.id === params.eventType)?.label ??
    "Xem tổng quát trong ngày";

  // Chấm điểm 0..100 gắn sát với loại việc đã chọn
  let score = 56;
  if (hdDayMeta.isHoangDao) score += 12;
  else score -= 6;

  const trucGoodForEvent = truc.goodFor.includes(params.eventType);
  const trucAvoidForEvent = truc.avoidFor.includes(params.eventType);

  if (trucGoodForEvent) score += 16;
  else if (trucAvoidForEvent) score -= 24;
  else if (truc.tier === "Cát") score += 8;
  else if (truc.tier === "Hung") score -= 14;

  // Kiểm tra Sao 28 Tú có ghi kỵ/hợp cụ thể cho loại việc không
  const mansionLower = mansion.summary.toLowerCase();
  const eventKeywordMap: Record<TrachNhatEventType, string[]> = {
    general: [],
    wedding: ["cưới hỏi"],
    opening: ["khai trương", "mở cửa hàng", "kinh doanh"],
    groundbreaking: ["động thổ", "xây dựng", "khởi công"],
    moving: ["nhập trạch"],
    travel: ["xuất hành"],
    contract: ["ký kết", "giao dịch", "cầu tài"],
    medical: ["chữa bệnh"],
  };
  const kws = eventKeywordMap[params.eventType];
  const mansionMentionsEvent = kws.some((kw) => mansionLower.includes(kw));

  if (mansion.isAuspicious) {
    score += mansionMentionsEvent ? 14 : 9;
  } else {
    score -= mansionMentionsEvent ? 16 : 7;
  }

  score -= taboos.length * 14;

  // Đối chiếu tuổi gia chủ
  let isChinhXung = false;
  let ownerNote: string | null = null;
  if (params.ownerYear && params.ownerYear >= 1900 && params.ownerYear <= 2100) {
    const owner = buildPersonProfile(
      params.ownerYear,
      params.ownerGender ?? "Nam",
      params.school
    );
    const pairKey = `${dayChi} ${owner.chi}`;
    const elRel = getElementRelation(dayNapAm.element, owner.napAmElement);

    const notes: string[] = [];
    if (CHINH_XUNG_SET.has(pairKey)) {
      isChinhXung = true;
      score -= 22;
      notes.push(`Ngày ${dayChi} CHÍNH XUNG tuổi ${owner.chi} (nên tránh).`);
    } else if (LUC_HAI_SET.has(pairKey)) {
      score -= 10;
      notes.push(`Ngày ${dayChi} Lục Hại tuổi ${owner.chi}.`);
    } else if (TAM_HOP_SET.has(pairKey) || LUC_HOP_SET.has(pairKey)) {
      score += 12;
      notes.push(`Ngày ${dayChi} hợp tuổi ${owner.chi} (Tam/Lục hợp — rất đẹp).`);
    }

    if (elRel === "Sinh thuận") {
      score += 8;
      notes.push(`Nạp âm ngày (${dayNapAm.name}) sinh bản mệnh (${owner.napAmName}).`);
    } else if (elRel === "Khắc thuận") {
      score -= 8;
      notes.push(`Nạp âm ngày (${dayNapAm.name}) khắc bản mệnh (${owner.napAmName}).`);
    }

    if (params.eventType === "wedding") {
      if (params.school === "lac-viet") {
        notes.push(
          "Nguyên tắc cưới gả Lạc Việt: Nam xem Năm (tránh Tam Tai/Đại Kỵ, không xét Kim Lâu), Nữ xem Tháng & Ngày tốt."
        );
      } else {
        const ageTa = lunar.year - params.ownerYear + 1;
        const rem = ageTa % 9;
        if (rem === 1 || rem === 3 || rem === 6 || rem === 8) {
          notes.push(
            `Theo Hệ Phổ Biến, tuổi ta ${ageTa} năm ${lunar.year} phạm Kim Lâu (dư ${rem}).`
          );
        } else {
          notes.push(`Theo Hệ Phổ Biến, tuổi ta ${ageTa} năm ${lunar.year} không phạm Kim Lâu.`);
        }
      }
    }

    ownerNote =
      notes.length > 0
        ? notes.join(" ")
        : `Tuổi ${owner.canChi} (${owner.napAmName}) bình hòa với ngày ${dayCanChi}.`;
  }

  const hasMajorBlock = taboos.length > 0 || isChinhXung;
  const rawScore = Math.max(10, Math.min(100, Math.round(score)));
  const finalScore = hasMajorBlock ? Math.min(rawScore, 44) : rawScore;
  const rating = scoreToRating(finalScore);

  const eventFitTier: "Rất hợp" | "Dùng được" | "Nên tránh" =
    hasMajorBlock || trucAvoidForEvent || finalScore < 45
      ? "Nên tránh"
      : finalScore >= 72
        ? "Rất hợp"
        : "Dùng được";

  const bestHoursText = hoangDaoHours
    .filter((h) => h.isHoangDao)
    .slice(0, 3)
    .map((h) => `${h.chi} (${h.timeRange})`)
    .join(", ");

  const EVENT_ACTION_TIPS: Record<TrachNhatEventType, string> = {
    general: `Nên tận dụng khung Giờ Hoàng Đạo (${bestHoursText}) để xử lý việc quan trọng trong ngày.`,
    wedding: `Ưu tiên đón dâu / làm lễ theo hướng Hỷ Thần (${deity.hyThan}) vào Giờ Hoàng Đạo (${bestHoursText}).`,
    opening: `Mở hàng, đón khách theo hướng Tài Thần (${deity.taiThan}) vào Giờ Hoàng Đạo (${bestHoursText}) để kích tài lộc.`,
    groundbreaking: `Động thổ / khởi công cần tránh tuyệt đối ngày phạm Sát Chủ, Trực Phá hoặc Sao Hung kỵ xây dựng; làm lễ vào giờ ${bestHoursText}.`,
    moving: `Nhập trạch nên chọn giờ Hoàng Đạo (${bestHoursText}), mang theo lửa/nước sạch vào nhà mới và tránh ngày xung tuổi gia chủ.`,
    travel: `Xuất hành đi xa cầu tài đi hướng Tài Thần (${deity.taiThan}), cầu vui/gặp gỡ đi hướng Hỷ Thần (${deity.hyThan}) vào giờ ${bestHoursText}.`,
    contract: `Ký kết, thương thảo nên đặt lịch vào Giờ Hoàng Đạo (${bestHoursText}) và ưu tiên ngồi/di chuyển hướng Tài Thần (${deity.taiThan}).`,
    medical: `Khởi trị, khám chữa bệnh rất hợp ngày Trực Trừ / Trực Khai; nên đi khám vào khung Giờ Hoàng Đạo (${bestHoursText}).`,
  };

  const trucReason = trucGoodForEvent
    ? `Trực ${truc.name} RẤT HỢP cho «${eventLabel}»`
    : trucAvoidForEvent
      ? `Trực ${truc.name} KỴ việc «${eventLabel}»`
      : `Trực ${truc.name} ở mức ${truc.tier.toLowerCase()} với «${eventLabel}»`;

  const mansionReason = mansion.isAuspicious
    ? `Sao ${mansion.name} (Cát tinh) hỗ trợ tốt`
    : mansionMentionsEvent
      ? `Sao ${mansion.name} (Hung tinh) có nhắc kỵ trực tiếp việc này`
      : `Sao ${mansion.name} (Hung tinh) làm giảm bớt cát khí`;

  const eventSpecificAdvice = `${trucReason}; ${mansionReason}. ${EVENT_ACTION_TIPS[params.eventType]}`;

  const verdictSummary =
    finalScore >= 80
      ? `Ngày Đại Cát cho «${eventLabel}» — rất thuận lợi để tiến hành.`
      : finalScore >= 65
        ? `Ngày Cát cho «${eventLabel}» — có thể tiến hành tốt trong khung Giờ Hoàng Đạo.`
        : finalScore >= 45
          ? `Ngày Trung Bình cho «${eventLabel}» — làm việc nhỏ thì được, việc lớn nên quét thêm để chọn ngày đẹp hơn.`
          : `Không nên dùng ngày này cho «${eventLabel}» — hãy chuyển sang Tab «Quét Lọc Ngày Đẹp» để chọn ngày khác.`;

  return {
    solarDate: params.solarDate,
    weekdayLabel: WEEKDAYS[dateObj.getDay()],
    lunarDay: lunar.day,
    lunarMonth: lunar.month,
    lunarYear: lunar.year,
    isLeapMonth: lunar.isLeapMonth,
    yearCanChi,
    monthCanChi,
    dayCanChi,
    dayCan,
    dayChi,
    dayNapAmName: dayNapAm.name,
    dayNapAmElement: dayNapAm.element,
    truc,
    mansion,
    isHoangDaoDay: hdDayMeta.isHoangDao,
    hoangDaoDayStar: hdDayMeta.name,
    hoangDaoHours,
    hyThanDirection: deity.hyThan,
    taiThanDirection: deity.taiThan,
    taboos,
    ownerNote,
    eventLabel,
    eventFitTier,
    eventSpecificAdvice,
    score: finalScore,
    rating,
    verdictSummary,
    school: params.school,
  };
}

/** Quét N ngày liên tiếp từ ngày bắt đầu để lọc Top ngày đẹp nhất */
export function scanBestDays(params: {
  startDate: string;
  daysCount: number;
  eventType: TrachNhatEventType;
  school: DivinationSchool;
  ownerYear?: number | null;
  ownerGender?: Gender;
}): DayAnalysisResult[] {
  const parts = params.startDate.split("-").map(Number);
  if (parts.length !== 3) return [];
  const base = new Date(parts[0], parts[1] - 1, parts[2]);
  if (Number.isNaN(base.getTime())) return [];

  const total = Math.max(7, Math.min(90, params.daysCount));
  const list: DayAnalysisResult[] = [];

  for (let i = 0; i < total; i++) {
    const cur = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
    const res = analyzeTrachNhatDay({
      solarDate: formatDateIso(cur),
      eventType: params.eventType,
      school: params.school,
      ownerYear: params.ownerYear,
      ownerGender: params.ownerGender,
    });
    if (res) list.push(res);
  }

  return list.sort((a, b) => b.score - a.score);
}
