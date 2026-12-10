'use client';

import type { CungData } from '../../types/tuvi';

const MAIN_STARS = [
  'tử vi', 'liêm trinh', 'thiên đồng', 'vũ khúc', 'thái dương', 'thiên cơ',
  'thiên phủ', 'thái âm', 'tham lang', 'cự môn', 'thiên tướng', 'thiên lương',
  'thất sát', 'phá quân',
];

const GOOD_STARS = [
  'hóa lộc', 'hóa quyền', 'hóa khoa', 'lộc tồn', 'thiên khôi', 'thiên việt',
  'tả phụ', 'hữu bật', 'văn xương', 'văn khúc', 'đào hoa', 'hồng loan', 'hỷ thần',
  'đường phù', 'giải thần', 'phượng các', 'long trì', 'thiên mã', 'thiên hỷ',
  'thiên quý', 'ân quang', 'tam thai', 'bát tọa', 'phong cáo', 'thai phụ',
  'quốc ấn', 'tấu thư', 'hoa cái', 'thiên phúc', 'thiên quan', 'nguyệt đức',
  'phúc đức', 'thiên đức', 'thiên giải', 'địa giải', 'thiên y', 'thiên trù',
  'thanh long', 'thiên tài', 'thiên thọ', 'bác sỹ', 'lực sĩ', 'tướng quân',
];

const BAD_STARS = [
  'địa không', 'địa kiếp', 'kình dương', 'đà la', 'hỏa tinh', 'linh tinh',
  'hóa kỵ', 'thiên hình', 'thiên khốc', 'thiên hư', 'đại hao', 'tiểu hao',
  'tang môn', 'bạch hổ', 'điếu khách', 'tuế phá', 'cô thần', 'quả tú',
  'phục binh', 'kiếp sát', 'thiên sứ', 'thiên thương', 'lưu hà', 'phá toái',
  'đẩu quân', 'bệnh phù', 'quan phù', 'tử phù', 'thiên sát', 'nguyệt sát',
];

const TRANG_SINH_STARS = [
  'tràng sinh', 'mộc dục', 'quan đới', 'lâm quan', 'đế vượng',
  'suy', 'bệnh', 'tử', 'mộ', 'tuyệt', 'thai', 'dưỡng',
];

const isTrangSinh = (star: string): boolean => {
  const clean = star.toLowerCase().replace(/\s*\(.*?\)/, '').trim();
  return TRANG_SINH_STARS.includes(clean);
};

interface PalaceCellProps {
  posNum: number;
  cungData: CungData;
  relation: 'active' | 'chieu' | 'tamhop' | 'nhihop' | null;
  showLuuNien: boolean;
  menhChuName: string;
  thanChuName: string;
  onSelect: (pos: number) => void;
}

export default function PalaceCell({
  posNum,
  cungData,
  relation,
  showLuuNien,
  menhChuName,
  thanChuName,
  onSelect,
}: PalaceCellProps) {
  const isMenh = cungData.chu_cung === 'Mệnh';

  let relationBg = 'bg-white';
  let relationBorder = 'border-gray-100';
  if (relation === 'active') {
    relationBg = 'bg-amber-50 ring-2 ring-amber-500 z-10';
    relationBorder = 'border-amber-400';
  } else if (relation === 'chieu') {
    relationBg = 'bg-rose-50/70 ring-1 ring-rose-400';
    relationBorder = 'border-rose-300';
  } else if (relation === 'tamhop') {
    relationBg = 'bg-blue-50/70 ring-1 ring-blue-400';
    relationBorder = 'border-blue-300';
  } else if (relation === 'nhihop') {
    relationBg = 'bg-emerald-50/70 ring-1 ring-emerald-400';
    relationBorder = 'border-emerald-300';
  }

  const main: string[] = [];
  const good: string[] = [];
  const bad: string[] = [];
  cungData.stars.forEach((s) => {
    const ls = s.toLowerCase().trim();
    if (MAIN_STARS.some((m) => ls.includes(m))) {
      main.push(s);
    } else if (isTrangSinh(s)) {
      return;
    } else if (BAD_STARS.some((b) => ls.includes(b))) {
      bad.push(s);
    } else if (GOOD_STARS.some((g) => ls.includes(g))) {
      good.push(s);
    } else {
      good.push(s);
    }
  });

  return (
    <div
      onClick={() => onSelect(posNum)}
      className={`${relationBg} p-1 sm:p-1.5 flex flex-col relative border ${relationBorder} overflow-hidden cursor-pointer transition-all hover:shadow-md`}
    >
      <div className="flex justify-between items-center border-b border-gray-200 pb-0.5 mb-0.5">
        <div className="flex items-center gap-1">
          <span className="text-[6px] sm:text-[8px] md:text-[10px] font-bold text-gray-500">
            {cungData.can_chi || cungData.name}
          </span>
          {cungData.tuan && (
            <span className="bg-amber-100 text-amber-900 font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded border border-amber-300">
              TUẦN
            </span>
          )}
          {cungData.triet && (
            <span className="bg-red-100 text-red-900 font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded border border-red-300">
              TRIỆT
            </span>
          )}
        </div>

        <div className="flex items-center gap-0.5">
          <span
            className={`text-[7px] sm:text-[10px] md:text-[12px] font-black uppercase tracking-tight ${
              isMenh ? 'text-white bg-[#8b0000] px-1 rounded' : 'text-[#8b0000]'
            }`}
          >
            {cungData.chu_cung}
          </span>
          {cungData.is_than && (
            <span className="bg-indigo-600 text-white font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded">
              THÂN
            </span>
          )}
          {cungData.is_menh_chu && (
            <span
              title={`Cung chứa sao Chủ Mệnh (${menhChuName})`}
              className="bg-teal-600 text-white font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded"
            >
              CM
            </span>
          )}
          {cungData.is_than_chu && (
            <span
              title={`Cung chứa sao Chủ Thân (${thanChuName})`}
              className="bg-sky-600 text-white font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded"
            >
              CT
            </span>
          )}
        </div>

        <div className="text-[6px] sm:text-[8px] md:text-[9px] font-bold text-gray-400">
          {cungData.dai_han}t
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="flex w-full h-full text-[6px] sm:text-[8px] md:text-[10px] leading-tight mt-0.5 overflow-y-auto max-h-[140px] pr-0.5">
          <div className="w-[35%] flex flex-col items-start gap-0.5 text-star-good font-medium">
            {good.map((s, i) => (
              <span key={i} className="whitespace-normal leading-3">
                {s}
              </span>
            ))}
          </div>
          <div className="w-[30%] flex flex-col items-center gap-0.5 font-bold text-star-main px-0.5 text-center uppercase border-l border-r border-gray-100">
            {main.map((s, i) => (
              <span key={i} className="text-[7px] sm:text-[9px] md:text-[11px] leading-3 mb-1 text-red-700">
                {s}
              </span>
            ))}
          </div>
          <div className="w-[35%] flex flex-col items-end gap-0.5 text-star-bad text-right">
            {bad.map((s, i) => (
              <span key={i} className="whitespace-normal leading-3">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {showLuuNien && cungData.luu_nien_stars && cungData.luu_nien_stars.length > 0 && (
        <div className="flex flex-wrap gap-0.5 pt-0.5 border-t border-violet-100">
          {cungData.luu_nien_stars.map((lnStar, idx) => (
            <span
              key={idx}
              className="text-[5px] sm:text-[7px] md:text-[8px] font-semibold bg-violet-50 text-violet-800 border border-violet-200 px-1 rounded leading-tight"
            >
              {lnStar}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto pt-0.5 flex justify-between items-center text-[5px] sm:text-[7px] md:text-[9px] font-bold text-gray-400 border-t border-gray-100 uppercase gap-1">
        <span className="text-gray-500 truncate">{cungData.stars.find(isTrangSinh) || ''}</span>
        <div className="flex items-center gap-1 shrink-0">
          {showLuuNien && cungData.nguyet_han && (
            <span
              className="text-violet-700 font-semibold"
              title="Nguyệt hạn (Thái Tuế Lưu Nguyệt: Tháng Giêng cố định ở Dần)"
            >
              {cungData.nguyet_han}
            </span>
          )}
          {cungData.tieu_han && <span className="text-amber-800 font-medium">Hạn: {cungData.tieu_han}</span>}
        </div>
      </div>
    </div>
  );
}
