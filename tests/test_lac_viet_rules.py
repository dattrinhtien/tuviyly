import asyncio
import os
import sys
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API_DIR = os.path.join(ROOT_DIR, "api")
if API_DIR not in sys.path:
    sys.path.insert(0, API_DIR)

from lasotuvi.AmDuong import (
    nguHanh,
    nguHanhNapAm,
    timHoaLinh,
    timTrangSinh,
    tinhGioMatTroiThuc,
    tinhSaoLuuNien,
)
from lasotuvi.App import lapDiaBan
from lasotuvi.DiaBan import dacTinhSao, diaBan
from lasotuvi.Sao import saoLiemTrinh, saoThienPhu
from interpret import (
    ChatMessage,
    InterpretInput,
    _iter_gemini_sse,
    _prepare_prompt_and_models,
    build_chat_prompt,
    check_rate_limit,
)
from tuvi import TuViInput, get_tuvi


class TestLacVietRulebook(unittest.TestCase):
    def test_nap_am_24_of_60_swapped(self):
        """B1: Nạp âm Lạc Việt khác hệ Hán ở đúng 24/60 năm (đổi Thủy <-> Hỏa)."""
        diff_count = 0
        for can in range(1, 11):
            for chi in range(1, 13):
                if can % 2 != chi % 2:
                    continue
                h_ds = nguHanhNapAm(chi, can, xuatBanMenh=False, school="dau_so")
                h_lv = nguHanhNapAm(chi, can, xuatBanMenh=False, school="lac_viet")
                if h_ds != h_lv:
                    diff_count += 1
                    self.assertIn((h_ds, h_lv), [("T", "H"), ("H", "T")])
        self.assertEqual(diff_count, 24)

    def test_cuc_and_trang_sinh_lac_viet(self):
        """B4 & C1: Hỏa 2 -> Dần, Thủy 6 -> Thân, Kim 4 & Thổ 5 -> Tỵ, Mộc 3 -> Hợi."""
        self.assertEqual(nguHanh("H", school="lac_viet")["cuc"], 2)
        self.assertEqual(nguHanh("T", school="lac_viet")["cuc"], 6)
        self.assertEqual(timTrangSinh(2, school="lac_viet"), 3)
        self.assertEqual(timTrangSinh(3, school="lac_viet"), 12)
        self.assertEqual(timTrangSinh(4, school="lac_viet"), 6)
        self.assertEqual(timTrangSinh(5, school="lac_viet"), 6)
        self.assertEqual(timTrangSinh(6, school="lac_viet"), 9)

    def test_brightness_168_thien_phu_and_liem_trinh(self):
        """B7: Thiên Phủ đủ 12 cung & Liêm Trinh tại Ngọ là Miếu (M)."""
        expected_tp = [None, "M", "B", "M", "B", "V", "Đ", "M", "Đ", "M", "B", "V", "Đ"]
        for pos in range(1, 13):
            saoThienPhu.saoDacTinh = None
            dacTinhSao(pos, saoThienPhu)
            self.assertEqual(saoThienPhu.saoDacTinh, expected_tp[pos])

        saoLiemTrinh.saoDacTinh = None
        dacTinhSao(7, saoLiemTrinh)
        self.assertEqual(saoLiemTrinh.saoDacTinh, "M")

    def test_time_layer_defaults_da_ty_and_historical_tz(self):
        """A1–A3: Lớp 2 mặc định TẮT, Dạ Tý +1 ngày, Miền Nam 1960–1975 UTC+8 (-60p)."""
        r_default = tinhGioMatTroiThuc(7, 10, 1982, 9, 30, longitude=108.21, timezone=7.0)
        self.assertFalse(r_default["use_true_solar_time"])
        self.assertEqual(r_default["total_offset_minutes"], 0.0)
        self.assertEqual(r_default["solar_time"], "09:30")

        r_da_ty = tinhGioMatTroiThuc(10, 5, 1990, 23, 15, longitude=105.85, timezone=7.0)
        self.assertTrue(r_da_ty["is_da_ty"])
        self.assertEqual(r_da_ty["effective_day"], 11)
        self.assertEqual(r_da_ty["chi_gio"], 1)

        r_tao_ty = tinhGioMatTroiThuc(10, 5, 1990, 0, 15, longitude=105.85, timezone=7.0)
        self.assertFalse(r_tao_ty["is_da_ty"])
        self.assertEqual(r_tao_ty["effective_day"], 10)

        r_nam_1965 = tinhGioMatTroiThuc(15, 6, 1965, 8, 30, longitude=106.7, timezone=7.0, birth_region="nam")
        self.assertEqual(r_nam_1965["legal_timezone"], 8.0)
        self.assertEqual(r_nam_1965["hist_offset_minutes"], -60.0)
        self.assertEqual(r_nam_1965["solar_time"], "07:30")

        with self.assertRaises(ValueError):
            tinhGioMatTroiThuc(15, 6, 1965, 8, 30, longitude=106.7, timezone=7.0, birth_region=None)

    def test_hoa_tinh_tu_hoa_and_stars_lac_viet(self):
        """C1, C3, C4: Hỏa Tinh Hợi–Mão–Mùi -> Dậu, Tứ Hóa Tân, Thiên Thương/Sứ cố định."""
        ht_lv, _ = timHoaLinh(12, 1, 1, 1, school="lac_viet")
        ht_ds, _ = timHoaLinh(12, 1, 1, 1, school="dau_so")
        self.assertEqual(ht_lv, 10)
        self.assertEqual(ht_ds, 3)

        db = lapDiaBan(diaBan, 10, 5, 1981, 5, 1, True, 7, school="lac_viet")
        all_stars = [s["saoTen"] for i in range(1, 13) for s in db.thapNhiCung[i].cungSao]
        for removed in ["Tướng tinh", "Phàn án", "Tức thần", "Tai sát", "Chỉ bối", "Vong thần"]:
            self.assertNotIn(removed, all_stars)
        self.assertIn("Thiên sát", all_stars)
        self.assertIn("Nguyệt sát", all_stars)

        noboc = [s["saoTen"] for s in db.thapNhiCung[db.cungNoboc].cungSao]
        tatach = [s["saoTen"] for s in db.thapNhiCung[db.cungTatAch].cungSao]
        self.assertIn("Thiên thương", noboc)
        self.assertIn("Thiên sứ", tatach)

        for i in range(1, 13):
            names = [s["saoTen"] for s in db.thapNhiCung[i].cungSao]
            if "Thái dương" in names:
                self.assertIn("Hóa quyền", names)
            if "Văn khúc" in names:
                self.assertIn("Hóa khoa", names)
            if "Văn xương" in names:
                self.assertIn("Hóa kỵ", names)

    def test_annual_stars_dual_chart_menh_chu_and_ung_ky(self):
        """A4, C6, D2, D4, F9: 9 sao Lưu niên, Giờ khe 2 lá số, Không rõ nơi sinh, Mệnh/Thân Chủ, Ứng kỳ."""
        ln = tinhSaoLuuNien(2026)
        self.assertEqual(ln["can_chi"], "Bính Ngọ")
        self.assertEqual(sum(len(v) for v in ln["by_cung"].values()), 9)

        # Giờ khe 22:55 -> Hợi (10/5) vs Dạ Tý (11/5)
        res = asyncio.run(
            get_tuvi(
                TuViInput(
                    name="Khe",
                    birth_year=1990,
                    birth_month=5,
                    birth_day=10,
                    clock_hour=22,
                    clock_minute=55,
                    birth_region="bac",
                    gender="nam",
                    school="lac_viet",
                    viewing_year=2026,
                )
            )
        )
        self.assertTrue(res["success"])
        d = res["data"]
        self.assertEqual(d["thien_ban"]["ngay_sinh"], "10/5/1990")
        self.assertEqual(d["neighbor_chart"]["thien_ban"]["ngay_sinh"], "11/5/1990")
        self.assertEqual(d["cung"]["3"]["nguyet_han"], "Th.1")
        self.assertEqual(len(d["ung_ky"]["chi_list"]), 3)
        self.assertTrue(d["thien_ban"]["menh_chu_cung"])
        self.assertTrue(d["thien_ban"]["than_chu_cung"])

        # Không rõ nơi sinh -> cờ cảnh báo mạnh + tự dựng 2 lá số khác canh giờ
        res_unk = asyncio.run(
            get_tuvi(
                TuViInput(
                    name="Unknown Loc",
                    birth_year=1968,
                    birth_month=4,
                    birth_day=20,
                    clock_hour=9,
                    clock_minute=30,
                    birth_region="unknown",
                    gender="nu",
                    school="lac_viet",
                )
            )
        )
        self.assertTrue(res_unk["success"])
        du = res_unk["data"]
        self.assertTrue(du["thien_ban"]["solar_time_info"]["is_unknown_location"])
        self.assertIn("neighbor_chart", du)
        self.assertNotEqual(
            du["thien_ban"]["solar_time_info"]["chi_gio"],
            du["neighbor_chart"]["thien_ban"]["solar_time_info"]["chi_gio"],
        )

    def test_rate_limiter_blocks_excess_requests(self):
        """Rate limiter blocks requests exceeding limit within window."""
        test_ip = "test-unit-ip-127.0.0.99"
        for _ in range(3):
            allowed, retry = check_rate_limit(test_ip, limit=3, window_seconds=60)
            self.assertTrue(allowed)
            self.assertEqual(retry, 0)
        allowed, retry = check_rate_limit(test_ip, limit=3, window_seconds=60)
        self.assertFalse(allowed)
        self.assertGreater(retry, 0)

    def test_dai_han_tieu_han_nguyet_han_and_chat_prompt(self):
        """B9, D1, D2 + Chat AI: Đại hạn, Tiểu hạn, Nguyệt hạn và prompt hỏi đáp bám sát lá số."""
        res = asyncio.run(
            get_tuvi(
                TuViInput(
                    name="Test Chat",
                    birth_year=1990,  # Canh Ngọ (Dần-Ngọ-Tuất -> Tiểu hạn khởi tại Thìn=5)
                    birth_month=5,
                    birth_day=10,
                    clock_hour=9,
                    clock_minute=30,
                    birth_region="bac",
                    gender="nam",
                    school="lac_viet",
                    viewing_year=2026,
                )
            )
        )
        self.assertTrue(res["success"])
        d = res["data"]
        # Đại hạn: 12 cung có đủ 12 mốc cách nhau 10 năm
        dai_hans = sorted(c["dai_han"] for c in d["cung"].values())
        self.assertEqual(len(set(dai_hans)), 12)
        self.assertEqual(dai_hans[1] - dai_hans[0], 10)
        # Tiểu hạn: Canh Ngọ (Dần-Ngọ-Tuất) -> năm Ngọ khởi tại Thìn (cung 5)
        self.assertEqual(d["cung"]["5"]["tieu_han"], "Ngọ")
        # Nguyệt hạn: Thái Tuế Lưu Nguyệt -> Th.1 ở Dần (3)
        self.assertEqual(d["cung"]["3"]["nguyet_han"], "Th.1")

        prompt = build_chat_prompt(
            thien_ban=d["thien_ban"],
            cung_info="test cung",
            structural_info="test struct",
            luu_nien=d["luu_nien"],
            ung_ky=d["ung_ky"],
            history=[ChatMessage(role="user", content="Chào thầy")],
            question="Năm nay công việc thế nào?",
        )
        self.assertIn("Năm nay công việc thế nào?", prompt)
        self.assertIn("Bính Ngọ", prompt)

    def test_prompt_uses_viewing_year_system_instruction_and_risk_tiers(self):
        """AI Prompt: dùng đúng viewing_year=2027, tách systemInstruction, tính sẵn Tiểu hạn 3 năm & phân tầng Y lý."""
        res = asyncio.run(
            get_tuvi(
                TuViInput(
                    name="Test 2027",
                    birth_year=1990,
                    birth_month=5,
                    birth_day=10,
                    clock_hour=9,
                    clock_minute=30,
                    birth_region="bac",
                    gender="nam",
                    school="lac_viet",
                    viewing_year=2027,
                )
            )
        )
        self.assertTrue(res["success"])
        d = res["data"]

        mode_g, prompt_g, sys_g, _ = _prepare_prompt_and_models(InterpretInput(data=d, mode="general"))
        self.assertEqual(mode_g, "general")
        self.assertIn("TỬ VI LẠC VIỆT", sys_g)
        self.assertIn("năm 2027", prompt_g)
        self.assertIn("TIỂU HẠN 3 NĂM QUANH NĂM XEM (2026 – 2027 – 2028)", prompt_g)
        self.assertIn("9 SAO LƯU NIÊN NĂM 2027", prompt_g)
        self.assertIn("MỐC KIỂM CHỨNG QUÁ KHỨ", prompt_g)

        mode_m, prompt_m, sys_m, _ = _prepare_prompt_and_models(InterpretInput(data=d, mode="medical"))
        self.assertEqual(mode_m, "medical")
        self.assertIn("KHÔNG bói gượng bệnh", sys_m)
        self.assertIn("Mức Nguy Cơ Cao", prompt_m)
        self.assertIn("Mức Nguy Cơ Trung Bình", prompt_m)
        self.assertIn("Mức Nguy Cơ Thấp", prompt_m)

    def test_sse_stream_decodes_vietnamese_utf8_cleanly(self):
        """Regression: _iter_gemini_sse phải giải mã UTF-8 chuẩn kể cả khi requests mặc định ISO-8859-1."""
        import json as _json

        class FakeSSEResponse:
            encoding = "ISO-8859-1"

            def iter_lines(self, decode_unicode=False):
                payload = {
                    "candidates": [
                        {"content": {"parts": [{"text": "Chào bạn! # LUẬN GIẢI TỬ VI LẠC VIỆT — Bản Mệnh Đại Hải Thủy"}]}}
                    ]
                }
                line = ("data: " + _json.dumps(payload, ensure_ascii=False)).encode("utf-8")
                yield line if not decode_unicode else line.decode(self.encoding)

        out = "".join(_iter_gemini_sse(FakeSSEResponse(), strip_before_heading=True))
        self.assertEqual(out, "# LUẬN GIẢI TỬ VI LẠC VIỆT — Bản Mệnh Đại Hải Thủy")


if __name__ == "__main__":
    unittest.main()
