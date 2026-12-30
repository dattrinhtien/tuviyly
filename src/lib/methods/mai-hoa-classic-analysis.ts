import { TRIGRAMS } from "@/data/iching-hexagrams";
import { getHexagramScripture } from "@/data/iching-texts";
import type { FiveElement } from "@/types/divination";
import type {
  MaiHoaClassicAnalysis,
  MaiHoaClassicStage,
  MaiHoaResult,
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

function evaluateAgainstTi(
  tiEl: FiveElement,
  otherEl: FiveElement,
  otherRole: string
): { relation: string; meaning: string; tone: "tốt" | "trung-tính" | "xấu"; score: number } {
  if (tiEl === otherEl) {
    return {
      relation: `Tỷ hòa (${otherEl} – ${tiEl})`,
      meaning: `${otherRole} cùng hành với Thể — đồng thuận, thuận lợi, dễ phối hợp.`,
      tone: "tốt",
      score: 1,
    };
  }
  if (GENERATES[otherEl] === tiEl) {
    return {
      relation: `${otherRole} sinh Thể (${otherEl} sinh ${tiEl})`,
      meaning: `${otherRole} nuôi dưỡng và trợ lực mạnh cho Thể — cát lợi, có quý nhân giúp.`,
      tone: "tốt",
      score: 2,
    };
  }
  if (OVERCOMES[tiEl] === otherEl) {
    return {
      relation: `Thể khắc ${otherRole} (${tiEl} khắc ${otherEl})`,
      meaning: `Bản thân (Thể) làm chủ và chế ngự được ${otherRole} — nỗ lực sẽ đạt kết quả.`,
      tone: "tốt",
      score: 1,
    };
  }
  if (GENERATES[tiEl] === otherEl) {
    return {
      relation: `Thể sinh ${otherRole} (${tiEl} sinh ${otherEl})`,
      meaning: `Thể bị tiết khí sinh xuất cho ${otherRole} — tốn công sức hoặc hao tổn chi phí.`,
      tone: "trung-tính",
      score: -1,
    };
  }
  return {
    relation: `${otherRole} khắc Thể (${otherEl} khắc ${tiEl})`,
    meaning: `${otherRole} gây áp lực, trở ngại trực tiếp lên Thể — cần thận trọng, tránh đối đầu.`,
    tone: "xấu",
    score: -2,
  };
}

function getSeasonState(
  tiEl: FiveElement,
  lunarMonth: number
): {
  state: "Vượng" | "Tướng" | "Hưu" | "Tù" | "Tử";
  explanation: string;
  strong: boolean;
} {
  let seasonEl: FiveElement = "Thủy";
  let seasonName = "Đông";

  if (lunarMonth === 3 || lunarMonth === 6 || lunarMonth === 9 || lunarMonth === 12) {
    seasonEl = "Thổ";
    seasonName = `Tứ Quý (Tháng ${lunarMonth})`;
  } else if (lunarMonth === 1 || lunarMonth === 2) {
    seasonEl = "Mộc";
    seasonName = "Xuân";
  } else if (lunarMonth === 4 || lunarMonth === 5) {
    seasonEl = "Hỏa";
    seasonName = "Hạ";
  } else if (lunarMonth === 7 || lunarMonth === 8) {
    seasonEl = "Kim";
    seasonName = "Thu";
  } else {
    seasonEl = "Thủy";
    seasonName = "Đông";
  }

  if (tiEl === seasonEl) {
    return {
      state: "Vượng",
      explanation: `Tháng ${lunarMonth} (${seasonName} – hành ${seasonEl} chủ lệnh): Quái Thể (${tiEl}) đang Vượng, nội lực rất mạnh, đủ sức gánh việc và chịu khắc.`,
      strong: true,
    };
  }
  if (GENERATES[seasonEl] === tiEl) {
    return {
      state: "Tướng",
      explanation: `Tháng ${lunarMonth} (${seasonName} – hành ${seasonEl} chủ lệnh): ${seasonEl} sinh ${tiEl} nên Quái Thể đang Tướng, khí lực sung mãn, thuận thời.`,
      strong: true,
    };
  }
  if (GENERATES[tiEl] === seasonEl) {
    return {
      state: "Hưu",
      explanation: `Tháng ${lunarMonth} (${seasonName} – hành ${seasonEl} chủ lệnh): ${tiEl} sinh xuất cho mùa (${seasonEl}) nên Quái Thể đang Hưu (nghỉ ngơi, lực vừa phải).`,
      strong: false,
    };
  }
  if (OVERCOMES[tiEl] === seasonEl) {
    return {
      state: "Tù",
      explanation: `Tháng ${lunarMonth} (${seasonName} – hành ${seasonEl} chủ lệnh): Quái Thể (${tiEl}) rơi vào thế Tù (bị kìm lực), không nên hành động quá sức.`,
      strong: false,
    };
  }
  return {
    state: "Tử",
    explanation: `Tháng ${lunarMonth} (${seasonName} – hành ${seasonEl} chủ lệnh): Hành mùa (${seasonEl}) khắc Thể (${tiEl}) nên Quái Thể đang suy (Tử), rất cần trợ lực sinh phù.`,
    strong: false,
  };
}

export function analyzeMaiHoaClassic(
  result: MaiHoaResult,
  lunarMonth: number
): MaiHoaClassicAnalysis {
  const ti = result.tiTrigram;
  const yong = result.yongTrigram;
  const nuclearUpper = TRIGRAMS[result.nuclearHexagram.upper];
  const nuclearLower = TRIGRAMS[result.nuclearHexagram.lower];
  const changedYong =
    result.movingLine <= 3
      ? TRIGRAMS[result.changedHexagram.lower]
      : TRIGRAMS[result.changedHexagram.upper];

  const scriptureMain = getHexagramScripture(result.mainHexagram.kingWen);
  const movingHaoText = scriptureMain.haoTu[result.movingLine - 1];

  // Chặng 1: Quẻ Chủ (Thể vs Dụng)
  const mainEval = evaluateAgainstTi(ti.element, yong.element, "Dụng");
  const stageMain: MaiHoaClassicStage = {
    stageLabel: "Chặng 1 · Quẻ Chủ (Hiện tại)",
    trigramSummary: `Thể ${ti.name} (${ti.element}) ↔ Dụng ${yong.name} (${yong.element})`,
    relation: mainEval.relation,
    meaning: mainEval.meaning,
    tone: mainEval.tone,
  };

  // Chặng 2: Quẻ Hỗ (Thượng Hỗ & Hạ Hỗ vs Thể)
  const nucUpperEval = evaluateAgainstTi(ti.element, nuclearUpper.element, "Thượng Hỗ");
  const nucLowerEval = evaluateAgainstTi(ti.element, nuclearLower.element, "Hạ Hỗ");
  const nucScore = nucUpperEval.score + nucLowerEval.score;
  const stageNuclear: MaiHoaClassicStage = {
    stageLabel: "Chặng 2 · Quẻ Hỗ (Quá trình)",
    trigramSummary: `Thượng Hỗ ${nuclearUpper.name} (${nuclearUpper.element}) · Hạ Hỗ ${nuclearLower.name} (${nuclearLower.element})`,
    relation: `${nucUpperEval.relation} · ${nucLowerEval.relation}`,
    meaning:
      nucScore >= 2
        ? "Quá trình diễn biến có trợ lực tốt cho Thể, dễ gặp thuận lợi giữa chừng."
        : nucScore <= -2
          ? "Quá trình phát sinh nhiều áp lực hoặc hao tổn cho Thể, cần kiên nhẫn xử lý."
          : "Quá trình đan xen thuận và trở ngại, cần điều chỉnh linh hoạt từng bước.",
    tone: nucScore >= 2 ? "tốt" : nucScore <= -2 ? "xấu" : "trung-tính",
  };

  // Chặng 3: Quẻ Biến (Dụng biến vs Thể)
  const changedEval = evaluateAgainstTi(ti.element, changedYong.element, "Dụng biến");
  const stageChanged: MaiHoaClassicStage = {
    stageLabel: "Chặng 3 · Quẻ Biến (Kết cục)",
    trigramSummary: `Dụng biến thành ${changedYong.name} (${changedYong.element}) ↔ Thể ${ti.name} (${ti.element})`,
    relation: changedEval.relation,
    meaning: changedEval.meaning,
    tone: changedEval.tone,
  };

  // Vượng Tướng Hưu Tù Tử
  const season = getSeasonState(ti.element, lunarMonth);

  // Thể Đảng trên 5 quái ngoại cảnh (Dụng, Thượng Hỗ, Hạ Hỗ, Dụng biến, và Thể ở Biến)
  const otherElements: FiveElement[] = [
    yong.element,
    nuclearUpper.element,
    nuclearLower.element,
    changedYong.element,
  ];
  let supportCount = 0;
  let drainCount = 0;
  for (const el of otherElements) {
    if (el === ti.element || GENERATES[el] === ti.element) {
      supportCount += 1;
    } else if (OVERCOMES[el] === ti.element || GENERATES[ti.element] === el) {
      drainCount += 1;
    }
  }

  const partyExplanation =
    supportCount > drainCount
      ? `Thể đảng chiếm ưu thế (${supportCount} quái sinh/tỷ hòa vs ${drainCount} quái khắc/hao) — bản thân có nền tảng và trợ lực vững.`
      : drainCount > supportCount
        ? `Phe khắc/hao Thể nhiều hơn (${drainCount} quái khắc/hao vs ${supportCount} quái sinh/tỷ hòa) — cần giữ sức, không nên mạo hiểm dàn trải.`
        : `Lực trợ Thể và lực hao/khắc cân bằng (${supportCount} – ${drainCount}) — kết quả phụ thuộc nhiều vào cách ứng xử và thời điểm.`;

  // Tổng hợp tiến trình Đầu -> Cuối
  let verdictBadge = "Trung tính";
  let verdictTone: "tốt" | "trung-tính" | "xấu" = "trung-tính";
  let overallSummary = "";

  if (mainEval.tone === "xấu" && changedEval.tone === "tốt") {
    verdictBadge = "Đầu khó sau thuận";
    verdictTone = "tốt";
    overallSummary = `Ban đầu gặp trở ngại (${mainEval.relation}), nhưng kết cục chuyển sang ${changedEval.relation} — kiên trì vượt qua giai đoạn đầu sẽ thành công.`;
  } else if (mainEval.tone === "tốt" && changedEval.tone === "xấu") {
    verdictBadge = "Đầu thuận sau khó";
    verdictTone = "xấu";
    overallSummary = `Khởi đầu khá êm (${mainEval.relation}), nhưng về cuối biến thành ${changedEval.relation} — nên chốt gọn sớm, đề phòng biến động chặng cuối.`;
  } else if (mainEval.score + changedEval.score >= 2) {
    verdictBadge = "Cát lợi";
    verdictTone = "tốt";
    overallSummary = `Cả khởi đầu và kết cục đều nghiêng về phía Thể (${mainEval.relation} → ${changedEval.relation}), Thể đang ở thế ${season.state} — rất thuận lợi tiến hành.`;
  } else if (mainEval.score + changedEval.score <= -2) {
    verdictBadge = "Nghiêng hung";
    verdictTone = "xấu";
    overallSummary = `Thể chịu nhiều áp lực từ đầu đến cuối (${mainEval.relation} → ${changedEval.relation}), Thể đang ở thế ${season.state} — nên thận trọng thủ thế, chưa vội mở rộng.`;
  } else {
    verdictBadge = "Trung bình";
    verdictTone = "trung-tính";
    overallSummary = `Thế việc biến chuyển từ ${mainEval.relation} sang ${changedEval.relation}, Thể ở thế ${season.state} — làm chắc từng bước và tham chiếu lời hào ${movingHaoText.name}.`;
  }

  return {
    verdictBadge,
    verdictTone,
    overallSummary,
    stageMain,
    stageNuclear,
    stageChanged,
    seasonState: season.state,
    seasonExplanation: season.explanation,
    supportCount,
    drainCount,
    partyExplanation,
    movingHaoText,
    scriptureMain,
  };
}
