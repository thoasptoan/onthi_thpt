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

// Bổ sung thêm ví dụ và bài tập Vận dụng cho tất cả 13 chuyên đề + gắn nhãn (Nhận biết / Thông hiểu / Vận dụng)
const ALL_TOPICS_VD_ADDITIONS = {
  "cd-1": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tối ưu lợi nhuận doanh nghiệp bằng hàm bậc ba",
    "problem": "Một doanh nghiệp sản xuất $x$ tấn sản phẩm ($1 \\leqslant x \\leqslant 200$) có lợi nhuận $P(x) = -0{,}002x^3 + 60x - 20$ (triệu đồng). Tìm lợi nhuận lớn nhất có thể đạt được.",
    "solution": "$P'(x) = -0{,}006x^2 + 60 = 0 \\Leftrightarrow x^2 = 10\\,000 \\Leftrightarrow x = 100 \\in [1; 200]$.<br>Tính $P(1) = 39{,}998;\\ P(100) = -2000 + 6000 - 20 = 3980;\\ P(200) = -4020$.<br>Vậy lợi nhuận lớn nhất là $3980$ triệu đồng khi sản xuất $100$ tấn."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tham số để hàm phân thức đồng biến trên từng khoảng",
    "problem": "Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y = \\dfrac{mx - 4}{x - m}$ đồng biến trên từng khoảng xác định.",
    "solution": "Tập xác định $D = \\mathbb{R} \\setminus \\{m\\}$. Đạo hàm $y' = \\dfrac{-m^2 + 4}{(x - m)^2}$.<br>Hàm số đồng biến trên từng khoảng xác định $\\Leftrightarrow -m^2 + 4 > 0 \\Leftrightarrow -2 < m < 2$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán rào vườn sát tường diện tích lớn nhất",
    "problem": "Dùng $40\\ \\text{m}$ lưới để rào ba mặt của một khu vườn hình chữ nhật (mặt còn lại dựa vào tường có sẵn). Tìm diện tích lớn nhất của khu vườn.",
    "solution": "Gọi chiều rộng (vuông góc tường) là $y$, chiều dài (song song tường) là $x$ ($x, y > 0$). Ta có $x + 2y = 40 \\Rightarrow x = 40 - 2y$.<br>Diện tích $S(y) = y(40 - 2y) = -2y^2 + 40y$. Đạo hàm $S'(y) = -4y + 40 = 0 \\Leftrightarrow y = 10 \\Rightarrow S_{\\max} = 200\\ \\text{m}^2$."
  }
],
"practice": [
  {
    "id": "cd1-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Dùng $60\\ \\text{m}$ lưới thép rào ba mặt của một khu vườn hình chữ nhật (mặt thứ tư dựa vào tường sẵn có). Diện tích lớn nhất của khu vườn là bao nhiêu mét vuông?",
    "answer": "450",
    "explanation": "Gọi chiều rộng là $y$, chiều dài $x = 60 - 2y$. Diện tích $S(y) = -2y^2 + 60y$ đạt cực đại tại $y = 15 \\Rightarrow S_{\\max} = 15 \\cdot 30 = 450\\ \\text{m}^2$."
  },
  {
    "id": "cd1-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y = \\dfrac{mx - 9}{x - m}$ đồng biến trên từng khoảng xác định?",
    "answer": "5",
    "explanation": "$y' = \\dfrac{-m^2 + 9}{(x - m)^2} > 0 \\Leftrightarrow m^2 < 9 \\Leftrightarrow -3 < m < 3$. Có $5$ giá trị nguyên: $\\{-2; -1; 0; 1; 2\\}$."
  },
  {
    "id": "cd1-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Từ tấm bìa hình vuông cạnh $12\\ \\text{dm}$, cắt ở $4$ góc $4$ hình vuông bằng nhau cạnh $x$ rồi gấp thành hộp không nắp. Thể tích lớn nhất của chiếc hộp bằng bao nhiêu $\\text{dm}^3$?",
    "answer": "128",
    "explanation": "$V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$ ($0 < x < 6$). $V'(x) = 12x^2 - 96x + 144 = 0 \\Leftrightarrow x = 2$. Suy ra $V_{\\max} = 2\\cdot 8^2 = 128\\ \\text{dm}^3$."
  }
]
  },
  "cd-2": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tính tích phân hàm số cho bởi hai công thức",
    "problem": "Cho hàm số $f(x) = \\begin{cases} 2x & \\text{khi } x \\leqslant 1 \\\\ 3x^2 - 1 & \\text{khi } x > 1 \\end{cases}$. Tính tích phân $I = \\displaystyle\\int_0^2 f(x)\\,dx$.",
    "solution": "Tách cận tại $x = 1$: $I = \\displaystyle\\int_0^1 2x\\,dx + \\displaystyle\\int_1^2 (3x^2 - 1)\\,dx = \\left.x^2\\right|_0^1 + \\left.(x^3 - x)\\right|_1^2 = 1 + (6 - 0) = 7$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tính tích phân bằng phương pháp biến đổi tổng hợp",
    "problem": "Biết $\\displaystyle\\int_0^1 f(x)\\,dx = 4$. Tính tích phân $I = \\displaystyle\\int_0^1 [2f(x) + 3x^2 - 1]\\,dx$.",
    "solution": "$I = 2\\displaystyle\\int_0^1 f(x)\\,dx + \\left.(x^3 - x)\\right|_0^1 = 2\\cdot 4 + (0 - 0) = 8$."
  }
],
"practice": [
  {
    "id": "cd2-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Cho hàm số $f(x) = \\begin{cases} 3x^2 & \\text{khi } x \\leqslant 1 \\\\ 2x + 1 & \\text{khi } x > 1 \\end{cases}$. Tính tích phân $I = \\displaystyle\\int_0^3 f(x)\\,dx$.",
    "answer": "11",
    "explanation": "$I = \\displaystyle\\int_0^1 3x^2\\,dx + \\displaystyle\\int_1^3 (2x + 1)\\,dx = \\left.x^3\\right|_0^1 + \\left.(x^2 + x)\\right|_1^3 = 1 + (12 - 2) = 11$."
  },
  {
    "id": "cd2-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Một đoàn tàu đang chạy với vận tốc $30\\ \\text{m/s}$ thì hãm phanh, chuyển động chậm dần đều với vận tốc $v(t) = 30 - 5t\\ \\text{(m/s)}$. Tính quãng đường tàu đi thêm được cho đến khi dừng hẳn (mét).",
    "answer": "90",
    "explanation": "Tàu dừng khi $30 - 5t = 0 \\Leftrightarrow t = 6\\ \\text{(s)}$. Quãng đường $S = \\displaystyle\\int_0^6 (30 - 5t)\\,dt = \\left.(30t - 2{,}5t^2)\\right|_0^6 = 180 - 90 = 90\\ \\text{m}$."
  }
]
  },
  "cd-3": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Khoảng cách ngắn nhất từ UAV bay thẳng đến gốc tọa độ",
    "problem": "Trong không gian $Oxyz$, một máy bay không người lái bay theo đường thẳng $d: \\begin{cases} x = 3 + 4t \\\\ y = 4 - 3t \\\\ z = 0 \\end{cases}$. Tìm khoảng cách ngắn nhất từ máy bay đến gốc tọa độ $O$.",
    "solution": "Gọi $Q(3 + 4t; 4 - 3t; 0) \\in d$. Ta có:<br>$OQ = \\sqrt{(3 + 4t)^2 + (4 - 3t)^2} = \\sqrt{25t^2 + 25} \\geqslant 5$ (đạt tại $t = 0$). Vậy $d_{\\min} = 5$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Viết phương trình mặt cầu ngoại tiếp tứ diện vuông",
    "problem": "Viết phương trình mặt cầu $(S)$ đi qua $4$ điểm $O(0; 0; 0), A(2; 0; 0), B(0; 4; 0), C(0; 0; 6)$.",
    "solution": "Tâm $I$ có tọa độ bằng nửa tọa độ các đỉnh trên trục: $I(1; 2; 3)$.<br>Bán kính $R = OI = \\sqrt{1^2 + 2^2 + 3^2} = \\sqrt{14}$.<br>Phương trình $(S): (x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 14$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tìm điểm trên trục tọa độ cách đều hai điểm cho trước",
    "problem": "Tìm điểm $M$ trên trục $Ox$ sao cho $M$ cách đều hai điểm $A(1; 2; 3)$ và $B(3; 0; 1)$.",
    "solution": "Gọi $M(x; 0; 0) \\in Ox$. Điều kiện $MA^2 = MB^2 \\Leftrightarrow (x - 1)^2 + 4 + 9 = (x - 3)^2 + 0 + 1 \\Leftrightarrow 4x = -4 \\Leftrightarrow x = -1$. Vậy $M(-1; 0; 0)$."
  }
],
"practice": [
  {
    "id": "cd3-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Trong không gian $Oxyz$, một máy bay không người lái bay theo đường thẳng $x = 3 + 4t,\\ y = 4 - 3t,\\ z = 0$. Khoảng cách ngắn nhất từ máy bay đến gốc tọa độ $O(0; 0; 0)$ bằng bao nhiêu?",
    "answer": "5",
    "explanation": "$OQ = \\sqrt{(3 + 4t)^2 + (4 - 3t)^2} = \\sqrt{25t^2 + 25} \\geqslant 5$. Khoảng cách ngắn nhất bằng $5$."
  },
  {
    "id": "cd3-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Tìm hoành độ của điểm $M(x_0; 0; 0)$ nằm trên trục $Ox$ sao cho $M$ cách đều hai điểm $A(1; 2; 2)$ và $B(5; 0; 0)$.",
    "answer": "2",
    "explanation": "$MA^2 = MB^2 \\Leftrightarrow (x_0 - 1)^2 + 4 + 4 = (x_0 - 5)^2 \\Leftrightarrow -2x_0 + 9 = -10x_0 + 25 \\Leftrightarrow 8x_0 = 16 \\Leftrightarrow x_0 = 2$."
  },
  {
    "id": "cd3-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Trong không gian $Oxyz$, mặt cầu $(S)$ tâm $I(1; -2; 2)$ tiếp xúc với mặt phẳng $(P): 2x - y + 2z + 1 = 0$. Bán kính $R$ của mặt cầu $(S)$ bằng bao nhiêu?",
    "answer": "3",
    "explanation": "Mặt cầu tiếp xúc $(P)$ nên $R = d(I, (P)) = \\dfrac{|2(1) - (-2) + 2(2) + 1|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\dfrac{9}{3} = 3$."
  }
]
  },
  "cd-4": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Ứng dụng công thức Bayes trong xét nghiệm y tế",
    "problem": "Tỷ lệ mắc bệnh $X$ trong cộng đồng là $2\\%$. Xét nghiệm cho kết quả dương tính đúng $95\\%$ ở người bệnh và dương tính giả $5\\%$ ở người khỏe. Chọn ngẫu nhiên một người có kết quả dương tính, tính xác suất người đó thực sự mắc bệnh (làm tròn đến hàng phần trăm).",
    "solution": "$P(\\text{DT}) = 0{,}02\\cdot 0{,}95 + 0{,}98\\cdot 0{,}05 = 0{,}019 + 0{,}049 = 0{,}068$.<br>Theo công thức Bayes: $P(\\text{Bệnh}\\mid\\text{DT}) = \\dfrac{0{,}019}{0{,}068} \\approx 0{,}28$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Xác suất tổng 4 số là số chẵn",
    "problem": "Từ tập $\\{1; 2; \\dots; 10\\}$, chọn ngẫu nhiên $4$ số. Tính xác suất để tổng $4$ số đó là số chẵn (làm tròn đến hàng phần trăm).",
    "solution": "Có $5$ số chẵn và $5$ số lẻ. Tổng $4$ số là chẵn khi số số lẻ là $0, 2$ hoặc $4$:<br>$n(A) = C_5^4 + C_5^2\\cdot C_5^2 + C_5^4 = 5 + 100 + 5 = 110$.<br>$n(\\Omega) = C_{10}^4 = 210 \\Rightarrow P = \\dfrac{110}{210} = \\dfrac{11}{21} \\approx 0{,}52$."
  }
],
"practice": [
  {
    "id": "cd4-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Hai nhà máy I và II lần lượt sản xuất $70\\%$ và $30\\%$ tổng sản phẩm, với tỷ lệ phế phẩm tương ứng là $1\\%$ và $4\\%$. Lấy ngẫu nhiên $1$ sản phẩm thấy là phế phẩm. Tính xác suất sản phẩm đó do nhà máy II sản xuất (làm tròn đến hàng phần trăm).",
    "answer": "0.63",
    "explanation": "$P(\\text{PP}) = 0{,}7\\cdot 0{,}01 + 0{,}3\\cdot 0{,}04 = 0{,}007 + 0{,}012 = 0{,}019$.<br>Theo Bayes: $P(\\text{II}\\mid\\text{PP}) = \\dfrac{0{,}012}{0{,}019} \\approx 0{,}63$."
  },
  {
    "id": "cd4-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Gieo đồng thời $2$ con xúc xắc cân đối. Biết rằng có ít nhất một con xuất hiện mặt $6$ chấm, tính xác suất để tổng số chấm hai con chia hết cho $4$ (làm tròn đến hàng phần trăm).",
    "answer": "0.27",
    "explanation": "Có $11$ kết quả có ít nhất một mặt $6$, trong đó các cặp tổng chia hết cho $4$ là $(6; 2), (2; 6), (6; 6)$ ($3$ cặp). Vậy $P = \\dfrac{3}{11} \\approx 0{,}27$."
  }
]
  },
  "cd-5": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Mô hình vòng quay Ferris (hàm cosin thực tế)",
    "problem": "Độ cao $h$ (mét) của một cabin đu quay sau $t$ phút là $h(t) = 15 - 12\\cos\\left(\\dfrac{\\pi}{15}t\\right)$. Tìm thời điểm đầu tiên ($t > 0$) cabin đạt độ cao lớn nhất $27\\ \\text{m}$.",
    "solution": "$h(t) = 27 \\Leftrightarrow \\cos\\left(\\dfrac{\\pi}{15}t\\right) = -1 \\Leftrightarrow \\dfrac{\\pi}{15}t = \\pi + k2\\pi \\Leftrightarrow t = 15 + 30k$.<br>Thời điểm đầu tiên ứng với $k = 0 \\Rightarrow t = 15$ phút."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Giải phương trình lượng giác đưa về tích",
    "problem": "Tìm số nghiệm của phương trình $\\sin 2x - \\cos x = 0$ trên đoạn $[0; \\pi]$.",
    "solution": "$2\\sin x\\cos x - \\cos x = 0 \\Leftrightarrow \\cos x(2\\sin x - 1) = 0$.<br>• $\\cos x = 0 \\Rightarrow x = \\dfrac{\\pi}{2}$. &nbsp; • $\\sin x = \\dfrac{1}{2} \\Rightarrow x = \\dfrac{\\pi}{6};\\ x = \\dfrac{5\\pi}{6}$.<br>Vậy phương trình có $3$ nghiệm trên $[0; \\pi]$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Mô hình số giờ nắng trong ngày theo mùa",
    "problem": "Số giờ có ánh sáng mặt trời của một thành phố vào ngày thứ $t$ trong năm là $d(t) = 3\\sin\\left[\\dfrac{\\pi}{182}(t - 80)\\right] + 12$. Hỏi ngày có nhiều giờ nắng nhất có bao nhiêu giờ nắng?",
    "solution": "Vì $\\sin\\alpha \\leqslant 1$ nên $d(t) \\leqslant 3\\cdot 1 + 12 = 15$ giờ (đạt khi $\\dfrac{\\pi}{182}(t - 80) = \\dfrac{\\pi}{2} \\Leftrightarrow t = 171$)."
  }
],
"practice": [
  {
    "id": "cd5-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Mực nước thủy triều tại một cảng biển vào giờ thứ $t$ ($0 \\leqslant t \\leqslant 24$) là $h(t) = 3\\cos\\left(\\dfrac{\\pi}{6}t\\right) + 12$ (mét). Mực nước cao nhất tại cảng bằng bao nhiêu mét?",
    "answer": "15",
    "explanation": "Vì $\\cos\\left(\\dfrac{\\pi}{6}t\\right) \\leqslant 1$ nên $h_{\\max} = 3\\cdot 1 + 12 = 15\\ \\text{m}$."
  },
  {
    "id": "cd5-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Phương trình $\\sin 2x = \\sin x$ có bao nhiêu nghiệm trên đoạn $[0; \\pi]$?",
    "answer": "3",
    "explanation": "$\\sin 2x = \\sin x \\Leftrightarrow 2x = x + k2\\pi$ hoặc $2x = \\pi - x + k2\\pi \\Leftrightarrow x = k2\\pi$ hoặc $x = \\dfrac{\\pi}{3} + k\\dfrac{2\\pi}{3}$. Trên $[0; \\pi]$ có $3$ nghiệm: $0;\\ \\dfrac{\\pi}{3};\\ \\pi$."
  },
  {
    "id": "cd5-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Độ cao của một cabin đu quay sau $t$ phút là $h(t) = 20 - 15\\cos\\left(\\dfrac{\\pi}{10}t\\right)$ (mét). Sau bao nhiêu phút kể từ lúc $t = 0$, cabin đạt độ cao lớn nhất lần đầu tiên?",
    "answer": "10",
    "explanation": "$h(t)$ lớn nhất khi $\\cos\\left(\\dfrac{\\pi}{10}t\\right) = -1 \\Leftrightarrow \\dfrac{\\pi}{10}t = \\pi \\Leftrightarrow t = 10$ phút."
  }
]
  },
  "cd-6": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán rạp chiếu phim (ứng dụng cấp số cộng)",
    "problem": "Một rạp chiếu phim có $15$ hàng ghế, hàng đầu tiên có $12$ ghế, mỗi hàng sau nhiều hơn hàng liền trước $2$ ghế. Tính tổng số ghế của rạp.",
    "solution": "Số ghế mỗi hàng lập thành CSC có $u_1 = 12, d = 2, n = 15$.<br>Tổng số ghế: $S_{15} = \\dfrac{15[2\\cdot 12 + 14\\cdot 2]}{2} = \\dfrac{15\\cdot 52}{2} = 390$ ghế."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Sự nhân đôi của vi khuẩn (ứng dụng cấp số nhân)",
    "problem": "Một quần thể vi khuẩn ban đầu có $100$ tế bào và cứ sau $20$ phút lại nhân đôi. Hỏi sau $2$ giờ có bao nhiêu tế bào?",
    "solution": "Trong $2$ giờ ($120$ phút) có $6$ lần nhân đôi. Số tế bào là $100\\cdot 2^6 = 6400$ tế bào."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tổng cấp số nhân lùi vô hạn",
    "problem": "Tính tổng của cấp số nhân lùi vô hạn $S = 1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dots$",
    "solution": "Đây là CSN lùi vô hạn có $u_1 = 1$ và $q = \\dfrac{1}{2}$ ($|q| < 1$): $S = \\dfrac{u_1}{1 - q} = \\dfrac{1}{1 - 1/2} = 2$."
  }
],
"practice": [
  {
    "id": "cd6-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Một rạp hát có $10$ hàng ghế, hàng đầu có $15$ ghế, mỗi hàng sau có nhiều hơn hàng trước $3$ ghế. Tổng số ghế của rạp hát là bao nhiêu?",
    "answer": "285",
    "explanation": "$S_{10} = \\dfrac{10[2\\cdot 15 + 9\\cdot 3]}{2} = 5\\cdot 57 = 285$ ghế."
  },
  {
    "id": "cd6-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Thả một quả bóng từ độ cao $16\\ \\text{m}$ xuống mặt đất; sau mỗi lần chạm đất, bóng nảy lên độ cao bằng $\\dfrac{1}{2}$ độ cao trước đó. Tính tổng quãng đường bóng đi được cho đến khi dừng hẳn (mét).",
    "answer": "48",
    "explanation": "Tổng quãng đường $S = 16 + 2\\left(8 + 4 + 2 + \\dots\\right) = 16 + 2\\cdot\\dfrac{8}{1 - 1/2} = 16 + 32 = 48\\ \\text{m}$."
  },
  {
    "id": "cd6-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Một người tiết kiệm tháng đầu $2$ triệu đồng, từ tháng thứ hai trở đi mỗi tháng gửi tăng thêm $0{,}5$ triệu đồng so với tháng liền trước. Sau $12$ tháng tổng số tiền người đó đã gửi là bao nhiêu triệu đồng?",
    "answer": "57",
    "explanation": "CSC có $u_1 = 2, d = 0{,}5, n = 12 \\Rightarrow S_{12} = \\dfrac{12[2\\cdot 2 + 11\\cdot 0{,}5]}{2} = 6\\cdot 9{,}5 = 57$ triệu đồng."
  }
]
  },
  "cd-7": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán chu kì bán rã chất phóng xạ",
    "problem": "Một chất phóng xạ có chu kì bán rã $T = 5$ ngày. Ban đầu có $160\\ \\text{g}$ chất đó. Hỏi sau $15$ ngày còn lại bao nhiêu gam?",
    "solution": "Áp dụng công thức $m(t) = m_0\\left(\\dfrac{1}{2}\\right)^{t/T} = 160\\cdot\\left(\\dfrac{1}{2}\\right)^{15/5} = \\dfrac{160}{8} = 20\\ \\text{g}$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán cường độ âm (dB)",
    "problem": "Mức cường độ âm tính theo công thức $L = 10\\log\\dfrac{I}{I_0}$ (dB). Nếu cường độ âm $I$ tăng gấp $100$ lần thì mức cường độ âm $L$ tăng thêm bao nhiêu dB?",
    "solution": "$L_2 - L_1 = 10\\log\\dfrac{100I}{I_0} - 10\\log\\dfrac{I}{I_0} = 10\\log 100 = 20\\ \\text{dB}$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Giải phương trình mũ bằng ẩn phụ",
    "problem": "Giải phương trình $4^x - 3\\cdot 2^x + 2 = 0$.",
    "solution": "Đặt $t = 2^x > 0$. Phương trình thành $t^2 - 3t + 2 = 0 \\Leftrightarrow t = 1$ hoặc $t = 2$.<br>Suy ra $2^x = 1 \\Leftrightarrow x = 0$ hoặc $2^x = 2 \\Leftrightarrow x = 1$."
  }
],
"practice": [
  {
    "id": "cd7-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Gửi $200$ triệu đồng tiết kiệm với lãi suất $8\\%$/năm theo thể thức lãi kép. Hỏi sau ít nhất bao nhiêu năm nguyên thì tổng số tiền thu được vượt quá $300$ triệu đồng?",
    "answer": "6",
    "explanation": "$200(1{,}08)^n > 300 \\Leftrightarrow (1{,}08)^n > 1{,}5 \\Leftrightarrow n > \\log_{1{,}08}(1{,}5) \\approx 5{,}27$. Vậy cần ít nhất $6$ năm."
  },
  {
    "id": "cd7-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Một mẫu chất phóng xạ có chu kì bán rã $10$ ngày, khối lượng ban đầu $80\\ \\text{g}$. Sau $30$ ngày, khối lượng chất phóng xạ còn lại là bao nhiêu gam?",
    "answer": "10",
    "explanation": "$m(30) = 80\\cdot\\left(\\dfrac{1}{2}\\right)^{30/10} = \\dfrac{80}{8} = 10\\ \\text{g}$."
  },
  {
    "id": "cd7-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Có bao nhiêu số nguyên $x$ thỏa mãn bất phương trình $\\log_2(x - 1) \\leqslant 3$?",
    "answer": "8",
    "explanation": "Điều kiện $x > 1$. BPT $\\Leftrightarrow x - 1 \\leqslant 2^3 = 8 \\Leftrightarrow x \\leqslant 9$. Các nghiệm nguyên là $\\{2; 3; \\dots; 9\\}$, có $8$ số."
  }
]
  },
  "cd-8": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tính thể tích khối chóp cụt đều",
    "problem": "Tính thể tích khối chóp cụt đều có chiều cao $h = 3$, diện tích đáy nhỏ $S_1 = 4$ và diện tích đáy lớn $S_2 = 9$.",
    "solution": "Áp dụng công thức $V = \\dfrac{h}{3}(S_1 + S_2 + \\sqrt{S_1 S_2}) = \\dfrac{3}{3}(4 + 9 + \\sqrt{36}) = 19$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tính góc phẳng nhị diện trong hình chóp",
    "problem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, $SA \\perp (ABCD)$ và $SA = a\\sqrt{3}$. Tính số đo góc phẳng nhị diện $[S, CD, A]$.",
    "solution": "Vì $CD \\perp AD$ và $CD \\perp SA$ nên $CD \\perp (SAD)$, suy ra $CD \\perp SD$ và $CD \\perp AD$.<br>Góc phẳng nhị diện là $\\widehat{SDA}$: $\\tan\\widehat{SDA} = \\dfrac{SA}{AD} = \\sqrt{3} \\Rightarrow \\widehat{SDA} = 60^\\circ$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Khoảng cách giữa hai đường thẳng chéo nhau trong lập phương",
    "problem": "Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $a$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AA'$ và $BD$.",
    "solution": "Gọi $O$ là tâm hình vuông $ABCD$. Ta có $AO \\perp BD$ và $AO \\perp AA'$ nên $AO$ là đoạn vuông góc chung.<br>Vậy $d(AA', BD) = AO = \\dfrac{a\\sqrt{2}}{2}$."
  }
],
"practice": [
  {
    "id": "cd8-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Tính thể tích khối chóp cụt đều có chiều cao $h = 6$, diện tích hai đáy lần lượt là $S_1 = 4$ và $S_2 = 16$.",
    "answer": "56",
    "explanation": "$V = \\dfrac{6}{3}(4 + 16 + \\sqrt{4\\cdot 16}) = 2(20 + 8) = 56$."
  },
  {
    "id": "cd8-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2$, $SA \\perp (ABCD)$ và $SA = 2$. Số đo góc phẳng nhị diện $[S, BC, A]$ bằng bao nhiêu độ?",
    "answer": "45",
    "explanation": "Vì $BC \\perp AB$ và $BC \\perp SA$ nên góc phẳng nhị diện là $\\widehat{SBA}$. Ta có $\\tan\\widehat{SBA} = \\dfrac{SA}{AB} = 1 \\Rightarrow \\widehat{SBA} = 45^\\circ$."
  },
  {
    "id": "cd8-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Cho tứ diện $O.ABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = 3\\sqrt{3}$. Khoảng cách từ $O$ đến mặt phẳng $(ABC)$ bằng bao nhiêu?",
    "answer": "3",
    "explanation": "$\\dfrac{1}{d^2} = \\dfrac{1}{27} + \\dfrac{1}{27} + \\dfrac{1}{27} = \\dfrac{1}{9} \\Rightarrow d = 3$."
  }
]
  },
  "cd-9": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán sản xuất tối đa hóa lợi nhuận",
    "problem": "Một xưởng làm $x$ sản phẩm $A$ và $y$ sản phẩm $B$ thỏa mãn $x + y \\leqslant 10,\\ 2x + y \\leqslant 14,\\ x \\geqslant 0,\\ y \\geqslant 0$. Lãi mỗi sản phẩm $A$ là $30$ nghìn, $B$ là $20$ nghìn. Tìm lợi nhuận lớn nhất.",
    "solution": "Miền nghiệm có các đỉnh $(0; 0), (7; 0), (4; 6), (0; 10)$.<br>Tính $F(x, y) = 30x + 20y$ tại các đỉnh: $0;\\ 210;\\ 240;\\ 200$. Vậy lợi nhuận lớn nhất là $240$ nghìn đồng tại $(4; 6)$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán tối thiểu hóa chi phí đầu tư",
    "problem": "Tìm chi phí nhỏ nhất $T = 20x + 30y$ (triệu đồng) thỏa mãn $x + 2y \\geqslant 8,\\ 3x + y \\geqslant 9,\\ x \\geqslant 0,\\ y \\geqslant 0$.",
    "solution": "Các đỉnh của miền nghiệm là $(0; 9), (2; 3), (8; 0)$.<br>Tính $T$ tại các đỉnh: $T(0; 9) = 270;\\ T(2; 3) = 130;\\ T(8; 0) = 160$. Vậy $T_{\\min} = 130$ triệu đồng."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Bài toán vận tải hai loại xe (dạng đề 2026)",
    "problem": "Cần chở ít nhất $10$ tấn hàng bằng xe $X$ (chở $3$ tấn, giá $4$ triệu) và xe $Y$ (chở $2$ tấn, giá $3$ triệu), số xe mỗi loại nguyên không âm. Tìm chi phí thấp nhất.",
    "solution": "Ràng buộc $3x + 2y \\geqslant 10$ ($x, y \\in \\mathbb{N}$), tối thiểu $T = 4x + 3y$.<br>Thử các cặp $(x; y)$: $(4; 0) \\to 16$; $(3; 1) \\to 15$; $(2; 2) \\to 14$; $(1; 4) \\to 16$; $(0; 5) \\to 15$. Vậy $T_{\\min} = 14$ triệu."
  }
],
"practice": [
  {
    "id": "cd9-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Xưởng may sản xuất $x$ áo và $y$ quần thỏa mãn $x + y \\leqslant 10,\\ 2x + y \\leqslant 14,\\ x \\geqslant 0,\\ y \\geqslant 0$. Biết lãi mỗi áo là $30$ nghìn và mỗi quần là $20$ nghìn. Tìm lợi nhuận lớn nhất (nghìn đồng).",
    "answer": "240",
    "explanation": "Đỉnh miền nghiệm là $(0; 0), (7; 0), (4; 6), (0; 10)$. Tại $(4; 6)$: $F = 30(4) + 20(6) = 240$ nghìn đồng (lớn nhất)."
  },
  {
    "id": "cd9-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Tìm giá trị nhỏ nhất của chi phí $T = 20x + 30y$ (triệu đồng) với $x, y \\geqslant 0$ thỏa mãn $x + 2y \\geqslant 8$ và $3x + y \\geqslant 9$.",
    "answer": "130",
    "explanation": "Các đỉnh $(0; 9), (2; 3), (8; 0)$ cho $T$ lần lượt là $270;\\ 130;\\ 160$. Vậy $T_{\\min} = 130$."
  },
  {
    "id": "cd9-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Tìm chi phí nhỏ nhất $T = 10x + 12y$ với $x, y \\in \\mathbb{N}$ thỏa mãn $2x + y \\geqslant 5$ và $x + 2y \\geqslant 4$.",
    "answer": "32",
    "explanation": "Xét các cặp nguyên gần giao điểm $(2; 1)$: tại $(2; 1)$ thỏa mãn cả $2$ BPT và cho $T = 10(2) + 12(1) = 32$ (nhỏ nhất)."
  }
]
  },
  "cd-10": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Xếp hàng sao cho không có hai nữ đứng cạnh nhau",
    "problem": "Có bao nhiêu cách xếp $4$ bạn nam và $3$ bạn nữ thành một hàng ngang sao cho không có hai bạn nữ nào đứng cạnh nhau?",
    "solution": "Xếp $4$ nam trước: $4! = 24$ cách, tạo ra $5$ khoảng trống (kể cả hai đầu).<br>Xếp $3$ nữ vào $5$ khoảng trống đó: $A_5^3 = 60$ cách. Tổng số cách: $24\\cdot 60 = 1440$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tìm hệ số trong khai triển nhị thức Newton có dấu trừ",
    "problem": "Tìm hệ số của $x^3$ trong khai triển $(2x - 1)^5$.",
    "solution": "Số hạng chứa $x^3$ là $C_5^2 (2x)^3 (-1)^2 = 10 \\cdot 8x^3 \\cdot 1 = 80x^3$. Vậy hệ số là $80$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Chọn nhóm có đủ cả nam và nữ (dùng biến cố đối)",
    "problem": "Từ $5$ nam và $4$ nữ, chọn ra $4$ học sinh. Hỏi có bao nhiêu cách chọn sao cho có đủ cả nam và nữ?",
    "solution": "Số cách chọn tùy ý là $C_9^4 = 126$. Loại đi trường hợp toàn nam ($C_5^4 = 5$) và toàn nữ ($C_4^4 = 1$).<br>Số cách thỏa mãn: $126 - 5 - 1 = 120$ cách."
  }
],
"practice": [
  {
    "id": "cd10-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Có bao nhiêu cách xếp $3$ bạn nam và $2$ bạn nữ thành một hàng ngang sao cho hai bạn nữ luôn đứng cạnh nhau?",
    "answer": "48",
    "explanation": "Buộc $2$ nữ thành $1$ khối ($2! = 2$ cách hoán đổi), xếp khối này cùng $3$ nam có $4! = 24$ cách. Tổng $24\\cdot 2 = 48$ cách."
  },
  {
    "id": "cd10-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Tìm hệ số của $x^2$ trong khai triển $(3x - 2)^4$.",
    "answer": "216",
    "explanation": "Số hạng chứa $x^2$ là $C_4^2 (3x)^2 (-2)^2 = 6\\cdot 9\\cdot 4 x^2 = 216x^2$. Hệ số là $216$."
  },
  {
    "id": "cd10-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Từ $6$ nam và $4$ nữ, chọn ngẫu nhiên $3$ học sinh. Gọi $P$ là xác suất để chọn được ít nhất $1$ học sinh nữ. Tính giá trị $120P$.",
    "answer": "100",
    "explanation": "$n(\\Omega) = C_{10}^3 = 120$. Số cách chọn toàn nam là $C_6^3 = 20 \\Rightarrow n(A) = 120 - 20 = 100 \\Rightarrow 120P = 100$."
  }
]
  },
  "cd-11": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Quỹ đạo ném bóng dạng Parabol",
    "problem": "Một quả bóng rổ được ném lên theo quỹ đạo parabol $h(x) = -0{,}1x^2 + x + 2$ (mét). Tìm độ cao lớn nhất mà quả bóng đạt được.",
    "solution": "Hoành độ đỉnh $x_I = -\\dfrac{1}{2(-0{,}1)} = 5$. Độ cao lớn nhất $h_{\\max} = h(5) = -2{,}5 + 5 + 2 = 4{,}5\\ \\text{m}$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tìm tham số m để tam thức bậc hai luôn dương",
    "problem": "Tìm tất cả giá trị của tham số $m$ để $x^2 - 2mx + m + 6 > 0$ với mọi $x \\in \\mathbb{R}$.",
    "solution": "Vì $a = 1 > 0$, yêu cầu tương đương $\\Delta' = m^2 - (m + 6) < 0 \\Leftrightarrow m^2 - m - 6 < 0 \\Leftrightarrow -2 < m < 3$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tối đa hóa doanh thu theo giá bán",
    "problem": "Một cửa hàng bán áo giá $200$ nghìn/chiếc thì bán được $100$ chiếc/tháng; cứ giảm giá $10$ nghìn thì bán thêm được $10$ chiếc. Tìm doanh thu lớn nhất (triệu đồng).",
    "solution": "Gọi số lần giảm $10$ nghìn là $x$. Doanh thu $R(x) = (200 - 10x)(100 + 10x) = -100x^2 + 1000x + 20\\,000$.<br>Đạt cực đại tại $x = 5 \\Rightarrow R_{\\max} = 22\\,500$ nghìn $= 22{,}5$ triệu đồng."
  }
],
"practice": [
  {
    "id": "cd11-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Rạp chiếu phim bán vé $100$ nghìn đồng thì có $200$ khách; cứ giảm giá vé $10$ nghìn đồng thì có thêm $40$ khách. Doanh thu lớn nhất rạp có thể đạt được là bao nhiêu triệu đồng?",
    "answer": "22.5",
    "explanation": "$R(x) = (100 - 10x)(200 + 40x) = -400x^2 + 2000x + 20\\,000$ đạt cực đại tại $x = 2{,}5 \\Rightarrow R_{\\max} = 22\\,500$ nghìn $= 22{,}5$ triệu."
  },
  {
    "id": "cd11-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Có bao nhiêu giá trị nguyên của tham số $m$ để $x^2 - 2mx + m + 2 > 0$ với mọi $x \\in \\mathbb{R}$?",
    "answer": "2",
    "explanation": "$\\Delta' = m^2 - m - 2 < 0 \\Leftrightarrow -1 < m < 2$. Có $2$ giá trị nguyên là $m \\in \\{0; 1\\}$."
  },
  {
    "id": "cd11-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Một quả bóng được đá lên với độ cao theo thời gian $t$ (giây) là $h(t) = -5t^2 + 20t + 1$ (mét). Độ cao lớn nhất bóng đạt được là bao nhiêu mét?",
    "answer": "21",
    "explanation": "Đỉnh tại $t = -\\dfrac{20}{2(-5)} = 2\\ \\text{(s)} \\Rightarrow h_{\\max} = -5(4) + 20(2) + 1 = 21\\ \\text{m}$."
  }
]
  },
  "cd-12": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Đo chiều cao tòa tháp bằng hệ thức lượng tam giác",
    "problem": "Từ điểm $A$ trên mặt đất nhìn đỉnh tháp với góc nâng $30^\\circ$, đi thẳng về phía chân tháp $20\\ \\text{m}$ tới $B$ nhìn đỉnh tháp với góc nâng $45^\\circ$. Tính chiều cao $h$ của tháp (làm tròn đến hàng phần mười).",
    "solution": "Ta có $h(\\cot 30^\\circ - \\cot 45^\\circ) = 20 \\Leftrightarrow h(\\sqrt{3} - 1) = 20 \\Rightarrow h = \\dfrac{20}{\\sqrt{3} - 1} = 10(\\sqrt{3} + 1) \\approx 27{,}3\\ \\text{m}$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Độ dài dây cung đường tròn (ứng dụng vùng chiếu sáng)",
    "problem": "Trong $Oxy$, trạm hải đăng đặt tại $O(0; 0)$ chiếu sáng trong bán kính $R = 10\\ \\text{km}$. Một con tàu chạy theo đường thẳng $3x + 4y - 30 = 0$. Tính quãng đường tàu đi trong vùng chiếu sáng.",
    "solution": "Khoảng cách $d(O, d) = \\dfrac{|-30|}{5} = 6\\ \\text{km}$. Độ dài dây cung $L = 2\\sqrt{R^2 - d^2} = 2\\sqrt{10^2 - 6^2} = 16\\ \\text{km}$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tính góc tam giác khi biết độ dài ba cạnh",
    "problem": "Cho tam giác $ABC$ có $AB = 3, AC = 5, BC = 7$. Tính số đo góc $\\widehat{A}$.",
    "solution": "Theo định lí côsin: $\\cos A = \\dfrac{AB^2 + AC^2 - BC^2}{2\\cdot AB\\cdot AC} = \\dfrac{9 + 25 - 49}{30} = -\\dfrac{1}{2} \\Rightarrow \\widehat{A} = 120^\\circ$."
  }
],
"practice": [
  {
    "id": "cd12-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Trong mặt phẳng $Oxy$, một con tàu chạy thẳng theo đường $3x + 4y - 25 = 0$. Trạm hải đăng đặt tại $O(0; 0)$ có bán kính chiếu sáng $13\\ \\text{km}$. Độ dài đoạn đường tàu nằm trong vùng chiếu sáng bằng bao nhiêu km?",
    "answer": "24",
    "explanation": "$d(O, d) = \\dfrac{|-25|}{\\sqrt{3^2 + 4^2}} = 5\\ \\text{km}$. Đoạn đường trong vùng sáng là $L = 2\\sqrt{13^2 - 5^2} = 2\\cdot 12 = 24\\ \\text{km}$."
  },
  {
    "id": "cd12-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Cho tam giác $ABC$ có $AB = 3, AC = 5, BC = 7$. Số đo góc $\\widehat{A}$ bằng bao nhiêu độ?",
    "answer": "120",
    "explanation": "$\\cos A = \\dfrac{3^2 + 5^2 - 7^2}{2\\cdot 3\\cdot 5} = -\\dfrac{1}{2} \\Rightarrow \\widehat{A} = 120^\\circ$."
  },
  {
    "id": "cd12-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Trong mặt phẳng $Oxy$, đường tròn $(C): x^2 + y^2 - 6x + 8y = 0$ cắt trục hoành $Ox$ tại $O(0; 0)$ và $A$ ($A \\neq O$). Độ dài đoạn thẳng $OA$ bằng bao nhiêu?",
    "answer": "6",
    "explanation": "Cho $y = 0 \\Rightarrow x^2 - 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 6$. Vậy $A(6; 0) \\Rightarrow OA = 6$."
  }
]
  },
  "cd-13": {
"examples": [
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tính tứ phân vị Q1, Q3 và khoảng tứ phân vị mẫu ghép nhóm",
    "problem": "Cho mẫu số liệu ghép nhóm: $[10; 20)$ tần số $6$; $[20; 30)$ tần số $10$; $[30; 40)$ tần số $14$; $[40; 50)$ tần số $10$. Tính $Q_1, Q_3$ và $\\Delta_Q$.",
    "solution": "Cỡ mẫu $n = 40$.<br>• $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 \\in [20; 30)$: $Q_1 = 20 + \\dfrac{10 - 6}{10}\\cdot 10 = 24$.<br>• $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 \\in [30; 40)$ (tích lũy trước là $16$): $Q_3 = 30 + \\dfrac{30 - 16}{14}\\cdot 10 = 40$.<br>Vậy $\\Delta_Q = Q_3 - Q_1 = 40 - 24 = 16$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: Tìm tần số còn thiếu khi biết số trung bình mẫu ghép nhóm",
    "problem": "Mẫu số liệu gồm $3$ nhóm $[0; 10)$ tần số $2$; $[10; 20)$ tần số $x$; $[20; 30)$ tần số $3$ có số trung bình $\\bar{x} = 16$. Tìm $x$.",
    "solution": "Giá trị đại diện là $5, 15, 25$. Ta có $\\dfrac{2\\cdot 5 + 15x + 3\\cdot 25}{5 + x} = 16 \\Leftrightarrow 85 + 15x = 80 + 16x \\Leftrightarrow x = 5$."
  },
  {
    "level": "Vận dụng",
    "title": "Ví dụ: So sánh độ đồng đều giữa hai dây chuyền sản xuất",
    "problem": "Khối lượng sản phẩm của Máy $A$ có $\\bar{x}_A = 500\\ \\text{g}, s_A^2 = 16$; Máy $B$ có $\\bar{x}_B = 500\\ \\text{g}, s_B^2 = 9$. Hỏi máy nào đóng gói đồng đều hơn và độ lệch chuẩn chênh nhau bao nhiêu gam?",
    "solution": "Ta có $s_A = \\sqrt{16} = 4\\ \\text{g}$, $s_B = \\sqrt{9} = 3\\ \\text{g}$. Vì $s_B < s_A$ nên Máy $B$ đóng gói đồng đều hơn, độ lệch chuẩn chênh nhau $1\\ \\text{g}$."
  }
],
"practice": [
  {
    "id": "cd13-vd1",
    "level": "Vận dụng",
    "type": "short",
    "question": "Một mẫu số liệu ghép nhóm gồm $[0; 10)$ tần số $2$, $[10; 20)$ tần số $x$ và $[20; 30)$ tần số $3$ có số trung bình $\\bar{x} = 16$. Tìm giá trị của $x$.",
    "answer": "5",
    "explanation": "$\\dfrac{2\\cdot 5 + 15x + 3\\cdot 25}{5 + x} = 16 \\Leftrightarrow 85 + 15x = 80 + 16x \\Leftrightarrow x = 5$."
  },
  {
    "id": "cd13-vd2",
    "level": "Vận dụng",
    "type": "short",
    "question": "Cho mẫu số liệu ghép nhóm: $[10; 20)$ tần số $6$; $[20; 30)$ tần số $10$; $[30; 40)$ tần số $14$; $[40; 50)$ tần số $10$. Tính tứ phân vị thứ nhất $Q_1$.",
    "answer": "24",
    "explanation": "$n = 40 \\Rightarrow \\dfrac{n}{4} = 10$. Nhóm chứa $Q_1$ là $[20; 30)$ ($C = 6, n_m = 10$): $Q_1 = 20 + \\dfrac{10 - 6}{10}\\cdot 10 = 24$."
  },
  {
    "id": "cd13-vd3",
    "level": "Vận dụng",
    "type": "short",
    "question": "Với bảng số liệu ở câu trên ($[10; 20): 6;\\ [20; 30): 10;\\ [30; 40): 14;\\ [40; 50): 10$), hãy tính khoảng tứ phân vị $\\Delta_Q$.",
    "answer": "16",
    "explanation": "Ta có $Q_1 = 24$ và $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 = 30 + \\dfrac{30 - 16}{14}\\cdot 10 = 40$. Vậy $\\Delta_Q = 40 - 24 = 16$."
  }
]
  }
};
TOPICS_DATA.forEach((topic) => {
  const add = ALL_TOPICS_VD_ADDITIONS[topic.id];
  if (add) {
    topic.examples.push(...add.examples);
    topic.practice.push(...add.practice);
  }

  // Áp dụng bảng mức độ đã rà soát thủ công chuẩn Ma trận Bộ GD&ĐT cho toàn bộ ví dụ
  const EXACT_EX_LEVELS = {"cd-1": ["Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Nhận biết", "Thông hiểu", "Thông hiểu", "Vận dụng", "Thông hiểu", "Nhận biết", "Thông hiểu", "Vận dụng cao", "Vận dụng", "Vận dụng", "Vận dụng"], "cd-2": ["Nhận biết", "Thông hiểu", "Nhận biết", "Nhận biết", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Vận dụng cao", "Vận dụng", "Vận dụng cao", "Vận dụng", "Vận dụng cao", "Thông hiểu", "Thông hiểu"], "cd-3": ["Nhận biết", "Thông hiểu", "Nhận biết", "Thông hiểu", "Nhận biết", "Nhận biết", "Nhận biết", "Thông hiểu", "Thông hiểu", "Nhận biết", "Thông hiểu", "Nhận biết", "Vận dụng cao", "Vận dụng", "Thông hiểu"], "cd-4": ["Nhận biết", "Nhận biết", "Thông hiểu", "Thông hiểu", "Vận dụng", "Nhận biết", "Nhận biết", "Vận dụng", "Vận dụng cao", "Vận dụng", "Vận dụng", "Vận dụng cao", "Vận dụng cao", "Vận dụng cao", "Vận dụng cao", "Vận dụng", "Vận dụng"], "cd-5": ["Nhận biết", "Nhận biết", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Vận dụng", "Thông hiểu", "Vận dụng"], "cd-6": ["Nhận biết", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Nhận biết", "Vận dụng", "Vận dụng", "Thông hiểu"], "cd-7": ["Nhận biết", "Nhận biết", "Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng", "Vận dụng", "Thông hiểu"], "cd-8": ["Thông hiểu", "Thông hiểu", "Thông hiểu", "Vận dụng", "Nhận biết", "Thông hiểu", "Vận dụng", "Vận dụng cao"], "cd-9": ["Nhận biết", "Thông hiểu", "Thông hiểu", "Nhận biết", "Nhận biết", "Vận dụng", "Vận dụng", "Vận dụng cao"], "cd-10": ["Nhận biết", "Nhận biết", "Nhận biết", "Thông hiểu", "Thông hiểu", "Vận dụng", "Thông hiểu", "Vận dụng"], "cd-11": ["Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Vận dụng", "Vận dụng", "Vận dụng cao"], "cd-12": ["Thông hiểu", "Nhận biết", "Nhận biết", "Thông hiểu", "Thông hiểu", "Vận dụng", "Vận dụng", "Thông hiểu"], "cd-13": ["Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Thông hiểu", "Nhận biết", "Thông hiểu", "Nhận biết", "Vận dụng", "Vận dụng", "Thông hiểu"]};
  topic.examples.forEach((ex, i) => {
    const mapped = EXACT_EX_LEVELS[topic.id] && EXACT_EX_LEVELS[topic.id][i];
    if (mapped) ex.level = mapped;
    else if (!ex.level) ex.level = "Thông hiểu";

    // Chuẩn hóa tiêu đề sạch (bỏ số Ví dụ cũ & tiền tố Nâng cao trùng lặp) rồi mở ngoặc mức độ ngay bên cạnh
    let cleanTitle = ex.title
      .replace(/^Ví dụ\s*\d*\s*(\([^)]*\))?\s*:\s*/i, "")
      .replace(/^Ví dụ\s*\d*\s*\(Nâng cao\s*[—-]\s*/i, "")
      .replace(/\)$/, (m, offset, str) => (str.includes("(") ? m : ""));
    ex._cleanTitle = cleanTitle;
  });
  const LEVEL_ORDER = { "Nhận biết": 0, "Thông hiểu": 1, "Vận dụng": 2, "Vận dụng cao": 3 };
  topic.examples.sort((a, b) => (LEVEL_ORDER[a.level] ?? 1) - (LEVEL_ORDER[b.level] ?? 1));
  topic.examples.forEach((ex, i) => {
    ex.title = `Ví dụ ${i + 1} (${ex.level}): ${ex._cleanTitle}`;
    delete ex._cleanTitle;
  });

  // Gắn mức độ chuẩn (Nhận biết / Thông hiểu / Vận dụng) cho toàn bộ câu luyện tập
  topic.practice.forEach((q, i) => {
    if (!q.level) {
      const txt = (q.question || "").toLowerCase();
      if (txt.includes("[nâng cao") || txt.includes("tham số") || txt.includes("lớn nhất") && txt.includes("vườn") || txt.includes("bậc thang") || txt.includes("đa giác") || txt.includes("bình phương") || txt.includes("bayes") || txt.includes("tiếp xúc")) {
        q.level = "Vận dụng";
      } else if (q.type === "short" || i >= 4) {
        q.level = "Thông hiểu";
      } else {
        q.level = "Nhận biết";
      }
    }
    // Xóa prefix [Nâng cao — ...] cũ nếu có để hiển thị gọn với (Vận dụng) ngay bên cạnh số câu
    q.question = q.question.replace(/^\[Nâng cao[^\]]*\]\s*/i, "");
  });
  const VDC_IDS = new Set(["cd1-vd2", "cd1-vd3", "cd2-p15", "cd2-p17", "cd2-p18", "cd2-p19", "cd3-vd1", "cd4-p15", "cd4-p17", "cd4-p19", "cd4-p21", "cd4-vd2", "cd6-vd2", "cd7-vd1", "cd8-vd3", "cd9-vd3", "cd11-vd1", "cd11-vd2", "cd12-vd1", "cd13-vd3"]);
  topic.practice.forEach((q) => {
    if (VDC_IDS.has(q.id)) q.level = "Vận dụng cao";
  });
  topic.practice.sort((a, b) => (LEVEL_ORDER[a.level] ?? 1) - (LEVEL_ORDER[b.level] ?? 1));
});
