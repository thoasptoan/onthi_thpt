# ÔnThi THPT AI — Hệ thống Ôn tập & Thi thử TN THPT chuẩn GDPT 2018

Dự án web tĩnh (HTML/CSS/JS + KaTeX) hỗ trợ học sinh ôn tập theo chuyên đề và thi thử TN THPT có giới hạn thời gian, tự động chấm điểm theo cấu trúc đề từ năm 2025 của Bộ GD&ĐT.

## Cấu trúc thư mục

```text
onthi-thpt-ai/
├── index.html          # Trang chủ (khung giao diện)
├── css/
│   └── styles.css      # CSS tùy chỉnh hiển thị KaTeX & giao diện
├── data/
│   ├── topics.js       # 4 chuyên đề ôn tập (lý thuyết, 48 ví dụ, 52 bài tập)
│   └── exams.js        # Ngân hàng đề thi thử (3 phần chuẩn 2025) & Prompt AI
├── js/
│   ├── utils.js        # Hàm tiện ích (KaTeX, modal, toast, copy, lưu trữ)
│   └── app.js          # Logic điều hướng, phòng thi, đồng hồ & chấm điểm
└── README.md
```

## Cách triển khai lên GitHub Pages

1. Giải nén thư mục `onthi-thpt-ai`.
2. Tạo kho lưu trữ mới (**Public**) trên [github.com](https://github.com).
3. Tải toàn bộ các file và thư mục bên trong `onthi-thpt-ai/` (gồm `index.html`, `css/`, `data/`, `js/`) lên thư mục gốc của kho lưu trữ.
4. Vào **Settings → Pages → Branch**, chọn `main` và `/ (root)`, nhấn **Save**.
5. Sau 1–2 phút, truy cập đường link GitHub Pages để sử dụng.

## Cách thêm chuyên đề hoặc đề thi mới bằng AI

- **Thêm đề thi mới**: Mở file `data/exams.js` và dán đối tượng JSON đề thi mới vào cuối mảng `DEFAULT_EXAMS`.
- **Thêm chuyên đề mới**: Mở file `data/topics.js` và thêm phần tử mới vào mảng `TOPICS_DATA`.
- Mọi công thức toán/lý/hóa sử dụng cú pháp LaTeX đặt trong `$ ... $` (cùng dòng) hoặc `$$ ... $$` (riêng dòng) để KaTeX tự động hiển thị.
