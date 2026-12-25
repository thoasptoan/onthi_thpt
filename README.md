# ÔnThi THPT AI — Hệ thống Ôn tập & Thi thử TN THPT chuẩn GDPT 2018

Dự án web tĩnh (HTML/CSS/JS + KaTeX chuẩn Toán Việt Nam) gồm 2 phần chính:
- **Chuyên đề ôn tập (13 chuyên đề)**: Lớp 12 (4 chuyên đề), Lớp 11 (4 chuyên đề), Lớp 10 (4 chuyên đề) và phân mục **Thống kê** tách riêng (gộp cả 3 khối Lớp 10 – 11 – 12). Toàn bộ ví dụ và câu luyện tập đều được phân loại mức độ `(Nhận biết)`, `(Thông hiểu)`, `(Vận dụng)` mở ngoặc ngay bên cạnh.
- **Đề thi tốt nghiệp**: Đề chính thức TN THPT 2026 Lần 2 (Mã đề 0110), Đề chính thức TN THPT 2026 (Mã đề 0101) và 2 đề luyện tập chuẩn 2025 có đồng hồ đếm ngược, tự động chấm điểm và lời giải chi tiết.

## Cấu trúc thư mục

```text
onthi-thpt-ai/
├── index.html          # Trang chủ
├── css/
│   └── styles.css      # CSS tùy chỉnh hiển thị KaTeX kiểu Việt Nam
├── data/
│   ├── topics.js       # 12 chuyên đề theo khối Lớp 10, 11, 12
│   ├── statistics.js   # Chuyên đề Thống kê tách riêng & gắn nhãn mức độ
│   └── exams.js        # Ngân hàng đề thi (gồm Đề chính thức 2026 Mã 0110 & 0101)
├── js/
│   ├── utils.js        # Hàm tiện ích (KaTeX, modal, toast, lưu trữ)
│   └── app.js          # Logic điều hướng, phòng thi, đồng hồ & chấm điểm
└── README.md
```

## Triển khai lên GitHub Pages

1. Giải nén thư mục `onthi-thpt-ai`.
2. Tạo kho lưu trữ mới (**Public**) trên [github.com](https://github.com).
3. Tải toàn bộ các file và thư mục bên trong `onthi-thpt-ai/` (`index.html`, `css/`, `data/`, `js/`) lên thư mục gốc của kho lưu trữ.
4. Vào **Settings → Pages → Branch**, chọn `main` và `/ (root)`, nhấn **Save**.
