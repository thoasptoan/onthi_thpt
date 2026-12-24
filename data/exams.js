// =========================================================================
// 2. NGÂN HÀNG ĐỀ THI THỬ TN THPT (CHUẨN CẤU TRÚC TỪ 2025 - LATEX/KATEX)
// =========================================================================
const DEFAULT_EXAMS = [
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
