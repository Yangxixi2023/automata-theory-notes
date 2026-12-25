import { Lecture } from '../../types'

export const LECTURES_01_03: Lecture[] = [
  {
    id: 'lec01',
    number: 1,
    unit: 'unit1',
    title: '基础知识：数学工具、证明方法与形式语言',
    subtitle:
      '课程全景与计算先驱、集合与等价关系、半群/含幺半群/群与同态同构、图与树、四大证明方法、形式语言与运算',
    sourceFile: 'Unit I · 数学基础与形式语言',
    drivingQuestion:
      '在真正建造自动机之前，我们用怎样的数学语言精确定义“字符串”“语言”与“机器等价”，又依靠哪四类证明工具撑起整门课的定理大厦？',
    keyTakeaways: [
      '等价关系（自反、对称、传递）将集合划分为互不相交的等价类，是第 6 讲 DFA 最小化的基石',
      '代数层次：半群（封闭 $+$ 结合律）$\\to$ 含幺半群（加单位元，如 $(\\Sigma^*, \\cdot)$）$\\to$ 群（加逆元）；同构 $=$ 双射 $+$ 同态',
      '四大证明支柱：演绎证明、数学归纳法（普通/强/互归纳/结构归纳）、反证法、鸽巢原理',
      '严格区分三者：空串 $\\varepsilon$（长 $0$ 的串）、单串语言 $\\{\\varepsilon\\}$ 与空语言 $\\emptyset$，切忌混淆 $L^2$ 中的独立指数',
    ],
    relatedHomeworkIds: ['hw01-1', 'hw01-2', 'hw01-3'],
    sections: [
      {
        id: 'lec01-roadmap',
        title: '课程定位、计算先驱与谱系全景',
        summary: '从 Ada、Babbage、von Neumann 到 Turing，在 Chomsky 谱系中定位整门课的知识版图',
        blocks: [
          {
            type: 'prose',
            text: '形式语言与自动机在软件学科知识链中承上启下：**理论数学 $\\to$ 离散数学 $\\to$ 本课程 $\\to$ 编译原理 $\\to$ 高级专业课程**。形式语言理论专注刻画**语法结构**（哪些符号序列合法），而不纠缠具体语义；软件学科虽然年轻，其计算思想却源自跨越两百年的四位先驱：',
          },
          {
            type: 'table',
            caption: '计算理论与软件学科四位奠基先驱',
            headers: ['先驱人物', '代表工作与核心思想', '历史地位'],
            rows: [
              [
                '**阿达·拜伦（Ada Lovelace, 1815–1852）**',
                '提出循环与子程序概念，为分析机拟定算法并绘制首份程序设计流程图',
                '公认的“第一位给计算机写程序的人”',
              ],
              [
                '**查尔斯·巴贝奇（Charles Babbage, 1792–1871）**',
                '提出差分机与可执行循环语句的通用**分析机**设计蓝图',
                '可编程通用计算机的机械时代先驱',
              ],
              [
                '**约翰·冯·诺伊曼（John von Neumann, 1903–1957）**',
                '1945 年发表“101 页报告”，确立二进制运算与五大功能组件存储程序架构',
                '现代计算机体系结构与理论计算机科学奠基者',
              ],
              [
                '**艾伦·图灵（Alan Turing, 1912–1954）**',
                '提出图灵机数学模型界定算法与可计算性边界，二战研制 Bombe 破译 Enigma',
                '计算理论与人工智能之父，图灵奖命名由来',
              ],
            ],
          },
          {
            type: 'prose',
            text: '整门课沿着 Chomsky 谱系逐层攀升：**正则语言（DFA / NFA / 正则表示 / 正则文法）$\\to$ 上下文无关语言（CFG / PDA / DPDA）$\\to$ 递归与递归可枚举语言（图灵机、可判定性与计算复杂性）**。点击下方谱系任意层级可提前俯瞰全课全貌：',
          },
          {
            type: 'visualizer',
            viz: { type: 'hierarchy' },
          },
        ],
      },
      {
        id: 'lec01-algebra',
        title: '集合、等价关系与代数结构',
        summary: '从幂集与等价类划分，到半群、含幺半群 $(\\Sigma^*, \\cdot)$、群、同态映像与同构',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '幂集、笛卡尔积与等价关系划分',
            body: '- **幂集 $2^S$**：集合 $S$ 的全部子集构成的集合，基数 $|2^S| = 2^{|S|}$。\n- **笛卡尔积 $A \\times B$**：全部有序对 $\\{(a, b) \\mid a \\in A,\\; b \\in B\\}$，基数 $|A \\times B| = |A||B|$；其任意子集 $R \\subseteq A \\times B$ 称为二元**关系**。\n- **等价关系与等价类**：若集合 $A$ 上的关系 $R$ 同时满足**自反性**（$xRx$）、**对称性**（$xRy \\Rightarrow yRx$）和**传递性**（$xRy \\land yRz \\Rightarrow xRz$），则称 $R$ 为等价关系。元素 $x$ 的等价类 $[x]_R = \\{y \\in A \\mid xRy\\}$ 将 $A$ 精确划分为互不相交的非空子集块——这正是第 6 讲 DFA 状态不可区分关系与极小化的代数根基。',
          },
          {
            type: 'table',
            caption: '第一讲核心代数结构与保运算映射速查',
            headers: ['代数概念', '形式化定义与核心条件', '典型例题与课程落点'],
            rows: [
              [
                '**半群 $(S, *)$**',
                '非空集 $S$ 上封闭且满足**结合律** $(a*b)*c = a*(b*c)$ 的二元运算；若再满足交换律称可交换半群',
                '$(2^S, \\cup)$、$(2^S, \\cap)$ 是半群；$(\\mathbb{Z}, -)$ 因 $(a-b)-c \\neq a-(b-c)$ 不是半群',
              ],
              [
                '**含幺半群（幺半群）**',
                '存在**单位元（幺元）** $e \\in S$ 使 $\\forall a \\in S,\\; e*a = a*e = a$ 的半群',
                '$(\\Sigma^*, \\cdot)$ 以空串 $\\varepsilon$ 为单位元，是最核心的自由含幺半群',
              ],
              [
                '**群 $(S, *)$**',
                '含幺半群且每个元素 $a \\in S$ 均有**逆元** $a^{-1} \\in S$ 使 $a*a^{-1} = a^{-1}*a = e$',
                '$(\\mathbb{Q}\\setminus\\{0\\}, \\cdot)$ 以 $1$ 为单位元、$1/a$ 为逆元',
              ],
              [
                '**同态与同态映像**',
                '处处有定义的映射 $f: (S,*) \\to (T,\\circ)$ 满足 $\\forall a,b \\in S,\\; f(a*b) = f(a)\\circ f(b)$；若 $f$ 为**满射**，称 $T$ 是 $S$ 的**同态映像**',
                'HW1 第 2 题：$f: (\\{0,1\\}^*, \\cdot) \\to (\\{0,1\\}, \\oplus)$ 按串中 $1$ 的奇偶性映射，是满射同态但非单射（非同构）',
              ],
              [
                '**同构**',
                '既是**双射**（单射 $+$ 满射）又是**同态**的映射；其逆映射 $f^{-1}: (T,\\circ) \\to (S,*)$ 必然存在且同为同构',
                'HW1 第 1 题：两个 $3$ 元运算表均同构于模 $3$ 加法群 $\\mathbb{Z}_3$',
              ],
            ],
          },
          {
            type: 'pattern',
            title: '证明两半群同构的标准化四步模板（HW1 第 1 题）',
            steps: [
              '**定义全域映射 $f: S \\to T$**：优先找代数不变量锁定对应关系——单位元必映到单位元、幂等元映到幂等元、元素的阶保持一致（如 HW1 第 1 题由单位元立得 $f(a)=y$）。',
              '**证明单射（Injective）**：任意 $u \\neq v \\in S$ 均有 $f(u) \\neq f(v)$（有限集逐一核对无重复像）。',
              '**证明满射（Surjective）**：对每个 $t \\in T$ 均有 $s \\in S$ 使 $f(s)=t$（像集覆盖整个 $T$）。',
              '**逐项验证保运算性**：证明对一切 $u, v \\in S$ 均有 $f(u * v) = f(u) \\circ f(v)$（有限集可列完备核验表）。若要证**非同构**，只需指出 $f$ 非单射（举两不同元素同像）或非满射，或两集合基数不等。',
            ],
          },
        ],
      },
      {
        id: 'lec01-graphs',
        title: '有向图、路径体系与树结构',
        summary: '精确区分本课程采用的通路、路径、简单路径与回路术语，以及树的层级与高度约定',
        blocks: [
          {
            type: 'prose',
            text: '自动机的状态转移图本质上是带边标签的有向图 $G = \\langle V, E \\rangle$（称为**标记图**），而上下文无关文法的派生结构是一棵有序**树**。本课程对图上行走序列的命名有一套精确且严格递增的约束阶梯，务必准确辨析：',
          },
          {
            type: 'table',
            caption: '本课程图、路径与树术语精确对照表',
            headers: ['术语', '本课程严格定义', '关键辨析与课程对应'],
            rows: [
              [
                '**通路（Walk）**',
                '首尾相接的有向边序列，允许重复边与重复顶点',
                '自动机沿输入串 $w$ 连续转移形成的最一般运行轨迹',
              ],
              [
                '**路径（Path）**',
                '**没有重复边**的通路（允许顶点重复）',
                '经典“一笔画”问题实质上是寻找经过图中所有边的路径',
              ],
              [
                '**简单路径（Simple Path）**',
                '**没有重复顶点**的路径（自然也不含重复边）',
                '长度至多为 $|V|-1$，对应状态图中不绕环的最短直达轨迹',
              ],
              [
                '**回路 / 环（Cycle）**',
                '起点与终点重合的通路（闭通路）',
                '自动机中产生无限语言（闭包重复）的充要拓扑结构',
              ],
              [
                '**简单回路（Simple Cycle）**',
                '除起点与终点重合外，**其余顶点均不重复**的回路',
                '正则泵引理靠鸽巢原理截出的最小可泵送环段',
              ],
              [
                '**树与树的高度**',
                '无环连通有向图，有唯一**根结点**（第 $0$ 层）与无出边的**叶结点**；**树高**定义为所有结点的最大层数',
                '若根在第 $0$ 层、最深叶在第 $3$ 层，则树高为 $3$（第 7 讲语法树与第 9 讲 CFL 泵引理核心参数）',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec01-proofs',
        title: '贯穿全课的四大证明方法',
        summary: '演绎推理、四类数学归纳法、反证法与鸽巢原理——每个核心定理背后都能找到它们的身影',
        blocks: [
          {
            type: 'list',
            items: [
              '**一、演绎证明（Deductive Proof）**：从前提按公理与逻辑规则推演结论。`If-Then` 证法以条件推结论（如由 $x+y=1$ 与 $x^2-y^2=(x+y)(x-y)$ 推出 $x^2-y^2=x-y$）；`If-and-only-if`（当且仅当）必拆为 $\\Rightarrow$ 与 $\\Leftarrow$ 双向证明；**集合相等** $R = S$ 必拆为双向包含 $R \\subseteq S$ 与 $S \\subseteq R$（后续证明两自动机语言相等 $L(M_1)=L(M_2)$ 的通用骨架）。',
              '**二、数学归纳法四形态**：① **普通归纳法**（$P(1)$ 与 $P(n)\\Rightarrow P(n+1)$）；② **强归纳法**（$P(0)$ 与 $(\\forall k < n,\\; P(k)) \\Rightarrow P(n)$，适合推导步数与树高归纳）；③ **互归纳法（Mutual Induction）**（将若干耦合性质打包为合取 $H(n) = P_1(n) \\land \\cdots \\land P_m(n)$ 一并归纳——第 2 讲证明 DFA 语言正确性的标准模板）；④ **结构归纳法**（针对递归定义的集合 $S$，先证基础元满足性质 $P$，再证构造算子 $f$ 保持性质 $P$）。',
              '**三、反证法（Proof by Contradiction）**：逻辑根基是**原命题与逆否命题等价** $(A \\Rightarrow B) \\equiv (\\neg B \\Rightarrow \\neg A)$。反设结论不成立，导出与前提或已知定理的矛盾——全课泵引理证非正则/非 CFL 与图灵机不可判定性证明全以此为核心。',
              '**四、鸽巢原理（Pigeonhole Principle）**：将 $n+1$ 只（或更多）鸽子放进 $n$ 个鸽笼，必有至少一个鸽笼含 $\\ge 2$ 只鸽子。在 DFA 中，读入长度为 $n$ 的串会经过 $n+1$ 个状态（若仅有 $n$ 个状态），必然出现重复状态，直接催生正则泵引理！',
            ],
          },
          {
            type: 'table',
            caption: '课堂三大经典证明微范例速览',
            headers: ['证明方法', '课堂经典例题', '核心构造与关键一步'],
            rows: [
              [
                '**结构归纳法**',
                '算术表达式集合 $S$（基础：数字或变量；归纳：若 $P, R \\in S$ 则 $P+R,\\; P*R,\\; (P) \\in S$），证每式左右括号数目相等',
                '基础元均含 $0$ 个 `(` 与 $0$ 个 `)`；归纳步中 $P+R$、$P*R$ 将左右括号数分别相加保持相等，$(P)$ 左右各增 $1$ 仍相等',
              ],
              [
                '**反证法**',
                '求证 $\\sqrt{2}$ 是无理数',
                '反设 $\\sqrt{2} = n/m$ 且正整数 $n, m$ 互素 $\\Rightarrow 2m^2 = n^2 \\Rightarrow 2 \\mid n$；令 $n = 2k$ 代入得 $m^2 = 2k^2 \\Rightarrow 2 \\mid m$，与 $n, m$ 互素矛盾',
              ],
              [
                '**鸽巢原理**',
                '在 $2\\text{ cm} \\times 2\\text{ cm}$ 正方形内任取 $5$ 点，必有两点距离 $\\le \\sqrt{2}\\text{ cm}$',
                '将大正方形均分为 $4$ 个 $1\\text{ cm} \\times 1\\text{ cm}$ 小格（对角线长 $\\sqrt{2}\\text{ cm}$），$5$ 点入 $4$ 格必有两点同格，间距 $\\le \\sqrt{2}\\text{ cm}$',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec01-languages',
        title: '字符串、形式语言与运算体系',
        summary: '厘清字符串与语言两个层级，彻底告别 $\\varepsilon$、$\\{\\varepsilon\\}$、$\\emptyset$ 混淆与 $L^2$ 独立指数陷阱',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '字母表、字符串与形式语言运算',
            body: '设有限非空集合 $\\Sigma$ 为**字母表**，其上有限字符序列称为**字符串**（长度记作 $|w|$，满足 $|uv| = |u| + |v|$）。**空串** $\\varepsilon$ 满足 $|\\varepsilon| = 0$ 且 $\\varepsilon w = w\\varepsilon = w$，是连接运算的单位元（故 $(\\Sigma^*, \\cdot)$ 构成含幺半群）。串的幂定义为 $w^0 = \\varepsilon,\\; w^n = \\underbrace{ww\\cdots w}_n$；字母表闭包为 $\\Sigma^*$（含 $\\varepsilon$），正闭包为 $\\Sigma^+ = \\Sigma^* - \\{\\varepsilon\\}$。\n任何子集 $L \\subseteq \\Sigma^*$ 称为 $\\Sigma$ 上的一个**形式语言**（从形式语言视角看，简化汉语主谓句集合 $D = A^+\\text{的} \\cup \\{\\varepsilon\\},\\; S = DNVDN$ 也是合法句子构成的语言）。语言基本运算包括：\n- **集合运算**：并 $L_1 \\cup L_2$、交 $L_1 \\cap L_2$、差 $L_1 - L_2$、补 $\\overline{L} = \\Sigma^* - L$；\n- **反转**：$L^R = \\{w^R \\mid w \\in L\\}$（例：$\\{a^n b^n \\mid n \\ge 0\\}^R = \\{b^n a^n \\mid n \\ge 0\\}$）；\n- **连接与幂**：$L_1 L_2 = \\{xy \\mid x \\in L_1,\\; y \\in L_2\\}$；对**任意语言**均规定 $L^0 = \\{\\varepsilon\\}$，且 $L^k = L^{k-1}L$；\n- **Kleene 闭包与正闭包**：',
            math: 'L^* = \\bigcup_{i=0}^{\\infty} L^i = L^0 \\cup L^1 \\cup L^2 \\cup \\cdots, \\qquad L^+ = \\bigcup_{i=1}^{\\infty} L^i = L^1 \\cup L^2 \\cup \\cdots',
          },
          {
            type: 'compare',
            leftTitle: '三个极易混淆的“空”对象',
            leftItems: [
              '$\\varepsilon$：**字符串**（$|\\varepsilon|=0$，不是语言！），是串连接的**单位元**（$\\varepsilon w = w\\varepsilon = w$），满足 $w^0 = \\varepsilon$。',
              '$\\{\\varepsilon\\}$：**单元素语言**（$|\\{\\varepsilon\\}|=1$），是语言连接的**单位元**（$\\{\\varepsilon\\} L = L\\{\\varepsilon\\} = L$），且 $\\{\\varepsilon\\}^* = \\{\\varepsilon\\}$。',
              '$\\emptyset$：**空语言**（$|\\emptyset|=0$），是语言连接的**零元**（$\\emptyset L = L\\emptyset = \\emptyset$），但因 $\\emptyset^0 = \\{\\varepsilon\\}$，故 $\\emptyset^* = \\{\\varepsilon\\}$ 而 $\\emptyset^+ = \\emptyset$！',
            ],
            rightTitle: '语言幂与闭包的高频考坑',
            rightItems: [
              '**独立指数陷阱**：若 $L = \\{a^n b^n \\mid n \\ge 0\\}$，则 $L^2 = \\{a^n b^n a^m b^m \\mid n, m \\ge 0\\}$（如 $aabbaaabbb \\in L^2$），两因子各自独立选指数，**绝非** $\\{a^{2n}b^{2n}\\}$ 或 $\\{a^n b^n a^n b^n\\}$！',
              '**$\\varepsilon$ 与 $L^*, L^+$**：$\\varepsilon$ 永远属于 $L^*$（含 $L=\\emptyset$）；而 $\\varepsilon \\in L^+ \\iff \\varepsilon \\in L$，故等式 $L^+ = L^* - \\{\\varepsilon\\}$ 仅当 $\\varepsilon \\notin L$ 时成立。',
              '**有穷闭包**：全宇宙只有 $\\emptyset$ 和 $\\{\\varepsilon\\}$ 两个语言的 $*$ 闭包仍是有穷集（HW4 思考题）。',
            ],
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '半群同态 / 同构证明',
        trigger: '给出两张运算表或映射 $f: A^* \\to A$ 证明同态/同构（HW1 第 1、2 题）',
        template:
          '同构 $=$ 双射 $+$ 保运算 $f(u*v)=f(u)\\circ f(v)$：先靠单位元锁定映射，再验证单射、满射并逐项核对运算表；否定同构直接举出两不同元素映到同一像（或非满射）。',
      },
      {
        name: '判断长串是否属于 $L^*$',
        trigger: '给定有限词典 $L$ 与目标串 $w$，判 $w \\in L^*$（HW1 第 3 题）',
        template:
          '先观察词典 $L$ 是否无前缀歧义（如 $\\{ab, aa, baa\\}$）：是则从左到右唯一贪心切分；若有歧义则用区间/前缀动态规划判定是否存在合法切分。',
      },
    ],
  },

  {
    id: 'lec02',
    number: 2,
    unit: 'unit1',
    title: '确定有限自动机（DFA）',
    subtitle: 'DFA 形式五元组、扩展转移函数 $\\delta^*$、互归纳正确性证明与六大 DFA 构造范式',
    sourceFile: 'Unit I · 确定有限自动机',
    drivingQuestion:
      '如何用一台只有有限个状态、每步完全确定的极简机器精确识别一类字符串集合？“有限状态”究竟在帮我们记住什么，又在何处触及能力边界？',
    keyTakeaways: [
      'DFA 五元组 $M=(Q,\\Sigma,\\delta,q_0,F)$：唯一初态，全定义单值转移 $\\delta: Q \\times \\Sigma \\to Q$，终态集 $F$ 可空可多',
      '扩展转移函数 $\\delta^*(q, w\\sigma) = \\delta(\\delta^*(q,w), \\sigma)$ 满足路径拆分律 $\\delta^*(q, xy)=\\delta^*(\\delta^*(q,x),y)$',
      '证明 DFA 语言正确性必用互归纳法：为全部状态写出语义不变量并同时对 $|w|$ 归纳',
      '六大构造范式：模式匹配/避雷、滑窗（倒数第 $k$ 位需 $2^k$ 态）、积编码、陷阱状态、独立初态、二进制模余递推',
    ],
    relatedHomeworkIds: ['hw02-1', 'hw02-2', 'hw02-3', 'hw02-4', 'hw02-b1', 'hw02-b2', 'hw02-b3'],
    sections: [
      {
        id: 'lec02-def',
        title: 'DFA 的形式化定义与等价表示',
        summary: '“确定性”意味着在任意状态读入任意输入符号，后继状态既存在又唯一',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '确定有限自动机（DFA）五元组',
            body: '确定有限自动机是一个五元组 $M = (Q, \\Sigma, \\delta, q_0, F)$：\n- $Q$：有限非空状态集合；\n- $\\Sigma$：有限输入字母表；\n- $\\delta: Q \\times \\Sigma \\to Q$：**全定义、单值**状态转移函数（“确定”即指对每个状态 $q \\in Q$ 和每个符号 $a \\in \\Sigma$，恰有唯一一条出边指向确定的后继状态）；\n- $q_0 \\in Q$：**唯一**初始状态（图中以 `Start` 入箭头标示）；\n- $F \\subseteq Q$：终态（接受状态）集合，允许为空集（$F = \\emptyset$）、多状态，亦允许包含 $q_0$（图中以双圆圈标示）。',
          },
          {
            type: 'table',
            caption: 'DFA 的三种等价表示方式对比',
            headers: ['表示方式', '核心记号规范', '最佳适用场景'],
            rows: [
              [
                '**状态转移图**',
                '单圆圈非终态、双圆圈终态、入箭头标唯一初态、有向边标输入字符',
                '状态数较少（$\\le 10$）时最直观，适合思路推演与课堂画图',
              ],
              [
                '**状态转移表**',
                '行头用 $\\to$ 标初态、$*$ 标终态；每一格唯一填入 $\\delta(q, a)$，与 $\\delta$ 一一对应',
                '适合程序查表执行、系统校验全定义性以及第 6 讲填表最小化',
              ],
              [
                '**数学函数五元组**',
                '显式给出集合 $Q, F$ 与解析转移公式 $\\delta(q, a)$',
                '状态数量庞大但规律整齐时（如 $2^{10}=1024$ 态滑窗或 $m \\times n$ 网格）最简洁严谨',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec02-delta-star',
        title: '扩展转移函数、路径拆分律与正则语言',
        summary: '从单字符转移 $\\delta$ 递归升维到整串转移 $\\delta^*$，进而严格刻画正则语言',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '扩展转移函数 $\\delta^*: Q \\times \\Sigma^* \\to Q$ 与正则语言',
            body: '为了描述 DFA 读入整个字符串后的落点，递归定义扩展转移函数 $\\delta^*: Q \\times \\Sigma^* \\to Q$（注意输入为状态与字符串，输出为单个状态，特别地 $\\delta^*(q, \\varepsilon) = q$ 而不是 $\\varepsilon$）。图论上，$\\delta^*(q, w) = q\'$ 当且仅当状态图中从 $q$ 到 $q\'$ 存在唯一一条标记为 $w$ 的通路。\n由 $M$ 接受的全部串构成其语言 $L(M)$；若存在至少一台 DFA 识别语言 $L$，则称 $L$ 为**正则语言（Regular Language）**。任意有穷语言必为正则语言，且同一个正则语言对应无穷多台等价 DFA。',
            math: '\\delta^*(q, \\varepsilon) = q, \\qquad \\delta^*(q, w\\sigma) = \\delta\\big(\\delta^*(q, w),\\; \\sigma\\big), \\qquad L(M) = \\{w \\in \\Sigma^* \\mid \\delta^*(q_0, w) \\in F\\}',
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '路径拆分（复合）定理（HW2 第 1 题）',
            body: '对任意状态 $q \\in Q$ 以及任意字符串 $x, y \\in \\Sigma^*$，若 $\\delta^*(q, x) = r$ 且 $\\delta^*(r, y) = s$，则 $\\delta^*(q, xy) = s$，即整串转移可任意截断分步计算：',
            math: '\\delta^*(q, xy) = \\delta^*\\big(\\delta^*(q, x),\\; y\\big)',
          },
          {
            type: 'prose',
            text: '**证明关键**：因为 $\\delta^*$ 按串的**最末一个字符**递归定义，固定 $q, x$ 后必须**对后半串长度 $|y|$ 做数学归纳**（基础 $|y|=0$ 得 $\\delta^*(q, x\\varepsilon) = \\delta^*(q, x) = \\delta^*(\\delta^*(q, x), \\varepsilon)$；归纳步令 $y = u\\sigma$，依定义与假设立得 $\\delta^*(q, xu\\sigma) = \\delta(\\delta^*(q, xu), \\sigma) = \\delta(\\delta^*(\\delta^*(q, x), u), \\sigma) = \\delta^*(\\delta^*(q, x), u\\sigma)$）。另外务必警惕空串边界：若状态 $q_4$ 读任何单字符都进陷阱 $q_5$，则仅有 $\\forall x \\in \\Sigma^+,\\; \\delta^*(q_4, x) = q_5$，而对 $x = \\varepsilon$ 仍停在 $\\delta^*(q_4, \\varepsilon) = q_4$！',
          },
        ],
      },
      {
        id: 'lec02-mutual-induction',
        title: '证明 DFA 正确性：互归纳法标准模板',
        summary: '单独归纳终态条件必然断链；把所有状态的语义不变量打包一并归纳，逻辑才能严丝合缝',
        blocks: [
          {
            type: 'prose',
            text: '设计出 DFA 后，如何严格证明它恰好识别目标语言 $L$（既不漏收也不误收）？以课堂经典的 **$4$ 状态奇偶网格 DFA** 为范例：输入字母表 $\\Sigma = \\{0, 1\\}$，目标语言 $L = \\{w \\in \\{0,1\\}^* \\mid \\#_0(w)\\text{ 与 }\\#_1(w)\\text{ 同奇偶}\\}$（即偶数长度二进制串）。其转移表与各状态语义如下：',
          },
          {
            type: 'table',
            caption: '课堂范例：4 状态同奇偶 DFA 转移表与状态语义不变量',
            headers: ['状态', '读入 $0$', '读入 $1$', '语义不变量（已读串 $w$ 满足的性质）'],
            rows: [
              ['$\\to *\\, q_0$', '$q_2$', '$q_1$', '$\\#_0(w)$ 偶且 $\\#_1(w)$ 偶（接受）'],
              ['$q_1$', '$q_3$', '$q_0$', '$\\#_0(w)$ 偶且 $\\#_1(w)$ 奇'],
              ['$q_2$', '$q_0$', '$q_3$', '$\\#_0(w)$ 奇且 $\\#_1(w)$ 偶'],
              ['$*\\, q_3$', '$q_1$', '$q_2$', '$\\#_0(w)$ 奇且 $\\#_1(w)$ 奇（接受）'],
            ],
          },
          {
            type: 'pattern',
            title: '互归纳法完整证明范例（HW2 第 4 题通用骨架）',
            steps: [
              '**建立全状态语义合取命题 $H(w)$**：对任意 $w \\in \\{0,1\\}^*$，同时断言四条充要命题：$P_0(w):\\; \\delta^*(q_0, w) = q_0 \\iff (\\#_0\\text{ 偶}, \\#_1\\text{ 偶})$；$P_1(w):\\; \\delta^*(q_0, w) = q_1 \\iff (\\#_0\\text{ 偶}, \\#_1\\text{ 奇})$；$P_2(w):\\; \\delta^*(q_0, w) = q_2 \\iff (\\#_0\\text{ 奇}, \\#_1\\text{ 偶})$；$P_3(w):\\; \\delta^*(q_0, w) = q_3 \\iff (\\#_0\\text{ 奇}, \\#_1\\text{ 奇})$。',
              '**归纳基础（$|w| = 0$，即 $w = \\varepsilon$）**：$\\#_0(\\varepsilon) = \\#_1(\\varepsilon) = 0$（均为偶数），且 $\\delta^*(q_0, \\varepsilon) = q_0$，故 $P_0(\\varepsilon)$ 两端同真，$P_1(\\varepsilon), P_2(\\varepsilon), P_3(\\varepsilon)$ 两端同假，$H(\\varepsilon)$ 成立。',
              '**归纳假设**：设对一切长度为 $n$（$n \\ge 0$）的串 $u \\in \\{0,1\\}^*$，$H(u) = P_0(u) \\land P_1(u) \\land P_2(u) \\land P_3(u)$ 成立。',
              '**归纳步骤（$|w| = n + 1$，令 $w = ua$，$a \\in \\{0,1\\}$）**：由 $\\delta^*(q_0, ua) = \\delta(\\delta^*(q_0, u), a)$ 查表逐态反推。以 $q_0$ 为例：$\\delta^*(q_0, ua) = q_0 \\iff (\\delta^*(q_0, u)=q_2 \\land a=0) \\lor (\\delta^*(q_0, u)=q_1 \\land a=1)$；代入归纳假设 $P_2(u)$ 与 $P_1(u)$，即等价于“（$u$ 为奇 $0$ 偶 $1$ 且末位为 $0$）或（$u$ 为偶 $0$ 奇 $1$ 且末位为 $1$）”，恰好当且仅当 $w = ua$ 为偶 $0$ 偶 $1$！$q_1, q_2, q_3$ 三态完全对称，故 $H(w)$ 成立。',
              '**汇总终态得证 $L(M) = L$**：由 $P_0(w)$ 与 $P_3(w)$，$w \\in L(M) \\iff \\delta^*(q_0, w) \\in \\{q_0, q_3\\} \\iff \\#_0(w)$ 与 $\\#_1(w)$ 同奇偶 $\\iff w \\in L$。$\\square$',
            ],
            insight:
              '之所以不能只对终态写归纳假设，是因为归纳步推证 $q_0$ 时需要调用非终态 $q_1, q_2$ 的语义——只有把全部状态一起放进归纳假设，证明链条才会完全自洽。',
          },
        ],
      },
      {
        id: 'lec02-patterns',
        title: '六大 DFA 构造范式与交互演示',
        summary: '设计 DFA 的秘诀不是碰运气连边，而是先为每个状态定好一句精准的“最小语义记忆”',
        blocks: [
          {
            type: 'prose',
            text: '有限自动机没有额外存储带，**状态就是它唯一的记忆载体**。课堂围绕从基础模式匹配到模余算术的十余道例题，沉淀出六大高度复用的 DFA 构造范式。下面先通过三台核心交互自动机亲手体验失配回退、滑窗记忆与模余递推：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: '范式一（子串避雷 + 陷阱状态）：不含子串 $100$ 的 $4$ 状态 DFA',
                alphabet: ['0', '1'],
                viewBox: [640, 220],
                nodes: [
                  { id: 'eps', label: 'ε', x: 95, y: 115, isStart: true, isAccept: true, caption: '无进展/安全' },
                  { id: '1', label: '1', x: 255, y: 115, isAccept: true, caption: '末尾匹配 1' },
                  { id: '10', label: '10', x: 415, y: 115, isAccept: true, caption: '末尾匹配 10' },
                  { id: '100', label: '100', x: 565, y: 115, caption: '已含 100 (陷阱)' },
                ],
                edges: [
                  { from: 'eps', to: 'eps', label: '0', loopAngle: -90 },
                  { from: 'eps', to: '1', label: '1' },
                  { from: '1', to: '1', label: '1', loopAngle: -90 },
                  { from: '1', to: '10', label: '0', curve: -20 },
                  { from: '10', to: '1', label: '1', curve: -20 },
                  { from: '10', to: '100', label: '0' },
                  { from: '100', to: '100', label: '0,1', loopAngle: -90 },
                ],
                presets: [
                  { input: '010101', note: '在状态 10 遇 1 回退到 1，全程安全接受' },
                  { input: '11001', note: '命中子串 100 锁死在陷阱态，拒绝' },
                  { input: '', note: '空串不含 100，初态即终态' },
                ],
              },
            },
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: '范式二（滑动窗口记忆）：倒数第 $2$ 位是 $1$ 的 $4$ 状态极小 DFA（倒数第 $k$ 位需 $2^k$ 态）',
                alphabet: ['0', '1'],
                viewBox: [620, 255],
                nodes: [
                  { id: '00', label: '00', x: 145, y: 78, isStart: true, caption: '近两位 00/初始' },
                  { id: '01', label: '01', x: 455, y: 78, caption: '近两位 01' },
                  { id: '10', label: '10', x: 145, y: 192, isAccept: true, caption: '近两位 10' },
                  { id: '11', label: '11', x: 455, y: 192, isAccept: true, caption: '近两位 11' },
                ],
                edges: [
                  { from: '00', to: '00', label: '0', loopAngle: 180 },
                  { from: '00', to: '01', label: '1' },
                  { from: '01', to: '10', label: '0', curve: -18 },
                  { from: '01', to: '11', label: '1' },
                  { from: '10', to: '00', label: '0' },
                  { from: '10', to: '01', label: '1', curve: -18 },
                  { from: '11', to: '10', label: '0' },
                  { from: '11', to: '11', label: '1', loopAngle: 0 },
                ],
                presets: [
                  { input: '010', note: '近两位 10，倒数第 2 位是 1 → 接受' },
                  { input: '111', note: '近两位 11 → 接受' },
                  { input: '101', note: '近两位 01，倒数第 2 位是 0 → 拒绝' },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '将滑窗范式推广到“倒数第 $k$ 位是 $1$”：DFA 必须记住最近读入的 $k$ 位移位寄存器状态（每来新位丢弃最左位），因此倒数第 $1$ 位需 $2$ 态、倒数第 $2$ 位需 $4$ 态、倒数第 $3$ 位需 $8$ 态，而**倒数第 $10$ 位是 $1$ 至少需要 $2^{10} = 1024$ 个状态**（第 3 讲将看到 NFA 只需 $11$ 个状态！）。再看将“独立初态 $+$ 陷阱状态 $+$ 模余递推”融为一体的经典二进制整除自动机：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: '范式三（独立初态 + 二进制模余递推）：以 $1$ 开头且二进制值被 $3$ 整除的 $5$ 状态 DFA',
                alphabet: ['0', '1'],
                viewBox: [640, 290],
                nodes: [
                  { id: 'q0', label: 'q0', x: 95, y: 145, isStart: true, caption: '初态 (判首位)' },
                  { id: 'dead', label: '×', x: 225, y: 225, caption: '陷阱 (0 开头)' },
                  { id: 'r1', label: 'r1', x: 265, y: 85, caption: '余数 1' },
                  { id: 'r0', label: 'r0', x: 505, y: 85, isAccept: true, caption: '余数 0 (整除)' },
                  { id: 'r2', label: 'r2', x: 475, y: 225, caption: '余数 2' },
                ],
                edges: [
                  { from: 'q0', to: 'r1', label: '1' },
                  { from: 'q0', to: 'dead', label: '0' },
                  { from: 'dead', to: 'dead', label: '0,1', loopAngle: 0 },
                  { from: 'r0', to: 'r0', label: '0', loopAngle: 0 },
                  { from: 'r0', to: 'r1', label: '1', curve: -22 },
                  { from: 'r1', to: 'r0', label: '1', curve: -22 },
                  { from: 'r1', to: 'r2', label: '0', curve: -22 },
                  { from: 'r2', to: 'r1', label: '0', curve: -22 },
                  { from: 'r2', to: 'r2', label: '1', loopAngle: 0 },
                ],
                presets: [
                  { input: '110', note: '二进制 110 = 6，余数 0 → 接受' },
                  { input: '1001', note: '二进制 1001 = 9，余数 0 → 接受' },
                  { input: '101', note: '二进制 101 = 5，余数 2 → 拒绝' },
                  { input: '011', note: '以 0 开头直接落入陷阱态 → 拒绝' },
                ],
              },
            },
          },
          {
            type: 'table',
            caption: '第二讲六大 DFA 构造范式与课堂代表例题全景速查',
            headers: ['构造范式', '状态语义设计套路', '课堂经典例题与状态规模'],
            rows: [
              [
                '**1. 前缀匹配 / 子串避雷**',
                '状态记“当前后缀匹配目标串的最长前缀”；失配时回退到最长仍有效的次前缀',
                '不含 $100$（$4$ 态 $\\{\\varepsilon, 1, 10, 100\\}$）；前缀为 $ab$（$4$ 态）；首尾均为 $a$ 即 $\\{awa\\}$（$4$ 态）',
              ],
              [
                '**2. 滑动窗口与冗余合并**',
                '先用移位窗口记住最近 $k$ 位字符，再合并转移与终态行为等价的冗余状态',
                '倒数第 $k$ 位为 $1$（$2^k$ 态，$k=10 \\Rightarrow 1024$ 态）；任意长 $\\le 3$ 子串至多含一个 $1$（由 $16$ 态滑窗化简为 $4$ 态 $\\{\\text{初态}, 1, 10, 11\\}$）',
              ],
              [
                '**3. 乘积 / 多元状态编码**',
                '用多元组 $(a, b)$ 并行维护两个互相独立的有穷属性',
                '$3 \\mid \\#_1 \\land 2 \\mid \\#_0$（$3 \\times 2 = 6$ 态网格 $ij$，转移按 $(i+1)\\bmod 3$ 与 $(j+1)\\bmod 2$）；$\\#_a=2 \\land \\#_b=2$（$3\\times 3 + 1 = 10$ 态）',
              ],
              [
                '**4. 陷阱 / 死状态吸收**',
                '遇到不可逆违规（非法前缀、禁串出现、计数越界）立即落入自环吸收死态',
                '$a^* b^*$（$3$ 态，遇 $ba$ 进死态）；$\\{a^n b \\mid n \\ge 0\\}$（$3$ 态）；长度或前缀超标立即锁死',
              ],
              [
                '**5. 独立初态隔离首字符与空串**',
                '当要求 $w \\neq \\varepsilon$ 或约束首字符时，专设无入边的初态处理第 $1$ 位，拒绝 $\\varepsilon$',
                '$w \\neq \\varepsilon$ 且 $2 \\mid (\\#_1(w)+\\text{末位})$（独立初态 $+$ $4$ 态 $ab$，终态 $\\{00, 11\\}$）；首位为 $1$ 的模 $3$ DFA',
              ],
              [
                '**6. 模余递推与有限集前缀树**',
                '高位在前二进制读位 $b$ 按 $r \\xrightarrow{b} (2r+b) \\bmod m$ 转移；有限集直接展开前缀树加单一陷阱态',
                '以 $1$ 开头二进制被 $3$ 整除（$5$ 态；思考题“反转后被 $3$ 整除”可用第 4 讲反转封闭性秒解）；长 $4$ 回文 $\\{0000,0110,1001,1111\\}$（$16$ 态前缀树 $+$ 单一陷阱态）',
              ],
            ],
          },
          {
            type: 'prose',
            text: '**能力边界预告**：并非所有语言都是正则语言——例如 $L = \\{a^n b^n \\mid n \\ge 0\\}$ 要求精确记住任意大的 $a$ 的个数以匹配后续等量的 $b$，而 DFA 仅有有限个状态，绝不可能区分无穷多个不同的 $n$。第 6 讲泵引理将严格证明其非正则性，并引出第 7–9 讲的上下文无关文法与下推自动机。',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '六类高频 DFA 构造选型',
        trigger: '根据自然语言或集合表达式设计 DFA（HW2 第 2、3 题）',
        template:
          '① **含/不含子串**：状态记已匹配前缀长，失配回退最长有效前缀；② **倒数第 $k$ 位 / 窗口约束**：记最近 $k$ 位再合并冗余；③ **整除/余数**：高位在前按 $r \\mapsto (2r+b)\\bmod m$，计数按模余网格；④ **复合约束**：乘积状态 $(q_1, q_2)$，需拒 $\\varepsilon$ 或限首字符则加独立初态。',
      },
      {
        name: '互归纳法证 DFA 正确性',
        trigger: '给出 DFA 证明其恰好接受目标语言 $L$（HW2 第 4 题）',
        template:
          '切忌只对终态写归纳假设！**为每个状态 $q \\in Q$ 写出精确语义断言 $\\delta^*(q_0, w) = q \\iff \\dots$**，打包为合取 $H(w)$ 对 $|w|$ 归纳，拆 $w = ua$ 逐格核对转移表即可严密闭环。',
      },
    ],
  },

  {
    id: 'lec03',
    number: 3,
    unit: 'unit1',
    title: '非确定有限自动机（NFA）与子集构造',
    subtitle:
      '非确定分叉与 DFS、统一 $\\varepsilon$-NFA 定义、$\\varepsilon$-闭包与三步 $\\delta^*$、子集构造法、等价性证明与文本搜索应用',
    sourceFile: 'Unit I · 非确定有限自动机与子集构造',
    drivingQuestion:
      '给 DFA 松绑——允许同一输入分叉多路、允许缺边停机、甚至允许不耗输入的 $\\varepsilon$-瞬移——机器会变得更强大吗？如何把任意 NFA 机械还原为等价 DFA？',
    keyTakeaways: [
      'NFA 采用“存在性接受”：只要至少存在一条路径读完输入并停在终态即接受，对应计算树上的 DFS 探索',
      '课程将 $\\varepsilon$-转移直接并入统一 NFA 定义：$\\delta: Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\to 2^Q$，且每个状态的 $\\text{EC}(q)$ 恒非空',
      '扩展转移三步法（从 $\\varepsilon$-闭包到 $\\varepsilon$-闭包）：$R = \\delta^*(q, w) \\to S = \\bigcup_{p\\in R}\\delta(p, \\sigma) \\to \\text{EC}(S)$',
      '子集构造法证明 NFA 与 DFA 识别完全相同的正则语言类，但状态数最坏存在 $n+1$ 到 $2^n$ 的指数落差',
    ],
    relatedHomeworkIds: ['hw03-1', 'hw03-2', 'hw03-3', 'hw03-4', 'hw03-5', 'hw03-b1'],
    sections: [
      {
        id: 'lec03-nfa-concept',
        title: '非确定分叉、空串转移与统一模型',
        summary: '理解 NFA 与 DFS 搜索树的对应关系，掌握含 $\\varepsilon$-转移的统一 NFA 五元组',
        blocks: [
          {
            type: 'prose',
            text: '相比步步唯一的 DFA，NFA 在状态转移上享有两重自由：① 同一状态读入同一字符可以**分叉出多条转移边**；② 也可以**没有转移边**（该分支立即停机并拒绝）。NFA 的接受准则高度不对称：**只要存在至少一条路径读完整个输入串并停在终态即接受**；唯有全部可能路径均中途停机或落于非终态才拒绝。这种在分叉点不断试探分支的运行过程，正与算法中的**深度优先搜索（DFS）**一一对应（如识别后缀 `101` 的 $4$ 态 NFA 读入 `10101` 时裂变出 $4$ 条路径，只要其中一条抵达终态 $q_3$ 即接受）。',
          },
          {
            type: 'prose',
            text: '进一步允许**$\\varepsilon$-转移**后，自动机可以**不消耗输入带字符（输入指针不动）即自发跳转**——注意 $\\varepsilon$ 永远不会出现在输入带上。本课程直接将 $\\varepsilon$-转移统一写入 NFA 形式定义，不再割裂为两种机器：',
          },
          {
            type: 'theorem',
            kind: '定义',
            title: '含 $\\varepsilon$-转移的统一 NFA 五元组',
            body: '非确定有限自动机是五元组 $M = (Q, \\Sigma, \\delta, q_0, F)$，其中 $Q, \\Sigma, q_0, F$ 与 DFA 完全一致，转移函数 $\\delta$ 相比 DFA 有**两处本质松绑**：输入域扩展为 $\\Sigma \\cup \\{\\varepsilon\\}$，输出值域扩展为状态幂集 $2^Q$（返回 $\\emptyset$ 即无转移）。',
            math: '\\delta : Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\to 2^Q, \\qquad L(M) = \\{w \\in \\Sigma^* \\mid \\delta^*(q_0, w) \\cap F \\neq \\emptyset\\}',
          },
          {
            type: 'prose',
            text: '$\\varepsilon$-转移让“多路并联”与“循环迭代”像搭积木一样清爽：例如用回环 $q_0 \\xrightarrow{a} q_1 \\xrightarrow{b} q_2\\text{(终态)} \\xrightarrow{\\varepsilon} q_3 \\xrightarrow{\\varepsilon} q_0$ 即可干净表达 $\\{ab\\}^+$；同时要注意区分两台极简机器——单非终态 $q_0$ 识别空语言 $\\emptyset$，单终态 $q_0$（无论有无 $\\varepsilon$-自环）均识别 $\\{\\varepsilon\\}$。点击下方交互式 $\\varepsilon$-NFA 体验 $\\varepsilon$-分支的并行演化：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'enfa',
                title: '课堂例题（$\\varepsilon$-并联分支）：识别 $L = \\{aba\\} \\cup \\{a^n b \\mid n \\ge 0\\}$ 的 $6$ 状态 $\\varepsilon$-NFA',
                alphabet: ['a', 'b'],
                viewBox: [640, 250],
                nodes: [
                  { id: 'q0', label: 'q0', x: 85, y: 125, isStart: true, caption: '初态' },
                  { id: 'q1', label: 'q1', x: 240, y: 65, caption: '上支: a' },
                  { id: 'q2', label: 'q2', x: 400, y: 65, caption: '上支: ab' },
                  { id: 'q3', label: 'q3', x: 560, y: 65, isAccept: true, caption: '接受 aba' },
                  { id: 'q4', label: 'q4', x: 280, y: 185, caption: 'ε 支: a*' },
                  { id: 'q5', label: 'q5', x: 500, y: 185, isAccept: true, caption: '接受 a*b' },
                ],
                edges: [
                  { from: 'q0', to: 'q1', label: 'a' },
                  { from: 'q1', to: 'q2', label: 'b' },
                  { from: 'q2', to: 'q3', label: 'a' },
                  { from: 'q0', to: 'q4', label: 'ε' },
                  { from: 'q4', to: 'q4', label: 'a', loopAngle: -90 },
                  { from: 'q4', to: 'q5', label: 'b' },
                ],
                presets: [
                  { input: 'aba', note: '上支抵达终态 q3，下支死去 → 接受' },
                  { input: 'aab', note: '上支第 2 步死去，下支经 q4 自环抵达 q5 → 接受' },
                  { input: 'b', note: '初态经 ε-闭包直接覆盖 q4，读 b 到 q5 → 接受' },
                  { input: 'aaba', note: '两支均无合法终态 → 拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        id: 'lec03-closure-delta',
        title: '空串闭包与三步扩展转移函数',
        summary: '牢记“从 $\\varepsilon$-闭包，到 $\\varepsilon$-闭包”三步口诀，完整演算课堂 $7$ 态 $\\varepsilon$-NFA',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '$\\varepsilon$-闭包 $\\text{EC}(q)$ 与 NFA 扩展转移函数 $\\delta^*$',
            body: '- **$\\varepsilon$-闭包 $\\text{EC}(q)$ 的归纳定义**：① **基础**：$q \\in \\text{EC}(q)$（因此任意状态的 $\\varepsilon$-闭包恒非空）；② **归纳**：若 $p \\in \\text{EC}(q)$ 且 $r \\in \\delta(p, \\varepsilon)$，则 $r \\in \\text{EC}(q)$。对状态子集 $S \\subseteq Q$，记 $\\text{EC}(S) = \\bigcup_{q \\in S} \\text{EC}(q)$。\n- **三步扩展转移 $\\delta^*: Q \\times \\Sigma^* \\to 2^Q$（“从 $\\varepsilon$-闭包，到 $\\varepsilon$-闭包”）**：\n  ① **起点闭包**：$R = \\delta^*(q, w)$（当 $w = \\varepsilon$ 时基础定义为 $\\delta^*(q, \\varepsilon) = \\text{EC}(q)$）；\n  ② **单字符跃迁**：$S = \\bigcup_{p \\in R} \\delta(p, \\sigma)$；\n  ③ **终点闭包**：$\\delta^*(q, w\\sigma) = \\text{EC}(S) = \\bigcup_{r \\in S} \\text{EC}(r)$。',
            math: '\\delta^*(q, \\varepsilon) = \\text{EC}(q), \\qquad \\delta^*(q, w\\sigma) = \\text{EC}\\!\\left(\\bigcup_{p \\in \\delta^*(q, w)} \\delta(p, \\sigma)\\right)',
          },
          {
            type: 'prose',
            text: '**课堂 $7$ 状态 $\\varepsilon$-NFA 完整演算范例**：设 $Q = \\{1,2,3,4,5,6,7\\}$，初态为 $1$，终态 $F = \\{3, 7\\}$，边集为 $1 \\xrightarrow{\\varepsilon} 2,\\; 1 \\xrightarrow{b} 5,\\; 2 \\xrightarrow{\\varepsilon} 3,\\; 3 \\xrightarrow{b, \\varepsilon} 4,\\; 3 \\xrightarrow{\\varepsilon} 6,\\; 5 \\xrightarrow{\\varepsilon} 3,\\; 5 \\xrightarrow{a} 6,\\; 6 \\xrightarrow{\\varepsilon} 7,\\; 7 \\xrightarrow{\\varepsilon} 5$（注意 $5 \\to 3 \\to 6 \\to 7 \\to 5$ 构成 $\\varepsilon$-闭环，而状态 $4$ 无出边）。先求得全部闭包：$\\text{EC}(1)=\\{1,2,3,4,5,6,7\\}$，$\\text{EC}(2)=\\{2,3,4,5,6,7\\}$，$\\text{EC}(3)=\\text{EC}(5)=\\text{EC}(6)=\\text{EC}(7)=\\{3,4,5,6,7\\}$，$\\text{EC}(4)=\\{4\\}$。据此按三步法逐串推演：',
          },
          {
            type: 'table',
            caption: '7 状态 $\\varepsilon$-NFA 的三步 $\\delta^*$ 逐串演算表（最终识别语言 $L(M) = \\{b\\}\\{a\\}^* \\cup \\{a\\}^*$）',
            headers: ['计算目标', '第 1 步：前驱集 $R$', '第 2 步：走字符边 $S$', '第 3 步：取闭包 $\\text{EC}(S)$', '判定'],
            rows: [
              [
                '$\\delta^*(1, \\varepsilon)$',
                '—',
                '—',
                '$\\text{EC}(1) = \\{1,2,3,4,5,6,7\\}$',
                '含 $3,7 \\Rightarrow$ 接受',
              ],
              [
                '$\\delta^*(1, b)$',
                '$\\{1,2,3,4,5,6,7\\}$',
                '$\\delta(1,b)\\cup\\delta(3,b) = \\{4, 5\\}$',
                '$\\text{EC}(\\{4,5\\}) = \\{3,4,5,6,7\\}$',
                '含 $3,7 \\Rightarrow$ 接受',
              ],
              [
                '$\\delta^*(1, ba)$',
                '$\\{3,4,5,6,7\\}$',
                '$\\delta(5,a) = \\{6\\}$',
                '$\\text{EC}(\\{6\\}) = \\{3,4,5,6,7\\}$',
                '含 $3,7 \\Rightarrow$ 接受',
              ],
              [
                '$\\delta^*(1, baa)$',
                '$\\{3,4,5,6,7\\}$',
                '$\\delta(5,a) = \\{6\\}$',
                '$\\text{EC}(\\{6\\}) = \\{3,4,5,6,7\\}$',
                '含 $3,7 \\Rightarrow$ 接受',
              ],
              [
                '$\\delta^*(1, bb)$',
                '$\\{3,4,5,6,7\\}$',
                '$\\delta(3,b) = \\{4\\}$',
                '$\\text{EC}(\\{4\\}) = \\{4\\}$',
                '与 $F$ 不交 $\\Rightarrow$ 拒绝',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec03-subset',
        title: '等价性定理与子集构造算法',
        summary: '既然 NFA 同时活跃在一个状态子集里，干脆把每个可达“状态子集”当成 DFA 的单个新状态',
        blocks: [
          {
            type: 'theorem',
            kind: '定理',
            title: 'NFA 与 DFA 的能力等价定理',
            body: '两台自动机 $M_1, M_2$ 等价（记作 $M_1 \\equiv M_2$）当且仅当 $L(M_1) = L(M_2)$。**定理**：NFA 接受的语言类与 DFA 接受的语言类完全相同，恰好都是正则语言类。\n- **（$\\text{DFA} \\subseteq \\text{NFA}$）**：每台 DFA 天然是无 $\\varepsilon$-转移且每次转移恰返回单元素集的 NFA。\n- **（$\\text{NFA} \\subseteq \\text{DFA}$）**：给定任意 NFA $M=(Q,\\Sigma,\\delta,q_0,F)$，用**子集构造法**构造等价 DFA $M\'=(Q\',\\Sigma,\\delta\',q\'_0,F\')$：取 $Q\' \\subseteq 2^Q$（只生成可达子集），$q\'_0 = [\\text{EC}(q_0)]$，$\\delta\'([q_i\\cdots q_m], a) = \\left[\\bigcup_{p \\in \\{q_i,\\dots,q_m\\}} \\delta^*(p, a)\\right]$，$F\' = \\{S \\in Q\' \\mid S \\cap F \\neq \\emptyset\\}$。',
          },
          {
            type: 'pattern',
            title: '按需子集构造四步标准算法（含 $\\varepsilon$-转移通用版）',
            steps: [
              '**预求全部 $\\varepsilon$-闭包**：算出原 NFA 每个状态的 $\\text{EC}(q)$（若无 $\\varepsilon$-边则 $\\text{EC}(q)=\\{q\\}$）。',
              '**确定初态入队**：令 DFA 初态 $q\'_0 = [\\text{EC}(q_0)]$，放入待展开队列。',
              '**BFS 仅展开可达子集**：取出未展开的子集状态 $S$，对每个输入字符 $a \\in \\Sigma$ 计算 $T = \\bigcup_{p \\in S} \\delta^*(p, a) = \\text{EC}\\!\\left(\\bigcup_{p \\in S}\\delta(p, a)\\right)$。若 $T$ 尚未出现则入队（若出现空集 $\\emptyset$，同样保留为一个全字符自环的死状态）。',
              '**标注终态**：凡是满足 $S \\cap F \\neq \\emptyset$（包含至少一个原终态）的子集状态 $S$，全部标为 $M\'$ 的终态。',
            ],
            insight:
              '切勿事先穷举全部 $2^{|Q|}$ 个子集！例如课堂例题 $q_0 \\xrightarrow{a} q_1 \\xrightarrow{a} q_1,\\; q_1 \\xrightarrow{\\varepsilon} q_2 \\xrightarrow{b} q_0$，从 $[q_0]$ 按需展开仅产生 $[q_0], [q_1 q_2], \\emptyset$ 共 $3$ 个可达子集即闭合。',
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '子集构造正确性证明主线（对串长 $|v|$ 数学归纳）',
            body: '要证 $L(M) = L(M\')$，只需对输入串长 $|v|$ 归纳证明恒等式 $\\delta\'^*(q\'_0, v) = [\\delta^*(q_0, v)]$：\n- **基础（$|v| = 0$）**：$\\delta\'^*(q\'_0, \\varepsilon) = q\'_0 = [\\text{EC}(q_0)] = [\\delta^*(q_0, \\varepsilon)]$（首字符 $|v|=1$ 亦直接由构造规则成立）。\n- **归纳步（$|v| = k+1$，令 $v = v\'a$）**：假设对长 $k$ 的串 $v\'$ 有 $\\delta\'^*(q\'_0, v\') = [\\delta^*(q_0, v\')]$，则 $\\delta\'^*(q\'_0, v\'a) = \\delta\'(\\delta\'^*(q\'_0, v\'), a) = \\delta\'([\\delta^*(q_0, v\')], a) = \\left[\\bigcup_{p \\in \\delta^*(q_0, v\')} \\delta^*(p, a)\\right] = [\\delta^*(q_0, v\'a)]$。\n- **结论**：$v \\in L(M\') \\iff \\delta\'^*(q\'_0, v) \\in F\' \\iff \\delta^*(q_0, v) \\cap F \\neq \\emptyset \\iff v \\in L(M)$。$\\square$',
          },
          {
            type: 'prose',
            text: '下面用课堂经典的**多关键词文本搜索 NFA $\\to$ DFA**（识别以 `web` 或 `ebb` 结尾的串）逐步演示子集构造：原 NFA 有 $7$ 个状态，理论幂集多达 $2^7 = 128$ 个，而按需展开竟只用 **$7$ 个可达子集**就闭合，并且自动合成了跨词重叠转移（如 `webb` 同时连续命中 `web` 与 `ebb`）：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'subset',
              data: {
                title: '课堂经典案例：多关键字文本搜索 `web` / `ebb` 的 $7$ 态 NFA 经子集构造转为 $7$ 态 DFA',
                alphabet: ['w', 'e', 'b', '其他'],
                nfaTable: [
                  { state: '1', isStart: true, moves: { w: '{1, 2}', e: '{1, 5}', b: '{1}', 其他: '{1}' } },
                  { state: '2', moves: { w: '∅', e: '{3}', b: '∅', 其他: '∅' } },
                  { state: '3', moves: { w: '∅', e: '∅', b: '{4}', 其他: '∅' } },
                  { state: '4', isAccept: true, moves: { w: '∅', e: '∅', b: '∅', 其他: '∅' } },
                  { state: '5', moves: { w: '∅', e: '∅', b: '{6}', 其他: '∅' } },
                  { state: '6', moves: { w: '∅', e: '∅', b: '{7}', 其他: '∅' } },
                  { state: '7', isAccept: true, moves: { w: '∅', e: '∅', b: '∅', 其他: '∅' } },
                ],
                steps: [
                  {
                    title: '第 1 步：展开初态 {1}',
                    currentState: '{1}',
                    transitions: { w: '{1, 2}', e: '{1, 5}', b: '{1}', 其他: '{1}' },
                    discovered: ['{1, 2}', '{1, 5}'],
                    isAccept: false,
                    note: '初态 $\\{1\\}$ 挂全字母表自环，读 `w` 开启 `web` 分支 $\\{1,2\\}$，读 `e` 开启 `ebb` 分支 $\\{1,5\\}$。',
                  },
                  {
                    title: '第 2 步：展开 {1, 2}',
                    currentState: '{1, 2}',
                    transitions: { w: '{1, 2}', e: '{1, 3, 5}', b: '{1}', 其他: '{1}' },
                    discovered: ['{1, 3, 5}'],
                    isAccept: false,
                    note: '已见前缀 `w`，再读 `e` 时同时推进 `we`（到 $3$）并新开 `e`（到 $5$），自动合并为子集 $\\{1,3,5\\}$！',
                  },
                  {
                    title: '第 3 步：展开 {1, 5}',
                    currentState: '{1, 5}',
                    transitions: { w: '{1, 2}', e: '{1, 5}', b: '{1, 6}', 其他: '{1}' },
                    discovered: ['{1, 6}'],
                    isAccept: false,
                    note: '已见前缀 `e`，读 `b` 推进到 $\\{1,6\\}$（已匹配 `eb`）；读 `w` 或 `e` 切换至对应首字母状态。',
                  },
                  {
                    title: '第 4 步：展开 {1, 3, 5}',
                    currentState: '{1, 3, 5}',
                    transitions: { w: '{1, 2}', e: '{1, 5}', b: '{1, 4, 6}', 其他: '{1}' },
                    discovered: ['{1, 4, 6}'],
                    isAccept: false,
                    note: '读 `b` 一举得到 $\\{1,4,6\\}$：既命中终态 $4$（匹配 `web`），又同步保留 $6$（已匹配 `eb`，静候下一位 `b`）。',
                  },
                  {
                    title: '第 5 步：展开 {1, 6}',
                    currentState: '{1, 6}',
                    transitions: { w: '{1, 2}', e: '{1, 5}', b: '{1, 7}', 其他: '{1}' },
                    discovered: ['{1, 7}'],
                    isAccept: false,
                    note: '已见 `eb`，再读 `b` 抵达 $\\{1,7\\}$（含终态 $7$，成功匹配 `ebb`）。',
                  },
                  {
                    title: '第 6 步：展开终态 {1, 4, 6}',
                    currentState: '{1, 4, 6}',
                    transitions: { w: '{1, 2}', e: '{1, 5}', b: '{1, 7}', 其他: '{1}' },
                    discovered: [],
                    isAccept: true,
                    note: '含原终态 $4$ 标为终态（匹配 `web`）；若紧接再读 `b`（如 `webb`），由状态 $6$ 无缝跃迁至终态 $\\{1,7\\}$（再命中 `ebb`）！',
                  },
                  {
                    title: '第 7 步：展开终态 {1, 7} 并收敛',
                    currentState: '{1, 7}',
                    transitions: { w: '{1, 2}', e: '{1, 5}', b: '{1}', 其他: '{1}' },
                    discovered: [],
                    isAccept: true,
                    note: '含原终态 $7$ 标为终态（匹配 `ebb`）。全部 $7$ 个可达子集封闭收敛，远少于 $2^7=128$，且实现零回溯 $O(|w|)$ 扫描！',
                  },
                ],
              },
            },
          },
        ],
      },
      {
        id: 'lec03-complexity-apps',
        title: '指数级状态落差与工程应用',
        summary: 'NFA 与 DFA 识别能力完全等价，但在最坏情形下状态规模相差 $n+1$ 与 $2^n$',
        blocks: [
          {
            type: 'prose',
            text: '虽然 NFA 与 DFA 定义了完全相同的正则语言类，**表示复杂度**却可能相差指数级。最经典的见证正是“倒数第 $k$ 位是 $1$”：NFA 只需在初态 $q_0$ 挂全字母表自环，非确定地猜测某一个 $1$ 恰好位于倒数第 $k$ 位，再用一条长 $k$ 的链条数完剩余 $k-1$ 位即可，共 **$k+1$ 个状态**（例如倒数第 $3$ 位只需 $4$ 态：$q_0 \\xrightarrow{0,1} q_0,\\; q_0 \\xrightarrow{1} q_1 \\xrightarrow{0,1} q_2 \\xrightarrow{0,1} q_3$）。然而对其执行子集构造时，所有 $2^k$ 个含 $q_0$ 的子集全部可达——恰好与第 2 讲的 $2^k$ 态滑窗 DFA 一一同构：',
          },
          {
            type: 'table',
            caption: '倒数第 $3$ 位是 $1$：$4$ 态 NFA 经子集构造展开为完整 $8$ 态 DFA 转移表',
            headers: ['DFA 状态', '对应 NFA 子集', '读入 $0$', '读入 $1$', '对应最近 $3$ 位滑窗语义'],
            rows: [
              ['$\\to p_0$', '$[q_0]$', '$p_0$', '$p_1$', '最近位无 $1$（等效 $000$）'],
              ['$p_1$', '$[q_0, q_1]$', '$p_2$', '$p_4$', '倒数第 $1$ 位是 $1$（$001$）'],
              ['$p_2$', '$[q_0, q_2]$', '$p_3$', '$p_5$', '倒数第 $2$ 位是 $1$（$010$）'],
              ['$*\\, p_3$', '$[q_0, q_3]$', '$p_0$', '$p_1$', '倒数第 $3$ 位是 $1$（$100$，接受）'],
              ['$p_4$', '$[q_0, q_1, q_2]$', '$p_6$', '$p_7$', '末两位为 $11$（$011$）'],
              ['$*\\, p_5$', '$[q_0, q_1, q_3]$', '$p_2$', '$p_4$', '末三位为 $101$（接受）'],
              ['$*\\, p_6$', '$[q_0, q_2, q_3]$', '$p_3$', '$p_5$', '末三位为 $110$（接受）'],
              ['$*\\, p_7$', '$[q_0, q_1, q_2, q_3]$', '$p_6$', '$p_7$', '末三位为 $111$（接受）'],
            ],
          },
          {
            type: 'prose',
            text: '当 $k = 10$ 时，NFA 仅需 $11$ 个状态，而等价滑窗 DFA 的五元组写法以至多 $10$ 位的二进制窗口串 $[x_1 \\cdots x_k]$ 为状态（合并冗余前缀后极小规模为 $2^{10} = 1024$ 态）。在工程实践中，**“先用 NFA 优雅建模，再由算法自动确定化为 DFA 高速执行”**已成为工业界标准范式：',
          },
          {
            type: 'list',
            items: [
              '**文本关键字与多模式搜索**：为每个关键词从带 $\\Sigma$-自环的初态拉出直链构造 NFA，再经子集构造自动生成确定性扫描器（无需手工推导 KMP / Aho-Corasick 失配指针），单遍扫描时间复杂度严格 $O(|w|)$。',
              '**电网设备操作防误系统**：将断路器与隔离开关的安全组合抽象为有限状态集 $Q$，倒闸操作指令为字母表 $\\Sigma$，五防联锁约束编码为转移函数 $\\delta$，实时拦截违规操作序列。',
              '**高铁信号系统测试建模**：以扩展有限状态机（EFSM）精确刻画列控车载与轨旁通信协议的离散控制逻辑，通过系统遍历自动机路径生成高覆盖率安全测试用例。',
            ],
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '“猜想—验证”与 $\\varepsilon$-积木设计 NFA',
        trigger: '构造识别后缀、含子串、多分支并或重复闭包的 NFA（HW3 第 2、3、5 题）',
        template:
          '后缀/倒数第 $k$ 位问题直接在初态挂全字母表自环，非确定地猜起点再线性验证；多语言并从初态分出 $\\varepsilon$-边并联，循环重复从终态引 $\\varepsilon$-边回初态。',
      },
      {
        name: '$\\varepsilon$-NFA 扩展转移与子集构造防漏诀窍',
        trigger: '计算 $\\delta^*(q, w)$ 或将 NFA / $\\varepsilon$-NFA 转为 DFA（HW3 第 1、4 题）',
        template:
          '牢记**“从 $\\varepsilon$-闭包出发，走一步字符边，立刻对落点全员再取 $\\varepsilon$-闭包”**；按 BFS 从 $[\\text{EC}(q_0)]$ 按需展开，切勿漏标任何含原终态的子集，也别丢掉可达空集 $\\emptyset$ 死状态。',
      },
      {
        name: '多关键字搜索自动机捷径',
        trigger: '构造识别集合 $\\{w_1, \\dots, w_k\\}$ 结尾的 NFA 与 DFA（HW3 第 3 题）',
        template:
          '先造初态带 $\\Sigma$-自环 $+$ 各关键词直链的 NFA，再做子集构造；等价地，直接以所有关键词前缀集合为 DFA 状态，每步转到“当前串 $+$ 新字符”的最长有效关键词前缀。',
      },
    ],
  },
]
