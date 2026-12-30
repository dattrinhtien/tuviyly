import type { BirthRegion } from '../lib/locations';

export type TuViSchool = 'dau_so' | 'lac_viet';
export type CalendarType = 'solar' | 'lunar';
export type GenderType = 'nam' | 'nu';
export type ChartVariant = 'primary' | 'neighbor';
export type InterpretMode = 'general' | 'medical';
export type PanelTab = 'general' | 'medical' | 'chat';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export interface TuViFormData {
  name: string;
  birth_year: number;
  birth_month: number;
  birth_day: number;
  clock_hour: number;
  clock_minute: number;
  location_id: string;
  location_name: string;
  longitude: number;
  timezone: number;
  birth_region: '' | BirthRegion;
  use_true_solar_time: boolean;
  use_historical_timezone: boolean;
  gender: GenderType;
  calendar_type: CalendarType;
  is_leap_month?: boolean;
  school: TuViSchool;
  viewing_year: number;
}

export interface SolarTimeInfo {
  effective_day: number;
  effective_month: number;
  effective_year: number;
  day_shift: number;
  is_da_ty: boolean;
  chi_gio: number;
  chi_gio_ten: string;
  clock_time: string;
  solar_time: string;
  use_true_solar_time: boolean;
  use_historical_timezone: boolean;
  birth_region: string | null;
  is_unknown_location?: boolean;
  legal_timezone: number;
  hist_offset_minutes: number;
  eot_minutes: number;
  lon_offset_minutes: number;
  total_offset_minutes: number;
  longitude: number;
  timezone: number;
  location_name?: string;
  is_gio_khe: boolean;
  gio_khe_neighbor: string | null;
  is_neighbor_variant?: boolean;
}

export interface ThienBanData {
  school: TuViSchool;
  school_label: string;
  ten: string;
  ngay_sinh: string;
  nam_duong: number;
  gioi_tinh: GenderType;
  am_duong_nam_nu: string;
  menh: string;
  cuc: string;
  ban_menh: string;
  nam_am: string;
  thang_am: string;
  ngay_am: string;
  gio_am: string;
  menh_chu: string;
  menh_chu_cung?: string;
  than_chu: string;
  than_chu_cung?: string;
  cung_than: string;
  sinh_khac: string;
  solar_time_info?: SolarTimeInfo;
}

export interface CungData {
  name: string;
  can_chi: string;
  stars: string[];
  luu_nien_stars?: string[];
  chu_cung: string;
  dai_han: number;
  tieu_han: string;
  nguyet_han?: string;
  is_than: boolean;
  is_menh_chu?: boolean;
  is_than_chu?: boolean;
  tuan: boolean;
  triet: boolean;
  hanh_cung: string;
}

export interface LuuNienInfo {
  viewing_year: number;
  can_chi: string;
  by_cung: Record<string, string[]>;
}

export interface UngKyInfo {
  hoa_ky_cung: string;
  chi_list: string[];
  note: string;
}

export interface TuViChartData {
  thien_ban: ThienBanData;
  cung: Record<string, CungData>;
  luu_nien?: LuuNienInfo;
  ung_ky?: UngKyInfo | null;
  neighbor_chart?: TuViChartData;
}

export interface RecentChartEntry {
  id: string;
  savedAt: string;
  form: TuViFormData;
}
