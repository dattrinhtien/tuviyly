'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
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
  clock_hour: 9,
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
      const response = await fetch('/api/interpret?stream=1', {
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
    <div className="min-h-screen bg-[#fcf9f2] text-[#2c2c2c] p-2 md:p-6 font-sans">
      <header className="max-w-7xl mx-auto mb-6 text-center border-b border-medical-secondary/30 pb-4">
        <h1 className="text-2xl md:text-4xl font-serif font-extrabold text-[#8b0000] tracking-wide uppercase">
          Tử Vi Lý Số &amp; Y Lý Học Cổ Truyền
        </h1>
        <p className="text-xs md:text-sm text-gray-600 mt-1 italic font-serif">
          Hệ thống lập lá số kinh điển tích hợp AI: Luận giải toàn diện Vận Mệnh, Công Danh &amp; Chẩn Đoán Thể Chất, Tạng Phủ Đông Y
        </p>
      </header>

      <main className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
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

        <div className="flex-1 overflow-auto space-y-6 pb-20">
          {!result || !activeChart ? (
            <div className="bg-white/70 h-96 rounded-xl border-2 border-dashed border-[#c5a059]/40 flex flex-col items-center justify-center text-gray-400 italic font-serif text-lg p-6 text-center">
              <span className="text-4xl mb-3">📜</span>
              Vui lòng nhập thông tin sinh và nhấn &quot;Lập Lá Số Tử Vi&quot; để quan sát Thiên Bàn &amp; Địa Bàn.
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
      </main>
    </div>
  );
}
