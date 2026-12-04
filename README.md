# Tử Vi Số Mệnh & Y Lý Cổ Truyền (TuviYly-Web)

Ứng dụng lập lá số Tử Vi kinh điển kết hợp Trí tuệ nhân tạo (Google Gemini) đa chế độ: Luận giải toàn diện Vận Mệnh (Công Danh, Tài Lộc, Gia Đạo) và Chẩn Đoán Thể Chất, Tạng Phủ Y Lý Đông Y.

## ✨ Tính năng nổi bật

- **Lập lá số Tử Vi chuẩn mực**: Tự động an 108 vì sao, xác định chính xác Cung Mệnh, **Cung Thân**, vị trí **Tuần Trung**, **Triệt Lộ**, Can Chi 12 cung, Đại hạn và Tiểu hạn.
- **Tương tác Tam Phương Tứ Chính**: Nhấp vào bất kỳ cung nào trên bàn cờ để quan sát thế chiếu: Cung Xung Chiếu, Cung Tam Hợp và Cung Nhị Hợp.
- **Hệ thống Luận giải AI Đa Chế Độ (2 Tabs)**:
  - 📜 **Tab 1: Luận giải Tổng quan & Vận mệnh**: Bản mệnh, tính cách, công danh sự nghiệp, tài lộc, tình duyên gia đạo, đại hạn hiện tại và dự báo lưu niên 3 năm.
  - 🌿 **Tab 2: Luận giải Y lý & Dưỡng sinh Đông y**: Khảo cứu căn cơ thể chất, cân bằng ngũ hành lục phủ ngũ tạng (Can, Tâm, Tỳ, Phế, Thận), các bộ sát tinh gây bệnh/tai nạn và lời khuyên dưỡng sinh Thân - Tâm.
- **Tối ưu trải nghiệm (Client Caching)**: Lưu kết quả luận giải độc lập cho từng tab, chuyển đổi mượt mà không tốn thêm quota API.

## 🛠 Công nghệ sử dụng

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS 4.
- **Backend**: Python FastAPI (chạy dưới dạng Vercel Serverless Functions).
- **AI**: Google Gemini API.
- **Font**: Inter & Playfair Display.

## 🚀 Cài đặt và Chạy local

1. **Clone repository**:
   ```bash
   git clone <repository-url>
   cd tuviyly-web
   ```

2. **Cài đặt dependencies**:
   ```bash
   npm install
   pip install -r api/requirements.txt
   ```

3. **Cấu hình biến môi trường**:
   Tạo file `.env.local` ở thư mục gốc và thêm API Key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Chạy server phát triển**:
   ```bash
   npm run dev
   ```

5. **Truy cập**: Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

## 📋 Lưu ý quan trọng

Các kết quả luận giải từ AI chỉ mang tính chất tham khảo học thuật và giải trí theo triết lý Tử Vi cổ điển. Ứng dụng không thay thế các chẩn đoán, tư vấn hoặc điều trị y khoa chuyên nghiệp. Đương số luôn cần tham vấn ý kiến bác sĩ cho các vấn đề sức khỏe thực tế.

---
Phát triển bởi đội ngũ đam mê Tử Vi & Công nghệ.
