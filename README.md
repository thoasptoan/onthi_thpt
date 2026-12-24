# ÔnThi THPT AI — Hệ thống Ôn tập & Thi thử TN THPT chuẩn GDPT 2018

Dự án web tĩnh (HTML/CSS/JS + KaTeX chuẩn Toán Việt Nam) gồm 2 phần chính: **Chuyên đề ôn tập** (4 chuyên đề, 48 ví dụ, 52 bài tập) và **Đề thi tốt nghiệp** (có Đề chính thức TN THPT 2026 Mã đề 0101 kèm hình vẽ minh họa, bảng biến thiên, bảng số liệu và lời giải chi tiết).

## Cấu trúc thư mục

```text
onthi-thpt-ai/
├── index.html          # Trang chủ
├── css/
│   └── styles.css      # CSS tùy chỉnh hiển thị KaTeX kiểu Việt Nam
├── data/
│   ├── topics.js       # 4 chuyên đề ôn tập
│   └── exams.js        # Ngân hàng đề thi (gồm Đề chính thức 2026 Mã 0101)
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
