# ÔnThi THPT AI — Hệ thống Ôn tập & Thi thử TN THPT chuẩn GDPT 2018

Dự án web tĩnh (HTML/CSS/JS + KaTeX chuẩn Toán Việt Nam) gồm 2 phần chính: **Chuyên đề ôn tập** và **Đề thi tốt nghiệp** có giới hạn thời gian, tự động chấm điểm theo cấu trúc đề từ năm 2025 của Bộ GD&ĐT.

## Cấu trúc thư mục

```text
onthi-thpt-ai/
├── index.html          # Trang chủ
├── css/
│   └── styles.css      # CSS tùy chỉnh hiển thị KaTeX kiểu Việt Nam
├── data/
│   ├── topics.js       # 4 chuyên đề ôn tập (lý thuyết, 48 ví dụ, 52 bài tập)
│   └── exams.js        # Ngân hàng đề thi thử chuẩn cấu trúc 2025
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
