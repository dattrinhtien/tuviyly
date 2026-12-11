# Tử Vi Lý Số & Y Lý Học Cổ Truyền (`tuviyly-web`)

Ứng dụng lập lá số Tử Vi song song **2 hệ phái kinh điển (Tử Vi Đẩu Số Tân Biên & Tử Vi Lạc Việt)** kết hợp Trí tuệ nhân tạo (Google Gemini Streaming) 3 chế độ: Luận giải Tổng quan & Vận mệnh, Luận giải Y lý & Dưỡng sinh Đông y, và Hỏi đáp trực tiếp đa lượt về lá số.

- **Bản trực tuyến (Google Cloud Run · `asia-southeast1`):** https://tuviyly-810185464200.asia-southeast1.run.app

---

## ✨ Tính năng nổi bật

### 1. Hỗ trợ song song 2 Hệ phái kinh điển
- **Tử Vi Đẩu Số (Tân Biên):** Chuẩn hóa theo sách *Tử Vi Đẩu Số Tân Biên* (Vân Đằng Thái Thứ Lang).
- **Tử Vi Lạc Việt:** Chuẩn hóa theo Bộ Quy tắc Lạc Việt (đối chiếu 1.014 lá số từ `dialylacviet.com`):
  - Nạp âm Lạc Thư Hoa Giáp (hoán đổi Thủy ↔ Hỏa ở 24/60 năm).
  - Cục nhất quán theo hành nạp âm mới (**Hỏa Nhị Cục · Thủy Lục Cục**).
  - Vòng Tràng Sinh khởi theo Hành Cục (Kim 4 & Thổ 5 khởi tại Tỵ).
  - Bảng Miếu–Vượng–Đắc–Hãm đầy đủ **168 ô** (14 chính tinh × 12 cung, gồm đủ Thiên Phủ và Liêm Trinh tại Ngọ là Miếu).
  - Tứ Hóa 10 can, mốc Hỏa Tinh (Hợi–Mão–Mùi khởi tại Dậu), Thiên Thương–Thiên Sứ cố định bám cung Mệnh và phụ tinh chuẩn Lạc Việt.

### 2. Tầng xử lý Giờ sinh chuẩn Lịch sử & Thiên văn
- **Lớp 1 — Múi giờ pháp định lịch sử (mặc định BẬT):** Tự động quy đổi múi giờ miền Nam **UTC+8** giai đoạn `01/04/1947 – 30/06/1955` và `01/01/1960 – 12/06/1975` về UTC+7 chuẩn; yêu cầu chọn miền Bắc/Nam trong giai đoạn `1947–1975`.
- **Lớp 2 — Giờ Mặt Trời Thực (mặc định TẮT, có công tắc bật):** Tắt mặc định để khớp bản Lạc Việt chính thức; bật lên để hiệu chỉnh kinh độ (63 tỉnh thành hoặc tọa độ tùy chỉnh) + Phương trình thời gian (NOAA/Spencer).
- **Dạ Tý (`23:00–23:59`):** Tự động cộng thêm 1 ngày âm sau khi hiệu chỉnh giờ; `00:00–00:59` (Tảo Tý) giữ nguyên ngày.
- **Luật Giờ khe & Không rõ nơi sinh:** Tự động dựng **song song 2 lá số** (chính và canh giờ kề) khi giờ sinh sát ranh giới ±10 phút hoặc không rõ nơi sinh, có thanh chuyển nhanh để đối chiếu.

### 3. Bàn cờ 12 Cung, Hệ thống Hạn & Tương tác trực quan
- **Đầy đủ 3 tầng hạn:** **Đại hạn** (10 năm/cung), **Tiểu hạn** (khởi Tứ Mộ, Nam thuận / Nữ nghịch) và **Nguyệt hạn** (Thái Tuế Lưu Nguyệt — Tháng Giêng cố định ở Dần).
- **9 sao Lưu niên theo Năm xem hạn:** Tách riêng khỏi lá số gốc bằng nhãn màu tím, có công tắc bật/tắt.
- **Đánh dấu Mệnh Chủ (`CM`) / Thân Chủ (`CT`)** trên đúng cung chứa sao (sau khi an đủ chính tinh & phụ tinh) và hiển thị **Ứng kỳ Hóa Kỵ** (3 chi ứng kỳ theo Phi Tinh).
- **Tương tác Tam Phương Tứ Chính & Nhị Hợp:** Nhấp vào bất kỳ cung nào để highlight cung chiếu, tam hợp và nhị hợp.

### 4. Hệ thống AI 3 Chế Độ (Google Gemini · Streaming & Grounded KB)
- **Tab 1 — Luận giải Tổng quan & Vận mệnh:** Tách `systemInstruction` theo từng hệ phái, luận sâu trục chính (Mệnh, Thân, Quan, Tài, Di, Phúc, Phu Thê, Tật Ách), tóm gọn cung phụ, có **Mốc kiểm chứng quá khứ** từ Ứng kỳ và vận hạn 3 năm quanh `viewing_year`.
- **Tab 2 — Luận giải Y lý & Sức khỏe Đông y:** Phân tầng nguy cơ bệnh lý **Cao 🔴 / Trung bình 🟡 / Thấp 🟢** bám sát sát tinh thực có (không bói gượng), kết hợp ngũ hành tạng phủ và phác đồ dưỡng sinh.
- **Tab 3 — 💬 Hỏi Đáp Cùng AI:** Chat đa lượt trực tiếp về lá số đang xem (kèm 4 câu hỏi gợi ý nhanh, tự làm mới khi đổi lá số).
- **Bảo mật & Hiệu năng:** Streaming từng chữ thời gian thực (`streamGenerateContent?alt=sse`), Rule Engine xác định (`api/knowledge/analyzer.py`) tính sẵn Tam Phương Tứ Chính / Lưu Đại Hạn / Tiểu hạn 3 năm / 9 sao Lưu niên / Ứng kỳ, và **Rate Limiting theo IP** chống spam API.

### 5. Tiện ích người dùng
- **Lưu lịch sử lá số gần đây (`localStorage`):** Tự lưu tối đa 10 lá số vừa xem.
- **Chia sẻ link nhanh (`🔗`):** Tạo URL chứa thông số lá số để mở lại hoặc gửi trực tiếp.
- **In / Lưu PDF (`🖨️`):** Tự ẩn thanh nhập liệu khi in để xuất báo cáo A4 gọn đẹp.

---

## 🛠 Công nghệ & Kiến trúc

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript (strict, tách module tại `src/app/components/` và `src/types/tuvi.ts`), Tailwind CSS 4.
- **Backend:** Python FastAPI (`api/main.py`, `api/tuvi.py`, `api/interpret.py`, `api/lasotuvi/`, `api/knowledge/`).
- **AI:** Google Gemini REST API (streaming SSE + `systemInstruction` + Grounded Knowledge Base `tan_bien_kb.json`).
- **Triển khai:** Docker (`Dockerfile` + `start.sh`) chạy song song Next.js & FastAPI trên **Google Cloud Run (`asia-southeast1`)**.
- **Kiểm thử tự động:** Python `unittest` tại [tests/test_lac_viet_rules.py](file:///Volumes/D/Hoc%20Python/tuviyly-web/tests/test_lac_viet_rules.py).

---

## 🚀 Cài đặt, Chạy local & Kiểm thử

1. **Cài đặt dependencies:**
   ```bash
   npm install
   pip install -r api/requirements.txt
   ```

2. **Cấu hình biến môi trường (`.env.local`):**
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

3. **Chạy local (2 terminal song song):**
   ```bash
   # Terminal 1: FastAPI backend (port 8000)
   npm run backend

   # Terminal 2: Next.js frontend (port 3000)
   npm run dev
   ```

4. **Chạy kiểm thử tự động & kiểm tra kiểu TypeScript:**
   ```bash
   python3 -m unittest discover -s tests -v
   npx tsc --noEmit
   ```

5. **Deploy lên Google Cloud Run:**
   ```bash
   gcloud run deploy tuviyly --source . --region asia-southeast1 --allow-unauthenticated
   ```

---

## 📋 Lưu ý quan trọng

Các kết quả luận giải từ AI chỉ mang tính chất tham khảo học thuật theo triết lý Tử Vi và Đông y cổ truyền, không thay thế chẩn đoán, tư vấn hoặc điều trị y khoa chuyên nghiệp.

Xem chi tiết lịch sử các đợt nâng cấp tại [CHANGELOG.md](./CHANGELOG.md).
