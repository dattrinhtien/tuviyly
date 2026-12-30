'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { EasternSubnav } from '@/components/layout/eastern-subnav';
import { TabGuideBox } from '@/components/age/tab-guide-box';
import { SaveJournalButton } from '@/components/shared/save-journal-button';
import { VIETNAM_LOCATIONS } from '../lib/locations';
import type {
  ChartVariant,
  ChatMessage,
  InterpretMode,
  PanelTab,
  RecentChartEntry,
  TuViChartData,
  TuViFormData,
  TuViSchool,
} from '../types/tuvi';
import BirthForm from './components/BirthForm';
import ChartAlerts from './components/ChartAlerts';
import TuViBoard from './components/TuViBoard';
import InterpretationTabs from './components/InterpretationTabs';

const STORAGE_KEY = 'tuvi_recent_charts_v1';
const MAX_RECENT = 10;

const DEFAULT_FORM: TuViFormData = {
  name: 'Nguyễn Văn A',
  birth_year: 1982,
  birth_month: 10,
  birth_day: 7,
  clock_hour: 10,
  clock_minute: 30,
  location_id: 'hanoi',
  location_name: 'Hà Nội',
  longitude: 105.85,
  timezone: 7,
  birth_region: 'bac',
  use_true_solar_time: false,
  use_historical_timezone: true,
  gender: 'nam',
  calendar_type: 'solar',
  is_leap_month: false,
  school: 'dau_so',
  viewing_year: new Date().getFullYear(),
};

export default function Home() {
  const [formData, setFormData] = useState<TuViFormData>(DEFAULT_FORM);
  const [result, setResult] = useState<TuViChartData | null>(null);
  const [activeChartVariant, setActiveChartVariant] = useState<ChartVariant>('primary');
  const [showLuuNien, setShowLuuNien] = useState(true);
  const [activeTab, setActiveTab] = useState<PanelTab>('general');
  const [interpretations, setInterpretations] = useState<{ general: string | null; medical: string | null }>({
    general: null,
    medical: null,
  });
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState<{ general: boolean; medical: boolean }>({
    general: false,
    medical: false,
  });
  const [error, setError] = useState<string | null>(null);
  const [selectedCung, setSelectedCung] = useState<number | null>(null);
  const [recentCharts, setRecentCharts] = useState<RecentChartEntry[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  const saveRecent = useCallback((payload: TuViFormData) => {
    try {
      const id = `${payload.name}|${payload.birth_day}-${payload.birth_month}-${payload.birth_year}|${payload.clock_hour}:${payload.clock_minute}|${payload.school}`;
      setRecentCharts((prev) => {
        const filtered = prev.filter((item) => item.id !== id);
        const next: RecentChartEntry[] = [
          { id, savedAt: new Date().toISOString(), form: payload },
          ...filtered,
        ].slice(0, MAX_RECENT);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        return next;
      });
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const fetchChart = useCallback(async (payload: TuViFormData, persist = true) => {
    setLoading(true);
    setError(null);
    setActiveChartVariant('primary');
    setInterpretations({ general: null, medical: null });
    setChatMessages([]);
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
          is_leap_month: Boolean(payload.is_leap_month),
          school: payload.school,
          viewing_year: payload.viewing_year,
        }),
      });

      const data = (await response.json()) as { success: boolean; data?: TuViChartData; error?: string };
      if (data.success && data.data) {
        setResult(data.data);
        if (persist) saveRecent(payload);
      } else {
        throw new Error(data.error || 'Có lỗi xảy ra khi an sao lá số.');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Không thể kết nối đến máy chủ an sao.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [saveRecent]);

  // Load recent charts & optional URL share params on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as RecentChartEntry[];
        if (Array.isArray(parsed)) setRecentCharts(parsed);
      }
    } catch {
      // Ignore invalid localStorage
    }

    const params = new URLSearchParams(window.location.search);
    if (params.has('y') && params.has('m') && params.has('d')) {
      const locId = params.get('loc') || 'hanoi';
      const loc = VIETNAM_LOCATIONS.find((l) => l.id === locId) || VIETNAM_LOCATIONS[0];
      const loaded: TuViFormData = {
        ...DEFAULT_FORM,
        name: params.get('name') || DEFAULT_FORM.name,
        birth_year: parseInt(params.get('y') || '', 10) || DEFAULT_FORM.birth_year,
        birth_month: parseInt(params.get('m') || '', 10) || DEFAULT_FORM.birth_month,
        birth_day: parseInt(params.get('d') || '', 10) || DEFAULT_FORM.birth_day,
        clock_hour: parseInt(params.get('h') || '9', 10),
        clock_minute: parseInt(params.get('min') || '30', 10),
        location_id: loc.id,
        location_name: loc.name,
        longitude: parseFloat(params.get('lon') || String(loc.longitude)),
        timezone: parseFloat(params.get('tz') || String(loc.timezone)),
        birth_region: (params.get('reg') as TuViFormData['birth_region']) || loc.region,
        gender: params.get('g') === 'nu' ? 'nu' : 'nam',
        calendar_type: params.get('cal') === 'lunar' ? 'lunar' : 'solar',
        school: params.get('school') === 'lac_viet' ? 'lac_viet' : 'dau_so',
        use_true_solar_time: params.get('tst') === '1',
        viewing_year: parseInt(params.get('vy') || String(new Date().getFullYear()), 10),
      };
      setFormData(loaded);
      void fetchChart(loaded, false);
    }
  }, [fetchChart]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'location_id') {
      const loc = VIETNAM_LOCATIONS.find((l) => l.id === value);
      if (loc) {
        setFormData((prev) => ({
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
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: ['birth_year', 'birth_month', 'birth_day', 'clock_hour', 'clock_minute', 'viewing_year'].includes(name)
        ? parseInt(value, 10) || 0
        : ['longitude', 'timezone'].includes(name)
          ? parseFloat(value) || 0
          : value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setResult(null);
    await fetchChart(formData);
  };

  const handleSchoolSwitch = async (nextSchool: TuViSchool) => {
    const updated: TuViFormData = { ...formData, school: nextSchool };
    setFormData(updated);
    if (result) await fetchChart(updated);
  };

  const handleLoadRecent = async (entry: RecentChartEntry) => {
    setFormData(entry.form);
    await fetchChart(entry.form, false);
  };

  const handleDeleteRecent = (id: string) => {
    setRecentCharts((prev) => {
      const next = prev.filter((item) => item.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopyShareLink = async () => {
    const params = new URLSearchParams({
      name: formData.name,
      y: String(formData.birth_year),
      m: String(formData.birth_month),
      d: String(formData.birth_day),
      h: String(formData.clock_hour),
      min: String(formData.clock_minute),
      loc: formData.location_id,
      reg: formData.birth_region,
      g: formData.gender,
      cal: formData.calendar_type,
      school: formData.school,
      tst: formData.use_true_solar_time ? '1' : '0',
      vy: String(formData.viewing_year),
    });
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      window.history.replaceState(null, '', `?${params.toString()}`);
    }
  };

  const activeChart =
    activeChartVariant === 'neighbor' && result?.neighbor_chart ? result.neighbor_chart : result;

  const handleVariantSwitch = (variant: ChartVariant) => {
    setActiveChartVariant(variant);
    setInterpretations({ general: null, medical: null });
    setChatMessages([]);
    setSelectedCung(null);
  };

  const handleSendChat = async (question: string) => {
    if (!activeChart || chatLoading) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: question,
    };
    const assistantId = `a-${Date.now() + 1}`;
    const assistantMsg: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      content: '',
    };
    const historyToSend = chatMessages.map(({ role, content }) => ({ role, content }));

    setChatMessages((prev) => [...prev, userMsg, assistantMsg]);
    setChatLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: activeChart,
          question,
          history: historyToSend,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('application/json')) {
        const errData = (await response.json()) as { error?: string };
        throw new Error(errData.error || `Không thể kết nối AI (HTTP ${response.status}).`);
      }
      if (!response.body) {
        throw new Error('Trình duyệt không hỗ trợ đọc stream phản hồi AI.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let accumulated = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setChatMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
        );
      }
      accumulated += decoder.decode();
      setChatMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: accumulated } : m))
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối AI.';
      setChatMessages((prev) =>
        prev.map((m) => (m.id === assistantId ? { ...m, content: `> ⚠️ ${msg}` } : m))
      );
    } finally {
      setChatLoading(false);
    }
  };

  const handleInterpret = async (mode: InterpretMode) => {
    if (!activeChart) return;
    setAiLoading((prev) => ({ ...prev, [mode]: true }));
    setInterpretations((prev) => ({ ...prev, [mode]: '' }));
    setError(null);

    try {
      const response = await fetch('/api/interpret/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: activeChart, mode, stream: true }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || contentType.includes('application/json')) {
        const data = (await response.json()) as { success?: boolean; interpretation?: string; error?: string };
        if (data.success && data.interpretation) {
          setInterpretations((prev) => ({ ...prev, [mode]: data.interpretation || '' }));
          return;
        }
        throw new Error(data.error || `Không thể lấy luận giải từ AI (HTTP ${response.status}).`);
      }

      if (!response.body) {
        throw new Error('Trình duyệt không hỗ trợ đọc stream phản hồi AI.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let accumulated = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        accumulated += decoder.decode(value, { stream: true });
        setInterpretations((prev) => ({ ...prev, [mode]: accumulated }));
      }
      accumulated += decoder.decode();
      setInterpretations((prev) => ({ ...prev, [mode]: accumulated }));
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối AI.';
      setError(`Lỗi luận giải (${mode}): ${msg}`);
      setInterpretations((prev) => ({ ...prev, [mode]: prev[mode] || null }));
    } finally {
      setAiLoading((prev) => ({ ...prev, [mode]: false }));
    }
  };

  return (
    <div className="space-y-5">
      <EasternSubnav />

      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-[#1b4328] sm:text-3xl">
            Tử Vi Lý Số &amp; Y Lý Học Cổ Truyền
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Hệ thống lập lá số Song hệ (Tử Vi Đẩu Số · Tử Vi Lạc Việt) tích hợp AI luận giải Vận Mệnh, Công Danh &amp; Chẩn Đoán Thể Chất, Tạng Phủ Đông Y.
          </p>
        </div>
        {activeChart && (
          <SaveJournalButton
            methodId="tu-vi"
            methodName={`Tử Vi Y Lý (${activeChart.thien_ban.school === 'lac_viet' ? 'Hệ Lạc Việt' : 'Hệ Truyền Thống'})`}
            question={`Lá số ${activeChart.thien_ban.ten} (${activeChart.thien_ban.gioi_tinh === 'nam' ? 'Nam' : 'Nữ'})`}
            solarLabel={`${activeChart.thien_ban.ngay_sinh} · Giờ ${activeChart.thien_ban.gio_am}`}
            lunarLabel={`${activeChart.thien_ban.nam_am} · Tháng ${activeChart.thien_ban.thang_am}`}
            resultTitle={`${activeChart.thien_ban.ban_menh} · ${activeChart.thien_ban.cuc}`}
            resultSummary={`${activeChart.thien_ban.sinh_khac} · ${activeChart.thien_ban.cung_than} · Chủ Mệnh: ${activeChart.thien_ban.menh_chu}`}
            className="print:hidden shrink-0"
          />
        )}
      </div>

      <TabGuideBox
        title="Tử Vi Đẩu Số & Tử Vi Lạc Việt"
        purpose="Lập lá số Tử Vi 12 cung theo cả hệ Tử Vi Đẩu Số (Tân Biên) và Tử Vi Lạc Việt, hỗ trợ hiệu chỉnh múi giờ lịch sử 1947–1975, Giờ Khe và luận giải chuyên sâu Vận Mệnh – Y Lý tạng phủ Đông Y bằng AI."
        steps="Chọn hệ phái → nhập Họ tên, Ngày/Tháng/Năm, Giờ:Phút & Nơi sinh → nhấn «Lập Lá Số Tử Vi». Nhấp từng cung để xem Tam Phương Tứ Chính, sau đó mở tab Tổng Quan, Y Lý hoặc Hỏi Đáp AI."
        goodResult="Lá số thuận khí khi Cục sinh Mệnh hoặc Mệnh–Cục bình hòa, Chính tinh cung Mệnh–Thân đắc/miếu địa và có Cát tinh (Khoa–Quyền–Lộc, Tả–Hữu, Khôi–Việt) hội chiếu, ít Sát tinh xung phá tại Mệnh–Tật Ách."
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="lg:w-80 flex-shrink-0 print:hidden">
          <BirthForm
            formData={formData}
            loading={loading}
            error={error}
            recentCharts={recentCharts}
            onChange={handleChange}
            onSchoolSwitch={handleSchoolSwitch}
            onSubmit={handleSubmit}
            onLoadRecent={handleLoadRecent}
            onDeleteRecent={handleDeleteRecent}
          />
          {result && activeChart && (
            <ChartAlerts
              result={result}
              activeChart={activeChart}
              activeChartVariant={activeChartVariant}
              onVariantSwitch={handleVariantSwitch}
            />
          )}
        </div>

        <div className="flex-1 overflow-auto space-y-6 pb-8">
          {!result || !activeChart ? (
            <div className="bg-card/90 h-96 rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center text-muted-foreground font-serif text-base p-6 text-center shadow-xs">
              <span className="text-4xl mb-3">📜</span>
              <p className="max-w-md">
                Vui lòng nhập thông tin sinh và nhấn <strong className="text-primary">&quot;Lập Lá Số Tử Vi&quot;</strong> để quan sát Thiên Bàn, Địa Bàn và nhận luận giải AI.
              </p>
            </div>
          ) : (
            <>
              <TuViBoard
                result={result}
                activeChart={activeChart}
                activeChartVariant={activeChartVariant}
                selectedCung={selectedCung}
                showLuuNien={showLuuNien}
                copiedLink={copiedLink}
                onSelectCung={(pos) => setSelectedCung((prev) => (prev === pos ? null : pos))}
                onVariantSwitch={handleVariantSwitch}
                onToggleLuuNien={setShowLuuNien}
                onCopyShareLink={handleCopyShareLink}
              />
              <InterpretationTabs
                activeTab={activeTab}
                interpretations={interpretations}
                aiLoading={aiLoading}
                chatMessages={chatMessages}
                chatLoading={chatLoading}
                chartLabel={`${activeChart.thien_ban.ten} · ${activeChart.thien_ban.school_label} · Giờ ${activeChart.thien_ban.gio_am}`}
                onTabChange={setActiveTab}
                onInterpret={handleInterpret}
                onSendChat={handleSendChat}
                onClearChat={() => setChatMessages([])}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
