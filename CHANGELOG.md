# Nhật Ký Thay Đổi (CHANGELOG)

Tài liệu ghi nhận các đợt nâng cấp chính của dự án **Tử Vi Lý Số & Y Lý Học Cổ Truyền (`tuviyly-web`)**.

---

## [2026-12-10] — Tối ưu Hệ thống AI Luận Giải & Hỏi Đáp (`f69f35e`, `67bb8be`)
- **Cloud Run Revision:** `tuviyly-00007-mjx`

### Tối ưu AI Prompt & Rule Engine (`f69f35e`)
- **Sửa lỗi năm xem hạn (`viewing_year`):** Lấy đúng năm người dùng chọn trên form thay vì hardcode `datetime.now().year` trong cả luận giải và chat AI.
- **Tính sẵn dữ liệu hạn bằng code (`api/knowledge/analyzer.py`):**
  - Bổ sung `compute_tieu_han_3_years` tính chính xác cung Tiểu hạn của 3 năm quanh `viewing_year`.
  - Bổ sung `compute_past_ung_ky_years` tính các năm quá khứ rơi vào 3 chi Ứng kỳ Hóa Kỵ để làm mốc đối chiếu.
  - Đưa đầy đủ Chủ Mệnh/Chủ Thân cung, 9 sao Lưu niên và Ứng kỳ vào ngữ cảnh phân tích.
- **Tách `systemInstruction` & Streaming sạch (`api/interpret.py`):**
  - Tách riêng `systemInstruction` theo từng chế độ (`general`, `medical`, `chat`) và từng hệ phái (`lac_viet` vs `dau_so`).
  - Lọc bỏ phần `thought` và lời chào thừa trước tiêu đề `#` ngay trên luồng SSE; nâng `maxOutputTokens` stream lên `24576`.
- **Nâng cấp cấu trúc 2 Tab luận giải:**
  - **Tab Tổng quan:** Văn phong sắc bén, thực tế, giàu chứng cứ sao; luận sâu trục chính (Mệnh, Thân, Quan, Tài, Di, Phúc, Phu Thê, Tật Ách), tóm gọn 4 cung phụ, bổ sung **Phần III — Mốc Kiểm Chứng Quá Khứ**.
  - **Tab Y lý Đông y:** Chuyển sang **Phân tầng nguy cơ (Cao 🔴 / Trung bình 🟡 / Thấp 🟢)** dựa đúng sát tinh thực có trên lá số, chấm dứt tình trạng bói gượng đủ 5 hệ cơ quan.

### Tab 3: Hỏi Đáp Cùng AI (`67bb8be`)
- Thêm endpoint streaming `POST /api/chat/stream` trong `api/interpret.py` và proxy `src/app/api/chat/route.ts` (giới hạn 500 ký tự/câu hỏi, giữ tối đa 10 lượt hội thoại gần nhất, dùng chung IP Rate Limiter).
- Tạo component `src/app/components/ChartChatPanel.tsx` với 4 câu hỏi gợi ý nhanh, hiển thị Markdown theo luồng stream, tự làm mới khi đổi lá số hoặc chuyển Lá số 1 ↔ Lá số 2 (Giờ khe).

---

## [2026-12-10] — Nâng cấp Vận hành, Kiến trúc Frontend & Kiểm thử (`81f2692`)
- **AI Streaming (SSE):** Chuyển 2 tab luận giải từ chờ phản hồi JSON sang stream trực tiếp từng đoạn qua `POST /api/interpret/stream` và `src/app/api/interpret/route.ts`.
- **Bảo vệ Rate Limiting:** Thêm bộ giới hạn tần suất theo IP (sliding window, mặc định 15 lượt / 10 phút, forward `X-Forwarded-For` từ Next.js) chống spam Gemini API.
- **Không rõ nơi sinh (PDF mục A4):** Thêm lựa chọn `"Không rõ nơi sinh"` trong `src/lib/locations.ts`, tự động bật cờ cảnh báo mạnh và dựng song song 2 lá số lệch canh giờ.
- **Tiện ích người dùng:** Lưu 10 lá số gần đây vào `localStorage` và nút **🔗 Chia sẻ link** qua URL query params.
- **Tái cấu trúc Frontend TypeScript chặt chẽ (bỏ `any`):** Tách `src/app/page.tsx` (~946 dòng) thành các module gọn nhẹ: `src/types/tuvi.ts`, `BirthForm.tsx`, `ChartAlerts.tsx`, `PalaceCell.tsx`, `TuViBoard.tsx`, `InterpretationTabs.tsx`.
- **Bộ test tự động:** Tạo `tests/test_lac_viet_rules.py` (hiện 9/9 unit tests đạt `OK`).

---

## [2026-12-10] — Hoàn thiện Phần còn lại của Bộ Quy tắc Lạc Việt (`d1308dd`)
- **Bảng Miếu–Vượng–Đắc–Hãm 168 ô (Mục B7):** Bổ sung đầy đủ 12 cung cho **Thiên Phủ (ID 7)** và chuẩn hóa **Liêm Trinh tại cung Ngọ** thành `M` (Miếu) trong `api/lasotuvi/DiaBan.py`.
- **9 sao Lưu niên theo Năm xem (Mục C6):** Tính 6 sao bám Chi năm xem + 3 sao bám Can năm xem trong `api/lasotuvi/AmDuong.py`, tách riêng khỏi lá số gốc và hiển thị nhãn tím có nút bật/tắt.
- **Luật Giờ khe dựng 2 lá số (Mục A4):** Tự động dựng `neighbor_chart` cho canh giờ kề nhau (xử lý chuẩn cả ranh giới `23:00` Dạ Tý đổi ngày âm) và thêm thanh chuyển nhanh *Lá số 1 ↔ Lá số 2*.
- **Mệnh Chủ / Thân Chủ (Mục F9):** Tìm cung chứa sao sau khi an đủ chính tinh + phụ tinh và gắn nhãn `CM` / `CT` trên đúng cung.
- **Nguyệt hạn (Mục D2) & Ứng kỳ (Mục D4):** An Nguyệt hạn Thái Tuế Lưu Nguyệt (Tháng Giêng cố định ở Dần) và tính 3 chi Ứng kỳ theo vị trí Hóa Kỵ.
- **In / Lưu PDF:** Thêm nút `🖨️ In / Lưu PDF` với CSS `print:hidden` ẩn sidebar và thanh công cụ.

---

## [2026-12-09] — Chuẩn hóa 7 Quy tắc Lõi Tử Vi Lạc Việt & Tầng Giờ (`125e48f`)
- **Lớp 1 — Múi giờ pháp định lịch sử (Mục A1–A2):** Thêm trường `region` cho 63 tỉnh thành; tự động quy đổi miền Nam **UTC+8 → UTC+7 (`-60p`)** giai đoạn `1947–1955` và `1960–1975`; chặn cứng nếu sinh `01/04/1947 – 12/06/1975` mà chưa chọn miền.
- **Lớp 2 — Giờ Mặt Trời Thực (Mục A1):** Chuyển sang mặc định **TẮT** (có công tắc bật) để khớp bản Lạc Việt chính thức `dialylacviet.com`.
- **Dạ Tý (Mục A3):** Khung `23:00–23:59` sau hiệu chỉnh giờ tự động cộng thêm 1 ngày âm; `00:00–00:59` giữ nguyên ngày.
- **Đồng bộ sao hệ Lạc Việt (Mục C1, C3, C4):** Chuẩn hóa Tứ Hóa 10 can, mốc Hỏa Tinh Hợi–Mão–Mùi tại Dậu, cố định Thiên Thương–Thiên Sứ bám cung Mệnh, loại bỏ 6 sao mở rộng không thuộc bản Lạc Việt chính thức (giữ `Thiên sát`, `Nguyệt sát`).
