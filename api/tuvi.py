import os
import sys
import json
from fastapi import FastAPI
from typing import Optional
from pydantic import BaseModel
from typing import Optional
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
    from lasotuvi.AmDuong import thienCan, tinhGioMatTroiThuc
except ImportError:
    # Dự phòng cho môi trường local
    sys.path.append(os.path.join(CURRENT_DIR, '..'))
    from api.lasotuvi.App import lapDiaBan
    from api.lasotuvi.DiaBan import diaBan
    from api.lasotuvi.ThienBan import lapThienBan
    from api.lasotuvi.AmDuong import thienCan, tinhGioMatTroiThuc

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
    name: str
    birth_year: int
    birth_month: int
    birth_day: int
    clock_hour: int = 9
    clock_minute: int = 30
    longitude: float = 105.85
    timezone: float = 7.0
    location_name: str = "Hà Nội"
    gender: str
    calendar_type: str = "solar"
    school: str = "dau_so"  # "dau_so" (Tử Vi Đẩu Số Tân Biên) hoặc "lac_viet" (Tử Vi Lạc Việt)
    use_true_solar_time: bool = False  # Mặc định TẮT theo Bộ Quy tắc Lạc Việt (A1)
    birth_region: Optional[str] = None  # "bac" | "nam" | "other" | None
    use_historical_timezone: bool = True  # Mặc định BẬT (A1: miền Nam UTC+8 1960–1975)

@app.post("/api/tuvi")
async def get_tuvi(data: TuViInput):
    try:
        gioi_tinh_int = 1 if data.gender.lower() in ['nam', 'male'] else -1
        is_solar_bool = True if data.calendar_type == "solar" else False
        school = "lac_viet" if data.school == "lac_viet" else "dau_so"
        school_label = "Tử Vi Lạc Việt" if school == "lac_viet" else "Tử Vi Đẩu Số (Tân Biên)"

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
        )
        solar_info["location_name"] = data.location_name

        eff_day = solar_info["effective_day"]
        eff_month = solar_info["effective_month"]
        eff_year = solar_info["effective_year"]
        gio_sinh_chi = solar_info["chi_gio"]
        tz_int = 7 if data.birth_region != "other" else int(round(solar_info["legal_timezone"]))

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
            data.name,
            db,
            duongLich=is_solar_bool,
            timeZone=tz_int,
            school=school,
        )

        canDan = (tb.canNam * 2 + 1) % 10
        if canDan == 0:
            canDan = 10

        cung_dict = {}
        cung_than_ten = ""
        for i in range(1, 13):
            cung = db.thapNhiCung[i]
            cung_sao = []
            for sao in cung.cungSao:
                sao_name = sao['saoTen'] if isinstance(sao, dict) else sao.saoTen
                dac_tinh = sao.get('saoDacTinh', '') if isinstance(sao, dict) else getattr(sao, 'saoDacTinh', '')
                if dac_tinh: sao_name += f" ({dac_tinh})"
                cung_sao.append(sao_name)

            offset = (i - 3) % 12
            can_cung_id = (canDan - 1 + offset) % 10 + 1
            ten_can = thienCan[can_cung_id]['tenCan']
            can_chi = f"{ten_can} {cung.cungTen}"
            
            is_than = getattr(cung, 'cungThan', False)
            if is_than:
                cung_than_ten = cung.cungChu

            cung_dict[str(i)] = {
                "name": cung.cungTen,
                "can_chi": can_chi,
                "stars": cung_sao,
                "chu_cung": cung.cungChu,
                "dai_han": getattr(cung, 'cungDaiHan', 0),
                "tieu_han": getattr(cung, 'cungTieuHan', ''),
                "is_than": is_than,
                "tuan": getattr(cung, 'tuanTrung', False),
                "triet": getattr(cung, 'trietLo', False),
                "hanh_cung": getattr(cung, 'hanhCung', '')
            }

        return {
            "success": True,
            "data": {
                "thien_ban": {
                    "school": school,
                    "school_label": school_label,
                    "ten": tb.ten, "ngay_sinh": f"{eff_day}/{eff_month}/{eff_year}",
                    "nam_duong": tb.namDuong, "gioi_tinh": "nam" if gioi_tinh_int == 1 else "nu", "am_duong_nam_nu": f"{tb.amDuongNamSinh} {tb.namNu}",
                    "menh": tb.menh, "cuc": tb.tenCuc, "ban_menh": tb.banMenh,
                    "nam_am": f"{tb.canNamTen} {tb.chiNamTen}", "thang_am": f"{tb.canThangTen} {tb.chiThangTen}",
                    "ngay_am": f"{tb.canNgayTen} {tb.chiNgayTen}", "gio_am": tb.gioSinh,
                    "menh_chu": tb.menhChu, "than_chu": tb.thanChu if hasattr(tb, 'thanChu') else getattr(tb, 'than_chu', 'N/A'),
                    "cung_than": f"Thân cư {cung_than_ten}" if cung_than_ten else "N/A",
                    "sinh_khac": tb.sinhKhac,
                    "solar_time_info": solar_info
                },
                "cung": cung_dict
            }
        }
    except Exception as e:
        return {"success": False, "error": str(e)}
