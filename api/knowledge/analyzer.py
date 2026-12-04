# -*- coding: utf-8 -*-
"""
Bộ máy phân tích cấu trúc lá số xác định (Deterministic Rule Engine)
và truy xuất tri thức từ sách Tử Vi Đẩu Số Tân Biên (tan_bien_kb.json).
"""

import json
import os
import re
from functools import lru_cache

KB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "tan_bien_kb.json")

MAIN_STARS = {
    "tử vi", "liêm trinh", "thiên đồng", "vũ khúc", "thái dương", "thiên cơ",
    "thiên phủ", "thái âm", "tham lang", "cự môn", "thiên tướng", "thiên lương",
    "thất sát", "phá quân",
}

NHI_HOP = {1: 2, 2: 1, 3: 12, 12: 3, 4: 11, 11: 4, 5: 10, 10: 5, 6: 9, 9: 6, 7: 8, 8: 7}


@lru_cache(maxsize=1)
def load_kb() -> dict:
    with open(KB_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def clean_star_name(star_str: str) -> str:
    return re.sub(r"\s*\(.*?\)", "", star_str).strip().lower()


def extract_clean_stars(cung_obj: dict) -> list[str]:
    return [clean_star_name(s) for s in cung_obj.get("stars", [])]


def get_palace_relations(pos: int) -> dict:
    doi = (pos + 6 - 1) % 12 + 1
    th1 = (pos + 4 - 1) % 12 + 1
    th2 = (pos + 8 - 1) % 12 + 1
    giap_truoc = (pos - 2) % 12 + 1
    giap_sau = (pos % 12) + 1
    return {
        "doi": doi,
        "tam_hop": [th1, th2],
        "nhi_hop": NHI_HOP[pos],
        "giap": [giap_truoc, giap_sau],
    }


def compute_luu_dai_han(cung_dict: dict, tuoi_am: int, is_thuan: bool) -> dict | None:
    """Tính Đại Hạn 10 năm và Lưu Đại Hạn năm hiện tại theo Tân Biên mục 10.2 (tr.15)."""
    goc_pos = None
    goc_age = None
    for k, v in cung_dict.items():
        dh = int(v.get("dai_han", 0) or 0)
        if dh <= tuoi_am <= dh + 9:
            goc_pos = int(k)
            goc_age = dh
            break
    if goc_pos is None or goc_age is None:
        return None

    offset = tuoi_am - goc_age
    doi = (goc_pos + 6 - 1) % 12 + 1
    step = 1 if is_thuan else -1

    if offset == 0:
        ldh_pos = goc_pos
    elif offset == 1:
        ldh_pos = doi
    elif offset == 2:
        ldh_pos = (doi - step - 1) % 12 + 1
    elif offset == 3:
        ldh_pos = doi
    else:
        ldh_pos = (doi + step * (offset - 3) - 1) % 12 + 1

    goc_cung = cung_dict[str(goc_pos)]
    ldh_cung = cung_dict[str(ldh_pos)]
    return {
        "dai_han_range": f"{goc_age}-{goc_age + 9} tuổi",
        "dai_han_cung": f"{goc_cung.get('can_chi', goc_cung.get('name'))} [{goc_cung.get('chu_cung')}]",
        "dai_han_stars": ", ".join(goc_cung.get("stars", [])),
        "luu_dai_han_cung": f"{ldh_cung.get('can_chi', ldh_cung.get('name'))} [{ldh_cung.get('chu_cung')}]",
        "luu_dai_han_stars": ", ".join(ldh_cung.get("stars", [])),
    }


def format_structural_analysis(cung_dict: dict, thien_ban: dict, tuoi_am: int, mode: str) -> str:
    """Tính sẵn Tam Phương Tứ Chính, Giáp cung, Vô Chính Diệu và Lưu Đại Hạn để chống AI suy luận sai."""
    pos_by_chu = {}
    than_pos = None
    for k, v in cung_dict.items():
        pos_by_chu[v.get("chu_cung", "")] = int(k)
        if v.get("is_than"):
            than_pos = int(k)

    target_names = ["Mệnh", "Tật Ách", "Phúc đức"] if mode == "medical" else [
        "Mệnh", "Quan lộc", "Tài Bạch", "Thiên di", "Phúc đức", "Phu thê", "Tật Ách"
    ]

    lines = ["=== PHÂN TÍCH CẤU TRÚC TAM PHƯƠNG TỨ CHÍNH & GIÁP CUNG (TÍNH CHÍNH XÁC TỪ CODE) ==="]
    for name in target_names:
        pos = pos_by_chu.get(name)
        if not pos:
            continue
        c = cung_dict[str(pos)]
        rel = get_palace_relations(pos)
        clean_main = [s for s in extract_clean_stars(c) if s in MAIN_STARS]
        vcd_note = " [VÔ CHÍNH DIỆU — phải mượn Chính tinh cung Xung chiếu]" if not clean_main else ""
        than_note = " [CUNG THÂN CƯ TẠI ĐÂY]" if pos == than_pos else ""
        tt_tags = []
        if c.get("tuan"):
            tt_tags.append("TUẦN")
        if c.get("triet"):
            tt_tags.append("TRIỆT")
        tt_str = f" [{' & '.join(tt_tags)}]" if tt_tags else ""

        doi_c = cung_dict[str(rel["doi"])]
        th1_c = cung_dict[str(rel["tam_hop"][0])]
        th2_c = cung_dict[str(rel["tam_hop"][1])]
        g1_c = cung_dict[str(rel["giap"][0])]
        g2_c = cung_dict[str(rel["giap"][1])]

        lines.append(f"\n• CUNG {name.upper()} ({c.get('can_chi')}){than_note}{tt_str}{vcd_note}:")
        lines.append(f"  - Tọa thủ: {', '.join(c.get('stars', []))}")
        lines.append(f"  - Xung chiếu ({doi_c.get('can_chi')} [{doi_c.get('chu_cung')}]): {', '.join(doi_c.get('stars', []))}")
        lines.append(f"  - Tam hợp 1 ({th1_c.get('can_chi')} [{th1_c.get('chu_cung')}]): {', '.join(th1_c.get('stars', []))}")
        lines.append(f"  - Tam hợp 2 ({th2_c.get('can_chi')} [{th2_c.get('chu_cung')}]): {', '.join(th2_c.get('stars', []))}")
        lines.append(f"  - Giáp 2 bên: ({g1_c.get('can_chi')}: {', '.join(g1_c.get('stars', [])[:6])}) & ({g2_c.get('can_chi')}: {', '.join(g2_c.get('stars', [])[:6])})")

    # Tính Lưu Đại Hạn theo Tân Biên
    am_duong_str = thien_ban.get("am_duong_nam_nu", "")
    is_thuan = ("Dương Nam" in am_duong_str) or ("Âm Nữ" in am_duong_str)
    ldh = compute_luu_dai_han(cung_dict, tuoi_am, is_thuan)
    if ldh:
        lines.append("\n• ĐẠI HẠN & LƯU ĐẠI HẠN HIỆN TẠI (THEO TỬ VI ĐẨU SỐ TÂN BIÊN MỤC 10.2):")
        lines.append(f"  - Đại hạn 10 năm ({ldh['dai_han_range']}): {ldh['dai_han_cung']} — Sao: {ldh['dai_han_stars']}")
        lines.append(f"  - Lưu Đại hạn năm {tuoi_am} tuổi: {ldh['luu_dai_han_cung']} — Sao: {ldh['luu_dai_han_stars']}")

    return "\n".join(lines)


def retrieve_tan_bien_knowledge(cung_dict: dict, mode: str = "general") -> str:
    """Truy xuất chính xác các đoạn tri thức & Phú giải từ tan_bien_kb.json khớp với lá số hiện tại."""
    kb = load_kb()
    pos_by_chu = {v.get("chu_cung", ""): int(k) for k, v in cung_dict.items()}
    menh_pos = pos_by_chu.get("Mệnh")
    tat_pos = pos_by_chu.get("Tật Ách")

    # Tập sao tại Mệnh (+ Xung chiếu nếu Vô Chính Diệu) và Tam hợp Mệnh
    menh_stars = set()
    menh_tam_phuong = set()
    if menh_pos:
        rel = get_palace_relations(menh_pos)
        menh_stars = set(extract_clean_stars(cung_dict[str(menh_pos)]))
        for p in [menh_pos, rel["doi"], rel["tam_hop"][0], rel["tam_hop"][1]]:
            menh_tam_phuong.update(extract_clean_stars(cung_dict[str(p)]))

    tat_stars = set(extract_clean_stars(cung_dict[str(tat_pos)])) if tat_pos else set()

    sections = ["=== TRI THỨC TRÍCH XUẤT CHÍNH XÁC TỪ TỬ VI ĐẨU SỐ TÂN BIÊN (VÂN ĐẰNG THÁI THỨ LANG) ==="]

    # 1. Đặc tính sao trọng yếu tại Mệnh & Tật Ách
    key_stars = (menh_stars & MAIN_STARS) | (tat_stars & MAIN_STARS)
    if mode == "medical":
        key_stars |= (tat_stars & {
            "kình dương", "đà la", "hỏa tinh", "linh tinh", "địa không", "địa kiếp",
            "hóa kỵ", "thiên hình", "thiên riêu", "bạch hổ", "tang môn", "bệnh phù",
            "thiên giải", "địa giải", "giải thần", "hóa khoa", "thiên y", "bác sỹ"
        })
    else:
        key_stars |= (menh_stars & {
            "hóa lộc", "hóa quyền", "hóa khoa", "hóa kỵ", "lộc tồn",
            "địa không", "địa kiếp", "kình dương", "đà la", "hỏa tinh", "linh tinh"
        })

    star_notes = []
    stars_db = kb.get("stars", {})
    for st in sorted(key_stars):
        if st in stars_db:
            star_notes.append(f"- [{st.upper()}]: {stars_db[st][:360]}")
    if star_notes:
        sections.append("\n[1] ĐẶC TÍNH SAO CHỦ ĐẠO TRÊN LÁ SỐ (TÂN BIÊN):\n" + "\n".join(star_notes[:12]))

    # 2. Khớp Cách Cục (mục 19) theo sao tại Mệnh / Tam phương
    matched_cc = []
    for cc in kb.get("cach_cuc", []):
        cc_stars = set(cc.get("stars", []))
        if not cc_stars:
            continue
        overlap_menh = len(cc_stars & menh_stars)
        overlap_tp = len(cc_stars & menh_tam_phuong)
        if overlap_menh >= 1 and overlap_tp >= min(2, len(cc_stars)):
            matched_cc.append((overlap_menh * 2 + overlap_tp, cc))
    matched_cc.sort(key=lambda x: x[0], reverse=True)
    if matched_cc:
        cc_lines = [f"- {c['heading']}: {c['text']}" for _, c in matched_cc[:5]]
        sections.append("\n[2] CÁCH CỤC PHÙ HỢP TRONG TÂN BIÊN:\n" + "\n".join(cc_lines))

    # 3. Khớp mục Cung Mệnh (mục 4) theo Chính tinh Mệnh
    menh_mains = menh_stars & MAIN_STARS
    if not menh_mains and menh_pos:
        doi_pos = get_palace_relations(menh_pos)["doi"]
        menh_mains = set(extract_clean_stars(cung_dict[str(doi_pos)])) & MAIN_STARS
    matched_menh = []
    for entry in kb.get("menh_entries", []):
        e_stars = set(entry.get("stars", []))
        if e_stars & menh_mains:
            matched_menh.append(f"- ({entry['code']} {entry['heading']}): {entry['text'][:420]}")
    if matched_menh:
        sections.append("\n[3] LUẬN CUNG MỆNH THEO CHÍNH TINH (TÂN BIÊN):\n" + "\n".join(matched_menh[:4]))

    # 4. Khớp quy tắc từng cung (đặc biệt sâu ở Tật Ách cho tab Y lý)
    palace_rules = kb.get("palace_rules", {})
    target_palaces = (
        [("Tật Ách", 10), ("Phúc đức", 4)]
        if mode == "medical"
        else [("Quan lộc", 3), ("Tài Bạch", 3), ("Phu thê", 3), ("Phúc đức", 3), ("Thiên di", 2), ("Tật Ách", 3)]
    )
    palace_lines = []
    for p_name, limit in target_palaces:
        pos = pos_by_chu.get(p_name)
        if not pos or p_name not in palace_rules:
            continue
        p_stars = set(extract_clean_stars(cung_dict[str(pos)]))
        scored = []
        for rule in palace_rules[p_name]:
            r_stars = set(rule.get("stars", []))
            if not r_stars:
                continue
            hit = len(r_stars & p_stars)
            if hit > 0 and (hit == len(r_stars) or (len(r_stars) >= 2 and hit >= 2)):
                scored.append((hit, rule))
        scored.sort(key=lambda x: x[0], reverse=True)
        for _, rule in scored[:limit]:
            palace_lines.append(f"- [{p_name} — {rule['heading']}]: {rule['text'][:320]}")
    if palace_lines:
        sections.append("\n[4] QUY TẮC LUẬN CÁC CUNG KHỚP TRỰC TIẾP (TÂN BIÊN):\n" + "\n".join(palace_lines))

    return "\n".join(sections)
