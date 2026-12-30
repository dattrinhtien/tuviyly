import { evaluatePair, scoreToRating } from "@/lib/age/pair-scoring";
import { buildPersonProfile } from "@/lib/age/person-profile";
import type {
  BirthYearCandidate,
  DivinationSchool,
  FamilyAnalysisResult,
  FamilyProfileInput,
  FiveElement,
  Gender,
  MarriageCandidate,
  PairEvaluation,
} from "@/types/age";

const NOURISHED_BY: Record<FiveElement, FiveElement> = {
  Kim: "Thổ",
  Thủy: "Kim",
  Mộc: "Thủy",
  Hỏa: "Mộc",
  Thổ: "Hỏa",
};

function getParentChildGenderFactor(
  parentGender: Gender,
  childGender: Gender
): { factor: number; note: string } {
  // Theo 2.3Vidu: Mẹ–Con trai > Mẹ–Con gái > Cha–Con gái > Cha–Con trai
  if (parentGender === "Nữ" && childGender === "Nam") {
    return { factor: 1.25, note: "Mẹ – Con trai (tương tác trọng yếu nhất)" };
  }
  if (parentGender === "Nữ" && childGender === "Nữ") {
    return { factor: 1.15, note: "Mẹ – Con gái (mẹ dưỡng ưu tiên)" };
  }
  if (parentGender === "Nam" && childGender === "Nữ") {
    return { factor: 1.05, note: "Cha – Con gái (Âm Dương tương ứng)" };
  }
  return { factor: 0.95, note: "Cha – Con trai (đồng Dương)" };
}

export function analyzeFamily(
  input: FamilyProfileInput,
  school: DivinationSchool = "lac-viet"
): FamilyAnalysisResult {
  const husband = buildPersonProfile(input.husbandYear, "Nam", school);
  const wife = buildPersonProfile(input.wifeYear, "Nữ", school);

  const sortedChildren = [...input.children]
    .sort((a, b) => a.year - b.year)
    .map((c, idx, arr) => ({
      id: c.id,
      label: idx === 0 ? "Con cả" : `Con thứ ${idx + 1}`,
      isYoungest: idx === arr.length - 1,
      profile: buildPersonProfile(c.year, c.gender, school),
    }));

  const pairs: PairEvaluation[] = [];

  // 1. Chồng – Vợ
  const spousePair = evaluatePair({
    id: "husband-wife",
    label: "Chồng – Vợ",
    role: "spouse",
    personA: husband,
    personB: wife,
  });
  pairs.push(spousePair);

  // 2. Cha – Con & Mẹ – Con
  const parentChildPairsByChild: Array<{
    childIdx: number;
    isYoungest: boolean;
    fatherPair: PairEvaluation;
    motherPair: PairEvaluation;
  }> = [];

  sortedChildren.forEach((child, idx) => {
    const fMeta = getParentChildGenderFactor("Nam", child.profile.gender);
    const mMeta = getParentChildGenderFactor("Nữ", child.profile.gender);

    const fatherPair = evaluatePair({
      id: `father-${child.id}`,
      label: `Cha – ${child.label}${child.isYoungest ? " (Út)" : ""}`,
      role: "parent-child",
      personA: husband,
      personB: child.profile,
      genderFactor: fMeta.factor,
      genderWeightNote: fMeta.note,
    });
    const motherPair = evaluatePair({
      id: `mother-${child.id}`,
      label: `Mẹ – ${child.label}${child.isYoungest ? " (Út)" : ""}`,
      role: "parent-child",
      personA: wife,
      personB: child.profile,
      genderFactor: mMeta.factor,
      genderWeightNote: mMeta.note,
    });

    pairs.push(motherPair, fatherPair);
    parentChildPairsByChild.push({
      childIdx: idx,
      isYoungest: child.isYoungest,
      fatherPair,
      motherPair,
    });
  });

  // 3. Anh/Chị – Em
  const siblingPairs: PairEvaluation[] = [];
  for (let i = 0; i < sortedChildren.length; i++) {
    for (let j = i + 1; j < sortedChildren.length; j++) {
      const older = sortedChildren[i];
      const younger = sortedChildren[j];
      const sibPair = evaluatePair({
        id: `sib-${older.id}-${younger.id}`,
        label: `${older.label} – ${younger.label}`,
        role: "sibling",
        personA: older.profile,
        personB: younger.profile,
      });
      siblingPairs.push(sibPair);
      pairs.push(sibPair);
    }
  }

  // Tính Điểm Tổng Quan Gia Đình theo nguyên tắc Lạc Việt
  let familyScore = spousePair.totalScore;
  let focusSummary =
    "Gia đình chưa có con: lấy tương quan Chồng – Vợ làm trọng tâm (100%).";

  if (sortedChildren.length === 1) {
    const onlyChild = parentChildPairsByChild[0];
    const childWeighted =
      (onlyChild.motherPair.totalScore * onlyChild.motherPair.genderFactor +
        onlyChild.fatherPair.totalScore * onlyChild.fatherPair.genderFactor) /
      (onlyChild.motherPair.genderFactor + onlyChild.fatherPair.genderFactor);

    familyScore = Math.round(childWeighted * 0.55 + spousePair.totalScore * 0.45);
    focusSummary =
      "Gia đình có 1 con: lấy tương quan Mẹ/Cha – Con làm trục chính (55%, ưu tiên Mẹ–Con) kết hợp Chồng–Vợ (45%).";
  } else if (sortedChildren.length >= 2) {
    const youngest = parentChildPairsByChild[parentChildPairsByChild.length - 1];
    const youngestScore =
      (youngest.motherPair.totalScore * youngest.motherPair.genderFactor +
        youngest.fatherPair.totalScore * youngest.fatherPair.genderFactor) /
      (youngest.motherPair.genderFactor + youngest.fatherPair.genderFactor);

    const otherChildren = parentChildPairsByChild.slice(0, -1);
    const otherChildrenAvg =
      otherChildren.reduce(
        (acc, item) => acc + (item.motherPair.totalScore + item.fatherPair.totalScore) / 2,
        0
      ) / otherChildren.length;

    const siblingAvg =
      siblingPairs.reduce((acc, p) => acc + p.totalScore, 0) /
      Math.max(1, siblingPairs.length);

    familyScore = Math.round(
      youngestScore * 0.5 +
        spousePair.totalScore * 0.25 +
        otherChildrenAvg * 0.15 +
        siblingAvg * 0.1
    );
    focusSummary =
      "Gia đình có từ 2 con trở lên: lấy tương quan Mẹ/Cha – Con út làm mắt xích quyết định (50%), Chồng–Vợ (25%), Các con lớn (15%), Anh chị em (10%).";
  }

  const familyRating = scoreToRating(familyScore);

  // Sinh bài luận tự nhiên theo phong cách 2.3Vidu
  const narrativeParagraphs: string[] = [];
  const remedySuggestions: string[] = [];

  const spouseStemNote =
    spousePair.stem.canRelation === "Sinh thuận"
      ? `Thiên Can Chồng (${husband.can} ${husband.canElement}) sinh cho Vợ (${wife.can} ${wife.canElement}) là cách cục rất thuận về khí.`
      : spousePair.stem.canRelation === "Khắc thuận"
        ? `Thiên Can Chồng (${husband.can}) khắc Vợ (${wife.can}) là điểm cần lưu ý, dễ sinh áp lực trong giao tiếp.`
        : `Thiên Can Chồng (${husband.can}) – Vợ (${wife.can}) ở thế ${spousePair.stem.canRelation.toLowerCase()}.`;

  const spouseDestinyNote =
    spousePair.destiny.napAmRelation === "Sinh ngược"
      ? `Thân Mệnh Vợ (${wife.napAmName}) dưỡng Chồng (${husband.napAmName}) — vợ hỗ trợ rất tốt cho sự nghiệp và nội lực của chồng.`
      : spousePair.destiny.napAmRelation === "Sinh thuận"
        ? `Thân Mệnh Chồng (${husband.napAmName}) sinh xuất cho Vợ (${wife.napAmName}) — chồng thường nhường nhịn, gánh vác nhiều và dễ hao tổn nếu không có người dưỡng lại.`
        : `Thân Mệnh hai vợ chồng ở thế ${spousePair.destiny.napAmRelation.toLowerCase()}, cung Phi gặp ${spousePair.destiny.batTrachRelation}.`;

  narrativeParagraphs.push(
    `Quan hệ Chồng (${husband.canChi}) – Vợ (${wife.canChi}) đạt ${spousePair.totalScore}/100 (${spousePair.rating}). ${spouseStemNote} ${spouseDestinyNote}`
  );

  if (sortedChildren.length > 0) {
    const youngestMeta = parentChildPairsByChild[parentChildPairsByChild.length - 1];
    const youngestChild = sortedChildren[sortedChildren.length - 1];
    narrativeParagraphs.push(
      `Mắt xích quyết định toàn gia là ${youngestChild.label} (${youngestChild.profile.canChi} – ${youngestChild.profile.gender}): quan hệ với Mẹ đạt ${youngestMeta.motherPair.totalScore}/100 (${youngestMeta.motherPair.rating}), với Cha đạt ${youngestMeta.fatherPair.totalScore}/100 (${youngestMeta.fatherPair.rating}). ${
        youngestMeta.motherPair.totalScore >= 65
          ? "Con hợp Mẹ tốt, tạo nền tảng nuôi dưỡng vững vàng cho gia đạo."
          : "Quan hệ Mẹ – Con út còn nhiều điểm nghịch khí, cần chú ý sức khỏe, sự kiên nhẫn trong dạy dỗ và cân bằng không gian sống."
      }`
    );
  }

  // Gợi ý hóa giải thực tế
  if (spousePair.destiny.napAmRelation === "Sinh thuận") {
    const needed = NOURISHED_BY[husband.napAmElement];
    remedySuggestions.push(
      `Chồng mệnh ${husband.napAmElement} đang sinh xuất cho Vợ: nên bổ trợ hành ${needed} trong phong thủy nhà ở / hướng làm việc để dưỡng lại bản mệnh cho chồng.`
    );
  }
  if (!spousePair.destiny.sameTrachGroup) {
    remedySuggestions.push(
      `Vợ chồng khác Đông – Tây Tứ Trạch (${husband.menhQuai} vs ${wife.menhQuai}): nên bố trí hướng cửa/bàn thờ theo tuổi chồng, hướng bếp hoặc phòng ngủ cân bằng cho vợ (hoặc dùng tuổi con út làm cầu nối).`
    );
  }
  if (familyScore < 65) {
    remedySuggestions.push(
      "Điểm tương tác hiện tại ở mức cần bồi đắp: nếu có kế hoạch sinh thêm con, hãy dùng Tab «Chọn Năm Sinh Con» để chọn tuổi con út hợp Mẹ – thuận Cha giúp hóa giải tổng thể gia đạo."
    );
  }
  if (remedySuggestions.length === 0) {
    remedySuggestions.push(
      "Cấu trúc ngũ hành gia đình đang khá hài hòa; chỉ cần duy trì nếp sống thuận hòa và lưu ý thêm các năm hạn Địa Chi xung nếu có."
    );
  }

  return {
    husband,
    wife,
    children: sortedChildren,
    pairs,
    familyScore,
    familyRating,
    focusSummary,
    narrativeParagraphs,
    remedySuggestions,
  };
}

/** Tab 2: Quét & xếp hạng Top năm sinh con (cả Bé Trai & Bé Gái) */
export function scanBestBirthYears(params: {
  husbandYear: number;
  wifeYear: number;
  existingChildren: Array<{ id: string; year: number; gender: Gender }>;
  startYear: number;
  endYear: number;
  school?: DivinationSchool;
}): BirthYearCandidate[] {
  const { husbandYear, wifeYear, existingChildren, startYear, endYear } = params;
  const school = params.school ?? "lac-viet";
  const from = Math.min(startYear, endYear);
  const to = Math.max(startYear, endYear);
  const results: BirthYearCandidate[] = [];

  for (let year = from; year <= to; year++) {
    const boyAnalysis = analyzeFamily(
      {
        husbandYear,
        wifeYear,
        children: [...existingChildren, { id: "cand-boy", year, gender: "Nam" }],
      },
      school
    );
    const girlAnalysis = analyzeFamily(
      {
        husbandYear,
        wifeYear,
        children: [...existingChildren, { id: "cand-girl", year, gender: "Nữ" }],
      },
      school
    );

    const boyMother = boyAnalysis.pairs.find((p) => p.id === "mother-cand-boy")?.totalScore ?? 0;
    const boyFather = boyAnalysis.pairs.find((p) => p.id === "father-cand-boy")?.totalScore ?? 0;
    const girlMother = girlAnalysis.pairs.find((p) => p.id === "mother-cand-girl")?.totalScore ?? 0;
    const girlFather = girlAnalysis.pairs.find((p) => p.id === "father-cand-girl")?.totalScore ?? 0;

    const sampleProfile = buildPersonProfile(year, "Nam", school);
    const bestGender: Gender = boyAnalysis.familyScore >= girlAnalysis.familyScore ? "Nam" : "Nữ";

    results.push({
      year,
      canChi: sampleProfile.canChi,
      napAmName: sampleProfile.napAmName,
      napAmElement: sampleProfile.napAmElement,
      boyScore: boyAnalysis.familyScore,
      boyRating: boyAnalysis.familyRating,
      boyMotherScore: boyMother,
      boyFatherScore: boyFather,
      girlScore: girlAnalysis.familyScore,
      girlRating: girlAnalysis.familyRating,
      girlMotherScore: girlMother,
      girlFatherScore: girlFather,
      bestGender,
      bestScore: Math.max(boyAnalysis.familyScore, girlAnalysis.familyScore),
    });
  }

  return results.sort((a, b) => b.bestScore - a.bestScore);
}

/** Tab 3: Quét & xếp hạng tuổi kết hôn hợp nhất trong dải ±range */
export function scanMarriageYears(params: {
  selfYear: number;
  selfGender: Gender;
  minPartnerYear: number;
  maxPartnerYear: number;
  school?: DivinationSchool;
}): MarriageCandidate[] {
  const { selfYear, selfGender, minPartnerYear, maxPartnerYear } = params;
  const school = params.school ?? "lac-viet";
  const selfProfile = buildPersonProfile(selfYear, selfGender, school);
  const partnerGender: Gender = selfGender === "Nam" ? "Nữ" : "Nam";
  const from = Math.min(minPartnerYear, maxPartnerYear);
  const to = Math.max(minPartnerYear, maxPartnerYear);

  const candidates: MarriageCandidate[] = [];
  for (let year = from; year <= to; year++) {
    const partnerProfile = buildPersonProfile(year, partnerGender, school);
    const husband = selfGender === "Nam" ? selfProfile : partnerProfile;
    const wife = selfGender === "Nữ" ? selfProfile : partnerProfile;

    const evaluation = evaluatePair({
      id: `marriage-${year}`,
      label: `Chồng (${husband.year}) – Vợ (${wife.year})`,
      role: "spouse",
      personA: husband,
      personB: wife,
    });

    candidates.push({
      year,
      profile: partnerProfile,
      evaluation,
    });
  }

  return candidates.sort((a, b) => b.evaluation.totalScore - a.evaluation.totalScore);
}
