import os
import sys
import json
import time
import threading
from collections import defaultdict, deque
from datetime import datetime
from typing import Optional
import requests
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse, StreamingResponse
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Try importing google.generativeai, but fallback to requests if not available
try:
    import google.generativeai as genai
    HAS_GENAI_SDK = True
except ImportError:
    HAS_GENAI_SDK = False

# Load environment variables from .env and .env.local
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
PARENT_DIR = os.path.dirname(CURRENT_DIR)
for env_path in [
    os.path.join(CURRENT_DIR, ".env"),
    os.path.join(PARENT_DIR, ".env"),
    os.path.join(PARENT_DIR, ".env.local"),
]:
    if os.path.exists(env_path):
        load_dotenv(env_path, override=True)
load_dotenv(override=False)

if CURRENT_DIR not in sys.path:
    sys.path.append(CURRENT_DIR)

try:
    from knowledge.analyzer import format_structural_analysis, retrieve_tan_bien_knowledge
except ImportError:
    from api.knowledge.analyzer import format_structural_analysis, retrieve_tan_bien_knowledge

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

# Lấy API Key với fallback
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY") or os.getenv("GEMINI_API_KEY_TUVI_Y_HOC")

class InterpretInput(BaseModel):
    data: dict
    mode: Optional[str] = "general"  # "general" (Tổng quát) hoặc "medical" (Y lý sức khỏe)


class ChatMessage(BaseModel):
    role: str  # "user" | "assistant"
    content: str


class ChatInput(BaseModel):
    data: dict
    question: str
    history: list[ChatMessage] = []

def format_cung_data(cung_dict: dict) -> str:
    """Định dạng dữ liệu 12 cung chi tiết gồm sao, can chi, tuần/triệt, thân, đại hạn, tiểu hạn"""
    lines = []
    for k, v in cung_dict.items():
        ten_cung = v.get('name', '')
        chu_cung = v.get('chu_cung', '')
        can_chi = v.get('can_chi', '')
        stars = ", ".join(v.get('stars', []))
        
        tags = []
        if v.get('is_than'):
            tags.append("CÓ THÂN CƯ")
        if v.get('tuan'):
            tags.append("TUẦN")
        if v.get('triet'):
            tags.append("TRIỆT")
            
        dai_han = v.get('dai_han', '')
        tieu_han = v.get('tieu_han', '')
        luu_nien_stars = v.get('luu_nien_stars') or []
        ln_str = f" | Lưu niên: {', '.join(luu_nien_stars)}" if luu_nien_stars else ""
        
        tag_str = f" [{', '.join(tags)}]" if tags else ""
        han_str = f" (Đại hạn {dai_han}t, Tiểu hạn cung {tieu_han})" if dai_han or tieu_han else ""
        lines.append(f"- Cung {can_chi or ten_cung} [{chu_cung}]{tag_str}{han_str}: {stars}{ln_str}")
    return "\n".join(lines)

def build_school_context(thien_ban: dict) -> str:
    school = thien_ban.get("school", "dau_so")
    solar_info = thien_ban.get("solar_time_info") or {}
    solar_line = ""
    if solar_info:
        tst_label = "Giờ Mặt Trời Thực (BẬT)" if solar_info.get("use_true_solar_time") else "Giờ đồng hồ chuẩn (Giờ Mặt Trời Thực TẮT)"
        da_ty_note = " · Dạ Tý (23:00–23:59 tính sang ngày âm hôm sau)" if solar_info.get("is_da_ty") else ""
        solar_line = (
            f"\n- Tầng giờ sinh ({tst_label}): {solar_info.get('solar_time')} (từ đồng hồ {solar_info.get('clock_time')} "
            f"tại {solar_info.get('location_name', 'Việt Nam')}, tổng lệch {solar_info.get('total_offset_minutes', 0):+g} phút → Giờ {solar_info.get('chi_gio_ten')}{da_ty_note})"
        )
    if school == "lac_viet":
        return (
            "HỆ PHÁI LẬP LÁ SỐ: TỬ VI LẠC VIỆT (chuẩn hóa theo Bộ Quy tắc Lạc Việt: "
            "Nạp Âm Lạc Thư Hoa Giáp hoán đổi Thủy–Hỏa 24/60 năm, Hỏa nhị cục / Thủy lục cục, "
            "Vòng Tràng Sinh khởi theo Hành Cục, mốc Hỏa Tinh Hợi–Mão–Mùi tại Dậu, Tứ Hóa và phụ tinh chuẩn Lạc Việt). "
            "Hãy luận giải chặt chẽ theo đúng Bản Mệnh Lạc Thư, Cục Lạc Việt và bố cục sao đã an."
            + solar_line
        )
    return (
        "HỆ PHÁI LẬP LÁ SỐ: TỬ VI ĐẨU SỐ (chuẩn hóa theo sách Tử Vi Đẩu Số Tân Biên - Vân Đằng Thái Thứ Lang)."
        + solar_line
    )


def build_general_prompt(
    thien_ban: dict,
    cung_info: str,
    structural_info: str,
    tan_bien_kb: str,
    current_year: int,
    tuoi_am: int,
) -> str:
    nam_ngoai = current_year - 1
    nam_nay = current_year
    nam_toi = current_year + 1
    school_ctx = build_school_context(thien_ban)
    
    return f"""
Bạn là một bậc thầy uyên bác về Tử Vi Đẩu Số & Tử Vi Lạc Việt, lấy sách **Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang)** làm căn bản luận giải chính.
Mốc thời gian hiện tại là năm {nam_nay}. Đương số năm nay {tuoi_am} tuổi (tính theo tuổi mụ âm lịch).
{school_ctx}

THÔNG TIN ĐƯƠNG SỐ:
- Họ tên: {thien_ban.get('ten')}
- Năm sinh: {thien_ban.get('nam_am')} (Dương lịch: {thien_ban.get('nam_duong')})
- Ngày tháng giờ: Ngày {thien_ban.get('ngay_am')} tháng {thien_ban.get('thang_am')} ({thien_ban.get('ngay_sinh')}), giờ {thien_ban.get('gio_am')}
- Âm Dương / Giới tính: {thien_ban.get('am_duong_nam_nu')}
- Bản mệnh: {thien_ban.get('ban_menh')} | Cục: {thien_ban.get('cuc')}
- Mệnh - Thân: {thien_ban.get('cung_than', 'N/A')} | Chủ Mệnh: {thien_ban.get('menh_chu')}, Chủ Thân: {thien_ban.get('than_chu')}
- Tương quan Mệnh - Cục: {thien_ban.get('sinh_khac')}

BỐ CỤC 12 CUNG & SAO HỘI TỤ (KÈM VỊ TRÍ TUẦN/TRIỆT, THÂN CƯ, ĐẠI HẠN, TIỂU HẠN):
{cung_info}

{structural_info}

{tan_bien_kb}

YÊU CẦU ĐẶC BIỆT VỀ ĐỘ CHÍNH XÁC (GROUNDING) & VĂN PHONG:
1. KHÔNG MỞ ĐẦU RƯỜM RÀ: Tuyệt đối KHÔNG có lời chào hỏi, KHÔNG câu dẫn nhập thừa.
2. BẮT ĐẦU NGAY DÒNG ĐẦU TIÊN BẰNG TIÊU ĐỀ: "# LUẬN GIẢI TỔNG QUAN & VẬN MỆNH TRỌN ĐỜI" rồi vào thẳng "## I. TỔNG QUAN BẢN NGUYÊN & ĐẠI CỤC LÁ SỐ".
3. BÁM SÁT CĂN BẢN TỬ VI ĐẨU SỐ TÂN BIÊN & DỮ LIỆU ĐÃ TÍNH SẴN:
   - Mọi nhận định phải nêu rõ chứng cứ: *tên sao + trạng thái (M/V/Đ/B/H) + tọa thủ / tam hợp / xung chiếu / giáp cung + tác động Tuần/Triệt*.
   - Tuyệt đối KHÔNG tự bịa vị trí sao, KHÔNG tự sáng tác câu Phú; chỉ trích dẫn nguyên văn các nhận định/cách cục có trong khối tri thức *Tân Biên* ở trên.
   - Riêng Đại hạn và Lưu Đại Hạn năm {tuoi_am} tuổi phải bám đúng cung đã tính sẵn theo Tân Biên mục 10.2.
4. BẮT BUỘC HOÀN TẤT ĐẦY ĐỦ CẢ 5 PHẦN, cô đọng, sắc bén, thực tế.

HÃY LUẬN GIẢI THEO CẤU TRÚC 5 PHẦN CHUẨN MỰC SAU:

# LUẬN GIẢI TỔNG QUAN & VẬN MỆNH TRỌN ĐỜI

## I. TỔNG QUAN BẢN NGUYÊN & ĐẠI CỤC LÁ SỐ
- **Bản Mệnh, Cục & Âm Dương**: Phân tích sự thuận lý hay nghịch lý giữa Âm Dương, tương quan Ngũ Hành Mệnh - Cục (sinh, khắc hay hòa), và ý nghĩa cốt lõi đối với nền tảng cuộc đời.
- **Thế đứng Mệnh - Thân**: Cung Mệnh chủ nửa đầu đời (trước 30 tuổi), Cung Thân chủ nửa sau đời (từ 30 tuổi trở đi). Ý nghĩa vị trí Thân cư (Thân cư Phúc Đức, Thân cư Phu Thê, Quan Lộc, v.v.).
- **Đại Cách Cục**: Xác định rõ đại cách của lá số (Tử Phủ Vũ Tướng, Sát Phá Tham, Cơ Nguyệt Đồng Lương, Cự Nhật...) và đánh giá mức độ đắc/hãm, thành bại của bộ cách này.

## II. LUẬN GIẢI CHI TIẾT 12 CUNG CHỨC
1. **Tam Phương Tứ Chính của Mệnh**:
   - **Cung Mệnh**: Bản tính, nội tâm, năng lực thiên bẩm, điểm mạnh vượt trội và góc khuất tâm lý cần tu dưỡng.
   - **Cung Quan Lộc**: Sự nghiệp, môi trường làm việc phù hợp, con đường thăng tiến, các bộ sao trợ lực hoặc cản trở.
   - **Cung Tài Bạch**: Dòng tiền, nguồn tài lộc chính, năng lực tụ tài và các rủi ro hao tổn tiền bạc.
   - **Cung Thiên Di (Xung chiếu Mệnh)**: Môi trường ngoại giao, đi lại, cơ hội xuất ngoại, quý nhân giúp đỡ và điều cần cảnh giác khi ra ngoài.
2. **Các Cung Trọng Yếu Khác**:
   - **Cung Phúc Đức & Thân**: Phúc phận dòng họ, phúc đức tổ tiên, tinh thần và hậu vận.
   - **Cung Phu Thê**: Tình duyên, mẫu người phối ngẫu, mức độ hòa hợp và lời khuyên gìn giữ hòa khí gia đạo.
   - **Cung Tử Tức**: Con cái, nhân duyên và sự hiếu thuận.
   - **Cung Điền Trạch**: Điền sản, đất đai, nhà cửa, khả năng thừa kế hoặc tự thân lập nghiệp.
   - **Cung Tật Ách**: Thể trạng, tạng phủ yếu nhược, tai ách cần đề phòng và các sao giải cứu.
   - **Cung Phụ Mẫu, Huynh Đệ, Nô Bộc**: Tương quan với cha mẹ, anh em và bạn bè đồng nghiệp.

## III. VẬN TRÌNH CÁC ĐẠI HẠN & ĐẠI HẠN HIỆN THỜI ({tuoi_am} TUỔI)
- **Chu kỳ Đại hạn đời người**: Tóm lược diễn biến các chặng 10 năm từ tiền vận, trung vận đến hậu vận.
- **Phân tích sâu ĐẠI HẠN 10 NĂM HIỆN TẠI**:
  - Đương số hiện {tuoi_am} tuổi đang bước vào Đại hạn nào (tại cung nào, đại hạn từ bao nhiêu tuổi đến bao nhiêu tuổi)?
  - Hội tụ những cát tinh và sát tinh nào? Cơ hội bứt phá lớn nhất và rủi ro nguy hiểm nhất trong 10 năm này là gì?

## IV. LUẬN GIẢI CHI TIẾT TIỂU HẠN 3 NĂM TRONG ĐẠI HẠN HIỆN TẠI
- **Năm trước ({nam_ngoai})**: Tổng kết biến động công việc, tài lộc, gia đạo và sức khỏe đã trải qua.
- **Năm hiện tại ({nam_nay}) - TRỌNG TÂM LUẬN GIẢI**: 
  - Lưu niên và Tiểu hạn đóng tại cung nào? 
  - Cơ hội và vận hội tốt nhất trong năm {nam_nay}.
  - Thách thức, tháng xung hạn hoặc cạm bẫy cần đặc biệt lưu ý phòng tránh.
- **Năm tiếp theo ({nam_toi})**: Xu hướng phát triển, những điều nên chuẩn bị đón đầu để gặt hái thành công.

## V. TỔNG KẾT & LỜI KHUYÊN CẢI VẬN ("ĐỨC NĂNG THẮNG SỐ")
- Nhận định cốt lõi tổng quát nhất về lá số.
- Các hành động thực tế, cách tu thân tích đức, chọn bạn đồng hành, ứng xử để chuyển nguy thành an, đón nhận phước lành.
"""

def build_medical_prompt(
    thien_ban: dict,
    cung_info: str,
    structural_info: str,
    tan_bien_kb: str,
    current_year: int,
    tuoi_am: int,
) -> str:
    nam_ngoai = current_year - 1
    nam_nay = current_year
    nam_toi = current_year + 1
    school_ctx = build_school_context(thien_ban)
    
    return f"""
Bạn là Chuyên gia Tử Vi Y Lý & Cố vấn Dưỡng sinh Đông Y cổ truyền uyên thâm, lấy phần luận bệnh lý & cung Tật Ách trong sách **Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang)** làm căn bản chính kết hợp y lý Ngũ tạng Đông y.
Mục tiêu: Luận giải thể chất bẩm sinh, cân bằng tạng phủ, cảnh báo bệnh lý tiềm tàng và phác đồ dưỡng sinh Thân - Tâm.
Mốc thời gian: Năm {nam_nay}, đương số hiện {tuoi_am} tuổi (tuổi mụ).
{school_ctx}

THÔNG TIN ĐƯƠNG SỐ:
- Họ tên: {thien_ban.get('ten')}
- Bản mệnh: {thien_ban.get('ban_menh')} | Cục: {thien_ban.get('cuc')}
- Tương quan Mệnh - Cục: {thien_ban.get('sinh_khac')}
- Thân cư: {thien_ban.get('cung_than', 'N/A')}
- Năm sinh: {thien_ban.get('nam_am')} ({thien_ban.get('nam_duong')})

CHI TIẾT 12 CUNG & SAO HỘI TỤ (ĐẶC BIỆT CUNG MỆNH, THÂN, TẬT ÁCH VÀ CUNG CHIẾU):
{cung_info}

{structural_info}

{tan_bien_kb}

YÊU CẦU ĐẶC BIỆT VỀ ĐỘ CHÍNH XÁC (GROUNDING) & VĂN PHONG:
1. KHÔNG MỞ ĐẦU RƯỜM RÀ: Tuyệt đối KHÔNG có lời chào hỏi, KHÔNG dẫn nhập dài dòng.
2. BẮT ĐẦU NGAY DÒNG ĐẦU TIÊN BẰNG TIÊU ĐỀ: "# LUẬN GIẢI Y LÝ & DƯỠNG SINH ĐÔNG Y" rồi vào thẳng "## I. TỔNG QUAN THỂ CHẤT BẨM SINH & CÂN BẰNG TẠNG PHỦ".
3. BÁM SÁT CĂN BẢN TẬT ÁCH & ĐẶC TÍNH SAO TRONG TỬ VI ĐẨU SỐ TÂN BIÊN:
   - Luận đúng nguyên tắc cụ Thái Thứ Lang: xét đồng thời cung Tật Ách cùng 3 cung Mệnh, Thân, Phúc Đức (cùng sao cứu giải như Hóa Khoa, Thiên/Địa Giải, Giải Thần, Tuần/Triệt...).
   - Mọi cảnh báo bệnh lý phải gắn đúng sao & vị trí (tọa thủ / xung chiếu / tam hợp / giáp cung) có thật trên lá số, bám sát các mục Tật Ách đã trích từ *Tân Biên* ở trên.
   - Bám đúng cung Đại hạn và Lưu Đại Hạn năm {tuoi_am} tuổi đã tính sẵn.
4. BẮT BUỘC HOÀN THIỆN ĐẦY ĐỦ CẢ 5 PHẦN, cô đọng, chuyên môn, hữu ích.

HÃY LUẬN GIẢI CHI TIẾT THEO CẤU TRÚC CHUẨN MỰC SAU ĐÂY:

# LUẬN GIẢI Y LÝ & DƯỠNG SINH ĐÔNG Y

## I. TỔNG QUAN THỂ CHẤT BẨM SINH & CÂN BẰNG TẠNG PHỦ
- **Ngũ Hành Bản Mệnh & Cục**: Phân tích thiên lệch âm dương ngũ hành (Kim, Mộc, Thủy, Hỏa, Thổ).
- **Trạng thái Ngũ Tạng Lục Phủ**: Tạng nào vượng, tạng nào suy nhược (Can/Đởm, Tâm/Tiểu trường, Tỳ/Vị, Phế/Đại trường, Thận/Bàng quang).

## II. CHẨN ĐOÁN NGUY CƠ BỆNH TẬT TẠI CÁC CUNG TRỌNG YẾU
- **Hệ Thần kinh & Não bộ**: Nguy cơ căng thẳng, mất ngủ, suy nhược thần kinh (sao Hỏa Linh, Không Kiếp, Hóa Kỵ chiếu...).
- **Hệ Tim mạch & Tuần hoàn**: Huyết áp, mạch máu, khí huyết (Thái Dương, Liêm Trinh, Thất Sát...).
- **Hệ Tiêu hóa & Dạ dày - Gan mật**: Tỳ vị, tiêu hóa, gan mật (Thiên Đồng, Thiên Phủ, Cự Môn...).
- **Hệ Hô hấp & Xương khớp**: Phổi, cột sống, khớp, thận khí (Vũ Khúc, Thiên Lương, Kình Đà, Hình...).
- **Hệ Tiết niệu & Sinh dục**: Thận thủy, sinh sản (Thái Âm, Tham Lang, Đào Hoa, Riêu, Kỵ...).

## III. NGUY CƠ TAI NẠN, HUYẾT QUANG & SAO HÓA GIẢI
- **Nhận diện các sát tinh gây thương tích, va chạm, phẫu thuật**: Không Kiếp, Kình Đà, Hình, Kiếp Sát, Phục Binh, Lưu Hà...
- **Bộ sao cứu giải bệnh tật & tai ương**: Quang Quý, Thiên Giải, Địa Giải, Giải Thần, Bác Sỹ, Thiên Y, Thiên Đức, Phúc Đức...

## IV. VẬN HẠN SỨC KHỎE ĐẠI HẠN HIỆN THỜI & 3 NĂM TRỌNG TÂM
- **Đại hạn 10 năm hiện tại ({tuoi_am} tuổi)**: Nguy cơ bệnh tật hoặc suy kiệt cần chú ý nhất trong đại hạn này.
- **Tiểu hạn 3 năm**:
  - Năm trước ({nam_ngoai}): Đánh giá trạng thái thể chất đã qua.
  - Năm nay ({nam_nay}) - NĂM TRỌNG TÂM: Biến động khí huyết, mùa vụ hoặc tháng cần cẩn trọng.
  - Năm tới ({nam_toi}): Xu hướng thể trạng và chiến lược phòng bị.

## V. PHÁC ĐỒ DƯỠNG SINH ĐÔNG Y & ĐIỀU HÒA THÂN TÂM
- **Chế độ ẩm thực trị liệu**: Thức ăn, vị thảo dược hợp ngũ hành bổ trợ tạng phủ yếu.
- **Vận động & Giấc ngủ**: Giờ sinh hoạt theo kinh lạc, phương pháp điều hòa hơi thở và khí công/dưỡng sinh.
- **Tâm lý & Tầm soát y tế**: Lời khuyên giữ tâm an định và lịch tầm soát sức khỏe định kỳ.
"""

def clean_interpretation_output(text: str) -> str:
    """Loại bỏ câu chào, câu mở đầu thừa thãi nếu có để bắt đầu thẳng vào tiêu đề chính"""
    if not text:
        return text
    # Tìm vị trí tiêu đề Markdown đầu tiên (# hoặc ##)
    idx = text.find("#")
    if idx > 0:
        # Nếu có chữ thừa trước tiêu đề Markdown, cắt bỏ
        text = text[idx:].strip()
    return text

def generate_via_requests(prompt_text: str, api_key: str, models: list) -> str:
    """Gọi Gemini REST API với cấu hình thinkingBudget và 32k tokens"""
    headers = {"Content-Type": "application/json"}
    
    last_err = ""
    for model in models:
        clean_model = model.replace("models/", "")
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:generateContent?key={api_key}"
        
        # Cấu hình suy nghĩ cho các model hiện đại (gemini-3.8-flash, gemini-2.5-flash)
        payload = {
            "contents": [{"parts": [{"text": prompt_text}]}],
            "generationConfig": {
                "temperature": 0.35,
                "maxOutputTokens": 32768,
                "thinkingConfig": {
                    "thinkingBudget": 2048
                }
            }
        }
        
        try:
            res = requests.post(url, headers=headers, json=payload, timeout=90)
            if res.status_code == 200:
                result = res.json()
                cand = result.get('candidates', [{}])[0]
                parts = cand.get('content', {}).get('parts', [])
                if parts:
                    return clean_interpretation_output(parts[0].get('text', ''))
            else:
                # Nếu model không hỗ trợ thinkingConfig (HTTP 400), thử lại không có thinkingConfig
                if "thinkingConfig" in res.text or res.status_code == 400:
                    payload["generationConfig"].pop("thinkingConfig", None)
                    res2 = requests.post(url, headers=headers, json=payload, timeout=90)
                    if res2.status_code == 200:
                        result = res2.json()
                        cand = result.get('candidates', [{}])[0]
                        parts = cand.get('content', {}).get('parts', [])
                        if parts:
                            return clean_interpretation_output(parts[0].get('text', ''))
                last_err = f"{clean_model} (HTTP {res.status_code}): {res.text}"
                if res.status_code in [429, 503]:
                    time.sleep(2)
        except Exception as e:
            last_err = str(e)
            continue
    raise Exception(last_err or "Không thể kết nối đến Gemini REST API")

# Sliding-window IP rate limiter (chống spam AI API)
_RATE_LIMIT_MAX = int(os.getenv("INTERPRET_RATE_LIMIT_MAX", "15"))
_RATE_LIMIT_WINDOW = int(os.getenv("INTERPRET_RATE_LIMIT_WINDOW", "600"))  # 10 phút
_rate_lock = threading.Lock()
_rate_buckets: dict[str, deque] = defaultdict(deque)


def check_rate_limit(client_ip: str, limit: int = _RATE_LIMIT_MAX, window_seconds: int = _RATE_LIMIT_WINDOW):
    now = time.time()
    with _rate_lock:
        bucket = _rate_buckets[client_ip]
        while bucket and now - bucket[0] > window_seconds:
            bucket.popleft()
        if len(bucket) >= limit:
            retry_after = max(1, int(window_seconds - (now - bucket[0])))
            return False, retry_after
        bucket.append(now)
        return True, 0


def _get_client_ip(request: Request) -> str:
    xff = request.headers.get("x-forwarded-for", "")
    if xff:
        return xff.split(",")[0].strip()
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


def _resolve_api_key() -> str:
    return (
        os.getenv("GEMINI_API_KEY")
        or os.getenv("GEMINI_API_KEY_TUVI_Y_HOC")
        or GEMINI_API_KEY
        or ""
    ).strip()


def _prepare_prompt_and_models(input_data: InterpretInput):
    data = input_data.data
    mode = (input_data.mode or "general").lower()
    thien_ban = data.get("thien_ban", {})
    cung_dict = data.get("cung", {})

    cung_info = format_cung_data(cung_dict)
    current_year = datetime.now().year
    nam_duong = thien_ban.get("nam_duong", current_year - 30)
    tuoi_am = max(1, current_year - int(nam_duong) + 1)

    structural_info = format_structural_analysis(cung_dict, thien_ban, tuoi_am, mode)
    tan_bien_kb = retrieve_tan_bien_knowledge(cung_dict, mode)

    if mode == "medical":
        prompt_text = build_medical_prompt(
            thien_ban, cung_info, structural_info, tan_bien_kb, current_year, tuoi_am
        )
    else:
        prompt_text = build_general_prompt(
            thien_ban, cung_info, structural_info, tan_bien_kb, current_year, tuoi_am
        )

    models_to_try = [
        'gemini-3.8-flash',
        'gemini-2.5-flash',
        'gemini-flash-latest',
        'gemini-2.5-pro',
        'gemini-pro-latest'
    ]
    return mode, prompt_text, models_to_try


def stream_via_requests(prompt_text: str, api_key: str, models_to_try: list):
    headers = {"Content-Type": "application/json"}
    last_err = None
    for model_name in models_to_try:
        clean_model = model_name.replace("models/", "")
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:streamGenerateContent?alt=sse&key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt_text}]}],
            "generationConfig": {
                "temperature": 0.4,
                "maxOutputTokens": 12288,
                "thinkingConfig": {"thinkingBudget": 1024},
            },
        }
        try:
            with requests.post(url, headers=headers, json=payload, timeout=120, stream=True) as res:
                if res.status_code != 200 and ("thinkingConfig" in res.text or res.status_code == 400):
                    payload["generationConfig"].pop("thinkingConfig", None)
                    res2 = requests.post(url, headers=headers, json=payload, timeout=120, stream=True)
                    if res2.status_code == 200:
                        yielded = False
                        for raw_line in res2.iter_lines(decode_unicode=True):
                            if not raw_line or not raw_line.startswith("data:"):
                                continue
                            data_str = raw_line[5:].strip()
                            if not data_str or data_str == "[DONE]":
                                continue
                            try:
                                chunk = json.loads(data_str)
                                parts = chunk.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                                for p in parts:
                                    txt = p.get("text", "")
                                    if txt:
                                        yielded = True
                                        yield txt
                            except Exception:
                                continue
                        res2.close()
                        if yielded:
                            return
                    else:
                        last_err = f"{clean_model} (HTTP {res2.status_code})"
                        res2.close()
                        continue
                elif res.status_code == 200:
                    yielded = False
                    for raw_line in res.iter_lines(decode_unicode=True):
                        if not raw_line or not raw_line.startswith("data:"):
                            continue
                        data_str = raw_line[5:].strip()
                        if not data_str or data_str == "[DONE]":
                            continue
                        try:
                            chunk = json.loads(data_str)
                            parts = chunk.get("candidates", [{}])[0].get("content", {}).get("parts", [])
                            for p in parts:
                                txt = p.get("text", "")
                                if txt:
                                    yielded = True
                                    yield txt
                        except Exception:
                            continue
                    if yielded:
                        return
                else:
                    last_err = f"{clean_model} (HTTP {res.status_code})"
                    if res.status_code in [429, 503]:
                        time.sleep(1)
        except Exception as e:
            last_err = str(e)
            continue
    yield f"\n\n> ⚠️ Không thể kết nối đến Gemini AI: {last_err or 'Lỗi không xác định'}"


@app.post("/api/interpret")
def interpret_tuvi(input_data: InterpretInput, request: Request):
    try:
        allowed, retry_after = check_rate_limit(_get_client_ip(request))
        if not allowed:
            return JSONResponse(
                status_code=429,
                headers={"Retry-After": str(retry_after)},
                content={
                    "success": False,
                    "error": f"Bạn đã gửi quá nhiều yêu cầu luận giải AI. Vui lòng thử lại sau {retry_after} giây.",
                },
            )

        api_key = _resolve_api_key()
        if not api_key:
            return {"success": False, "error": "Thiếu Gemini API Key. Vui lòng kiểm tra biến môi trường GEMINI_API_KEY trong file .env hoặc .env.local."}

        mode, prompt_text, models_to_try = _prepare_prompt_and_models(input_data)
        interpretation = generate_via_requests(prompt_text, api_key, models_to_try)
        return {
            "success": True,
            "mode": mode,
            "interpretation": interpretation,
        }
    except Exception as e:
        return {"success": False, "error": f"Lỗi hệ thống: {str(e)}"}


def build_chat_prompt(
    thien_ban: dict,
    cung_info: str,
    structural_info: str,
    luu_nien: Optional[dict],
    ung_ky: Optional[dict],
    history: list[ChatMessage],
    question: str,
) -> str:
    current_year = datetime.now().year
    nam_duong = thien_ban.get("nam_duong", current_year - 30)
    tuoi_am = max(1, current_year - int(nam_duong) + 1)
    school_ctx = build_school_context(thien_ban)

    ln_str = ""
    if luu_nien:
        ln_str = f"\n- Năm đang xem hạn: {luu_nien.get('viewing_year')} ({luu_nien.get('can_chi')})"
    uk_str = ""
    if ung_ky:
        uk_str = f"\n- Ứng kỳ Hóa Kỵ ({ung_ky.get('hoa_ky_cung')}): Năm {', '.join(ung_ky.get('chi_list', []))}"

    history_lines = []
    for msg in history[-10:]:
        role_label = "Đương số hỏi" if msg.role == "user" else "Đại sư AI đáp"
        history_lines.append(f"{role_label}: {msg.content[:800]}")
    history_block = "\n".join(history_lines) if history_lines else "(Chưa có hội thoại trước đó)"

    return f"""
Bạn là bậc thầy uyên bác về Tử Vi Đẩu Số, Tử Vi Lạc Việt và Y Lý Đông Y.
Đương số đang xem lá số trực tiếp và đặt câu hỏi cụ thể cho bạn.
Năm hiện tại: {current_year} (tuổi mụ: {tuoi_am}).
{school_ctx}

THÔNG TIN THIÊN BÀN:
- Họ tên: {thien_ban.get('ten')} | Giới tính: {thien_ban.get('gioi_tinh')} ({thien_ban.get('am_duong_nam_nu')})
- Năm/Tháng/Ngày/Giờ: {thien_ban.get('nam_am')} ({thien_ban.get('nam_duong')}), tháng {thien_ban.get('thang_am')}, ngày {thien_ban.get('ngay_am')} ({thien_ban.get('ngay_sinh')}), giờ {thien_ban.get('gio_am')}
- Bản Mệnh: {thien_ban.get('ban_menh')} | Cục: {thien_ban.get('cuc')} | {thien_ban.get('sinh_khac')}
- Thân cư: {thien_ban.get('cung_than')} | Chủ Mệnh: {thien_ban.get('menh_chu')} ({thien_ban.get('menh_chu_cung', '')}) | Chủ Thân: {thien_ban.get('than_chu')} ({thien_ban.get('than_chu_cung', '')}){ln_str}{uk_str}

CHI TIẾT 12 CUNG (ĐẠI HẠN, TIỂU HẠN, LƯU NIÊN):
{cung_info}

PHÂN TÍCH CẤU TRÚC LÁ SỐ:
{structural_info}

LỊCH SỬ HỘI THOẠI GẦN ĐÂY:
{history_block}

CÂU HỎI MỚI CỦA ĐƯƠNG SỐ:
{question}

YÊU CẦU TRẢ LỜI:
1. Trả lời trực tiếp, sâu sắc, dễ hiểu bằng tiếng Việt (Markdown rõ ràng, có gạch đầu dòng).
2. BẮT BUỘC bám đúng các sao, cung, Đại hạn, Tiểu hạn, 9 sao Lưu niên có trong dữ liệu lá số trên — tuyệt đối không bịa sao không có trên lá số.
3. Nếu câu hỏi liên quan đến sức khỏe/bệnh lý, kết hợp góc nhìn Y lý Đông Y và nhắc tham vấn bác sĩ chuyên khoa cho vấn đề thực tế.
4. Không lặp lại đề bài hay nội quy prompt; đi thẳng vào giải đáp.
"""


@app.post("/api/chat/stream")
def chat_tuvi_stream(input_data: ChatInput, request: Request):
    allowed, retry_after = check_rate_limit(_get_client_ip(request))
    if not allowed:
        return JSONResponse(
            status_code=429,
            headers={"Retry-After": str(retry_after)},
            content={
                "success": False,
                "error": f"Bạn đã gửi quá nhiều yêu cầu AI. Vui lòng thử lại sau {retry_after} giây.",
            },
        )

    question = (input_data.question or "").strip()
    if not question:
        return JSONResponse(status_code=400, content={"success": False, "error": "Vui lòng nhập câu hỏi."})
    if len(question) > 500:
        return JSONResponse(status_code=400, content={"success": False, "error": "Câu hỏi tối đa 500 ký tự."})

    api_key = _resolve_api_key()
    if not api_key:
        return JSONResponse(status_code=500, content={"success": False, "error": "Thiếu Gemini API Key."})

    data = input_data.data
    thien_ban = data.get("thien_ban", {})
    cung_dict = data.get("cung", {})
    cung_info = format_cung_data(cung_dict)
    current_year = datetime.now().year
    nam_duong = thien_ban.get("nam_duong", current_year - 30)
    tuoi_am = max(1, current_year - int(nam_duong) + 1)
    structural_info = format_structural_analysis(cung_dict, thien_ban, tuoi_am, "general")

    prompt_text = build_chat_prompt(
        thien_ban=thien_ban,
        cung_info=cung_info,
        structural_info=structural_info,
        luu_nien=data.get("luu_nien"),
        ung_ky=data.get("ung_ky"),
        history=input_data.history,
        question=question,
    )
    models_to_try = [
        'gemini-3.8-flash',
        'gemini-2.5-flash',
        'gemini-flash-latest',
        'gemini-2.5-pro',
        'gemini-pro-latest',
    ]
    return StreamingResponse(
        stream_via_requests(prompt_text, api_key, models_to_try),
        media_type="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


@app.post("/api/interpret/stream")
def interpret_tuvi_stream(input_data: InterpretInput, request: Request):
    allowed, retry_after = check_rate_limit(_get_client_ip(request))
    if not allowed:
        return JSONResponse(
            status_code=429,
            headers={"Retry-After": str(retry_after)},
            content={
                "success": False,
                "error": f"Bạn đã gửi quá nhiều yêu cầu luận giải AI. Vui lòng thử lại sau {retry_after} giây.",
            },
        )

    api_key = _resolve_api_key()
    if not api_key:
        return JSONResponse(
            status_code=500,
            content={"success": False, "error": "Thiếu Gemini API Key."},
        )

    _, prompt_text, models_to_try = _prepare_prompt_and_models(input_data)
    return StreamingResponse(
        stream_via_requests(prompt_text, api_key, models_to_try),
        media_type="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
