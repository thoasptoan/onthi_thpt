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
  const extra = EXTRA_TOPIC_CONTENT[topic.id];
  if (extra) {
    topic.examples.push(...extra.examples);
    topic.practice.push(...extra.practice);
  }
});
