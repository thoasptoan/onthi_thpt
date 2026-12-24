// =========================================================================
// 2. NGÂN HÀNG ĐỀ THI THỬ TN THPT (CHUẨN CẤU TRÚC TỪ 2025 - LATEX/KATEX)
// =========================================================================
const DEFAULT_EXAMS = [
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
        explanation: "$\\int(x^3 + 1)\\,dx = \\frac{x^4}{4} + x + C$."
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
        explanation: "$x_I = \\frac{1+3}{2} = 2;\\ y_I = \\frac{-2+0}{2} = -1;\\ z_I = \\frac{3-1}{2} = 1 \\Rightarrow I(2; -1; 1)$."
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
        explanation: "$V = \\frac{1}{3} \\cdot SA \\cdot S_{ABCD} = \\frac{1}{3} \\cdot 3a \\cdot a^2 = a^3$."
      },
      {
        id: "e1-q9",
        question: "Giá trị của tích phân $\\int_0^{\\pi/2} \\cos x \\, dx$ bằng:",
        options: ["$-1$", "$0$", "$\\dfrac{\\pi}{2}$", "$1$"],
        answer: 3,
        explanation: "$\\int_0^{\\pi/2} \\cos x \\, dx = \\left.\\sin x\\right|_0^{\\pi/2} = \\sin\\frac{\\pi}{2} - \\sin 0 = 1$."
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
        question: "Cho hai biến cố độc lập $A$ và $B$ với $P(A) = 0,4$ và $P(B) = 0,5$. Xác suất $P(A \\cap B)$ bằng:",
        options: ["$0,2$", "$0,9$", "$0,1$", "$0,45$"],
        answer: 0,
        explanation: "Vì $A$ và $B$ độc lập nên $P(A \\cap B) = P(A) \\cdot P(B) = 0,4 \\cdot 0,5 = 0,2$."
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
          { label: "c", text: "Quãng đường chất điểm đi được trong $5$ giây đầu tiên là $S = \\int_0^5 (2t + 4)\\,dt$.", answer: true, explanation: "Đúng. Vì $v(t) > 0$ với mọi $t \\in [0; 5]$ nên $S = \\int_0^5 v(t)\\,dt$." },
          { label: "d", text: "Quãng đường chất điểm đi được trong $5$ giây đầu tiên bằng $45\\ \\text{m}$.", answer: true, explanation: "Đúng. $S = \\left.(t^2 + 4t)\\right|_0^5 = 25 + 20 = 45\\ \\text{m}$." }
        ]
      },
      {
        id: "e1-q15",
        question: "Trong không gian $Oxyz$, cho mặt phẳng $(P): x + 2y - 2z - 3 = 0$ và điểm $A(1; 1; -1)$.",
        items: [
          { label: "a", text: "Vectơ $\\vec{n} = (1; 2; -2)$ là một vectơ pháp tuyến của mặt phẳng $(P)$.", answer: true, explanation: "Đúng. Hệ số của $x, y, z$ lần lượt là $1, 2, -2$." },
          { label: "b", text: "Điểm $A$ thuộc mặt phẳng $(P)$.", answer: false, explanation: "Sai. Thay $A(1; 1; -1)$ vào $(P)$: $1 + 2(1) - 2(-1) - 3 = 2 \\neq 0$." },
          { label: "c", text: "Khoảng cách từ điểm $A$ đến mặt phẳng $(P)$ bằng $\\dfrac{2}{3}$.", answer: true, explanation: "Đúng. $d(A, (P)) = \\frac{|2|}{\\sqrt{1^2 + 2^2 + (-2)^2}} = \\frac{2}{3}$." },
          { label: "d", text: "Mặt cầu tâm $A$ tiếp xúc với mặt phẳng $(P)$ có bán kính $R = 2$.", answer: false, explanation: "Sai. Mặt cầu tiếp xúc với $(P)$ có bán kính $R = d(A, (P)) = \\frac{2}{3}$." }
        ]
      },
      {
        id: "e1-q16",
        question: "Một xưởng có $2$ máy sản xuất cùng loại linh kiện. Máy I sản xuất $60\\%$ tổng sản phẩm, Máy II sản xuất $40\\%$. Tỷ lệ phế phẩm của Máy I là $2\\%$, của Máy II là $5\\%$. Chọn ngẫu nhiên $1$ sản phẩm từ kho.",
        items: [
          { label: "a", text: "Xác suất để sản phẩm chọn ra do Máy I sản xuất là $0,6$.", answer: true, explanation: "Đúng. Tỷ lệ sản phẩm của Máy I là $60\\% = 0,6$." },
          { label: "b", text: "Xác suất để sản phẩm là phế phẩm biết nó do Máy II sản xuất là $0,05$.", answer: true, explanation: "Đúng. Tỷ lệ phế phẩm của Máy II là $5\\% = 0,05$." },
          { label: "c", text: "Xác suất để sản phẩm chọn ra là phế phẩm bằng $0,032$.", answer: true, explanation: "Đúng. Theo công thức xác suất toàn phần: $0,6\\cdot 0,02 + 0,4\\cdot 0,05 = 0,012 + 0,02 = 0,032$." },
          { label: "d", text: "Nếu biết sản phẩm chọn ra là phế phẩm, xác suất nó do Máy I sản xuất lớn hơn $0,5$.", answer: false, explanation: "Sai. Theo công thức Bayes: $P(M_1|\\text{PP}) = \\frac{0,012}{0,032} = 0,375 < 0,5$." }
        ]
      }
    ],
    part3: [
      {
        id: "e1-q17",
        question: "Tìm giá trị lớn nhất của hàm số $y = -x^2 + 4x + 5$ trên $\\mathbb{R}$.",
        answer: "9",
        explanation: "$y = -(x - 2)^2 + 9 \\le 9$ với mọi $x \\in \\mathbb{R}$. Dấu \"=\" xảy ra khi $x = 2$. Vậy GTLN bằng $9$."
      },
      {
        id: "e1-q18",
        question: "Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = 3x^2$, trục hoành và hai đường thẳng $x = 0, x = 2$.",
        answer: "8",
        explanation: "$S = \\int_0^2 3x^2\\,dx = \\left.x^3\\right|_0^2 = 2^3 - 0 = 8$."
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
        explanation: "Diện tích đáy $S = \\frac{1}{2}\\cdot 3\\cdot 4 = 6$. Thể tích $V = S \\cdot h = 6 \\cdot 5 = 30$."
      },
      {
        id: "e1-q21",
        question: "Một hộp chứa $5$ bi trắng và $3$ bi đen. Lấy ngẫu nhiên đồng thời $2$ viên bi. Tính xác suất để lấy được $2$ viên bi cùng màu (làm tròn kết quả đến hàng phần trăm).",
        answer: "0.46",
        explanation: "Số cách chọn $2$ bi: $C_8^2 = 28$. Số cách chọn $2$ bi cùng màu: $C_5^2 + C_3^2 = 10 + 3 = 13$. Xác suất $= \\frac{13}{28} \\approx 0,46$."
      },
      {
        id: "e1-q22",
        question: "Một hộ gia đình dự định rào một khu vườn hình chữ nhật có diện tích $100\\ \\text{m}^2$. Hỏi chu vi nhỏ nhất của khu vườn là bao nhiêu mét?",
        answer: "40",
        explanation: "Gọi $2$ cạnh là $x, y$ ($xy = 100$). Chu vi $P = 2(x + y) \\ge 4\\sqrt{xy} = 4\\cdot 10 = 40\\ \\text{m}$ (đạt được khi $x = y = 10\\ \\text{m}$)."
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
        explanation: "$y' = \\frac{2x}{x^2 + 1}$. Tại $x = 1 \\Rightarrow y'(1) = \\frac{2}{2} = 1$."
      },
      {
        id: "e2-q2",
        question: "Giá trị của tích phân $\\int_1^e \\dfrac{1}{x}\\,dx$ bằng:",
        options: ["$0$", "$e$", "$1$", "$e - 1$"],
        answer: 2,
        explanation: "$\\int_1^e \\frac{1}{x}\\,dx = \\left.\\ln|x|\\right|_1^e = \\ln e - \\ln 1 = 1$."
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
        question: "Số nghiệm nguyên không âm của bất phương trình $3^x \\le 9$ là:",
        options: ["$2$", "$3$", "$4$", "$1$"],
        answer: 1,
        explanation: "$3^x \\le 3^2 \\Leftrightarrow x \\le 2$. Các nghiệm nguyên không âm là $x \\in \\{0; 1; 2\\}$, có $3$ nghiệm."
      },
      {
        id: "e2-q5",
        question: "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{3x + 1}{x - 2}$ là:",
        options: ["$y = 2$", "$x = 2$", "$y = 3$", "$y = -\\dfrac{1}{2}$"],
        answer: 2,
        explanation: "$\\lim_{x \\to \\pm\\infty} \\frac{3x + 1}{x - 2} = 3 \\Rightarrow$ Tiệm cận ngang $y = 3$."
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
          { label: "b", text: "Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x - 2$.", answer: true, explanation: "Đúng. Viết lại $y = x - 2 + \\frac{1}{x - 1}$, khi $x \\to \\pm\\infty$ thì $\\frac{1}{x - 1} \\to 0$." },
          { label: "c", text: "Phương trình $y' = 0$ có hai nghiệm phân biệt $x = 0$ và $x = 2$.", answer: true, explanation: "Đúng. $y' = 1 - \\frac{1}{(x - 1)^2} = 0 \\Leftrightarrow (x - 1)^2 = 1 \\Leftrightarrow x = 0$ hoặc $x = 2$." },
          { label: "d", text: "Hàm số đồng biến trên khoảng $(0; 2)$.", answer: false, explanation: "Sai. Hàm số không xác định tại $x = 1$ và nghịch biến trên $(0; 1)$ và $(1; 2)$." }
        ]
      },
      {
        id: "e2-q8",
        question: "Trong không gian $Oxyz$, cho ba điểm $A(2; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 2)$.",
        items: [
          { label: "a", text: "Phương trình mặt phẳng $(ABC)$ là $x + y + z - 2 = 0$.", answer: true, explanation: "Đúng. Phương trình đoạn chắn: $\\frac{x}{2} + \\frac{y}{2} + \\frac{z}{2} = 1 \\Leftrightarrow x + y + z - 2 = 0$." },
          { label: "b", text: "Tam giác $ABC$ là tam giác đều cạnh $2\\sqrt{2}$.", answer: true, explanation: "Đúng. $AB = BC = CA = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$." },
          { label: "c", text: "Khoảng cách từ gốc tọa độ $O$ đến mặt phẳng $(ABC)$ bằng $\\dfrac{2\\sqrt{3}}{3}$.", answer: true, explanation: "Đúng. $d(O, (ABC)) = \\frac{|-2|}{\\sqrt{1^2 + 1^2 + 1^2}} = \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}$." },
          { label: "d", text: "Thể tích khối tứ diện $OABC$ bằng $4$.", answer: false, explanation: "Sai. $V = \\frac{1}{6} \\cdot OA \\cdot OB \\cdot OC = \\frac{1}{6} \\cdot 2 \\cdot 2 \\cdot 2 = \\frac{4}{3}$." }
        ]
      }
    ],
    part3: [
      {
        id: "e2-q9",
        question: "Tính tích phân $I = \\int_0^3 (2x + 3)\\,dx$.",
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
        explanation: "$y' = x^2 - 2x + m \\ge 0 \\ \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 1 - m \\le 0 \\Leftrightarrow m \\ge 1$. Giá trị nhỏ nhất là $1$."
      }
    ]
  }
];

// Mẫu Prompt chuẩn hóa AI & dữ liệu JSON mẫu
const AI_PROMPT_TEMPLATE = `Hãy đóng vai giáo viên THPT chuyên nghiệp, xây dựng 1 đề thi thử Tốt nghiệp THPT môn [TÊN MÔN] theo đúng cấu trúc từ 2025 của Bộ GD&ĐT (GDPT 2018).
Lưu ý: Mọi công thức toán/lý/hóa viết bằng cú pháp LaTeX đặt trong dấu $...$ (ví dụ: $\\frac{a}{b}$, $\\int_0^1 x^2\\,dx$, $\\vec{n} = (1;2;3)$) để hệ thống KaTeX hiển thị đẹp. Trong JSON nhớ escape dấu gạch chéo ngược thành \\\\.
Trả về DUY NHẤT một khối JSON hợp lệ theo đúng schema sau:

{
  "id": "exam-custom-01",
  "title": "Đề thi thử TN THPT 2025 — Môn [TÊN MÔN] số 01",
  "subject": "[TÊN MÔN]",
  "durationMinutes": 50,
  "badge": "AI Chuẩn hóa 2025",
  "description": "Đề luyện tập theo cấu trúc 3 phần chuẩn GDPT 2018.",
  "scoring": {
"part1PerQ": 0.25,
"part2Scale": [0, 0.1, 0.25, 0.5, 1.0],
"part3PerQ": 0.5
  },
  "part1": [
{
  "id": "q1",
  "question": "Nội dung câu hỏi trắc nghiệm có công thức $y = x^2$?",
  "options": ["Phương án A", "Phương án B", "Phương án C", "Phương án D"],
  "answer": 0,
  "explanation": "Lời giải ngắn gọn."
}
  ],
  "part2": [
{
  "id": "q13",
  "question": "Đề dẫn câu Đúng/Sai:",
  "items": [
    { "label": "a", "text": "Mệnh đề a", "answer": true, "explanation": "Giải thích ý a." },
    { "label": "b", "text": "Mệnh đề b", "answer": false, "explanation": "Giải thích ý b." },
    { "label": "c", "text": "Mệnh đề c", "answer": true, "explanation": "Giải thích ý c." },
    { "label": "d", "text": "Mệnh đề d", "answer": false, "explanation": "Giải thích ý d." }
  ]
}
  ],
  "part3": [
{
  "id": "q17",
  "question": "Nội dung câu hỏi trả lời ngắn?",
  "answer": "12",
  "explanation": "Lời giải ngắn gọn."
}
  ]
}`;

const SAMPLE_IMPORT_JSON = JSON.stringify({
  id: "exam-ai-demo-" + Date.now(),
  title: "Đề luyện tập mẫu AI — Vật lí 12 (15 phút)",
  subject: "Vật lí",
  durationMinutes: 15,
  badge: "AI Chuẩn hóa • Demo",
  description: "Đề minh họa cách nhập đề môn khác (Vật lí) do AI sinh ra theo chuẩn cấu trúc 3 phần có công thức KaTeX.",
  scoring: {
    part1PerQ: 1.0,
    part2Scale: [0, 0.4, 1.0, 2.0, 4.0],
    part3PerQ: 2.0
  },
  part1: [
    {
      id: "vl-q1",
      question: "Đơn vị của nhiệt dung riêng $c$ trong hệ SI là:",
      options: ["$\\text{J/(kg}\\cdot\\text{K)}$", "$\\text{J/kg}$", "$\\text{J/K}$", "$\\text{W/(m}\\cdot\\text{K)}$"],
      answer: 0,
      explanation: "Từ công thức $Q = m\\cdot c\\cdot \\Delta T \\Rightarrow c = \\frac{Q}{m\\cdot \\Delta T}$ có đơn vị $\\text{J/(kg}\\cdot\\text{K)}$."
    },
    {
      id: "vl-q2",
      question: "Trong quá trình đẳng nhiệt của một lượng khí lí tưởng xác định, áp suất $p$ tỉ lệ nghịch với:",
      options: ["Nhiệt độ tuyệt đối $T$", "Thể tích $V$", "Khối lượng riêng $\\rho$", "Khối lượng khí $m$"],
      answer: 1,
      explanation: "Theo định luật Boyle: $p\\cdot V = \\text{hằng số}$, nên áp suất $p$ tỉ lệ nghịch với thể tích $V$."
    }
  ],
  part2: [
    {
      id: "vl-q3",
      question: "Xét $2\\ \\text{kg}$ nước ($c = 4200\\ \\text{J/(kg}\\cdot\\text{K)}$) được đun nóng từ $20^\\circ\\text{C}$ lên $70^\\circ\\text{C}$:",
      items: [
        { label: "a", text: "Độ tăng nhiệt độ của nước là $\\Delta T = 50\\ \\text{K}$.", answer: true, explanation: "Đúng. $\\Delta T(\\text{K}) = \\Delta t(^\\circ\\text{C}) = 70 - 20 = 50\\ \\text{K}$." },
        { label: "b", text: "Nhiệt lượng nước thu vào là $Q = 420\\ \\text{kJ}$.", answer: true, explanation: "Đúng. $Q = 2 \\cdot 4200 \\cdot 50 = 420\\,000\\ \\text{J} = 420\\ \\text{kJ}$." },
        { label: "c", text: "Trong quá trình đun, nội năng của nước giảm.", answer: false, explanation: "Sai. Nước nhận nhiệt lượng nên nội năng tăng." },
        { label: "d", text: "Nếu đun tiếp đến $100^\\circ\\text{C}$, nước cần thêm $252\\ \\text{kJ}$.", answer: true, explanation: "Đúng. $Q' = 2 \\cdot 4200 \\cdot 30 = 252\\,000\\ \\text{J} = 252\\ \\text{kJ}$." }
      ]
    }
  ],
  part3: [
    {
      id: "vl-q4",
      question: "Một lượng khí lí tưởng có thể tích $V_1 = 6\\ \\text{lít}$ ở áp suất $p_1 = 2\\ \\text{atm}$. Nén đẳng nhiệt khí xuống thể tích $V_2 = 3\\ \\text{lít}$ thì áp suất mới $p_2$ bằng bao nhiêu $\\text{atm}$?",
      answer: "4",
      explanation: "Áp dụng định luật Boyle: $p_2 = \\frac{p_1\\cdot V_1}{V_2} = \\frac{2 \\cdot 6}{3} = 4\\ \\text{atm}$."
    },
    {
      id: "vl-q5",
      question: "Nhiệt độ $27^\\circ\\text{C}$ tương ứng với bao nhiêu Kelvin ($\\text{K}$)? (Lấy $T(\\text{K}) = t(^\\circ\\text{C}) + 273$)",
      answer: "300",
      explanation: "$T = 27 + 273 = 300\\ \\text{K}$."
    }
  ]
}, null, 2);
