import { getHexagramScripture } from "@/data/iching-texts";
import {
  LAC_VIET_TRIGRAM_TABLE_ORDER,
  LAC_VIET_TRIGRAMS,
} from "@/data/lac-viet-trigrams";
import type { FiveElement } from "@/types/divination";
import type {
  MaiHoaLacVietAnalysis,
  MaiHoaResult,
  OmenMatch,
  TrigramNumber,
} from "@/types/iching";

const GENERATES: Record<FiveElement, FiveElement> = {
  Mộc: "Hỏa",
  Hỏa: "Thổ",
  Thổ: "Kim",
  Kim: "Thủy",
  Thủy: "Mộc",
};

const OVERCOMES: Record<FiveElement, FiveElement> = {
  Mộc: "Thổ",
  Thổ: "Thủy",
  Thủy: "Hỏa",
  Hỏa: "Kim",
  Kim: "Mộc",
};

const POSITION_NAMES = ["Sơ", "Nhị", "Tam", "Tứ", "Ngũ", "Thượng"] as const;

function getSeasonElement(lunarMonth: number): {
  element: FiveElement;
  seasonName: string;
} {
  if (lunarMonth >= 1 && lunarMonth <= 3) {
    return { element: "Mộc", seasonName: "Xuân" };
  }
  if (lunarMonth >= 4 && lunarMonth <= 6) {
    return { element: "Hỏa", seasonName: "Hạ" };
  }
  if (lunarMonth >= 7 && lunarMonth <= 9) {
    return { element: "Kim", seasonName: "Thu" };
  }
  return { element: "Thủy", seasonName: "Đông" };
}

function describeElementShift(fromEl: FiveElement, toEl: FiveElement): string {
  if (fromEl === toEl) {
    return `cùng hành ${fromEl} (tỷ hòa – giữ ổn định)`;
  }
  if (GENERATES[toEl] === fromEl) {
    return `${toEl} sinh ${fromEl} (được sinh vào – được nuôi dưỡng)`;
  }
  if (GENERATES[fromEl] === toEl) {
    return `${fromEl} sinh ${toEl} (sinh xuất – cần bỏ công sức nuôi kết quả)`;
  }
  if (OVERCOMES[toEl] === fromEl) {
    return `${toEl} khắc ${fromEl} (bị khắc ngược – gặp sức ép ở chặng cuối)`;
  }
  return `${fromEl} khắc ${toEl} (chế ngự được biến động – chủ động làm chủ)`;
}

function matchExternalOmen(
  omenText: string,
  presentMap: {
    main: [TrigramNumber, TrigramNumber];
    nuclear: [TrigramNumber, TrigramNumber];
    changed: [TrigramNumber, TrigramNumber];
  }
): OmenMatch[] {
  const normalized = omenText.trim().toLowerCase();
  if (!normalized) return [];

  const matches: OmenMatch[] = [];
  for (const trigram of LAC_VIET_TRIGRAM_TABLE_ORDER) {
    const matchedKeywords = trigram.keywords.filter((kw) =>
      normalized.includes(kw)
    );
    if (matchedKeywords.length > 0) {
      const appearsIn: ("Chính" | "Hỗ" | "Biến")[] = [];
      if (presentMap.main.includes(trigram.number)) appearsIn.push("Chính");
      if (presentMap.nuclear.includes(trigram.number)) appearsIn.push("Hỗ");
      if (presentMap.changed.includes(trigram.number)) appearsIn.push("Biến");

      matches.push({
        trigramNumber: trigram.number,
        trigramName: trigram.name,
        symbol: trigram.symbol,
        matchedKeywords: matchedKeywords.slice(0, 4),
        appearsIn,
      });
    }
  }
  return matches;
}

export function analyzeMaiHoaLacViet(
  result: MaiHoaResult,
  lunarMonth: number,
  externalOmen = ""
): MaiHoaLacVietAnalysis {
  const mainUpper = LAC_VIET_TRIGRAMS[result.mainHexagram.upper];
  const mainLower = LAC_VIET_TRIGRAMS[result.mainHexagram.lower];
  const nuclearUpper = LAC_VIET_TRIGRAMS[result.nuclearHexagram.upper];
  const nuclearLower = LAC_VIET_TRIGRAMS[result.nuclearHexagram.lower];
  const changedUpper = LAC_VIET_TRIGRAMS[result.changedHexagram.upper];
  const changedLower = LAC_VIET_TRIGRAMS[result.changedHexagram.lower];

  const scriptureMain = getHexagramScripture(result.mainHexagram.kingWen);
  const scriptureChanged = getHexagramScripture(result.changedHexagram.kingWen);
  const movingHaoText = scriptureMain.haoTu[result.movingLine - 1];

  // 1. Tương tác Thượng - Hạ quái theo Ngũ hành nạp quái Lạc Việt
  const uEl = mainUpper.element;
  const lEl = mainLower.element;
  let tuongTacBadge = "Tỷ hòa";
  let tuongTacThuongHa = `Thượng quái ${mainUpper.name} (${uEl}) và Hạ quái ${mainLower.name} (${lEl}) tỷ hòa — trong ngoài đồng thuận.`;
  let isClash = false;
  let score = 0;

  if (uEl === lEl) {
    score += 1;
  } else if (GENERATES[uEl] === lEl) {
    tuongTacBadge = "Thượng sinh Hạ";
    tuongTacThuongHa = `Thượng quái ${mainUpper.name} (${uEl}) sinh Hạ quái ${mainLower.name} (${lEl}) — hoàn cảnh bên ngoài nâng đỡ bên trong.`;
    score += 2;
  } else if (GENERATES[lEl] === uEl) {
    tuongTacBadge = "Hạ sinh Thượng";
    tuongTacThuongHa = `Hạ quái ${mainLower.name} (${lEl}) sinh Thượng quái ${mainUpper.name} (${uEl}) — bên trong dốc sức nuôi hoàn cảnh ngoài.`;
    score += 0;
  } else if (OVERCOMES[lEl] === uEl) {
    tuongTacBadge = "Hạ khắc Thượng";
    tuongTacThuongHa = `Hạ quái ${mainLower.name} (${lEl}) khắc Thượng quái ${mainUpper.name} (${uEl}) — dưới chống trên, nội phản.`;
    isClash = true;
    score -= 2;
  } else if (OVERCOMES[uEl] === lEl) {
    tuongTacBadge = "Thượng khắc Hạ";
    tuongTacThuongHa = `Thượng quái ${mainUpper.name} (${uEl}) khắc Hạ quái ${mainLower.name} (${lEl}) — hoàn cảnh bên ngoài áp chế bên trong.`;
    isClash = true;
    score -= 2;
  }

  // Ghi chú lớp khí "đới" đặc trưng Hậu Thiên Lạc Việt cho Càn (đới Thủy) và Khôn (đới Thổ)
  const doiNotes: string[] = [];
  if (mainUpper.name === "Khôn" || mainLower.name === "Khôn") {
    doiNotes.push("Khôn mang hành chính Âm Hỏa nhưng đới Thổ (Đông Nam số 2)");
  }
  if (mainUpper.name === "Càn" || mainLower.name === "Càn") {
    doiNotes.push("Càn mang hành chính Âm Kim nhưng đới Thủy (Tây Bắc số 6)");
  }
  if (doiNotes.length > 0) {
    tuongTacThuongHa += ` Lưu ý: ${doiNotes.join("; ")}, nên khi luận thực tế cần xét thêm tác động kiêm nhiệm của hành đới.`;
  }

  // 2. Đẳng Âm-Dương · Khắc sát
  const samePolarity = mainUpper.polarity === mainLower.polarity;
  let dangAmDuongKhacSat: string;
  if (isClash && samePolarity) {
    dangAmDuongKhacSat = `Thượng quái ${mainUpper.name} (${mainUpper.napQuaiLabel}) · Hạ quái ${mainLower.name} (${mainLower.napQuaiLabel}) — đồng đẳng Âm–Dương lại tương khắc → đây là khắc sát mạnh: xung đột thật sự, việc dễ trắc trở, cần rất thận trọng.`;
    score -= 1;
  } else if (isClash) {
    dangAmDuongKhacSat = `Thượng quái ${mainUpper.name} (${mainUpper.napQuaiLabel}) · Hạ quái ${mainLower.name} (${mainLower.napQuaiLabel}) — khác đẳng Âm–Dương nên khắc ở mức chế ngự có điều tiết, vẫn có lối hóa giải mềm mỏng.`;
  } else {
    dangAmDuongKhacSat = `Thượng quái ${mainUpper.name} (${mainUpper.napQuaiLabel}) · Hạ quái ${mainLower.name} (${mainLower.napQuaiLabel}) — ${samePolarity ? "đồng đẳng" : "Âm–Dương phối hợp"} không tương khắc sát, thế khí tương đối êm thuận.`;
  }

  // 3. Đắc chính / Thất chính 6 hào + Hào động
  const dacChinhLines: string[] = [];
  const thatChinhLines: string[] = [];
  result.mainLines.forEach((isYang, idx) => {
    const pos = idx + 1;
    const isOddPos = pos % 2 === 1;
    const isProper = isOddPos ? isYang : !isYang;
    if (isProper) {
      dacChinhLines.push(POSITION_NAMES[idx]);
    } else {
      thatChinhLines.push(POSITION_NAMES[idx]);
    }
  });

  const movingIsYang = result.mainLines[result.movingLine - 1];
  const movingWasProper =
    result.movingLine % 2 === 1 ? movingIsYang : !movingIsYang;
  const movingLineShiftGood = !movingWasProper;
  const movingLineShiftText = movingWasProper
    ? "rời khỏi đắc chính (thất chính) — chiều đi xuống, điềm bất lợi"
    : "tiến vào đắc chính (đúng ngôi) — chiều đi lên, chuyển biến tích cực";

  if (movingLineShiftGood) {
    score += 1;
  } else {
    score -= 1;
  }

  if (movingHaoText.trend === "tốt") score += 2;
  if (movingHaoText.trend === "nghiêng-hung") score -= 2;

  // 4. Thăng giáng Âm Dương
  const yangCount = result.mainLines.filter(Boolean).length;
  const yinCount = 6 - yangCount;
  const polaritySummary =
    yangCount > yinCount
      ? "khí Dương thịnh — chủ tiến, chủ động"
      : yinCount > yangCount
        ? "khí Âm thịnh — chủ tĩnh, thu liễm, cần nhẫn nại"
        : "Âm Dương cân bằng — thế việc điều hòa";

  const ducQueThangGiang = `Trong là ${mainLower.name} (${mainLower.virtue.toLowerCase()}), ngoài là ${mainUpper.name} (${mainUpper.virtue.toLowerCase()}). Toàn quẻ ${yangCount} hào Dương / ${yinCount} hào Âm: ${polaritySummary}; ${dacChinhLines.length >= 4 ? "phần lớn hào đắc chính, thế quẻ vững" : "nhiều hào lệch vị, cần sắp xếp lại trật tự"}. (Dương chủ thăng, Âm chủ giáng.)`;

  // 5. Mùa Vượng
  const season = getSeasonElement(lunarMonth);
  const seasonMatches: string[] = [];
  if (mainUpper.element === season.element) {
    seasonMatches.push(`Thượng quái ${mainUpper.name}`);
  }
  if (mainLower.element === season.element) {
    seasonMatches.push(`Hạ quái ${mainLower.name}`);
  }
  const muaVuongText =
    seasonMatches.length > 0
      ? `Tháng ${lunarMonth} hành ${season.element} (${season.seasonName}) vượng — ${seasonMatches.join(" và ")} đắc lệnh mùa, khí lực mạnh.`
      : `Tháng ${lunarMonth} hành ${season.element} (${season.seasonName}) vượng — hai quái không thuộc hành vượng của mùa này.`;

  // 6. Chuyển biến Quái gốc -> Quái biến tại phần động
  const movingInLower = result.movingLine <= 3;
  const fromTrigram = movingInLower ? mainLower : mainUpper;
  const toTrigram = movingInLower ? changedLower : changedUpper;
  const shiftRelation = describeElementShift(
    fromTrigram.element,
    toTrigram.element
  );

  // 7. Lời đoán 5 mục
  const hinhTuong = `Quẻ Chính ${result.mainHexagram.name}: ${result.mainHexagram.summary} Ngoài ${mainUpper.name} (${mainUpper.napQuaiLabel}), trong ${mainLower.name} (${mainLower.napQuaiLabel}) — ${tuongTacThuongHa}`;
  const banChat = `Quẻ Hỗ ${result.nuclearHexagram.name}: ${result.nuclearHexagram.summary} Đây là phần cốt lõi ngầm chi phối bên trong sự việc.`;
  const dienBien = `Việc chuyển ở ${movingHaoText.name}: ${movingLineShiftText}; lời hào ${movingHaoText.trend === "tốt" ? "nghiêng cát" : movingHaoText.trend === "nghiêng-hung" ? "nghiêng hung" : "trung tính"}.`;
  const dienTienCuoi = `Quẻ Biến ${result.changedHexagram.name}: ${result.changedHexagram.summary} Trong phần chuyển từ ${fromTrigram.name} (${fromTrigram.element}) sang ${toTrigram.name} (${toTrigram.element}) — ${shiftRelation}.`;

  let verdictBadge: "Điềm tốt" | "Trung tính" | "Nghiêng khó" = "Trung tính";
  let tongHop =
    "Thế việc đan xen thuận và nghịch — cần giữ tâm tỉnh táo, làm chắc từng bước và ứng xử linh hoạt theo lời hào động.";

  if (score >= 2) {
    verdictBadge = "Điềm tốt";
    tongHop =
      "Khí thế thuận lợi, có nền tảng và chiều tiến tích cực — giữ chính đạo và nắm bắt thời cơ thì việc dễ thành.";
  } else if (score <= -2) {
    verdictBadge = "Nghiêng khó";
    tongHop =
      "Đầu việc có trở ngại hoặc xung khắc rõ rệt — chớ nóng vội cưỡng cầu, cần bàn định chín chắn và kiên trì đúng cách mới hóa giải được.";
  }

  const omenMatches = matchExternalOmen(externalOmen, {
    main: [result.mainHexagram.upper, result.mainHexagram.lower],
    nuclear: [result.nuclearHexagram.upper, result.nuclearHexagram.lower],
    changed: [result.changedHexagram.upper, result.changedHexagram.lower],
  });

  return {
    verdictBadge,
    mainUpper,
    mainLower,
    nuclearUpper,
    nuclearLower,
    changedUpper,
    changedLower,
    hinhTuong,
    banChat,
    dienBien,
    dienTienCuoi,
    tongHop,
    ducQueThangGiang,
    yangCount,
    yinCount,
    tuongTacThuongHa,
    tuongTacBadge,
    dangAmDuongKhacSat,
    dacChinhLines,
    thatChinhLines,
    movingLineName: movingHaoText.name,
    movingLineShiftText,
    movingLineShiftGood,
    muaVuongText,
    omenMatches,
    scriptureMain,
    scriptureChanged,
    movingHaoText,
  };
}
