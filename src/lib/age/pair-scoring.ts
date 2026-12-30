import {
  BAT_TRACH_MATRIX,
  BAT_TRACH_SCORE,
  CAN_HOP_SET,
  CAN_XUNG_SET,
  CHINH_XUNG_SET,
  LUC_HAI_SET,
  LUC_HOP_SET,
  LUC_PHA_SET,
  TAM_HOP_SET,
  TU_HINH_BRANCHES,
  TU_TUYET_SET,
} from "@/data/lac-viet-age-tables";
import type {
  BranchBreakdown,
  DestinyBreakdown,
  ElementRelation,
  FiveElement,
  PairEvaluation,
  PairRole,
  PersonProfile,
  Polarity,
  RatingLevel,
  StemBreakdown,
} from "@/types/age";

const GENERATES: Record<FiveElement, FiveElement> = {
  Kim: "Thủy",
  Thủy: "Mộc",
  Mộc: "Hỏa",
  Hỏa: "Thổ",
  Thổ: "Kim",
};

const CONTROLS: Record<FiveElement, FiveElement> = {
  Kim: "Mộc",
  Mộc: "Thổ",
  Thổ: "Thủy",
  Thủy: "Hỏa",
  Hỏa: "Kim",
};

export function getElementRelation(
  a: FiveElement,
  b: FiveElement
): ElementRelation {
  if (a === b) return "Bình hòa";
  if (GENERATES[a] === b) return "Sinh thuận";
  if (GENERATES[b] === a) return "Sinh ngược";
  if (CONTROLS[a] === b) return "Khắc thuận";
  return "Khắc ngược";
}

export function scoreToRating(score: number): RatingLevel {
  if (score >= 80) return "Đại Cát";
  if (score >= 65) return "Cát";
  if (score >= 45) return "Trung Bình";
  if (score >= 30) return "Bất Lợi";
  return "Hung";
}

/** 3 ma trận điểm tách riêng theo vai vế (đúng 2.3Vidu) */
const STEM_ELEMENT_SCORE: Record<PairRole, Record<ElementRelation, number>> = {
  spouse: {
    "Sinh thuận": 100, // Chồng sinh Vợ
    "Khắc ngược": 75,  // Vợ khắc Chồng
    "Bình hòa": 55,
    "Sinh ngược": 30,  // Vợ sinh Chồng
    "Khắc thuận": 10,  // Chồng khắc Vợ
  },
  "parent-child": {
    "Sinh thuận": 100, // Cha/Mẹ sinh Con
    "Khắc thuận": 75,  // Cha/Mẹ khắc Con (giáo dưỡng thuận lý)
    "Bình hòa": 55,
    "Sinh ngược": 30,  // Con sinh Cha/Mẹ
    "Khắc ngược": 10,  // Con khắc Cha/Mẹ (tối kỵ)
  },
  sibling: {
    "Sinh thuận": 100, // Anh/Chị sinh Em
    "Sinh ngược": 80,  // Em sinh Anh/Chị
    "Bình hòa": 60,
    "Khắc thuận": 35,  // Anh/Chị khắc Em
    "Khắc ngược": 15,  // Em khắc Anh/Chị
  },
};

const DESTINY_ELEMENT_SCORE: Record<PairRole, Record<ElementRelation, number>> = {
  spouse: {
    "Sinh ngược": 100, // Vợ dưỡng Chồng
    "Khắc thuận": 75,  // Chồng khắc Vợ
    "Bình hòa": 55,
    "Sinh thuận": 30,  // Chồng sinh Vợ (sinh xuất)
    "Khắc ngược": 10,  // Vợ khắc Chồng
  },
  "parent-child": {
    "Sinh thuận": 100, // Cha/Mẹ sinh Con
    "Khắc thuận": 75,  // Cha/Mẹ khắc Con
    "Bình hòa": 55,
    "Sinh ngược": 30,  // Con sinh Cha/Mẹ
    "Khắc ngược": 10,  // Con khắc Cha/Mẹ
  },
  sibling: {
    "Sinh ngược": 100, // Em dưỡng Anh/Chị
    "Sinh thuận": 80,  // Anh/Chị sinh Em
    "Bình hòa": 60,
    "Khắc thuận": 35,
    "Khắc ngược": 15,
  },
};

function evaluatePolarityInteraction(
  relation: ElementRelation,
  polA: Polarity,
  polB: Polarity
): { score: number; label: string } {
  if (relation === "Bình hòa") {
    return polA !== polB
      ? { score: 75, label: `${polA} – ${polB} (Âm Dương hài hòa)` }
      : { score: 55, label: `${polA} – ${polB} (Đồng cực bình hòa)` };
  }

  const isGenerate = relation === "Sinh thuận" || relation === "Sinh ngược";
  const actorPol = relation === "Sinh thuận" || relation === "Khắc thuận" ? polA : polB;
  const targetPol = relation === "Sinh thuận" || relation === "Khắc thuận" ? polB : polA;

  if (isGenerate) {
    if (actorPol === "Dương" && targetPol === "Âm") {
      return { score: 100, label: "Dương sinh Âm (thuận lý nhất)" };
    }
    if (actorPol === "Âm" && targetPol === "Dương") {
      return { score: 75, label: "Âm sinh Dương (sinh nghịch lý, lực vừa)" };
    }
    if (actorPol === "Dương" && targetPol === "Dương") {
      return { score: 60, label: "Dương sinh Dương (đồng cực)" };
    }
    return { score: 45, label: "Âm sinh Âm (đồng cực, lực yếu)" };
  }

  // Quan hệ Khắc: Dương khắc Âm thuận lý hơn Âm khắc Dương
  if (actorPol === "Dương" && targetPol === "Âm") {
    return { score: 85, label: "Dương khắc Âm (khắc thuận lý)" };
  }
  if (actorPol === "Dương" && targetPol === "Dương") {
    return { score: 55, label: "Dương khắc Dương (cùng cực, giảm sát)" };
  }
  if (actorPol === "Âm" && targetPol === "Âm") {
    return { score: 50, label: "Âm khắc Âm (cùng cực)" };
  }
  return { score: 25, label: "Âm khắc Dương (nghịch lý, khó chế)" };
}

function evaluateStem(
  a: PersonProfile,
  b: PersonProfile,
  role: PairRole
): StemBreakdown {
  const canRelation = getElementRelation(a.canElement, b.canElement);
  const canRelationScore = STEM_ELEMENT_SCORE[role][canRelation];
  const canPol = evaluatePolarityInteraction(canRelation, a.canPolarity, b.canPolarity);

  const haDoRelation = getElementRelation(a.haDoElement, b.haDoElement);
  const haDoRelationScore = STEM_ELEMENT_SCORE[role][haDoRelation];
  const haDoPol = evaluatePolarityInteraction(haDoRelation, a.haDoPolarity, b.haDoPolarity);

  const pairKey = `${a.can} ${b.can}`;
  const isCanHop = CAN_HOP_SET.has(pairKey);
  const isCanXung = CAN_XUNG_SET.has(pairKey);
  const hopXungScore = isCanHop ? 100 : isCanXung ? 15 : 60;

  // Tổng hợp Thiên Can: Hành Can 35%, A-D Can 15%, Hành Hà Đồ 25%, A-D Hà Đồ 10%, Hợp/Xung Can 15%
  const score = Math.round(
    canRelationScore * 0.35 +
      canPol.score * 0.15 +
      haDoRelationScore * 0.25 +
      haDoPol.score * 0.1 +
      hopXungScore * 0.15
  );

  return {
    score,
    canRelation,
    canRelationScore,
    canPolarityLabel: canPol.label,
    canPolarityScore: canPol.score,
    haDoRelation,
    haDoRelationScore,
    haDoPolarityLabel: haDoPol.label,
    haDoPolarityScore: haDoPol.score,
    isCanHop,
    isCanXung,
    hopXungScore,
  };
}

function evaluateDestiny(
  a: PersonProfile,
  b: PersonProfile,
  role: PairRole
): DestinyBreakdown {
  const napAmRelation = getElementRelation(a.napAmElement, b.napAmElement);
  const napAmRelationScore = DESTINY_ELEMENT_SCORE[role][napAmRelation];
  const napAmPol = evaluatePolarityInteraction(
    napAmRelation,
    a.napAmPolarity,
    b.napAmPolarity
  );

  const batTrachRelation = BAT_TRACH_MATRIX[a.menhQuai][b.menhQuai];
  const batTrachScore = BAT_TRACH_SCORE[batTrachRelation];
  const sameTrachGroup = a.menhTrach === b.menhTrach;

  // Tổng hợp Thân Mệnh: Ngũ hành Mệnh 45%, Âm Dương Mệnh 15%, Mệnh Trạch phối 40%
  const score = Math.round(
    napAmRelationScore * 0.45 + napAmPol.score * 0.15 + batTrachScore * 0.4
  );

  return {
    score,
    napAmRelation,
    napAmRelationScore,
    napAmPolarityLabel: napAmPol.label,
    napAmPolarityScore: napAmPol.score,
    batTrachRelation,
    batTrachScore,
    sameTrachGroup,
  };
}

function evaluateBranch(a: PersonProfile, b: PersonProfile): BranchBreakdown {
  const pairKey = `${a.chi} ${b.chi}`;
  const tags: BranchBreakdown["tags"] = [];
  let score = 60; // Không liên hệ trực tiếp (trung tính)

  if (a.chi === b.chi) {
    if (TU_HINH_BRANCHES.has(a.chi)) {
      tags.push({ label: `Cùng chi (${a.chi}) – Tự hình`, tone: "bad" });
      score = 35;
    } else {
      tags.push({ label: `Cùng địa chi (${a.chi})`, tone: "good" });
      score = 75;
    }
  } else {
    let delta = 0;
    if (TAM_HOP_SET.has(pairKey)) {
      tags.push({ label: "Tam hợp", tone: "good" });
      delta += 35;
    }
    if (LUC_HOP_SET.has(pairKey)) {
      tags.push({ label: "Lục hợp (Nhị hợp)", tone: "good" });
      delta += 30;
    }
    if (CHINH_XUNG_SET.has(pairKey)) {
      tags.push({ label: "Chính xung (Lục xung)", tone: "bad" });
      delta -= 40;
    }
    if (TU_TUYET_SET.has(pairKey)) {
      tags.push({ label: "Tứ tuyệt", tone: "bad" });
      delta -= 35;
    }
    if (LUC_HAI_SET.has(pairKey)) {
      tags.push({ label: "Lục hại", tone: "bad" });
      delta -= 25;
    }
    if (LUC_PHA_SET.has(pairKey)) {
      tags.push({ label: "Lục phá", tone: "bad" });
      delta -= 20;
    }
    score = Math.max(10, Math.min(100, 60 + delta));
  }

  if (tags.length === 0) {
    tags.push({ label: "Bình thường (không hợp, không xung)", tone: "neutral" });
  }

  const summary = tags.map((t) => t.label).join(" · ");
  return { score, tags, summary };
}

export function evaluatePair(params: {
  id: string;
  label: string;
  role: PairRole;
  personA: PersonProfile;
  personB: PersonProfile;
  genderFactor?: number;
  genderWeightNote?: string;
}): PairEvaluation {
  const { id, label, role, personA, personB } = params;
  const genderFactor = params.genderFactor ?? 1.0;

  const stem = evaluateStem(personA, personB, role);
  const destiny = evaluateDestiny(personA, personB, role);
  const branch = evaluateBranch(personA, personB);

  // Trọng số chuẩn Lạc Việt: Thiên Can 40%, Thân Mệnh 35%, Địa Chi 25%
  const rawTotal = stem.score * 0.4 + destiny.score * 0.35 + branch.score * 0.25;
  const totalScore = Math.max(0, Math.min(100, Math.round(rawTotal)));
  const rating = scoreToRating(totalScore);

  const highlights: string[] = [];
  highlights.push(
    `Thiên Can: ${personA.can} (${personA.canElement}) → ${personB.can} (${personB.canElement}) là ${stem.canRelation}${stem.isCanHop ? ", Hợp Can" : stem.isCanXung ? ", Xung Can" : ""}.`
  );
  highlights.push(
    `Thân Mệnh: ${personA.napAmName} → ${personB.napAmName} (${destiny.napAmRelation}); Cung Phi ${personA.menhQuai} – ${personB.menhQuai} gặp ${destiny.batTrachRelation}.`
  );
  highlights.push(
    `Địa Chi: ${personA.chi} – ${personB.chi} (${branch.summary}).`
  );

  return {
    id,
    label,
    role,
    personA,
    personB,
    genderFactor,
    genderWeightNote: params.genderWeightNote,
    totalScore,
    rating,
    stem,
    destiny,
    branch,
    highlights,
  };
}
