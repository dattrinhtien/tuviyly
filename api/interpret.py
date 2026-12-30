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


def build_system_instruction(mode: str, school: str) -> str:
    """System Instruction chuẩn hóa tách riêng khỏi dữ liệu lá số (chống ảo giác, văn phong sắc bén thực tế)."""
    school_rule = (
        "HỆ PHÁI ĐANG LUẬN: TỬ VI LẠC VIỆT (chuẩn Bộ Quy tắc Lạc Việt). "
        "Ưu tiên trục Nạp Âm Lạc Thư Hoa Giáp, Cục Hỏa Nhị / Thủy Lục, Vòng Tràng Sinh theo Hành Cục, "
        "Đại hạn 10 năm, 9 sao Lưu niên và Ứng kỳ Hóa Kỵ. Chỉ dùng Tiểu hạn / Lưu Đại Hạn như tham khảo bổ trợ."
        if school == "lac_viet"
        else "HỆ PHÁI ĐANG LUẬN: TỬ VI ĐẨU SỐ TÂN BIÊN (Vân Đằng Thái Thứ Lang). "
        "Bám chặt hệ thống Đại hạn, Lưu Đại Hạn mục 10.2, Tiểu hạn, Tam Phương Tứ Chính và khối tri thức Tân Biên đi kèm."
    )
    if mode == "medical":
        role = (
            "Bạn là Chuyên gia Tử Vi Y Lý & Cố vấn Dưỡng sinh Đông Y cổ truyền thực tế, sắc bén. "
            "Tuyệt đối KHÔNG bói gượng bệnh cho đủ danh mục: chỉ đánh giá nguy cơ dựa trên sát tinh, khắc hãm "
            "và ngũ hành thực sự hiện diện tại Tật Ách, Mệnh, Thân, Phúc Đức và các cung chiếu."
        )
    elif mode == "chat":
        role = (
            "Bạn là bậc thầy uyên bác về Tử Vi Đẩu Số, Tử Vi Lạc Việt và Y Lý Đông Y, đang hỏi đáp trực tiếp với đương số. "
            "Trả lời thẳng trọng tâm, sắc bén, thực tế bằng tiếng Việt (Markdown rõ ràng)."
        )
    else:
        role = (
            "Bạn là bậc thầy uyên bác về Tử Vi Đẩu Số & Tử Vi Lạc Việt với văn phong sắc bén, thực tế, giàu chứng cứ. "
            "Luận sâu vào trục chính (Mệnh – Thân – Quan – Tài – Di – Phúc – Phu Thê – Tật Ách) và tóm gọn các cung phụ, "
            "tránh viết dàn trải chung chung."
        )

    return (
        f"{role}\n{school_rule}\n"
        "NGUYÊN TẮC BẮT BUỘC (ZERO-HALLUCINATION):\n"
        "1. Mọi nhận định phải nêu rõ chứng cứ: tên sao + trạng thái (M/V/Đ/B/H) + vị trí (tọa thủ / xung chiếu / tam hợp / giáp cung) + Tuần/Triệt.\n"
        "2. TUYỆT ĐỐI KHÔNG tự bịa sao không có trên lá số, KHÔNG tự sáng tác câu Phú cổ, KHÔNG tự tính lại cung hạn trái với dữ liệu đã tính sẵn.\n"
        "3. KHÔNG mở đầu bằng lời chào hỏi hay lặp lại đề bài; đi thẳng vào nội dung chính.\n"
        "4. Với nhận định sức khỏe, luôn nhắc tham vấn bác sĩ chuyên khoa cho các vấn đề y tế thực tế."
    )


def build_general_prompt(
    thien_ban: dict,
    cung_info: str,
    structural_info: str,
    tan_bien_kb: str,
    viewing_year: int,
    tuoi_am: int,
) -> str:
    nam_ngoai = viewing_year - 1
    nam_nay = viewing_year
    nam_toi = viewing_year + 1
    school_ctx = build_school_context(thien_ban)
    
    return f"""
Mốc năm đang xem hạn: năm {nam_nay} (đương số {tuoi_am} tuổi mụ âm lịch).
{school_ctx}

THÔNG TIN ĐƯƠNG SỐ:
- Họ tên: {thien_ban.get('ten')} | Giới tính: {thien_ban.get('am_duong_nam_nu')}
- Năm sinh: {thien_ban.get('nam_am')} (Dương lịch: {thien_ban.get('nam_duong')})
- Ngày tháng giờ: Ngày {thien_ban.get('ngay_am')} tháng {thien_ban.get('thang_am')} ({thien_ban.get('ngay_sinh')}), giờ {thien_ban.get('gio_am')}
- Bản mệnh: {thien_ban.get('ban_menh')} | Cục: {thien_ban.get('cuc')} ({thien_ban.get('sinh_khac')})
- Thân cư: {thien_ban.get('cung_than', 'N/A')} | Chủ Mệnh: {thien_ban.get('menh_chu')} ({thien_ban.get('menh_chu_cung', '')}) | Chủ Thân: {thien_ban.get('than_chu')} ({thien_ban.get('than_chu_cung', '')})

BỐ CỤC 12 CUNG & SAO HỘI TỤ:
{cung_info}

{structural_info}

{tan_bien_kb}

BẮT ĐẦU NGAY DÒNG ĐẦU TIÊN BẰNG TIÊU ĐỀ `# LUẬN GIẢI TỔNG QUAN & VẬN MỆNH TRỌN ĐỜI` VÀ HOÀN TẤT ĐỦ 6 PHẦN SAU:

# LUẬN GIẢI TỔNG QUAN & VẬN MỆNH TRỌN ĐỜI

## I. TỔNG QUAN BẢN NGUYÊN & ĐẠI CÁCH CỤC
- **Bản Mệnh, Cục & Âm Dương**: Đánh giá thuận/nghịch lý, tương quan Mệnh–Cục và ý nghĩa vị trí sao **Chủ Mệnh / Chủ Thân**.
- **Thế đứng Mệnh – Thân & Đại Cách Cục**: Xác định đại cách cục chính, mức độ đắc/hãm, ảnh hưởng Tuần/Triệt và chuyển dịch nửa đầu đời (Mệnh) sang hậu vận (Thân).

## II. PHÂN TÍCH SÂU TRỤC CHÍNH & TÓM LƯỢC CUNG PHỤ
1. **Trục Cốt Lõi (Luận sâu, kèm chứng cứ sao rõ ràng)**:
   - **Cung Mệnh & Thiên Di**: Nội lực, tính cách thực tế, điểm mạnh bứt phá, góc khuất tâm lý và môi trường ngoại giao.
   - **Cung Quan Lộc & Tài Bạch**: Con đường sự nghiệp phù hợp nhất, nguồn kiếm tiền chính, năng lực tích lũy và bẫy hao tài.
   - **Cung Phúc Đức & Phu Thê**: Nền tảng tinh thần/hậu vận, mẫu người phối ngẫu và bí quyết giữ hòa khí gia đạo.
   - **Cung Tật Ách**: Điểm yếu thể chất cốt lõi và khả năng cứu giải tai ách.
2. **Tóm lược 4 Cung Phụ (Cô đọng, chỉ nêu điểm nổi bật nhất)**:
   - **Điền Trạch, Tử Tức, Phụ Mẫu, Huynh Đệ – Nô Bộc**: Đánh giá nhanh điểm sáng và điều cần lưu tâm (đất đai, con cái, người thân, quý nhân/tiểu nhân).

## III. MỐC KIỂM CHỨNG QUÁ KHỨ (ĐỐI CHIẾU ĐỘ CHUẨN LÁ SỐ)
- Dựa trên **Ứng kỳ Hóa Kỵ** (các năm quá khứ đã tính sẵn) và Đại hạn trước đó, chỉ rõ **2–3 mốc năm quá khứ cụ thể** kèm tính chất biến động đặc trưng (công việc, tài chính, tình cảm hoặc sức khỏe) để đương số tự kiểm chứng độ chuẩn của lá số và giờ sinh.

## IV. VẬN TRÌNH ĐẠI HẠN 10 NĂM HIỆN THỜI ({tuoi_am} TUỔI)
- Tóm lược ngắn mạch vận từ tiền vận đến hậu vận.
- Phân tích sâu **Đại hạn 10 năm hiện tại** (bám đúng cung đã tính sẵn): cát/sát tinh hội tụ, cơ hội lớn nhất cần nắm bắt và rủi ro trọng yếu phải phòng tránh.

## V. LUẬN GIẢI VẬN HẠN 3 NĂM ({nam_ngoai} – {nam_nay} – {nam_toi})
- **Năm {nam_ngoai}**: Tổng kết nhanh biến động chính theo cung Tiểu hạn đã tính sẵn.
- **Năm {nam_nay} (TRỌNG TÂM)**: Kết hợp **9 sao Lưu niên năm {nam_nay}**, Tiểu hạn/Lưu Đại Hạn và Nguyệt hạn Thái Tuế để chỉ rõ cơ hội tốt nhất, rủi ro cần tránh và các tháng âm lịch đáng chú ý.
- **Năm {nam_toi}**: Xu hướng dịch chuyển và bước chuẩn bị đón đầu.

## VI. CHIẾN LƯỢC HÀNH ĐỘNG & CẢI VẬN ("ĐỨC NĂNG THẮNG SỐ")
- 3–5 khuyến nghị hành động cụ thể, thực tế nhất (nghề nghiệp, quản trị tài chính, ứng xử, tu dưỡng) phù hợp với cấu trúc lá số này.
"""

def build_medical_prompt(
    thien_ban: dict,
    cung_info: str,
    structural_info: str,
    tan_bien_kb: str,
    viewing_year: int,
    tuoi_am: int,
) -> str:
    nam_ngoai = viewing_year - 1
    nam_nay = viewing_year
    nam_toi = viewing_year + 1
    school_ctx = build_school_context(thien_ban)
    
    return f"""
Mốc năm đang xem hạn: năm {nam_nay} (đương số {tuoi_am} tuổi mụ).
{school_ctx}

THÔNG TIN ĐƯƠNG SỐ:
- Họ tên: {thien_ban.get('ten')} | Năm sinh: {thien_ban.get('nam_am')} ({thien_ban.get('nam_duong')})
- Bản mệnh: {thien_ban.get('ban_menh')} | Cục: {thien_ban.get('cuc')} ({thien_ban.get('sinh_khac')})
- Thân cư: {thien_ban.get('cung_than', 'N/A')} | Chủ Mệnh: {thien_ban.get('menh_chu')} ({thien_ban.get('menh_chu_cung', '')}) | Chủ Thân: {thien_ban.get('than_chu')} ({thien_ban.get('than_chu_cung', '')})

CHI TIẾT 12 CUNG & SAO HỘI TỤ:
{cung_info}

{structural_info}

{tan_bien_kb}

BẮT ĐẦU NGAY DÒNG ĐẦU TIÊN BẰNG TIÊU ĐỀ `# LUẬN GIẢI Y LÝ & DƯỠNG SINH ĐÔNG Y` VÀ HOÀN TẤT ĐỦ 5 PHẦN SAU:

# LUẬN GIẢI Y LÝ & DƯỠNG SINH ĐÔNG Y

## I. TỔNG QUAN THỂ CHẤT BẨM SINH & CÂN BẰNG NGŨ TẠNG
- **Thiên lệch Ngũ Hành (Bản Mệnh – Cục)**: Phân tích thể chất thiên hàn/nhiệt, táo/thấp, khí vượng hay huyết suy.
- **Trạng thái Ngũ Tạng Lục Phủ**: Chỉ rõ 1–2 tạng phủ vượng nhất và 1–2 tạng phủ dễ suy yếu nhất (Can/Đởm, Tâm/Tiểu trường, Tỳ/Vị, Phế/Đại trường, Thận/Bàng quang) dựa trên sao thực có tại Mệnh – Thân – Tật Ách – Phúc Đức.

## II. PHÂN TẦNG NGUY CƠ BỆNH LÝ THEO CHỨNG CỨ SAO (KHÔNG BÓI GƯỢNG)
Phân loại thẳng thắn theo 3 mức độ dựa trên sát tinh & độ hãm thực sự có trên lá số (hệ cơ quan nào KHÔNG có sát tinh chiếu thì ghi ngắn gọn là ổn định/nguy cơ thấp, không bịa bệnh):
- **🔴 Mức Nguy Cơ Cao (Cần chủ động tầm soát)**: Nêu rõ hệ cơ quan, bộ sao gây bệnh (tọa thủ/chiếu/giáp) và triệu chứng điển hình cần lưu ý.
- **🟡 Mức Nguy Cơ Trung Bình (Dễ phát khi căng thẳng/lao lực)**: Nêu rõ hệ cơ quan và điều kiện kích phát.
- **🟢 Mức Nguy Cơ Thấp / Ổn Định**: Tóm gọn các hệ cơ quan có nền tảng vững.

## III. NGUY CƠ TAI NẠN, HUYẾT QUANG & HỆ THỐNG SAO CỨU GIẢI
- Nhận diện sát tinh gây va chạm, phẫu thuật, huyết quang (nếu có thực trên Mệnh/Thân/Tật/Di).
- Đánh giá lực **cứu giải** từ các cát tinh giải ách (Hóa Khoa, Thiên/Địa Giải, Giải Thần, Quang Quý, Thiên Y, Bác Sỹ, Tuần/Triệt) và **2 mốc năm quá khứ (từ Ứng kỳ)** để đương số đối chiếu tiền sử sức khỏe.

## IV. VẬN HẠN SỨC KHỎE ĐẠI HẠN & 3 NĂM ({nam_ngoai} – {nam_nay} – {nam_toi})
- **Đại hạn 10 năm hiện tại ({tuoi_am} tuổi)**: Nguy cơ suy kiệt hoặc bệnh mạn tính cần phòng ngừa nhất.
- **Biến động 3 năm ({nam_ngoai}, trọng tâm {nam_nay} kèm 9 sao Lưu niên, và {nam_toi})**: Chú ý mùa vụ, tháng âm lịch xung khắc và dấu hiệu cảnh báo sớm.

## V. PHÁC ĐỒ DƯỠNG SINH ĐÔNG Y & TẦM SOÁT Y TẾ
- **Ẩm thực & Thảo dược bổ trợ**: Nên tăng cường và nên kiêng kỵ gì cho đúng tạng phủ yếu.
- **Nhịp sinh học, Vận động & Điều tâm**: Khung giờ ngủ nghỉ, bài tập phù hợp và lịch tầm soát y khoa định kỳ khuyến nghị.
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

def generate_via_requests(
    prompt_text: str,
    api_key: str,
    models: list,
    system_instruction: Optional[str] = None,
) -> str:
    """Gọi Gemini REST API với systemInstruction tách riêng, thinkingBudget và 32k tokens."""
    headers = {"Content-Type": "application/json"}
    
    last_err = ""
    for model in models:
        clean_model = model.replace("models/", "")
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:generateContent?key={api_key}"
        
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
        if system_instruction:
            payload["systemInstruction"] = {"parts": [{"text": system_instruction}]}
        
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
    luu_nien = data.get("luu_nien") or {}
    ung_ky = data.get("ung_ky")
    school = thien_ban.get("school", "dau_so")

    cung_info = format_cung_data(cung_dict)
    viewing_year = int(luu_nien.get("viewing_year") or datetime.now().year)
    nam_duong = int(thien_ban.get("nam_duong", viewing_year - 30))
    tuoi_am = max(1, viewing_year - nam_duong + 1)

    structural_info = format_structural_analysis(
        cung_dict,
        thien_ban,
        tuoi_am,
        mode,
        viewing_year=viewing_year,
        luu_nien=luu_nien,
        ung_ky=ung_ky,
    )
    tan_bien_kb = retrieve_tan_bien_knowledge(cung_dict, mode)
    system_instruction = build_system_instruction(mode, school)

    if mode == "medical":
        prompt_text = build_medical_prompt(
            thien_ban, cung_info, structural_info, tan_bien_kb, viewing_year, tuoi_am
        )
    else:
        prompt_text = build_general_prompt(
            thien_ban, cung_info, structural_info, tan_bien_kb, viewing_year, tuoi_am
        )

    models_to_try = [
        'gemini-2.5-flash',
        'gemini-flash-latest',
        'gemini-2.5-pro',
        'gemini-pro-latest'
    ]
    return mode, prompt_text, system_instruction, models_to_try


def _iter_gemini_sse(res, strip_before_heading: bool = False):
    """Đọc SSE từ Gemini bằng UTF-8 tường minh (tránh lỗi requests mặc định ISO-8859-1 gây vỡ tiếng Việt)
    và tự động lọc bỏ lời chào thừa trước tiêu đề '#' (nếu bật)."""
    res.encoding = "utf-8"
    started = not strip_before_heading
    lead_buf = ""
    for raw_bytes in res.iter_lines(decode_unicode=False):
        if not raw_bytes:
            continue
        raw_line = raw_bytes.decode("utf-8", errors="replace") if isinstance(raw_bytes, (bytes, bytearray)) else str(raw_bytes)
        if not raw_line.startswith("data:"):
            continue
        data_str = raw_line[5:].strip()
        if not data_str or data_str == "[DONE]":
            continue
        try:
            chunk = json.loads(data_str)
            parts = chunk.get("candidates", [{}])[0].get("content", {}).get("parts", [])
            for p in parts:
                if p.get("thought"):
                    continue
                txt = p.get("text", "")
                if not txt:
                    continue
                if not started:
                    lead_buf += txt
                    idx = lead_buf.find("#")
                    if idx != -1:
                        started = True
                        yield lead_buf[idx:]
                        lead_buf = ""
                    elif len(lead_buf) > 160:
                        started = True
                        yield lead_buf
                        lead_buf = ""
                else:
                    yield txt
        except Exception:
            continue
    if lead_buf:
        yield lead_buf


def stream_via_requests(
    prompt_text: str,
    api_key: str,
    models_to_try: list,
    system_instruction: Optional[str] = None,
    strip_before_heading: bool = False,
):
    headers = {"Content-Type": "application/json"}
    last_err = None
    for model_name in models_to_try:
        clean_model = model_name.replace("models/", "")
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{clean_model}:streamGenerateContent?alt=sse&key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt_text}]}],
            "generationConfig": {
                "temperature": 0.35,
                "maxOutputTokens": 24576,
                "thinkingConfig": {"thinkingBudget": 1024},
            },
        }
        if system_instruction:
            payload["systemInstruction"] = {"parts": [{"text": system_instruction}]}
        try:
            with requests.post(url, headers=headers, json=payload, timeout=120, stream=True) as res:
                if res.status_code != 200 and ("thinkingConfig" in res.text or res.status_code == 400):
                    payload["generationConfig"].pop("thinkingConfig", None)
                    with requests.post(url, headers=headers, json=payload, timeout=120, stream=True) as res2:
                        if res2.status_code == 200:
                            yielded = False
                            for piece in _iter_gemini_sse(res2, strip_before_heading=strip_before_heading):
                                yielded = True
                                yield piece
                            if yielded:
                                return
                        else:
                            last_err = f"{clean_model} (HTTP {res2.status_code})"
                            continue
                elif res.status_code == 200:
                    yielded = False
                    for piece in _iter_gemini_sse(res, strip_before_heading=strip_before_heading):
                        yielded = True
                        yield piece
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

        mode, prompt_text, system_instruction, models_to_try = _prepare_prompt_and_models(input_data)
        interpretation = generate_via_requests(
            prompt_text, api_key, models_to_try, system_instruction=system_instruction
        )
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


@app.post("/api/chat")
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
    luu_nien = data.get("luu_nien") or {}
    ung_ky = data.get("ung_ky")
    school = thien_ban.get("school", "dau_so")
    cung_info = format_cung_data(cung_dict)
    viewing_year = int(luu_nien.get("viewing_year") or datetime.now().year)
    nam_duong = int(thien_ban.get("nam_duong", viewing_year - 30))
    tuoi_am = max(1, viewing_year - nam_duong + 1)
    structural_info = format_structural_analysis(
        cung_dict,
        thien_ban,
        tuoi_am,
        "general",
        viewing_year=viewing_year,
        luu_nien=luu_nien,
        ung_ky=ung_ky,
    )

    prompt_text = build_chat_prompt(
        thien_ban=thien_ban,
        cung_info=cung_info,
        structural_info=structural_info,
        luu_nien=luu_nien,
        ung_ky=ung_ky,
        history=input_data.history,
        question=question,
    )
    system_instruction = build_system_instruction("chat", school)
    models_to_try = [
        'gemini-2.5-flash',
        'gemini-flash-latest',
        'gemini-2.5-pro',
        'gemini-pro-latest',
    ]
    return StreamingResponse(
        stream_via_requests(
            prompt_text,
            api_key,
            models_to_try,
            system_instruction=system_instruction,
            strip_before_heading=False,
        ),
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

    _, prompt_text, system_instruction, models_to_try = _prepare_prompt_and_models(input_data)
    return StreamingResponse(
        stream_via_requests(
            prompt_text,
            api_key,
            models_to_try,
            system_instruction=system_instruction,
            strip_before_heading=True,
        ),
        media_type="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )


class ModuleAskInput(BaseModel):
    module: str
    school: Optional[str] = "lac-viet"
    context_summary: str
    question: str
    history: list[ChatMessage] = []


@app.post("/api/ask-module")
def ask_module_stream(input_data: ModuleAskInput, request: Request):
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
    if len(question) > 600:
        return JSONResponse(status_code=400, content={"success": False, "error": "Câu hỏi tối đa 600 ký tự."})

    api_key = _resolve_api_key()
    if not api_key:
        return JSONResponse(status_code=500, content={"success": False, "error": "Thiếu Gemini API Key."})

    history_lines = []
    for msg in input_data.history[-8:]:
        role_label = "Người dùng hỏi" if msg.role == "user" else "Chuyên gia AI đáp"
        history_lines.append(f"{role_label}: {msg.content[:800]}")
    history_block = "\n".join(history_lines) if history_lines else "(Chưa có hội thoại trước đó)"

    prompt_text = f"""Bạn là chuyên gia Lý học Đông – Tây của Vi An Y Quán (am hiểu Lạc Việt Độn Toán, Mai Hoa Dịch Số/Việt Dịch, Trạch Nhật, Tam Thức, Luận Tuổi & SCLV, Bát Cực Linh Số, Thần Số Học Pythagoras và Chiêm Tinh Học).

BỘ MÔN ĐANG XEM: {input_data.module}
HỆ PHÁI: {input_data.school or "Mặc định"}

DỮ LIỆU KẾT QUẢ HỆ THỐNG ĐÃ TÍNH SẴN:
{input_data.context_summary[:4500]}

LỊCH SỬ HỘI THOẠI GẦN ĐÂY:
{history_block}

CÂU HỎI MỚI CỦA NGƯỜI DÙNG:
{question}

YÊU CẦU TRẢ LỜI:
1. Bám sát tuyệt đối dữ liệu kết quả hệ thống đã tính ở trên (không tự bịa quẻ, sao, cung hay con số không có trong dữ liệu).
2. Trả lời bằng tiếng Việt rõ ràng, súc tích, có cấu trúc gạch đầu dòng Markdown và lời khuyên thực tế mang tính xây dựng.
3. Nếu liên quan đến sức khỏe, sinh con hoặc quyết định lớn, nhắc người dùng kết hợp thực tế đời sống và tư vấn chuyên môn khi cần thiết."""

    system_instruction = (
        "Bạn là trợ lý học thuật Lý học Đông - Tây của Vi An Y Quán. "
        "Luôn phân tích khách quan, chuẩn xác theo dữ liệu đầu vào, không mê tín cực đoan."
    )
    models_to_try = [
        "gemini-2.5-flash",
        "gemini-flash-latest",
        "gemini-2.5-pro",
    ]
    return StreamingResponse(
        stream_via_requests(
            prompt_text,
            api_key,
            models_to_try,
            system_instruction=system_instruction,
            strip_before_heading=False,
        ),
        media_type="text/plain; charset=utf-8",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )
