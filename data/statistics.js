// Bổ sung Chuyên đề 13: Thống kê gộp chung cả 3 khối Lớp 10 – 11 – 12
const TOPIC_STATS_ALL_GRADES = {
  "id": "cd-13",
  "grade": "Thống kê",
  "code": "Chuyên đề 13",
  "title": "Thống kê tổng hợp (Lớp 10 – 11 – 12)",
  "level": "Gộp cả 3 khối • Chắc chắn thi",
  "summary": "Hệ thống xuyên suốt toàn bộ kiến thức Thống kê THPT: mẫu số liệu không ghép nhóm (Lớp 10), đo xu thế trung tâm mẫu ghép nhóm (Lớp 11) và đo mức độ phân tán mẫu ghép nhóm (Lớp 12).",
  "theory": [
{
  "heading": "1. Lớp 10 — Mẫu số liệu không ghép nhóm",
  "points": [
    "Số trung bình: $\\bar{x} = \\dfrac{x_1 + x_2 + \\dots + x_n}{n}$; Trung vị $M_e$ là giá trị ở chính giữa khi sắp xếp mẫu tăng dần.",
    "Tứ phân vị: $Q_2 = M_e$; $Q_1$ là trung vị của nửa số liệu bên trái $Q_2$; $Q_3$ là trung vị của nửa số liệu bên phải $Q_2$.",
    "Độ phân tán: Khoảng biến thiên $R = x_{\\max} - x_{\\min}$; Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$; Phương sai $s^2 = \\dfrac{1}{n}\\sum (x_i - \\bar{x})^2$; Độ lệch chuẩn $s = \\sqrt{s^2}$.",
    "Giá trị bất thường (ngoại lệ): $x > Q_3 + 1{,}5\\Delta_Q$ hoặc $x < Q_1 - 1{,}5\\Delta_Q$."
  ]
},
{
  "heading": "2. Lớp 11 — Xu thế trung tâm của mẫu số liệu ghép nhóm",
  "points": [
    "Giá trị đại diện của nhóm $[a_i; a_{i+1})$ là $c_i = \\dfrac{a_i + a_{i+1}}{2}$. Số trung bình: $\\bar{x} = \\dfrac{m_1 c_1 + m_2 c_2 + \\dots + m_k c_k}{n}$.",
    "Trung vị $M_e$ (với nhóm $[u_m; u_{m+1})$ là nhóm đầu tiên có tần số tích lũy $\\geqslant \\dfrac{n}{2}$, $C$ là tần số tích lũy nhóm liền trước): $$M_e = u_m + \\dfrac{\\dfrac{n}{2} - C}{n_m}(u_{m+1} - u_m)$$",
    "Tứ phân vị $Q_1, Q_3$: thay $\\dfrac{n}{2}$ trong công thức $M_e$ lần lượt bằng $\\dfrac{n}{4}$ (cho $Q_1$) và $\\dfrac{3n}{4}$ (cho $Q_3$).",
    "Mốt $M_o$ (thuộc nhóm có tần số lớn nhất $n_m$): $$M_o = u_m + \\dfrac{n_m - n_{m-1}}{(n_m - n_{m-1}) + (n_m - n_{m+1})}(u_{m+1} - u_m)$$"
  ]
},
{
  "heading": "3. Lớp 12 — Mức độ phân tán của mẫu số liệu ghép nhóm",
  "points": [
    "Khoảng biến thiên: $R = a_{k+1} - a_1$ (hiệu đầu mút phải nhóm cuối và đầu mút trái nhóm đầu có tần số khác $0$).",
    "Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1$ (đo độ phân tán của $50\\%$ số liệu ở giữa, không bị ảnh hưởng bởi giá trị ngoại lệ).",
    "Phương sai và độ lệch chuẩn: $$s^2 = \\dfrac{1}{n}\\sum_{i=1}^{k} m_i(c_i - \\bar{x})^2 = \\dfrac{1}{n}\\sum_{i=1}^{k} m_i c_i^2 - \\bar{x}^2, \\quad s = \\sqrt{s^2}$$",
    "Ý nghĩa: Độ lệch chuẩn $s$ (hoặc phương sai $s^2$) càng nhỏ thì mẫu số liệu càng tập trung quanh trung bình và càng ổn định."
  ]
}
  ],
  "examples": [
{
  "title": "Ví dụ 1 (Lớp 10): Tìm trung vị và tứ phân vị mẫu không ghép nhóm",
  "problem": "Cho mẫu số liệu đã sắp xếp: $2; 4; 5; 7; 8; 10; 12$. Tìm trung vị $M_e$, các tứ phân vị $Q_1, Q_3$ và khoảng tứ phân vị $\\Delta_Q$.",
  "solution": "Cỡ mẫu $n = 7$ (lẻ) $\\Rightarrow M_e = Q_2 = 7$ (phần tử thứ $4$).<br>Nửa bên trái: $\\{2; 4; 5\\} \\Rightarrow Q_1 = 4$. Nửa bên phải: $\\{8; 10; 12\\} \\Rightarrow Q_3 = 10$.<br>Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 10 - 4 = 6$."
},
{
  "title": "Ví dụ 2 (Lớp 10): Kiểm tra giá trị bất thường (ngoại lệ)",
  "problem": "Một mẫu số liệu có $Q_1 = 12$ và $Q_3 = 20$. Giá trị $x = 35$ có phải là giá trị bất thường của mẫu số liệu đó không?",
  "solution": "Ta có $\\Delta_Q = Q_3 - Q_1 = 8$. Ngưỡng trên là $Q_3 + 1{,}5\\Delta_Q = 20 + 1{,}5\\cdot 8 = 32$.<br>Vì $35 > 32$ nên $x = 35$ là một giá trị bất thường (ngoại lệ)."
},
{
  "title": "Ví dụ 3 (Lớp 10): Tính phương sai và độ lệch chuẩn mẫu không ghép nhóm",
  "problem": "Tính phương sai $s^2$ và độ lệch chuẩn $s$ của mẫu số liệu: $4; 6; 8; 10; 12$.",
  "solution": "Số trung bình $\\bar{x} = \\dfrac{4 + 6 + 8 + 10 + 12}{5} = 8$.<br>Phương sai: $s^2 = \\dfrac{(4-8)^2 + (6-8)^2 + (8-8)^2 + (10-8)^2 + (12-8)^2}{5} = \\dfrac{40}{5} = 8$.<br>Độ lệch chuẩn: $s = \\sqrt{8} = 2\\sqrt{2} \\approx 2{,}83$."
},
{
  "title": "Ví dụ 4 (Lớp 11): Tính số trung bình của mẫu số liệu ghép nhóm",
  "problem": "Một mẫu số liệu ghép nhóm gồm $2$ nhóm: $[0; 10)$ có tần số $4$ và $[10; 20)$ có tần số $6$. Tính số trung bình $\\bar{x}$.",
  "solution": "Giá trị đại diện là $c_1 = 5;\\ c_2 = 15$, cỡ mẫu $n = 10$.<br>Số trung bình: $\\bar{x} = \\dfrac{4\\cdot 5 + 6\\cdot 15}{10} = \\dfrac{110}{10} = 11$."
},
{
  "title": "Ví dụ 5 (Lớp 11): Tìm trung vị của mẫu số liệu ghép nhóm",
  "problem": "Tính trung vị $M_e$ của mẫu số liệu ghép nhóm cho bởi bảng dưới đây (làm tròn đến hàng phần trăm).",
  "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"w-full max-w-md mx-auto border-collapse border border-slate-300 text-xs sm:text-sm text-center bg-white\">\n    <tbody>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <td class=\"border border-slate-300 px-2.5 py-1.5 text-left\">Nhóm</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[10; 20)$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[20; 30)$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[30; 40)$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[40; 50)$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-300 px-2.5 py-1.5 font-semibold text-left bg-slate-50\">Tần số</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$5$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$10$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$15$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$10$</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
  "solution": "Cỡ mẫu $n = 40 \\Rightarrow \\dfrac{n}{2} = 20$. Tần số tích lũy đến $[20; 30)$ là $C = 5 + 10 = 15 < 20$; đến $[30; 40)$ là $30 \\geqslant 20$.<br>Vậy nhóm chứa trung vị là $[30; 40)$ ($u_m = 30, n_m = 15, h = 10$):<br>$$M_e = 30 + \\dfrac{20 - 15}{15}\\cdot 10 = 30 + \\dfrac{10}{3} \\approx 33{,}33$$"
},
{
  "title": "Ví dụ 6 (Lớp 11): Tính mốt của mẫu số liệu ghép nhóm",
  "problem": "Với bảng số liệu ở Ví dụ 5, hãy tính mốt $M_o$ của mẫu số liệu ghép nhóm đó.",
  "solution": "Nhóm có tần số lớn nhất là $[30; 40)$ với $n_m = 15$, hai nhóm kề có $n_{m-1} = 10$ và $n_{m+1} = 10$.<br>$$M_o = 30 + \\dfrac{15 - 10}{(15 - 10) + (15 - 10)}\\cdot 10 = 30 + 5 = 35$$"
},
{
  "title": "Ví dụ 7 (Lớp 12): Tính khoảng biến thiên mẫu số liệu ghép nhóm",
  "problem": "Một mẫu số liệu ghép nhóm có nhóm đầu tiên là $[10; 20)$ và nhóm cuối cùng là $[50; 60)$ (đều có tần số khác $0$). Tìm khoảng biến thiên $R$.",
  "solution": "Đầu mút trái nhóm đầu là $10$, đầu mút phải nhóm cuối là $60 \\Rightarrow R = 60 - 10 = 50$."
},
{
  "title": "Ví dụ 8 (Lớp 12): Tính phương sai và độ lệch chuẩn mẫu ghép nhóm",
  "problem": "Với mẫu số liệu ghép nhóm ở Ví dụ 4 ($[0; 10)$: tần số $4$; $[10; 20)$: tần số $6$; $\\bar{x} = 11$), hãy tính phương sai $s^2$ và độ lệch chuẩn $s$.",
  "solution": "$$s^2 = \\dfrac{4(5 - 11)^2 + 6(15 - 11)^2}{10} = \\dfrac{144 + 96}{10} = 24 \\Rightarrow s = \\sqrt{24} \\approx 4{,}90$$"
},
{
  "title": "Ví dụ 9 (Lớp 12): So sánh độ ổn định bằng độ lệch chuẩn",
  "problem": "Học sinh An và Bình đều có điểm trung bình là $8{,}0$, nhưng độ lệch chuẩn của An là $s_A = 0{,}5$ còn của Bình là $s_B = 1{,}4$. Hỏi bạn nào học ổn định hơn?",
  "solution": "Vì $s_A = 0{,}5 < s_B = 1{,}4$ nên điểm số của An ít phân tán quanh mức trung bình hơn. Vậy An học ổn định hơn Bình."
}
  ],
  "practice": [
{
  "id": "cd13-p1",
  "type": "mcq",
  "question": "[Lớp 10] Trung vị của mẫu số liệu $3; 7; 8; 10; 15; 19$ là:",
  "options": [
    "$9$",
    "$8$",
    "$10$",
    "$10{,}3$"
  ],
  "answer": 0,
  "explanation": "Cỡ mẫu $n = 6$ (chẵn) nên trung vị là trung bình cộng hai số ở giữa: $M_e = \\dfrac{8 + 10}{2} = 9$."
},
{
  "id": "cd13-p2",
  "type": "mcq",
  "question": "[Lớp 10] Khoảng biến thiên của mẫu số liệu $12; 5; 18; 9; 24; 15$ bằng:",
  "options": [
    "$19$",
    "$12$",
    "$15$",
    "$24$"
  ],
  "answer": 0,
  "explanation": "Giá trị lớn nhất $x_{\\max} = 24$, nhỏ nhất $x_{\\min} = 5 \\Rightarrow R = 24 - 5 = 19$."
},
{
  "id": "cd13-p3",
  "type": "mcq",
  "question": "[Lớp 11] Giá trị đại diện của nhóm $[20; 30)$ trong mẫu số liệu ghép nhóm là:",
  "options": [
    "$25$",
    "$20$",
    "$30$",
    "$10$"
  ],
  "answer": 0,
  "explanation": "Giá trị đại diện là trung bình cộng hai đầu mút: $c = \\dfrac{20 + 30}{2} = 25$."
},
{
  "id": "cd13-p4",
  "type": "mcq",
  "question": "[Lớp 12] Cho mẫu số liệu ghép nhóm có $Q_1 = 22{,}5$ và $Q_3 = 35{,}5$. Khoảng tứ phân vị $\\Delta_Q$ bằng:",
  "options": [
    "$13$",
    "$12$",
    "$58$",
    "$6{,}5$"
  ],
  "answer": 0,
  "explanation": "Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 35{,}5 - 22{,}5 = 13$."
},
{
  "id": "cd13-p5",
  "type": "mcq",
  "question": "[Lớp 12] Một mẫu số liệu ghép nhóm có độ lệch chuẩn $s = 5$. Phương sai $s^2$ của mẫu số liệu đó bằng:",
  "options": [
    "$\\sqrt{5}$",
    "$10$",
    "$25$",
    "$5$"
  ],
  "answer": 2,
  "explanation": "Phương sai bằng bình phương độ lệch chuẩn: $s^2 = 5^2 = 25$."
},
{
  "id": "cd13-p6",
  "type": "mcq",
  "question": "[Lớp 12] Số đặc trưng nào sau đây KHÔNG bị ảnh hưởng bởi các giá trị bất thường (ngoại lệ) quá lớn hoặc quá nhỏ?",
  "options": [
    "Khoảng biến thiên $R$",
    "Khoảng tứ phân vị $\\Delta_Q$",
    "Phương sai $s^2$",
    "Độ lệch chuẩn $s$"
  ],
  "answer": 1,
  "explanation": "Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$ chỉ phụ thuộc vào $50\\%$ số liệu ở giữa nên không bị ảnh hưởng bởi giá trị ngoại lệ."
},
{
  "id": "cd13-p7",
  "type": "short",
  "question": "[Lớp 10] Tính phương sai $s^2$ của mẫu số liệu không ghép nhóm: $3; 5; 7; 9; 11$.",
  "answer": "8",
  "explanation": "Số trung bình $\\bar{x} = 7$. Phương sai $s^2 = \\dfrac{(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2}{5} = \\dfrac{40}{5} = 8$."
},
{
  "id": "cd13-p8",
  "type": "short",
  "question": "[Lớp 11] Cho mẫu số liệu ghép nhóm gồm $2$ nhóm: $[0; 4)$ có tần số $3$ và $[4; 8)$ có tần số $7$. Tính số trung bình $\\bar{x}$ của mẫu số liệu này.",
  "answer": "4.8",
  "explanation": "Giá trị đại diện là $2$ và $6$. Số trung bình $\\bar{x} = \\dfrac{3\\cdot 2 + 7\\cdot 6}{3 + 7} = \\dfrac{48}{10} = 4{,}8$."
},
{
  "id": "cd13-p9",
  "type": "short",
  "question": "[Lớp 12] Tính phương sai $s^2$ của mẫu số liệu ghép nhóm cho bởi bảng dưới đây.",
  "visualHtml": "<div class=\"my-3 overflow-x-auto\">\n  <table class=\"w-full max-w-sm mx-auto border-collapse border border-slate-300 text-xs sm:text-sm text-center bg-white\">\n    <tbody>\n      <tr class=\"bg-slate-50 font-semibold\">\n        <td class=\"border border-slate-300 px-2.5 py-1.5 text-left\">Nhóm</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[10; 20)$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[20; 30)$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$[30; 40)$</td>\n      </tr>\n      <tr>\n        <td class=\"border border-slate-300 px-2.5 py-1.5 font-semibold text-left bg-slate-50\">Tần số</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$4$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$8$</td>\n        <td class=\"border border-slate-300 px-2 py-1.5\">$8$</td>\n      </tr>\n    </tbody>\n  </table>\n</div>",
  "answer": "56",
  "explanation": "Giá trị đại diện: $15, 25, 35$; cỡ mẫu $n = 20$.<br>Số trung bình: $\\bar{x} = \\dfrac{4\\cdot 15 + 8\\cdot 25 + 8\\cdot 35}{20} = 27$.<br>Phương sai: $s^2 = \\dfrac{4(15 - 27)^2 + 8(25 - 27)^2 + 8(35 - 27)^2}{20} = \\dfrac{576 + 32 + 512}{20} = 56$."
}
  ]
};
TOPICS_DATA.push(TOPIC_STATS_ALL_GRADES);
