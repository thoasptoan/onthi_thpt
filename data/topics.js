// =========================================================================
// 1. DỮ LIỆU CHUYÊN ĐỀ ÔN TẬP (CHUẨN HÓA GDPT 2018 - TOÁN 12 - LATEX/KATEX)
// =========================================================================
const TOPICS_DATA = [
  {
    id: "cd-1",
    code: "Chuyên đề 1",
    title: "Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
    level: "Trọng tâm cao",
    summary: "Nắm vững quy tắc xét tính đơn điệu, tìm cực trị, giá trị lớn nhất - nhỏ nhất và các đường tiệm cận (đứng, ngang, xiên).",
    theory: [
      {
        heading: "1. Tính đơn điệu của hàm số",
        points: [
          "Nếu $f'(x) \\geqslant 0$ với mọi $x \\in K$ (dấu \"=\" chỉ xảy ra tại hữu hạn điểm) thì hàm số đồng biến trên $K$.",
          "Nếu $f'(x) \\leqslant 0$ với mọi $x \\in K$ (dấu \"=\" chỉ xảy ra tại hữu hạn điểm) thì hàm số nghịch biến trên $K$.",
          "Lưu ý: Với hàm bậc nhất trên bậc nhất $y = \\dfrac{ax + b}{cx + d}$, đạo hàm $y' = \\dfrac{ad - bc}{(cx + d)^2}$ không có dấu \"=\" khi đơn điệu trên từng khoảng xác định."
        ]
      },
      {
        heading: "2. Cực trị của hàm số",
        points: [
          "Điểm $x_0$ là điểm cực đại nếu $f'(x)$ đổi dấu từ dương $(+)$ sang âm $(-)$ khi qua $x_0$.",
          "Điểm $x_0$ là điểm cực tiểu nếu $f'(x)$ đổi dấu từ âm $(-)$ sang dương $(+)$ khi qua $x_0$.",
          "Phân biệt: điểm cực trị của hàm số là $x_0$; giá trị cực trị là $y_0 = f(x_0)$; điểm cực trị của đồ thị hàm số là điểm $M(x_0; y_0)$."
        ]
      },
      {
        heading: "3. Giá trị lớn nhất (GTLN) & Giá trị nhỏ nhất (GTNN) trên $[a; b]$",
        points: [
          "Bước 1: Tính $f'(x)$ và tìm các điểm $x_i \\in (a; b)$ mà $f'(x_i) = 0$ hoặc $f'(x_i)$ không xác định.",
          "Bước 2: Tính các giá trị $f(a), f(b)$ và $f(x_i)$.",
          "Bước 3: Số lớn nhất là $M = \\displaystyle\\max_{[a;b]} f(x)$, số nhỏ nhất là $m = \\displaystyle\\min_{[a;b]} f(x)$."
        ]
      },
      {
        heading: "4. Đường tiệm cận của đồ thị hàm số",
        points: [
          "Tiệm cận ngang $y = y_0$ nếu $\\displaystyle\\lim_{x \\to +\\infty} f(x) = y_0$ hoặc $\\displaystyle\\lim_{x \\to -\\infty} f(x) = y_0$.",
          "Tiệm cận đứng $x = x_0$ nếu ít nhất một giới hạn một bên khi $x \\to x_0^+$ hoặc $x \\to x_0^-$ bằng $+\\infty$ hoặc $-\\infty$.",
          "Tiệm cận xiên $y = ax + b \\ (a \\neq 0)$ với $a = \\displaystyle\\lim_{x \\to \\pm\\infty} \\dfrac{f(x)}{x}$ và $b = \\displaystyle\\lim_{x \\to \\pm\\infty} [f(x) - ax]$."
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Tìm khoảng đồng biến của hàm bậc ba",
        problem: "Tìm các khoảng đồng biến của hàm số $y = x^3 - 3x^2 + 2$.",
        solution: "Tập xác định: $D = \\mathbb{R}$.<br>Ta có $y' = 3x^2 - 6x$.<br>Cho $y' = 0 \\Leftrightarrow 3x(x - 2) = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.<br>Xét dấu $y'$: $y' > 0$ trên $(-\\infty; 0)$ và $(2; +\\infty)$.<br><b>Kết luận:</b> Hàm số đồng biến trên các khoảng $(-\\infty; 0)$ và $(2; +\\infty)$."
      },
      {
        title: "Ví dụ 2: Tìm giá trị lớn nhất trên đoạn",
        problem: "Tìm giá trị lớn nhất của hàm số $y = x^3 - 3x + 1$ trên đoạn $[0; 2]$.",
        solution: "Hàm số liên tục trên $[0; 2]$.<br>Ta có $y' = 3x^2 - 3 = 0 \\Leftrightarrow x = 1 \\in [0; 2]$ hoặc $x = -1$ (loại).<br>Tính giá trị: $y(0) = 1;\\ y(1) = -1;\\ y(2) = 3$.<br><b>Kết luận:</b> Giá trị lớn nhất của hàm số trên $[0; 2]$ là $M = 3$ (đạt tại $x = 2$)."
      }
    ],
    practice: [
      {
        id: "cd1-p1",
        type: "mcq",
        question: "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2x - 1}{x + 1}$ là đường thẳng:",
        options: ["$y = 2$", "$y = -1$", "$x = -1$", "$y = 1$"],
        answer: 0,
        explanation: "Ta có $\\displaystyle\\lim_{x \\to \\pm\\infty} \\dfrac{2x - 1}{x + 1} = \\dfrac{2}{1} = 2$. Vậy tiệm cận ngang là đường thẳng $y = 2$."
      },
      {
        id: "cd1-p2",
        type: "mcq",
        question: "Số điểm cực trị của hàm số $y = x^4 - 2x^2 + 3$ là:",
        options: ["$1$", "$2$", "$3$", "$0$"],
        answer: 2,
        explanation: "$y' = 4x^3 - 4x = 4x(x^2 - 1) = 0$ có $3$ nghiệm đơn phân biệt $x = 0, x = 1, x = -1$ nên hàm số có $3$ điểm cực trị."
      },
      {
        id: "cd1-p3",
        type: "short",
        question: "Tìm giá trị nhỏ nhất của hàm số $y = x + \\dfrac{4}{x}$ trên khoảng $(0; +\\infty)$.",
        answer: "4",
        explanation: "Với $x > 0$, áp dụng bất đẳng thức Cô-si: $x + \\dfrac{4}{x} \\geqslant 2\\sqrt{x \\cdot \\dfrac{4}{x}} = 4$. Dấu \"=\" xảy ra khi $x = 2$. Vậy GTNN là $4$."
      }
    ]
  },
  {
    id: "cd-2",
    code: "Chuyên đề 2",
    title: "Nguyên hàm, Tích phân và Ứng dụng hình học",
    level: "Trọng tâm cao",
    summary: "Thành thạo bảng nguyên hàm cơ bản, tính chất tích phân, ứng dụng tính diện tích hình phẳng và thể tích khối tròn xoay.",
    theory: [
      {
        heading: "1. Bảng nguyên hàm cơ bản cần nhớ",
        points: [
          "$\\displaystyle\\int x^\\alpha \\, dx = \\dfrac{x^{\\alpha + 1}}{\\alpha + 1} + C \\ (\\alpha \\neq -1)$; $\\quad \\displaystyle\\int \\dfrac{1}{x} \\, dx = \\ln|x| + C$.",
          "$\\displaystyle\\int e^x \\, dx = e^x + C$; $\\quad \\displaystyle\\int e^{kx} \\, dx = \\dfrac{1}{k}e^{kx} + C \\ (k \\neq 0)$.",
          "$\\displaystyle\\int \\cos x \\, dx = \\sin x + C$; $\\quad \\displaystyle\\int \\sin x \\, dx = -\\cos x + C$.",
          "$\\displaystyle\\int \\dfrac{1}{\\cos^2 x} \\, dx = \\tan x + C$; $\\quad \\displaystyle\\int \\dfrac{1}{\\sin^2 x} \\, dx = -\\cot x + C$."
        ]
      },
      {
        heading: "2. Định nghĩa & tính chất tích phân",
        points: [
          "Công thức Newton - Leibniz: $\\displaystyle\\int_a^b f(x) \\, dx = F(b) - F(a)$, với $F'(x) = f(x)$.",
          "Tính chất tuyến tính: $\\displaystyle\\int_a^b [k f(x) \\pm m g(x)] \\, dx = k\\displaystyle\\int_a^b f(x) \\, dx \\pm m\\displaystyle\\int_a^b g(x) \\, dx$.",
          "Tính chất cộng đoạn: $\\displaystyle\\int_a^b f(x) \\, dx + \\displaystyle\\int_b^c f(x) \\, dx = \\displaystyle\\int_a^c f(x) \\, dx$."
        ]
      },
      {
        heading: "3. Ứng dụng hình học của tích phân",
        points: [
          "Diện tích hình phẳng giới hạn bởi $y = f(x)$, $y = g(x)$ và $x = a, x = b$: $$S = \\int_a^b |f(x) - g(x)| \\, dx$$",
          "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = f(x)$, trục $Ox$, $x = a, x = b$ quanh trục $Ox$: $$V = \\pi \\int_a^b [f(x)]^2 \\, dx$$"
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Tính tích phân hàm đa thức",
        problem: "Tính tích phân $I = \\displaystyle\\int_0^1 (3x^2 + 2x) \\, dx$.",
        solution: "Ta có một nguyên hàm của $3x^2 + 2x$ là $F(x) = x^3 + x^2$.<br>Suy ra $I = \\left.(x^3 + x^2)\\right|_0^1 = (1^3 + 1^2) - 0 = 2$."
      },
      {
        title: "Ví dụ 2: Tính diện tích hình phẳng",
        problem: "Tính diện tích hình phẳng giới hạn bởi đồ thị $y = x^2$, trục hoành $y = 0$ và hai đường thẳng $x = 0, x = 3$.",
        solution: "Vì $x^2 \\geqslant 0$ trên $[0; 3]$ nên: $$S = \\int_0^3 x^2 \\, dx = \\left.\\dfrac{x^3}{3}\\right|_0^3 = \\dfrac{27}{3} - 0 = 9$$"
      }
    ],
    practice: [
      {
        id: "cd2-p1",
        type: "mcq",
        question: "Họ nguyên hàm của hàm số $f(x) = e^{2x}$ là:",
        options: ["$2e^{2x} + C$", "$\\dfrac{1}{2}e^{2x} + C$", "$e^{2x} + C$", "$e^{x^2} + C$"],
        answer: 1,
        explanation: "Áp dụng công thức $\\displaystyle\\int e^{kx}\\,dx = \\dfrac{1}{k}e^{kx} + C$ với $k = 2$, ta được $\\dfrac{1}{2}e^{2x} + C$."
      },
      {
        id: "cd2-p2",
        type: "mcq",
        question: "Cho $\\displaystyle\\int_1^3 f(x)\\,dx = 5$ và $\\displaystyle\\int_1^3 g(x)\\,dx = -2$. Giá trị của $\\displaystyle\\int_1^3 [f(x) - 2g(x)]\\,dx$ bằng:",
        options: ["$1$", "$9$", "$7$", "$3$"],
        answer: 1,
        explanation: "$\\displaystyle\\int_1^3 [f(x) - 2g(x)]\\,dx = \\displaystyle\\int_1^3 f(x)\\,dx - 2\\displaystyle\\int_1^3 g(x)\\,dx = 5 - 2(-2) = 9$."
      },
      {
        id: "cd2-p3",
        type: "short",
        question: "Tính tích phân $I = \\displaystyle\\int_0^2 (2x + 1)\\,dx$.",
        answer: "6",
        explanation: "$I = \\left.(x^2 + x)\\right|_0^2 = (2^2 + 2) - 0 = 6$."
      }
    ]
  },
  {
    id: "cd-3",
    code: "Chuyên đề 3",
    title: "Phương pháp tọa độ trong không gian Oxyz",
    level: "Trọng tâm cao",
    summary: "Hệ thống công thức về vectơ, phương trình mặt phẳng, đường thẳng, mặt cầu và công thức khoảng cách - góc trong không gian.",
    theory: [
      {
        heading: "1. Tọa độ điểm và Vectơ",
        points: [
          "Cho $A(x_A; y_A; z_A), B(x_B; y_B; z_B)$: $\\overrightarrow{AB} = (x_B - x_A; y_B - y_A; z_B - z_A)$.",
          "Trung điểm $I$ của $AB$: $I\\left(\\dfrac{x_A + x_B}{2}; \\dfrac{y_A + y_B}{2}; \\dfrac{z_A + z_B}{2}\\right)$.",
          "Tích vô hướng: $\\vec{a} \\cdot \\vec{b} = a_1b_1 + a_2b_2 + a_3b_3$. Hai vectơ vuông góc $\\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0$."
        ]
      },
      {
        heading: "2. Phương trình mặt phẳng & Khoảng cách",
        points: [
          "Mặt phẳng $(P): Ax + By + Cz + D = 0$ có một vectơ pháp tuyến $\\vec{n} = (A; B; C)$.",
          "Khoảng cách từ $M(x_0; y_0; z_0)$ đến $(P)$: $$d(M, (P)) = \\dfrac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$$"
        ]
      },
      {
        heading: "3. Phương trình đường thẳng & Mặt cầu",
        points: [
          "Đường thẳng đi qua $M(x_0; y_0; z_0)$ và có VTCP $\\vec{u} = (a; b; c)$: $\\dfrac{x - x_0}{a} = \\dfrac{y - y_0}{b} = \\dfrac{z - z_0}{c}$.",
          "Mặt cầu tâm $I(a; b; c)$, bán kính $R$: $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$."
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Xác định vectơ pháp tuyến của mặt phẳng",
        problem: "Tìm một vectơ pháp tuyến của mặt phẳng $(P): 2x - y + 3z - 5 = 0$.",
        solution: "Đọc trực tiếp hệ số của $x, y, z$ trong phương trình tổng quát: $\\vec{n} = (2; -1; 3)$."
      },
      {
        title: "Ví dụ 2: Tính khoảng cách từ điểm đến mặt phẳng",
        problem: "Tính khoảng cách từ điểm $M(1; 2; -1)$ đến mặt phẳng $(P): 2x - 2y + z + 6 = 0$.",
        solution: "Áp dụng công thức: $$d(M, (P)) = \\dfrac{|2\\cdot 1 - 2\\cdot 2 + (-1) + 6|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\dfrac{|3|}{3} = 1$$"
      }
    ],
    practice: [
      {
        id: "cd3-p1",
        type: "mcq",
        question: "Trong không gian $Oxyz$, mặt cầu $(x - 1)^2 + (y + 2)^2 + z^2 = 9$ có tâm $I$ và bán kính $R$ là:",
        options: ["$I(1; -2; 0),\\ R = 3$", "$I(-1; 2; 0),\\ R = 3$", "$I(1; -2; 0),\\ R = 9$", "$I(-1; 2; 0),\\ R = 9$"],
        answer: 0,
        explanation: "Phương trình có dạng $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2 \\Rightarrow a = 1,\\ b = -2,\\ c = 0$ và $R = \\sqrt{9} = 3$."
      },
      {
        id: "cd3-p2",
        type: "mcq",
        question: "Cho hai vectơ $\\vec{a} = (1; 2; -1)$ và $\\vec{b} = (2; -1; 3)$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng:",
        options: ["$-3$", "$3$", "$1$", "$-1$"],
        answer: 0,
        explanation: "$\\vec{a} \\cdot \\vec{b} = 1\\cdot 2 + 2\\cdot(-1) + (-1)\\cdot 3 = 2 - 2 - 3 = -3$."
      },
      {
        id: "cd3-p3",
        type: "short",
        question: "Khoảng cách từ gốc tọa độ $O(0; 0; 0)$ đến mặt phẳng $(P): 2x - 2y + z - 9 = 0$ bằng bao nhiêu?",
        answer: "3",
        explanation: "$d(O, (P)) = \\dfrac{|2\\cdot 0 - 2\\cdot 0 + 0 - 9|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\dfrac{9}{3} = 3$."
      }
    ]
  },
  {
    id: "cd-4",
    code: "Chuyên đề 4",
    title: "Xác suất có điều kiện & Thống kê mẫu ghép nhóm",
    level: "Nội dung mới 2018",
    summary: "Chuyên đề mới đặc trưng của CT GDPT 2018: Xác suất có điều kiện, công thức xác suất toàn phần, công thức Bayes và các số đặc trưng đo mức độ phân tán.",
    theory: [
      {
        heading: "1. Xác suất có điều kiện & Công thức Bayes",
        points: [
          "Xác suất của $A$ với điều kiện $B$ đã xảy ra ($P(B) > 0$): $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)}$.",
          "Công thức nhân xác suất: $P(A \\cap B) = P(B)\\cdot P(A|B) = P(A)\\cdot P(B|A)$.",
          "Công thức xác suất toàn phần: $P(A) = P(B)\\cdot P(A|B) + P(\\overline{B})\\cdot P(A|\\overline{B})$.",
          "Công thức Bayes: $$P(B|A) = \\dfrac{P(B)\\cdot P(A|B)}{P(A)}$$"
        ]
      },
      {
        heading: "2. Các số đặc trưng đo mức độ phân tán (Mẫu ghép nhóm)",
        points: [
          "Khoảng biến thiên: $R = a_{m+1} - a_1$ (hiệu giữa đầu mút phải nhóm cuối và đầu mút trái nhóm đầu có tần số khác $0$).",
          "Khoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1$ (đo độ phân tán của $50\\%$ số liệu ở giữa, không bị ảnh hưởng bởi giá trị ngoại lệ).",
          "Phương sai $s^2$ và Độ lệch chuẩn $s = \\sqrt{s^2}$: đo mức độ phân tán quanh số trung bình."
        ]
      }
    ],
    examples: [
      {
        title: "Ví dụ 1: Tính xác suất có điều kiện",
        problem: "Cho hai biến cố $A, B$ thỏa mãn $P(A) = 0{,}4$; $P(B) = 0{,}5$ và $P(A \\cap B) = 0{,}2$. Tính $P(A|B)$.",
        solution: "Áp dụng định nghĩa: $P(A|B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{0{,}2}{0{,}5} = 0{,}4$."
      },
      {
        title: "Ví dụ 2: Tính khoảng biến thiên mẫu số liệu ghép nhóm",
        problem: "Một mẫu số liệu ghép nhóm có nhóm đầu tiên là $[10; 20)$ và nhóm cuối cùng là $[50; 60)$ (cả hai đều có tần số $> 0$). Tìm khoảng biến thiên $R$.",
        solution: "Đầu mút trái nhóm đầu là $10$, đầu mút phải nhóm cuối là $60$.<br>Vậy khoảng biến thiên $R = 60 - 10 = 50$."
      }
    ],
    practice: [
      {
        id: "cd4-p1",
        type: "mcq",
        question: "Cho hai biến cố $A, B$ có $P(B) = 0{,}6$ và $P(A \\cap B) = 0{,}18$. Xác suất có điều kiện $P(A|B)$ bằng:",
        options: ["$0{,}3$", "$0{,}4$", "$0{,}108$", "$0{,}42$"],
        answer: 0,
        explanation: "$P(A|B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{0{,}18}{0{,}6} = 0{,}3$."
      },
      {
        id: "cd4-p2",
        type: "mcq",
        question: "Cho mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1 = 22{,}5$ và tứ phân vị thứ ba $Q_3 = 35{,}5$. Khoảng tứ phân vị $\\Delta_Q$ bằng:",
        options: ["$13$", "$12$", "$58$", "$6{,}5$"],
        answer: 0,
        explanation: "Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 35{,}5 - 22{,}5 = 13$."
      },
      {
        id: "cd4-p3",
        type: "short",
        question: "Một hộp có $4$ bi đỏ và $6$ bi xanh. Lấy lần lượt $2$ bi không hoàn lại. Tính xác suất để bi thứ hai màu đỏ biết bi thứ nhất màu xanh (làm tròn đến hàng phần trăm).",
        answer: "0.44",
        explanation: "Sau khi lấy bi thứ nhất màu xanh, trong hộp còn $9$ bi gồm $4$ bi đỏ và $5$ bi xanh. Xác suất lấy được bi đỏ ở lần $2$ là $\\dfrac{4}{9} \\approx 0{,}44$."
      }
    ]
  }
];

// Bổ sung 10 ví dụ minh họa và 10 câu luyện tập có lời giải cho mỗi chuyên đề
const EXTRA_TOPIC_CONTENT = {
  "cd-1": {
"examples": [
  {
    "title": "Ví dụ 3: Tìm khoảng nghịch biến của hàm bậc ba",
    "problem": "Tìm các khoảng nghịch biến của hàm số $y = -x^3 + 3x + 1$.",
    "solution": "Ta có $y' = -3x^2 + 3$.<br>Cho $y' < 0 \\Leftrightarrow -3x^2 + 3 < 0 \\Leftrightarrow x^2 > 1 \\Leftrightarrow x \\in (-\\infty; -1) \\cup (1; +\\infty)$.<br><b>Kết luận:</b> Hàm số nghịch biến trên $(-\\infty; -1)$ và $(1; +\\infty)$."
  },
  {
    "title": "Ví dụ 4: Tìm cực trị của hàm trùng phương",
    "problem": "Tìm các điểm cực đại, cực tiểu của hàm số $y = x^4 - 2x^2 + 1$.",
    "solution": "$y' = 4x^3 - 4x = 4x(x^2 - 1) = 0 \\Leftrightarrow x = 0;\\ x = -1;\\ x = 1$.<br>Xét dấu $y'$: đổi dấu từ $(+)$ sang $(-)$ tại $x = 0$, từ $(-)$ sang $(+)$ tại $x = \\pm 1$.<br><b>Kết luận:</b> Cực đại tại $x = 0$ ($y_{\\text{CĐ}} = 1$); cực tiểu tại $x = \\pm 1$ ($y_{\\text{CT}} = 0$)."
  },
  {
    "title": "Ví dụ 5: Tìm tiệm cận đứng và tiệm cận ngang",
    "problem": "Tìm các đường tiệm cận của đồ thị hàm số $y = \\dfrac{3x - 2}{x + 1}$.",
    "solution": "Tiệm cận đứng: $x + 1 = 0 \\Leftrightarrow x = -1$ (tử số tại $x = -1$ bằng $-5 \\neq 0$).<br>Tiệm cận ngang: $\\displaystyle\\lim_{x \\to \\pm\\infty} \\dfrac{3x - 2}{x + 1} = 3 \\Rightarrow y = 3$."
  },
  {
    "title": "Ví dụ 6: Tìm tiệm cận xiên của hàm phân thức",
    "problem": "Tìm đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^2 + 2x - 1}{x - 1}$.",
    "solution": "Chia đa thức: $y = x + 3 + \\dfrac{2}{x - 1}$.<br>Vì $\\displaystyle\\lim_{x \\to \\pm\\infty} \\dfrac{2}{x - 1} = 0$ nên đường tiệm cận xiên là $y = x + 3$."
  },
  {
    "title": "Ví dụ 7: Tìm GTNN của hàm trùng phương trên đoạn",
    "problem": "Tìm giá trị nhỏ nhất của hàm số $y = x^4 - 4x^2 + 5$ trên đoạn $[-1; 2]$.",
    "solution": "$y' = 4x^3 - 8x = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm\\sqrt{2}$. Trên $[-1; 2]$ lấy $x = 0;\\ x = \\sqrt{2}$.<br>Ta có $y(-1) = 2;\\ y(0) = 5;\\ y(\\sqrt{2}) = 1;\\ y(2) = 5$.<br><b>Kết luận:</b> $\\displaystyle\\min_{[-1; 2]} y = 1$."
  },
  {
    "title": "Ví dụ 8: Tìm tham số m để hàm bậc ba đồng biến trên R",
    "problem": "Tìm tất cả giá trị của tham số $m$ để hàm số $y = x^3 - 3x^2 + mx + 1$ đồng biến trên $\\mathbb{R}$.",
    "solution": "$y' = 3x^2 - 6x + m \\geqslant 0\\ \\forall x \\in \\mathbb{R} \\Leftrightarrow \\begin{cases} a = 3 > 0 \\\\ \\Delta' = 9 - 3m \\leqslant 0 \\end{cases} \\Leftrightarrow m \\geqslant 3$."
  },
  {
    "title": "Ví dụ 9: Tìm GTLN của hàm phân thức trên đoạn",
    "problem": "Tìm giá trị lớn nhất của hàm số $y = \\dfrac{2x + 1}{x + 1}$ trên đoạn $[0; 2]$.",
    "solution": "Ta có $y' = \\dfrac{1}{(x + 1)^2} > 0$ với mọi $x \\in [0; 2]$ nên hàm số đồng biến trên $[0; 2]$.<br>Do đó $\\displaystyle\\max_{[0; 2]} y = y(2) = \\dfrac{5}{3}$."
  },
  {
    "title": "Ví dụ 10: Tìm số giao điểm với trục hoành",
    "problem": "Tìm số giao điểm của đồ thị hàm số $y = x^3 - 3x$ và trục hoành $Ox$.",
    "solution": "Phương trình hoành độ giao điểm: $x^3 - 3x = 0 \\Leftrightarrow x(x^2 - 3) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm\\sqrt{3}$.<br><b>Kết luận:</b> Đồ thị cắt trục hoành tại $3$ điểm phân biệt."
  },
  {
    "title": "Ví dụ 11: Tìm khoảng đồng biến của hàm chứa căn",
    "problem": "Tìm khoảng đồng biến của hàm số $y = \\sqrt{4 - x^2}$.",
    "solution": "Tập xác định $D = [-2; 2]$. Đạo hàm $y' = \\dfrac{-x}{\\sqrt{4 - x^2}}$.<br>Cho $y' > 0 \\Leftrightarrow -x > 0 \\Leftrightarrow x < 0$. Kết hợp TXĐ, hàm số đồng biến trên $(-2; 0)$."
  },
  {
    "title": "Ví dụ 12: Bài toán tối ưu hóa thực tế",
    "problem": "Từ một tấm bìa hình vuông cạnh $6\\ \\text{dm}$, người ta cắt bỏ ở $4$ góc $4$ hình vuông bằng nhau cạnh $x$ rồi gấp lại thành hộp không nắp. Tìm $x$ để thể tích hộp lớn nhất.",
    "solution": "Điều kiện $0 < x < 3$. Thể tích $V(x) = x(6 - 2x)^2 = 4x^3 - 24x^2 + 36x$.<br>$V'(x) = 12x^2 - 48x + 36 = 0 \\Leftrightarrow x = 1$ (nhận) hoặc $x = 3$ (loại).<br>Lập bảng biến thiên suy ra $V$ đạt cực đại tại $x = 1\\ \\text{dm}$ ($V_{\\max} = 16\\ \\text{dm}^3$)."
  }
],
"practice": [
  {
    "id": "cd1-p4",
    "type": "mcq",
    "question": "Hàm số $y = x^3 - 3x + 2$ nghịch biến trên khoảng nào dưới đây?",
    "options": [
      "$(-1; 1)$",
      "$(-\\infty; -1)$",
      "$(1; +\\infty)$",
      "$(0; 2)$"
    ],
    "answer": 0,
    "explanation": "$y' = 3x^2 - 3 < 0 \\Leftrightarrow x^2 < 1 \\Leftrightarrow -1 < x < 1$."
  },
  {
    "id": "cd1-p5",
    "type": "mcq",
    "question": "Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{x + 3}{2x - 4}$ là đường thẳng:",
    "options": [
      "$x = 2$",
      "$x = -3$",
      "$y = \\dfrac{1}{2}$",
      "$x = 4$"
    ],
    "answer": 0,
    "explanation": "Mẫu số $2x - 4 = 0 \\Leftrightarrow x = 2$ (tử số tại $x = 2$ là $5 \\neq 0$), nên TCĐ là $x = 2$."
  },
  {
    "id": "cd1-p6",
    "type": "mcq",
    "question": "Giá trị cực đại của hàm số $y = x^3 - 3x^2 + 5$ bằng:",
    "options": [
      "$0$",
      "$1$",
      "$5$",
      "$2$"
    ],
    "answer": 2,
    "explanation": "$y' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ (cực đại) hoặc $x = 2$ (cực tiểu). Giá trị cực đại là $y(0) = 5$."
  },
  {
    "id": "cd1-p7",
    "type": "mcq",
    "question": "Đường tiệm cận xiên của đồ thị hàm số $y = 2x - 1 + \\dfrac{3}{x + 2}$ là:",
    "options": [
      "$y = 2x + 1$",
      "$y = 2x - 1$",
      "$y = x + 2$",
      "$y = 2x + 3$"
    ],
    "answer": 1,
    "explanation": "Vì $\\displaystyle\\lim_{x \\to \\pm\\infty} \\dfrac{3}{x + 2} = 0$ nên đường tiệm cận xiên là $y = 2x - 1$."
  },
  {
    "id": "cd1-p8",
    "type": "mcq",
    "question": "Giá trị lớn nhất của hàm số $y = \\dfrac{x - 1}{x + 1}$ trên đoạn $[0; 3]$ bằng:",
    "options": [
      "$-1$",
      "$\\dfrac{1}{2}$",
      "$1$",
      "$2$"
    ],
    "answer": 1,
    "explanation": "$y' = \\dfrac{2}{(x + 1)^2} > 0$ nên hàm số đồng biến trên $[0; 3]$. Suy ra $\\max = y(3) = \\dfrac{3 - 1}{3 + 1} = \\dfrac{1}{2}$."
  },
  {
    "id": "cd1-p9",
    "type": "mcq",
    "question": "Số điểm cực trị của hàm số $y = \\dfrac{2x + 3}{x - 1}$ là:",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 0,
    "explanation": "$y' = \\dfrac{-5}{(x - 1)^2} < 0$ với mọi $x \\neq 1$ nên hàm số không có điểm cực trị."
  },
  {
    "id": "cd1-p10",
    "type": "mcq",
    "question": "Hàm số $y = -x^4 + 2x^2 + 1$ có bao nhiêu điểm cực đại?",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$3$"
    ],
    "answer": 2,
    "explanation": "$y' = -4x^3 + 4x = 0 \\Leftrightarrow x = 0$ (cực tiểu) và $x = \\pm 1$ (hai điểm cực đại). Vậy có $2$ điểm cực đại."
  },
  {
    "id": "cd1-p11",
    "type": "short",
    "question": "Tìm giá trị nhỏ nhất của hàm số $y = x^3 - 3x + 4$ trên đoạn $[0; 2]$.",
    "answer": "2",
    "explanation": "$y' = 3x^2 - 3 = 0 \\Rightarrow x = 1 \\in [0; 2]$. Ta có $y(0) = 4;\\ y(1) = 2;\\ y(2) = 6 \\Rightarrow \\min = 2$."
  },
  {
    "id": "cd1-p12",
    "type": "short",
    "question": "Tìm giá trị nguyên nhỏ nhất của tham số $m$ để hàm số $y = \\dfrac{1}{3}x^3 - 2x^2 + mx - 1$ đồng biến trên $\\mathbb{R}$.",
    "answer": "4",
    "explanation": "$y' = x^2 - 4x + m \\geqslant 0\\ \\forall x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 4 - m \\leqslant 0 \\Leftrightarrow m \\geqslant 4$. Giá trị nguyên nhỏ nhất là $4$."
  },
  {
    "id": "cd1-p13",
    "type": "short",
    "question": "Đồ thị hàm số $y = \\dfrac{x^2 + 3x + 5}{x + 1}$ có đường tiệm cận xiên là $y = ax + b$. Tính giá trị $a + b$.",
    "answer": "3",
    "explanation": "Viết lại $y = x + 2 + \\dfrac{3}{x + 1} \\Rightarrow$ tiệm cận xiên $y = x + 2$, suy ra $a = 1, b = 2 \\Rightarrow a + b = 3$."
  }
]
  },
  "cd-2": {
"examples": [
  {
    "title": "Ví dụ 3: Tìm họ nguyên hàm của hàm đa thức",
    "problem": "Tìm họ nguyên hàm $I = \\displaystyle\\int (4x^3 - 2x + 5)\\,dx$.",
    "solution": "Áp dụng công thức $\\displaystyle\\int x^\\alpha\\,dx = \\dfrac{x^{\\alpha+1}}{\\alpha+1} + C$:<br>$I = 4\\cdot\\dfrac{x^4}{4} - 2\\cdot\\dfrac{x^2}{2} + 5x + C = x^4 - x^2 + 5x + C$."
  },
  {
    "title": "Ví dụ 4: Tìm họ nguyên hàm hàm lượng giác cơ bản",
    "problem": "Tìm họ nguyên hàm của hàm số $f(x) = 2\\sin x + 3\\cos x$.",
    "solution": "$\\displaystyle\\int (2\\sin x + 3\\cos x)\\,dx = -2\\cos x + 3\\sin x + C$."
  },
  {
    "title": "Ví dụ 5: Tìm một nguyên hàm thỏa mãn điều kiện ban đầu",
    "problem": "Tìm nguyên hàm $F(x)$ của hàm số $f(x) = 3x^2 + 1$ biết $F(1) = 4$.",
    "solution": "Ta có $F(x) = \\displaystyle\\int (3x^2 + 1)\\,dx = x^3 + x + C$.<br>Vì $F(1) = 4 \\Leftrightarrow 1^3 + 1 + C = 4 \\Leftrightarrow C = 2$.<br><b>Kết luận:</b> $F(x) = x^3 + x + 2$."
  },
  {
    "title": "Ví dụ 6: Tính tích phân chứa hàm logarit",
    "problem": "Tính tích phân $I = \\displaystyle\\int_1^2 \\left(2x + \\dfrac{1}{x}\\right)dx$.",
    "solution": "$I = \\left.(x^2 + \\ln|x|)\\right|_1^2 = (2^2 + \\ln 2) - (1^2 + \\ln 1) = 3 + \\ln 2$."
  },
  {
    "title": "Ví dụ 7: Tính tích phân hàm số mũ",
    "problem": "Tính tích phân $I = \\displaystyle\\int_0^1 e^{2x}\\,dx$.",
    "solution": "$I = \\left.\\dfrac{1}{2}e^{2x}\\right|_0^1 = \\dfrac{1}{2}e^2 - \\dfrac{1}{2}e^0 = \\dfrac{e^2 - 1}{2}$."
  },
  {
    "title": "Ví dụ 8: Tính tích phân lượng giác",
    "problem": "Tính tích phân $I = \\displaystyle\\int_0^{\\pi/4} \\dfrac{1}{\\cos^2 x}\\,dx$.",
    "solution": "$I = \\left.\\tan x\\right|_0^{\\pi/4} = \\tan\\dfrac{\\pi}{4} - \\tan 0 = 1 - 0 = 1$."
  },
  {
    "title": "Ví dụ 9: Diện tích hình phẳng giới hạn bởi hai đồ thị",
    "problem": "Tính diện tích hình phẳng giới hạn bởi hai đồ thị $y = x^2$ và $y = 2x$.",
    "solution": "Hoành độ giao điểm: $x^2 = 2x \\Leftrightarrow x = 0$ hoặc $x = 2$.<br>Trên $[0; 2]$ ta có $2x \\geqslant x^2$, nên $S = \\displaystyle\\int_0^2 (2x - x^2)\\,dx = \\left.\\left(x^2 - \\dfrac{x^3}{3}\\right)\\right|_0^2 = 4 - \\dfrac{8}{3} = \\dfrac{4}{3}$."
  },
  {
    "title": "Ví dụ 10: Thể tích khối tròn xoay quanh trục Ox",
    "problem": "Tính thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi $y = x$, $y = 0$, $x = 0$ và $x = 3$ quanh trục $Ox$.",
    "solution": "$$V = \\pi \\int_0^3 x^2\\,dx = \\pi \\left.\\dfrac{x^3}{3}\\right|_0^3 = \\pi\\cdot\\dfrac{27}{3} = 9\\pi$$"
  },
  {
    "title": "Ví dụ 11: Tính tích phân chứa dấu giá trị tuyệt đối",
    "problem": "Tính tích phân $I = \\displaystyle\\int_0^2 |x - 1|\\,dx$.",
    "solution": "Tách cận tại $x = 1$: $I = \\displaystyle\\int_0^1 (1 - x)\\,dx + \\displaystyle\\int_1^2 (x - 1)\\,dx = \\dfrac{1}{2} + \\dfrac{1}{2} = 1$."
  },
  {
    "title": "Ví dụ 12: Ứng dụng tích phân tính quãng đường chuyển động",
    "problem": "Một ô tô chuyển động với vận tốc $v(t) = 3t^2 + 2\\ \\text{(m/s)}$. Tính quãng đường ô tô đi được từ $t = 0\\ \\text{(s)}$ đến $t = 4\\ \\text{(s)}$.",
    "solution": "$S = \\displaystyle\\int_0^4 (3t^2 + 2)\\,dt = \\left.(t^3 + 2t)\\right|_0^4 = 4^3 + 2\\cdot 4 = 72\\ \\text{m}$."
  }
],
"practice": [
  {
    "id": "cd2-p4",
    "type": "mcq",
    "question": "Họ nguyên hàm của hàm số $f(x) = \\cos 2x$ là:",
    "options": [
      "$\\dfrac{1}{2}\\sin 2x + C$",
      "$-\\dfrac{1}{2}\\sin 2x + C$",
      "$2\\sin 2x + C$",
      "$\\sin 2x + C$"
    ],
    "answer": 0,
    "explanation": "Áp dụng $\\displaystyle\\int \\cos(ax)\\,dx = \\dfrac{1}{a}\\sin(ax) + C$ với $a = 2$, ta được $\\dfrac{1}{2}\\sin 2x + C$."
  },
  {
    "id": "cd2-p5",
    "type": "mcq",
    "question": "Họ nguyên hàm của hàm số $f(x) = \\dfrac{1}{x^2}$ (với $x \\neq 0$) là:",
    "options": [
      "$\\dfrac{1}{x} + C$",
      "$-\\dfrac{1}{x} + C$",
      "$\\ln(x^2) + C$",
      "$-\\dfrac{2}{x^3} + C$"
    ],
    "answer": 1,
    "explanation": "$\\displaystyle\\int x^{-2}\\,dx = \\dfrac{x^{-1}}{-1} + C = -\\dfrac{1}{x} + C$."
  },
  {
    "id": "cd2-p6",
    "type": "mcq",
    "question": "Biết $\\displaystyle\\int_0^2 f(x)\\,dx = 3$ và $\\displaystyle\\int_2^5 f(x)\\,dx = 7$. Giá trị của $\\displaystyle\\int_0^5 f(x)\\,dx$ bằng:",
    "options": [
      "$4$",
      "$-4$",
      "$10$",
      "$21$"
    ],
    "answer": 2,
    "explanation": "Theo tính chất cộng đoạn: $\\displaystyle\\int_0^5 f(x)\\,dx = \\displaystyle\\int_0^2 f(x)\\,dx + \\displaystyle\\int_2^5 f(x)\\,dx = 3 + 7 = 10$."
  },
  {
    "id": "cd2-p7",
    "type": "mcq",
    "question": "Giá trị của tích phân $\\displaystyle\\int_0^{\\pi} \\sin x\\,dx$ bằng:",
    "options": [
      "$0$",
      "$1$",
      "$2$",
      "$-2$"
    ],
    "answer": 2,
    "explanation": "$\\displaystyle\\int_0^{\\pi} \\sin x\\,dx = \\left.(-\\cos x)\\right|_0^{\\pi} = -\\cos\\pi - (-\\cos 0) = 1 + 1 = 2$."
  },
  {
    "id": "cd2-p8",
    "type": "mcq",
    "question": "Cho $F(x)$ là một nguyên hàm của $f(x) = 2x + 3$ thỏa mãn $F(0) = 1$. Giá trị $F(2)$ bằng:",
    "options": [
      "$10$",
      "$11$",
      "$9$",
      "$7$"
    ],
    "answer": 1,
    "explanation": "$F(x) = x^2 + 3x + C$. Vì $F(0) = 1 \\Rightarrow C = 1$. Suy ra $F(2) = 2^2 + 3\\cdot 2 + 1 = 11$."
  },
  {
    "id": "cd2-p9",
    "type": "mcq",
    "question": "Thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y = \\sqrt{x}$, $y = 0$, $x = 0$, $x = 4$ quanh trục $Ox$ bằng:",
    "options": [
      "$4\\pi$",
      "$8\\pi$",
      "$16\\pi$",
      "$8$"
    ],
    "answer": 1,
    "explanation": "$V = \\pi \\displaystyle\\int_0^4 (\\sqrt{x})^2\\,dx = \\pi \\displaystyle\\int_0^4 x\\,dx = \\pi\\left.\\dfrac{x^2}{2}\\right|_0^4 = 8\\pi$."
  },
  {
    "id": "cd2-p10",
    "type": "mcq",
    "question": "Diện tích hình phẳng giới hạn bởi đồ thị $y = e^x$, trục hoành, $x = 0$ và $x = 1$ bằng:",
    "options": [
      "$e$",
      "$e + 1$",
      "$e - 1$",
      "$1$"
    ],
    "answer": 2,
    "explanation": "$S = \\displaystyle\\int_0^1 e^x\\,dx = \\left.e^x\\right|_0^1 = e - 1$."
  },
  {
    "id": "cd2-p11",
    "type": "short",
    "question": "Tính tích phân $I = \\displaystyle\\int_1^3 (3x^2 - 2x)\\,dx$.",
    "answer": "18",
    "explanation": "$I = \\left.(x^3 - x^2)\\right|_1^3 = (27 - 9) - (1 - 1) = 18$."
  },
  {
    "id": "cd2-p12",
    "type": "short",
    "question": "Tính diện tích hình phẳng giới hạn bởi đồ thị hàm số $y = 3x^2 + 1$, trục hoành và hai đường thẳng $x = 0, x = 2$.",
    "answer": "10",
    "explanation": "Vì $3x^2 + 1 > 0$ nên $S = \\displaystyle\\int_0^2 (3x^2 + 1)\\,dx = \\left.(x^3 + x)\\right|_0^2 = 8 + 2 = 10$."
  },
  {
    "id": "cd2-p13",
    "type": "short",
    "question": "Một vật chuyển động thẳng với vận tốc $v(t) = 4t + 1\\ \\text{(m/s)}$. Tính quãng đường vật đi được trong $3$ giây đầu tiên (từ $t = 0$ đến $t = 3$).",
    "answer": "21",
    "explanation": "$S = \\displaystyle\\int_0^3 (4t + 1)\\,dt = \\left.(2t^2 + t)\\right|_0^3 = 18 + 3 = 21\\ \\text{m}$."
  }
]
  },
  "cd-3": {
"examples": [
  {
    "title": "Ví dụ 3: Tọa độ vectơ và độ dài đoạn thẳng",
    "problem": "Trong không gian $Oxyz$, cho $A(1; 2; -1)$ và $B(3; -2; 5)$. Tìm tọa độ $\\overrightarrow{AB}$ và độ dài $AB$.",
    "solution": "$\\overrightarrow{AB} = (3 - 1; -2 - 2; 5 - (-1)) = (2; -4; 6)$.<br>$AB = \\sqrt{2^2 + (-4)^2 + 6^2} = \\sqrt{56} = 2\\sqrt{14}$."
  },
  {
    "title": "Ví dụ 4: Tính tích có hướng của hai vectơ",
    "problem": "Cho $\\vec{a} = (1; 2; 0)$ và $\\vec{b} = (0; 1; 3)$. Tính tích có hướng $[\\vec{a}, \\vec{b}]$.",
    "solution": "$[\\vec{a}, \\vec{b}] = \\left(\\begin{vmatrix} 2 & 0 \\\\ 1 & 3 \\end{vmatrix}; \\begin{vmatrix} 0 & 1 \\\\ 3 & 0 \\end{vmatrix}; \\begin{vmatrix} 1 & 2 \\\\ 0 & 1 \\end{vmatrix}\\right) = (6; -3; 1)$."
  },
  {
    "title": "Ví dụ 5: Viết phương trình mặt phẳng qua 1 điểm biết VTPT",
    "problem": "Viết phương trình mặt phẳng $(P)$ đi qua $M(1; -1; 2)$ và có vectơ pháp tuyến $\\vec{n} = (2; 3; -1)$.",
    "solution": "$(P): 2(x - 1) + 3(y + 1) - 1(z - 2) = 0 \\Leftrightarrow 2x + 3y - z + 3 = 0$."
  },
  {
    "title": "Ví dụ 6: Phương trình mặt phẳng theo đoạn chắn",
    "problem": "Viết phương trình mặt phẳng đi qua $A(3; 0; 0)$, $B(0; -2; 0)$ và $C(0; 0; 6)$.",
    "solution": "Áp dụng phương trình đoạn chắn: $\\dfrac{x}{3} + \\dfrac{y}{-2} + \\dfrac{z}{6} = 1 \\Leftrightarrow 2x - 3y + z - 6 = 0$."
  },
  {
    "title": "Ví dụ 7: Viết phương trình tham số của đường thẳng",
    "problem": "Viết phương trình tham số đường thẳng $d$ đi qua $A(1; 0; -2)$ và có VTCP $\\vec{u} = (2; -1; 3)$.",
    "solution": "Phương trình tham số của $d$: $\\begin{cases} x = 1 + 2t \\\\ y = -t \\\\ z = -2 + 3t \\end{cases} \\ (t \\in \\mathbb{R})$."
  },
  {
    "title": "Ví dụ 8: Viết phương trình mặt cầu biết tâm và 1 điểm đi qua",
    "problem": "Viết phương trình mặt cầu $(S)$ tâm $I(1; -2; 3)$ và đi qua điểm $A(2; 0; 1)$.",
    "solution": "Bán kính $R = IA = \\sqrt{(2-1)^2 + (0+2)^2 + (1-3)^2} = \\sqrt{1 + 4 + 4} = 3$.<br>Phương trình $(S): (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = 9$."
  },
  {
    "title": "Ví dụ 9: Tính góc giữa hai mặt phẳng",
    "problem": "Tính góc giữa hai mặt phẳng $(P): x + y - 2 = 0$ và $(Q): y + z - 1 = 0$.",
    "solution": "Ta có $\\vec{n}_P = (1; 1; 0),\\ \\vec{n}_Q = (0; 1; 1)$.<br>$\\cos\\varphi = \\dfrac{|1\\cdot 0 + 1\\cdot 1 + 0\\cdot 1|}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\varphi = 60^\\circ$."
  },
  {
    "title": "Ví dụ 10: Tìm hình chiếu vuông góc lên mặt phẳng và trục tọa độ",
    "problem": "Cho điểm $M(2; -3; 5)$. Tìm tọa độ hình chiếu vuông góc của $M$ lên mặt phẳng $(Oxy)$ và lên trục $Oz$.",
    "solution": "Chiếu lên $(Oxy)$: giữ nguyên $x, y$, cho $z = 0 \\Rightarrow H(2; -3; 0)$.<br>Chiếu lên $Oz$: giữ nguyên $z$, cho $x = y = 0 \\Rightarrow K(0; 0; 5)$."
  },
  {
    "title": "Ví dụ 11: Khoảng cách giữa hai mặt phẳng song song",
    "problem": "Tính khoảng cách giữa hai mặt phẳng song song $(P): x - 2y + 2z - 3 = 0$ và $(Q): x - 2y + 2z + 6 = 0$.",
    "solution": "$$d((P), (Q)) = \\dfrac{|6 - (-3)|}{\\sqrt{1^2 + (-2)^2 + 2^2}} = \\dfrac{9}{3} = 3$$"
  },
  {
    "title": "Ví dụ 12: Tìm tọa độ trọng tâm tam giác",
    "problem": "Cho tam giác $ABC$ với $A(1; 2; 3)$, $B(2; -1; 0)$, $C(3; 5; 3)$. Tìm tọa độ trọng tâm $G$ của tam giác $ABC$.",
    "solution": "$x_G = \\dfrac{1+2+3}{3} = 2;\\ y_G = \\dfrac{2-1+5}{3} = 2;\\ z_G = \\dfrac{3+0+3}{3} = 2 \\Rightarrow G(2; 2; 2)$."
  }
],
"practice": [
  {
    "id": "cd3-p4",
    "type": "mcq",
    "question": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3; -2; 5)$ lên mặt phẳng $(Oxz)$ có tọa độ là:",
    "options": [
      "$(3; 0; 5)$",
      "$(0; -2; 0)$",
      "$(3; -2; 0)$",
      "$(0; -2; 5)$"
    ],
    "answer": 0,
    "explanation": "Chiếu lên mặt phẳng $(Oxz)$ thì tung độ $y = 0$, giữ nguyên $x, z$ nên tọa độ là $(3; 0; 5)$."
  },
  {
    "id": "cd3-p5",
    "type": "mcq",
    "question": "Mặt phẳng $(P): 3x - 2z + 5 = 0$ có một vectơ pháp tuyến là:",
    "options": [
      "$(3; -2; 5)$",
      "$(3; 0; -2)$",
      "$(3; -2; 0)$",
      "$(0; 3; -2)$"
    ],
    "answer": 1,
    "explanation": "Hệ số của $x, y, z$ lần lượt là $3; 0; -2$ nên $\\vec{n} = (3; 0; -2)$."
  },
  {
    "id": "cd3-p6",
    "type": "mcq",
    "question": "Đường thẳng $d: \\begin{cases} x = 2 - t \\\\ y = 1 + 3t \\\\ z = -4 + 2t \\end{cases}$ đi qua điểm nào dưới đây?",
    "options": [
      "$(-1; 3; 2)$",
      "$(2; 1; -4)$",
      "$(2; 3; 2)$",
      "$(-2; -1; 4)$"
    ],
    "answer": 1,
    "explanation": "Ứng với $t = 0$, ta thu được điểm $(2; 1; -4) \\in d$."
  },
  {
    "id": "cd3-p7",
    "type": "mcq",
    "question": "Mặt cầu $(S): x^2 + y^2 + z^2 - 2x + 4y - 6z + 5 = 0$ có bán kính $R$ bằng:",
    "options": [
      "$3$",
      "$9$",
      "$\\sqrt{19}$",
      "$4$"
    ],
    "answer": 0,
    "explanation": "Tâm $I(1; -2; 3)$ và $d = 5$. Bán kính $R = \\sqrt{1^2 + (-2)^2 + 3^2 - 5} = \\sqrt{9} = 3$."
  },
  {
    "id": "cd3-p8",
    "type": "mcq",
    "question": "Cho hai vectơ $\\vec{u} = (1; -2; m)$ và $\\vec{v} = (2; 3; -1)$. Giá trị của $m$ để $\\vec{u} \\perp \\vec{v}$ là:",
    "options": [
      "$4$",
      "$-4$",
      "$8$",
      "$-8$"
    ],
    "answer": 1,
    "explanation": "$\\vec{u} \\perp \\vec{v} \\Leftrightarrow \\vec{u}\\cdot\\vec{v} = 0 \\Leftrightarrow 1\\cdot 2 + (-2)\\cdot 3 + m(-1) = 0 \\Leftrightarrow -4 - m = 0 \\Leftrightarrow m = -4$."
  },
  {
    "id": "cd3-p9",
    "type": "mcq",
    "question": "Mặt phẳng đi qua ba điểm $A(1; 0; 0)$, $B(0; 2; 0)$, $C(0; 0; 3)$ có phương trình là:",
    "options": [
      "$\\dfrac{x}{1} + \\dfrac{y}{2} + \\dfrac{z}{3} = 1$",
      "$\\dfrac{x}{1} + \\dfrac{y}{2} + \\dfrac{z}{3} = 0$",
      "$x + 2y + 3z = 1$",
      "$x + 2y + 3z = 6$"
    ],
    "answer": 0,
    "explanation": "Áp dụng trực tiếp phương trình mặt phẳng theo đoạn chắn: $\\dfrac{x}{1} + \\dfrac{y}{2} + \\dfrac{z}{3} = 1$."
  },
  {
    "id": "cd3-p10",
    "type": "mcq",
    "question": "Cho hai điểm $A(1; 2; 3)$ và $B(3; 4; 5)$. Độ dài đoạn thẳng $AB$ bằng:",
    "options": [
      "$2\\sqrt{3}$",
      "$12$",
      "$\\sqrt{6}$",
      "$6$"
    ],
    "answer": 0,
    "explanation": "$\\overrightarrow{AB} = (2; 2; 2) \\Rightarrow AB = \\sqrt{2^2 + 2^2 + 2^2} = \\sqrt{12} = 2\\sqrt{3}$."
  },
  {
    "id": "cd3-p11",
    "type": "short",
    "question": "Tính khoảng cách giữa hai mặt phẳng song song $(P): 2x - y + 2z - 4 = 0$ và $(Q): 2x - y + 2z + 8 = 0$.",
    "answer": "4",
    "explanation": "$d((P), (Q)) = \\dfrac{|8 - (-4)|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\dfrac{12}{3} = 4$."
  },
  {
    "id": "cd3-p12",
    "type": "short",
    "question": "Cho mặt cầu $(S)$ có đường kính $AB$ với $A(1; 2; 3)$ và $B(5; 2; 3)$. Bán kính của mặt cầu $(S)$ bằng bao nhiêu?",
    "answer": "2",
    "explanation": "Đường kính $AB = \\sqrt{(5-1)^2 + 0 + 0} = 4 \\Rightarrow$ bán kính $R = \\dfrac{AB}{2} = 2$."
  },
  {
    "id": "cd3-p13",
    "type": "short",
    "question": "Góc giữa hai mặt phẳng $(P): x + z - 1 = 0$ và $(Q): y + z + 2 = 0$ bằng bao nhiêu độ?",
    "answer": "60",
    "explanation": "$\\vec{n}_P = (1; 0; 1),\\ \\vec{n}_Q = (0; 1; 1) \\Rightarrow \\cos\\varphi = \\dfrac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\dfrac{1}{2} \\Rightarrow \\varphi = 60^\\circ$."
  }
]
  },
  "cd-4": {
"examples": [
  {
    "title": "Ví dụ 3: Áp dụng công thức nhân xác suất",
    "problem": "Cho hai biến cố $A, B$ có $P(B) = 0{,}5$ và $P(A|B) = 0{,}6$. Tính $P(A \\cap B)$.",
    "solution": "Theo công thức nhân xác suất: $P(A \\cap B) = P(B)\\cdot P(A|B) = 0{,}5 \\cdot 0{,}6 = 0{,}3$."
  },
  {
    "title": "Ví dụ 4: Xác suất có điều kiện khi gieo xúc xắc",
    "problem": "Gieo một con xúc xắc cân đối. Tính xác suất để xuất hiện mặt $6$ chấm, biết rằng kết quả là mặt có số chấm chẵn.",
    "solution": "Không gian thu gọn khi biết mặt chẵn là $B = \\{2; 4; 6\\}$ ($3$ phần tử). Biến cố mặt $6$ chấm có $1$ phần tử.<br>Vậy $P(A|B) = \\dfrac{1}{3}$."
  },
  {
    "title": "Ví dụ 5: Công thức xác suất toàn phần",
    "problem": "Có $2$ hộp bi: Hộp I có $3$ bi đỏ, $2$ bi trắng; Hộp II có $1$ bi đỏ, $4$ bi trắng. Chọn ngẫu nhiên $1$ hộp rồi lấy $1$ viên bi. Tính xác suất lấy được bi đỏ.",
    "solution": "Gọi $H_1, H_2$ là biến cố chọn Hộp I, II ($P(H_1) = P(H_2) = 0{,}5$).<br>Theo công thức xác suất toàn phần: $P(\\text{Đ}) = 0{,}5\\cdot\\dfrac{3}{5} + 0{,}5\\cdot\\dfrac{1}{5} = 0{,}3 + 0{,}1 = 0{,}4$."
  },
  {
    "title": "Ví dụ 6: Áp dụng công thức Bayes",
    "problem": "Tiếp tục Ví dụ 5: Biết rằng viên bi lấy ra là bi đỏ, tính xác suất để viên bi đó thuộc Hộp I.",
    "solution": "Theo công thức Bayes: $$P(H_1|\\text{Đ}) = \\dfrac{P(H_1)\\cdot P(\\text{Đ}|H_1)}{P(\\text{Đ})} = \\dfrac{0{,}5 \\cdot 0{,}6}{0{,}4} = 0{,}75$$"
  },
  {
    "title": "Ví dụ 7: Xác suất có điều kiện của hai biến cố độc lập",
    "problem": "Cho hai biến cố độc lập $A, B$ với $P(A) = 0{,}7$ và $P(B) = 0{,}4$. Tính $P(A|B)$.",
    "solution": "Vì $A$ và $B$ độc lập nên việc $B$ xảy ra không ảnh hưởng đến $A$, do đó $P(A|B) = P(A) = 0{,}7$."
  },
  {
    "title": "Ví dụ 8: Tính khoảng tứ phân vị của mẫu ghép nhóm",
    "problem": "Một mẫu số liệu ghép nhóm có tứ phân vị thứ nhất $Q_1 = 15{,}2$ và tứ phân vị thứ ba $Q_3 = 28{,}7$. Tính khoảng tứ phân vị $\\Delta_Q$.",
    "solution": "$\\Delta_Q = Q_3 - Q_1 = 28{,}7 - 15{,}2 = 13{,}5$."
  },
  {
    "title": "Ví dụ 9: Tính số trung bình của mẫu số liệu ghép nhóm",
    "problem": "Một mẫu số liệu ghép nhóm gồm $2$ nhóm: $[0; 10)$ có tần số $4$ và $[10; 20)$ có tần số $6$. Tính số trung bình $\\bar{x}$.",
    "solution": "Giá trị đại diện của $2$ nhóm lần lượt là $5$ và $15$. Cỡ mẫu $n = 4 + 6 = 10$.<br>$\\bar{x} = \\dfrac{4\\cdot 5 + 6\\cdot 15}{10} = \\dfrac{110}{10} = 11$."
  },
  {
    "title": "Ví dụ 10: Tính phương sai và độ lệch chuẩn mẫu ghép nhóm",
    "problem": "Với mẫu số liệu ghép nhóm ở Ví dụ 9 ($\\bar{x} = 11$), hãy tính phương sai $s^2$ và độ lệch chuẩn $s$.",
    "solution": "$$s^2 = \\dfrac{4(5 - 11)^2 + 6(15 - 11)^2}{10} = \\dfrac{144 + 96}{10} = 24 \\Rightarrow s = \\sqrt{24} \\approx 4{,}90$$"
  },
  {
    "title": "Ví dụ 11: Xác suất biến cố đối có điều kiện",
    "problem": "Cho hai biến cố $A, B$ với $P(B) > 0$ và $P(A|B) = 0{,}35$. Tính $P(\\overline{A}|B)$.",
    "solution": "Ta có tính chất $P(\\overline{A}|B) = 1 - P(A|B) = 1 - 0{,}35 = 0{,}65$."
  },
  {
    "title": "Ví dụ 12: So sánh mức độ ổn định bằng độ lệch chuẩn",
    "problem": "Học sinh An và Bình đều có điểm trung bình kiểm tra là $8{,}0$, nhưng độ lệch chuẩn điểm của An là $s_A = 0{,}5$ còn của Bình là $s_B = 1{,}4$. Hỏi bạn nào có kết quả ổn định hơn?",
    "solution": "Vì $s_A = 0{,}5 < s_B = 1{,}4$ nên điểm số của An ít phân tán quanh giá trị trung bình hơn. <b>Kết luận:</b> An có kết quả học tập ổn định hơn Bình."
  }
],
"practice": [
  {
    "id": "cd4-p4",
    "type": "mcq",
    "question": "Cho hai biến cố $A, B$ có $P(A) = 0{,}5$ và $P(B|A) = 0{,}4$. Xác suất $P(A \\cap B)$ bằng:",
    "options": [
      "$0{,}2$",
      "$0{,}9$",
      "$0{,}8$",
      "$0{,}1$"
    ],
    "answer": 0,
    "explanation": "Áp dụng công thức nhân xác suất: $P(A \\cap B) = P(A)\\cdot P(B|A) = 0{,}5 \\cdot 0{,}4 = 0{,}2$."
  },
  {
    "id": "cd4-p5",
    "type": "mcq",
    "question": "Cho $P(A|B) = 0{,}28$ (với $P(B) > 0$). Xác suất $P(\\overline{A}|B)$ bằng:",
    "options": [
      "$0{,}28$",
      "$0{,}72$",
      "$0{,}56$",
      "$0{,}62$"
    ],
    "answer": 1,
    "explanation": "$P(\\overline{A}|B) = 1 - P(A|B) = 1 - 0{,}28 = 0{,}72$."
  },
  {
    "id": "cd4-p6",
    "type": "mcq",
    "question": "Hai biến cố $A, B$ độc lập với $P(A) = 0{,}3$ và $P(B) = 0{,}8$. Giá trị $P(A|B)$ bằng:",
    "options": [
      "$0{,}24$",
      "$0{,}8$",
      "$0{,}3$",
      "$0{,}375$"
    ],
    "answer": 2,
    "explanation": "Vì $A$ và $B$ độc lập nên $P(A|B) = P(A) = 0{,}3$."
  },
  {
    "id": "cd4-p7",
    "type": "mcq",
    "question": "Mẫu số liệu ghép nhóm có nhóm đầu tiên là $[5; 15)$ (tần số $3$) và nhóm cuối cùng là $[45; 55)$ (tần số $2$). Khoảng biến thiên $R$ bằng:",
    "options": [
      "$40$",
      "$50$",
      "$45$",
      "$30$"
    ],
    "answer": 1,
    "explanation": "Khoảng biến thiên $R = 55 - 5 = 50$."
  },
  {
    "id": "cd4-p8",
    "type": "mcq",
    "question": "Một mẫu số liệu ghép nhóm có độ lệch chuẩn $s = 5$. Phương sai $s^2$ của mẫu số liệu đó bằng:",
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
    "id": "cd4-p9",
    "type": "mcq",
    "question": "Gieo một con xúc xắc cân đối. Xác suất để xuất hiện mặt có số chấm chia hết cho $3$, biết rằng mặt xuất hiện có số chấm lẻ là:",
    "options": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": 1,
    "explanation": "Tập các mặt lẻ là $\\{1; 3; 5\\}$ ($3$ kết quả), trong đó chỉ có mặt $3$ chia hết cho $3$. Vậy xác suất là $\\dfrac{1}{3}$."
  },
  {
    "id": "cd4-p10",
    "type": "mcq",
    "question": "Số đặc trưng nào sau đây KHÔNG bị ảnh hưởng bởi các giá trị bất thường (ngoại lệ) quá lớn hoặc quá nhỏ?",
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
    "id": "cd4-p11",
    "type": "short",
    "question": "Lớp 12A có $40\\%$ học sinh nam và $60\\%$ học sinh nữ. Tỷ lệ học sinh giỏi Toán ở nam là $50\\%$, ở nữ là $40\\%$. Chọn ngẫu nhiên $1$ học sinh, tính xác suất chọn được học sinh giỏi Toán.",
    "answer": "0.44",
    "explanation": "Theo công thức xác suất toàn phần: $P = 0{,}4\\cdot 0{,}5 + 0{,}6\\cdot 0{,}4 = 0{,}2 + 0{,}24 = 0{,}44$."
  },
  {
    "id": "cd4-p12",
    "type": "short",
    "question": "Cho mẫu số liệu ghép nhóm gồm $2$ nhóm: $[0; 4)$ có tần số $3$ và $[4; 8)$ có tần số $7$. Tính số trung bình $\\bar{x}$ của mẫu số liệu này.",
    "answer": "4.8",
    "explanation": "Giá trị đại diện là $2$ và $6$. Số trung bình $\\bar{x} = \\dfrac{3\\cdot 2 + 7\\cdot 6}{3 + 7} = \\dfrac{48}{10} = 4{,}8$."
  },
  {
    "id": "cd4-p13",
    "type": "short",
    "question": "Tiếp dữ kiện câu 11 (lớp 12A: $40\\%$ nam có $50\\%$ giỏi Toán; $60\\%$ nữ có $40\\%$ giỏi Toán). Biết học sinh được chọn giỏi Toán, tính xác suất học sinh đó là nam (làm tròn đến hàng phần trăm).",
    "answer": "0.45",
    "explanation": "Theo công thức Bayes: $P(\\text{Nam}|\\text{Giỏi}) = \\dfrac{0{,}4\\cdot 0{,}5}{0{,}44} = \\dfrac{0{,}2}{0{,}44} = \\dfrac{5}{11} \\approx 0{,}45$."
  }
]
  }
};
TOPICS_DATA.forEach((topic) => {
  if (!topic.grade) topic.grade = "Lớp 12";
  const extra = EXTRA_TOPIC_CONTENT[topic.id];
  if (extra) {
    topic.examples.push(...extra.examples);
    topic.practice.push(...extra.practice);
  }
});

// Bổ sung 8 chuyên đề trọng tâm Lớp 11 và Lớp 10
const TOPICS_GRADE_10_11 = [
  {
"id": "cd-5",
"grade": "Lớp 11",
"code": "Chuyên đề 5",
"title": "Hàm số lượng giác & Phương trình lượng giác",
"level": "Lớp 11 • Hay thi",
"summary": "Nắm vững tập xác định, tập giá trị, tính tuần hoàn của hàm số lượng giác và công thức nghiệm của các phương trình lượng giác cơ bản.",
"theory": [
  {
    "heading": "1. Tính chất cơ bản của hàm số lượng giác",
    "points": [
      "$y = \\sin x$ và $y = \\cos x$: tập xác định $\\mathbb{R}$, tập giá trị $[-1; 1]$, tuần hoàn chu kì $2\\pi$.",
      "$y = \\tan x$: tập xác định $\\mathbb{R} \\setminus \\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$, tuần hoàn chu kì $\\pi$.",
      "$y = \\cot x$: tập xác định $\\mathbb{R} \\setminus \\{k\\pi \\mid k \\in \\mathbb{Z}\\}$, tuần hoàn chu kì $\\pi$."
    ]
  },
  {
    "heading": "2. Công thức nghiệm phương trình lượng giác cơ bản",
    "points": [
      "$\\sin x = \\sin\\alpha \\Leftrightarrow x = \\alpha + k2\\pi$ hoặc $x = \\pi - \\alpha + k2\\pi \\ (k \\in \\mathbb{Z})$.",
      "$\\cos x = \\cos\\alpha \\Leftrightarrow x = \\pm\\alpha + k2\\pi \\ (k \\in \\mathbb{Z})$.",
      "$\\tan x = \\tan\\alpha \\Leftrightarrow x = \\alpha + k\\pi \\ (k \\in \\mathbb{Z})$; $\\quad \\cot x = \\cot\\alpha \\Leftrightarrow x = \\alpha + k\\pi \\ (k \\in \\mathbb{Z})$."
    ]
  },
  {
    "heading": "3. Các trường hợp đặc biệt cần nhớ nhanh",
    "points": [
      "$\\sin x = 0 \\Leftrightarrow x = k\\pi$; $\\quad \\sin x = 1 \\Leftrightarrow x = \\dfrac{\\pi}{2} + k2\\pi$; $\\quad \\sin x = -1 \\Leftrightarrow x = -\\dfrac{\\pi}{2} + k2\\pi$.",
      "$\\cos x = 0 \\Leftrightarrow x = \\dfrac{\\pi}{2} + k\\pi$; $\\quad \\cos x = 1 \\Leftrightarrow x = k2\\pi$; $\\quad \\cos x = -1 \\Leftrightarrow x = \\pi + k2\\pi$."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Giải phương trình sin cơ bản",
    "problem": "Giải phương trình $\\sin x = \\dfrac{1}{2}$.",
    "solution": "$\\sin x = \\dfrac{1}{2} = \\sin\\dfrac{\\pi}{6} \\Leftrightarrow \\left[\\begin{array}{l} x = \\dfrac{\\pi}{6} + k2\\pi \\\\ x = \\dfrac{5\\pi}{6} + k2\\pi \\end{array}\\right. \\ (k \\in \\mathbb{Z})$."
  },
  {
    "title": "Ví dụ 2: Giải phương trình cos đặc biệt",
    "problem": "Giải phương trình $\\cos 2x = 0$.",
    "solution": "$\\cos 2x = 0 \\Leftrightarrow 2x = \\dfrac{\\pi}{2} + k\\pi \\Leftrightarrow x = \\dfrac{\\pi}{4} + k\\dfrac{\\pi}{2} \\ (k \\in \\mathbb{Z})$."
  },
  {
    "title": "Ví dụ 3: Tìm GTLN, GTNN của hàm lượng giác",
    "problem": "Tìm giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = 3\\sin x - 2$.",
    "solution": "Vì $-1 \\leqslant \\sin x \\leqslant 1 \\Rightarrow -3 \\leqslant 3\\sin x \\leqslant 3 \\Rightarrow -5 \\leqslant 3\\sin x - 2 \\leqslant 1$.<br>Vậy $\\max y = 1$ và $\\min y = -5$."
  },
  {
    "title": "Ví dụ 4: Đếm số nghiệm trên một đoạn",
    "problem": "Tìm số nghiệm của phương trình $\\cos x = \\dfrac{1}{2}$ trên đoạn $[0; 2\\pi]$.",
    "solution": "$\\cos x = \\dfrac{1}{2} \\Leftrightarrow x = \\pm\\dfrac{\\pi}{3} + k2\\pi$. Trên $[0; 2\\pi]$ có $2$ nghiệm là $x = \\dfrac{\\pi}{3}$ và $x = \\dfrac{5\\pi}{3}$."
  },
  {
    "title": "Ví dụ 5: Tìm tập xác định của hàm tan",
    "problem": "Tìm tập xác định của hàm số $y = \\tan\\left(x - \\dfrac{\\pi}{4}\\right)$.",
    "solution": "Điều kiện: $x - \\dfrac{\\pi}{4} \\neq \\dfrac{\\pi}{2} + k\\pi \\Leftrightarrow x \\neq \\dfrac{3\\pi}{4} + k\\pi \\ (k \\in \\mathbb{Z})$.<br>Vậy $D = \\mathbb{R} \\setminus \\left\\{\\dfrac{3\\pi}{4} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$."
  }
],
"practice": [
  {
    "id": "cd5-p1",
    "type": "mcq",
    "question": "Nghiệm của phương trình $\\cos x = 1$ là:",
    "options": [
      "$x = k2\\pi$",
      "$x = k\\pi$",
      "$x = \\dfrac{\\pi}{2} + k2\\pi$",
      "$x = \\pi + k2\\pi$"
    ],
    "answer": 0,
    "explanation": "$\\cos x = 1 \\Leftrightarrow x = k2\\pi \\ (k \\in \\mathbb{Z})$."
  },
  {
    "id": "cd5-p2",
    "type": "mcq",
    "question": "Tập nghiệm của phương trình $\\tan x = 1$ là:",
    "options": [
      "$\\left\\{\\dfrac{\\pi}{4} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$",
      "$\\left\\{\\dfrac{\\pi}{4} + k2\\pi \\mid k \\in \\mathbb{Z}\\right\\}$",
      "$\\left\\{\\dfrac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$",
      "$\\left\\{-\\dfrac{\\pi}{4} + k\\pi \\mid k \\in \\mathbb{Z}\\right\\}$"
    ],
    "answer": 0,
    "explanation": "$\\tan x = 1 = \\tan\\dfrac{\\pi}{4} \\Leftrightarrow x = \\dfrac{\\pi}{4} + k\\pi \\ (k \\in \\mathbb{Z})$."
  },
  {
    "id": "cd5-p3",
    "type": "mcq",
    "question": "Giá trị lớn nhất của hàm số $y = 4\\cos 2x + 3$ bằng:",
    "options": [
      "$7$",
      "$4$",
      "$3$",
      "$1$"
    ],
    "answer": 0,
    "explanation": "Vì $\\cos 2x \\leqslant 1$ nên $y = 4\\cos 2x + 3 \\leqslant 4\\cdot 1 + 3 = 7$."
  },
  {
    "id": "cd5-p4",
    "type": "mcq",
    "question": "Phương trình $\\sin x = m$ có nghiệm khi và chỉ khi:",
    "options": [
      "$-1 \\leqslant m \\leqslant 1$",
      "$m > 0$",
      "$-1 < m < 1$",
      "$m \\in \\mathbb{R}$"
    ],
    "answer": 0,
    "explanation": "Tập giá trị của hàm số $y = \\sin x$ là $[-1; 1]$, nên phương trình có nghiệm khi $-1 \\leqslant m \\leqslant 1$."
  },
  {
    "id": "cd5-p5",
    "type": "short",
    "question": "Tìm số nghiệm của phương trình $\\sin x = 0$ trên đoạn $[0; 3\\pi]$.",
    "answer": "4",
    "explanation": "$\\sin x = 0 \\Leftrightarrow x = k\\pi$. Với $x \\in [0; 3\\pi] \\Rightarrow k \\in \\{0; 1; 2; 3\\}$, có $4$ nghiệm."
  },
  {
    "id": "cd5-p6",
    "type": "short",
    "question": "Tìm giá trị nhỏ nhất của hàm số $y = 5 - 2\\sin x$.",
    "answer": "3",
    "explanation": "Vì $\\sin x \\leqslant 1 \\Rightarrow -2\\sin x \\geqslant -2 \\Rightarrow y = 5 - 2\\sin x \\geqslant 3$. Vậy GTNN là $3$."
  }
]
  },
  {
"id": "cd-6",
"grade": "Lớp 11",
"code": "Chuyên đề 6",
"title": "Dãy số, Cấp số cộng và Cấp số nhân",
"level": "Lớp 11 • Chắc chắn thi",
"summary": "Công thức số hạng tổng quát, tính chất ba số hạng liên tiếp và công thức tính tổng $n$ số hạng đầu của cấp số cộng, cấp số nhân.",
"theory": [
  {
    "heading": "1. Cấp số cộng (công sai $d$)",
    "points": [
      "Định nghĩa: $u_{n+1} = u_n + d$ với mọi $n \\geqslant 1$.",
      "Số hạng tổng quát: $u_n = u_1 + (n - 1)d$.",
      "Tổng $n$ số hạng đầu: $S_n = \\dfrac{n(u_1 + u_n)}{2} = \\dfrac{n[2u_1 + (n - 1)d]}{2}$."
    ]
  },
  {
    "heading": "2. Cấp số nhân (công bội $q$)",
    "points": [
      "Định nghĩa: $u_{n+1} = u_n \\cdot q$ với mọi $n \\geqslant 1$.",
      "Số hạng tổng quát: $u_n = u_1 \\cdot q^{n - 1}$.",
      "Tổng $n$ số hạng đầu (với $q \\neq 1$): $S_n = u_1 \\cdot \\dfrac{1 - q^n}{1 - q}$."
    ]
  },
  {
    "heading": "3. Tính chất ba số hạng liên tiếp",
    "points": [
      "Ba số $a, b, c$ lập thành cấp số cộng $\\Leftrightarrow a + c = 2b$.",
      "Ba số $a, b, c$ lập thành cấp số nhân $\\Leftrightarrow a\\cdot c = b^2$."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Tìm số hạng của cấp số cộng",
    "problem": "Cho cấp số cộng $(u_n)$ có $u_1 = 2$ và $d = 3$. Tính $u_{10}$.",
    "solution": "$u_{10} = u_1 + 9d = 2 + 9\\cdot 3 = 29$."
  },
  {
    "title": "Ví dụ 2: Tính tổng n số hạng đầu của cấp số cộng",
    "problem": "Cho cấp số cộng $(u_n)$ có $u_1 = 1, d = 2$. Tính tổng $10$ số hạng đầu $S_{10}$.",
    "solution": "$S_{10} = \\dfrac{10[2\\cdot 1 + 9\\cdot 2]}{2} = 5\\cdot 20 = 100$."
  },
  {
    "title": "Ví dụ 3: Tìm công bội của cấp số nhân",
    "problem": "Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và $u_4 = 24$. Tìm công bội $q$.",
    "solution": "Ta có $u_4 = u_1\\cdot q^3 \\Leftrightarrow 24 = 3q^3 \\Leftrightarrow q^3 = 8 \\Leftrightarrow q = 2$."
  },
  {
    "title": "Ví dụ 4: Tính tổng cấp số nhân",
    "problem": "Tính tổng $S = 1 + 2 + 4 + 8 + 16 + 32$.",
    "solution": "Đây là tổng $6$ số hạng đầu của cấp số nhân có $u_1 = 1, q = 2$:<br>$S_6 = 1\\cdot\\dfrac{2^6 - 1}{2 - 1} = 63$."
  },
  {
    "title": "Ví dụ 5: Tìm x để 3 số lập thành cấp số cộng",
    "problem": "Tìm $x$ để ba số $2;\\ x;\\ 10$ theo thứ tự lập thành một cấp số cộng.",
    "solution": "Theo tính chất cấp số cộng: $2x = 2 + 10 = 12 \\Leftrightarrow x = 6$."
  }
],
"practice": [
  {
    "id": "cd6-p1",
    "type": "mcq",
    "question": "Cho cấp số cộng $(u_n)$ có $u_1 = -2$ và công sai $d = 5$. Giá trị của $u_4$ bằng:",
    "options": [
      "$13$",
      "$18$",
      "$8$",
      "$15$"
    ],
    "answer": 0,
    "explanation": "$u_4 = u_1 + 3d = -2 + 3\\cdot 5 = 13$."
  },
  {
    "id": "cd6-p2",
    "type": "mcq",
    "question": "Cho cấp số nhân $(u_n)$ có $u_1 = 3$ và $u_2 = -6$. Công bội $q$ của cấp số nhân đó bằng:",
    "options": [
      "$-2$",
      "$2$",
      "$-9$",
      "$-\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "explanation": "$q = \\dfrac{u_2}{u_1} = \\dfrac{-6}{3} = -2$."
  },
  {
    "id": "cd6-p3",
    "type": "mcq",
    "question": "Cho cấp số nhân $(u_n)$ với $u_1 = 2$ và $q = 2$. Giá trị $u_5$ bằng:",
    "options": [
      "$16$",
      "$32$",
      "$64$",
      "$10$"
    ],
    "answer": 1,
    "explanation": "$u_5 = u_1\\cdot q^4 = 2\\cdot 2^4 = 32$."
  },
  {
    "id": "cd6-p4",
    "type": "mcq",
    "question": "Ba số $4;\\ x;\\ 9$ (với $x > 0$) theo thứ tự lập thành một cấp số nhân. Giá trị của $x$ bằng:",
    "options": [
      "$6$",
      "$6{,}5$",
      "$5$",
      "$36$"
    ],
    "answer": 0,
    "explanation": "Ta có $x^2 = 4\\cdot 9 = 36$. Vì $x > 0$ nên $x = 6$."
  },
  {
    "id": "cd6-p5",
    "type": "short",
    "question": "Cho cấp số cộng $(u_n)$ có $u_1 = 4$ và $u_6 = 24$. Tìm công sai $d$.",
    "answer": "4",
    "explanation": "$u_6 = u_1 + 5d \\Leftrightarrow 24 = 4 + 5d \\Leftrightarrow 5d = 20 \\Leftrightarrow d = 4$."
  },
  {
    "id": "cd6-p6",
    "type": "short",
    "question": "Tính tổng $10$ số hạng đầu tiên của cấp số cộng có $u_1 = 3$ và $d = 2$.",
    "answer": "120",
    "explanation": "$S_{10} = \\dfrac{10[2\\cdot 3 + 9\\cdot 2]}{2} = 5\\cdot 24 = 120$."
  }
]
  },
  {
"id": "cd-7",
"grade": "Lớp 11",
"code": "Chuyên đề 7",
"title": "Hàm số mũ và Hàm số lôgarit",
"level": "Lớp 11 • Trọng tâm cao",
"summary": "Các quy tắc tính lũy thừa, lôgarit, đạo hàm hàm mũ - lôgarit và phương pháp giải phương trình, bất phương trình mũ - lôgarit.",
"theory": [
  {
    "heading": "1. Quy tắc tính Lôgarit ($a > 0, a \\neq 1;\\ b, c > 0$)",
    "points": [
      "$\\log_a(bc) = \\log_a b + \\log_a c$; $\\quad \\log_a\\dfrac{b}{c} = \\log_a b - \\log_a c$.",
      "$\\log_a(b^\\alpha) = \\alpha\\log_a b$; $\\quad \\log_{a^\\beta} b = \\dfrac{1}{\\beta}\\log_a b \\ (\\beta \\neq 0)$.",
      "Đổi cơ số: $\\log_a b = \\dfrac{\\log_c b}{\\log_c a}$ và $a^{\\log_a b} = b$."
    ]
  },
  {
    "heading": "2. Đạo hàm hàm số mũ & lôgarit",
    "points": [
      "$(e^x)' = e^x$; $\\quad (a^x)' = a^x \\ln a$.",
      "$(\\ln x)' = \\dfrac{1}{x} \\ (x > 0)$; $\\quad (\\log_a x)' = \\dfrac{1}{x\\ln a} \\ (x > 0)$."
    ]
  },
  {
    "heading": "3. Phương trình & Bất phương trình mũ - lôgarit cơ bản",
    "points": [
      "$a^x = b \\ (b > 0) \\Leftrightarrow x = \\log_a b$; $\\quad \\log_a x = b \\Leftrightarrow x = a^b$.",
      "Lưu ý chiều bất phương trình: Nếu cơ số $a > 1$ thì giữ nguyên chiều; nếu $0 < a < 1$ thì đổi chiều bất đẳng thức!"
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Tính giá trị biểu thức lôgarit",
    "problem": "Tính giá trị biểu thức $P = \\log_2 8 + \\log_3 9$.",
    "solution": "$P = \\log_2(2^3) + \\log_3(3^2) = 3 + 2 = 5$."
  },
  {
    "title": "Ví dụ 2: Giải phương trình mũ cơ bản",
    "problem": "Giải phương trình $3^{2x - 1} = 27$.",
    "solution": "$3^{2x - 1} = 3^3 \\Leftrightarrow 2x - 1 = 3 \\Leftrightarrow x = 2$."
  },
  {
    "title": "Ví dụ 3: Giải phương trình lôgarit cơ bản",
    "problem": "Giải phương trình $\\log_2(x + 3) = 4$.",
    "solution": "Điều kiện $x > -3$. Phương trình $\\Leftrightarrow x + 3 = 2^4 = 16 \\Leftrightarrow x = 13$ (thỏa mãn)."
  },
  {
    "title": "Ví dụ 4: Giải bất phương trình lôgarit cơ số nhỏ hơn 1",
    "problem": "Giải bất phương trình $\\log_{\\frac{1}{2}}(x - 1) > -2$.",
    "solution": "Điều kiện $x > 1$. Vì cơ số $\\dfrac{1}{2} < 1$ nên đổi chiều:<br>$x - 1 < \\left(\\dfrac{1}{2}\\right)^{-2} = 4 \\Leftrightarrow x < 5$. Kết hợp điều kiện: $1 < x < 5$."
  },
  {
    "title": "Ví dụ 5: Bài toán lãi kép thực tế",
    "problem": "Gửi $100$ triệu đồng tiết kiệm lãi suất $6\\%$/năm theo thể thức lãi kép. Sau $2$ năm số tiền cả gốc lẫn lãi nhận được là bao nhiêu?",
    "solution": "Áp dụng công thức $A = P(1 + r)^n = 100(1 + 0{,}06)^2 = 112{,}36$ triệu đồng."
  }
],
"practice": [
  {
    "id": "cd7-p1",
    "type": "mcq",
    "question": "Với $a > 0$, biểu thức $\\log_2(4a)$ bằng:",
    "options": [
      "$2 + \\log_2 a$",
      "$4 + \\log_2 a$",
      "$2\\log_2 a$",
      "$4\\log_2 a$"
    ],
    "answer": 0,
    "explanation": "$\\log_2(4a) = \\log_2 4 + \\log_2 a = 2 + \\log_2 a$."
  },
  {
    "id": "cd7-p2",
    "type": "mcq",
    "question": "Nghiệm của phương trình $5^{x - 2} = 25$ là:",
    "options": [
      "$x = 4$",
      "$x = 3$",
      "$x = 0$",
      "$x = 5$"
    ],
    "answer": 0,
    "explanation": "$5^{x - 2} = 5^2 \\Leftrightarrow x - 2 = 2 \\Leftrightarrow x = 4$."
  },
  {
    "id": "cd7-p3",
    "type": "mcq",
    "question": "Tập xác định của hàm số $y = \\log_3(x - 2)$ là:",
    "options": [
      "$(2; +\\infty)$",
      "$[2; +\\infty)$",
      "$\\mathbb{R} \\setminus \\{2\\}$",
      "$(0; +\\infty)$"
    ],
    "answer": 0,
    "explanation": "Điều kiện xác định: $x - 2 > 0 \\Leftrightarrow x > 2$, vậy $D = (2; +\\infty)$."
  },
  {
    "id": "cd7-p4",
    "type": "mcq",
    "question": "Đạo hàm của hàm số $y = 3^x$ là:",
    "options": [
      "$3^x \\ln 3$",
      "$x\\cdot 3^{x - 1}$",
      "$\\dfrac{3^x}{\\ln 3}$",
      "$3^x$"
    ],
    "answer": 0,
    "explanation": "Áp dụng công thức $(a^x)' = a^x \\ln a$ với $a = 3$, ta được $y' = 3^x \\ln 3$."
  },
  {
    "id": "cd7-p5",
    "type": "short",
    "question": "Tìm nghiệm của phương trình $\\log_3(2x + 1) = 2$.",
    "answer": "4",
    "explanation": "Điều kiện $x > -\\dfrac{1}{2}$. Phương trình $\\Leftrightarrow 2x + 1 = 3^2 = 9 \\Leftrightarrow 2x = 8 \\Leftrightarrow x = 4$."
  },
  {
    "id": "cd7-p6",
    "type": "short",
    "question": "Có bao nhiêu số nguyên $x$ thỏa mãn bất phương trình $2^x \\leqslant 16$ trên đoạn $[0; 10]$?",
    "answer": "5",
    "explanation": "$2^x \\leqslant 2^4 \\Leftrightarrow x \\leqslant 4$. Kết hợp $x \\in [0; 10]$ và $x \\in \\mathbb{Z}$ có $x \\in \\{0; 1; 2; 3; 4\\}$ ($5$ giá trị)."
  }
]
  },
  {
"id": "cd-8",
"grade": "Lớp 11",
"code": "Chuyên đề 8",
"title": "Quan hệ vuông góc, Góc, Khoảng cách & Thể tích khối đa diện",
"level": "Lớp 11 • Trọng tâm cao",
"summary": "Chứng minh đường vuông góc mặt, góc giữa đường và mặt, góc nhị diện, khoảng cách và công thức thể tích khối chóp, khối lăng trụ.",
"theory": [
  {
    "heading": "1. Đường thẳng vuông góc với mặt phẳng",
    "points": [
      "Đường thẳng $d \\perp (P)$ nếu $d$ vuông góc với hai đường thẳng cắt nhau nằm trong $(P)$.",
      "Góc giữa đường thẳng $d$ và mặt phẳng $(P)$ là góc giữa $d$ và hình chiếu vuông góc $d'$ của $d$ lên $(P)$."
    ]
  },
  {
    "heading": "2. Thể tích khối chóp & khối lăng trụ",
    "points": [
      "Thể tích khối chóp: $V = \\dfrac{1}{3} S_{\\text{đáy}} \\cdot h$.",
      "Thể tích khối lăng trụ: $V = S_{\\text{đáy}} \\cdot h$.",
      "Thể tích khối hộp chữ nhật kích thước $a, b, c$: $V = a\\cdot b\\cdot c$; khối lập phương cạnh $a$: $V = a^3$."
    ]
  },
  {
    "heading": "3. Khoảng cách trong không gian",
    "points": [
      "Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là độ dài đoạn $MH$ với $H$ là hình chiếu vuông góc của $M$ lên $(P)$.",
      "Với tứ diện vuông $O.ABC$ ($OA, OB, OC$ đôi một vuông góc): $\\dfrac{1}{d^2(O,(ABC))} = \\dfrac{1}{OA^2} + \\dfrac{1}{OB^2} + \\dfrac{1}{OC^2}$."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Thể tích khối chóp có cạnh bên vuông góc đáy",
    "problem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật $AB = 3, AD = 4$, $SA \\perp (ABCD)$ và $SA = 5$. Tính thể tích khối chóp $S.ABCD$.",
    "solution": "$S_{ABCD} = 3\\cdot 4 = 12$. Thể tích $V = \\dfrac{1}{3}\\cdot 12\\cdot 5 = 20$."
  },
  {
    "title": "Ví dụ 2: Góc giữa đường thẳng và mặt phẳng",
    "problem": "Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = a$ và $AB = a$. Tính góc giữa $SB$ và mặt phẳng $(ABC)$.",
    "solution": "Hình chiếu của $SB$ lên $(ABC)$ là $AB$. Trong $\\triangle SAB$ vuông tại $A$ có $\\tan\\widehat{SBA} = \\dfrac{SA}{AB} = 1 \\Rightarrow \\widehat{SBA} = 45^\\circ$."
  },
  {
    "title": "Ví dụ 3: Thể tích khối lăng trụ đứng",
    "problem": "Cho lăng trụ đứng $ABC.A'B'C'$ có đáy là tam giác đều cạnh $2$, cạnh bên $AA' = 3$. Tính thể tích khối lăng trụ.",
    "solution": "$S_{ABC} = \\dfrac{2^2\\sqrt{3}}{4} = \\sqrt{3}$. Thể tích $V = S_{ABC}\\cdot AA' = 3\\sqrt{3}$."
  },
  {
    "title": "Ví dụ 4: Khoảng cách từ chân đường cao đến mặt bên",
    "problem": "Cho tứ diện $O.ABC$ có $OA, OB, OC$ đôi một vuông góc và $OA = 1, OB = 2, OC = 2$. Tính khoảng cách $d$ từ $O$ đến $(ABC)$.",
    "solution": "$\\dfrac{1}{d^2} = \\dfrac{1}{1^2} + \\dfrac{1}{2^2} + \\dfrac{1}{2^2} = \\dfrac{3}{2} \\Rightarrow d = \\sqrt{\\dfrac{2}{3}} = \\dfrac{\\sqrt{6}}{3}$."
  },
  {
    "title": "Ví dụ 5: Thể tích khối hộp chữ nhật",
    "problem": "Tính thể tích khối hộp chữ nhật có ba kích thước $3, 4, 5$.",
    "solution": "$V = 3\\cdot 4\\cdot 5 = 60$."
  }
],
"practice": [
  {
    "id": "cd8-p1",
    "type": "mcq",
    "question": "Thể tích của khối chóp có diện tích đáy $B = 12$ và chiều cao $h = 5$ là:",
    "options": [
      "$20$",
      "$60$",
      "$30$",
      "$17$"
    ],
    "answer": 0,
    "explanation": "$V = \\dfrac{1}{3}Bh = \\dfrac{1}{3}\\cdot 12\\cdot 5 = 20$."
  },
  {
    "id": "cd8-p2",
    "type": "mcq",
    "question": "Thể tích của khối lăng trụ có diện tích đáy $B = 9$ và chiều cao $h = 4$ là:",
    "options": [
      "$12$",
      "$36$",
      "$18$",
      "$13$"
    ],
    "answer": 1,
    "explanation": "$V = Bh = 9\\cdot 4 = 36$."
  },
  {
    "id": "cd8-p3",
    "type": "mcq",
    "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông và $SA \\perp (ABCD)$. Đường thẳng $CD$ vuông góc với mặt phẳng nào?",
    "options": [
      "$(SAD)$",
      "$(SAB)$",
      "$(SBC)$",
      "$(SBD)$"
    ],
    "answer": 0,
    "explanation": "Ta có $CD \\perp AD$ (hình vuông) và $CD \\perp SA$ (do $SA \\perp (ABCD)$), suy ra $CD \\perp (SAD)$."
  },
  {
    "id": "cd8-p4",
    "type": "mcq",
    "question": "Thể tích khối lập phương cạnh $a = 3$ bằng:",
    "options": [
      "$9$",
      "$27$",
      "$18$",
      "$54$"
    ],
    "answer": 1,
    "explanation": "$V = a^3 = 3^3 = 27$."
  },
  {
    "id": "cd8-p5",
    "type": "short",
    "question": "Cho hình chóp $S.ABC$ có $SA \\perp (ABC)$, $SA = 6$, tam giác $ABC$ vuông tại $B$ với $AB = 3, BC = 4$. Tính thể tích khối chóp $S.ABC$.",
    "answer": "12",
    "explanation": "$S_{ABC} = \\dfrac{1}{2}\\cdot 3\\cdot 4 = 6 \\Rightarrow V = \\dfrac{1}{3}\\cdot 6\\cdot 6 = 12$."
  },
  {
    "id": "cd8-p6",
    "type": "short",
    "question": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $2$, $SA \\perp (ABCD)$ và $SA = 2\\sqrt{3}$. Góc giữa đường thẳng $SB$ và mặt phẳng $(ABCD)$ bằng bao nhiêu độ?",
    "answer": "60",
    "explanation": "$\\tan\\widehat{SBA} = \\dfrac{SA}{AB} = \\dfrac{2\\sqrt{3}}{2} = \\sqrt{3} \\Rightarrow \\widehat{SBA} = 60^\\circ$."
  }
]
  },
  {
"id": "cd-9",
"grade": "Lớp 10",
"code": "Chuyên đề 9",
"title": "Bất phương trình & Hệ bất phương trình bậc nhất hai ẩn",
"level": "Lớp 10 • Hay thi ứng dụng",
"summary": "Xác định miền nghiệm của hệ bất phương trình bậc nhất hai ẩn và giải bài toán tối ưu hóa (quy hoạch tuyến tính) cực kì phổ biến trong đề thi TN THPT mới.",
"theory": [
  {
    "heading": "1. Bất phương trình bậc nhất hai ẩn",
    "points": [
      "Có dạng $ax + by \\leqslant c$ (hoặc $<, \\geqslant, >$) với $a, b$ không đồng thời bằng $0$.",
      "Cặp số $(x_0; y_0)$ là nghiệm nếu thay vào bất phương trình được mệnh đề đúng."
    ]
  },
  {
    "heading": "2. Bài toán tối ưu trên miền đa giác lồi",
    "points": [
      "Biểu thức mục tiêu $F(x, y) = ax + by$ đạt giá trị lớn nhất hoặc nhỏ nhất trên một miền đa giác lồi tại một trong các đỉnh của đa giác đó.",
      "Cách giải: Lập hệ bất phương trình ràng buộc $\\rightarrow$ tìm tọa độ các đỉnh của miền nghiệm $\\rightarrow$ tính $F(x, y)$ tại các đỉnh và so sánh."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Kiểm tra nghiệm của hệ bất phương trình",
    "problem": "Cặp số $(2; 1)$ có là nghiệm của hệ $\\begin{cases} x + y \\leqslant 4 \\\\ 2x - y > 1 \\end{cases}$ không?",
    "solution": "Thay $x = 2, y = 1$: $2 + 1 = 3 \\leqslant 4$ (đúng) và $2(2) - 1 = 3 > 1$ (đúng). Vậy $(2; 1)$ là một nghiệm."
  },
  {
    "title": "Ví dụ 2: Tìm GTLN của biểu thức trên miền tam giác",
    "problem": "Tìm GTLN của $F(x, y) = 2x + 3y$ trên miền nghiệm của hệ $\\begin{cases} x \\geqslant 0 \\\\ y \\geqslant 0 \\\\ x + y \\leqslant 4 \\end{cases}$.",
    "solution": "Miền nghiệm là tam giác có $3$ đỉnh $O(0; 0), A(4; 0), B(0; 4)$.<br>Tính $F(0; 0) = 0;\\ F(4; 0) = 8;\\ F(0; 4) = 12$. Vậy $\\max F = 12$ tại $(0; 4)$."
  },
  {
    "title": "Ví dụ 3: Tìm GTNN của biểu thức chi phí",
    "problem": "Tìm GTNN của $T = 5x + 4y$ với $x, y \\geqslant 0$ thỏa mãn $x + y \\geqslant 6$.",
    "solution": "Biểu diễn $T = 4(x + y) + x \\geqslant 4\\cdot 6 + 0 = 24$. Dấu \"=\" xảy ra tại $x = 0, y = 6$. Vậy $\\min T = 24$."
  },
  {
    "title": "Ví dụ 4: Lập hệ bất phương trình bài toán sản xuất",
    "problem": "Một xưởng sản xuất $x$ bàn và $y$ ghế. Mỗi bàn cần $2\\ \\text{kg}$ gỗ, mỗi ghế cần $1\\ \\text{kg}$ gỗ; tổng lượng gỗ không quá $100\\ \\text{kg}$. Viết ràng buộc về gỗ.",
    "solution": "Ràng buộc: $2x + y \\leqslant 100$ (với $x, y \\geqslant 0$)."
  },
  {
    "title": "Ví dụ 5: Tìm giao điểm hai đường biên",
    "problem": "Tìm tọa độ giao điểm của hai đường thẳng biên $x + y = 5$ và $2x + y = 8$.",
    "solution": "Trừ vế theo vế: $x = 3 \\Rightarrow y = 2$. Giao điểm là $(3; 2)$."
  }
],
"practice": [
  {
    "id": "cd9-p1",
    "type": "mcq",
    "question": "Cặp số nào sau đây là nghiệm của bất phương trình $2x - y > 3$?",
    "options": [
      "$(3; 1)$",
      "$(1; 1)$",
      "$(0; 0)$",
      "$(2; 2)$"
    ],
    "answer": 0,
    "explanation": "Thay $(3; 1)$: $2(3) - 1 = 5 > 3$ (thỏa mãn)."
  },
  {
    "id": "cd9-p2",
    "type": "mcq",
    "question": "Điểm nào sau đây KHÔNG thuộc miền nghiệm của hệ $\\begin{cases} x + y \\leqslant 5 \\\\ x \\geqslant 0, y \\geqslant 0 \\end{cases}$?",
    "options": [
      "$(1; 2)$",
      "$(0; 5)$",
      "$(3; 3)$",
      "$(2; 2)$"
    ],
    "answer": 2,
    "explanation": "Thay $(3; 3)$: $3 + 3 = 6 > 5$, không thỏa mãn bất phương trình thứ nhất."
  },
  {
    "id": "cd9-p3",
    "type": "mcq",
    "question": "Miền nghiệm của bất phương trình $x + 2y \\leqslant 4$ chứa điểm nào sau đây?",
    "options": [
      "$(0; 0)$",
      "$(3; 2)$",
      "$(5; 0)$",
      "$(1; 3)$"
    ],
    "answer": 0,
    "explanation": "Thay $(0; 0)$: $0 + 2(0) = 0 \\leqslant 4$ (đúng)."
  },
  {
    "id": "cd9-p4",
    "type": "mcq",
    "question": "Giá trị lớn nhất của biểu thức $F(x, y) = 3x + 2y$ trên miền nghiệm hệ $\\begin{cases} x \\geqslant 0, y \\geqslant 0 \\\\ x + y \\leqslant 3 \\end{cases}$ là:",
    "options": [
      "$6$",
      "$9$",
      "$5$",
      "$12$"
    ],
    "answer": 1,
    "explanation": "Các đỉnh là $(0; 0), (3; 0), (0; 3)$. Ta có $F(0; 0) = 0;\\ F(3; 0) = 9;\\ F(0; 3) = 6 \\Rightarrow \\max F = 9$."
  },
  {
    "id": "cd9-p5",
    "type": "short",
    "question": "Tìm giá trị nhỏ nhất của $F(x, y) = 4x + 5y$ với $x, y \\in \\mathbb{N}$ thỏa mãn $x + y \\geqslant 5$.",
    "answer": "20",
    "explanation": "$F = 4(x + y) + y \\geqslant 4\\cdot 5 + 0 = 20$, đạt tại $(5; 0)$."
  },
  {
    "id": "cd9-p6",
    "type": "short",
    "question": "Tìm giá trị lớn nhất của $F(x, y) = 10x + 20y$ trên miền nghiệm hệ $\\begin{cases} 0 \\leqslant x \\leqslant 4 \\\\ 0 \\leqslant y \\leqslant 3 \\\\ x + y \\leqslant 5 \\end{cases}$.",
    "answer": "80",
    "explanation": "Các đỉnh là $(0; 0), (4; 0), (4; 1), (2; 3), (0; 3)$. Tại $(2; 3)$: $F = 10(2) + 20(3) = 80$ (lớn nhất)."
  }
]
  },
  {
"id": "cd-10",
"grade": "Lớp 10",
"code": "Chuyên đề 10",
"title": "Tổ hợp, Xác suất cổ điển & Nhị thức Newton",
"level": "Lớp 10 • Hay thi vận dụng",
"summary": "Quy tắc cộng, quy tắc nhân, hoán vị, chỉnh hợp, tổ hợp, khai triển nhị thức Newton $(a+b)^n$ ($n=4, 5$) và tính xác suất theo định nghĩa cổ điển.",
"theory": [
  {
    "heading": "1. Hoán vị, Chỉnh hợp, Tổ hợp",
    "points": [
      "Hoán vị $n$ phần tử: $P_n = n! = 1\\cdot 2\\cdots n$.",
      "Chỉnh hợp chập $k$ của $n$ (có thứ tự): $A_n^k = \\dfrac{n!}{(n - k)!}$.",
      "Tổ hợp chập $k$ của $n$ (không thứ tự): $C_n^k = \\dfrac{n!}{k!(n - k)!}$."
    ]
  },
  {
    "heading": "2. Định nghĩa cổ điển của xác suất",
    "points": [
      "Xác suất của biến cố $A$: $P(A) = \\dfrac{n(A)}{n(\\Omega)}$, luôn thỏa mãn $0 \\leqslant P(A) \\leqslant 1$.",
      "Biến cố đối $\\overline{A}$: $P(\\overline{A}) = 1 - P(A)$."
    ]
  },
  {
    "heading": "3. Khai triển nhị thức Newton ($n = 4, 5$)",
    "points": [
      "$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$.",
      "$(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5$."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Quy tắc nhân đếm cách chọn",
    "problem": "Có $4$ áo sơ mi và $3$ quần tây. Hỏi có bao nhiêu cách chọn một bộ gồm $1$ áo và $1$ quần?",
    "solution": "Theo quy tắc nhân, số cách chọn là $4 \\cdot 3 = 12$ cách."
  },
  {
    "title": "Ví dụ 2: Chọn tập con dùng Tổ hợp",
    "problem": "Từ $10$ học sinh, có bao nhiêu cách chọn ra một nhóm $3$ học sinh đi trực nhật?",
    "solution": "Vì không phân biệt thứ tự nên số cách chọn là $C_{10}^3 = \\dfrac{10\\cdot 9\\cdot 8}{6} = 120$ cách."
  },
  {
    "title": "Ví dụ 3: Xếp chỗ ngồi dùng Hoán vị",
    "problem": "Có bao nhiêu cách xếp $5$ học sinh thành một hàng ngang?",
    "solution": "Số cách xếp là $P_5 = 5! = 120$ cách."
  },
  {
    "title": "Ví dụ 4: Tìm hệ số trong khai triển Newton",
    "problem": "Tìm hệ số của $x^2$ trong khai triển $(x + 2)^4$.",
    "solution": "Số hạng chứa $x^2$ là $C_4^2 x^2 \\cdot 2^2 = 6 \\cdot 4 x^2 = 24x^2$. Hệ số là $24$."
  },
  {
    "title": "Ví dụ 5: Tính xác suất cổ điển",
    "problem": "Một hộp có $4$ bi đỏ và $6$ bi xanh. Lấy ngẫu nhiên $2$ bi. Tính xác suất lấy được $2$ bi đỏ.",
    "solution": "$n(\\Omega) = C_{10}^2 = 45;\\ n(A) = C_4^2 = 6 \\Rightarrow P(A) = \\dfrac{6}{45} = \\dfrac{2}{15}$."
  }
],
"practice": [
  {
    "id": "cd10-p1",
    "type": "mcq",
    "question": "Số cách xếp $4$ bạn học sinh vào $4$ ghế kê thành một hàng ngang là:",
    "options": [
      "$24$",
      "$16$",
      "$4$",
      "$12$"
    ],
    "answer": 0,
    "explanation": "Số cách xếp là $4! = 24$."
  },
  {
    "id": "cd10-p2",
    "type": "mcq",
    "question": "Số tập con gồm $2$ phần tử của một tập hợp có $6$ phần tử là:",
    "options": [
      "$15$",
      "$30$",
      "$12$",
      "$36$"
    ],
    "answer": 0,
    "explanation": "Số tập con là $C_6^2 = \\dfrac{6\\cdot 5}{2} = 15$."
  },
  {
    "id": "cd10-p3",
    "type": "mcq",
    "question": "Gieo một con xúc xắc cân đối đồng chất $1$ lần. Xác suất để xuất hiện mặt có số chấm lớn hơn $4$ là:",
    "options": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": 0,
    "explanation": "Các mặt lớn hơn $4$ là $\\{5; 6\\}$ ($2$ mặt). Xác suất $P = \\dfrac{2}{6} = \\dfrac{1}{3}$."
  },
  {
    "id": "cd10-p4",
    "type": "mcq",
    "question": "Hệ số của $x^3$ trong khai triển $(x + 1)^5$ là:",
    "options": [
      "$10$",
      "$5$",
      "$20$",
      "$15$"
    ],
    "answer": 0,
    "explanation": "Số hạng chứa $x^3$ là $C_5^2 x^3 \\cdot 1^2 = 10x^3$. Vậy hệ số là $10$."
  },
  {
    "id": "cd10-p5",
    "type": "short",
    "question": "Từ các chữ số $1, 2, 3, 4, 5$ có thể lập được bao nhiêu số tự nhiên có $2$ chữ số đôi một khác nhau?",
    "answer": "20",
    "explanation": "Số các số lập được là chỉnh hợp $A_5^2 = 5\\cdot 4 = 20$."
  },
  {
    "id": "cd10-p6",
    "type": "short",
    "question": "Một hộp có $3$ bi trắng và $2$ bi đen. Lấy ngẫu nhiên $2$ bi. Tính xác suất lấy được $2$ bi khác màu.",
    "answer": "0.6",
    "explanation": "$n(\\Omega) = C_5^2 = 10;\\ n(A) = 3\\cdot 2 = 6 \\Rightarrow P(A) = \\dfrac{6}{10} = 0{,}6$."
  }
]
  },
  {
"id": "cd-11",
"grade": "Lớp 10",
"code": "Chuyên đề 11",
"title": "Hàm số, Hàm số bậc hai và Dấu tam thức bậc hai",
"level": "Lớp 10 • Trọng tâm đại số",
"summary": "Tìm tập xác định, xét tính đồng biến – nghịch biến, khảo sát hàm số bậc hai (parabol), xét dấu tam thức bậc hai và giải bất phương trình bậc hai, phương trình quy về bậc hai.",
"theory": [
  {
    "heading": "1. Khái niệm hàm số & Tập xác định",
    "points": [
      "Điều kiện xác định thường gặp: mẫu số khác $0$; biểu thức dưới dấu căn bậc hai lớn hơn hoặc bằng $0$ ($\\sqrt{A}$ xác định khi $A \\geqslant 0$; $\\dfrac{1}{\\sqrt{A}}$ xác định khi $A > 0$).",
      "Hàm số đồng biến trên $(a; b)$ nếu với mọi $x_1 < x_2 \\in (a; b)$ ta có $f(x_1) < f(x_2)$; nghịch biến nếu $f(x_1) > f(x_2)$."
    ]
  },
  {
    "heading": "2. Hàm số bậc hai $y = ax^2 + bx + c \\ (a \\neq 0)$",
    "points": [
      "Đồ thị là đường parabol có tọa độ đỉnh $I\\left(-\\dfrac{b}{2a}; -\\dfrac{\\Delta}{4a}\\right)$ và trục đối xứng $x = -\\dfrac{b}{2a}$.",
      "Nếu $a > 0$: bề lõm hướng lên, hàm số nghịch biến trên $\\left(-\\infty; -\\dfrac{b}{2a}\\right)$, đồng biến trên $\\left(-\\dfrac{b}{2a}; +\\infty\\right)$, đạt GTNN tại đỉnh.",
      "Nếu $a < 0$: bề lõm hướng xuống, hàm số đồng biến trên $\\left(-\\infty; -\\dfrac{b}{2a}\\right)$, nghịch biến trên $\\left(-\\dfrac{b}{2a}; +\\infty\\right)$, đạt GTLN tại đỉnh."
    ]
  },
  {
    "heading": "3. Dấu tam thức bậc hai & Phương trình quy về bậc hai",
    "points": [
      "Xét $f(x) = ax^2 + bx + c \\ (a \\neq 0)$ có $\\Delta = b^2 - 4ac$: nếu $\\Delta < 0$ thì $f(x)$ luôn cùng dấu với $a$; nếu $\\Delta = 0$ thì $f(x)$ cùng dấu với $a$ với mọi $x \\neq -\\dfrac{b}{2a}$.",
      "Nếu $\\Delta > 0$ ($f(x)$ có hai nghiệm $x_1 < x_2$): quy tắc <b>trong trái – ngoài cùng</b> ($f(x)$ trái dấu với $a$ trên $(x_1; x_2)$ và cùng dấu với $a$ ngoài đoạn $[x_1; x_2]$).",
      "Giải $\\sqrt{A} = B \\Leftrightarrow \\begin{cases} B \\geqslant 0 \\\\ A = B^2 \\end{cases}$ và $\\sqrt{A} = \\sqrt{B} \\Leftrightarrow \\begin{cases} A \\geqslant 0 \\ (\\text{hoặc } B \\geqslant 0) \\\\ A = B \\end{cases}$."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Tìm tập xác định của hàm số",
    "problem": "Tìm tập xác định của hàm số $y = \\dfrac{\\sqrt{x + 2}}{x - 3}$.",
    "solution": "Điều kiện xác định: $\\begin{cases} x + 2 \\geqslant 0 \\\\ x - 3 \\neq 0 \\end{cases} \\Leftrightarrow \\begin{cases} x \\geqslant -2 \\\\ x \\neq 3 \\end{cases}$.<br>Vậy tập xác định $D = [-2; +\\infty) \\setminus \\{3\\}$."
  },
  {
    "title": "Ví dụ 2: Tìm tọa độ đỉnh và khoảng đồng biến của parabol",
    "problem": "Tìm tọa độ đỉnh và khoảng đồng biến của hàm số $y = x^2 - 4x + 7$.",
    "solution": "Hoành độ đỉnh $x_I = -\\dfrac{-4}{2\\cdot 1} = 2$, tung độ $y_I = 2^2 - 4(2) + 7 = 3 \\Rightarrow$ đỉnh $I(2; 3)$.<br>Vì $a = 1 > 0$ nên hàm số đồng biến trên khoảng $(2; +\\infty)$."
  },
  {
    "title": "Ví dụ 3: Xác định hàm số bậc hai đi qua điểm cho trước",
    "problem": "Tìm parabol $(P): y = ax^2 + bx + 2$ biết $(P)$ có trục đối xứng $x = 1$ và đi qua điểm $A(1; 1)$.",
    "solution": "Trục đối xứng $x = 1 \\Rightarrow -\\dfrac{b}{2a} = 1 \\Leftrightarrow b = -2a$.<br>Đi qua $A(1; 1) \\Rightarrow a + b + 2 = 1 \\Leftrightarrow a - 2a = -1 \\Leftrightarrow a = 1 \\Rightarrow b = -2$.<br><b>Kết luận:</b> Parabol cần tìm là $y = x^2 - 2x + 2$."
  },
  {
    "title": "Ví dụ 4: Giải bất phương trình bậc hai một ẩn",
    "problem": "Giải bất phương trình $x^2 - 3x - 4 > 0$.",
    "solution": "Tam thức $x^2 - 3x - 4$ có $a = 1 > 0$ và hai nghiệm $x_1 = -1;\\ x_2 = 4$.<br>Áp dụng quy tắc trong trái – ngoài cùng, tập nghiệm là $S = (-\\infty; -1) \\cup (4; +\\infty)$."
  },
  {
    "title": "Ví dụ 5: Giải phương trình chứa căn quy về bậc hai",
    "problem": "Giải phương trình $\\sqrt{x^2 + 2x + 4} = x + 2$.",
    "solution": "Điều kiện $x + 2 \\geqslant 0 \\Leftrightarrow x \\geqslant -2$.<br>Bình phương hai vế: $x^2 + 2x + 4 = x^2 + 4x + 4 \\Leftrightarrow 2x = 0 \\Leftrightarrow x = 0$ (thỏa mãn điều kiện). Vậy nghiệm là $x = 0$."
  }
],
"practice": [
  {
    "id": "cd11-p1",
    "type": "mcq",
    "question": "Trục đối xứng của parabol $y = 2x^2 - 8x + 3$ là đường thẳng:",
    "options": [
      "$x = 2$",
      "$x = -2$",
      "$x = 4$",
      "$x = -4$"
    ],
    "answer": 0,
    "explanation": "Trục đối xứng $x = -\\dfrac{b}{2a} = -\\dfrac{-8}{2\\cdot 2} = 2$."
  },
  {
    "id": "cd11-p2",
    "type": "mcq",
    "question": "Tập xác định của hàm số $y = \\sqrt{2x - 6}$ là:",
    "options": [
      "$[3; +\\infty)$",
      "$(3; +\\infty)$",
      "$(-\\infty; 3]$",
      "$\\mathbb{R} \\setminus \\{3\\}$"
    ],
    "answer": 0,
    "explanation": "Điều kiện xác định: $2x - 6 \\geqslant 0 \\Leftrightarrow x \\geqslant 3$, suy ra $D = [3; +\\infty)$."
  },
  {
    "id": "cd11-p3",
    "type": "mcq",
    "question": "Tập nghiệm của bất phương trình $x^2 - 5x + 6 \\leqslant 0$ là:",
    "options": [
      "$[2; 3]$",
      "$(2; 3)$",
      "$(-\\infty; 2] \\cup [3; +\\infty)$",
      "$[-3; -2]$"
    ],
    "answer": 0,
    "explanation": "Tam thức $x^2 - 5x + 6$ có $2$ nghiệm $x = 2, x = 3$ và $a = 1 > 0$ nên âm hoặc bằng $0$ trên $[2; 3]$."
  },
  {
    "id": "cd11-p4",
    "type": "mcq",
    "question": "Hàm số $y = -x^2 + 4x - 1$ đồng biến trên khoảng nào dưới đây?",
    "options": [
      "$(2; +\\infty)$",
      "$(-\\infty; 2)$",
      "$(-\\infty; -2)$",
      "$(-2; +\\infty)$"
    ],
    "answer": 1,
    "explanation": "Hoành độ đỉnh $x_I = -\\dfrac{4}{2(-1)} = 2$. Vì $a = -1 < 0$ nên hàm số đồng biến trên $(-\\infty; 2)$."
  },
  {
    "id": "cd11-p5",
    "type": "short",
    "question": "Tìm giá trị nhỏ nhất của hàm số $y = x^2 - 6x + 11$ trên $\\mathbb{R}$.",
    "answer": "2",
    "explanation": "Hoành độ đỉnh $x_I = 3$ và $a = 1 > 0$ nên hàm số đạt GTNN tại $x = 3$: $y_{\\min} = 3^2 - 6(3) + 11 = 2$."
  },
  {
    "id": "cd11-p6",
    "type": "short",
    "question": "Tính tổng các nghiệm của phương trình $\\sqrt{2x^2 - 3x + 5} = x + 1$.",
    "answer": "5",
    "explanation": "Điều kiện $x \\geqslant -1$. Bình phương hai vế: $2x^2 - 3x + 5 = x^2 + 2x + 1 \\Leftrightarrow x^2 - 5x + 4 = 0 \\Leftrightarrow x = 1$ hoặc $x = 4$ (cả hai đều thỏa mãn). Tổng các nghiệm bằng $1 + 4 = 5$."
  }
]
  },
  {
"id": "cd-12",
"grade": "Lớp 10",
"code": "Chuyên đề 12",
"title": "Hệ thức lượng trong tam giác & Tọa độ mặt phẳng Oxy",
"level": "Lớp 10 • Hình học nền tảng",
"summary": "Định lí côsin, định lí sin, các công thức diện tích tam giác và phương trình đường thẳng, đường tròn, elip trong mặt phẳng tọa độ $Oxy$.",
"theory": [
  {
    "heading": "1. Hệ thức lượng trong tam giác $ABC$",
    "points": [
      "Định lí côsin: $a^2 = b^2 + c^2 - 2bc\\cos A$.",
      "Định lí sin: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C} = 2R$.",
      "Diện tích tam giác: $S = \\dfrac{1}{2}bc\\sin A = \\sqrt{p(p - a)(p - b)(p - c)}$ (công thức Heron)."
    ]
  },
  {
    "heading": "2. Phương trình đường thẳng trong mặt phẳng $Oxy$",
    "points": [
      "Phương trình tổng quát $ax + by + c = 0$ có vectơ pháp tuyến $\\vec{n} = (a; b)$ và vectơ chỉ phương $\\vec{u} = (-b; a)$.",
      "Khoảng cách từ điểm $M(x_0; y_0)$ đến đường thẳng $\\Delta: ax + by + c = 0$ là $d(M, \\Delta) = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$."
    ]
  },
  {
    "heading": "3. Phương trình đường tròn & Elip chính tắc",
    "points": [
      "Đường tròn tâm $I(a; b)$ bán kính $R$: $(x - a)^2 + (y - b)^2 = R^2$.",
      "Elip chính tắc: $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1 \\ (a > b > 0)$, trục lớn $2a$, trục nhỏ $2b$, tiêu cự $2c$ với $c^2 = a^2 - b^2$."
    ]
  }
],
"examples": [
  {
    "title": "Ví dụ 1: Tính cạnh tam giác bằng định lí côsin",
    "problem": "Cho tam giác $ABC$ có $b = 3, c = 5$ và $\\widehat{A} = 60^\\circ$. Tính độ dài cạnh $a$.",
    "solution": "$a^2 = 3^2 + 5^2 - 2\\cdot 3\\cdot 5\\cos 60^\\circ = 9 + 25 - 15 = 19 \\Rightarrow a = \\sqrt{19}$."
  },
  {
    "title": "Ví dụ 2: Tính diện tích tam giác",
    "problem": "Tính diện tích tam giác $ABC$ biết $AB = 4, AC = 6$ và $\\widehat{A} = 30^\\circ$.",
    "solution": "$S = \\dfrac{1}{2}\\cdot AB\\cdot AC\\cdot\\sin A = \\dfrac{1}{2}\\cdot 4\\cdot 6\\cdot\\dfrac{1}{2} = 6$."
  },
  {
    "title": "Ví dụ 3: Viết phương trình đường thẳng qua 1 điểm biết VTPT",
    "problem": "Viết phương trình tổng quát của đường thẳng $d$ đi qua $A(1; -2)$ và có VTPT $\\vec{n} = (3; 4)$.",
    "solution": "$d: 3(x - 1) + 4(y + 2) = 0 \\Leftrightarrow 3x + 4y + 5 = 0$."
  },
  {
    "title": "Ví dụ 4: Khoảng cách từ điểm đến đường thẳng trong Oxy",
    "problem": "Tính khoảng cách từ $M(1; 2)$ đến đường thẳng $\\Delta: 3x + 4y - 1 = 0$.",
    "solution": "$d(M, \\Delta) = \\dfrac{|3(1) + 4(2) - 1|}{\\sqrt{3^2 + 4^2}} = \\dfrac{10}{5} = 2$."
  },
  {
    "title": "Ví dụ 5: Xác định trục lớn, trục nhỏ, tiêu cự của elip",
    "problem": "Cho elip $(E): \\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$. Tìm độ dài trục lớn, trục nhỏ và tiêu cự.",
    "solution": "Ta có $a = 5, b = 3 \\Rightarrow c = \\sqrt{25 - 9} = 4$.<br>Độ dài trục lớn $2a = 10$, trục nhỏ $2b = 6$, tiêu cự $2c = 8$."
  }
],
"practice": [
  {
    "id": "cd12-p1",
    "type": "mcq",
    "question": "Trong mặt phẳng $Oxy$, đường tròn $(x + 2)^2 + (y - 3)^2 = 16$ có tâm $I$ và bán kính $R$ là:",
    "options": [
      "$I(-2; 3),\\ R = 4$",
      "$I(2; -3),\\ R = 4$",
      "$I(-2; 3),\\ R = 16$",
      "$I(2; -3),\\ R = 16$"
    ],
    "answer": 0,
    "explanation": "Tâm $I(-2; 3)$ và bán kính $R = \\sqrt{16} = 4$."
  },
  {
    "id": "cd12-p2",
    "type": "mcq",
    "question": "Cho tam giác $ABC$ có $a = 6$ và $\\widehat{A} = 30^\\circ$. Bán kính đường tròn ngoại tiếp $R$ của tam giác $ABC$ bằng:",
    "options": [
      "$6$",
      "$12$",
      "$3$",
      "$6\\sqrt{3}$"
    ],
    "answer": 0,
    "explanation": "Theo định lí sin: $2R = \\dfrac{a}{\\sin A} = \\dfrac{6}{1/2} = 12 \\Rightarrow R = 6$."
  },
  {
    "id": "cd12-p3",
    "type": "mcq",
    "question": "Đường thẳng $d: 2x - 5y + 7 = 0$ có một vectơ pháp tuyến là:",
    "options": [
      "$(2; 5)$",
      "$(5; 2)$",
      "$(2; -5)$",
      "$(-5; 2)$"
    ],
    "answer": 2,
    "explanation": "Đọc trực tiếp hệ số của $x$ và $y$: $\\vec{n} = (2; -5)$."
  },
  {
    "id": "cd12-p4",
    "type": "mcq",
    "question": "Cho tam giác $ABC$ có $AB = 4, AC = 5$ và $\\widehat{A} = 60^\\circ$. Diện tích tam giác $ABC$ bằng:",
    "options": [
      "$10\\sqrt{3}$",
      "$5\\sqrt{3}$",
      "$10$",
      "$5$"
    ],
    "answer": 1,
    "explanation": "$S = \\dfrac{1}{2}\\cdot AB\\cdot AC\\cdot\\sin 60^\\circ = \\dfrac{1}{2}\\cdot 4\\cdot 5\\cdot\\dfrac{\\sqrt{3}}{2} = 5\\sqrt{3}$."
  },
  {
    "id": "cd12-p5",
    "type": "short",
    "question": "Tính khoảng cách từ gốc tọa độ $O(0; 0)$ đến đường thẳng $d: 6x - 8y + 20 = 0$.",
    "answer": "2",
    "explanation": "$d(O, d) = \\dfrac{|20|}{\\sqrt{6^2 + (-8)^2}} = \\dfrac{20}{10} = 2$."
  },
  {
    "id": "cd12-p6",
    "type": "short",
    "question": "Cho elip $(E): \\dfrac{x^2}{16} + \\dfrac{y^2}{7} = 1$. Độ dài tiêu cự của elip $(E)$ bằng bao nhiêu?",
    "answer": "6",
    "explanation": "Ta có $a^2 = 16, b^2 = 7 \\Rightarrow c = \\sqrt{a^2 - b^2} = \\sqrt{9} = 3$. Tiêu cự $2c = 6$."
  }
]
  }
];
TOPICS_DATA.push(...TOPICS_GRADE_10_11);

// Bổ sung ví dụ & bài tập nâng cao chuẩn đề TN THPT 2025–2026 cho Chuyên đề 2 (Tích phân)
const ADVANCED_CD2_CONTENT = {
  "examples": [
{
  "title": "Ví dụ 13 (Nâng cao 2025–2026): Mô hình bơm nước tốc độ dạng Parabol",
  "problem": "Một thiết bị bơm nước vào bể không có nước trong $6$ giờ ($0 \\leqslant t \\leqslant 6$) với tốc độ $f(t)\\ \\text{(m}^3\\text{/giờ)}$ có đồ thị là một phần parabol đi qua gốc tọa độ $O(0; 0)$ và hai điểm $A(2; 4), B(4; 4)$. Tìm biểu thức $f(t)$ và tính tổng lượng nước bơm được vào bể sau $6$ giờ.",
  "solution": "Đặt $f(t) = at^2 + bt + c$. Đồ thị đi qua $O(0; 0) \\Rightarrow c = 0$.<br>Đi qua $A(2; 4)$ và $B(4; 4)$ ta có hệ $\\begin{cases} 4a + 2b = 4 \\\\ 16a + 4b = 4 \\end{cases} \\Leftrightarrow \\begin{cases} a = -\\dfrac{1}{2} \\\\ b = 3 \\end{cases} \\Rightarrow f(t) = 3t - \\dfrac{1}{2}t^2$.<br>Tổng lượng nước bơm được sau $6$ giờ là:<br>$$V = \\int_0^6 \\left(3t - \\dfrac{1}{2}t^2\\right)dt = \\left.\\left(\\dfrac{3}{2}t^2 - \\dfrac{1}{6}t^3\\right)\\right|_0^6 = 54 - 36 = 18\\ \\text{m}^3$$"
},
{
  "title": "Ví dụ 14 (Nâng cao 2025–2026): Chuyển động ô tô hãm phanh dừng hẳn",
  "problem": "Một ô tô đang chạy với vận tốc $20\\ \\text{m/s}$ thì người lái đạp phanh; từ thời điểm đó, ô tô chuyển động chậm dần đều với vận tốc $v(t) = -4t + 20\\ \\text{(m/s)}$. Tính quãng đường ô tô đi được kể từ lúc đạp phanh đến khi dừng hẳn.",
  "solution": "Ô tô dừng hẳn khi $v(t) = 0 \\Leftrightarrow -4t + 20 = 0 \\Leftrightarrow t = 5\\ \\text{(s)}$.<br>Quãng đường đi được từ $t = 0$ đến $t = 5$ là:<br>$$S = \\int_0^5 (-4t + 20)\\,dt = \\left.(-2t^2 + 20t)\\right|_0^5 = -50 + 100 = 50\\ \\text{m}$$"
},
{
  "title": "Ví dụ 15 (Nâng cao — dạng Đề 2026 Mã 0101): Thể tích hạt cườm Elip khoét lỗ hình trụ",
  "problem": "Quay hình phẳng giới hạn bởi trục $Ox$ và nửa trên elip $\\dfrac{x^2}{4} + \\dfrac{y^2}{1} = 1$ ($1$ đơn vị $= 1\\ \\text{cm}$) quanh trục $Ox$, sau đó khoan dọc theo trục $Ox$ một lỗ hình trụ bán kính $r = 0{,}6\\ \\text{cm}$. Tính thể tích phần còn lại của hạt cườm (làm tròn đến hàng phần trăm).",
  "solution": "Nửa trên elip có $y^2 = 1 - \\dfrac{x^2}{4}$. Giao điểm với đường thẳng $y = 0{,}6$:<br>$1 - \\dfrac{x^2}{4} = 0{,}36 \\Leftrightarrow x^2 = 2{,}56 \\Leftrightarrow x = \\pm 1{,}6$.<br>Thể tích phần còn lại:<br>$$V = \\pi \\int_{-1{,}6}^{1{,}6} \\left(1 - \\dfrac{x^2}{4} - 0{,}36\\right)dx = 2\\pi \\left.\\left(0{,}64x - \\dfrac{x^3}{12}\\right)\\right|_0^{1{,}6} = \\dfrac{4{,}096\\pi}{3} \\approx 4{,}29\\ \\text{cm}^3$$"
},
{
  "title": "Ví dụ 16 (Nâng cao 2025–2026): Cổng vòm Parabol và bài toán chi phí",
  "problem": "Một cổng chào hình parabol có chiều rộng chân cổng $4\\ \\text{m}$ và chiều cao $4\\ \\text{m}$. Người ta ốp kín mặt cổng bằng vật liệu trang trí với giá $500$ nghìn đồng/$\\text{m}^2$. Tính tổng chi phí (làm tròn đến hàng đơn vị nghìn đồng).",
  "solution": "Chọn hệ trục $Oxy$ sao cho đỉnh parabol là $(0; 4)$ và chân cổng ở $(-2; 0), (2; 0)$. Phương trình parabol là $y = 4 - x^2$.<br>Diện tích mặt cổng: $S = \\displaystyle\\int_{-2}^2 (4 - x^2)\\,dx = 2\\left.\\left(4x - \\dfrac{x^3}{3}\\right)\\right|_0^2 = \\dfrac{32}{3}\\ \\text{m}^2$.<br>Tổng chi phí: $\\dfrac{32}{3} \\cdot 500 \\approx 5333$ nghìn đồng."
},
{
  "title": "Ví dụ 17 (Nâng cao — dạng Đề 2026 Mã 0110): Thể tích vật thể giới hạn bởi Đường tròn và Elip",
  "problem": "Trên mặt phẳng $Oxy$ ($1$ đơn vị $= 1\\ \\text{cm}$), gọi $(H)$ là hình phẳng nằm phía trên elip $\\dfrac{x^2}{64} + \\dfrac{y^2}{12} = 1$ và phía trong đường tròn $x^2 + y^2 = 25$. Tính thể tích khối tròn xoay khi quay $(H)$ quanh trục $Ox$ (làm tròn đến hàng phần mười).",
  "solution": "Nửa trên đường tròn: $y^2 = 25 - x^2$; nửa trên elip: $y^2 = 12 - \\dfrac{3}{16}x^2$.<br>Hoành độ giao điểm: $25 - x^2 = 12 - \\dfrac{3}{16}x^2 \\Leftrightarrow \\dfrac{13}{16}x^2 = 13 \\Leftrightarrow x = \\pm 4$.<br>Thể tích khối tròn xoay:<br>$$V = 2\\pi \\int_0^4 \\left(13 - \\dfrac{13}{16}x^2\\right)dx = 2\\pi \\left.\\left(13x - \\dfrac{13}{48}x^3\\right)\\right|_0^4 = \\dfrac{208\\pi}{3} \\approx 217{,}8\\ \\text{cm}^3$$"
}
  ],
  "practice": [
{
  "id": "cd2-p14",
  "type": "short",
  "question": "[Nâng cao — Dạng Đề 2026] Một hệ thống pin mặt trời có tốc độ lưu trữ năng lượng điện $f(t) = -0{,}6t^2 + 6t\\ \\text{(kW)}$ ($0 \\leqslant t \\leqslant 10$, tính theo giờ). Tính năng lượng điện ($\\text{kWh}$) lưu trữ được từ thời điểm $t = 2$ đến thời điểm $t = 5$.",
  "answer": "39.6",
  "explanation": "Năng lượng lưu trữ từ $t = 2$ đến $t = 5$ là:<br>$\\Delta F = \\displaystyle\\int_2^5 (-0{,}6t^2 + 6t)\\,dt = \\left.(-0{,}2t^3 + 3t^2)\\right|_2^5 = (-25 + 75) - (-1{,}6 + 12) = 50 - 10{,}4 = 39{,}6\\ \\text{kWh}$."
},
{
  "id": "cd2-p15",
  "type": "short",
  "question": "[Nâng cao — Dạng Đề 2026] Thiết bị bơm nước vào bể rỗng với tốc độ $f(t) = 4t - \\dfrac{t^2}{2}\\ \\text{(m}^3\\text{/giờ)}$ ($0 \\leqslant t \\leqslant 8$). Tại thời điểm tốc độ bơm đạt lớn nhất, lượng nước trong bể bằng bao nhiêu mét khối (làm tròn đến hàng phần trăm)?",
  "answer": "21.33",
  "explanation": "Parabol $f(t) = -\\dfrac{1}{2}(t - 4)^2 + 8$ đạt giá trị lớn nhất tại $t = 4$ giờ.<br>Lượng nước trong bể lúc $t = 4$: $V(4) = \\displaystyle\\int_0^4 \\left(4t - \\dfrac{t^2}{2}\\right)dt = \\left.\\left(2t^2 - \\dfrac{t^3}{6}\\right)\\right|_0^4 = 32 - \\dfrac{32}{3} = \\dfrac{64}{3} \\approx 21{,}33\\ \\text{m}^3$."
},
{
  "id": "cd2-p16",
  "type": "short",
  "question": "[Nâng cao — Dạng Đề 2025] Một xe máy đang chạy với vận tốc $12\\ \\text{m/s}$ thì hãm phanh, chuyển động chậm dần đều với gia tốc $a(t) = -3\\ \\text{m/s}^2$. Tính quãng đường xe máy đi được từ lúc bắt đầu hãm phanh đến khi dừng hẳn (đơn vị: mét).",
  "answer": "24",
  "explanation": "Vận tốc $v(t) = \\displaystyle\\int (-3)\\,dt = -3t + C$. Vì $v(0) = 12 \\Rightarrow v(t) = -3t + 12$.<br>Xe dừng hẳn khi $v(t) = 0 \\Leftrightarrow t = 4\\ \\text{(s)}$. Quãng đường $S = \\displaystyle\\int_0^4 (-3t + 12)\\,dt = \\left.\\left(-\\dfrac{3}{2}t^2 + 12t\\right)\\right|_0^4 = -24 + 48 = 24\\ \\text{m}$."
},
{
  "id": "cd2-p17",
  "type": "short",
  "question": "[Nâng cao — Dạng Đề 2026] Một viên bi hình cầu bán kính $R = 5\\ \\text{cm}$ được khoan xuyên tâm một lỗ hình trụ bán kính $r = 3\\ \\text{cm}$. Tính thể tích phần còn lại của viên bi (làm tròn đến hàng phần mười, đơn vị $\\text{cm}^3$).",
  "answer": "268.1",
  "explanation": "Mặt cắt nửa đường tròn $y^2 = 25 - x^2$ cắt đường $y = 3$ tại $x = \\pm\\sqrt{25 - 9} = \\pm 4$.<br>Thể tích phần còn lại: $V = 2\\pi\\displaystyle\\int_0^4 [(25 - x^2) - 9]\\,dx = 2\\pi\\left.\\left(16x - \\dfrac{x^3}{3}\\right)\\right|_0^4 = \\dfrac{256\\pi}{3} \\approx 268{,}1\\ \\text{cm}^3$."
},
{
  "id": "cd2-p18",
  "type": "short",
  "question": "[Nâng cao — Dạng Đề 2025] Một hoa văn trang trí được giới hạn bởi hai parabol $y = x^2$ và $y = 8 - x^2$ (đơn vị: $\\text{dm}$). Tính diện tích của hoa văn đó (làm tròn đến hàng phần trăm, đơn vị $\\text{dm}^2$).",
  "answer": "21.33",
  "explanation": "Hoành độ giao điểm: $x^2 = 8 - x^2 \\Leftrightarrow x = \\pm 2$.<br>Diện tích: $S = \\displaystyle\\int_{-2}^2 (8 - 2x^2)\\,dx = 2\\left.\\left(8x - \\dfrac{2}{3}x^3\\right)\\right|_0^2 = \\dfrac{64}{3} \\approx 21{,}33\\ \\text{dm}^2$."
},
{
  "id": "cd2-p19",
  "type": "short",
  "question": "[Nâng cao — Dạng Đề 2025] Thể tích khối tròn xoay tạo thành khi quay hình phẳng giới hạn bởi đồ thị $y = \\sqrt{3x}$ và đường thẳng $y = x$ quanh trục $Ox$ có dạng $V = k\\pi$. Hãy tìm giá trị của $k$.",
  "answer": "4.5",
  "explanation": "Hoành độ giao điểm: $\\sqrt{3x} = x \\Leftrightarrow x^2 = 3x \\Leftrightarrow x = 0$ hoặc $x = 3$.<br>$V = \\pi\\displaystyle\\int_0^3 (3x - x^2)\\,dx = \\pi\\left.\\left(\\dfrac{3}{2}x^2 - \\dfrac{x^3}{3}\\right)\\right|_0^3 = \\pi\\left(\\dfrac{27}{2} - 9\\right) = 4{,}5\\pi \\Rightarrow k = 4{,}5$."
}
  ]
};
const cd2Topic = TOPICS_DATA.find((t) => t.id === "cd-2");
const CD2_ADV_VISUALS = {
  "examples": {
"Ví dụ 13 (Nâng cao 2025–2026): Mô hình bơm nước tốc độ dạng Parabol": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 320 165\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Shaded area under f(t)=3t-0.5t^2 on [0,6] -->\n    <path d=\"M 48,135 Q 150,-45 252,135 Z\" fill=\"#e0e7ff\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"30\" y1=\"135\" x2=\"295\" y2=\"135\" stroke=\"#334155\"/>\n    <line x1=\"48\" y1=\"150\" x2=\"48\" y2=\"15\" stroke=\"#334155\"/>\n    <!-- Parabola -->\n    <path d=\"M 48,135 Q 150,-45 252,135\" stroke=\"#4f46e5\" stroke-width=\"2.2\"/>\n    <!-- Guides for A(2,4) and B(4,4) -->\n    <line x1=\"48\" y1=\"55\" x2=\"184\" y2=\"55\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"116\" y1=\"55\" x2=\"116\" y2=\"135\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"184\" y1=\"55\" x2=\"184\" y2=\"135\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/>\n    <circle cx=\"116\" cy=\"55\" r=\"3\" fill=\"#4f46e5\"/>\n    <circle cx=\"184\" cy=\"55\" r=\"3\" fill=\"#4f46e5\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"54\" y=\"23\" font-style=\"italic\">y (m³/giờ)</text>\n      <text x=\"262\" y=\"151\" font-style=\"italic\">t (giờ)</text>\n      <text x=\"34\" y=\"148\" font-style=\"italic\">O</text>\n      <text x=\"34\" y=\"59\">4</text>\n      <text x=\"112\" y=\"150\">2</text>\n      <text x=\"180\" y=\"150\">4</text>\n      <text x=\"248\" y=\"150\">6</text>\n      <text x=\"103\" y=\"48\" font-style=\"italic\" font-weight=\"bold\">A</text>\n      <text x=\"188\" y=\"48\" font-style=\"italic\" font-weight=\"bold\">B</text>\n      <text x=\"136\" y=\"106\" fill=\"#3730a3\" font-weight=\"600\">V = 18 m³</text>\n    </g>\n  </svg>\n</div>",
"Ví dụ 14 (Nâng cao 2025–2026): Chuyển động ô tô hãm phanh dừng hẳn": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 300 155\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Shaded triangle S -->\n    <polygon points=\"50,128 50,36 225,128\" fill=\"#dbeafe\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"32\" y1=\"128\" x2=\"275\" y2=\"128\" stroke=\"#334155\"/>\n    <line x1=\"50\" y1=\"145\" x2=\"50\" y2=\"14\" stroke=\"#334155\"/>\n    <!-- Line v(t)=-4t+20 -->\n    <line x1=\"50\" y1=\"36\" x2=\"225\" y2=\"128\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <circle cx=\"50\" cy=\"36\" r=\"3\" fill=\"#2563eb\"/>\n    <circle cx=\"225\" cy=\"128\" r=\"3\" fill=\"#2563eb\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"56\" y=\"22\" font-style=\"italic\">v (m/s)</text>\n      <text x=\"252\" y=\"143\" font-style=\"italic\">t (s)</text>\n      <text x=\"36\" y=\"142\" font-style=\"italic\">O</text>\n      <text x=\"28\" y=\"40\">20</text>\n      <text x=\"221\" y=\"143\">5</text>\n      <text x=\"148\" y=\"74\" fill=\"#1d4ed8\" font-weight=\"600\">v(t) = -4t + 20</text>\n      <text x=\"92\" y=\"108\" fill=\"#1e40af\" font-weight=\"600\">Quãng đường S</text>\n    </g>\n  </svg>\n</div>",
"Ví dụ 15 (Nâng cao — dạng Đề 2026 Mã 0101): Thể tích hạt cườm Elip khoét lỗ hình trụ": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 340 140\" class=\"w-80 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Upper ellipse a=2 (120px), b=1 (72px), y=0.6 -> 43.2px above baseline y=110 => y=66.8 -->\n    <path d=\"M 50,110 A 120,72 0 0 1 290,110 Z\" fill=\"#e0e7ff\" stroke=\"none\"/>\n    <rect x=\"50\" y=\"67\" width=\"240\" height=\"43\" fill=\"#ffffff\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"20\" y1=\"110\" x2=\"325\" y2=\"110\" stroke=\"#334155\"/>\n    <line x1=\"170\" y1=\"128\" x2=\"170\" y2=\"14\" stroke=\"#334155\"/>\n    <!-- Ellipse arc -->\n    <path d=\"M 50,110 A 120,72 0 0 1 290,110\" stroke=\"#312e81\" stroke-width=\"2\"/>\n    <!-- Drill line y=0.6 -->\n    <line x1=\"35\" y1=\"67\" x2=\"310\" y2=\"67\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>\n    <!-- Intersections at +-1.6 -> +-96px -> x=74 and x=266 -->\n    <line x1=\"74\" y1=\"67\" x2=\"74\" y2=\"110\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <line x1=\"266\" y1=\"67\" x2=\"266\" y2=\"110\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <circle cx=\"74\" cy=\"67\" r=\"2.8\" fill=\"#dc2626\"/>\n    <circle cx=\"266\" cy=\"67\" r=\"2.8\" fill=\"#dc2626\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"176\" y=\"20\" font-style=\"italic\">y</text>\n      <text x=\"320\" y=\"104\" font-style=\"italic\">x</text>\n      <text x=\"158\" y=\"124\" font-style=\"italic\">O</text>\n      <text x=\"60\" y=\"124\">-1,6</text>\n      <text x=\"256\" y=\"124\">1,6</text>\n      <text x=\"274\" y=\"61\" fill=\"#dc2626\" font-weight=\"600\">y = 0,6</text>\n      <text x=\"200\" y=\"34\" fill=\"#312e81\" font-weight=\"600\">x²/4 + y² = 1</text>\n    </g>\n  </svg>\n</div>",
"Ví dụ 16 (Nâng cao 2025–2026): Cổng vòm Parabol và bài toán chi phí": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 300 165\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Shaded arch y=4-x^2 on [-2,2] -->\n    <path d=\"M 70,130 Q 150,-50 230,130 Z\" fill=\"#fef3c7\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"30\" y1=\"130\" x2=\"275\" y2=\"130\" stroke=\"#334155\"/>\n    <line x1=\"150\" y1=\"148\" x2=\"150\" y2=\"14\" stroke=\"#334155\"/>\n    <!-- Parabola -->\n    <path d=\"M 70,130 Q 150,-50 230,130\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n    <circle cx=\"150\" cy=\"40\" r=\"3\" fill=\"#d97706\"/>\n    <!-- Width dimension -->\n    <line x1=\"70\" y1=\"148\" x2=\"230\" y2=\"148\" stroke=\"#64748b\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"156\" y=\"21\" font-style=\"italic\">y</text>\n      <text x=\"268\" y=\"125\" font-style=\"italic\">x</text>\n      <text x=\"137\" y=\"143\" font-style=\"italic\">O</text>\n      <text x=\"58\" y=\"143\">-2</text>\n      <text x=\"228\" y=\"143\">2</text>\n      <text x=\"157\" y=\"42\" font-weight=\"600\">4 m</text>\n      <text x=\"132\" y=\"161\" fill=\"#475569\" font-weight=\"600\">Rộng 4 m</text>\n      <text x=\"198\" y=\"64\" fill=\"#b45309\" font-weight=\"600\">y = 4 - x²</text>\n    </g>\n  </svg>\n</div>",
"Ví dụ 17 (Nâng cao — dạng Đề 2026 Mã 0110): Thể tích vật thể giới hạn bởi Đường tròn và Elip": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 340 150\" class=\"w-80 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Circle R=5 (80px), Ellipse a=8 (128px), b=3.464 (55.4px), intersect at x=+-4 (+-64px), y=3 (48px above y=120 -> y=72) -->\n    <path d=\"M 106,72 A 80,80 0 0 1 234,72 A 128,55.4 0 0 0 106,72 Z\" fill=\"#c7d2fe\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"20\" y1=\"120\" x2=\"325\" y2=\"120\" stroke=\"#334155\"/>\n    <line x1=\"170\" y1=\"138\" x2=\"170\" y2=\"14\" stroke=\"#334155\"/>\n    <!-- Circle -->\n    <path d=\"M 90,120 A 80,80 0 0 1 250,120\" stroke=\"#0f172a\" stroke-width=\"1.8\"/>\n    <!-- Ellipse -->\n    <path d=\"M 42,120 A 128,55.4 0 0 1 298,120\" stroke=\"#4f46e5\" stroke-width=\"1.8\"/>\n    <!-- Intersections -->\n    <line x1=\"106\" y1=\"72\" x2=\"106\" y2=\"120\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <line x1=\"234\" y1=\"72\" x2=\"234\" y2=\"120\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"176\" y=\"21\" font-style=\"italic\">y</text>\n      <text x=\"320\" y=\"114\" font-style=\"italic\">x</text>\n      <text x=\"158\" y=\"134\" font-style=\"italic\">O</text>\n      <text x=\"98\" y=\"134\">-4</text>\n      <text x=\"230\" y=\"134\">4</text>\n      <text x=\"145\" y=\"54\" fill=\"#312e81\" font-weight=\"bold\">(H)</text>\n    </g>\n  </svg>\n</div>"
  },
  "practice": {
"cd2-p14": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 320 150\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Parabola f(t)=-0.6t^2+6t on [0,10]: x=40+24*t, y=125-6*f(t) (vertex t=5, f=15 -> y=35) -->\n    <!-- Shaded [2,5]: t=2 -> (88,67.4); t=5 -> (160,35) -->\n    <path d=\"M 88,125 L 88,67.4 Q 124,35 160,35 L 160,125 Z\" fill=\"#d1fae5\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"25\" y1=\"125\" x2=\"305\" y2=\"125\" stroke=\"#334155\"/>\n    <line x1=\"40\" y1=\"140\" x2=\"40\" y2=\"12\" stroke=\"#334155\"/>\n    <!-- Full Parabola -->\n    <path d=\"M 40,125 Q 160,-55 280,125\" stroke=\"#059669\" stroke-width=\"2\"/>\n    <line x1=\"88\" y1=\"67.4\" x2=\"88\" y2=\"125\" stroke=\"#059669\" stroke-dasharray=\"4 3\"/>\n    <line x1=\"160\" y1=\"35\" x2=\"160\" y2=\"125\" stroke=\"#059669\" stroke-dasharray=\"4 3\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"46\" y=\"20\" font-style=\"italic\">f(t) (kW)</text>\n      <text x=\"282\" y=\"140\" font-style=\"italic\">t (h)</text>\n      <text x=\"27\" y=\"139\" font-style=\"italic\">O</text>\n      <text x=\"84\" y=\"140\">2</text>\n      <text x=\"156\" y=\"140\">5</text>\n      <text x=\"272\" y=\"140\">10</text>\n      <text x=\"108\" y=\"96\" fill=\"#047857\" font-weight=\"600\">ΔF</text>\n    </g>\n  </svg>\n</div>",
"cd2-p15": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 320 150\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Parabola f(t)=4t-t^2/2 on [0,8]: x=44+28*t, y=125-11*f(t) (vertex t=4, f=8 -> x=156, y=37) -->\n    <path d=\"M 44,125 Q 100,37 156,37 L 156,125 Z\" fill=\"#e0e7ff\" stroke=\"none\"/>\n    <!-- Axes -->\n    <line x1=\"26\" y1=\"125\" x2=\"298\" y2=\"125\" stroke=\"#334155\"/>\n    <line x1=\"44\" y1=\"140\" x2=\"44\" y2=\"12\" stroke=\"#334155\"/>\n    <path d=\"M 44,125 Q 156,-51 268,125\" stroke=\"#4f46e5\" stroke-width=\"2\"/>\n    <line x1=\"156\" y1=\"37\" x2=\"156\" y2=\"125\" stroke=\"#4f46e5\" stroke-dasharray=\"4 3\"/>\n    <circle cx=\"156\" cy=\"37\" r=\"3\" fill=\"#4f46e5\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"50\" y=\"20\" font-style=\"italic\">f(t) (m³/h)</text>\n      <text x=\"274\" y=\"140\" font-style=\"italic\">t (h)</text>\n      <text x=\"31\" y=\"139\" font-style=\"italic\">O</text>\n      <text x=\"152\" y=\"140\">4</text>\n      <text x=\"264\" y=\"140\">8</text>\n      <text x=\"163\" y=\"36\" fill=\"#4f46e5\" font-weight=\"600\">Max (t = 4)</text>\n      <text x=\"95\" y=\"102\" fill=\"#3730a3\" font-weight=\"600\">V(4)</text>\n    </g>\n  </svg>\n</div>",
"cd2-p16": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 290 145\" class=\"w-64 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <polygon points=\"48,120 48,38 212,120\" fill=\"#fee2e2\" stroke=\"none\"/>\n    <line x1=\"30\" y1=\"120\" x2=\"265\" y2=\"120\" stroke=\"#334155\"/>\n    <line x1=\"48\" y1=\"136\" x2=\"48\" y2=\"14\" stroke=\"#334155\"/>\n    <line x1=\"48\" y1=\"38\" x2=\"212\" y2=\"120\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <circle cx=\"48\" cy=\"38\" r=\"3\" fill=\"#dc2626\"/>\n    <circle cx=\"212\" cy=\"120\" r=\"3\" fill=\"#dc2626\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"54\" y=\"22\" font-style=\"italic\">v (m/s)</text>\n      <text x=\"242\" y=\"135\" font-style=\"italic\">t (s)</text>\n      <text x=\"35\" y=\"134\" font-style=\"italic\">O</text>\n      <text x=\"28\" y=\"42\">12</text>\n      <text x=\"208\" y=\"135\">4</text>\n      <text x=\"86\" y=\"102\" fill=\"#b91c1c\" font-weight=\"600\">Quãng đường S</text>\n    </g>\n  </svg>\n</div>",
"cd2-p17": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 300 145\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- Semicircle R=5 (85px), hole r=3 (51px above y=118 -> y=67), intersect at x=+-4 (+-68px -> 82 and 218) -->\n    <path d=\"M 65,118 A 85,85 0 0 1 235,118 Z\" fill=\"#e0e7ff\" stroke=\"none\"/>\n    <rect x=\"65\" y=\"67\" width=\"170\" height=\"51\" fill=\"#ffffff\" stroke=\"none\"/>\n    <line x1=\"25\" y1=\"118\" x2=\"278\" y2=\"118\" stroke=\"#334155\"/>\n    <line x1=\"150\" y1=\"135\" x2=\"150\" y2=\"14\" stroke=\"#334155\"/>\n    <path d=\"M 65,118 A 85,85 0 0 1 235,118\" stroke=\"#312e81\" stroke-width=\"2\"/>\n    <line x1=\"45\" y1=\"67\" x2=\"260\" y2=\"67\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>\n    <line x1=\"82\" y1=\"67\" x2=\"82\" y2=\"118\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <line x1=\"218\" y1=\"67\" x2=\"218\" y2=\"118\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"156\" y=\"21\" font-style=\"italic\">y</text>\n      <text x=\"272\" y=\"112\" font-style=\"italic\">x</text>\n      <text x=\"138\" y=\"132\" font-style=\"italic\">O</text>\n      <text x=\"74\" y=\"132\">-4</text>\n      <text x=\"214\" y=\"132\">4</text>\n      <text x=\"226\" y=\"61\" fill=\"#dc2626\" font-weight=\"600\">y = 3</text>\n      <text x=\"190\" y=\"36\" fill=\"#312e81\" font-weight=\"600\">R = 5 cm</text>\n    </g>\n  </svg>\n</div>",
"cd2-p18": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 300 165\" class=\"w-72 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- x in [-2,2] -> px=150+40*x (70..230), y in [0,8] -> py=138-13*y (138..34); intersect at (+-2,4) -> (70,86) and (230,86) -->\n    <path d=\"M 70,86 Q 150,-18 230,86 Q 150,190 70,86 Z\" fill=\"#fef3c7\" stroke=\"none\"/>\n    <line x1=\"30\" y1=\"138\" x2=\"275\" y2=\"138\" stroke=\"#334155\"/>\n    <line x1=\"150\" y1=\"152\" x2=\"150\" y2=\"14\" stroke=\"#334155\"/>\n    <!-- Upper parabola y=8-x^2 -->\n    <path d=\"M 55,114 Q 150,-46 245,114\" stroke=\"#d97706\" stroke-width=\"1.9\"/>\n    <!-- Lower parabola y=x^2 -->\n    <path d=\"M 55,58 Q 150,218 245,58\" stroke=\"#4f46e5\" stroke-width=\"1.9\"/>\n    <circle cx=\"70\" cy=\"86\" r=\"3\" fill=\"#0f172a\"/>\n    <circle cx=\"230\" cy=\"86\" r=\"3\" fill=\"#0f172a\"/>\n    <line x1=\"70\" y1=\"86\" x2=\"70\" y2=\"138\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <line x1=\"230\" y1=\"86\" x2=\"230\" y2=\"138\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"156\" y=\"21\" font-style=\"italic\">y</text>\n      <text x=\"268\" y=\"132\" font-style=\"italic\">x</text>\n      <text x=\"137\" y=\"151\" font-style=\"italic\">O</text>\n      <text x=\"61\" y=\"151\">-2</text>\n      <text x=\"226\" y=\"151\">2</text>\n      <text x=\"156\" y=\"38\">8</text>\n      <text x=\"234\" y=\"48\" fill=\"#4f46e5\" font-weight=\"600\">y = x²</text>\n      <text x=\"228\" y=\"114\" fill=\"#b45309\" font-weight=\"600\">y = 8 - x²</text>\n    </g>\n  </svg>\n</div>",
"cd2-p19": "<div class=\"my-3 flex justify-center\">\n  <svg viewBox=\"0 0 290 155\" class=\"w-64 h-auto text-slate-800\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\">\n    <!-- x in [0,3] -> px=50+52*x (50..206), y in [0,3] -> py=130-30*y (130..40) -->\n    <path d=\"M 50,130 Q 102,48 206,40 L 50,130 Z\" fill=\"#d1fae5\" stroke=\"none\"/>\n    <line x1=\"30\" y1=\"130\" x2=\"265\" y2=\"130\" stroke=\"#334155\"/>\n    <line x1=\"50\" y1=\"145\" x2=\"50\" y2=\"14\" stroke=\"#334155\"/>\n    <!-- Curve y=sqrt(3x) -->\n    <path d=\"M 50,130 Q 102,48 232,32\" stroke=\"#059669\" stroke-width=\"2\"/>\n    <!-- Line y=x -->\n    <line x1=\"50\" y1=\"130\" x2=\"232\" y2=\"25\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <circle cx=\"206\" cy=\"40\" r=\"3\" fill=\"#0f172a\"/>\n    <line x1=\"206\" y1=\"40\" x2=\"206\" y2=\"130\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <line x1=\"50\" y1=\"40\" x2=\"206\" y2=\"40\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/>\n    <g fill=\"#0f172a\" stroke=\"none\" font-size=\"11.5\" font-family=\"Inter, sans-serif\">\n      <text x=\"56\" y=\"21\" font-style=\"italic\">y</text>\n      <text x=\"258\" y=\"124\" font-style=\"italic\">x</text>\n      <text x=\"36\" y=\"143\" font-style=\"italic\">O</text>\n      <text x=\"202\" y=\"144\">3</text>\n      <text x=\"36\" y=\"44\">3</text>\n      <text x=\"108\" y=\"54\" fill=\"#047857\" font-weight=\"600\">y = √(3x)</text>\n      <text x=\"150\" y=\"96\" fill=\"#1d4ed8\" font-weight=\"600\">y = x</text>\n    </g>\n  </svg>\n</div>"
  }
};
if (cd2Topic) {
  ADVANCED_CD2_CONTENT.examples.forEach((ex) => {
    if (CD2_ADV_VISUALS.examples[ex.title]) ex.visualHtml = CD2_ADV_VISUALS.examples[ex.title];
  });
  ADVANCED_CD2_CONTENT.practice.forEach((q) => {
    if (CD2_ADV_VISUALS.practice[q.id]) q.visualHtml = CD2_ADV_VISUALS.practice[q.id];
  });
  cd2Topic.examples.push(...ADVANCED_CD2_CONTENT.examples);
  cd2Topic.practice.push(...ADVANCED_CD2_CONTENT.practice);
}

// Bổ sung 8 ví dụ & 8 bài tập nâng cao dấu hiệu chia hết (tương tự đề 2026) cho Chuyên đề 4 (Xác suất)
const ADVANCED_CD4_CONTENT = {
  "examples": [
{
  "title": "Ví dụ 13 (Nâng cao — Phân lớp số dư mod 3): Tổng 3 số chia hết cho 3",
  "problem": "Từ tập hợp $S = \\{1; 2; 3; \\dots; 12\\}$, chọn ngẫu nhiên đồng thời $3$ số. Tính xác suất để tổng $3$ số được chọn chia hết cho $3$ (làm tròn đến hàng phần trăm).",
  "solution": "Chia tập $S$ thành $3$ lớp số dư khi chia cho $3$, mỗi lớp có đúng $4$ phần tử:<br>• $A_0 = \\{3; 6; 9; 12\\}$ (dư $0$); &nbsp; $A_1 = \\{1; 4; 7; 10\\}$ (dư $1$); &nbsp; $A_2 = \\{2; 5; 8; 11\\}$ (dư $2$).<br>Tổng $3$ số chia hết cho $3$ khi:<br>• Cả $3$ số cùng một lớp: $3 \\cdot C_4^3 = 12$ cách.<br>• Mỗi lớp chọn đúng $1$ số: $4 \\cdot 4 \\cdot 4 = 64$ cách.<br>Số kết quả thuận lợi: $n(A) = 12 + 64 = 76$. Không gian mẫu: $n(\\Omega) = C_{12}^3 = 220$.<br>Vậy $P = \\dfrac{76}{220} = \\dfrac{19}{55} \\approx 0{,}35$."
},
{
  "title": "Ví dụ 14 (Nâng cao — Dạng bảng bậc thang mod 4): Hiệu không chia hết cho 4",
  "problem": "Điền tất cả $10$ số thuộc tập $\\{0; 1; 2; 3; 4; 5; 6; 8; 9; 12\\}$ vào bảng bậc thang gồm $4$ hàng (Hàng $1$ có $4$ ô, Hàng $2$ có $3$ ô, Hàng $3$ có $2$ ô, Hàng $4$ có $1$ ô) sao cho hiệu hai số bất kì trên cùng một hàng hoặc cùng một cột không chia hết cho $4$. Gọi $H$ là số cách điền thỏa mãn. Tính $\\dfrac{H}{12}$.",
  "solution": "Phân loại $10$ số theo số dư khi chia cho $4$:<br>• Dư $0$: $\\{0; 4; 8; 12\\}$ ($4$ số); &nbsp; • Dư $1$: $\\{1; 5; 9\\}$ ($3$ số); &nbsp; • Dư $2$: $\\{2; 6\\}$ ($2$ số); &nbsp; • Dư $3$: $\\{3\\}$ ($1$ số).<br>Hiệu hai số không chia hết cho $4$ nghĩa là hai ô cùng hàng hoặc cùng cột phải khác số dư khi chia cho $4$.<br>Do bảng có dạng bậc thang giảm dần ($4, 3, 2, 1$ ô), vị trí của từng nhóm số dư trên bảng là duy nhất (nhóm $4$ số dư $0$ nằm trên đường chéo bậc thang dài nhất, tiếp theo là nhóm $3$ số dư $1$, $2$ số dư $2$ và $1$ số dư $3$).<br>Số cách điền: $H = 4!\\cdot 3!\\cdot 2!\\cdot 1! = 24\\cdot 6\\cdot 2\\cdot 1 = 288 \\Rightarrow \\dfrac{H}{12} = 24$."
},
{
  "title": "Ví dụ 15 (Nâng cao — Dấu hiệu chia hết cho 4): Lập số 4 chữ số khác nhau",
  "problem": "Từ các chữ số $\\{1; 2; 3; 4; 5; 6\\}$, lập ngẫu nhiên một số tự nhiên có $4$ chữ số đôi một khác nhau. Tính xác suất để số lập được chia hết cho $4$.",
  "solution": "Không gian mẫu: $n(\\Omega) = A_6^4 = 360$.<br>Một số chia hết cho $4$ khi và chỉ khi hai chữ số tận cùng lập thành số chia hết cho $4$. Từ $\\{1; 2; 3; 4; 5; 6\\}$ có $8$ cặp tận cùng thỏa mãn: $12, 16, 24, 32, 36, 52, 56, 64$.<br>Với mỗi cặp tận cùng, có $A_4^2 = 12$ cách chọn $2$ chữ số đầu.<br>Số kết quả thuận lợi: $n(A) = 8 \\cdot 12 = 96 \\Rightarrow P(A) = \\dfrac{96}{360} = \\dfrac{4}{15}$."
},
{
  "title": "Ví dụ 16 (Nâng cao — Xác suất có điều kiện với chia hết cho 3 và 9)",
  "problem": "Lập ngẫu nhiên một số tự nhiên có $3$ chữ số đôi một khác nhau từ tập $\\{1; 2; 3; 4; 5; 6\\}$. Tính xác suất để số đó chia hết cho $9$, biết rằng số đó chia hết cho $3$.",
  "solution": "Một số chia hết cho $3$ (hoặc $9$) khi tổng $3$ chữ số chia hết cho $3$ (hoặc $9$).<br>Từ $\\{1; 2; 3; 4; 5; 6\\}$ (mỗi lớp mod $3$ có $2$ số), số tập $3$ chữ số có tổng chia hết cho $3$ là $2\\cdot 2\\cdot 2 = 8$ tập (vì mỗi lớp chỉ có $2$ số nên không thể lấy cả $3$ cùng lớp).<br>Trong $8$ tập đó, các tập có tổng bằng $9$ là $\\{1; 2; 6\\}, \\{1; 3; 5\\}, \\{2; 3; 4\\}$ ($3$ tập; không có tập nào tổng $18$).<br>Mỗi tập hoán vị tạo ra $3! = 6$ số, nên $P(\\text{chia hết } 9 \\mid \\text{chia hết } 3) = \\dfrac{3\\cdot 6}{8\\cdot 6} = \\dfrac{3}{8}$."
},
{
  "title": "Ví dụ 17 (Nâng cao — Bù trừ với chia hết cho 6): Gieo xúc xắc 3 lần",
  "problem": "Gieo một con xúc xắc cân đối đồng chất $3$ lần liên tiếp. Tính xác suất để tích $3$ số chấm xuất hiện chia hết cho $6$.",
  "solution": "Không gian mẫu $n(\\Omega) = 6^3 = 216$. Tích chia hết cho $6$ khi và chỉ khi chia hết cho cả $2$ và $3$.<br>Xét biến cố đối: tích không chia hết cho $2$ (cả $3$ lần đều lẻ $\\{1; 3; 5\\}$: $3^3 = 27$) HOẶC không chia hết cho $3$ (cả $3$ lần thuộc $\\{1; 2; 4; 5\\}$: $4^3 = 64$).<br>Giao của hai trường hợp trên là cả $3$ lần chỉ thuộc $\\{1; 5\\}$: $2^3 = 8$.<br>Số kết quả của biến cố đối: $27 + 64 - 8 = 83$.<br>Vậy $P = \\dfrac{216 - 83}{216} = \\dfrac{133}{216}$."
},
{
  "title": "Ví dụ 18 (Nâng cao — Đa giác đều 10 đỉnh & chia hết cho 5)",
  "problem": "Cho đa giác đều $10$ đỉnh $A_1A_2\\ldots A_{10}$. Chọn ngẫu nhiên $2$ đỉnh không kề nhau (tức một đường chéo). Tính xác suất để tổng hai chỉ số của hai đỉnh đó chia hết cho $5$.",
  "solution": "Tổng số đường chéo của đa giác $10$ đỉnh: $n(\\Omega) = C_{10}^2 - 10 = 45 - 10 = 35$.<br>Các cặp chỉ số $(i; j)$ ($1 \\leqslant i < j \\leqslant 10$) có tổng chia hết cho $5$:<br>• Tổng bằng $5$: $(1; 4), (2; 3)$ (loại $(2; 3)$ vì kề nhau).<br>• Tổng bằng $10$: $(1; 9), (2; 8), (3; 7), (4; 6)$ ($4$ cặp đều không kề nhau).<br>• Tổng bằng $15$: $(5; 10), (6; 9), (7; 8)$ (loại $(7; 8)$ vì kề nhau).<br>Có $1 + 4 + 2 = 7$ đường chéo thỏa mãn. Vậy $P = \\dfrac{7}{35} = \\dfrac{1}{5}$."
},
{
  "title": "Ví dụ 19 (Nâng cao — Dấu hiệu chia hết cho 11)",
  "problem": "Từ bốn chữ số $1, 2, 3, 4$, lập ngẫu nhiên một số tự nhiên có $4$ chữ số đôi một khác nhau. Tính xác suất để số lập được chia hết cho $11$.",
  "solution": "Không gian mẫu $n(\\Omega) = 4! = 24$.<br>Số $\\overline{abcd}$ chia hết cho $11 \\Leftrightarrow (a + c) - (b + d) \\vdots 11$.<br>Vì $a + b + c + d = 10$ nên chỉ xảy ra $a + c = b + d = 5$, tức là hai cặp $\\{a; c\\}$ và $\\{b; d\\}$ phải là $\\{1; 4\\}$ và $\\{2; 3\\}$ (hoặc ngược lại).<br>Số cách xếp thỏa mãn: $2 \\cdot (2!\\cdot 2!) = 8 \\Rightarrow P = \\dfrac{8}{24} = \\dfrac{1}{3}$."
},
{
  "title": "Ví dụ 20 (Nâng cao — Tổng bình phương chia hết cho 3)",
  "problem": "Chọn ngẫu nhiên đồng thời $2$ số từ tập $S = \\{1; 2; 3; \\dots; 9\\}$. Tính xác suất để tổng bình phương hai số được chọn chia hết cho $3$.",
  "solution": "Với mọi số nguyên $x$, ta có $x^2 \\equiv 0 \\pmod 3$ nếu $x \\vdots 3$, và $x^2 \\equiv 1 \\pmod 3$ nếu $x \\not\\vdots 3$.<br>Do đó $a^2 + b^2 \\vdots 3 \\Leftrightarrow$ cả $a$ và $b$ đều chia hết cho $3$.<br>Trong $S$ có $3$ số chia hết cho $3$ là $\\{3; 6; 9\\}$, nên $n(A) = C_3^2 = 3$.<br>Không gian mẫu $n(\\Omega) = C_9^2 = 36 \\Rightarrow P(A) = \\dfrac{3}{36} = \\dfrac{1}{12}$."
}
  ],
  "practice": [
{
  "id": "cd4-p14",
  "type": "short",
  "question": "[Nâng cao — Chia hết cho 3] Từ tập hợp $S = \\{1; 2; 3; \\dots; 12\\}$, chọn ngẫu nhiên đồng thời $3$ số. Gọi $P$ là xác suất để tổng $3$ số được chọn chia hết cho $3$. Tính giá trị $110P$.",
  "answer": "38",
  "explanation": "Mỗi lớp số dư mod $3$ có $4$ số. Số cách chọn $3$ số tổng chia hết cho $3$ là $3C_4^3 + 4^3 = 12 + 64 = 76$.<br>Suy ra $P = \\dfrac{76}{C_{12}^3} = \\dfrac{76}{220} = \\dfrac{19}{55} \\Rightarrow 110P = 38$."
},
{
  "id": "cd4-p15",
  "type": "short",
  "question": "[Nâng cao — Dạng bảng bậc thang mod 3] Điền $6$ số thuộc tập $\\{0; 1; 2; 3; 4; 6\\}$ vào bảng bậc thang $3$ hàng (Hàng $1$ có $3$ ô, Hàng $2$ có $2$ ô, Hàng $3$ có $1$ ô) sao cho hiệu hai số bất kì cùng hàng hoặc cùng cột không chia hết cho $3$. Hỏi có bao nhiêu cách điền thỏa mãn?",
  "answer": "12",
  "explanation": "Phân lớp theo số dư mod $3$: Dư $0$ có $\\{0; 3; 6\\}$ ($3$ số), Dư $1$ có $\\{1; 4\\}$ ($2$ số), Dư $2$ có $\\{2\\}$ ($1$ số).<br>Vị trí mỗi nhóm số dư trên bảng bậc thang $3-2-1$ là duy nhất, nên số cách điền là $H = 3!\\cdot 2!\\cdot 1! = 6\\cdot 2\\cdot 1 = 12$."
},
{
  "id": "cd4-p16",
  "type": "short",
  "question": "[Nâng cao — Chia hết cho 10] Từ tập hợp $\\{1; 2; 3; \\dots; 10\\}$, chọn ngẫu nhiên đồng thời $2$ số. Gọi $P$ là xác suất để tích hai số được chọn chia hết cho $10$. Tính giá trị $45P$.",
  "answer": "13",
  "explanation": "Không gian mẫu $n(\\Omega) = C_{10}^2 = 45$. Tích hai số chia hết cho $10$ gồm $2$ trường hợp rời nhau:<br>• Một số là $10$ và số kia bất kì trong $9$ số còn lại: $9$ cặp.<br>• Một số là $5$ và số kia là số chẵn khác $10$ ($\\{2; 4; 6; 8\\}$): $4$ cặp.<br>Tổng $9 + 4 = 13$ cặp $\\Rightarrow P = \\dfrac{13}{45} \\Rightarrow 45P = 13$."
},
{
  "id": "cd4-p17",
  "type": "short",
  "question": "[Nâng cao — XS có điều kiện & Chia hết cho 5] Lập ngẫu nhiên một số tự nhiên có $3$ chữ số đôi một khác nhau từ tập $\\{0; 1; 2; 3; 4; 5\\}$. Gọi $P$ là xác suất để số đó chia hết cho $5$, biết rằng số đó là số chẵn. Tính giá trị $52P$.",
  "answer": "20",
  "explanation": "Số chẵn có $3$ chữ số khác nhau:<br>• Tận cùng là $0$: có $5\\cdot 4 = 20$ số (các số này đều chia hết cho $5$).<br>• Tận cùng là $2$ hoặc $4$: chọn chữ số đầu khác $0$ ($4$ cách), chữ số giữa ($4$ cách) $\\Rightarrow 2\\cdot 4\\cdot 4 = 32$ số (không chia hết cho $5$).<br>Tổng số chẵn là $20 + 32 = 52$, trong đó $20$ số chia hết cho $5 \\Rightarrow P = \\dfrac{20}{52} \\Rightarrow 52P = 20$."
},
{
  "id": "cd4-p18",
  "type": "short",
  "question": "[Nâng cao — Chia hết cho 4] Từ tập $\\{1; 2; 3; 4; 5\\}$, lập ngẫu nhiên một số tự nhiên có $4$ chữ số đôi một khác nhau. Gọi $P$ là xác suất để số lập được chia hết cho $4$. Tính giá trị $45P$.",
  "answer": "9",
  "explanation": "Không gian mẫu $n(\\Omega) = A_5^4 = 120$. Các cặp $2$ chữ số tận cùng chia hết cho $4$ từ $\\{1; 2; 3; 4; 5\\}$ là: $12, 24, 32, 52$ ($4$ cặp).<br>Với mỗi cặp tận cùng, chọn $2$ chữ số đầu từ $3$ chữ số còn lại có $A_3^2 = 6$ cách $\\Rightarrow n(A) = 4\\cdot 6 = 24$.<br>Vậy $P = \\dfrac{24}{120} = \\dfrac{1}{5} \\Rightarrow 45P = 9$."
},
{
  "id": "cd4-p19",
  "type": "short",
  "question": "[Nâng cao — Hiệu bình phương chia hết cho 3] Từ tập $\\{1; 2; 3; \\dots; 9\\}$, chọn ngẫu nhiên đồng thời $2$ số. Gọi $P$ là xác suất để hiệu bình phương của hai số đó chia hết cho $3$. Tính giá trị $36P$.",
  "answer": "18",
  "explanation": "Vì $x^2 \\equiv 0 \\pmod 3$ khi $x \\vdots 3$ và $x^2 \\equiv 1 \\pmod 3$ khi $x \\not\\vdots 3$, nên $a^2 - b^2 \\vdots 3$ khi và chỉ khi:<br>• Cả hai số cùng chia hết cho $3$ ($\\{3; 6; 9\\}$): $C_3^2 = 3$ cách.<br>• Hoặc cả hai số cùng không chia hết cho $3$ ($6$ số): $C_6^2 = 15$ cách.<br>Tổng $n(A) = 3 + 15 = 18$, $n(\\Omega) = C_9^2 = 36 \\Rightarrow 36P = 18$."
},
{
  "id": "cd4-p20",
  "type": "short",
  "question": "[Nâng cao — Tổng 2 số chia hết cho 4] Từ tập $\\{1; 2; 3; \\dots; 12\\}$, chọn ngẫu nhiên đồng thời $2$ số. Gọi $P$ là xác suất để tổng $2$ số đó chia hết cho $4$. Tính giá trị $66P$.",
  "answer": "15",
  "explanation": "Mỗi lớp số dư khi chia cho $4$ (dư $0, 1, 2, 3$) có đúng $3$ số. Tổng $2$ số chia hết cho $4$ khi:<br>• Cả hai cùng dư $0$: $C_3^2 = 3$ cách; &nbsp; • Cả hai cùng dư $2$: $C_3^2 = 3$ cách.<br>• Một số dư $1$ và một số dư $3$: $3\\cdot 3 = 9$ cách.<br>Tổng $n(A) = 3 + 3 + 9 = 15$, $n(\\Omega) = C_{12}^2 = 66 \\Rightarrow 66P = 15$."
},
{
  "id": "cd4-p21",
  "type": "short",
  "question": "[Nâng cao — Đa giác đều 9 đỉnh & Chia hết cho 3] Cho đa giác đều $9$ đỉnh $A_1A_2\\ldots A_9$. Chọn ngẫu nhiên $3$ đỉnh tạo thành một tam giác. Gọi $P$ là xác suất để tổng $3$ chỉ số của tam giác đó chia hết cho $3$ nhưng tam giác đó KHÔNG phải là tam giác đều. Tính giá trị $84P$.",
  "answer": "27",
  "explanation": "Chia $9$ chỉ số theo số dư mod $3$: $A_0 = \\{3; 6; 9\\}$, $A_1 = \\{1; 4; 7\\}$, $A_2 = \\{2; 5; 8\\}$.<br>Nhận xét: $3$ đỉnh cùng một lớp số dư mod $3$ tạo thành đúng $3$ tam giác đều nội tiếp đa giác.<br>Do đó, để tổng $3$ chỉ số chia hết cho $3$ nhưng không tạo thành tam giác đều, ta phải chọn đúng $1$ đỉnh ở mỗi lớp: $3\\cdot 3\\cdot 3 = 27$ tam giác.<br>Không gian mẫu $n(\\Omega) = C_9^3 = 84 \\Rightarrow P = \\dfrac{27}{84} \\Rightarrow 84P = 27$."
}
  ]
};
const cd4Topic = TOPICS_DATA.find((t) => t.id === "cd-4");
if (cd4Topic) {
  cd4Topic.examples.push(...ADVANCED_CD4_CONTENT.examples);
  cd4Topic.practice.push(...ADVANCED_CD4_CONTENT.practice);
  // Tách phần Thống kê sang Chuyên đề 13 để Chuyên đề 4 chuyên sâu về Xác suất
  cd4Topic.title = "Xác suất có điều kiện & Công thức Bayes (Chuyên sâu)";
  cd4Topic.summary = "Xác suất có điều kiện, công thức xác suất toàn phần, công thức Bayes và các bài toán xác suất – dấu hiệu chia hết nâng cao chuẩn đề TN THPT 2026.";
  cd4Topic.theory = cd4Topic.theory.filter((s) => !s.heading.includes("phân tán"));
  cd4Topic.examples = cd4Topic.examples.filter((e) => !e.title.includes("biến thiên") && !e.title.includes("tứ phân vị") && !e.title.includes("trung bình") && !e.title.includes("phương sai") && !e.title.includes("độ lệch chuẩn"));
  cd4Topic.practice = cd4Topic.practice.filter((p) => !["cd4-p2", "cd4-p7", "cd4-p8", "cd4-p10", "cd4-p12"].includes(p.id));
}

// Bổ sung Chuyên đề 13: Thống kê gộp chung cả 3 khối Lớp 10 – 11 – 12
const TOPIC_STATS_ALL_GRADES = {
  "id": "cd-13",
  "grade": "Lớp 10–11–12",
  "grades": [
"Lớp 10",
"Lớp 11",
"Lớp 12"
  ],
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
