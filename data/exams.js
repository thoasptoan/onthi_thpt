// =========================================================================
// 2. NGÂN HÀNG ĐỀ THI THỬ TN THPT (CHUẨN CẤU TRÚC TỪ 2025 - LATEX/KATEX)
// =========================================================================
const DEFAULT_EXAMS = [
  {
    "id": "exam-2026-l2-0110",
    "title": "Đề chính thức Kỳ thi TN THPT năm 2026 — Lần 2 — Môn Toán (Mã đề 0110)",
    "subject": "Toán học",
    "durationMinutes": 90,
    "badge": "Đề chính thức 2026 Lần 2 • Mã 0110",
    "description": "Đề thi chính thức Kỳ thi TN THPT năm 2026 - Lần 2 của Bộ GD&ĐT (Mã đề 0110, 90 phút) gồm đủ 3 phần: 12 câu TN nhiều lựa chọn, 4 câu Đúng/Sai và 6 câu trả lời ngắn, kèm đáp án chính thức và lời giải chi tiết.",
    "scoring": {
      "part1PerQ": 0.25,
      "part2Scale": [
        0,
        0.1,
        0.25,
        0.5,
        1.0
      ],
      "part3PerQ": 0.5
    },
    "part1": [
      {
        "id": "e26l2-q1",
        "question": "Phương trình $\\sin x = 0$ có tập nghiệm là",
        "options": [
          "$S = \\left\\{-\\dfrac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb{Z}\\right\\}$.",
          "$S = \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$.",
          "$S = \\{k2\\pi \\mid k \\in \\mathbb{Z}\\}$.",
          "$S = \\left\\{\\dfrac{\\pi}{2} + k2\\pi \\mid k \\in \\mathbb{Z}\\right\\}$."
        ],
        "answer": 1,
        "explanation": "Phương trình $\\sin x = 0 \\Leftrightarrow x = k\\pi \\ (k \\in \\mathbb{Z})$.<br>Tập nghiệm là $S = \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$. Chọn <b>B</b>."
      },
      {
        "id": "e26l2-q2",
        "question": "Sau khi khảo sát về mức lương khởi điểm (đơn vị: triệu đồng) của $20$ công nhân, người ta thu được mẫu số liệu ghép nhóm như sau. Khoảng biến thiên của mẫu số liệu ghép nhóm đó bằng",
        "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"w-full max-w-xl mx-auto border-collapse border border-slate-300 text-xs sm:text-sm text-center bg-white\">\n    <tbody>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <td class=\"border border-slate-300 px-2.5 py-2 text-left\">Mức lương</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[5; 6)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[6; 7)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[7; 8)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[8; 9)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[9; 10)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[10; 11)$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-300 px-2.5 py-2 font-semibold text-left bg-slate-50\">Tần số</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$4$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$5$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$5$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$3$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$2$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$1$</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
        "options": [
          "$6$.",
          "$1$.",
          "$7{,}35$.",
          "$1{,}42$."
        ],
        "answer": 0,
        "explanation": "Khoảng biến thiên của mẫu số liệu ghép nhóm là hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên:<br>$R = 11 - 5 = 6$. Chọn <b>A</b>."
      },
      {
        "id": "e26l2-q3",
        "question": "Trong không gian với hệ tọa độ $Oxyz$, phương trình của đường thẳng đi qua điểm $A(1; 3; -5)$ và có một vectơ chỉ phương $\\vec{u} = (2; -1; 3)$ là",
        "options": [
          "$\\dfrac{x - 1}{2} = \\dfrac{y + 3}{-1} = \\dfrac{z - 5}{3}$.",
          "$\\dfrac{x - 1}{2} = \\dfrac{y + 3}{-1} = \\dfrac{z + 5}{3}$.",
          "$\\dfrac{x - 1}{2} = \\dfrac{y - 3}{-1} = \\dfrac{z + 5}{3}$.",
          "$\\dfrac{x - 1}{2} = \\dfrac{y - 3}{-1} = \\dfrac{z - 5}{3}$."
        ],
        "answer": 2,
        "explanation": "Đường thẳng đi qua $A(1; 3; -5)$ và có VTCP $\\vec{u} = (2; -1; 3)$ có phương trình chính tắc:<br>$\\dfrac{x - 1}{2} = \\dfrac{y - 3}{-1} = \\dfrac{z + 5}{3}$. Chọn <b>C</b>."
      },
      {
        "id": "e26l2-q4",
        "question": "Cho hàm số $f(x)$ liên tục trên $\\mathbb{R}$ có một nguyên hàm là $F(x)$ thỏa mãn $F(1) = 3, F(2) = 9$. Phát biểu nào sau đây là đúng?",
        "options": [
          "$\\displaystyle\\int_1^2 f(x)\\,dx = 12$.",
          "$\\displaystyle\\int_1^2 f(x)\\,dx = 3$.",
          "$\\displaystyle\\int_1^2 f(x)\\,dx = 6$.",
          "$\\displaystyle\\int_1^2 f(x)\\,dx = 27$."
        ],
        "answer": 2,
        "explanation": "Áp dụng công thức Newton - Leibniz:<br>$\\displaystyle\\int_1^2 f(x)\\,dx = F(2) - F(1) = 9 - 3 = 6$. Chọn <b>C</b>."
      },
      {
        "id": "e26l2-q5",
        "question": "Cho hàm số $y = f(x) = \\dfrac{ax + 4}{3x + 1}$ (với $a > 12$). Đạo hàm của hàm số đã cho là",
        "options": [
          "$y' = \\dfrac{-a - 12}{(3x + 1)^2}$.",
          "$y' = \\dfrac{a - 12}{(3x + 1)^2}$.",
          "$y' = \\dfrac{a + 12}{(3x + 1)^2}$.",
          "$y' = \\dfrac{12 - a}{(3x + 1)^2}$."
        ],
        "answer": 1,
        "explanation": "Áp dụng công thức $\\left(\\dfrac{ax + b}{cx + d}\\right)' = \\dfrac{ad - bc}{(cx + d)^2}$:<br>$y' = \\dfrac{a\\cdot 1 - 4\\cdot 3}{(3x + 1)^2} = \\dfrac{a - 12}{(3x + 1)^2}$. Chọn <b>B</b>."
      },
      {
        "id": "e26l2-q6",
        "question": "Cho hàm số $f(x) = ax + b$ ($a, b \\in \\mathbb{R}, a \\neq 0$). Phát biểu nào sau đây là đúng?",
        "options": [
          "$\\displaystyle\\int 7f(x)\\,dx = 7 + \\displaystyle\\int f(x)\\,dx$.",
          "$\\displaystyle\\int 7f(x)\\,dx = 7\\displaystyle\\int f(x)\\,dx$.",
          "$\\displaystyle\\int 7f(x)\\,dx = 7 - \\displaystyle\\int f(x)\\,dx$.",
          "$\\displaystyle\\int 7f(x)\\,dx = -7\\displaystyle\\int f(x)\\,dx$."
        ],
        "answer": 1,
        "explanation": "Theo tính chất cơ bản của nguyên hàm, với hằng số $k \\neq 0$: $\\displaystyle\\int k f(x)\\,dx = k\\displaystyle\\int f(x)\\,dx$.<br>Do đó $\\displaystyle\\int 7f(x)\\,dx = 7\\displaystyle\\int f(x)\\,dx$. Chọn <b>B</b>."
      },
      {
        "id": "e26l2-q7",
        "question": "Cho hàm số bậc ba $y = f(x)$ có bảng biến thiên trên đoạn $[-1; 2]$ như sau. Giá trị lớn nhất của hàm số đã cho trên đoạn $[-1; 2]$ bằng",
        "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"mx-auto border-collapse border border-slate-400 text-sm bg-white min-w-[340px]\">\n    <tbody>\n      <tr>\n        <td class=\"border border-slate-400 px-3 py-1.5 font-semibold text-center bg-slate-50\">$x$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center\">$-1$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5\"></td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center\">$0$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5\"></td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center\">$1$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5\"></td>\n        <td class=\"border-t border-b border-r border-slate-400 px-3 py-1.5 text-center\">$2$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-400 px-3 py-1.5 font-semibold text-center bg-slate-50\">$f'(x)$</td>\n        <td class=\"border-t border-b border-slate-400\"></td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center font-bold\">$+$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center\">$0$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center font-bold\">$-$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center\">$0$</td>\n        <td class=\"border-t border-b border-slate-400 px-3 py-1.5 text-center font-bold\">$+$</td>\n        <td class=\"border-t border-b border-r border-slate-400\"></td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-400 px-3 py-4 font-semibold text-center bg-slate-50\">$f(x)$</td>\n        <td class=\"border-b border-slate-400 px-2 py-2 align-bottom text-center\">$-4$</td>\n        <td class=\"border-b border-slate-400 px-2 py-2 text-center text-indigo-600 font-bold text-lg\">↗</td>\n        <td class=\"border-b border-slate-400 px-2 py-2 align-top text-center\">$1$</td>\n        <td class=\"border-b border-slate-400 px-2 py-2 text-center text-rose-600 font-bold text-lg\">↘</td>\n        <td class=\"border-b border-slate-400 px-2 py-2 align-bottom text-center\">$0$</td>\n        <td class=\"border-b border-slate-400 px-2 py-2 text-center text-indigo-600 font-bold text-lg\">↗</td>\n        <td class=\"border-b border-r border-slate-400 px-2 py-2 align-top text-center\">$5$</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
        "options": [
          "$1$.",
          "$5$.",
          "$0$.",
          "$-4$."
        ],
        "answer": 1,
        "explanation": "Quan sát bảng biến thiên trên $[-1; 2]$: $f(-1) = -4;\\ f(0) = 1;\\ f(1) = 0;\\ f(2) = 5$.<br>Vậy giá trị lớn nhất của hàm số trên $[-1; 2]$ là $5$ (đạt tại $x = 2$). Chọn <b>B</b>."
      },
      {
        "id": "e26l2-q8",
        "question": "Sau khi khảo sát tổng số giờ xem truyền hình (đơn vị: giờ) của $100$ gia đình trong hai ngày nghỉ cuối tuần, người ta thu được mẫu số liệu ghép nhóm như sau. Giá trị trung bình của mẫu số liệu ghép nhóm đó bằng (làm tròn kết quả đến hàng phần mười)",
        "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"w-full max-w-xl mx-auto border-collapse border border-slate-300 text-xs sm:text-sm text-center bg-white\">\n    <tbody>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <td class=\"border border-slate-300 px-2.5 py-2 text-left\">Số giờ xem truyền hình</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[0; 2)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[2; 4)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[4; 6)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[6; 8)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[8; 10)$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-300 px-2.5 py-2 font-semibold text-left bg-slate-50\">Tần số</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$20$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$35$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$30$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$10$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$5$</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
        "options": [
          "$3{,}9$.",
          "$4{,}6$.",
          "$2{,}1$.",
          "$10$."
        ],
        "answer": 0,
        "explanation": "Giá trị đại diện của các nhóm lần lượt là $c_1 = 1;\\ c_2 = 3;\\ c_3 = 5;\\ c_4 = 7;\\ c_5 = 9$.<br>Giá trị trung bình: $\\bar{x} = \\dfrac{1\\cdot 20 + 3\\cdot 35 + 5\\cdot 30 + 7\\cdot 10 + 9\\cdot 5}{100} = \\dfrac{390}{100} = 3{,}9$. Chọn <b>A</b>."
      },
      {
        "id": "e26l2-q9",
        "question": "Cho hình hộp $ABCD.A'B'C'D'$ (xem hình minh họa bên dưới). Vectơ nào sau đây cùng phương với vectơ $\\overrightarrow{A'D'}$?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 260 170\" class=\"w-56 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\">\n    <!-- Hidden edges -->\n    <line x1=\"78\" y1=\"122\" x2=\"188\" y2=\"122\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"78\" y1=\"122\" x2=\"46\" y2=\"148\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"78\" y1=\"122\" x2=\"94\" y2=\"38\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <!-- Visible edges -->\n    <polygon points=\"62,64 172,64 156,148 46,148\"/>\n    <polyline points=\"62,64 94,38 204,38 172,64\"/>\n    <polyline points=\"204,38 188,122 156,148\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\">\n      <text x=\"86\" y=\"31\">A'</text>\n      <text x=\"206\" y=\"34\">D'</text>\n      <text x=\"42\" y=\"66\">B'</text>\n      <text x=\"176\" y=\"68\">C'</text>\n      <text x=\"83\" y=\"116\">A</text>\n      <text x=\"193\" y=\"128\">D</text>\n      <text x=\"30\" y=\"160\">B</text>\n      <text x=\"158\" y=\"162\">C</text>\n    </g>\n  </svg>\n</div>",
        "options": [
          "$\\overrightarrow{BD}$.",
          "$\\overrightarrow{AB}$.",
          "$\\overrightarrow{AC}$.",
          "$\\overrightarrow{AD}$."
        ],
        "answer": 3,
        "explanation": "Trong hình hộp $ABCD.A'B'C'D'$, cạnh $A'D'$ song song và bằng cạnh $AD$. Do đó vectơ $\\overrightarrow{AD}$ cùng phương (và cùng hướng) với $\\overrightarrow{A'D'}$. Chọn <b>D</b>."
      },
      {
        "id": "e26l2-q10",
        "question": "Cho cấp số nhân $(u_n)$ có công bội $q$ với $u_1 = m$ và $u_2 = n$, trong đó $m > 2, n > 2m$. Phát biểu nào sau đây là đúng?",
        "options": [
          "$n = m\\cdot q$.",
          "$m = n + q$.",
          "$m = n\\cdot q$.",
          "$n = m + q$."
        ],
        "answer": 0,
        "explanation": "Theo định nghĩa cấp số nhân: $u_2 = u_1\\cdot q \\Rightarrow n = m\\cdot q$. Chọn <b>A</b>."
      },
      {
        "id": "e26l2-q11",
        "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA$ vuông góc với $(ABCD)$. Đường thẳng $BC$ vuông góc với mặt phẳng nào trong các mặt phẳng sau đây?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 240 185\" class=\"w-52 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\">\n    <!-- Hidden edges -->\n    <line x1=\"82\" y1=\"130\" x2=\"188\" y2=\"130\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"82\" y1=\"130\" x2=\"48\" y2=\"164\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"82\" y1=\"130\" x2=\"82\" y2=\"28\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"82\" y1=\"130\" x2=\"154\" y2=\"164\" stroke-dasharray=\"4 3\" class=\"text-slate-400\"/>\n    <line x1=\"48\" y1=\"164\" x2=\"188\" y2=\"130\" stroke-dasharray=\"4 3\" class=\"text-slate-400\"/>\n    <!-- Visible edges -->\n    <polyline points=\"48,164 154,164 188,130\"/>\n    <line x1=\"82\" y1=\"28\" x2=\"48\" y2=\"164\"/>\n    <line x1=\"82\" y1=\"28\" x2=\"154\" y2=\"164\"/>\n    <line x1=\"82\" y1=\"28\" x2=\"188\" y2=\"130\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\">\n      <text x=\"78\" y=\"21\">S</text>\n      <text x=\"68\" y=\"128\">A</text>\n      <text x=\"33\" y=\"172\">B</text>\n      <text x=\"157\" y=\"174\">C</text>\n      <text x=\"193\" y=\"134\">D</text>\n    </g>\n  </svg>\n</div>",
        "options": [
          "$(SCD)$.",
          "$(SAB)$.",
          "$(SBC)$.",
          "$(SBD)$."
        ],
        "answer": 1,
        "explanation": "Do $ABCD$ là hình vuông nên $BC \\perp AB$. Mặt khác $SA \\perp (ABCD) \\Rightarrow SA \\perp BC$.<br>Vì $BC \\perp AB$ và $BC \\perp SA$ (với $AB, SA \\subset (SAB)$ cắt nhau tại $A$) nên $BC \\perp (SAB)$. Chọn <b>B</b>."
      },
      {
        "id": "e26l2-q12",
        "question": "Nguyên hàm của hàm số $f(x) = 3x^2 - \\cos x$ là",
        "options": [
          "$x^3 + \\sin x + C$.",
          "$6x + \\sin x + C$.",
          "$6x - \\sin x + C$.",
          "$x^3 - \\sin x + C$."
        ],
        "answer": 3,
        "explanation": "Áp dụng bảng nguyên hàm cơ bản: $\\displaystyle\\int (3x^2 - \\cos x)\\,dx = x^3 - \\sin x + C$. Chọn <b>D</b>."
      }
    ],
    "part2": [
      {
        "id": "e26l2-p2-1",
        "question": "Cho hàm số $y = f(x) = x^3 - 6x^2 + 9x + 2$.",
        "items": [
          {
            "label": "a",
            "text": "Đạo hàm của hàm số đã cho là $f'(x) = 3x^2 - 12x + 9$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $f'(x) = 3x^2 - 12x + 9$."
          },
          {
            "label": "b",
            "text": "Phương trình $f'(x) = 0$ có tập nghiệm là $S = \\{1; 3\\}$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $f'(x) = 0 \\Leftrightarrow 3(x^2 - 4x + 3) = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$. Tập nghiệm $S = \\{1; 3\\}$."
          },
          {
            "label": "c",
            "text": "Hàm số đã cho đạt giá trị lớn nhất trên đoạn $[2; 4]$ tại $x = 2$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Trên $[2; 4]$ có $x = 3$ làm $f'(x) = 0$. Ta có $f(2) = 4;\\ f(3) = 2;\\ f(4) = 6$. Vậy $\\displaystyle\\max_{[2; 4]} f(x) = 6$ đạt tại $x = 4$, không phải $x = 2$."
          },
          {
            "label": "d",
            "text": "Gọi $x_1, x_2$ là hai điểm cực trị của hàm số $y = f(x)$. Khi đó, phương trình đường thẳng đi qua hai điểm $M_1(x_1; f(x_1))$ và $M_2(x_2; f(x_2))$ là $y = -2x + 1$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Hai điểm cực trị là $M_1(1; 6)$ và $M_2(3; 2)$. Đường thẳng $M_1M_2$ có hệ số góc $k = \\dfrac{2 - 6}{3 - 1} = -2$, phương trình là $y - 6 = -2(x - 1) \\Leftrightarrow y = -2x + 8$."
          }
        ]
      },
      {
        "id": "e26l2-p2-2",
        "question": "Người ta dùng một thiết bị bơm nước vào một bể không có nước. Tính từ lúc thiết bị bắt đầu hoạt động, tại thời điểm $t$ giờ ($0 \\leqslant t \\leqslant 8$), tốc độ bơm nước vào bể là $f(t)\\ \\text{(m}^3\\text{/giờ)}$. Biết đồ thị $y = f(t)$ là một phần đường parabol đi qua gốc tọa độ $O$ và hai điểm $A(2; 3), B(6; 3)$ (xem hình dưới).",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 320 170\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Axes -->\n    <line x1=\"35\" y1=\"140\" x2=\"295\" y2=\"140\" stroke=\"#334155\"/>\n    <line x1=\"55\" y1=\"155\" x2=\"55\" y2=\"16\" stroke=\"#334155\"/>\n    <!-- Parabola y = 2t - t^2/4 (scaled: t in [0,8] -> x = 55 + 26*t; y in [0,4] -> py = 140 - 25*y) -->\n    <!-- O(55,140), A(107,65), Vertex(159,40), B(211,65), End(263,140) -->\n    <path d=\"M 55,140 Q 159,-60 263,140\" stroke=\"#4f46e5\" stroke-width=\"2.2\"/>\n    <!-- Dashed guides for A(2,3) and B(6,3) -->\n    <line x1=\"55\" y1=\"65\" x2=\"211\" y2=\"65\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"107\" y1=\"65\" x2=\"107\" y2=\"140\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"211\" y1=\"65\" x2=\"211\" y2=\"140\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n    <circle cx=\"107\" cy=\"65\" r=\"3\" fill=\"#4f46e5\"/>\n    <circle cx=\"211\" cy=\"65\" r=\"3\" fill=\"#4f46e5\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"12\" font-family=\"Inter, sans-serif\">\n      <text x=\"62\" y=\"24\" font-style=\"italic\">y (m³/giờ)</text>\n      <text x=\"266\" y=\"156\" font-style=\"italic\">t (giờ)</text>\n      <text x=\"41\" y=\"154\" font-style=\"italic\">O</text>\n      <text x=\"40\" y=\"69\">3</text>\n      <text x=\"103\" y=\"156\">2</text>\n      <text x=\"207\" y=\"156\">6</text>\n      <text x=\"95\" y=\"56\" font-style=\"italic\" font-weight=\"bold\">A</text>\n      <text x=\"215\" y=\"56\" font-style=\"italic\" font-weight=\"bold\">B</text>\n      <text x=\"220\" y=\"88\" fill=\"#4f46e5\" font-style=\"italic\" font-weight=\"600\">y = f(t)</text>\n    </g>\n  </svg>\n</div>",
        "items": [
          {
            "label": "a",
            "text": "Với $0 \\leqslant t \\leqslant 8$ thì $f(t) = 3t - \\dfrac{t^2}{6}\\ \\text{(m}^3\\text{/giờ)}$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Đặt $f(t) = at^2 + bt + c$. Qua $O(0; 0) \\Rightarrow c = 0$; qua $A(2; 3) \\Rightarrow 4a + 2b = 3$; qua $B(6; 3) \\Rightarrow 36a + 6b = 3$. Giải hệ được $a = -\\dfrac{1}{4}, b = 2 \\Rightarrow f(t) = 2t - \\dfrac{t^2}{4}$."
          },
          {
            "label": "b",
            "text": "Tại thời điểm $t$ giờ ($0 \\leqslant t \\leqslant 8$) tính từ lúc thiết bị bắt đầu hoạt động, lượng nước trong bể là $V(t) = t^2 - \\dfrac{t^3}{12}\\ \\text{(m}^3\\text{)}$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $V(t) = \\displaystyle\\int_0^t \\left(2u - \\dfrac{u^2}{4}\\right)du = \\left.\\left(u^2 - \\dfrac{u^3}{12}\\right)\\right|_0^t = t^2 - \\dfrac{t^3}{12}\\ \\text{(m}^3\\text{)}$."
          },
          {
            "label": "c",
            "text": "Tại thời điểm thiết bị có tốc độ bơm nước vào bể là lớn nhất, lượng nước trong bể lớn hơn $10{,}7$ mét khối.",
            "answer": false,
            "explanation": "<b>SAI:</b> $f(t) = -\\dfrac{1}{4}(t - 4)^2 + 4$ đạt cực đại tại $t = 4$ giờ. Khi đó $V(4) = 4^2 - \\dfrac{4^3}{12} = \\dfrac{32}{3} \\approx 10{,}67\\ \\text{m}^3 < 10{,}7\\ \\text{m}^3$."
          },
          {
            "label": "d",
            "text": "Sau $\\dfrac{a}{b}$ giờ tính từ lúc bắt đầu hoạt động ($\\dfrac{a}{b}$ tối giản, $b > 0$), lượng nước trong bể là $13{,}824\\ \\text{m}^3$. Khi đó $a + b = 29$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $t^2 - \\dfrac{t^3}{12} = 13{,}824 \\Leftrightarrow t^3 - 12t^2 + 165{,}888 = 0 \\Leftrightarrow t = 4{,}8 = \\dfrac{24}{5}$ (giờ). Suy ra $a = 24, b = 5 \\Rightarrow a + b = 29$."
          }
        ]
      },
      {
        "id": "e26l2-p2-3",
        "question": "Trong không gian $Oxyz$ ($1$ đơn vị $= 10\\ \\text{m}$), một trạm thu phát sóng đặt tại $I(2; 1; 12)$ có bán kính phủ sóng $130\\ \\text{m}$. Vùng phủ sóng là tập hợp các điểm $P$ sao cho $IP \\leqslant 130\\ \\text{m}$. Mặt đất là mặt phẳng $(Oxy)$.",
        "items": [
          {
            "label": "a",
            "text": "Vùng phủ sóng của trạm thu phát là một phần của hình cầu giới hạn bởi mặt cầu $(S)$ có phương trình $(x - 2)^2 + (y - 1)^2 + (z - 12)^2 = 169$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Bán kính $R = 130\\ \\text{m} = 13$ đơn vị, tâm $I(2; 1; 12)$ nên mặt cầu $(S): (x - 2)^2 + (y - 1)^2 + (z - 12)^2 = 13^2 = 169$."
          },
          {
            "label": "b",
            "text": "Một người cầm điện thoại ở $M(3; 1; 0)$ chuyển động thẳng đều trên mặt đất với tốc độ $3{,}6\\ \\text{km/h}$. Tại giây thứ $40$ kể từ lúc xuất phát, người đó đã đi ra ngoài vùng phủ sóng.",
            "answer": false,
            "explanation": "<b>SAI:</b> Giao của $(S)$ với $(Oxy)$ là hình tròn tâm $H(2; 1; 0)$ bán kính $r = \\sqrt{13^2 - 12^2} = 5$ đơn vị $= 50\\ \\text{m}$.<br>Ta có $HM = 1$ đơn vị $= 10\\ \\text{m}$; vận tốc $v = 3{,}6\\ \\text{km/h} = 1\\ \\text{m/s}$, sau $40\\ \\text{s}$ đi được $40\\ \\text{m}$. Khoảng cách tối đa đến $H$ là $10 + 40 = 50\\ \\text{m} = r$ nên người này vẫn ở trong vùng phủ sóng."
          },
          {
            "label": "c",
            "text": "Khoảng cách ngắn nhất để một người cầm điện thoại ở $N(8; 9; 0)$ di chuyển trên mặt đất tới được vùng phủ sóng là $100\\ \\text{m}$.",
            "answer": false,
            "explanation": "<b>SAI:</b> $HN = \\sqrt{(8 - 2)^2 + (9 - 1)^2} = 10$ đơn vị $= 100\\ \\text{m}$. Khoảng cách ngắn nhất tới vùng phủ sóng là $d = HN - r = 100 - 50 = 50\\ \\text{m}$."
          },
          {
            "label": "d",
            "text": "Một người chuyển động thẳng đều trên mặt đất từ $A(6; 9; 0)$ đến $B(-4; b; 0)$ với tốc độ $3{,}6\\ \\text{km/h}$ sao cho khoảng thời gian thuộc vùng phủ sóng đúng bằng $60$ giây. Khi đó $b = \\dfrac{3}{2}$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Vận tốc $0{,}1$ đơn vị/s $\\Rightarrow$ dây cung trong vùng phủ sóng có độ dài $L = 60 \\cdot 0{,}1 = 6$ đơn vị.<br>Khoảng cách $d(H, AB) = \\sqrt{r^2 - (L/2)^2} = \\sqrt{5^2 - 3^2} = 4$.<br>Đường thẳng $AB$ có phương trình $(b - 9)x + 10y - 6b - 36 = 0$. Giải $d(H, AB) = \\dfrac{4|b + 11|}{\\sqrt{(b - 9)^2 + 100}} = 4 \\Leftrightarrow (b + 11)^2 = b^2 - 18b + 181 \\Leftrightarrow 40b = 60 \\Leftrightarrow b = \\dfrac{3}{2}$."
          }
        ]
      },
      {
        "id": "e26l2-p2-4",
        "question": "Một trường đại học trao hai loại học bổng $A$ và $B$ (một sinh viên có thể nhận cả hai). Trong số sinh viên nhận học bổng $A$ có $12\\%$ nhận học bổng $B$; trong số sinh viên không nhận học bổng $A$ có $10\\%$ nhận học bổng $B$. Toàn trường có $10{,}2\\%$ sinh viên nhận học bổng $B$. Chọn ngẫu nhiên một sinh viên.",
        "items": [
          {
            "label": "a",
            "text": "Xác suất để sinh viên đó không được trao học bổng loại $B$ là $0{,}898$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $P(\\overline{B}) = 1 - P(B) = 1 - 0{,}102 = 0{,}898$."
          },
          {
            "label": "b",
            "text": "Xác suất để sinh viên đó không được trao học bổng loại $B$, biết sinh viên đó không được trao học bổng loại $A$, là $0{,}88$.",
            "answer": false,
            "explanation": "<b>SAI:</b> $P(\\overline{B}|\\overline{A}) = 1 - P(B|\\overline{A}) = 1 - 0{,}10 = 0{,}90$."
          },
          {
            "label": "c",
            "text": "Xác suất để sinh viên đó không được trao học bổng loại $A$ là $0{,}89$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Theo công thức xác suất toàn phần: $0{,}102 = 0{,}12 P(A) + 0{,}10[1 - P(A)] \\Rightarrow 0{,}02 P(A) = 0{,}002 \\Rightarrow P(A) = 0{,}1$. Do đó $P(\\overline{A}) = 1 - 0{,}1 = 0{,}90$."
          },
          {
            "label": "d",
            "text": "Xác suất để sinh viên đó không được trao học bổng loại $A$, biết sinh viên đó không được trao học bổng loại $B$, lớn hơn $0{,}9$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Theo công thức Bayes: $P(\\overline{A}|\\overline{B}) = \\dfrac{P(\\overline{A})\\cdot P(\\overline{B}|\\overline{A})}{P(\\overline{B})} = \\dfrac{0{,}9 \\cdot 0{,}9}{0{,}898} = \\dfrac{0{,}81}{0{,}898} \\approx 0{,}902 > 0{,}9$."
          }
        ]
      }
    ],
    "part3": [
      {
        "id": "e26l2-p3-1",
        "question": "Cho bảng $6 \\times 6$ gồm $36$ ô vuông đơn vị và $8$ quân cờ đôi một khác nhau. Xếp ngẫu nhiên $8$ quân cờ vào $36$ ô sao cho mỗi ô có nhiều nhất một quân cờ. Gọi $P$ là xác suất để cách xếp thỏa mãn đồng thời: mỗi hàng có ít nhất $1$ quân cờ; mỗi cột có ít nhất $1$ quân cờ; và mỗi quân cờ phải cùng hàng với đúng $1$ quân cờ khác hoặc cùng cột với đúng $1$ quân cờ khác. Giá trị của $9^4 P$ bằng bao nhiêu (làm tròn kết quả cuối cùng đến hàng phần trăm)?",
        "answer": "1.76",
        "explanation": "Xếp $8$ quân cờ vào $6$ hàng và $6$ cột sao cho mỗi hàng/cột có ít nhất $1$ quân thì phân bố số quân trên các hàng và các cột đều phải có dạng $(2; 2; 1; 1; 1; 1)$.<br>Để mỗi quân cờ cùng hàng với đúng $1$ quân khác hoặc cùng cột với đúng $1$ quân khác:<br>• $4$ quân ở $4$ hàng đơn bắt buộc nằm trên $2$ cột đôi.<br>• $4$ quân ở $2$ hàng đôi bắt buộc nằm trên $4$ cột đơn.<br>Số cách chọn $8$ ô thỏa mãn: $N = C_6^2 \\cdot C_6^2 \\cdot C_4^2 \\cdot C_4^2 = 15 \\cdot 15 \\cdot 6 \\cdot 6 = 8\\,100$.<br>Tổng số cách chọn $8$ ô bất kì: $C_{36}^8 = 30\\,260\\,340$.<br>Xác suất $P = \\dfrac{8\\,100}{30\\,260\\,340} \\Rightarrow 9^4 P = 6\\,561 \\cdot \\dfrac{8\\,100}{30\\,260\\,340} \\approx 1{,}76$."
      },
      {
        "id": "e26l2-p3-2",
        "question": "Công ty vận tải nhận đơn hàng vận chuyển ít nhất $23$ tấn hàng $A$, ít nhất $59$ tấn hàng $B$ và không quá $139$ tấn hàng $C$ bằng hai loại xe $X$ và $Y$. Xe $X$ chở $12$ tấn $A$, $6$ tấn $B$, $18$ tấn $C$ với chi phí $37$ triệu đồng/xe; xe $Y$ chở $2$ tấn $A$, $20$ tấn $B$, $22$ tấn $C$ với chi phí $45$ triệu đồng/xe. Gọi $T$ (triệu đồng) là chi phí nhỏ nhất để hoàn thành đơn hàng. Giá trị của $10T$ bằng bao nhiêu?",
        "answer": "2090",
        "explanation": "Gọi $x, y \\in \\mathbb{N}$ là số xe loại $X$ và loại $Y$. Ta có hệ ràng buộc:<br>$$\\begin{cases} 12x + 2y \\geqslant 23 \\\\ 6x + 20y \\geqslant 59 \\\\ 18x + 22y \\leqslant 139 \\end{cases}$$<br>Chi phí cần tối thiểu hóa: $T(x, y) = 37x + 45y$ (triệu đồng).<br>• Với $x = 2$: hệ cho $20y \\geqslant 47$ và $22y \\leqslant 103 \\Rightarrow y \\in \\{3; 4\\}$. Tại $(2; 3)$: $T = 37(2) + 45(3) = 209$ triệu đồng.<br>• Với $x \\in \\{3; 4; 5\\}$ hoặc $x \\leqslant 1$, kiểm tra các cặp nguyên thỏa mãn đều cho $T > 209$.<br>Vậy $T_{\\min} = 209 \\Rightarrow 10T = 2090$."
      },
      {
        "id": "e26l2-p3-3",
        "question": "Trên mặt phẳng $Oxy$ ($1$ đơn vị $= 1\\ \\text{cm}$), gọi $(H)$ là hình phẳng được tô đậm giới hạn bởi đường elip $\\dfrac{x^2}{256} + \\dfrac{y^2}{48} = 1$ và đường tròn tâm $O$ bán kính $10$ (xem hình dưới). Thể tích khối tròn xoay tạo thành khi quay $(H)$ quanh trục hoành bằng bao nhiêu xăng-ti-mét khối (làm tròn đến hàng đơn vị)?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 360 155\" class=\"w-80 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Shaded region (H) between upper circle (r=10 -> 90px) and upper ellipse (a=16 -> 144px, b=sqrt(48)~6.93 -> 62.4px) -->\n    <!-- Intersections at x = +-8 -> +-72px, y = 6 -> 54px above baseline y=125 => (108,71) and (252,71) -->\n    <path d=\"M 108,71 A 90,90 0 0 1 252,71 A 144,62.4 0 0 0 108,71 Z\" fill=\"#cbd5e1\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"20\" y1=\"125\" x2=\"345\" y2=\"125\" stroke=\"#334155\"/>\n    <line x1=\"180\" y1=\"145\" x2=\"180\" y2=\"12\" stroke=\"#334155\"/>\n    <!-- Upper Circle r=90 -->\n    <path d=\"M 90,125 A 90,90 0 0 1 270,125\" stroke=\"#0f172a\" stroke-width=\"1.7\"/>\n    <!-- Upper Ellipse rx=144, ry=62.4 -->\n    <path d=\"M 36,125 A 144,62.4 0 0 1 324,125\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"12\" font-family=\"Inter, sans-serif\">\n      <text x=\"186\" y=\"20\" font-style=\"italic\">y</text>\n      <text x=\"342\" y=\"120\" font-style=\"italic\">x</text>\n      <text x=\"167\" y=\"140\" font-style=\"italic\">O</text>\n      <text x=\"148\" y=\"54\" font-weight=\"bold\">(H)</text>\n    </g>\n  </svg>\n</div>",
        "answer": "1743",
        "explanation": "Phương trình nửa trên elip: $y^2 = 48\\left(1 - \\dfrac{x^2}{256}\\right) = 48 - \\dfrac{3}{16}x^2$.<br>Phương trình nửa trên đường tròn: $y^2 = 100 - x^2$.<br>Hoành độ giao điểm: $100 - x^2 = 48 - \\dfrac{3}{16}x^2 \\Leftrightarrow \\dfrac{13}{16}x^2 = 52 \\Leftrightarrow x^2 = 64 \\Leftrightarrow x = \\pm 8$.<br>Thể tích khối tròn xoay khi quay $(H)$ quanh $Ox$:<br>$$V = \\pi \\int_{-8}^8 \\left[(100 - x^2) - \\left(48 - \\dfrac{3}{16}x^2\\right)\\right]dx = 2\\pi \\int_0^8 \\left(52 - \\dfrac{13}{16}x^2\\right)dx$$<br>$$V = 2\\pi \\left.\\left(52x - \\dfrac{13}{48}x^3\\right)\\right|_0^8 = 2\\pi\\left(416 - \\dfrac{416}{3}\\right) = \\dfrac{1664\\pi}{3} \\approx 1742{,}54\\ \\text{cm}^3$$<br>Làm tròn đến hàng đơn vị được $1743$."
      },
      {
        "id": "e26l2-p3-4",
        "question": "Cho bảng $5 \\times 5$ gồm $25$ ô vuông đơn vị và $4$ màu. Tô mỗi ô bằng một trong bốn màu sao cho hai ô bất kì có chung đỉnh hoặc chung cạnh thì khác màu. Gọi $S$ là số cách tô màu bảng phân biệt thỏa mãn điều kiện trên. Giá trị của $9S$ bằng bao nhiêu?",
        "answer": "3240",
        "explanation": "Mỗi khối $2 \\times 2$ gồm $4$ ô đôi một chung cạnh hoặc chung đỉnh nên bắt buộc tô đủ $4$ màu đôi một khác nhau. Từ đó suy ra có $2$ dạng cấu trúc tô màu thỏa mãn cho bảng $5 \\times 5$:<br>• Dạng 1 (Theo cột): Các cột lẻ dùng tập $A$ ($2$ màu), các cột chẵn dùng tập $B$ ($2$ màu còn lại). Có $C_4^2 = 6$ cách chọn tập $A$, mỗi cột trong $5$ cột có $2$ cách tô xen kẽ $\\Rightarrow 6 \\cdot 2^5 = 192$ cách.<br>• Dạng 2 (Theo hàng): Tương tự có $6 \\cdot 2^5 = 192$ cách.<br>• Số cách trùng giữa $2$ dạng (màu xác định hoàn toàn theo tính chẵn lẻ của hàng và cột): $4! = 24$ cách.<br>Vậy $S = 192 + 192 - 24 = 360 \\Rightarrow 9S = 9 \\cdot 360 = 3240$."
      },
      {
        "id": "e26l2-p3-5",
        "question": "Một doanh nghiệp dự kiến sản xuất không quá $2\\,000$ sản phẩm. Doanh thu khi sản xuất $x$ sản phẩm ($x \\in \\mathbb{N};\\ 0 \\leqslant x \\leqslant 2000$) là $R(x) = 16x - 0{,}005x^2$ (triệu đồng), thuế phải nộp bằng $5\\%$ doanh thu và chi phí sản xuất mỗi sản phẩm là $4$ triệu đồng. Doanh nghiệp phải sản xuất bao nhiêu sản phẩm để thu được lợi nhuận lớn nhất?",
        "answer": "1179",
        "explanation": "Doanh thu sau thuế: $R_{\\text{sau thuế}}(x) = 0{,}95\\cdot R(x) = 15{,}2x - 0{,}00475x^2$.<br>Hàm lợi nhuận: $L(x) = R_{\\text{sau thuế}}(x) - 4x = -0{,}00475x^2 + 11{,}2x$.<br>Hàm bậc hai đạt cực đại tại đỉnh $x_0 = \\dfrac{11{,}2}{2\\cdot 0{,}00475} = \\dfrac{22\\,400}{19} \\approx 1178{,}95$.<br>Vì $x \\in \\mathbb{N}$ và $|1179 - x_0| = \\dfrac{1}{19} < |1178 - x_0| = \\dfrac{18}{19}$ nên sản xuất $1179$ sản phẩm cho lợi nhuận lớn nhất."
      },
      {
        "id": "e26l2-p3-6",
        "question": "Cho tứ diện $ABCD$ có $AB = CD = 20\\sqrt{5}$, $AC = BD = 50$, $AD = BC = 10\\sqrt{13}$. Thể tích của khối tứ diện đã cho bằng bao nhiêu?",
        "answer": "8000",
        "explanation": "Tứ diện $ABCD$ có các cặp cạnh đối bằng nhau đôi một nên là tứ diện gần đều: $a^2 = 2000;\\ b^2 = 2500;\\ c^2 = 1300$.<br>Dựng hình hộp chữ nhật ngoại tiếp tứ diện có ba kích thước $x, y, z$ thỏa mãn:<br>$$\\begin{cases} x^2 + y^2 = 2000 \\\\ y^2 + z^2 = 2500 \\\\ z^2 + x^2 = 1300 \\end{cases} \\Rightarrow x^2 + y^2 + z^2 = \\dfrac{2000 + 2500 + 1300}{2} = 2900$$<br>Suy ra $x = \\sqrt{2900 - 2500} = 20;\\ y = \\sqrt{2900 - 1300} = 40;\\ z = \\sqrt{2900 - 2000} = 30$.<br>Thể tích khối tứ diện: $V = \\dfrac{1}{3}xyz = \\dfrac{1}{3}\\cdot 20 \\cdot 40 \\cdot 30 = 8000$."
      }
    ]
  },
  {
    "id": "exam-2026-0101",
    "title": "Đề chính thức Kỳ thi TN THPT năm 2026 — Môn Toán (Mã đề 0101)",
    "subject": "Toán học",
    "durationMinutes": 90,
    "badge": "Đề chính thức 2026 • Mã 0101",
    "description": "Đề thi chính thức của Bộ GD&ĐT (Mã đề 0101, 90 phút) gồm đầy đủ 3 phần: 12 câu trắc nghiệm nhiều lựa chọn, 4 câu Đúng/Sai và 6 câu trả lời ngắn, kèm lời giải chi tiết từng bước.",
    "scoring": {
      "part1PerQ": 0.25,
      "part2Scale": [
        0,
        0.1,
        0.25,
        0.5,
        1.0
      ],
      "part3PerQ": 0.5
    },
    "part1": [
      {
        "id": "e26-q1",
        "question": "Cho cấp số cộng $(u_n)$ có $u_1 = 5$ và công sai $d = -1$. Giá trị của $u_2$ bằng",
        "options": [
          "$4$.",
          "$-5$.",
          "$5$.",
          "$-4$."
        ],
        "answer": 0,
        "explanation": "Cấp số cộng $(u_n)$ có số hạng đầu $u_1 = 5$ và công sai $d = -1$.<br>Giá trị của $u_2$ được tính theo công thức: $u_2 = u_1 + d = 5 + (-1) = 4$. Chọn <b>A</b>."
      },
      {
        "id": "e26-q2",
        "question": "Cho các hàm số $y = f(x)$ và $y = g(x)$ có đạo hàm trên tập số thực $\\mathbb{R}$ thỏa mãn $f'(x) = x$ và $g'(x) = x^2$. Đạo hàm của hàm số $y = f(x) + g(x)$ là",
        "options": [
          "$3x$.",
          "$1 + x^2$.",
          "$x + x^2$.",
          "$1 + 2x$."
        ],
        "answer": 2,
        "explanation": "Đạo hàm của tổng hai hàm số bằng tổng các đạo hàm:<br>$y' = (f(x) + g(x))' = f'(x) + g'(x) = x + x^2$. Chọn <b>C</b>."
      },
      {
        "id": "e26-q3",
        "question": "Cho $\\displaystyle\\int f(x)\\,dx = \\sin x + C$. Phát biểu nào sau đây là đúng?",
        "options": [
          "$\\displaystyle\\int [3 + f(x)]\\,dx = 3x + \\cos x + C$.",
          "$\\displaystyle\\int [3 + f(x)]\\,dx = 3x + \\sin x + C$.",
          "$\\displaystyle\\int [3 + f(x)]\\,dx = 3x - \\cos x + C$.",
          "$\\displaystyle\\int [3 + f(x)]\\,dx = 3x - \\sin x + C$."
        ],
        "answer": 1,
        "explanation": "Ta có: $\\displaystyle\\int [3 + f(x)]\\,dx = \\displaystyle\\int 3\\,dx + \\displaystyle\\int f(x)\\,dx = 3x + \\sin x + C$. Chọn <b>B</b>."
      },
      {
        "id": "e26-q4",
        "question": "Nghiệm của phương trình $\\log_3(x - 1) = 1$ là",
        "options": [
          "$x = 2$.",
          "$x = 3$.",
          "$x = 5$.",
          "$x = 4$."
        ],
        "answer": 3,
        "explanation": "Điều kiện xác định: $x - 1 > 0 \\Leftrightarrow x > 1$.<br>Phương trình tương đương với: $x - 1 = 3^1 \\Leftrightarrow x = 4$ (thỏa mãn điều kiện). Chọn <b>D</b>."
      },
      {
        "id": "e26-q5",
        "question": "Trong không gian với hệ tọa độ $Oxyz$, cho hai điểm $A(1; 5; 1)$ và $B(3; 3; 1)$. Vectơ $\\overrightarrow{AB}$ có tọa độ là",
        "options": [
          "$(2; -2; 0)$.",
          "$(-2; 2; 0)$.",
          "$(4; 8; 2)$.",
          "$(2; 4; 1)$."
        ],
        "answer": 0,
        "explanation": "Tọa độ của vectơ $\\overrightarrow{AB}$ bằng tọa độ điểm $B$ trừ tọa độ điểm $A$:<br>$\\overrightarrow{AB} = (3 - 1; 3 - 5; 1 - 1) = (2; -2; 0)$. Chọn <b>A</b>."
      },
      {
        "id": "e26-q6",
        "question": "Cho hai biến cố độc lập $A$ và $B$ có xác suất thỏa mãn $P(A) = 0{,}5$ và $P(B) = 0{,}4$. Giá trị của $P(AB)$ bằng",
        "options": [
          "$0{,}8$.",
          "$0{,}1$.",
          "$0{,}9$.",
          "$0{,}2$."
        ],
        "answer": 3,
        "explanation": "Vì hai biến cố $A$ và $B$ độc lập nên áp dụng công thức nhân xác suất:<br>$P(AB) = P(A)\\cdot P(B) = 0{,}5 \\cdot 0{,}4 = 0{,}2$. Chọn <b>D</b>."
      },
      {
        "id": "e26-q7",
        "question": "Cho hình lập phương $ABCD.A'B'C'D'$ (xem hình dưới). Vectơ nào sau đây bằng vectơ $\\overrightarrow{AB}$?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 220 180\" class=\"w-48 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\">\n    <!-- Hidden edges -->\n    <line x1=\"70\" y1=\"125\" x2=\"70\" y2=\"35\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"70\" y1=\"125\" x2=\"175\" y2=\"125\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <line x1=\"70\" y1=\"125\" x2=\"35\" y2=\"155\" stroke-dasharray=\"4 3\" class=\"text-slate-500\"/>\n    <!-- Visible edges -->\n    <polygon points=\"35,65 140,65 140,155 35,155\"/>\n    <polyline points=\"35,65 70,35 175,35 140,65\"/>\n    <polyline points=\"175,35 175,125 140,155\"/>\n    <!-- Labels -->\n    <g fill=\"#0f172a\" stroke=\"none\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-size=\"14\" font-weight=\"bold\">\n      <text x=\"68\" y=\"28\">A'</text>\n      <text x=\"178\" y=\"32\">B'</text>\n      <text x=\"135\" y=\"58\">C'</text>\n      <text x=\"16\" y=\"65\">D'</text>\n      <text x=\"74\" y=\"120\">A</text>\n      <text x=\"180\" y=\"130\">B</text>\n      <text x=\"142\" y=\"168\">C</text>\n      <text x=\"20\" y=\"168\">D</text>\n    </g>\n  </svg>\n</div>",
        "options": [
          "$\\overrightarrow{AA'}$.",
          "$\\overrightarrow{D'C'}$.",
          "$\\overrightarrow{CD}$.",
          "$\\overrightarrow{AD}$."
        ],
        "answer": 1,
        "explanation": "Dựa vào hình lập phương $ABCD.A'B'C'D'$, các vectơ bằng vectơ $\\overrightarrow{AB}$ (cùng hướng và cùng độ dài) gồm: $\\overrightarrow{DC}$, $\\overrightarrow{A'B'}$ và $\\overrightarrow{D'C'}$. Do đó chọn $\\overrightarrow{D'C'}$ (<b>B</b>)."
      },
      {
        "id": "e26-q8",
        "question": "Cặp số nào sau đây là nghiệm của hệ bất phương trình $\\begin{cases} x + y - 3 < 0 \\\\ x - y + 1 > 0 \\end{cases}$?",
        "options": [
          "$(1; 0)$.",
          "$(0; 2)$.",
          "$(-1; 1)$.",
          "$(1; 2)$."
        ],
        "answer": 0,
        "explanation": "Thay cặp số $(1; 0)$ vào hệ bất phương trình:<br>$\\begin{cases} 1 + 0 - 3 = -2 < 0 \\\\ 1 - 0 + 1 = 2 > 0 \\end{cases}$ (Thỏa mãn). Chọn <b>A</b>."
      },
      {
        "id": "e26-q9",
        "question": "Hàm số $F(x) = 4x^3$ là một nguyên hàm của hàm số nào sau đây?",
        "options": [
          "$f_2(x) = 3x^2$.",
          "$f_3(x) = 12x^2$.",
          "$f_1(x) = x^4$.",
          "$f_4(x) = 4x^4$."
        ],
        "answer": 1,
        "explanation": "Hàm số $F(x) = 4x^3$ là một nguyên hàm của $f(x)$ nếu $F'(x) = f(x)$.<br>Ta có $F'(x) = (4x^3)' = 12x^2$, nên $F(x)$ là nguyên hàm của $f_3(x) = 12x^2$. Chọn <b>B</b>."
      },
      {
        "id": "e26-q10",
        "question": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ ($c \\neq 0, ad - bc \\neq 0$) có bảng biến thiên như hình dưới đây. Đường tiệm cận ngang của đồ thị hàm số đã cho có phương trình là",
        "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"mx-auto border-collapse border border-slate-400 text-sm bg-white\">\n    <tbody>\n      <tr>\n        <td class=\"border border-slate-400 px-3 py-1.5 font-semibold text-center bg-slate-50\">$x$</td>\n        <td class=\"border border-slate-400 px-3 py-1.5 text-left\">$-\\infty$</td>\n        <td class=\"border-t border-b border-slate-400 px-6 py-1.5 text-center\"></td>\n        <td class=\"border border-slate-400 px-2 py-1.5 text-center font-semibold\">$1$</td>\n        <td class=\"border-t border-b border-slate-400 px-6 py-1.5 text-center\"></td>\n        <td class=\"border border-slate-400 px-3 py-1.5 text-right\">$+\\infty$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-400 px-3 py-1.5 font-semibold text-center bg-slate-50\">$y'$</td>\n        <td colspan=\"2\" class=\"border border-slate-400 px-4 py-1.5 text-center font-bold\">$+$</td>\n        <td class=\"border border-slate-400 px-2 py-1.5 text-center font-bold text-slate-600\">||</td>\n        <td colspan=\"2\" class=\"border border-slate-400 px-4 py-1.5 text-center font-bold\">$+$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-400 px-3 py-4 font-semibold text-center bg-slate-50\">$y$</td>\n        <td colspan=\"2\" class=\"border border-slate-400 px-4 py-3 text-center\">\n          <div class=\"flex items-center justify-between gap-4 min-w-[110px]\">\n            <span class=\"self-end\">$-2$</span>\n            <span class=\"text-lg font-bold text-indigo-600\">↗</span>\n            <span class=\"self-start\">$+\\infty$</span>\n          </div>\n        </td>\n        <td class=\"border border-slate-400 px-2 py-3 text-center font-bold text-slate-600\">||</td>\n        <td colspan=\"2\" class=\"border border-slate-400 px-4 py-3 text-center\">\n          <div class=\"flex items-center justify-between gap-4 min-w-[110px]\">\n            <span class=\"self-end\">$-\\infty$</span>\n            <span class=\"text-lg font-bold text-indigo-600\">↗</span>\n            <span class=\"self-start\">$-2$</span>\n          </div>\n        </td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
        "options": [
          "$y = -2$.",
          "$x = -2$.",
          "$x = 1$.",
          "$y = 1$."
        ],
        "answer": 0,
        "explanation": "Dựa vào bảng biến thiên, ta thấy khi $x \\to -\\infty$ hoặc $x \\to +\\infty$ thì $y \\to -2$.<br>Do đó, đường tiệm cận ngang của đồ thị hàm số có phương trình là $y = -2$. Chọn <b>A</b>."
      },
      {
        "id": "e26-q11",
        "question": "Cho cấp số nhân $(u_n)$ có số hạng đầu $u_1$ và công bội $q$ với $u_1 \\neq 0, q > 1$. Số hạng $u_4$ là",
        "options": [
          "$u_4 = u_1\\cdot q^3$.",
          "$u_4 = u_1\\cdot q^4$.",
          "$u_4 = u_1 + 3q$.",
          "$u_4 = u_1 + 4q$."
        ],
        "answer": 0,
        "explanation": "Công thức tổng quát của cấp số nhân là $u_n = u_1\\cdot q^{n - 1}$.<br>Với $n = 4$, ta có $u_4 = u_1\\cdot q^3$. Chọn <b>A</b>."
      },
      {
        "id": "e26-q12",
        "question": "Khảo sát thời gian (đơn vị: phút) học trực tuyến trong một ngày của $42$ học sinh, người ta thu được mẫu số liệu ghép nhóm như sau. Trung vị của mẫu số liệu trên thuộc nhóm nào sau đây?",
        "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"w-full max-w-xl mx-auto border-collapse border border-slate-300 text-xs sm:text-sm text-center bg-white\">\n    <tbody>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <td class=\"border border-slate-300 px-2.5 py-2 text-left\">Thời gian học trực tuyến</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[10; 20)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[20; 30)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[30; 40)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[40; 50)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[50; 60)$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$[60; 70)$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-300 px-2.5 py-2 font-semibold text-left bg-slate-50\">Số học sinh</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$4$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$8$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$14$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$7$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$4$</td>\n        <td class=\"border border-slate-300 px-2 py-2\">$5$</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
        "options": [
          "$[30; 40)$.",
          "$[40; 50)$.",
          "$[60; 70)$.",
          "$[50; 60)$."
        ],
        "answer": 0,
        "explanation": "Tổng số học sinh là $n = 42$. Vị trí của trung vị là giá trị trung bình của số hạng thứ $21$ và thứ $22$ trong mẫu số liệu đã sắp xếp.<br>• Tần số tích lũy đến nhóm $[10; 20)$ là $4$.<br>• Tần số tích lũy đến nhóm $[20; 30)$ là $4 + 8 = 12$.<br>• Tần số tích lũy đến nhóm $[30; 40)$ là $12 + 14 = 26$.<br>Vì $12 < 21 \\leqslant 26$ và $12 < 22 \\leqslant 26$ nên trung vị thuộc nhóm $[30; 40)$. Chọn <b>A</b>."
      }
    ],
    "part2": [
      {
        "id": "e26-p2-1",
        "question": "Nhằm đưa ra cảnh báo sớm về tình trạng sức khỏe của cư dân, người ta sử dụng một ứng dụng trí tuệ nhân tạo để sàng lọc nguy cơ mắc bệnh dựa trên hồ sơ y tế được lưu trữ. Kết quả thử nghiệm trên $10\\,000$ người như sau: Có $1\\,000$ người nhận được cảnh báo (trong đó $700$ người có bệnh và $300$ người không có bệnh) và $9\\,000$ người không nhận được cảnh báo (trong đó $100$ người có bệnh và $8\\,900$ người không có bệnh). Chọn ngẫu nhiên một người trong số $10\\,000$ người nói trên.",
        "items": [
          {
            "label": "a",
            "text": "Xác suất để người đó không nhận được cảnh báo từ ứng dụng bằng $0{,}9$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Gọi $W$ là biến cố nhận cảnh báo, $D$ là biến cố có bệnh. Số người không nhận cảnh báo là $9\\,000$.<br>$P(\\overline{W}) = \\dfrac{9\\,000}{10\\,000} = 0{,}9$."
          },
          {
            "label": "b",
            "text": "Xác suất để người đó không có bệnh, biết rằng người đó không nhận được cảnh báo từ ứng dụng, lớn hơn $0{,}98$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Trong $9\\,000$ người không nhận cảnh báo có $8\\,900$ người không có bệnh:<br>$P(\\overline{D}|\\overline{W}) = \\dfrac{8\\,900}{9\\,000} = \\dfrac{89}{90} \\approx 0{,}9889 > 0{,}98$."
          },
          {
            "label": "c",
            "text": "Xác suất để người đó không có bệnh bằng $0{,}9$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Tổng số người không có bệnh là $300 + 8\\,900 = 9\\,200$.<br>$P(\\overline{D}) = \\dfrac{9\\,200}{10\\,000} = 0{,}92 \\neq 0{,}9$."
          },
          {
            "label": "d",
            "text": "Xác suất để người đó không nhận được cảnh báo từ ứng dụng, biết rằng người đó không có bệnh, nhỏ hơn $0{,}95$.",
            "answer": false,
            "explanation": "<b>SAI:</b> $P(\\overline{W}|\\overline{D}) = \\dfrac{8\\,900}{9\\,200} = \\dfrac{89}{92} \\approx 0{,}9674 > 0{,}95$."
          }
        ]
      },
      {
        "id": "e26-p2-2",
        "question": "Cho hàm số $f(x) = \\dfrac{1}{3}x^3 - 5x^2 + 9x + 8$.",
        "items": [
          {
            "label": "a",
            "text": "Hàm số đã cho có đạo hàm là $f'(x) = x^2 - 10x + 9$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Đạo hàm của hàm số là $f'(x) = x^2 - 10x + 9$."
          },
          {
            "label": "b",
            "text": "Phương trình $f'(x) = 0$ có tập nghiệm là $S = \\{1; 9\\}$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $f'(x) = 0 \\Leftrightarrow x^2 - 10x + 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 9$. Vậy $S = \\{1; 9\\}$."
          },
          {
            "label": "c",
            "text": "Hàm số đã cho nghịch biến trên khoảng $(1; 9)$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Với mọi $x \\in (1; 9)$, ta có $f'(x) = (x - 1)(x - 9) < 0$ nên hàm số nghịch biến trên $(1; 9)$."
          },
          {
            "label": "d",
            "text": "Giá trị cực tiểu của hàm số đã cho bằng $\\dfrac{37}{3}$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Hàm số đạt cực tiểu tại $x = 9$, giá trị cực tiểu là $f(9) = \\dfrac{1}{3}(9)^3 - 5(9)^2 + 9(9) + 8 = 243 - 405 + 81 + 8 = -73$. Còn $f(1) = \\dfrac{37}{3}$ là giá trị cực đại."
          }
        ]
      },
      {
        "id": "e26-p2-3",
        "question": "Một hệ thống pin năng lượng mặt trời gồm các tấm pin được kết nối với bộ lưu trữ điện. Gọi $F(t)$ là năng lượng điện ($\\text{kWh}$) lưu trữ được từ thời điểm $t = 0$ đến thời điểm $t$ ($0 \\leqslant t \\leqslant 12$, tính theo giờ), biết $F(0) = 0$. Tốc độ lưu trữ năng lượng điện ($\\text{kW}$) là $f(t) = F'(t) = -0{,}3t^2 + 3{,}6t$ với $0 \\leqslant t \\leqslant 12$.",
        "items": [
          {
            "label": "a",
            "text": "$F(t) = -0{,}1t^3 + 1{,}8t^2$ với $0 \\leqslant t \\leqslant 12$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $F(t) = \\displaystyle\\int (-0{,}3t^2 + 3{,}6t)\\,dt = -0{,}1t^3 + 1{,}8t^2 + C$. Vì $F(0) = 0 \\Rightarrow C = 0 \\Rightarrow F(t) = -0{,}1t^3 + 1{,}8t^2$."
          },
          {
            "label": "b",
            "text": "Năng lượng điện ($\\text{kWh}$) lưu trữ được kể từ thời điểm $t = a$ đến thời điểm $t = b$ ($0 \\leqslant a < b \\leqslant 12$) là $\\displaystyle\\int_a^b f(t)\\,dt$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Theo định lí cơ bản của tích phân, năng lượng tích lũy từ $t = a$ đến $t = b$ là $F(b) - F(a) = \\displaystyle\\int_a^b f(t)\\,dt$."
          },
          {
            "label": "c",
            "text": "Năng lượng điện lưu trữ được kể từ thời điểm $t = 1$ đến thời điểm $t = 4$ nhỏ hơn $20{,}6\\ \\text{kWh}$.",
            "answer": false,
            "explanation": "<b>SAI:</b> $\\Delta F = F(4) - F(1) = [-0{,}1(4)^3 + 1{,}8(4)^2] - [-0{,}1(1)^3 + 1{,}8(1)^2] = 22{,}4 - 1{,}7 = 20{,}7\\ \\text{kWh} > 20{,}6\\ \\text{kWh}$."
          },
          {
            "label": "d",
            "text": "Năng lượng điện lưu trữ được kể từ thời điểm $t = 1$ đến thời điểm $t = 7$ gấp hai lần năng lượng điện lưu trữ được kể từ thời điểm $t = 1$ đến thời điểm $t = 4$.",
            "answer": false,
            "explanation": "<b>SAI:</b> $F(7) - F(1) = [-0{,}1(7)^3 + 1{,}8(7)^2] - 1{,}7 = 53{,}9 - 1{,}7 = 52{,}2\\ \\text{kWh}$. Ta thấy $\\dfrac{52{,}2}{20{,}7} \\approx 2{,}52 \\neq 2$."
          }
        ]
      },
      {
        "id": "e26-p2-4",
        "question": "Trong không gian $Oxyz$ (một đơn vị dài trên các trục ứng với $10\\ \\text{m}$ trên thực tế), một mục tiêu ở gốc tọa độ $O$ có vành đai bảo vệ là đường tròn tâm $O$ bán kính $7$ đơn vị nằm trong mặt phẳng $(Oxy)$. Một máy bay không người lái bay theo đường thẳng từ $M(5; 10; 4)$ đến $N(14; -2; 4)$.",
        "items": [
          {
            "label": "a",
            "text": "$\\overrightarrow{MN} = (9; -12; 0)$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> $\\overrightarrow{MN} = (14 - 5; -2 - 10; 4 - 4) = (9; -12; 0)$."
          },
          {
            "label": "b",
            "text": "Phương trình tham số của đường thẳng $MN$ là $\\begin{cases} x = 5 + 3t \\\\ y = 10 - 4t \\\\ z = 0 \\end{cases}$ với $t \\in \\mathbb{R}$.",
            "answer": false,
            "explanation": "<b>SAI:</b> Đường thẳng $MN$ đi qua $M(5; 10; 4)$ và có VTCP $\\vec{u} = \\dfrac{1}{3}\\overrightarrow{MN} = (3; -4; 0)$ nên phương trình đúng phải có $z = 4$ (đề viết $z = 0$ là sai)."
          },
          {
            "label": "c",
            "text": "Trong quá trình bay từ $M$ đến $N$, khoảng cách ngắn nhất từ máy bay đến vành đai bảo vệ là $50\\ \\text{mét}$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Gọi $Q(5 + 3t; 10 - 4t; 4) \\in MN$ và hình chiếu lên $(Oxy)$ là $Q'(5 + 3t; 10 - 4t; 0)$.<br>$OQ' = \\sqrt{(5 + 3t)^2 + (10 - 4t)^2} = \\sqrt{25t^2 - 50t + 125} = \\sqrt{25(t - 1)^2 + 100} \\geqslant 10$ (đạt tại $t = 1$).<br>Khoảng cách từ $Q'$ đến đường tròn bán kính $R = 7$ ngắn nhất là $10 - 7 = 3$ đơn vị.<br>Do đó khoảng cách ngắn nhất từ $Q$ đến vành đai là $d_{\\min} = \\sqrt{3^2 + 4^2} = 5$ đơn vị $= 50\\ \\text{m}$."
          },
          {
            "label": "d",
            "text": "Trong quá trình bay từ $M$ đến $N$, khoảng cách từ máy bay đến vành đai bảo vệ là ngắn nhất khi máy bay ở vị trí có tọa độ là $(8; 6; 4)$.",
            "answer": true,
            "explanation": "<b>ĐÚNG:</b> Khoảng cách ngắn nhất đạt tại $t = 1 \\Rightarrow x = 5 + 3(1) = 8;\\ y = 10 - 4(1) = 6;\\ z = 4$. Tọa độ là $(8; 6; 4)$."
          }
        ]
      }
    ],
    "part3": [
      {
        "id": "e26-p3-1",
        "question": "Cho hình lập phương $ABCD.MNPQ$ có cạnh bằng $6$. Gọi $E$ là trung điểm của đoạn thẳng $AB$. Khoảng cách từ điểm $P$ đến mặt phẳng $(MED)$ bằng bao nhiêu (không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần trăm)?",
        "answer": "7.35",
        "explanation": "Chọn hệ trục tọa độ $Oxyz$ có gốc $D(0; 0; 0)$, tia $Dx \\equiv DA$, $Dy \\equiv DC$, $Dz \\equiv DQ$.<br>Khi đó: $A(6; 0; 0), B(6; 6; 0), C(0; 6; 0), M(6; 0; 6), P(0; 6; 6)$ và trung điểm $E(6; 3; 0)$.<br>Ta có $\\overrightarrow{DM} = (6; 0; 6)$, $\\overrightarrow{DE} = (6; 3; 0)$.<br>Vectơ pháp tuyến của $(MED)$: $\\vec{n} = \\dfrac{1}{18}[\\overrightarrow{DM}, \\overrightarrow{DE}] = (-1; 2; 1) \\parallel (1; -2; -1)$.<br>Phương trình mặt phẳng $(MED)$ đi qua $D(0; 0; 0)$ là $x - 2y - z = 0$.<br>Khoảng cách từ $P(0; 6; 6)$ đến $(MED)$ là:<br>$$d(P, (MED)) = \\dfrac{|0 - 2(6) - 6|}{\\sqrt{1^2 + (-2)^2 + (-1)^2}} = \\dfrac{18}{\\sqrt{6}} = 3\\sqrt{6} \\approx 7{,}35$$"
      },
      {
        "id": "e26-p3-2",
        "question": "Trong một trò chơi, bạn Bình cần điền tất cả $15$ số thuộc tập hợp $\\{0; 1; 2; 3; 4; 5; 6; 7; 8; 10; 11; 12; 15; 16; 20\\}$ vào $15$ ô vuông trong hình dưới sao cho: mỗi ô điền đúng một số (dùng một lần); hiệu hai số ở hai ô khác nhau trên cùng một hàng hoặc cùng một cột không chia hết cho $5$. Gọi $H$ là số cách điền thỏa mãn. Giá trị của $\\dfrac{H}{30}$ bằng bao nhiêu?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 320 220\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\">\n    <!-- Row 5 (1 cell) -->\n    <rect x=\"85\" y=\"15\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <!-- Row 4 (2 cells) -->\n    <rect x=\"85\" y=\"49\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"125\" y=\"49\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <!-- Row 3 (3 cells) -->\n    <rect x=\"85\" y=\"83\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"125\" y=\"83\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"165\" y=\"83\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <!-- Row 2 (4 cells) -->\n    <rect x=\"85\" y=\"117\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"125\" y=\"117\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"165\" y=\"117\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"205\" y=\"117\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <!-- Row 1 (5 cells) -->\n    <rect x=\"85\" y=\"151\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"125\" y=\"151\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"165\" y=\"151\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"205\" y=\"151\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <rect x=\"245\" y=\"151\" width=\"40\" height=\"34\" fill=\"#f8fafc\"/>\n    <!-- Labels -->\n    <g fill=\"#334155\" stroke=\"none\" font-size=\"12\" font-family=\"Inter, sans-serif\">\n      <text x=\"28\" y=\"36\">Hàng 5</text>\n      <text x=\"28\" y=\"70\">Hàng 4</text>\n      <text x=\"28\" y=\"104\">Hàng 3</text>\n      <text x=\"28\" y=\"138\">Hàng 2</text>\n      <text x=\"28\" y=\"172\">Hàng 1</text>\n      <text x=\"91\" y=\"203\">Cột 1</text>\n      <text x=\"131\" y=\"203\">Cột 2</text>\n      <text x=\"171\" y=\"203\">Cột 3</text>\n      <text x=\"211\" y=\"203\">Cột 4</text>\n      <text x=\"251\" y=\"203\">Cột 5</text>\n    </g>\n  </svg>\n</div>",
        "answer": "1152",
        "explanation": "Phân loại $15$ số theo số dư khi chia cho $5$:<br>• Dư $0$: $\\{0; 5; 10; 15; 20\\}$ ($5$ số) &nbsp;|&nbsp; • Dư $1$: $\\{1; 6; 11; 16\\}$ ($4$ số)<br>• Dư $2$: $\\{2; 7; 12\\}$ ($3$ số) &nbsp;|&nbsp; • Dư $3$: $\\{3; 8\\}$ ($2$ số) &nbsp;|&nbsp; • Dư $4$: $\\{4\\}$ ($1$ số).<br>Điều kiện hiệu không chia hết cho $5$ nghĩa là các ô cùng hàng hoặc cùng cột phải khác số dư khi chia cho $5$.<br>Do bảng hình bậc thang giảm dần (hàng/cột kích thước $5, 4, 3, 2, 1$), vị trí nhóm số dư trên lưới là duy nhất: $5$ ô dư $0$ nằm trên đường chéo chính bậc thang, $4$ ô dư $1$ nằm kề bên, ..., $1$ ô dư $4$ ở góc $(1; 1)$.<br>Số cách điền các số cụ thể vào các nhóm vị trí cố định đó là:<br>$H = 5! \\cdot 4! \\cdot 3! \\cdot 2! \\cdot 1! = 120 \\cdot 24 \\cdot 6 \\cdot 2 \\cdot 1 = 34\\,560$ cách.<br>Vậy $\\dfrac{H}{30} = \\dfrac{34\\,560}{30} = 1152$."
      },
      {
        "id": "e26-p3-3",
        "question": "Để chế tác một hạt cườm, người ta lấy khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi trục $Ox$ và nửa trên của elip $\\dfrac{x^2}{1{,}5^2} + \\dfrac{y^2}{1^2} = 1$ ($1$ đơn vị $= 1\\ \\text{cm}$) quanh trục $Ox$, sau đó khoan dọc theo trục xoay một lỗ hình trụ bán kính $0{,}2\\ \\text{cm}$. Thể tích của hạt cườm đó bằng bao nhiêu xăng-ti-mét khối (làm tròn kết quả cuối cùng đến hàng phần trăm)?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 360 140\" class=\"w-80 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\">\n    <!-- Shaded upper ellipse minus hole -->\n    <path d=\"M 45,105 A 135,82 0 0 1 315,105 L 315,105 L 45,105 Z\" fill=\"#e0e7ff\" stroke=\"none\"/>\n    <rect x=\"45\" y=\"88\" width=\"270\" height=\"17\" fill=\"#ffffff\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"20\" y1=\"105\" x2=\"345\" y2=\"105\" stroke=\"#475569\" stroke-width=\"1.4\"/>\n    <line x1=\"180\" y1=\"125\" x2=\"180\" y2=\"12\" stroke=\"#475569\" stroke-width=\"1.4\"/>\n    <!-- Upper ellipse arc -->\n    <path d=\"M 45,105 A 135,82 0 0 1 315,105\" stroke=\"#312e81\" stroke-width=\"2\"/>\n    <!-- Horizontal drill line y = 0.2 -->\n    <line x1=\"30\" y1=\"88\" x2=\"335\" y2=\"88\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"12\" font-family=\"Inter, sans-serif\">\n      <text x=\"186\" y=\"18\" font-style=\"italic\">y</text>\n      <text x=\"342\" y=\"100\" font-style=\"italic\">x</text>\n      <text x=\"168\" y=\"120\" font-style=\"italic\">O</text>\n      <text x=\"285\" y=\"82\" fill=\"#dc2626\" font-weight=\"600\">y = 0,2</text>\n      <text x=\"220\" y=\"34\" fill=\"#312e81\" font-weight=\"600\">Elip (a = 1,5; b = 1)</text>\n    </g>\n  </svg>\n</div>",
        "answer": "5.91",
        "explanation": "Phương trình nửa trên elip: $y = \\sqrt{1 - \\dfrac{x^2}{2{,}25}}$. Đường giới hạn lỗ khoan: $y = 0{,}2$.<br>Hoành độ giao điểm của lỗ khoan và elip:<br>$0{,}2 = \\sqrt{1 - \\dfrac{x^2}{2{,}25}} \\Leftrightarrow 0{,}04 = 1 - \\dfrac{x^2}{2{,}25} \\Leftrightarrow x^2 = 2{,}25 \\cdot 0{,}96 = 2{,}16 \\Leftrightarrow x = \\pm\\sqrt{2{,}16}$.<br>Thể tích hạt cườm còn lại là:<br>$$V = \\pi \\int_{-\\sqrt{2{,}16}}^{\\sqrt{2{,}16}} \\left(1 - \\dfrac{x^2}{2{,}25} - 0{,}04\\right)dx = 2\\pi \\left.\\left(0{,}96x - \\dfrac{x^3}{6{,}75}\\right)\\right|_0^{\\sqrt{2{,}16}}$$<br>$$V = 2\\pi\\sqrt{2{,}16}\\left(0{,}96 - \\dfrac{2{,}16}{6{,}75}\\right) = 1{,}28\\pi\\sqrt{2{,}16} \\approx 5{,}91\\ \\text{cm}^3$$"
      },
      {
        "id": "e26-p3-4",
        "question": "Một khung hình trang trí có dạng đa giác đều $12$ cạnh $A_1A_2\\ldots A_{12}$ (xem hình dưới). Bạn Dũng lắp ngẫu nhiên $12$ bóng đèn gồm $4$ bóng màu đỏ và $8$ bóng màu xanh lên $12$ đỉnh sao cho mỗi đỉnh có đúng một bóng. Gọi $P$ là xác suất để mỗi hình vuông (có bốn đỉnh là các đỉnh của đa giác đã cho) đều có ít nhất một bóng đèn màu đỏ. Giá trị của $3190P$ bằng bao nhiêu?",
        "visualHtml": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 220 220\" class=\"w-52 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\">\n    <polygon points=\"110,30 150,40.7 179.3,70 190,110 179.3,150 150,179.3 110,190 70,179.3 40.7,150 30,110 40.7,70 70,40.7\" fill=\"#f8fafc\" stroke=\"#334155\"/>\n    <g fill=\"#4f46e5\" stroke=\"none\">\n      <circle cx=\"110\" cy=\"30\" r=\"3.2\"/><circle cx=\"150\" cy=\"40.7\" r=\"3.2\"/><circle cx=\"179.3\" cy=\"70\" r=\"3.2\"/>\n      <circle cx=\"190\" cy=\"110\" r=\"3.2\"/><circle cx=\"179.3\" cy=\"150\" r=\"3.2\"/><circle cx=\"150\" cy=\"179.3\" r=\"3.2\"/>\n      <circle cx=\"110\" cy=\"190\" r=\"3.2\"/><circle cx=\"70\" cy=\"179.3\" r=\"3.2\"/><circle cx=\"40.7\" cy=\"150\" r=\"3.2\"/>\n      <circle cx=\"30\" cy=\"110\" r=\"3.2\"/><circle cx=\"40.7\" cy=\"70\" r=\"3.2\"/><circle cx=\"70\" cy=\"40.7\" r=\"3.2\"/>\n    </g>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11\" font-family=\"Times New Roman, serif\" font-style=\"italic\" font-weight=\"bold\">\n      <text x=\"105\" y=\"22\">A₁</text><text x=\"153\" y=\"36\">A₂</text><text x=\"184\" y=\"68\">A₃</text>\n      <text x=\"195\" y=\"114\">A₄</text><text x=\"184\" y=\"158\">A₅</text><text x=\"154\" y=\"191\">A₆</text>\n      <text x=\"105\" y=\"206\">A₇</text><text x=\"58\" y=\"191\">A₈</text><text x=\"26\" y=\"158\">A₉</text>\n      <text x=\"8\" y=\"114\">A₁₀</text><text x=\"22\" y=\"68\">A₁₁</text><text x=\"54\" y=\"36\">A₁₂</text>\n    </g>\n  </svg>\n</div>",
        "answer": "1856",
        "explanation": "Đa giác đều $12$ đỉnh tạo ra đúng $3$ hình vuông phân biệt và rời nhau từng đôi một về đỉnh (mỗi hình vuông gồm $4$ đỉnh).<br>Để cả $3$ hình vuông đều có ít nhất $1$ bóng đỏ trong tổng số $4$ bóng đỏ, số bóng đỏ phân bố vào $3$ hình vuông phải là một hoán vị của bộ $(2; 1; 1)$.<br>• Chọn $1$ hình vuông có $2$ bóng đỏ: $C_3^1 = 3$ cách.<br>• Chọn $2$ đỉnh trong hình vuông đó: $C_4^2 = 6$ cách.<br>• Chọn $1$ đỉnh ở mỗi hình vuông còn lại: $C_4^1 \\cdot C_4^1 = 4 \\cdot 4 = 16$ cách.<br>Số kết quả thuận lợi: $n(A) = 3 \\cdot 6 \\cdot 16 = 288$. Không gian mẫu: $n(\\Omega) = C_{12}^4 = 495$.<br>Suy ra $P = \\dfrac{288}{495} = \\dfrac{32}{55} \\Rightarrow 3190P = 3190 \\cdot \\dfrac{32}{55} = 1856$."
      },
      {
        "id": "e26-p3-5",
        "question": "Một nông trại cung cấp rau quả cho siêu thị A với số liệu bán hàng của bốn ngày trong tuần như bảng dưới đây. Biết đơn giá theo ki-lô-gam của mỗi loại rau quả là không đổi. Tổng số tiền nông trại thu được ở ngày thứ Bảy từ ba loại rau quả trên là bao nhiêu nghìn đồng?",
        "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"w-full max-w-lg mx-auto border-collapse border border-slate-300 text-xs sm:text-sm text-center bg-white\">\n    <thead>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <th rowspan=\"2\" class=\"border border-slate-300 px-3 py-2\">Ngày</th>\n        <th colspan=\"3\" class=\"border border-slate-300 px-3 py-1.5\">Số ki-lô-gam</th>\n        <th rowspan=\"2\" class=\"border border-slate-300 px-3 py-2\">Tổng số tiền<br>(nghìn đồng)</th>\n      </tr>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <th class=\"border border-slate-300 px-2.5 py-1.5\">Rau muống</th>\n        <th class=\"border border-slate-300 px-2.5 py-1.5\">Bí xanh</th>\n        <th class=\"border border-slate-300 px-2.5 py-1.5\">Cà chua</th>\n      </tr>\n    </thead>\n    <tbody>\n      <tr><td class=\"border border-slate-300 px-2.5 py-1.5 font-medium\">Thứ Tư</td><td class=\"border border-slate-300 py-1.5\">$19$</td><td class=\"border border-slate-300 py-1.5\">$14$</td><td class=\"border border-slate-300 py-1.5\">$10$</td><td class=\"border border-slate-300 py-1.5\">$600$</td></tr>\n      <tr><td class=\"border border-slate-300 px-2.5 py-1.5 font-medium\">Thứ Năm</td><td class=\"border border-slate-300 py-1.5\">$20$</td><td class=\"border border-slate-300 py-1.5\">$12$</td><td class=\"border border-slate-300 py-1.5\">$8$</td><td class=\"border border-slate-300 py-1.5\">$540$</td></tr>\n      <tr><td class=\"border border-slate-300 px-2.5 py-1.5 font-medium\">Thứ Sáu</td><td class=\"border border-slate-300 py-1.5\">$25$</td><td class=\"border border-slate-300 py-1.5\">$12$</td><td class=\"border border-slate-300 py-1.5\">$7$</td><td class=\"border border-slate-300 py-1.5\">$570$</td></tr>\n      <tr class=\"bg-indigo-50/50 font-semibold\"><td class=\"border border-slate-300 px-2.5 py-1.5\">Thứ Bảy</td><td class=\"border border-slate-300 py-1.5\">$50$</td><td class=\"border border-slate-300 py-1.5\">$25$</td><td class=\"border border-slate-300 py-1.5\">$20$</td><td class=\"border border-slate-300 py-1.5 text-indigo-700\">?</td></tr>\n    </tbody>\n  </table>\n</div>",
        "answer": "1275",
        "explanation": "Gọi $x, y, z$ lần lượt là đơn giá $1\\ \\text{kg}$ rau muống, bí xanh, cà chua (nghìn đồng/kg).<br>Theo bảng số liệu, ta có hệ phương trình:<br>$$\\begin{cases} 19x + 14y + 10z = 600 \\\\ 20x + 12y + 8z = 540 \\\\ 25x + 12y + 7z = 570 \\end{cases} \\Leftrightarrow \\begin{cases} x = 10 \\\\ y = 15 \\\\ z = 20 \\end{cases}$$<br>Tổng số tiền ngày Thứ Bảy: $T = 50(10) + 25(15) + 20(20) = 500 + 375 + 400 = 1275$ (nghìn đồng)."
      },
      {
        "id": "e26-p3-6",
        "question": "Một công ty nông sản có công suất chế biến không quá $200$ tấn nguyên liệu một tháng. Nếu công ty chế biến $x$ tấn nguyên liệu trong một tháng ($1 \\leqslant x \\leqslant 200$) thì chi phí sản xuất và doanh thu lần lượt là $C(x) = 0{,}001x^3 + 30x + 10$ (triệu đồng) và $R(x) = 60x$ (triệu đồng). Lợi nhuận lớn nhất mà công ty đạt được trong một tháng là bao nhiêu triệu đồng?",
        "answer": "1990",
        "explanation": "Hàm lợi nhuận trong một tháng là:<br>$P(x) = R(x) - C(x) = 60x - (0{,}001x^3 + 30x + 10) = -0{,}001x^3 + 30x - 10$ với $x \\in [1; 200]$.<br>Đạo hàm: $P'(x) = -0{,}003x^2 + 30 = 0 \\Leftrightarrow x^2 = 10\\,000 \\Leftrightarrow x = 100 \\in [1; 200]$.<br>Tính giá trị tại các điểm: $P(1) = 19{,}999$; $P(100) = -1000 + 3000 - 10 = 1990$; $P(200) = -2010$.<br>Vậy lợi nhuận lớn nhất đạt được là $1990$ triệu đồng (khi chế biến $100$ tấn nguyên liệu)."
      }
    ]
  },
  {
    id: "exam-2025-01",
    title: "Đề thi thử TN THPT 2025 — Đề chuẩn số 01",
    subject: "Toán học",
    durationMinutes: 90,
    badge: "Chuẩn cấu trúc 12-4-6",
    description: "Đề thi đầy đủ 3 phần theo Quyết định của Bộ GD&ĐT: Phần I (12 câu TN), Phần II (4 câu Đúng/Sai), Phần III (6 câu Trả lời ngắn). Tổng 10,0 điểm.",
    scoring: {
      part1PerQ: 0.25,
      part2Scale: [0, 0.1, 0.25, 0.5, 1.0],
      part3PerQ: 0.5
    },
    part1: [
      {
        id: "e1-q1",
        question: "Họ nguyên hàm của hàm số $f(x) = x^3 + 1$ là:",
        options: ["$\\dfrac{x^4}{4} + x + C$", "$3x^2 + C$", "$\\dfrac{x^4}{4} + C$", "$x^4 + x + C$"],
        answer: 0,
        explanation: "$\\displaystyle\\int(x^3 + 1)\\,dx = \\dfrac{x^4}{4} + x + C$."
      },
      {
        id: "e1-q2",
        question: "Nghiệm của phương trình $2^{x - 1} = 8$ là:",
        options: ["$x = 2$", "$x = 3$", "$x = 4$", "$x = 5$"],
        answer: 2,
        explanation: "$2^{x - 1} = 2^3 \\Leftrightarrow x - 1 = 3 \\Leftrightarrow x = 4$."
      },
      {
        id: "e1-q3",
        question: "Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và công sai $d = 4$. Giá trị của $u_5$ bằng:",
        options: ["$15$", "$19$", "$23$", "$16$"],
        answer: 1,
        explanation: "$u_5 = u_1 + 4d = 3 + 4\\cdot 4 = 19$."
      },
      {
        id: "e1-q4",
        question: "Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{x + 2}{x - 1}$ là đường thẳng:",
        options: ["$x = 1$", "$x = -2$", "$y = 1$", "$x = -1$"],
        answer: 0,
        explanation: "Mẫu số bằng $0$ khi $x = 1$ và tử số tại $x = 1$ bằng $3 \\neq 0$, nên $x = 1$ là tiệm cận đứng."
      },
      {
        id: "e1-q5",
        question: "Trong không gian $Oxyz$, cho $A(1; -2; 3)$ và $B(3; 0; -1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:",
        options: ["$(2; -1; 2)$", "$(4; -2; 2)$", "$(1; 1; -2)$", "$(2; -1; 1)$"],
        answer: 3,
        explanation: "$x_I = \\dfrac{1+3}{2} = 2;\\ y_I = \\dfrac{-2+0}{2} = -1;\\ z_I = \\dfrac{3-1}{2} = 1 \\Rightarrow I(2; -1; 1)$."
      },
      {
        id: "e1-q6",
        question: "Tập nghiệm của bất phương trình $\\log_2(x - 1) < 3$ là:",
        options: ["$(-\\infty; 9)$", "$(1; 9)$", "$(1; 7)$", "$(0; 9)$"],
        answer: 1,
        explanation: "Điều kiện $x > 1$. BPT $\\Leftrightarrow x - 1 < 2^3 = 8 \\Leftrightarrow x < 9$. Kết hợp điều kiện: $(1; 9)$."
      },
      {
        id: "e1-q7",
        question: "Trong không gian $Oxyz$, đường thẳng $d: \\dfrac{x - 1}{2} = \\dfrac{y + 2}{-1} = \\dfrac{z}{3}$ có một vectơ chỉ phương là:",
        options: ["$(1; -2; 0)$", "$(2; 1; 3)$", "$(2; -1; 3)$", "$(-1; 2; 0)$"],
        answer: 2,
        explanation: "Đọc trực tiếp từ mẫu số của phương trình chính tắc: $\\vec{u} = (2; -1; 3)$."
      },
      {
        id: "e1-q8",
        question: "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = 3a$. Thể tích khối chóp $S.ABCD$ bằng:",
        options: ["$a^3$", "$3a^3$", "$\\dfrac{a^3}{3}$", "$2a^3$"],
        answer: 0,
        explanation: "$V = \\dfrac{1}{3} \\cdot SA \\cdot S_{ABCD} = \\dfrac{1}{3} \\cdot 3a \\cdot a^2 = a^3$."
      },
      {
        id: "e1-q9",
        question: "Giá trị của tích phân $\\displaystyle\\int_0^{\\pi/2} \\cos x \\, dx$ bằng:",
        options: ["$-1$", "$0$", "$\\dfrac{\\pi}{2}$", "$1$"],
        answer: 3,
        explanation: "$\\displaystyle\\int_0^{\\pi/2} \\cos x \\, dx = \\left.\\sin x\\right|_0^{\\pi/2} = \\sin\\dfrac{\\pi}{2} - \\sin 0 = 1$."
      },
      {
        id: "e1-q10",
        question: "Hàm số $y = -x^3 + 3x + 2$ đồng biến trên khoảng nào dưới đây?",
        options: ["$(-\\infty; -1)$", "$(-1; 1)$", "$(1; +\\infty)$", "$(0; 2)$"],
        answer: 1,
        explanation: "$y' = -3x^2 + 3 > 0 \\Leftrightarrow x^2 < 1 \\Leftrightarrow -1 < x < 1$."
      },
      {
        id: "e1-q11",
        question: "Một mẫu số liệu ghép nhóm có phương sai $s^2 = 16$. Độ lệch chuẩn $s$ của mẫu số liệu đó bằng:",
        options: ["$256$", "$8$", "$4$", "$2$"],
        answer: 2,
        explanation: "Độ lệch chuẩn $s = \\sqrt{s^2} = \\sqrt{16} = 4$."
      },
      {
        id: "e1-q12",
        question: "Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0{,}4$ và $P(B) = 0{,}5$. Xác suất $P(A \\cap B)$ bằng:",
        options: ["$0{,}2$", "$0{,}9$", "$0{,}1$", "$0{,}45$"],
        answer: 0,
        explanation: "Vì $A$ và $B$ độc lập nên $P(A \\cap B) = P(A) \\cdot P(B) = 0{,}4 \\cdot 0{,}5 = 0{,}2$."
      }
    ],
    part2: [
      {
        id: "e1-q13",
        question: "Cho hàm số $f(x) = x^3 - 3x^2 + 4$. Xét tính đúng sai của các khẳng định sau:",
        items: [
          { label: "a", text: "Đạo hàm của hàm số là $f'(x) = 3x^2 - 6x$.", answer: true, explanation: "Đúng. $(x^3 - 3x^2 + 4)' = 3x^2 - 6x$." },
          { label: "b", text: "Hàm số đạt cực đại tại điểm $x = 2$.", answer: false, explanation: "Sai. $f'(x)$ đổi dấu từ $(+)$ sang $(-)$ tại $x = 0$ (cực đại) và từ $(-)$ sang $(+)$ tại $x = 2$ (cực tiểu)." },
          { label: "c", text: "Giá trị nhỏ nhất của hàm số trên đoạn $[-1; 3]$ bằng $0$.", answer: true, explanation: "Đúng. $f(-1) = 0,\\ f(0) = 4,\\ f(2) = 0,\\ f(3) = 4 \\Rightarrow$ GTNN bằng $0$." },
          { label: "d", text: "Phương trình $f(x) = 2$ có đúng $3$ nghiệm thực phân biệt.", answer: true, explanation: "Đúng. Vì $y_{\\text{CT}} = 0 < 2 < y_{\\text{CĐ}} = 4$ nên đường thẳng $y = 2$ cắt đồ thị tại $3$ điểm phân biệt." }
        ]
      },
      {
        id: "e1-q14",
        question: "Một chất điểm chuyển động thẳng với vận tốc $v(t) = 2t + 4\\ \\text{(m/s)}$ trong khoảng thời gian từ $t = 0\\ \\text{(s)}$ đến $t = 5\\ \\text{(s)}$.",
        items: [
          { label: "a", text: "Tại thời điểm $t = 0$, vận tốc của chất điểm là $4\\ \\text{m/s}$.", answer: true, explanation: "Đúng. $v(0) = 2(0) + 4 = 4\\ \\text{m/s}$." },
          { label: "b", text: "Gia tốc của chất điểm tại mọi thời điểm là $a(t) = 4\\ \\text{m/s}^2$.", answer: false, explanation: "Sai. Gia tốc $a(t) = v'(t) = 2\\ \\text{m/s}^2$." },
          { label: "c", text: "Quãng đường chất điểm đi được trong $5$ giây đầu tiên là $S = \\displaystyle\\int_0^5 (2t + 4)\\,dt$.", answer: true, explanation: "Đúng. Vì $v(t) > 0$ với mọi $t \\in [0; 5]$ nên $S = \\displaystyle\\int_0^5 v(t)\\,dt$." },
          { label: "d", text: "Quãng đường chất điểm đi được trong $5$ giây đầu tiên bằng $45\\ \\text{m}$.", answer: true, explanation: "Đúng. $S = \\left.(t^2 + 4t)\\right|_0^5 = 25 + 20 = 45\\ \\text{m}$." }
        ]
      },
      {
        id: "e1-q15",
        question: "Trong không gian $Oxyz$, cho mặt phẳng $(P): x + 2y - 2z - 3 = 0$ và điểm $A(1; 1; -1)$.",
        items: [
          { label: "a", text: "Vectơ $\\vec{n} = (1; 2; -2)$ là một vectơ pháp tuyến của mặt phẳng $(P)$.", answer: true, explanation: "Đúng. Hệ số của $x, y, z$ lần lượt là $1, 2, -2$." },
          { label: "b", text: "Điểm $A$ thuộc mặt phẳng $(P)$.", answer: false, explanation: "Sai. Thay $A(1; 1; -1)$ vào $(P)$: $1 + 2(1) - 2(-1) - 3 = 2 \\neq 0$." },
          { label: "c", text: "Khoảng cách từ điểm $A$ đến mặt phẳng $(P)$ bằng $\\dfrac{2}{3}$.", answer: true, explanation: "Đúng. $d(A, (P)) = \\dfrac{|2|}{\\sqrt{1^2 + 2^2 + (-2)^2}} = \\dfrac{2}{3}$." },
          { label: "d", text: "Mặt cầu tâm $A$ tiếp xúc với mặt phẳng $(P)$ có bán kính $R = 2$.", answer: false, explanation: "Sai. Mặt cầu tiếp xúc với $(P)$ có bán kính $R = d(A, (P)) = \\dfrac{2}{3}$." }
        ]
      },
      {
        id: "e1-q16",
        question: "Một xưởng có $2$ máy sản xuất cùng loại linh kiện. Máy I sản xuất $60\\%$ tổng sản phẩm, Máy II sản xuất $40\\%$. Tỷ lệ phế phẩm của Máy I là $2\\%$, của Máy II là $5\\%$. Chọn ngẫu nhiên $1$ sản phẩm từ kho.",
        items: [
          { label: "a", text: "Xác suất để sản phẩm chọn ra do Máy I sản xuất là $0{,}6$.", answer: true, explanation: "Đúng. Tỷ lệ sản phẩm của Máy I là $60\\% = 0{,}6$." },
          { label: "b", text: "Xác suất để sản phẩm là phế phẩm biết nó do Máy II sản xuất là $0{,}05$.", answer: true, explanation: "Đúng. Tỷ lệ phế phẩm của Máy II là $5\\% = 0{,}05$." },
          { label: "c", text: "Xác suất để sản phẩm chọn ra là phế phẩm bằng $0{,}032$.", answer: true, explanation: "Đúng. Theo công thức xác suất toàn phần: $0{,}6\\cdot 0{,}02 + 0{,}4\\cdot 0{,}05 = 0{,}012 + 0{,}02 = 0{,}032$." },
          { label: "d", text: "Nếu biết sản phẩm chọn ra là phế phẩm, xác suất nó do Máy I sản xuất lớn hơn $0{,}5$.", answer: false, explanation: "Sai. Theo công thức Bayes: $P(M_1|\\text{PP}) = \\dfrac{0{,}012}{0{,}032} = 0{,}375 < 0{,}5$." }
        ]
      }
    ],
    part3: [
      {
        id: "e1-q17",
        question: "Tìm giá trị lớn nhất của hàm số $y = -x^2 + 4x + 5$ trên $\\mathbb{R}$.",
        answer: "9",
        explanation: "$y = -(x - 2)^2 + 9 \\leqslant 9$ với mọi $x \\in \\mathbb{R}$. Dấu \"=\" xảy ra khi $x = 2$. Vậy GTLN bằng $9$."
      },
      {
        id: "e1-q18",
        question: "Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = 3x^2$, trục hoành và hai đường thẳng $x = 0, x = 2$.",
        answer: "8",
        explanation: "$S = \\displaystyle\\int_0^2 3x^2\\,dx = \\left.x^3\\right|_0^2 = 2^3 - 0 = 8$."
      },
      {
        id: "e1-q19",
        question: "Trong không gian $Oxyz$, cho hình bình hành $ABCD$ có $A(1; 0; 1)$, $B(2; 1; 2)$, $C(4; 3; 1)$. Biết đỉnh $D(a; b; c)$, tính giá trị biểu thức $a + b + c$.",
        answer: "5",
        explanation: "$\\overrightarrow{AD} = \\overrightarrow{BC} = (2; 2; -1) \\Rightarrow D = A + \\overrightarrow{BC} = (3; 2; 0)$. Suy ra $a + b + c = 3 + 2 + 0 = 5$."
      },
      {
        id: "e1-q20",
        question: "Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $B$, $AB = 3$, $BC = 4$ và cạnh bên $AA' = 5$. Tính thể tích khối lăng trụ đó.",
        answer: "30",
        explanation: "Diện tích đáy $S = \\dfrac{1}{2}\\cdot 3\\cdot 4 = 6$. Thể tích $V = S \\cdot h = 6 \\cdot 5 = 30$."
      },
      {
        id: "e1-q21",
        question: "Một hộp chứa $5$ bi trắng và $3$ bi đen. Lấy ngẫu nhiên đồng thời $2$ viên bi. Tính xác suất để lấy được $2$ viên bi cùng màu (làm tròn kết quả đến hàng phần trăm).",
        answer: "0.46",
        explanation: "Số cách chọn $2$ bi: $C_8^2 = 28$. Số cách chọn $2$ bi cùng màu: $C_5^2 + C_3^2 = 10 + 3 = 13$. Xác suất $= \\dfrac{13}{28} \\approx 0{,}46$."
      },
      {
        id: "e1-q22",
        question: "Một hộ gia đình dự định rào một khu vườn hình chữ nhật có diện tích $100\\ \\text{m}^2$. Hỏi chu vi nhỏ nhất của khu vườn là bao nhiêu mét?",
        answer: "40",
        explanation: "Gọi $2$ cạnh là $x, y$ ($xy = 100$). Chu vi $P = 2(x + y) \\geqslant 4\\sqrt{xy} = 4\\cdot 10 = 40\\ \\text{m}$ (đạt được khi $x = y = 10\\ \\text{m}$)."
      }
    ]
  },
  {
    id: "exam-2025-02",
    title: "Đề luyện nhanh TN THPT 2025 — Đề tinh gọn số 02",
    subject: "Toán học",
    durationMinutes: 30,
    badge: "Luyện nhanh 30 phút (6-2-3)",
    description: "Đề rút gọn theo đúng tỷ lệ 3 phần của Bộ GD&ĐT (6 câu TN, 2 câu Đúng/Sai, 3 câu Trả lời ngắn), phù hợp ôn luyện nhanh giữa giờ và kiểm tra kiến thức.",
    scoring: {
      part1PerQ: 0.5,
      part2Scale: [0, 0.2, 0.5, 1.0, 2.0],
      part3PerQ: 1.0
    },
    part1: [
      {
        id: "e2-q1",
        question: "Đạo hàm của hàm số $y = \\ln(x^2 + 1)$ tại điểm $x = 1$ bằng:",
        options: ["$1$", "$2$", "$\\dfrac{1}{2}$", "$0$"],
        answer: 0,
        explanation: "$y' = \\dfrac{2x}{x^2 + 1}$. Tại $x = 1 \\Rightarrow y'(1) = \\dfrac{2}{2} = 1$."
      },
      {
        id: "e2-q2",
        question: "Giá trị của tích phân $\\displaystyle\\int_1^e \\dfrac{1}{x}\\,dx$ bằng:",
        options: ["$0$", "$e$", "$1$", "$e - 1$"],
        answer: 2,
        explanation: "$\\displaystyle\\int_1^e \\dfrac{1}{x}\\,dx = \\left.\\ln|x|\\right|_1^e = \\ln e - \\ln 1 = 1$."
      },
      {
        id: "e2-q3",
        question: "Trong không gian $Oxyz$, mặt phẳng đi qua $M(1; 2; 3)$ và vuông góc với trục $Oz$ có phương trình là:",
        options: ["$x - 1 = 0$", "$y - 2 = 0$", "$z - 3 = 0$", "$z + 3 = 0$"],
        answer: 2,
        explanation: "Mặt phẳng vuông góc trục $Oz$ có VTPT $\\vec{k} = (0; 0; 1)$ và đi qua $M(1; 2; 3)$ nên có phương trình $z - 3 = 0$."
      },
      {
        id: "e2-q4",
        question: "Số nghiệm nguyên không âm của bất phương trình $3^x \\leqslant 9$ là:",
        options: ["$2$", "$3$", "$4$", "$1$"],
        answer: 1,
        explanation: "$3^x \\leqslant 3^2 \\Leftrightarrow x \\leqslant 2$. Các nghiệm nguyên không âm là $x \\in \\{0; 1; 2\\}$, có $3$ nghiệm."
      },
      {
        id: "e2-q5",
        question: "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{3x + 1}{x - 2}$ là:",
        options: ["$y = 2$", "$x = 2$", "$y = 3$", "$y = -\\dfrac{1}{2}$"],
        answer: 2,
        explanation: "$\\displaystyle\\lim_{x \\to \\pm\\infty} \\dfrac{3x + 1}{x - 2} = 3 \\Rightarrow$ Tiệm cận ngang $y = 3$."
      },
      {
        id: "e2-q6",
        question: "Cho cấp số nhân $(u_n)$ có $u_1 = 2$ và công bội $q = 3$. Giá trị của $u_4$ bằng:",
        options: ["$18$", "$54$", "$162$", "$24$"],
        answer: 1,
        explanation: "$u_4 = u_1 \\cdot q^3 = 2 \\cdot 3^3 = 2 \\cdot 27 = 54$."
      }
    ],
    part2: [
      {
        id: "e2-q7",
        question: "Cho hàm số $y = \\dfrac{x^2 - 3x + 3}{x - 1}$. Xét tính đúng sai của các khẳng định sau:",
        items: [
          { label: "a", text: "Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.", answer: true, explanation: "Đúng. Điều kiện $x - 1 \\neq 0 \\Leftrightarrow x \\neq 1$." },
          { label: "b", text: "Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x - 2$.", answer: true, explanation: "Đúng. Viết lại $y = x - 2 + \\dfrac{1}{x - 1}$, khi $x \\to \\pm\\infty$ thì $\\dfrac{1}{x - 1} \\to 0$." },
          { label: "c", text: "Phương trình $y' = 0$ có hai nghiệm phân biệt $x = 0$ và $x = 2$.", answer: true, explanation: "Đúng. $y' = 1 - \\dfrac{1}{(x - 1)^2} = 0 \\Leftrightarrow (x - 1)^2 = 1 \\Leftrightarrow x = 0$ hoặc $x = 2$." },
          { label: "d", text: "Hàm số đồng biến trên khoảng $(0; 2)$.", answer: false, explanation: "Sai. Hàm số không xác định tại $x = 1$ và nghịch biến trên $(0; 1)$ và $(1; 2)$." }
        ]
      },
      {
        id: "e2-q8",
        question: "Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 2)$.",
        items: [
          { label: "a", text: "Phương trình mặt phẳng $(ABC)$ là $x + y + z - 2 = 0$.", answer: true, explanation: "Đúng. Phương trình đoạn chắn: $\\dfrac{x}{2} + \\dfrac{y}{2} + \\dfrac{z}{2} = 1 \\Leftrightarrow x + y + z - 2 = 0$." },
          { label: "b", text: "Tam giác $ABC$ là tam giác đều cạnh $2\\sqrt{2}$.", answer: true, explanation: "Đúng. $AB = BC = CA = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$." },
          { label: "c", text: "Khoảng cách từ gốc tọa độ $O$ đến mặt phẳng $(ABC)$ bằng $\\dfrac{2\\sqrt{3}}{3}$.", answer: true, explanation: "Đúng. $d(O, (ABC)) = \\dfrac{|-2|}{\\sqrt{1^2 + 1^2 + 1^2}} = \\dfrac{2}{\\sqrt{3}} = \\dfrac{2\\sqrt{3}}{3}$." },
          { label: "d", text: "Thể tích khối tứ diện $OABC$ bằng $4$.", answer: false, explanation: "Sai. $V = \\dfrac{1}{6} \\cdot OA \\cdot OB \\cdot OC = \\dfrac{1}{6} \\cdot 2 \\cdot 2 \\cdot 2 = \\dfrac{4}{3}$." }
        ]
      }
    ],
    part3: [
      {
        id: "e2-q9",
        question: "Tính tích phân $I = \\displaystyle\\int_0^3 (2x + 3)\\,dx$.",
        answer: "18",
        explanation: "$I = \\left.(x^2 + 3x)\\right|_0^3 = 3^2 + 3\\cdot 3 = 9 + 9 = 18$."
      },
      {
        id: "e2-q10",
        question: "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = (1; -2; 2)$. Tính độ dài $|\\vec{u}|$.",
        answer: "3",
        explanation: "$|\\vec{u}| = \\sqrt{1^2 + (-2)^2 + 2^2} = \\sqrt{9} = 3$."
      },
      {
        id: "e2-q11",
        question: "Tìm giá trị nhỏ nhất của tham số $m$ để hàm số $y = \\dfrac{1}{3}x^3 - x^2 + mx + 1$ đồng biến trên $\\mathbb{R}$.",
        answer: "1",
        explanation: "$y' = x^2 - 2x + m \\geqslant 0 \\ \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 1 - m \\leqslant 0 \\Leftrightarrow m \\geqslant 1$. Giá trị nhỏ nhất là $1$."
      }
    ]
  }
];
