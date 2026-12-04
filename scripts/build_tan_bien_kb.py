#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Trích xuất có cấu trúc sách Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang, 1956)
thành kho tri thức JSON gọn nhẹ: api/knowledge/tan_bien_kb.json
"""

import json
import os
import re
from pypdf import PdfReader

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF_PATH = os.path.join(ROOT_DIR, "TU-VI-DAU-SO-TAN-BIEN.pdf")
OUT_PATH = os.path.join(ROOT_DIR, "api", "knowledge", "tan_bien_kb.json")

# Danh sách tên sao chuẩn (thường viết thường) để gắn thẻ chính xác
KNOWN_STARS = [
    "tử vi", "liêm trinh", "thiên đồng", "vũ khúc", "thái dương", "thiên cơ",
    "thiên phủ", "thái âm", "tham lang", "cự môn", "thiên tướng", "thiên lương",
    "thất sát", "phá quân",
    "kình dương", "đà la", "hỏa tinh", "linh tinh", "địa không", "địa kiếp",
    "văn xương", "văn khúc", "thiên khôi", "thiên việt", "tả phụ", "hữu bật",
    "lộc tồn", "thiên không", "hóa lộc", "hóa quyền", "hóa khoa", "hóa kỵ",
    "đại hao", "tiểu hao", "tang môn", "bạch hổ", "thiên khốc", "thiên hư",
    "thiên mã", "thiên hình", "thiên riêu", "long trì", "phượng các",
    "tam thai", "bát tọa", "ân quang", "thiên quý", "đào hoa", "hồng loan",
    "thiên hỷ", "thai phụ", "phong cáo", "quốc ấn", "đường phù", "thiên thọ",
    "bác sỹ", "lưu niên văn tinh", "văn tinh", "hoa cái", "thiên trù",
    "thiên quan", "thiên phúc", "thiên giải", "địa giải", "giải thần",
    "thiên đức", "nguyệt đức", "thiên y", "cô thần", "quả tú", "đẩu quân",
    "thiên thương", "thiên sứ", "kiếp sát", "lưu hà", "phá toái", "thiên tài",
    "thiên la", "địa võng", "thái tuế", "thiếu dương", "thiếu âm", "quan phù",
    "tử phù", "trực phù", "tuế phá", "long đức", "phúc đức", "điếu khách",
    "lực sỹ", "thanh long", "tướng quân", "tấu thư", "phi liêm", "hỷ thần",
    "bệnh phù", "phục binh", "tràng sinh", "mộc dục", "quan đới", "lâm quan",
    "đế vượng", "suy", "bệnh", "tử", "mộ", "tuyệt", "thai", "dưỡng",
]

# Một số viết tắt trong tiêu đề mục của sách Tân Biên
STAR_ABBREV = {
    "tử": "tử vi", "liêm": "liêm trinh", "đồng": "thiên đồng", "vũ": "vũ khúc",
    "nhật": "thái dương", "cơ": "thiên cơ", "phủ": "thiên phủ", "nguyệt": "thái âm",
    "tham": "tham lang", "cự": "cự môn", "tướng": "thiên tướng", "lương": "thiên lương",
    "sát": "thất sát", "phá": "phá quân",
    "kình": "kình dương", "đà": "đà la", "hỏa": "hỏa tinh", "linh": "linh tinh",
    "không": "địa không", "kiếp": "địa kiếp", "xương": "văn xương", "khúc": "văn khúc",
    "khôi": "thiên khôi", "việt": "thiên việt", "tả": "tả phụ", "hữu": "hữu bật",
    "lộc": "lộc tồn", "quyền": "hóa quyền", "khoa": "hóa khoa", "kỵ": "hóa kỵ",
    "hình": "thiên hình", "riêu": "thiên riêu", "mã": "thiên mã", "đào": "đào hoa",
    "hồng": "hồng loan", "hỷ": "thiên hỷ", "cô": "cô thần", "quả": "quả tú",
    "khốc": "thiên khốc", "hư": "thiên hư", "tang": "tang môn", "hổ": "bạch hổ",
    "long": "long trì", "phượng": "phượng các", "quang": "ân quang", "quý": "thiên quý",
    "qúy": "thiên quý", "ấn": "quốc ấn", "tuế": "thái tuế", "phục": "phục binh",
    "binh": "phục binh", "hao": "đại hao", "vượng": "đế vượng",
}


def clean_page_text(raw: str) -> str:
    lines = []
    for line in (raw or "").splitlines():
        s = line.strip()
        if not s:
            continue
        # Bỏ header/footer số trang của bản PDF
        if "Vân Đằng Thái Thứ Lang" in s:
            continue
        if re.match(r"^-\s*\d+\s*-$", s):
            continue
        # Sửa một số lỗi khoảng trắng OCR nhẹ trong PDF
        s = re.sub(r"\s+", " ", s)
        s = s.replace("Qúy", "Quý").replace("qúy", "quý").replace("Lồc Tồn", "Lộc Tồn")
        lines.append(s)
    return "\n".join(lines)


def extract_range(reader: PdfReader, start_page: int, end_page: int) -> str:
    """start_page, end_page: 1-indexed inclusive."""
    parts = []
    for p in range(start_page - 1, min(end_page, len(reader.pages))):
        parts.append(clean_page_text(reader.pages[p].extract_text() or ""))
    return "\n".join(parts)


def detect_stars_in_heading(heading: str) -> list[str]:
    low = heading.lower()
    found = []
    for s in KNOWN_STARS:
        if s in low and s not in found:
            found.append(s)
    # Kiểm tra thêm viết tắt trong tiêu đề (tách từ)
    tokens = re.findall(r"[a-zà-ỹ]+", low)
    for tok in tokens:
        if tok in STAR_ABBREV:
            mapped = STAR_ABBREV[tok]
            if mapped not in found:
                found.append(mapped)
    return found


def parse_stars_section(text: str) -> dict[str, str]:
    """Bóc tách mục 3.1 -> 3.85 thành từ điển sao chuẩn."""
    pattern = re.compile(r"(?m)^3\.(\d+)\.\s+(.+)$")
    matches = list(pattern.finditer(text))
    stars_db: dict[str, str] = {}

    for i, m in enumerate(matches):
        heading = m.group(2).strip()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        body = text[start:end].strip()
        # Cắt bỏ phần đầu mục 4 nếu dính ở cuối 3.85
        m4 = re.search(r"(?m)^4\.\s+NHẬN ĐỊNH", body)
        if m4:
            body = body[:m4.start()].strip()
        full_entry = f"{heading}\n{body}"
        if len(full_entry) > 950:
            full_entry = full_entry[:950].rsplit(" ", 1)[0] + "..."

        # Tìm các sao được đặt tên trong tiêu đề 3.x
        low_head = heading.lower()
        matched_names = [s for s in KNOWN_STARS if s in low_head]
        if not matched_names:
            # Fallback cho các sao đơn ngắn như "Suy", "Bệnh", "Tử", "Mộ", "Tuyệt", "Thai", "Dưỡng"
            first_name = re.split(r"[\(\-]", low_head)[0].strip()
            if first_name:
                matched_names = [first_name]

        for name in matched_names:
            # Nếu gặp Quan Phù 2 lần (3.60 và 3.73), gộp lại
            if name in stars_db:
                stars_db[name] = (stars_db[name] + "\n---\n" + full_entry)[:1200]
            else:
                stars_db[name] = full_entry

    return stars_db


def parse_palace_section(text: str, section_num: int) -> list[dict]:
    """Bóc tách các mục con như 11.1.1., 11.2.3. hoặc 8.1., 8.2. của từng cung."""
    pat_3 = re.compile(rf"(?m)^{section_num}\.(\d+\.\d+)\.\s+(.+)$")
    matches = list(pat_3.finditer(text))
    if len(matches) < 5:
        pat_2 = re.compile(rf"(?m)^{section_num}\.(\d+)\.\s+(.+)$")
        matches = list(pat_2.finditer(text))
    entries = []
    for i, m in enumerate(matches):
        heading = m.group(2).strip()
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        body = text[start:end].strip()
        # Cắt nếu gặp mục lớn tiếp theo (vd: 12. TÀI BẠCH hoặc 11.2. ...)
        m_next = re.search(rf"(?m)^({section_num + 1}\.\s+[A-ZÀ-Ỹ]|{section_num}\.\d+\.\s+[A-ZÀ-Ỹ])", body)
        if m_next:
            body = body[:m_next.start()].strip()
        body = re.sub(r"\n+", " ", body).strip()
        if len(body) > 520:
            body = body[:520].rsplit(" ", 1)[0] + "..."
        stars = detect_stars_in_heading(heading)
        entries.append({
            "heading": heading,
            "stars": stars,
            "text": body,
        })
    return entries


def parse_menh_and_cach_cuc(menh_text: str, cach_cuc_text: str) -> tuple[list[dict], list[dict]]:
    """Bóc tách các mục 4.x (Cung Mệnh/Thân & Phú giải) và 19.x (Cách Cục)."""
    p4 = re.compile(r"(?m)^4\.(\d+(?:\.\d+)?)\.\s+(.+)$")
    m4 = list(p4.finditer(menh_text))
    menh_entries = []
    for i, m in enumerate(m4):
        heading = m.group(2).strip()
        start = m.end()
        end = m4[i + 1].start() if i + 1 < len(m4) else len(menh_text)
        body = re.sub(r"\n+", " ", menh_text[start:end].strip())
        if len(body) > 700:
            body = body[:700].rsplit(" ", 1)[0] + "..."
        stars = detect_stars_in_heading(heading)
        menh_entries.append({
            "code": f"4.{m.group(1)}",
            "heading": heading,
            "stars": stars,
            "text": body,
        })

    p19 = re.compile(r"(?m)^19\.(\d+\.\d+)\.\s+(.+)$")
    m19 = list(p19.finditer(cach_cuc_text))
    cach_cuc_entries = []
    for i, m in enumerate(m19):
        heading = m.group(2).strip()
        start = m.end()
        end = m19[i + 1].start() if i + 1 < len(m19) else len(cach_cuc_text)
        body = re.sub(r"\n+", " ", cach_cuc_text[start:end].strip())
        if len(body) > 420:
            body = body[:420].rsplit(" ", 1)[0] + "..."
        stars = detect_stars_in_heading(heading + " " + body)
        cach_cuc_entries.append({
            "code": f"19.{m.group(1)}",
            "heading": heading,
            "stars": stars,
            "text": body,
        })

    return menh_entries, cach_cuc_entries


def main():
    reader = PdfReader(PDF_PATH)

    # 1. Nguyên tắc nền (P24-P26)
    principles_raw = extract_range(reader, 24, 26)
    m3 = re.search(r"(?m)^3\.\s+ĐẶC TÍNH CÁC SAO", principles_raw)
    principles = principles_raw[:m3.start()].strip() if m3 else principles_raw[:3000]

    # 2. Đặc tính 108 sao (P26-P40)
    stars_text = extract_range(reader, 26, 40)
    stars_db = parse_stars_section(stars_text)

    # 3. Cung Mệnh/Thân (P40-P95) & Cách Cục (P172-P179)
    menh_text = extract_range(reader, 40, 95)
    cach_cuc_text = extract_range(reader, 172, 179)
    menh_entries, cach_cuc_entries = parse_menh_and_cach_cuc(menh_text, cach_cuc_text)

    # 4. Chi tiết 11 cung còn lại (P96-P169)
    palace_ranges = [
        ("Phụ mẫu", 5, 96, 102),
        ("Phúc đức", 6, 102, 115),
        ("Điền trạch", 7, 115, 122),
        ("Quan lộc", 8, 122, 129),
        ("Nô bộc", 9, 129, 133),
        ("Thiên di", 10, 133, 138),
        ("Tật Ách", 11, 138, 145),
        ("Tài Bạch", 12, 145, 151),
        ("Tử tức", 13, 151, 158),
        ("Phu thê", 14, 158, 165),
        ("Huynh đệ", 15, 165, 170),
    ]
    palace_rules = {}
    for name, sec_num, p_start, p_end in palace_ranges:
        sec_text = extract_range(reader, p_start, p_end)
        palace_rules[name] = parse_palace_section(sec_text, sec_num)

    kb = {
        "source": "Tử Vi Đẩu Số Tân Biên - Vân Đằng Thái Thứ Lang (Sài Gòn, 1956)",
        "principles": principles[:3200],
        "stars": stars_db,
        "menh_entries": menh_entries,
        "cach_cuc": cach_cuc_entries,
        "palace_rules": palace_rules,
    }

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(kb, f, ensure_ascii=False, indent=2)

    size_kb = os.path.getsize(OUT_PATH) / 1024
    print(f"Built {OUT_PATH} ({size_kb:.1f} KB)")
    print(f"  - Stars indexed: {len(stars_db)}")
    print(f"  - Menh/Than sections: {len(menh_entries)}")
    print(f"  - Cach Cuc entries: {len(cach_cuc_entries)}")
    print(f"  - Palace rules: " + ", ".join(f"{k}:{len(v)}" for k, v in palace_rules.items()))


if __name__ == "__main__":
    main()
