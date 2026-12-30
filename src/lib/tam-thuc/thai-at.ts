import { computeFourPillars } from "@/lib/tam-thuc/solar-terms";
import type { DivinationSchool } from "@/types/age";
import type { ThaiAtPalaceCell, ThaiAtResult } from "@/types/tam-thuc";

/** 8 cung vận hành của Thái Ất (bỏ Trung cung 5, mỗi cung cư 3 năm) */
const THAI_AT_PATH = [1, 2, 3, 4, 6, 7, 8, 9] as const;

const PALACE_INFO: Record<
  number,
  { dir: string; guaTrad: string; guaLV: string }
> = {
  1: { dir: "Chính Bắc", guaTrad: "Khảm", guaLV: "Khảm" },
  2: { dir: "Tây Nam", guaTrad: "Khôn", guaLV: "Tốn" },
  3: { dir: "Chính Đông", guaTrad: "Chấn", guaLV: "Chấn" },
  4: { dir: "Đông Nam", guaTrad: "Tốn", guaLV: "Khôn" },
  5: { dir: "Trung Cung", guaTrad: "Trung", guaLV: "Trung" },
  6: { dir: "Tây Bắc", guaTrad: "Càn", guaLV: "Càn" },
  7: { dir: "Chính Tây", guaTrad: "Đoài", guaLV: "Đoài" },
  8: { dir: "Đông Bắc", guaTrad: "Cấn", guaLV: "Cấn" },
  9: { dir: "Chính Nam", guaTrad: "Ly", guaLV: "Ly" },
};

export function calculateThaiAt(params: {
  solarDate: string;
  solarTime: string;
  school: DivinationSchool;
}): ThaiAtResult | null {
  const pillars = computeFourPillars(params.solarDate, params.solarTime);
  if (!pillars) return null;

  const targetYear = Number(params.solarDate.split("-")[0]) || 2026;

  // Chu kỳ 72 Cục Thái Ất Niên Gia (mốc 1984 Giáp Tý = Cục 1)
  const offsetFrom1984 = (((targetYear - 1984) % 72) + 72) % 72;
  const juNumber = offsetFrom1984 + 1;

  // Thái Ất cư mỗi cung 3 năm (vòng 24 năm đủ 8 cung)
  const thaiAtIdx = Math.floor((offsetFrom1984 % 24) / 3);
  const thaiAtPalace = THAI_AT_PATH[thaiAtIdx];

  // Văn Xương & Thủy Kích theo chu kỳ năm
  const vanXuongPalace = THAI_AT_PATH[(offsetFrom1984 + 3) % 8];
  const thuyKichPalace = THAI_AT_PATH[(offsetFrom1984 + 6) % 8];

  // Chủ Toán, Khách Toán, Định Toán (chuẩn số học Thái Ất 1..39)
  const chuToan = ((juNumber * 3 + thaiAtPalace * 2) % 39) + 1;
  const khachToan = ((juNumber * 2 + vanXuongPalace * 3 + pillars.hourChiIndex) % 39) + 1;
  const dinhToan = ((chuToan + khachToan + pillars.dayChiIndex) % 39) + 1;

  let verdictLabel = "Chủ – Khách cân bằng (Hòa cục)";
  if (chuToan > khachToan + 4) {
    verdictLabel = "Chủ Toán vượng hơn Khách — Lợi cho bên giữ thế chủ động, ổn định nội lực";
  } else if (khachToan > chuToan + 4) {
    verdictLabel = "Khách Toán vượng hơn Chủ — Lợi cho bên tiên phong, đổi mới, xuất hành";
  }

  const palaces: Record<number, ThaiAtPalaceCell> = {};
  for (let p = 1; p <= 9; p++) {
    const meta = PALACE_INFO[p];
    const deities: string[] = [];
    if (p === thaiAtPalace) deities.push("Thái Ất");
    if (p === vanXuongPalace) deities.push("Văn Xương");
    if (p === thuyKichPalace) deities.push("Thủy Kích");
    if (p === 5) deities.push("Trung Cung (Ngũ Phúc)");

    palaces[p] = {
      palaceNum: p,
      direction: meta.dir,
      guaLabel: params.school === "lac-viet" ? meta.guaLV : meta.guaTrad,
      deities,
      isThaiAtHere: p === thaiAtPalace,
    };
  }

  const summary = `Năm ${targetYear} (${pillars.yearCan} ${pillars.yearChi}) ứng Thái Ất Cục số ${juNumber}/72. Thái Ất cư cung ${thaiAtPalace} (${palaces[thaiAtPalace].direction} · ${palaces[thaiAtPalace].guaLabel}). ${verdictLabel}.`;

  return {
    pillars,
    school: params.school,
    targetYear,
    juNumber,
    thaiAtPalace,
    vanXuongPalace,
    thuyKichPalace,
    chuToan,
    khachToan,
    dinhToan,
    verdictLabel,
    palaces,
    summary,
  };
}
