# ÔnThi THPT AI — Hệ thống Ôn tập & Thi thử TN THPT chuẩn GDPT 2018

Dự án web tĩnh (HTML/CSS/JS + KaTeX chuẩn Toán Việt Nam) gồm 2 phần chính:
- **Chuyên đề ôn tập (12 chuyên đề xuyên suốt Lớp 10, 11, 12)**: 4 chuyên đề Lớp 12 (Chuyên đề 2 Tích phân có 11 hình vẽ SVG vận dụng 2025–2026; Chuyên đề 4 Xác suất bổ sung 8 ví dụ & 8 bài tập nâng cao dấu hiệu chia hết), 4 chuyên đề Lớp 11 và 4 chuyên đề Lớp 10 (101 ví dụ minh họa và 114 bài tập luyện tập có lời giải chi tiết).
- **Đề thi tốt nghiệp**: Đề chính thức TN THPT 2026 Lần 2 (Mã đề 0110), Đề chính thức TN THPT 2026 (Mã đề 0101) và 2 đề luyện tập chuẩn 2025 có đồng hồ đếm ngược, tự động chấm điểm và lời giải chi tiết.

## Cấu trúc thư mục

```text
onthi-thpt-ai/
├── index.html          # Trang chủ
├── css/
│   └── styles.css      # CSS tùy chỉnh hiển thị KaTeX kiểu Việt Nam
├── data/
│   ├── topics.js       # 12 chuyên đề ôn tập Lớp 10 - 11 - 12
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
