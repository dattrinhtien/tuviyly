import type { FiveElement } from "@/types/divination";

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

export function describeOuterInnerRelation(
  outerElement: FiveElement,
  innerElement: FiveElement
): string {
  if (outerElement === innerElement) {
    return `Tỷ hòa (${outerElement} – ${innerElement})`;
  }
  if (GENERATES[outerElement] === innerElement) {
    return `Ngoại sinh Nội (${outerElement} sinh ${innerElement})`;
  }
  if (GENERATES[innerElement] === outerElement) {
    return `Nội sinh Ngoại (${innerElement} sinh ${outerElement})`;
  }
  if (OVERCOMES[outerElement] === innerElement) {
    return `Ngoại khắc Nội (${outerElement} khắc ${innerElement})`;
  }
  if (OVERCOMES[innerElement] === outerElement) {
    return `Nội khắc Ngoại (${innerElement} khắc ${outerElement})`;
  }
  return `${outerElement} – ${innerElement}`;
}

export function describeTiYongRelation(
  tiElement: FiveElement,
  yongElement: FiveElement
): { relation: string; verdict: string } {
  if (tiElement === yongElement) {
    return {
      relation: `Tỷ hòa (${tiElement} – ${yongElement})`,
      verdict: "Cát – Đồng thanh tương ứng, mọi việc thuận lợi, dễ hợp tác.",
    };
  }
  if (GENERATES[yongElement] === tiElement) {
    return {
      relation: `Dụng sinh Thể (${yongElement} sinh ${tiElement})`,
      verdict: "Đại Cát – Được hoàn cảnh nâng đỡ, có quý nhân phù trợ, tiến tài tiến lợi.",
    };
  }
  if (OVERCOMES[tiElement] === yongElement) {
    return {
      relation: `Thể khắc Dụng (${tiElement} khắc ${yongElement})`,
      verdict: "Trung Cát – Bản thân làm chủ tình thế, nỗ lực sẽ thành công.",
    };
  }
  if (GENERATES[tiElement] === yongElement) {
    return {
      relation: `Thể sinh Dụng (${tiElement} sinh ${yongElement})`,
      verdict: "Tiểu Hung – Hao tổn sức lực hoặc tiền bạc cho hoàn cảnh bên ngoài.",
    };
  }
  return {
    relation: `Dụng khắc Thể (${yongElement} khắc ${tiElement})`,
    verdict: "Hung – Hoàn cảnh gây áp lực, trở ngại; cần thận trọng và tránh đối đầu.",
  };
}

export function getElementBadgeClass(element: FiveElement): string {
  switch (element) {
    case "Mộc":
      return "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800";
    case "Hỏa":
      return "bg-rose-50 text-rose-800 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800";
    case "Thổ":
      return "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800";
    case "Kim":
      return "bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700";
    case "Thủy":
      return "bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800";
  }
}
