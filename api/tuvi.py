import os
import sys
import json
import datetime
import unicodedata
from typing import Optional
from fastapi import FastAPI
from pydantic import BaseModel, Field
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Thiết lập đường dẫn để import engine
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
if CURRENT_DIR not in sys.path:
    sys.path.append(CURRENT_DIR)

try:
    from lasotuvi.App import lapDiaBan
    from lasotuvi.DiaBan import diaBan
    from lasotuvi.ThienBan import lapThienBan
    from lasotuvi.AmDuong import diaChi, thienCan, tinhGioMatTroiThuc, tinhSaoLuuNien
except ImportError:
    # Dự phòng cho môi trường local
    sys.path.append(os.path.join(CURRENT_DIR, '..'))
    from api.lasotuvi.App import lapDiaBan
    from api.lasotuvi.DiaBan import diaBan
    from api.lasotuvi.ThienBan import lapThienBan
    from api.lasotuvi.AmDuong import diaChi, thienCan, tinhGioMatTroiThuc, tinhSaoLuuNien

def handler(event, context):
    # Đây là hàm handler chuẩn cho Vercel Serverless (nếu không dùng FastAPI)
    # Tuy nhiên Vercel hỗ trợ FastAPI nếu chúng ta export app. 
    # Để an toàn nhất, tôi sẽ viết theo dạng function đơn giản.
    pass

# Nhưng để tận dụng Pydantic, tôi vẫn dùng FastAPI nhưng export app đúng cách
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class TuViInput(BaseModel):
    name: str = Field(..., min_length=1, max_length=120)
    birth_year: int = Field(..., ge=1900, le=2100)
    birth_month: int = Field(..., ge=1, le=12)
    birth_day: int = Field(..., ge=1, le=31)
    clock_hour: int = Field(9, ge=0, le=23)
    clock_minute: int = Field(30, ge=0, le=59)
    longitude: float = Field(105.85, ge=-180.0, le=180.0)
    timezone: float = Field(7.0, ge=-12.0, le=14.0)
    location_name: str = "Hà Nội"
    gender: str
    calendar_type: str = "solar"
    is_leap_month: bool = False
    school: str = "dau_so"  # "dau_so" (Tử Vi Đẩu Số Tân Biên) hoặc "lac_viet" (Tử Vi Lạc Việt)
    use_true_solar_time: bool = False  # Mặc định TẮT theo Bộ Quy tắc Lạc Việt (A1)
    birth_region: Optional[str] = None  # "bac" | "nam" | "other" | None
    use_historical_timezone: bool = True  # Mặc định BẬT (A1: miền Nam UTC+8 1960–1975)
    viewing_year: Optional[int] = Field(None, ge=1900, le=2150)  # Năm xem hạn để an 9 sao Lưu niên (mục C6)


def _build_chart_data(
    eff_day: int,
    eff_month: int,
    eff_year: int,
    gio_sinh_chi: int,
    gioi_tinh_int: int,
    name: str,
    is_solar_bool: bool,
    tz_int: int,
    school: str,
    school_label: str,
    solar_info: dict,
    luu_nien: dict,
) -> dict:
    db = lapDiaBan(
        diaBan,
        nn=eff_day,
        tt=eff_month,
        nnnn=eff_year,
        gioSinh=gio_sinh_chi,
        gioiTinh=gioi_tinh_int,
        duongLich=is_solar_bool,
        timeZone=tz_int,
        school=school,
    )
    tb = lapThienBan(
        eff_day,
        eff_month,
        eff_year,
        gio_sinh_chi,
        gioi_tinh_int,
        name,
        db,
        duongLich=is_solar_bool,
        timeZone=tz_int,
        school=school,
    )

    canDan = (tb.canNam * 2 + 1) % 10
    if canDan == 0:
        canDan = 10

    def _norm_star(s: str) -> str:
        return unicodedata.normalize("NFC", s.split("(")[0].strip().lower())

    menh_chu_norm = _norm_star(tb.menhChu or "")
    than_chu_norm = _norm_star(getattr(tb, "thanChu", "") or "")
    menh_chu_cung = ""
    than_chu_cung = ""
    hoa_ky_pos = None

    cung_dict = {}
    cung_than_ten = ""
    for i in range(1, 13):
        cung = db.thapNhiCung[i]
        cung_sao = []
        raw_norm_names = set()
        for sao in cung.cungSao:
            sao_name = sao['saoTen'] if isinstance(sao, dict) else sao.saoTen
            raw_norm_names.add(_norm_star(sao_name))
            dac_tinh = sao.get('saoDacTinh', '') if isinstance(sao, dict) else getattr(sao, 'saoDacTinh', '')
            if dac_tinh:
                sao_name += f" ({dac_tinh})"
            cung_sao.append(sao_name)

        offset = (i - 3) % 12
        can_cung_id = (canDan - 1 + offset) % 10 + 1
        ten_can = thienCan[can_cung_id]['tenCan']
        can_chi = f"{ten_can} {cung.cungTen}"

        is_than = getattr(cung, 'cungThan', False)
        if is_than:
            cung_than_ten = cung.cungChu

        # F9: Tìm cung chứa Mệnh chủ & Thân chủ (sau khi đã an đủ chính tinh + phụ tinh)
        is_menh_chu = bool(menh_chu_norm and menh_chu_norm in raw_norm_names)
        is_than_chu = bool(than_chu_norm and than_chu_norm in raw_norm_names)
        if is_menh_chu:
            menh_chu_cung = f"{cung.cungChu} ({cung.cungTen})"
        if is_than_chu:
            than_chu_cung = f"{cung.cungChu} ({cung.cungTen})"
        if "hóa kỵ" in raw_norm_names:
            hoa_ky_pos = i

        # D2: Nguyệt hạn theo Thái Tuế Lưu Nguyệt (Tháng Giêng cố định ở cung Dần = 3, đi thuận)
        nguyet_han_thang = (i - 3) % 12 + 1

        cung_dict[str(i)] = {
            "name": cung.cungTen,
            "can_chi": can_chi,
            "stars": cung_sao,
            "luu_nien_stars": luu_nien["by_cung"].get(str(i), []),
            "chu_cung": cung.cungChu,
            "dai_han": getattr(cung, 'cungDaiHan', 0),
            "tieu_han": getattr(cung, 'cungTieuHan', ''),
            "nguyet_han": f"Th.{nguyet_han_thang}",
            "is_than": is_than,
            "is_menh_chu": is_menh_chu,
            "is_than_chu": is_than_chu,
            "tuan": getattr(cung, 'tuanTrung', False),
            "triet": getattr(cung, 'trietLo', False),
            "hanh_cung": getattr(cung, 'hanhCung', ''),
        }

    # D4: Ứng kỳ theo vị trí Hóa Kỵ = {chi nơi Kỵ rơi, chi XUNG với nó, chi LIỀN TRƯỚC nó}
    ung_ky = None
    if hoa_ky_pos is not None:
        pos_xung = (hoa_ky_pos + 6 - 1) % 12 + 1
        pos_truoc = (hoa_ky_pos - 2) % 12 + 1
        ung_ky = {
            "hoa_ky_cung": f"{cung_dict[str(hoa_ky_pos)]['chu_cung']} ({cung_dict[str(hoa_ky_pos)]['name']})",
            "chi_list": [
                diaChi[hoa_ky_pos]["tenChi"],
                diaChi[pos_xung]["tenChi"],
                diaChi[pos_truoc]["tenChi"],
            ],
            "note": "Ứng kỳ theo Hóa Kỵ: chi Kỵ rơi, chi xung chiếu và chi liền trước (mục D4 — tham khảo 1 nguồn Phi Tinh).",
        }

    return {
        "thien_ban": {
            "school": school,
            "school_label": school_label,
            "ten": tb.ten,
            "ngay_sinh": f"{eff_day}/{eff_month}/{eff_year}",
            "nam_duong": tb.namDuong,
            "gioi_tinh": "nam" if gioi_tinh_int == 1 else "nu",
            "am_duong_nam_nu": f"{tb.amDuongNamSinh} {tb.namNu}",
            "menh": tb.menh,
            "cuc": tb.tenCuc,
            "ban_menh": tb.banMenh,
            "nam_am": f"{tb.canNamTen} {tb.chiNamTen}",
            "thang_am": f"{tb.canThangTen} {tb.chiThangTen}",
            "ngay_am": f"{tb.canNgayTen} {tb.chiNgayTen}",
            "gio_am": tb.gioSinh,
            "menh_chu": tb.menhChu,
            "menh_chu_cung": menh_chu_cung,
            "than_chu": tb.thanChu if hasattr(tb, 'thanChu') else getattr(tb, 'than_chu', 'N/A'),
            "than_chu_cung": than_chu_cung,
            "cung_than": f"Thân cư {cung_than_ten}" if cung_than_ten else "N/A",
            "sinh_khac": tb.sinhKhac,
            "solar_time_info": solar_info,
        },
        "cung": cung_dict,
        "luu_nien": luu_nien,
        "ung_ky": ung_ky,
    }


@app.post("/api/tuvi")
async def get_tuvi(data: TuViInput):
    try:
        gioi_tinh_int = 1 if data.gender.lower() in ['nam', 'male'] else -1
        is_solar_bool = True if data.calendar_type == "solar" else False
        school = "lac_viet" if data.school == "lac_viet" else "dau_so"
        school_label = "Tử Vi Lạc Việt" if school == "lac_viet" else "Tử Vi Đẩu Số (Tân Biên)"
        viewing_year = data.viewing_year or datetime.date.today().year

        # Tầng giờ sinh: Lớp 1 (múi giờ pháp định lịch sử) -> Lớp 2 (giờ mặt trời thật nếu bật) -> Dạ Tý
        solar_info = tinhGioMatTroiThuc(
            nn=data.birth_day,
            tt=data.birth_month,
            nnnn=data.birth_year,
            clock_hour=data.clock_hour,
            clock_minute=data.clock_minute,
            longitude=data.longitude,
            timezone=data.timezone,
            duongLich=is_solar_bool,
            use_true_solar_time=data.use_true_solar_time,
            birth_region=data.birth_region,
            use_historical_timezone=data.use_historical_timezone,
            is_leap_month=data.is_leap_month,
        )
        solar_info["location_name"] = data.location_name

        tz_int = 7 if data.birth_region != "other" else int(round(solar_info["legal_timezone"]))
        luu_nien = tinhSaoLuuNien(viewing_year)

        primary_chart = _build_chart_data(
            eff_day=solar_info["effective_day"],
            eff_month=solar_info["effective_month"],
            eff_year=solar_info["effective_year"],
            gio_sinh_chi=solar_info["chi_gio"],
            gioi_tinh_int=gioi_tinh_int,
            name=data.name,
            is_solar_bool=is_solar_bool,
            tz_int=tz_int,
            school=school,
            school_label=school_label,
            solar_info=solar_info,
            luu_nien=luu_nien,
        )

        # Luật Giờ khe & Không rõ nơi sinh (PDF mục A4): tự động dựng song song lá số thứ 2 của canh giờ kề nhau
        neighbor_info = solar_info.get("gio_khe_neighbor_info")
        if (solar_info.get("is_gio_khe") or solar_info.get("is_unknown_location")) and neighbor_info:
            neighbor_solar_info = {
                **solar_info,
                "effective_day": neighbor_info["effective_day"],
                "effective_month": neighbor_info["effective_month"],
                "effective_year": neighbor_info["effective_year"],
                "day_shift": neighbor_info["day_shift"],
                "is_da_ty": neighbor_info["is_da_ty"],
                "chi_gio": neighbor_info["chi_gio"],
                "chi_gio_ten": neighbor_info["chi_gio_ten"],
                "is_neighbor_variant": True,
            }
            primary_chart["neighbor_chart"] = _build_chart_data(
                eff_day=neighbor_info["effective_day"],
                eff_month=neighbor_info["effective_month"],
                eff_year=neighbor_info["effective_year"],
                gio_sinh_chi=neighbor_info["chi_gio"],
                gioi_tinh_int=gioi_tinh_int,
                name=data.name,
                is_solar_bool=is_solar_bool,
                tz_int=tz_int,
                school=school,
                school_label=school_label,
                solar_info=neighbor_solar_info,
                luu_nien=luu_nien,
            )

        return {
            "success": True,
            "data": primary_chart,
        }
    except Exception as e:
        return {"success": False, "error": str(e)}
