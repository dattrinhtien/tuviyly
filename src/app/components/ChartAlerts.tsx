'use client';

import type { ChartVariant, TuViChartData } from '../../types/tuvi';

interface ChartAlertsProps {
  result: TuViChartData;
  activeChart: TuViChartData;
  activeChartVariant: ChartVariant;
  onVariantSwitch: (variant: ChartVariant) => void;
}

export default function ChartAlerts({
  result,
  activeChart,
  activeChartVariant,
  onVariantSwitch,
}: ChartAlertsProps) {
  const solarInfo = result.thien_ban.solar_time_info;
  const showDualAlert = Boolean(solarInfo?.is_gio_khe || solarInfo?.is_unknown_location);

  return (
    <div className="mt-4 space-y-2">
      {solarInfo && (
        <div className="p-3 bg-sky-50/90 rounded border border-sky-200 text-xs text-sky-950 leading-relaxed">
          🕒 <strong>Tầng giờ sinh:</strong>{' '}
          <span className="font-bold text-sky-900">{solarInfo.solar_time}</span> (đồng hồ {solarInfo.clock_time}, tổng lệch{' '}
          <strong>
            {solarInfo.total_offset_minutes >= 0 ? '+' : ''}
            {solarInfo.total_offset_minutes}p
          </strong>
          ) → <strong>Giờ {solarInfo.chi_gio_ten}</strong>
          {solarInfo.is_da_ty && (
            <span className="ml-1 inline-block bg-indigo-100 text-indigo-900 text-[10px] font-bold px-1.5 py-0.5 rounded">
              Dạ Tý (+1 ngày)
            </span>
          )}
          <div className="text-[10px] text-sky-700 mt-1 space-y-0.5">
            <div>
              • Lớp 1 (Múi giờ pháp định): UTC+{solarInfo.legal_timezone}
              {solarInfo.hist_offset_minutes !== 0
                ? ` (quy về UTC+7: ${solarInfo.hist_offset_minutes}p)`
                : ' (chuẩn)'}
            </div>
            <div>
              • Lớp 2 (Giờ Mặt Trời Thực):{' '}
              {solarInfo.use_true_solar_time
                ? `BẬT (EoT ${solarInfo.eot_minutes >= 0 ? '+' : ''}${solarInfo.eot_minutes}p, Kinh độ ${solarInfo.lon_offset_minutes >= 0 ? '+' : ''}${solarInfo.lon_offset_minutes}p)`
                : 'TẮT (khớp bản Lạc Việt chính thức)'}
            </div>
          </div>
        </div>
      )}

      {showDualAlert && solarInfo && (
        <div
          className={`p-3 rounded border text-xs leading-relaxed space-y-2 ${
            solarInfo.is_unknown_location
              ? 'bg-red-50 border-red-300 text-red-950'
              : 'bg-orange-50 border-orange-300 text-orange-950'
          }`}
        >
          {solarInfo.is_unknown_location ? (
            <div>
              🚨 <strong>Cảnh báo Không rõ nơi sinh (Mục A4):</strong> Không xác định được nơi sinh có thể gây lệch múi giờ tới <strong>1 tiếng</strong> (đổi cung Mệnh). Hệ thống đã dựng song song cả 2 lá số để bạn đối chiếu:
            </div>
          ) : (
            <div>
              ⚠️ <strong>Luật Giờ Khe (Mục A4):</strong> Giờ hiệu chỉnh ({solarInfo.solar_time}) nằm sát ranh giới (±10 phút) giữa <strong>Giờ {solarInfo.chi_gio_ten}</strong> và <strong>Giờ {solarInfo.gio_khe_neighbor}</strong>. Hệ thống đã dựng sẵn cả 2 lá số để bạn đối chiếu:
            </div>
          )}
          {result.neighbor_chart && (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <button
                type="button"
                onClick={() => onVariantSwitch('primary')}
                className={`py-1.5 px-2 rounded text-[11px] font-bold transition-all border ${
                  activeChartVariant === 'primary'
                    ? 'bg-orange-700 text-white border-orange-800 shadow-sm'
                    : 'bg-white text-orange-900 border-orange-300 hover:bg-orange-100'
                }`}
              >
                Lá số 1: Giờ {solarInfo.chi_gio_ten}
              </button>
              <button
                type="button"
                onClick={() => onVariantSwitch('neighbor')}
                className={`py-1.5 px-2 rounded text-[11px] font-bold transition-all border ${
                  activeChartVariant === 'neighbor'
                    ? 'bg-orange-700 text-white border-orange-800 shadow-sm'
                    : 'bg-white text-orange-900 border-orange-300 hover:bg-orange-100'
                }`}
              >
                Lá số 2: Giờ {result.neighbor_chart.thien_ban.solar_time_info?.chi_gio_ten}
              </button>
            </div>
          )}
        </div>
      )}

      {activeChart.ung_ky && (
        <div className="p-3 bg-rose-50/90 rounded border border-rose-200 text-xs text-rose-950 leading-relaxed">
          🎯 <strong>Ứng kỳ (Hóa Kỵ tại {activeChart.ung_ky.hoa_ky_cung}):</strong>{' '}
          <span className="font-bold text-rose-900">Năm {activeChart.ung_ky.chi_list.join(' · ')}</span>
          <div className="text-[10px] text-rose-700 mt-1">{activeChart.ung_ky.note}</div>
        </div>
      )}

      <div className="p-3 bg-amber-50/80 rounded border border-amber-200/80 text-xs text-amber-900 leading-relaxed font-serif">
        💡 <strong>Mẹo xem chiếu:</strong> Nhấp vào bất kỳ cung nào trên bàn cờ để xem thế <strong>Tam Phương Tứ Chính</strong> (Cung chiếu, Tam hợp, Nhị hợp) được highlight màu sắc.
      </div>
    </div>
  );
}
