'use client';

import type { ChangeEvent, FormEvent } from 'react';
import { VIETNAM_LOCATIONS } from '../../lib/locations';
import type { RecentChartEntry, TuViFormData, TuViSchool } from '../../types/tuvi';

interface BirthFormProps {
  formData: TuViFormData;
  loading: boolean;
  error: string | null;
  recentCharts: RecentChartEntry[];
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  onSchoolSwitch: (school: TuViSchool) => void;
  onSubmit: (e: FormEvent) => void;
  onLoadRecent: (entry: RecentChartEntry) => void;
  onDeleteRecent: (id: string) => void;
}

export default function BirthForm({
  formData,
  loading,
  error,
  recentCharts,
  onChange,
  onSchoolSwitch,
  onSubmit,
  onLoadRecent,
  onDeleteRecent,
}: BirthFormProps) {
  const showHistoricalRegion =
    formData.location_id !== 'custom' &&
    formData.location_id !== 'unknown' &&
    formData.birth_year >= 1947 &&
    formData.birth_year <= 1975;

  return (
    <div className="medical-card p-5 bg-card border border-border shadow-md">
      <h2 className="text-base font-serif font-bold text-[#1b4328] border-b-2 border-primary mb-4 pb-1.5 uppercase tracking-tight flex items-center justify-between">
        <span>Thông Tin Đương Số</span>
        <span className="text-xs font-medium font-sans rounded-full bg-primary/10 px-2 py-0.5 text-primary">
          {formData.school === 'lac_viet' ? 'Lạc Việt' : 'Tân Biên'}
        </span>
      </h2>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">Phương pháp lập lá số</label>
          <div className="grid grid-cols-2 gap-1.5 bg-[#eaf2ea] p-1 rounded-lg border border-border">
            <button
              type="button"
              onClick={() => onSchoolSwitch('lac_viet')}
              className={`py-1.5 px-2 rounded-md text-xs font-bold transition-all ${
                formData.school === 'lac_viet'
                  ? 'bg-[#1f5c35] text-white shadow-sm'
                  : 'text-foreground/80 hover:bg-white/80'
              }`}
            >
              Hệ Lạc Việt
            </button>
            <button
              type="button"
              onClick={() => onSchoolSwitch('dau_so')}
              className={`py-1.5 px-2 rounded-md text-xs font-bold transition-all ${
                formData.school === 'dau_so'
                  ? 'bg-primary text-white shadow-sm'
                  : 'text-foreground/80 hover:bg-white/80'
              }`}
            >
              Hệ Truyền Thống
            </button>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase text-muted-foreground block mb-1">Họ và tên</label>
          <input
            className="w-full border border-border p-2 text-sm rounded-lg outline-none focus:border-primary"
            type="text"
            name="name"
            value={formData.name}
            onChange={onChange}
            placeholder="Nhập họ tên"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Lịch sinh</label>
            <select className="w-full border border-gray-300 p-2 text-sm rounded bg-white" name="calendar_type" value={formData.calendar_type} onChange={onChange}>
              <option value="solar">Dương Lịch</option>
              <option value="lunar">Âm Lịch</option>
            </select>
          </div>
          <div>
            <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Giới tính</label>
            <select className="w-full border border-gray-300 p-2 text-sm rounded bg-white" name="gender" value={formData.gender} onChange={onChange}>
              <option value="nam">Nam (Dương)</option>
              <option value="nu">Nữ (Âm)</option>
            </select>
          </div>
        </div>

        {formData.calendar_type === 'lunar' && (
          <label className="flex items-center gap-2 text-xs text-foreground bg-[#eaf2ea] border border-border rounded-lg px-2.5 py-1.5 cursor-pointer">
            <input
              type="checkbox"
              name="is_leap_month"
              checked={Boolean(formData.is_leap_month)}
              onChange={onChange}
              className="accent-primary"
            />
            <span>Sinh vào <strong>tháng nhuận</strong> (Âm lịch)</span>
          </label>
        )}

        <div>
          <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Ngày / Tháng / Năm</label>
          <div className="grid grid-cols-3 gap-2">
            <input className="border border-gray-300 p-2 text-sm rounded text-center" type="number" name="birth_day" placeholder="Ngày" min={1} max={31} value={formData.birth_day} onChange={onChange} required />
            <input className="border border-gray-300 p-2 text-sm rounded text-center" type="number" name="birth_month" placeholder="Tháng" min={1} max={12} value={formData.birth_month} onChange={onChange} required />
            <input className="border border-gray-300 p-2 text-sm rounded text-center" type="number" name="birth_year" placeholder="Năm" min={1900} max={2050} value={formData.birth_year} onChange={onChange} required />
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Giờ : Phút sinh (Đồng hồ nơi sinh)</label>
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <input className="w-full border border-gray-300 p-2 text-sm rounded text-center pr-8" type="number" name="clock_hour" min={0} max={23} value={formData.clock_hour} onChange={onChange} required />
              <span className="absolute right-2.5 top-2.5 text-xs text-gray-400">giờ</span>
            </div>
            <div className="relative">
              <input className="w-full border border-gray-300 p-2 text-sm rounded text-center pr-10" type="number" name="clock_minute" min={0} max={59} value={formData.clock_minute} onChange={onChange} required />
              <span className="absolute right-2.5 top-2.5 text-xs text-gray-400">phút</span>
            </div>
          </div>
        </div>

        <div>
          <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Nơi sinh</label>
          <select className="w-full border border-gray-300 p-2 text-sm rounded bg-white" name="location_id" value={formData.location_id} onChange={onChange}>
            {VIETNAM_LOCATIONS.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}{loc.id !== 'custom' && loc.id !== 'unknown' ? ` (${loc.longitude}°E)` : ''}
              </option>
            ))}
          </select>
        </div>

        {showHistoricalRegion && (
          <div className="p-2.5 bg-amber-50/90 border border-amber-300 rounded-lg">
            <label className="text-[10px] font-bold uppercase text-amber-900 block mb-1">
              Miền sinh giai đoạn 1947–1975 (Bắt buộc — Lớp 1)
            </label>
            <select className="w-full border border-amber-300 p-1.5 text-xs rounded bg-white font-medium" name="birth_region" value={formData.birth_region} onChange={onChange}>
              <option value="bac">Miền Bắc (UTC+7)</option>
              <option value="nam">Miền Nam (UTC+8 giai đoạn 1947–1955 &amp; 1960–1975)</option>
              <option value="">Chưa rõ miền sinh</option>
            </select>
          </div>
        )}

        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
          <label className="flex items-start gap-2 cursor-pointer">
            <input type="checkbox" name="use_true_solar_time" checked={formData.use_true_solar_time} onChange={onChange} className="mt-0.5 accent-primary" />
            <span className="text-xs leading-snug text-gray-700">
              <strong className="text-gray-900">Hiệu chỉnh Giờ Mặt Trời Thực (Lớp 2)</strong>
              <span className="block text-[10px] text-gray-500">
                Mặc định TẮT để khớp bản Lạc Việt chính thức. Bật để cộng lệch kinh độ &amp; phương trình thời gian.
              </span>
            </span>
          </label>
        </div>

        {formData.location_id === 'custom' && (
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Múi giờ (UTC)</label>
              <select className="w-full border border-gray-300 p-2 text-xs rounded bg-white" name="timezone" value={formData.timezone} onChange={onChange}>
                <option value={7}>UTC+7 (VN)</option>
                <option value={8}>UTC+8 (Hồng Kông/Đài Loan)</option>
                <option value={-8}>UTC-8 (Mỹ - PST)</option>
                <option value={-5}>UTC-5 (Mỹ - EST)</option>
                <option value={0}>UTC+0 (Anh)</option>
                <option value={1}>UTC+1 (Pháp/Đức)</option>
                <option value={9}>UTC+9 (Nhật/Hàn)</option>
                <option value={10}>UTC+10 (Úc - Sydney)</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Kinh độ (°E)</label>
              <input className="w-full border border-gray-300 p-2 text-xs rounded text-center bg-white" type="number" step="0.01" min={-180} max={180} name="longitude" value={formData.longitude} onChange={onChange} />
            </div>
          </div>
        )}

        <div>
          <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Năm xem hạn (9 sao Lưu niên)</label>
          <input className="w-full border border-gray-300 p-2 text-sm rounded text-center bg-white" type="number" name="viewing_year" min={1900} max={2100} value={formData.viewing_year} onChange={onChange} required />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#1b4328] via-[#2d6436] to-[#3f7a47] text-white py-2.5 rounded-lg font-bold uppercase hover:opacity-95 transition-opacity shadow-md disabled:opacity-50 mt-2 tracking-wider text-sm"
        >
          {loading ? 'Đang Khởi Bàn An Sao...' : 'Lập Lá Số Tử Vi'}
        </button>
      </form>

      {error && <div className="mt-3 p-2 bg-red-50 text-red-600 text-xs border border-red-200 rounded">{error}</div>}

      {recentCharts.length > 0 && (
        <div className="mt-4 pt-3 border-t border-border">
          <div className="text-[10px] font-bold uppercase text-muted-foreground mb-2">Lá số đã xem gần đây</div>
          <div className="space-y-1.5 max-h-40 overflow-y-auto">
            {recentCharts.map((entry) => (
              <div key={entry.id} className="flex items-center justify-between gap-1 bg-[#eaf2ea] hover:bg-emerald-50 border border-border rounded-lg px-2 py-1 text-xs">
                <button
                  type="button"
                  onClick={() => onLoadRecent(entry)}
                  className="text-left flex-1 truncate"
                >
                  <span className="font-bold text-gray-800">{entry.form.name}</span>
                  <span className="text-[10px] text-gray-500 ml-1">
                    {entry.form.birth_day}/{entry.form.birth_month}/{entry.form.birth_year} · {String(entry.form.clock_hour).padStart(2, '0')}:{String(entry.form.clock_minute).padStart(2, '0')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteRecent(entry.id)}
                  className="text-gray-400 hover:text-red-600 px-1 text-xs"
                  title="Xóa khỏi lịch sử"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
