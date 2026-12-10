'use client';

import type { ChartVariant, TuViChartData } from '../../types/tuvi';
import PalaceCell from './PalaceCell';

const GRID_MAP: Array<number | 'center'> = [
  6, 7, 8, 9,
  5, 'center', 'center', 10,
  4, 'center', 'center', 11,
  3, 2, 1, 12,
];

const NHI_HOP_MAP: Record<number, number> = {
  1: 2, 2: 1,
  3: 12, 12: 3,
  4: 11, 11: 4,
  5: 10, 10: 5,
  6: 9, 9: 6,
  7: 8, 8: 7,
};

interface TuViBoardProps {
  result: TuViChartData;
  activeChart: TuViChartData;
  activeChartVariant: ChartVariant;
  selectedCung: number | null;
  showLuuNien: boolean;
  copiedLink: boolean;
  onSelectCung: (pos: number) => void;
  onVariantSwitch: (variant: ChartVariant) => void;
  onToggleLuuNien: (checked: boolean) => void;
  onCopyShareLink: () => void;
}

export default function TuViBoard({
  result,
  activeChart,
  activeChartVariant,
  selectedCung,
  showLuuNien,
  copiedLink,
  onSelectCung,
  onVariantSwitch,
  onToggleLuuNien,
  onCopyShareLink,
}: TuViBoardProps) {
  const getCungRelation = (pos: number): 'active' | 'chieu' | 'tamhop' | 'nhihop' | null => {
    if (!selectedCung) return null;
    if (selectedCung === pos) return 'active';
    const doiCung = ((selectedCung + 6 - 1) % 12) + 1;
    if (pos === doiCung) return 'chieu';
    const tamHop1 = ((selectedCung + 4 - 1) % 12) + 1;
    const tamHop2 = ((selectedCung + 8 - 1) % 12) + 1;
    if (pos === tamHop1 || pos === tamHop2) return 'tamhop';
    if (NHI_HOP_MAP[selectedCung] === pos) return 'nhihop';
    return null;
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-3 py-2 rounded-xl border border-[#c5a059]/30 shadow-sm text-xs print:hidden">
        <div className="flex items-center gap-2 flex-wrap">
          {result.neighbor_chart && (
            <div className="flex items-center gap-1 bg-orange-50 border border-orange-200 rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => onVariantSwitch('primary')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                  activeChartVariant === 'primary'
                    ? 'bg-orange-700 text-white shadow-sm'
                    : 'text-orange-900 hover:bg-orange-100'
                }`}
              >
                Lá số 1 · Giờ {result.thien_ban.solar_time_info?.chi_gio_ten} (chính)
              </button>
              <button
                type="button"
                onClick={() => onVariantSwitch('neighbor')}
                className={`px-2.5 py-1 rounded text-xs font-bold transition-all ${
                  activeChartVariant === 'neighbor'
                    ? 'bg-orange-700 text-white shadow-sm'
                    : 'text-orange-900 hover:bg-orange-100'
                }`}
              >
                Lá số 2 · Giờ {result.neighbor_chart.thien_ban.solar_time_info?.chi_gio_ten} (kề)
              </button>
            </div>
          )}
          {activeChart.luu_nien && (
            <span className="text-violet-900 bg-violet-50 border border-violet-200 px-2.5 py-1 rounded-lg font-medium">
              Lưu niên {activeChart.luu_nien.viewing_year} ({activeChart.luu_nien.can_chi}) · Nguyệt hạn Thái Tuế
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <label className="flex items-center gap-1.5 cursor-pointer select-none text-gray-700 font-medium">
            <input
              type="checkbox"
              checked={showLuuNien}
              onChange={(e) => onToggleLuuNien(e.target.checked)}
              className="accent-violet-700"
            />
            <span>Lưu niên &amp; Nguyệt hạn</span>
          </label>
          <button
            type="button"
            onClick={onCopyShareLink}
            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-300 font-semibold hover:bg-slate-200 transition-colors text-xs"
          >
            {copiedLink ? '✓ Đã sao chép link' : '🔗 Chia sẻ link'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-2.5 py-1 rounded-lg bg-[#8b0000] text-white font-bold hover:bg-black transition-colors text-xs"
          >
            🖨️ In / Lưu PDF
          </button>
        </div>
      </div>

      <div className="chart-container bg-white shadow-2xl rounded-xl overflow-hidden border border-[#c5a059]/30">
        <div className="grid grid-cols-4 grid-rows-4 w-full aspect-square bg-gray-200 gap-[1px]">
          {GRID_MAP.map((pos, index) => {
            if (pos === 'center') {
              if (index !== 5) return null;
              return (
                <div
                  key="center-tb"
                  className="col-span-2 row-span-2 bg-[#fdfaf3] flex flex-col p-2 sm:p-4 md:p-6 relative overflow-hidden border-2 border-double border-[#c5a059]/50"
                >
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                    <div className="w-32 h-32 md:w-60 md:h-60 border-4 md:border-8 border-[#8b0000] rounded-full flex items-center justify-center">
                      <span className="text-3xl md:text-7xl font-serif font-bold text-[#8b0000]">TỬ VI</span>
                    </div>
                  </div>
                  <div className="relative z-10 w-full text-center flex flex-col h-full justify-center">
                    <h2 className="text-sm sm:text-lg md:text-2xl font-serif font-extrabold text-[#8b0000] mb-0.5 sm:mb-1 uppercase tracking-wide">
                      {activeChart.thien_ban.school === 'lac_viet' ? 'Thiên Bàn Tử Vi Lạc Việt' : 'Thiên Bàn Tử Vi Đẩu Số'}
                    </h2>
                    <div className="mb-1 sm:mb-2 flex justify-center">
                      <span
                        className={`text-[6px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                          activeChart.thien_ban.school === 'lac_viet'
                            ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                            : 'bg-amber-100 text-amber-900 border border-amber-300'
                        }`}
                      >
                        {activeChart.thien_ban.school_label || 'Tử Vi Đẩu Số (Tân Biên)'}
                        {activeChart.thien_ban.solar_time_info ? ` · 🕒 ${activeChart.thien_ban.solar_time_info.solar_time}` : ''}
                        {activeChartVariant === 'neighbor' ? ' · GIỜ KỀ' : ''}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 sm:gap-y-1 text-left text-[7px] sm:text-[10px] md:text-[12px] border-y py-1 sm:py-3 border-[#c5a059]/30">
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Họ tên:</span> {activeChart.thien_ban.ten}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Giới tính:</span> {activeChart.thien_ban.gioi_tinh === 'nam' ? 'Nam' : 'Nữ'}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Năm:</span> {activeChart.thien_ban.nam_am} ({activeChart.thien_ban.nam_duong})</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Ngày:</span> {activeChart.thien_ban.ngay_sinh}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Tháng:</span> {activeChart.thien_ban.thang_am}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Giờ:</span> {activeChart.thien_ban.gio_am}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Âm Dương:</span> {activeChart.thien_ban.am_duong_nam_nu}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Bản Mệnh:</span> <span className="font-bold text-[#8b0000]">{activeChart.thien_ban.ban_menh}</span></p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Cục:</span> <span className="font-bold text-amber-800">{activeChart.thien_ban.cuc}</span></p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Thân cư:</span> <span className="font-bold text-indigo-800">{activeChart.thien_ban.cung_than}</span></p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Chủ Mệnh:</span> {activeChart.thien_ban.menh_chu}{activeChart.thien_ban.menh_chu_cung ? ` (${activeChart.thien_ban.menh_chu_cung})` : ''}</p>
                      <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Chủ Thân:</span> {activeChart.thien_ban.than_chu}{activeChart.thien_ban.than_chu_cung ? ` (${activeChart.thien_ban.than_chu_cung})` : ''}</p>
                    </div>
                    <div className="mt-1 sm:mt-3 font-bold text-[#8b0000] bg-red-50/80 p-1 border border-red-200 uppercase text-[6px] sm:text-[9px] md:text-[11px] rounded">
                      {activeChart.thien_ban.sinh_khac}
                    </div>
                  </div>
                </div>
              );
            }

            const cungData = activeChart.cung[pos.toString()];
            return (
              <PalaceCell
                key={pos}
                posNum={pos}
                cungData={cungData}
                relation={getCungRelation(pos)}
                showLuuNien={showLuuNien}
                menhChuName={activeChart.thien_ban.menh_chu}
                thanChuName={activeChart.thien_ban.than_chu}
                onSelect={onSelectCung}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
