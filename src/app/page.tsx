'use client';

import { useState } from 'react';
import MarkdownRenderer from './components/MarkdownRenderer';
import { VIETNAM_LOCATIONS } from '../lib/locations';

type TuViSchool = 'dau_so' | 'lac_viet';

const GRID_MAP = [
  6, 7, 8, 9,
  5, 'center', 'center', 10,
  4, 'center', 'center', 11,
  3, 2, 1, 12
];

const MAIN_STARS = [
  'tử vi', 'liêm trinh', 'thiên đồng', 'vũ khúc', 'thái dương', 'thiên cơ', 
  'thiên phủ', 'thái âm', 'tham lang', 'cự môn', 'thiên tướng', 'thiên lương', 
  'thất sát', 'phá quân'
];

const GOOD_STARS = [
  'hóa lộc', 'hóa quyền', 'hóa khoa', 'lộc tồn', 'thiên khôi', 'thiên việt', 
  'tả phụ', 'hữu bật', 'văn xương', 'văn khúc', 'đào hoa', 'hồng loan', 'hỷ thần', 
  'đường phù', 'giải thần', 'phượng các', 'long trì', 'thiên mã', 'thiên hỷ', 
  'thiên quý', 'ân quang', 'tam thai', 'bát tọa', 'phong cáo', 'thai phụ', 
  'quốc ấn', 'tấu thư', 'hoa cái', 'thiên phúc', 'thiên quan', 'nguyệt đức', 
  'phúc đức', 'thiên đức', 'thiên giải', 'địa giải', 'thiên y', 'thiên trù', 
  'thanh long', 'thiên tài', 'thiên thọ', 'bác sỹ', 'lực sĩ', 'tướng quân',
  'tướng tinh', 'phan án'
];

const BAD_STARS = [
  'địa không', 'địa kiếp', 'kình dương', 'đà la', 'hỏa tinh', 'linh tinh', 
  'hóa kỵ', 'thiên hình', 'thiên khốc', 'thiên hư', 'đại hao', 'tiểu hao', 
  'tang môn', 'bạch hổ', 'điếu khách', 'tuế phá', 'cô thần', 'quả tú', 
  'phục binh', 'kiếp sát', 'thiên sứ', 'thiên thương', 'lưu hà', 'phá toái', 
  'đẩu quân', 'bệnh phù', 'quan phù', 'tử phù',
  'tức thần', 'tai sát', 'thiên sát', 'chỉ bối', 'nguyệt sát', 'vong thần'
];

const TRANG_SINH_STARS = [
  'tràng sinh', 'mộc dục', 'quan đới', 'lâm quan', 'đế vượng', 
  'suy', 'bệnh', 'tử', 'mộ', 'tuyệt', 'thai', 'dưỡng'
];

const isTrangSinh = (star: string): boolean => {
  const clean = star.toLowerCase().replace(/\s*\(.*?\)/, '').trim();
  return TRANG_SINH_STARS.includes(clean);
};

const NHI_HOP_MAP: Record<number, number> = {
  1: 2, 2: 1,
  3: 12, 12: 3,
  4: 11, 11: 4,
  5: 10, 10: 5,
  6: 9, 9: 6,
  7: 8, 8: 7
};

export default function Home() {
  const [formData, setFormData] = useState({
    name: 'Nguyễn Văn A',
    birth_year: 1982,
    birth_month: 10,
    birth_day: 7,
    clock_hour: 9,
    clock_minute: 30,
    location_id: 'hanoi',
    location_name: 'Hà Nội',
    longitude: 105.85,
    timezone: 7,
    birth_region: 'bac' as '' | 'bac' | 'nam' | 'other',
    use_true_solar_time: false,
    use_historical_timezone: true,
    gender: 'nam',
    calendar_type: 'solar',
    school: 'dau_so' as TuViSchool,
  });

  const [result, setResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'general' | 'medical'>('general');
  const [interpretations, setInterpretations] = useState<{ general: string | null; medical: string | null }>({
    general: null,
    medical: null,
  });
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState<{ general: boolean; medical: boolean }>({
    general: false,
    medical: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [selectedCung, setSelectedCung] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'location_id') {
      const loc = VIETNAM_LOCATIONS.find(l => l.id === value);
      if (loc) {
        setFormData(prev => ({
          ...prev,
          location_id: loc.id,
          location_name: loc.id === 'custom' ? 'Tùy chỉnh' : loc.name,
          longitude: loc.id === 'custom' ? prev.longitude : loc.longitude,
          timezone: loc.id === 'custom' ? prev.timezone : loc.timezone,
          birth_region: loc.region,
        }));
      }
      return;
    }
    if (e.target instanceof HTMLInputElement && e.target.type === 'checkbox') {
      const checked = e.target.checked;
      setFormData(prev => ({
        ...prev,
        [name]: checked,
      }));
      return;
    }
    setFormData(prev => ({
      ...prev,
      [name]: ['birth_year', 'birth_month', 'birth_day', 'clock_hour', 'clock_minute'].includes(name)
        ? parseInt(value) || 0
        : ['longitude', 'timezone'].includes(name)
          ? parseFloat(value) || 0
          : value
    }));
  };

  const fetchChart = async (payload: typeof formData) => {
    setLoading(true);
    setError(null);
    setInterpretations({ general: null, medical: null });
    setSelectedCung(null);

    try {
      const response = await fetch('/api/tuvi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          birth_year: payload.birth_year,
          birth_month: payload.birth_month,
          birth_day: payload.birth_day,
          clock_hour: payload.clock_hour,
          clock_minute: payload.clock_minute,
          longitude: payload.longitude,
          timezone: payload.timezone,
          location_name: payload.location_name,
          birth_region: payload.birth_region || null,
          use_true_solar_time: payload.use_true_solar_time,
          use_historical_timezone: payload.use_historical_timezone,
          gender: payload.gender,
          calendar_type: payload.calendar_type,
          school: payload.school,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        throw new Error(data.error || 'Có lỗi xảy ra khi an sao lá số.');
      }
    } catch (err: any) {
      setError(err.message || 'Không thể kết nối đến máy chủ an sao.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    await fetchChart(formData);
  };

  const handleSchoolSwitch = async (nextSchool: TuViSchool) => {
    const updated = { ...formData, school: nextSchool };
    setFormData(updated);
    if (result) {
      await fetchChart(updated);
    }
  };

  const handleInterpret = async (mode: 'general' | 'medical') => {
    if (!result) return;
    setAiLoading(prev => ({ ...prev, [mode]: true }));
    setError(null);

    try {
      const response = await fetch('/api/interpret', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: result, mode }),
      });
      const data = await response.json();
      if (data.success) {
        setInterpretations(prev => ({ ...prev, [mode]: data.interpretation }));
      } else {
        throw new Error(data.error || 'Không thể lấy luận giải từ AI.');
      }
    } catch (err: any) {
      setError(`Lỗi luận giải (${mode}): ${err.message}`);
    } finally {
      setAiLoading(prev => ({ ...prev, [mode]: false }));
    }
  };

  // Tính quan hệ Tam Phương Tứ Chính và Nhị Hợp khi click vào cung
  const getCungRelation = (pos: number) => {
    if (!selectedCung) return null;
    if (selectedCung === pos) return 'active';
    const doiCung = (selectedCung + 6 - 1) % 12 + 1;
    if (pos === doiCung) return 'chieu';
    const tamHop1 = (selectedCung + 4 - 1) % 12 + 1;
    const tamHop2 = (selectedCung + 8 - 1) % 12 + 1;
    if (pos === tamHop1 || pos === tamHop2) return 'tamhop';
    if (NHI_HOP_MAP[selectedCung] === pos) return 'nhihop';
    return null;
  };

  const renderStars = (stars: string[]) => {
    const main: string[] = [];
    const good: string[] = [];
    const bad: string[] = [];

    stars.forEach(s => {
      const ls = s.toLowerCase().trim();
      // 1. Ưu tiên kiểm tra Chính tinh trước tiên (Tử Vi, Thiên Phủ, ...)
      if (MAIN_STARS.some(m => ls.includes(m))) {
        main.push(s);
      } else if (isTrangSinh(s)) {
        // 2. Bỏ qua sao tràng sinh vì đã hiển thị ở chân cung
        return;
      } else if (BAD_STARS.some(b => ls.includes(b))) {
        bad.push(s);
      } else if (GOOD_STARS.some(g => ls.includes(g))) {
        good.push(s);
      } else {
        good.push(s);
      }
    });

    return (
      <div className="flex w-full h-full text-[6px] sm:text-[8px] md:text-[10px] leading-tight mt-0.5 overflow-y-auto max-h-[140px] pr-0.5">
        <div className="w-[35%] flex flex-col items-start gap-0.5 text-star-good font-medium">
          {good.map((s, i) => <span key={i} className="whitespace-normal leading-3">{s}</span>)}
        </div>
        <div className="w-[30%] flex flex-col items-center gap-0.5 font-bold text-star-main px-0.5 text-center uppercase border-l border-r border-gray-100">
          {main.map((s, i) => <span key={i} className="text-[7px] sm:text-[9px] md:text-[11px] leading-3 mb-1 text-red-700">{s}</span>)}
        </div>
        <div className="w-[35%] flex flex-col items-end gap-0.5 text-star-bad text-right">
          {bad.map((s, i) => <span key={i} className="whitespace-normal leading-3">{s}</span>)}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#fcf9f2] text-[#2c2c2c] p-2 md:p-6 font-sans">
      <header className="max-w-7xl mx-auto mb-6 text-center border-b border-medical-secondary/30 pb-4">
        <h1 className="text-2xl md:text-4xl font-serif font-extrabold text-[#8b0000] tracking-wide uppercase">
          Tử Vi Lý Số & Y Lý Học Cổ Truyền
        </h1>
        <p className="text-xs md:text-sm text-gray-600 mt-1 italic font-serif">
          Hệ thống lập lá số kinh điển tích hợp AI: Luận giải toàn diện Vận Mệnh, Công Danh & Chẩn Đoán Thể Chất, Tạng Phủ Đông Y
        </p>
      </header>

      <main className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
        {/* Sidebar nhập thông tin */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="medical-card p-5 bg-white border border-[#c5a059]/30 shadow-md">
            <h2 className="text-lg font-serif font-bold text-[#8b0000] border-b-2 border-[#8b0000] mb-4 pb-1 uppercase tracking-tight flex items-center justify-between">
              <span>Thông Tin Đương Số</span>
              <span className="text-xs font-normal font-sans text-gray-500">
                {formData.school === 'lac_viet' ? 'Lạc Việt' : 'Tân Biên'}
              </span>
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Chọn Hệ Phái Lập Lá Số */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Phương pháp lập lá số</label>
                <div className="grid grid-cols-2 gap-1.5 bg-[#f7f2e6] p-1 rounded-lg border border-[#c5a059]/40">
                  <button
                    type="button"
                    onClick={() => handleSchoolSwitch('dau_so')}
                    className={`py-1.5 px-2 rounded text-xs font-bold transition-all ${
                      formData.school === 'dau_so'
                        ? 'bg-[#8b0000] text-white shadow-sm'
                        : 'text-gray-700 hover:bg-white/70'
                    }`}
                  >
                    Tử Vi Đẩu Số
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSchoolSwitch('lac_viet')}
                    className={`py-1.5 px-2 rounded text-xs font-bold transition-all ${
                      formData.school === 'lac_viet'
                        ? 'bg-emerald-800 text-white shadow-sm'
                        : 'text-gray-700 hover:bg-white/70'
                    }`}
                  >
                    Tử Vi Lạc Việt
                  </button>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Họ và tên</label>
                <input 
                  className="w-full border border-gray-300 p-2 text-sm rounded outline-none focus:border-[#8b0000]" 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  placeholder="Nhập họ tên" 
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Lịch sinh</label>
                  <select className="w-full border border-gray-300 p-2 text-sm rounded bg-white" name="calendar_type" value={formData.calendar_type} onChange={handleChange}>
                    <option value="solar">Dương Lịch</option>
                    <option value="lunar">Âm Lịch</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Giới tính</label>
                  <select className="w-full border border-gray-300 p-2 text-sm rounded bg-white" name="gender" value={formData.gender} onChange={handleChange}>
                    <option value="nam">Nam (Dương)</option>
                    <option value="nu">Nữ (Âm)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Ngày / Tháng / Năm</label>
                <div className="grid grid-cols-3 gap-2">
                  <input className="border border-gray-300 p-2 text-sm rounded text-center" type="number" name="birth_day" placeholder="Ngày" min={1} max={31} value={formData.birth_day} onChange={handleChange} required />
                  <input className="border border-gray-300 p-2 text-sm rounded text-center" type="number" name="birth_month" placeholder="Tháng" min={1} max={12} value={formData.birth_month} onChange={handleChange} required />
                  <input className="border border-gray-300 p-2 text-sm rounded text-center" type="number" name="birth_year" placeholder="Năm" min={1900} max={2050} value={formData.birth_year} onChange={handleChange} required />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">
                  Giờ : Phút sinh (Đồng hồ nơi sinh)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="relative">
                    <input
                      className="w-full border border-gray-300 p-2 text-sm rounded text-center pr-8"
                      type="number"
                      name="clock_hour"
                      min={0}
                      max={23}
                      value={formData.clock_hour}
                      onChange={handleChange}
                      required
                    />
                    <span className="absolute right-2.5 top-2.5 text-xs text-gray-400">giờ</span>
                  </div>
                  <div className="relative">
                    <input
                      className="w-full border border-gray-300 p-2 text-sm rounded text-center pr-10"
                      type="number"
                      name="clock_minute"
                      min={0}
                      max={59}
                      value={formData.clock_minute}
                      onChange={handleChange}
                      required
                    />
                    <span className="absolute right-2.5 top-2.5 text-xs text-gray-400">phút</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Nơi sinh</label>
                <select
                  className="w-full border border-gray-300 p-2 text-sm rounded bg-white"
                  name="location_id"
                  value={formData.location_id}
                  onChange={handleChange}
                >
                  {VIETNAM_LOCATIONS.map(loc => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}{loc.id !== 'custom' ? ` (${loc.longitude}°E)` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {formData.location_id !== 'custom' && formData.birth_year >= 1947 && formData.birth_year <= 1975 && (
                <div className="p-2.5 bg-amber-50/90 border border-amber-300 rounded-lg">
                  <label className="text-[10px] font-bold uppercase text-amber-900 block mb-1">
                    Miền sinh giai đoạn 1947–1975 (Bắt buộc — Lớp 1)
                  </label>
                  <select
                    className="w-full border border-amber-300 p-1.5 text-xs rounded bg-white font-medium"
                    name="birth_region"
                    value={formData.birth_region}
                    onChange={handleChange}
                  >
                    <option value="bac">Miền Bắc (UTC+7)</option>
                    <option value="nam">Miền Nam (UTC+8 giai đoạn 1947–1955 & 1960–1975)</option>
                    <option value="">Chưa rõ miền sinh</option>
                  </select>
                </div>
              )}

              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="use_true_solar_time"
                    checked={formData.use_true_solar_time}
                    onChange={handleChange}
                    className="mt-0.5 accent-[#8b0000]"
                  />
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
                    <select
                      className="w-full border border-gray-300 p-2 text-xs rounded bg-white"
                      name="timezone"
                      value={formData.timezone}
                      onChange={handleChange}
                    >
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
                    <input
                      className="w-full border border-gray-300 p-2 text-xs rounded text-center bg-white"
                      type="number"
                      step="0.01"
                      min={-180}
                      max={180}
                      name="longitude"
                      value={formData.longitude}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              )}

              <button 
                type="submit" 
                disabled={loading} 
                className="w-full bg-[#8b0000] text-white py-2.5 rounded font-bold uppercase hover:bg-black transition-colors shadow-md disabled:bg-gray-400 mt-2 tracking-wider text-sm"
              >
                {loading ? 'Đang Khởi Bàn An Sao...' : 'Lập Lá Số Tử Vi'}
              </button>
            </form>
            {error && <div className="mt-3 p-2 bg-red-50 text-red-600 text-xs border border-red-200 rounded">{error}</div>}
          </div>

          {/* Ghi chú tương tác & Giờ Mặt Trời Thực */}
          {result && (
            <div className="mt-4 space-y-2">
              {result.thien_ban.solar_time_info && (
                <div className="p-3 bg-sky-50/90 rounded border border-sky-200 text-xs text-sky-950 leading-relaxed">
                  🕒 <strong>Tầng giờ sinh:</strong>{' '}
                  <span className="font-bold text-sky-900">{result.thien_ban.solar_time_info.solar_time}</span>{' '}
                  (đồng hồ {result.thien_ban.solar_time_info.clock_time}, tổng lệch{' '}
                  <strong>
                    {result.thien_ban.solar_time_info.total_offset_minutes >= 0 ? '+' : ''}
                    {result.thien_ban.solar_time_info.total_offset_minutes}p
                  </strong>
                  ) → <strong>Giờ {result.thien_ban.solar_time_info.chi_gio_ten}</strong>
                  {result.thien_ban.solar_time_info.is_da_ty && (
                    <span className="ml-1 inline-block bg-indigo-100 text-indigo-900 text-[10px] font-bold px-1.5 py-0.5 rounded">
                      Dạ Tý (+1 ngày)
                    </span>
                  )}
                  <div className="text-[10px] text-sky-700 mt-1 space-y-0.5">
                    <div>
                      • Lớp 1 (Múi giờ pháp định): UTC+{result.thien_ban.solar_time_info.legal_timezone}
                      {result.thien_ban.solar_time_info.hist_offset_minutes !== 0
                        ? ` (quy về UTC+7: ${result.thien_ban.solar_time_info.hist_offset_minutes}p)`
                        : ' (chuẩn)'}
                    </div>
                    <div>
                      • Lớp 2 (Giờ Mặt Trời Thực):{' '}
                      {result.thien_ban.solar_time_info.use_true_solar_time
                        ? `BẬT (EoT ${result.thien_ban.solar_time_info.eot_minutes >= 0 ? '+' : ''}${result.thien_ban.solar_time_info.eot_minutes}p, Kinh độ ${result.thien_ban.solar_time_info.lon_offset_minutes >= 0 ? '+' : ''}${result.thien_ban.solar_time_info.lon_offset_minutes}p)`
                        : 'TẮT (khớp bản Lạc Việt chính thức)'}
                    </div>
                  </div>
                </div>
              )}
              {result.thien_ban.solar_time_info?.is_gio_khe && (
                <div className="p-3 bg-orange-50 rounded border border-orange-300 text-xs text-orange-950 leading-relaxed">
                  ⚠️ <strong>Cảnh báo Giờ Khe:</strong> Giờ hiệu chỉnh ({result.thien_ban.solar_time_info.solar_time}) nằm trong khoảng ±10 phút sát ranh giới giữa <strong>Giờ {result.thien_ban.solar_time_info.chi_gio_ten}</strong> và <strong>Giờ {result.thien_ban.solar_time_info.gio_khe_neighbor}</strong>. Bạn nên đối chiếu thêm cả 2 giờ để kiểm nghiệm.
                </div>
              )}
              <div className="p-3 bg-amber-50/80 rounded border border-amber-200/80 text-xs text-amber-900 leading-relaxed font-serif">
                💡 <strong>Mẹo xem chiếu:</strong> Nhấp vào bất kỳ cung nào trên bàn cờ để xem thế <strong>Tam Phương Tứ Chính</strong> (Cung chiếu, Tam hợp, Nhị hợp) được highlight màu sắc.
              </div>
            </div>
          )}
        </div>

        {/* Khu vực Lá số & Luận giải */}
        <div className="flex-1 overflow-auto space-y-6 pb-20">
          {!result ? (
            <div className="bg-white/70 h-96 rounded-xl border-2 border-dashed border-[#c5a059]/40 flex flex-col items-center justify-center text-gray-400 italic font-serif text-lg p-6 text-center">
              <span className="text-4xl mb-3">📜</span>
              Vui lòng nhập thông tin sinh và nhấn "Lập Lá Số Tử Vi" để quan sát Thiên Bàn & Địa Bàn.
            </div>
          ) : (
            <>
              {/* Bàn cờ Tử Vi 12 Cung */}
              <div className="chart-container bg-white shadow-2xl rounded-xl overflow-hidden border border-[#c5a059]/30">
                <div className="grid grid-cols-4 grid-rows-4 w-full aspect-square bg-gray-200 gap-[1px]">
                  {GRID_MAP.map((pos, index) => {
                    if (pos === 'center') {
                      if (index === 5) {
                        return (
                          <div key="center-tb" className="col-span-2 row-span-2 bg-[#fdfaf3] flex flex-col p-2 sm:p-4 md:p-6 relative overflow-hidden border-2 border-double border-[#c5a059]/50">
                            <div className="absolute inset-0 opacity-[0.03] pointer-events-none flex items-center justify-center">
                              <div className="w-32 h-32 md:w-60 md:h-60 border-4 md:border-8 border-[#8b0000] rounded-full flex items-center justify-center">
                                <span className="text-3xl md:text-7xl font-serif font-bold text-[#8b0000]">TỬ VI</span>
                              </div>
                            </div>
                            <div className="relative z-10 w-full text-center flex flex-col h-full justify-center">
                              <h2 className="text-sm sm:text-lg md:text-2xl font-serif font-extrabold text-[#8b0000] mb-0.5 sm:mb-1 uppercase tracking-wide">
                                {result.thien_ban.school === 'lac_viet' ? 'Thiên Bàn Tử Vi Lạc Việt' : 'Thiên Bàn Tử Vi Đẩu Số'}
                              </h2>
                              <div className="mb-1 sm:mb-2 flex justify-center">
                                <span className={`text-[6px] sm:text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                                  result.thien_ban.school === 'lac_viet'
                                    ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                                    : 'bg-amber-100 text-amber-900 border border-amber-300'
                                }`}>
                                  {result.thien_ban.school_label || 'Tử Vi Đẩu Số (Tân Biên)'}
                                  {result.thien_ban.solar_time_info ? ` · ☀️ ${result.thien_ban.solar_time_info.solar_time}` : ''}
                                </span>
                              </div>
                              <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 sm:gap-y-1 text-left text-[7px] sm:text-[10px] md:text-[12px] border-y py-1 sm:py-3 border-[#c5a059]/30">
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Họ tên:</span> {result.thien_ban.ten}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Giới tính:</span> {result.thien_ban.gioi_tinh === 'nam' ? 'Nam' : 'Nữ'}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Năm:</span> {result.thien_ban.nam_am} ({result.thien_ban.nam_duong})</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Ngày:</span> {result.thien_ban.ngay_sinh}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Tháng:</span> {result.thien_ban.thang_am}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Giờ:</span> {result.thien_ban.gio_am}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Âm Dương:</span> {result.thien_ban.am_duong_nam_nu}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Bản Mệnh:</span> <span className="font-bold text-[#8b0000]">{result.thien_ban.ban_menh}</span></p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Cục:</span> <span className="font-bold text-amber-800">{result.thien_ban.cuc}</span></p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Thân cư:</span> <span className="font-bold text-indigo-800">{result.thien_ban.cung_than}</span></p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Chủ Mệnh:</span> {result.thien_ban.menh_chu}</p>
                                <p className="truncate"><span className="font-bold opacity-75 inline-block w-16">Chủ Thân:</span> {result.thien_ban.than_chu}</p>
                              </div>
                              <div className="mt-1 sm:mt-3 font-bold text-[#8b0000] bg-red-50/80 p-1 border border-red-200 uppercase text-[6px] sm:text-[9px] md:text-[11px] rounded">
                                {result.thien_ban.sinh_khac}
                              </div>
                            </div>
                          </div>
                        );
                      }
                      return null;
                    }

                    const posNum = Number(pos);
                    const cungData = result.cung[pos.toString()];
                    const isMenh = cungData.chu_cung === 'Mệnh';
                    const relation = getCungRelation(posNum);

                    let relationBg = "bg-white";
                    let relationBorder = "border-gray-100";
                    if (relation === 'active') {
                      relationBg = "bg-amber-50 ring-2 ring-amber-500 z-10";
                      relationBorder = "border-amber-400";
                    } else if (relation === 'chieu') {
                      relationBg = "bg-rose-50/70 ring-1 ring-rose-400";
                      relationBorder = "border-rose-300";
                    } else if (relation === 'tamhop') {
                      relationBg = "bg-blue-50/70 ring-1 ring-blue-400";
                      relationBorder = "border-blue-300";
                    } else if (relation === 'nhihop') {
                      relationBg = "bg-emerald-50/70 ring-1 ring-emerald-400";
                      relationBorder = "border-emerald-300";
                    }

                    return (
                      <div 
                        key={pos} 
                        onClick={() => setSelectedCung(selectedCung === posNum ? null : posNum)}
                        className={`${relationBg} p-1 sm:p-1.5 flex flex-col relative border ${relationBorder} overflow-hidden cursor-pointer transition-all hover:shadow-md`}
                      >
                        {/* Header của Cung: Tên cung, Thân, Tuần/Triệt, Đại hạn */}
                        <div className="flex justify-between items-center border-b border-gray-200 pb-0.5 mb-0.5">
                          <div className="flex items-center gap-1">
                            <span className="text-[6px] sm:text-[8px] md:text-[10px] font-bold text-gray-500">{cungData.can_chi || cungData.name}</span>
                            {cungData.tuan && <span className="bg-amber-100 text-amber-900 font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded border border-amber-300">TUẦN</span>}
                            {cungData.triet && <span className="bg-red-100 text-red-900 font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded border border-red-300">TRIỆT</span>}
                          </div>
                          
                          <div className="flex items-center gap-0.5">
                            <span className={`text-[7px] sm:text-[10px] md:text-[12px] font-black uppercase tracking-tight ${isMenh ? 'text-white bg-[#8b0000] px-1 rounded' : 'text-[#8b0000]'}`}>
                              {cungData.chu_cung}
                            </span>
                            {cungData.is_than && (
                              <span className="bg-indigo-600 text-white font-extrabold text-[5px] sm:text-[7px] px-0.5 rounded">
                                THÂN
                              </span>
                            )}
                          </div>

                          <div className="text-[6px] sm:text-[8px] md:text-[9px] font-bold text-gray-400">
                            {cungData.dai_han}t
                          </div>
                        </div>

                        {/* Danh sách sao */}
                        <div className="flex-1 overflow-hidden">
                          {renderStars(cungData.stars)}
                        </div>

                        {/* Footer của Cung: Sao vòng Tràng sinh & Tiểu hạn */}
                        <div className="mt-auto pt-0.5 flex justify-between items-center text-[5px] sm:text-[7px] md:text-[9px] font-bold text-gray-400 border-t border-gray-100 uppercase">
                          <span className="text-gray-500">
                            {cungData.stars.find(isTrangSinh) || ''}
                          </span>
                          {cungData.tieu_han && (
                            <span className="text-amber-800 font-medium">Hạn: {cungData.tieu_han}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* KHU VỰC LUẬN GIẢI AI: HỆ THỐNG 2 TAB */}
              <div className="w-full bg-white rounded-xl shadow-lg border border-[#c5a059]/30 overflow-hidden">
                {/* Thanh chuyển đổi Tab */}
                <div className="flex border-b border-gray-200 bg-[#fdfaf3]">
                  <button
                    onClick={() => setActiveTab('general')}
                    className={`flex-1 py-3 px-4 text-center font-serif font-bold text-sm sm:text-base md:text-lg transition-all flex items-center justify-center gap-2 border-b-2 ${
                      activeTab === 'general'
                        ? 'border-[#8b0000] text-[#8b0000] bg-white shadow-sm'
                        : 'border-transparent text-gray-600 hover:text-[#8b0000] hover:bg-white/50'
                    }`}
                  >
                    <span>📜</span>
                    <span>Luận Giải Tổng Quan & Vận Mệnh</span>
                    {interpretations.general && <span className="w-2 h-2 rounded-full bg-emerald-500 ml-1"></span>}
                  </button>

                  <button
                    onClick={() => setActiveTab('medical')}
                    className={`flex-1 py-3 px-4 text-center font-serif font-bold text-sm sm:text-base md:text-lg transition-all flex items-center justify-center gap-2 border-b-2 ${
                      activeTab === 'medical'
                        ? 'border-[#8b0000] text-[#8b0000] bg-white shadow-sm'
                        : 'border-transparent text-gray-600 hover:text-[#8b0000] hover:bg-white/50'
                    }`}
                  >
                    <span>🌿</span>
                    <span>Luận Giải Y Lý & Sức Khỏe Đông Y</span>
                    {interpretations.medical && <span className="w-2 h-2 rounded-full bg-emerald-500 ml-1"></span>}
                  </button>
                </div>

                {/* Nội dung theo Tab đang chọn */}
                <div className="p-6 md:p-8 min-h-[300px]">
                  {/* TAB 1: TỔNG QUAN */}
                  {activeTab === 'general' && (
                    <div>
                      {!interpretations.general && !aiLoading.general ? (
                        <div className="flex flex-col items-center py-10 text-center space-y-4">
                          <p className="text-gray-600 max-w-xl font-serif text-base leading-relaxed">
                            Phân tích sâu sắc về Bản mệnh, Tính cách bẩm sinh, Công danh sự nghiệp, Tài chính, Hôn nhân gia đạo và Vận hạn 3 năm tới qua lăng kính Tử Vi kinh điển.
                          </p>
                          <button
                            onClick={() => handleInterpret('general')}
                            className="bg-[#8b0000] text-white px-8 py-3.5 rounded-full font-bold text-base shadow-md hover:bg-black transition-all transform hover:scale-105 uppercase tracking-wider flex items-center gap-2"
                          >
                            <span>✨</span>
                            <span>Bắt Đầu Luận Giải Tổng Quan</span>
                          </button>
                        </div>
                      ) : aiLoading.general ? (
                        <div className="flex flex-col items-center py-16 text-gray-500 italic">
                          <div className="w-12 h-12 border-4 border-[#8b0000] border-t-transparent rounded-full animate-spin mb-4"></div>
                          <p className="text-lg font-serif">Đại sư AI đang chiêm nghiệm tinh tú và vận khí...</p>
                          <p className="text-xs text-gray-400 mt-1">Quá trình phân tích chuyên sâu có thể mất từ 15-25 giây.</p>
                        </div>
                      ) : (
                        <div className="space-y-4 animate-in fade-in duration-500">
                          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                              ✓ Đã hoàn tất luận giải tổng quan
                            </span>
                            <button
                              onClick={() => handleInterpret('general')}
                              className="text-xs text-[#8b0000] hover:underline flex items-center gap-1"
                            >
                              🔄 Luận giải lại
                            </button>
                          </div>
                          <div className="mt-4">
                            <MarkdownRenderer content={interpretations.general} mode="general" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* TAB 2: Y LÝ & SỨC KHỎE */}
                  {activeTab === 'medical' && (
                    <div>
                      {!interpretations.medical && !aiLoading.medical ? (
                        <div className="flex flex-col items-center py-10 text-center space-y-4">
                          <p className="text-gray-600 max-w-xl font-serif text-base leading-relaxed">
                            Khảo cứu căn cơ thể chất, cân bằng ngũ hành lục phủ ngũ tạng (Can, Tâm, Tỳ, Phế, Thận), các bộ sát tinh gây bệnh tật, tai nạn tại cung Mệnh, Thân, Tật Ách và phương thức dưỡng sinh Đông Y.
                          </p>
                          <button
                            onClick={() => handleInterpret('medical')}
                            className="bg-emerald-800 text-white px-8 py-3.5 rounded-full font-bold text-base shadow-md hover:bg-emerald-950 transition-all transform hover:scale-105 uppercase tracking-wider flex items-center gap-2"
                          >
                            <span>🌿</span>
                            <span>Bắt Đầu Luận Giải Y Lý & Dưỡng Sinh</span>
                          </button>
                        </div>
                      ) : aiLoading.medical ? (
                        <div className="flex flex-col items-center py-16 text-gray-500 italic">
                          <div className="w-12 h-12 border-4 border-emerald-800 border-t-transparent rounded-full animate-spin mb-4"></div>
                          <p className="text-lg font-serif">Chuyên gia Y Lý AI đang chẩn đoán thể chất và tạng phủ...</p>
                          <p className="text-xs text-gray-400 mt-1">Đang đối chiếu ngũ hành sinh khắc và các bộ sao bệnh lý...</p>
                        </div>
                      ) : (
                        <div className="space-y-4 animate-in fade-in duration-500">
                          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
                              ✓ Đã hoàn tất luận giải y lý & sức khỏe
                            </span>
                            <button
                              onClick={() => handleInterpret('medical')}
                              className="text-xs text-emerald-800 hover:underline flex items-center gap-1"
                            >
                              🔄 Luận giải lại
                            </button>
                          </div>
                          <div className="mt-4">
                            <MarkdownRenderer content={interpretations.medical} mode="medical" />
                          </div>
                          <div className="mt-8 pt-4 border-t border-gray-100 text-[11px] text-gray-500 italic text-center">
                            ⚠️ Lưu ý: Kết quả phân tích mang tính chất tham khảo học thuật Đông y và dịch lý truyền thống, không thay thế chẩn đoán hoặc chỉ định điều trị y khoa chuyên nghiệp.
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
