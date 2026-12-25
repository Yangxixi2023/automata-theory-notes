import { Problem } from '../../types'

export const BONUS_PROBLEMS_UNIT2_3: Problem[] = [
  {
    id: 'hw07-b1',
    hwNumber: 7,
    hwTitle: '第七次作业 · 上下文无关文法与推导树',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 5.1.1 (d)',
    unit: 'unit2',
    lectureId: 'lec07',
    title: '设计生成 $\\{w \\mid n_0(w) = 2 n_1(w)\\}$ 的上下文无关文法',
    tags: ['CFG与二义性', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 5.1.1 (d)】设计生成字母表 $\\{0, 1\\}$ 上所有“$0$ 的个数是 $1$ 的个数两倍”的串集合的 CFG。',
      },
    ],
    strategy:
      '把每组配对看成“两个 $0$ 配一个 $1$”的三元组：三个字符共有 $3$ 种排列顺序（$001$、$010$、$100$），在它们的 $4$ 个缝隙处允许递归插入任意合法平衡子串 $S$，即得 $4$ 条产生式一气呵成！完备性靠加权前缀高度 $h(u) = n_0(u) - 2n_1(u)$ 的离散介值性质严格归纳。',
    solution: [
      {
        blocks: [
          {
            type: 'math',
            latex: 'S \\to 0S0S1S \\mid 0S1S0S \\mid 1S0S0S \\mid \\varepsilon',
          },
          {
            type: 'prose',
            text: '**1. 可靠性（$L(G) \\subseteq L$）**：对推导步数归纳。基例 $S \\Rightarrow \\varepsilon$ 满足 $n_0 = 2n_1 = 0$；每条非空规则恰好净增 $2$ 个 $0$ 和 $1$ 个 $1$，故派生出的任意终结串均满足 $n_0(w) = 2 n_1(w)$。',
          },
          {
            type: 'prose',
            text: '**2. 完备性（$L \\subseteq L(G)$，加权高度离散介值归纳）**：对任意 $w \\in L$，定义前缀加权高度 $h(u) = n_0(u) - 2 n_1(u)$（读 $0$ 步进 $+1$，读 $1$ 步进 $-2$，且 $h(\\varepsilon) = h(w) = 0$）。对 $|w| = 3m$ 做强归纳（$m=0$ 时 $w = \\varepsilon$ 由 $S \\to \\varepsilon$ 生成）；设 $m \\ge 1$，按 $w$ 首字符分两类：',
          },
          {
            type: 'list',
            items: [
              '**情形 A：$w$ 以 $1$ 开头**（$h(w[1..1]) = -2$）。因高度从 $-2$ 回到 $0$ 且每次上升步长仅为 $+1$，必不会跳过 $-1$ 与 $0$：取首个达 $-1$ 的位置 $j_1$（必有 $w[j_1] = 0$ 且 $h(w[1..j_1 - 1]) = -2$），再取 $j_1$ 之后首个达 $0$ 的位置 $j_2$（必有 $w[j_2] = 0$ 且 $h(w[1..j_2 - 1]) = -1$）。令 $x = w[2..j_1 - 1],\\; y = w[j_1 + 1..j_2 - 1],\\; z = w[j_2 + 1..|w|]$，易验 $h(x) = h(y) = h(z) = 0$ 且均更短，由 $S \\to 1S0S0S$ 导出 $w = 1 x 0 y 0 z$！',
              '**情形 B：$w$ 以 $0$ 开头**（$h(w[1..1]) = +1$）。取首个满足 $h(w[1..j_1]) \\le 0$ 的位置 $j_1 \\ge 2$，则 $w[j_1] = 1$ 且 $h(w[1..j_1 - 1]) \\in \\{+1, +2\\}$：\n  - 若 $h(w[1..j_1 - 1]) = +1$（则 $h(w[1..j_1]) = -1$）：再取 $j_1$ 后首个达 $0$ 的位置 $j_2$（$w[j_2] = 0$），切分 $w = 0 x 1 y 0 z$ 且 $h(x) = h(y) = h(z) = 0$，匹配 **$S \\to 0S1S0S$**；\n  - 若 $h(w[1..j_1 - 1]) = +2$（则 $h(w[1..j_1]) = 0$）：取 $[1, j_1 - 2]$ 中最后一个高度为 $+1$ 的位置 $j_0$，则 $w[j_0 + 1] = 0$ 且高度升至 $+2$，切分 $w = 0 x 0 y 1 z$ 且 $h(x) = h(y) = h(z) = 0$，匹配 **$S \\to 0S0S1S$**！',
            ],
          },
          {
            type: 'prose',
            text: '（样例检验：对 $w = 010010$，高度轨迹为 $0 \\to +1 \\to -1 \\to 0 \\to +1 \\to -1 \\to 0$，按情形 B 首子例立即分解为 $0 (\\varepsilon) 1 (\\varepsilon) 0 (010)$，由 $S \\Rightarrow 0S1S0S \\Rightarrow^* 010(010)$ 轻松生成。）故 $L(G) = L$。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw07-b2',
    hwNumber: 7,
    hwTitle: '第七次作业 · 上下文无关文法与推导树',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 5.1.3',
    unit: 'unit2',
    lectureId: 'lec07',
    title: '通过对正则表示算符数归纳证明：正则语言 $\\subseteq$ 上下文无关语言',
    tags: ['CFG与二义性', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 5.1.3】证明任何正则语言都是上下文无关语言（提示：通过对正则表示中运算符数目做结构归纳构造 CFG）。',
      },
    ],
    strategy:
      '按正则表示的递归定义走一遍结构归纳：原子 $\\emptyset, \\varepsilon, a$ 直接给 $0$ 条或 $1$ 条规则；复合运算 $+, \\cdot, *$ 先重命名确保子文法变元集**两两不交**，再引入新开始符 $S$ 拼装并验证语言相等！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '任意正则语言均可表示为某个正则表示 $R$ 的语言 $L(R)$。对 $R$ 中运算符（$+, \\cdot, *$）的总数 $k$ 做强归纳，证明存在 CFG $G = (V, \\Sigma, P, S)$ 使得 $L(G) = L(R)$：',
          },
          {
            type: 'list',
            items: [
              '**基础（$k = 0$，无运算符）**：\n  - $R = \\emptyset$：取 $V = \\{S\\},\\; P = \\emptyset$（无产生式），$L(G) = \\emptyset = L(\\emptyset)$；\n  - $R = \\varepsilon$：取 $V = \\{S\\},\\; P = \\{S \\to \\varepsilon\\}$，$L(G) = \\{\\varepsilon\\} = L(\\varepsilon)$；\n  - $R = a \\in \\Sigma$：取 $V = \\{S\\},\\; P = \\{S \\to a\\}$，$L(G) = \\{a\\} = L(a)$。',
              '**归纳步（$k \\ge 1$）**：设所有运算符数 $< k$ 的正则表示均有等价 CFG。对子表达式 $R_1, R_2$ 的等价文法 $G_1 = (V_1, \\Sigma, P_1, S_1)$、$G_2 = (V_2, \\Sigma, P_2, S_2)$，必要时重命名变元确保 $V_1 \\cap V_2 = \\emptyset$，并取全新开始符 $S \\notin V_1 \\cup V_2$：\n  - **$R = R_1 + R_2$**：令 $V = V_1 \\cup V_2 \\cup \\{S\\}$，产生式 $P = P_1 \\cup P_2 \\cup \\{S \\to S_1 \\mid S_2\\}$。因 $V_1 \\cap V_2 = \\emptyset$，首步选 $S_1$ 后只能使用 $P_1$，选 $S_2$ 后只能使用 $P_2$，故 $L(G) = L(G_1) \\cup L(G_2) = L(R_1) \\cup L(R_2)$；\n  - **$R = R_1 R_2$**：令 $V = V_1 \\cup V_2 \\cup \\{S\\}$，产生式 $P = P_1 \\cup P_2 \\cup \\{S \\to S_1 S_2\\}$。同理 $S_1$ 与 $S_2$ 独立展开，故 $L(G) = L(G_1) L(G_2) = L(R_1) L(R_2)$；\n  - **$R = R_1^*$**：令 $V = V_1 \\cup \\{S\\}$，产生式 $P = P_1 \\cup \\{S \\to S_1 S \\mid \\varepsilon\\}$。对重复次数 $t \\ge 0$ 归纳可得 $S \\Rightarrow^* S_1^t \\Rightarrow^* w \\iff w \\in L(G_1)^t$，故 $L(G) = L(G_1)^* = L(R_1)^*$。',
            ],
          },
          {
            type: 'prose',
            text: '（注：亦可从识别 $L$ 的 DFA 直接构造等价右线性文法：对每条 $\\delta(p, a) = q$ 加 $A_p \\to a A_q$，对每个终态 $p \\in F$ 加 $A_p \\to \\varepsilon$。）综上，一切正则语言均为上下文无关语言。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw07-b3',
    hwNumber: 7,
    hwTitle: '第七次作业 · 上下文无关文法与推导树',
    numberLabel: '思考题 3',
    isBonus: true,
    textbookRef: 'Ex. 5.2.2',
    unit: 'unit2',
    lectureId: 'lec07',
    title: '证明无 $\\varepsilon$-产生式 CFG 中 $m$ 步推导长度为 $n$ 的串对应 $n + m$ 个节点分析树',
    tags: ['CFG与二义性', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 5.2.2】设 CFG $G$ 没有任何产生式右部为 $\\varepsilon$。若 $w \\in L(G)$ 满足 $|w| = n$ 且存在一个 $m$ 步完成的推导，证明 $w$ 有一棵恰好包含 $n + m$ 个节点的语法分析树。',
      },
    ],
    strategy:
      '一眼看穿树的节点划分：**总节点数 $=$ 内部节点数 $+$ 叶节点数**！每一步推导恰好把一个变元展开为子节点（贡献 $1$ 个内部节点，共 $m$ 个）；因无 $\\varepsilon$-产生式，每个叶节点恰好是 $w$ 的一个终结字符（共 $n$ 个），无任何多余的 $\\varepsilon$ 叶子！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**严格归纳证明**：将 $m$ 步推导 $S = \\alpha_0 \\Rightarrow \\alpha_1 \\Rightarrow \\cdots \\Rightarrow \\alpha_m = w$ 逐步构造成语法分析树 $T_0, T_1, \\dots, T_m$，对步数 $k$（$0 \\le k \\le m$）归纳证明不变量：**树 $T_k$ 的总节点数 $|T_k|$ 等于 $|\\alpha_k| + k$**（且叶节点从左到右拼出 $\\alpha_k$）：',
          },
          {
            type: 'list',
            items: [
              '**基础（$k = 0$）**：$\\alpha_0 = S$，$|\\alpha_0| = 1$，$T_0$ 仅含根节点 $S$，总节点数为 $1 = 1 + 0$，成立。',
              '**归纳步**：设第 $k$ 步用产生式 $A \\to \\beta$ 展开句型 $\\alpha_{k-1}$ 中的某个变元 $A$ 得到 $\\alpha_k$。因 $G$ 无 $\\varepsilon$-产生式，故 $|\\beta| = r \\ge 1$：\n  - 句型长度净变化为 $|\\alpha_k| - |\\alpha_{k-1}| = r - 1$；\n  - 在分析树 $T_{k-1}$ 中对应叶节点 $A$ 下挂接 $r$ 个新子节点（$A$ 由此变为内部节点，这 $r$ 个新节点成为新叶节点），故树的总节点数净增 $r$；\n  - 结合归纳假设，$|T_k| = |T_{k-1}| + r = (|\\alpha_{k-1}| + k - 1) + r = (|\\alpha_{k-1}| + r - 1) + k = |\\alpha_k| + k$！',
            ],
          },
          {
            type: 'prose',
            text: '取 $k = m$，此时 $\\alpha_m = w$ 且 $|w| = n$，故最终分析树 $T_m$ 恰好有 $n + m$ 个节点。$\\square$',
          },
          {
            type: 'prose',
            text: '**为何“无 $\\varepsilon$-产生式”不可或缺？**若允许 $\\varepsilon$-产生式（例如 $S \\to aA,\\; A \\to \\varepsilon$），推导 $S \\Rightarrow aA \\Rightarrow a$ 仅有 $m = 2$ 步、$|w| = n = 1$，但分析树却有 $4$ 个节点（根 $S$、内部节点 $A$、叶节点 $a$ 与额外叶节点 $\\varepsilon$），$4 \\neq n + m = 3$——因为每条 $\\varepsilon$-规则在树中增添 $1$ 个叶节点却使句型长度减 $1$（即每用 $1$ 次 $\\varepsilon$-产生式，总结点数多出 $+1$）。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw09-b1',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 6.2.1 (b), (c)',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '设计 PDA 接受“每前缀 $0$ 不少于 $1$”与“$0, 1$ 个数相同”',
    tags: ['PDA与栈', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 6.2.1 (b), (c)】设计 PDA（终态型或空栈型皆可）接受：\n(b) 任意前缀中 $1$ 的个数都不比 $0$ 多的 $0/1$ 串（即 $\\forall$ 前缀 $u$，$n_1(u) \\le n_0(u)$）；\n(c) $0$ 与 $1$ 个数相同的 $0/1$ 串（即 $n_0(w) = n_1(w)$）。',
      },
    ],
    strategy:
      '(b) 单向栈计数器：栈内只允许存放盈余的 $0$，遇 $1$ 必弹一个 $0$（若栈顶已是 $Z_0$ 无 $0$ 可弹则立刻无路可走而拒绝！），且初态本身即终态；(c) 双向带符号栈计数器（第 9 讲例 6）：用 $A$ 记盈余 $0$、$B$ 记盈余 $1$，异类抵消，读完露 $Z_0$ 时 $\\varepsilon$-跳终态！',
    solution: [
      {
        label: '(b) 任意前缀 $n_1(u) \\le n_0(u)$（$1$ 状态终态型 DPDA！）',
        blocks: [
          {
            type: 'prose',
            text: '取单状态终态型确定 PDA $P_b = (\\{q\\}, \\{0, 1\\}, \\{Z_0, X\\}, \\delta_b, q, Z_0, \\{q\\})$（初态 $q$ 同时为终态）：',
          },
          {
            type: 'math',
            latex: '\\delta_b(q, 0, Z_0) = \\{(q, XZ_0)\\}, \\quad \\delta_b(q, 0, X) = \\{(q, XX)\\}, \\quad \\delta_b(q, 1, X) = \\{(q, \\varepsilon)\\}',
          },
          {
            type: 'prose',
            text: '**不变量与拒绝机制**：读完合法前缀 $u$ 后，栈内容恒为 $X^{n_0(u) - n_1(u)} Z_0$。刻意**不定义** $\\delta_b(q, 1, Z_0)$：一旦某前缀出现 $1$ 反超 $0$（例如 `011` 读至第 $2$ 个 $1$ 时栈已露出 $Z_0$），自动机立即卡死拒绝；若全程未越界（如 `00101` 结束时栈余 $XZ_0$），读毕即停于终态 $q$ 接受！',
          },
        ],
      },
      {
        label: '(c) $n_0(w) = n_1(w)$（$2$ 状态终态型 PDA，双符号抵消）',
        blocks: [
          {
            type: 'prose',
            text: '取终态型 PDA $P_c = (\\{q, q_f\\}, \\{0, 1\\}, \\{Z_0, A, B\\}, \\delta_c, q, Z_0, \\{q_f\\})$，用栈符号 $A$ 记多出的 $0$、$B$ 记多出的 $1$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\delta_c(q, 0, Z_0) &= \\{(q, AZ_0)\\}, & \\delta_c(q, 0, A) &= \\{(q, AA)\\}, & \\delta_c(q, 0, B) &= \\{(q, \\varepsilon)\\} \\\\ \\delta_c(q, 1, Z_0) &= \\{(q, BZ_0)\\}, & \\delta_c(q, 1, B) &= \\{(q, BB)\\}, & \\delta_c(q, 1, A) &= \\{(q, \\varepsilon)\\} \\\\ \\delta_c(q, \\varepsilon, Z_0) &= \\{(q_f, Z_0)\\} \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**不变量**：在状态 $q$ 读完前缀 $u$ 后，设 $\\Delta = n_0(u) - n_1(u)$，栈内容必为 $A^{\\Delta} Z_0$（$\\Delta > 0$）、$B^{-\\Delta} Z_0$（$\\Delta < 0$）或 $Z_0$（$\\Delta = 0$）。因终态 $q_f$ 无任何出边，只有读完整个 $w$ 且 $\\Delta(w) = 0$（栈顶为 $Z_0$）时跳入 $q_f$ 才能接受（中途跳入 $q_f$ 的分支会因剩余输入未读完而自动死亡）。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw09-b2',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 6.2.2 (b)',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '设计 PDA 接受 $\\{w \\mid n_0(w) = 2 n_1(w)\\}$（跨零点双消技巧）',
    tags: ['PDA与栈', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 6.2.2 (b)】设计 PDA 接受所有 $0$ 的个数是 $1$ 的个数两倍的 $0/1$ 串集合（$\\{w \\in \\{0, 1\\}^* \\mid n_0(w) = 2 n_1(w)\\}$）。',
      },
    ],
    strategy:
      '第 10 讲课堂精讲模板：**每个 $0$ 权值 $+1$，每个 $1$ 权值 $-2$**。由于 PDA 单步最多只能弹出 $1$ 个栈顶符号，难题在于读 $1$ 时需扣减 $2$ 个 $A$（或当栈中仅剩 $1$ 个 $A$ 时需弹 $A$ 再翻面压 $1$ 个 $B$ 跨越零点 $Z_0$）——引入中间过渡态 $q_3$，用一次 $\\varepsilon$-转移完成“第二消”！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '取终态型 PDA $P = (\\{q_1, q_3, q_f\\}, \\{0, 1\\}, \\{Z_0, A, B\\}, \\delta, q_1, Z_0, \\{q_f\\})$。维护权值不变量 $\\Delta(u) = n_0(u) - 2 n_1(u)$：处于 $q_1$ 时，栈符 $A$ 的个数表示正盈余（$\\Delta > 0$），栈符 $B$ 的个数表示负欠缺（$\\Delta < 0$），平衡（$\\Delta = 0$）时栈仅剩 $Z_0$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} &\\text{读 } 0\\; (+1)\\text{：}&& \\delta(q_1, 0, Z_0)=\\{(q_1, AZ_0)\\},\\quad \\delta(q_1, 0, A)=\\{(q_1, AA)\\},\\quad \\delta(q_1, 0, B)=\\{(q_1, \\varepsilon)\\} \\\\ &\\text{读 } 1\\; (-2)\\text{：}&& \\delta(q_1, 1, Z_0)=\\{(q_1, BBZ_0)\\},\\quad \\delta(q_1, 1, B)=\\{(q_1, BBB)\\},\\quad \\delta(q_1, 1, A)=\\{(q_3, \\varepsilon)\\} \\\\ &\\text{第二消（} q_3\\text{）：}&& \\delta(q_3, \\varepsilon, A)=\\{(q_1, \\varepsilon)\\}\\;(\\Delta \\ge 2 \\text{ 连弹第 } 2 \\text{ 个 } A),\\quad \\delta(q_3, \\varepsilon, Z_0)=\\{(q_1, BZ_0)\\}\\;(\\Delta = +1 \\text{ 跨零翻面压 } B) \\\\ &\\text{平衡接受：}&& \\delta(q_1, \\varepsilon, Z_0)=\\{(q_f, Z_0)\\} \\end{aligned}',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: 'Ex. 6.2.2(b) 动态栈模拟：观察 $010010$ 两次跨零点 $Z_0$ 与 $000101$ 连消双 $A$',
                acceptanceMode: 'final-state',
                traces: [
                  {
                    label: '跨零点样例：$010010$（接受）',
                    input: '010010',
                    accepted: true,
                    steps: [
                      { state: 'q1', remaining: '010010', stack: ['Z0'], note: '初始格局：$\\Delta = 0$' },
                      { state: 'q1', remaining: '10010', stack: ['A', 'Z0'], rule: '0, Z0 / AZ0', note: '读第 $1$ 个 $0$，压入 $A$（$\\Delta = +1$）' },
                      { state: 'q3', remaining: '0010', stack: ['Z0'], rule: '1, A / ε', note: '读第 $1$ 个 $1$（需 $-2$），先弹 $A$ 入 $q_3$，露出 $Z_0$' },
                      { state: 'q1', remaining: '0010', stack: ['B', 'Z0'], rule: 'ε, Z0 / BZ0', note: '**跨零翻转！**在 $q_3$ 遇 $Z_0$ 补压 $B$ 完成第二消（$\\Delta = -1$）' },
                      { state: 'q1', remaining: '010', stack: ['Z0'], rule: '0, B / ε', note: '读第 $2$ 个 $0$ 抵消 $B$，重回平衡（$\\Delta = 0$）' },
                      { state: 'q1', remaining: '10', stack: ['A', 'Z0'], rule: '0, Z0 / AZ0', note: '读第 $3$ 个 $0$ 压入 $A$（$\\Delta = +1$）' },
                      { state: 'q3', remaining: '0', stack: ['Z0'], rule: '1, A / ε', note: '读第 $2$ 个 $1$，先弹 $A$ 入 $q_3$，再次触及 $Z_0$' },
                      { state: 'q1', remaining: '0', stack: ['B', 'Z0'], rule: 'ε, Z0 / BZ0', note: '**再次跨零！**遇 $Z_0$ 补压 $B$（$\\Delta = -1$）' },
                      { state: 'q1', remaining: 'ε', stack: ['Z0'], rule: '0, B / ε', note: '读末位 $0$ 抵消 $B$，输入读毕且栈顶露 $Z_0$（$\\Delta = 0$）' },
                      { state: 'qf', remaining: 'ε', stack: ['Z0'], rule: 'ε, Z0 / Z0', note: '平衡进入终态 $q_f$，接受 $010010$！', isAccept: true },
                    ],
                  },
                  {
                    label: '双消 $A$ 样例：$000101$（接受）',
                    input: '000101',
                    accepted: true,
                    steps: [
                      { state: 'q1', remaining: '000101', stack: ['Z0'], note: '初始格局：$\\Delta = 0$' },
                      { state: 'q1', remaining: '00101', stack: ['A', 'Z0'], rule: '0, Z0 / AZ0', note: '读 $0$ 压 $A$（$\\Delta = +1$）' },
                      { state: 'q1', remaining: '0101', stack: ['A', 'A', 'Z0'], rule: '0, A / AA', note: '读 $0$ 压 $A$（$\\Delta = +2$）' },
                      { state: 'q1', remaining: '101', stack: ['A', 'A', 'A', 'Z0'], rule: '0, A / AA', note: '读 $0$ 压 $A$（$\\Delta = +3$）' },
                      { state: 'q3', remaining: '01', stack: ['A', 'A', 'Z0'], rule: '1, A / ε', note: '读第 $1$ 个 $1$，弹第 $1$ 个 $A$ 入 $q_3$' },
                      { state: 'q1', remaining: '01', stack: ['A', 'Z0'], rule: 'ε, A / ε', note: '$q_3$ 再弹第 $2$ 个 $A$ 回 $q_1$（$\\Delta = +1$）' },
                      { state: 'q1', remaining: '1', stack: ['A', 'A', 'Z0'], rule: '0, A / AA', note: '读第 $4$ 个 $0$ 压 $A$（$\\Delta = +2$）' },
                      { state: 'q3', remaining: 'ε', stack: ['A', 'Z0'], rule: '1, A / ε', note: '读第 $2$ 个 $1$，弹第 $1$ 个 $A$ 入 $q_3$' },
                      { state: 'q1', remaining: 'ε', stack: ['Z0'], rule: 'ε, A / ε', note: '$q_3$ 弹最后一个 $A$ 露出 $Z_0$（$\\Delta = 0$）' },
                      { state: 'qf', remaining: 'ε', stack: ['Z0'], rule: 'ε, Z0 / Z0', note: '进入终态 $q_f$，接受 $000101$！', isAccept: true },
                    ],
                  },
                ],
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hw09-b3',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '思考题 3',
    isBonus: true,
    textbookRef: 'Ex. 6.2.3 (a), (b)',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '设计非确定 PDA 接受 $\\{a^i b^j c^k \\mid i \\neq j \\lor j \\neq k\\}$ 与 $\\{a, b\\}^* \\setminus \\{ww\\}$',
    tags: ['PDA与栈', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 6.2.3 (a), (b)】设计 PDA 接受：\n(a) $\\{a^i b^j c^k \\mid i \\neq j \\lor j \\neq k\\}$；\n(b) 所有不是 $ww$ 形式的 $a, b$ 串集合（$\\{a, b\\}^* \\setminus \\{ww \\mid w \\in \\{a, b\\}^*\\}$）。',
      },
    ],
    strategy:
      '非确定 PDA 的两把大杀器：\n- (a) 初态直接经 $\\varepsilon$-转移分叉成两条并行分支，分支 1 判 $i \\neq j$、分支 2 判 $j \\neq k$（注意同时严格校验 $a^* b^* c^*$ 顺序，绝不能在 $c$ 之后再接受 $b$！）；\n- (b) 利用**奇中心分解定理**（与 HW7 第 1 题完全同源！）：任意偶数长非重复串恰等于两个**中心字符不同**的奇数长子串之拼接，用栈对称压弹 $k$ 次与 $m$ 次即可精确定位两个中心！',
    solution: [
      {
        label: '(a) $\\{a^i b^j c^k \\mid i \\neq j \\lor j \\neq k\\}$（终态型非确定 PDA）',
        blocks: [
          {
            type: 'prose',
            text: '从初态 $q_0$ 经 $\\delta(q_0, \\varepsilon, Z_0) = \\{(q_{a1}, Z_0),\\; (q_{a2}, Z_0)\\}$ 分叉进入两条互不干扰的分支（$Y \\in \\{X, Z_0\\}$）：',
          },
          {
            type: 'list',
            items: [
              '**分支 1（检验 $i \\neq j$，同时严守 $a^* b^* c^*$ 顺序）**：\n  - 读 $a^i$ 压 $X$：$\\delta(q_{a1}, a, Y) = \\{(q_{a1}, XY)\\}$，经 $\\delta(q_{a1}, \\varepsilon, Y) = \\{(q_{b1}, Y)\\}$ 进入 $b$ 段；\n  - 读 $b^j$ 弹 $X$：$\\delta(q_{b1}, b, X) = \\{(q_{b1}, \\varepsilon)\\}$；\n  - **若 $i < j$**：在 $q_{b1}$ 遇栈底 $Z_0$ 又读到 $b$，经 $\\delta(q_{b1}, b, Z_0) = \\{(q_{b\\text{ok}}, Z_0)\\}$ 进入终态 $q_{b\\text{ok}}$（吸收剩余 $b^*$ 后可 $\\varepsilon$-跳转至终态 $q_{c1}$ 吸收 $c^*$）；\n  - **若 $i > j$**：$b$ 段结束时栈顶仍为 $X$，经 $\\delta(q_{b1}, \\varepsilon, X) = \\{(q_{c1}, X)\\}$ 直接进终态 $q_{c1}$ 吸收 $c^*$（$\\delta(q_{c1}, c, Y) = \\{(q_{c1}, Y)\\}$）。',
              '**分支 2（检验 $j \\neq k$，跳过 $a^*$ 并严守 $a^* b^* c^*$ 顺序）**：\n  - 跳过 $a^*$：$\\delta(q_{a2}, a, Z_0) = \\{(q_{a2}, Z_0)\\}$，经 $\\delta(q_{a2}, \\varepsilon, Z_0) = \\{(q_{b2}, Z_0)\\}$ 进入 $b$ 段；\n  - 读 $b^j$ 压 $X$：$\\delta(q_{b2}, b, Y) = \\{(q_{b2}, XY)\\}$，经 $\\delta(q_{b2}, \\varepsilon, Y) = \\{(q_{c2}, Y)\\}$ 进入 $c$ 段；\n  - 读 $c^k$ 弹 $X$：$\\delta(q_{c2}, c, X) = \\{(q_{c2}, \\varepsilon)\\}$；\n  - **若 $j < k$**：栈空露 $Z_0$ 时仍读到 $c$，经 $\\delta(q_{c2}, c, Z_0) = \\{(q_{c\\text{ok}}, Z_0)\\}$ 进入终态 $q_{c\\text{ok}}$（自环吸收剩余 $c^*$）；\n  - **若 $j > k$**：栈顶仍为 $X$ 时经 $\\delta(q_{c2}, \\varepsilon, X) = \\{(q_{\\text{end}2}, X)\\}$ 进入无出边终态 $q_{\\text{end}2}$（保证输入已读尽）。',
            ],
          },
        ],
      },
      {
        label: '(b) 非重复串 $\\{a, b\\}^* \\setminus \\{ww\\}$（奇中心分解证明 $+$ PDA 构造）',
        blocks: [
          {
            type: 'theorem',
            kind: '引理',
            title: '偶数长非重复串的奇中心双段刻画',
            body: '设 $|z| = 2n$。$z \\notin \\{ww\\}$ 当且仅当存在 $k, m \\ge 0$ 与两段奇数长子串 $z = u_1 c_1 v_1 \\cdot u_2 c_2 v_2$，使得 $|u_1| = |v_1| = k$、$|u_2| = |v_2| = m$ 且中心字符 **$c_1 \\neq c_2$**。\n**证明**：若 $z[p] \\neq z[p + n]$（$1 \\le p \\le n$），令 $k = p - 1,\\; m = n - p$，则前段长 $2k + 1$ 中心恰好在下标 $k + 1 = p$（字符 $c_1 = z[p]$），后段长 $2n - (2k + 1) = 2m + 1$ 中心恰好在下标 $(2k + 2) + m = n + p$（字符 $c_2 = z[n + p] \\neq c_1$）！反之亦然（取 $n = k + m + 1$ 与 $p = k + 1$）。',
          },
          {
            type: 'prose',
            text: '**非确定 PDA 两路分支构造**（初态 $q_0$ 非确定选择其一）：\n1. **奇数长分支**：两态奇偶计数器 $q_{\\text{even}} \\leftrightarrow q_{\\text{odd}}$（不动栈，读任意 $a, b$ 翻转奇偶），$q_{\\text{odd}}$ 为终态，接受一切奇数长串；\n2. **偶数长错位分支**（6 阶段精确识别 $u_1 c_1 v_1 u_2 c_2 v_2$）：\n   - **阶段 1（读 $u_1$）**：读任意字符 $a, b$，每步压入 $1$ 个 $X$（共压 $k$ 个）；\n   - **阶段 2（猜中心 $c_1$）**：非确定读入一个字符 $c_1 \\in \\{a, b\\}$，不改栈，用有限状态 $q_{\\text{pop}, c_1}$ 记住 $c_1$；\n   - **阶段 3（读 $v_1$）**：在状态记住 $c_1$ 的同时，每读一个任意字符弹出 $1$ 个 $X$，直至栈顶露出 $Z_0$（此时 $|v_1| = k = |u_1|$！），经 $\\varepsilon$-转移进入阶段 4；\n   - **阶段 4（读 $u_2$）**：状态继续携带 $c_1$，读任意字符压入 $X$（共压 $m$ 个）；\n   - **阶段 5（验中心 $c_2 \\neq c_1$）**：非确定读入与状态记忆 $c_1$ **不同**的字符 $c_2 \\in \\{a, b\\} \\setminus \\{c_1\\}$，不改栈，切入阶段 6；\n   - **阶段 6（读 $v_2$）**：每读一个任意字符弹出 $1$ 个 $X$，直至栈顶露出 $Z_0$（$|v_2| = m = |u_2|$），经 $\\varepsilon$-转移进入无出边终态 $q_f$ 接受！',
          },
        ],
      },
    ],
  },
  {
    id: 'hw09-b4',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '思考题 4',
    isBonus: true,
    textbookRef: 'Ex. 6.3.7',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '空栈 PDA 转 CFG 时变元数（及产生式规模）的紧上界',
    tags: ['等价转换', 'PDA与栈'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 6.3.7】设空栈型 PDA 有 $s$ 个状态、$t$ 个栈符号，且每条转移规则替换栈顶的字符串长度不超过 $u$。按标准方法（教材 6.3.2 节）构造等价 CFG 时，给出变元数目的紧上界（并附单条转移及全产生式规模的上界分析）。',
      },
    ],
    strategy:
      '回看 6.3.2 节三元组构造：$V = \\{S\\} \\cup \\{[p X q] \\mid p, q \\in Q,\\; X \\in \\Gamma\\}$——变元总数完全只取决于 $s$ 与 $t$，恒为 $s^2 t + 1$（与 $u$ 无关）；参数 $u$ 决定的是每条压栈长 $k \\le u$ 的转移展开出的**产生式数量**（自由枚举 $k$ 个中间/终点状态 $r_1, \\dots, r_k \\in Q$，生出 $s^k \\le s^u$ 条产生式）！',
    solution: [
      {
        blocks: [
          {
            type: 'table',
            caption: '空栈型 PDA $P = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0)$ 转 CFG 规模精确分析（$|Q| = s,\\; |\\Gamma| = t,\\; |\\gamma| \\le u$）',
            headers: ['文法度量对象', '精确紧上界', '推导依据'],
            rows: [
              ['变元总数 $|V|$', '**$s^2 t + 1$**（与 $u$ 无关）', '开始符 $S$（$1$ 个）加上全部三元组 $[p X q]$（$p, q \\in Q$ 各 $s$ 种、$X \\in \\Gamma$ 共 $t$ 种）'],
              ['开始产生式 $S \\to [q_0 Z_0 p]$ 数', '$s$', '终点状态 $p \\in Q$ 有 $s$ 种选择'],
              ['单条转移 $(q, Y_1 \\cdots Y_k) \\in \\delta(p, a, X)$ 产生的规则数', '**$s^k \\le s^u$**', '$k = 0$ 时生成 $1 = s^0$ 条 $[p X q] \\to a$；$k \\ge 1$ 时 $r_0 = q$ 固定，自由枚举 $r_1, \\dots, r_k \\in Q$ 得 $s^k$ 条'],
              ['单条产生式右部最大长度', '$u + 1$', '至多 $1$ 个终结符 $a$ 加 $u$ 个三元组变元 $[r_0 Y_1 r_1] \\cdots [r_{u-1} Y_u r_u]$'],
              ['全产生式总数 $|P|$（设共有 $m$ 条转移项）', '**$s + m \\cdot s^u$**', '$s$ 条开始规则加上每条转移至多 $s^u$ 条规则'],
            ],
          },
          {
            type: 'prose',
            text: '**关键提醒**：在一般规则 $[p X r_k] \\to a [r_0 Y_1 r_1][r_1 Y_2 r_2] \\cdots [r_{k-1} Y_k r_k]$ 中，左端起始状态 $p$ 和第一段起态 $r_0 = q$ 均已由转移项 $(q, Y_1 \\cdots Y_k) \\in \\delta(p, a, X)$ 唯一锁定，唯有 $k$ 个状态 $r_1, r_2, \\dots, r_k \\in Q$ 自由取值，故精确展开数恰好为 $s^k$（特别地，当所有规则压栈长 $u \\le 2$ 时，每条转移至多展开 $s^2$ 条产生式，整体呈多项式规模）。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw10-b2',
    hwNumber: 10,
    hwTitle: '第十次作业 · DPDA、前缀性质与 CFG 化简/CNF',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 7.1.10',
    unit: 'unit2',
    lectureId: 'lec10',
    title: '所有规则均为 $A \\to BCD$ 或 $A \\to a$ 的“三元范式”是否对一切无 $\\varepsilon$ 的 CFL 成立？',
    tags: ['CFG与二义性', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 7.1.10】对于任何不含 $\\varepsilon$ 的 CFL，是否总能找到一个文法，使其所有产生式都是 $A \\to BCD$（三个变元）或 $A \\to a$（单个终结符）形式？给出证明或反例。',
      },
    ],
    strategy:
      '一眼抓不变量：**句型长度的奇偶性**！初始句型 $S$ 长度为 $1$（奇数），规则 $A \\to BCD$ 使长度 $+2$，规则 $A \\to a$ 使长度 $+0$——派生出的任意终结串长度恒为**奇数**，连最简单的偶数长串 $aa$ 都永远生成不了！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**结论：不可能！反例为不含 $\\varepsilon$ 的最简有限语言 $L = \\{aa\\} \\in \\text{CFL}$（长度为 $2$ 的偶数串）。**',
          },
          {
            type: 'prose',
            text: '**证明（句型长度奇偶不变量）**：设文法 $G$ 的全部产生式均形如 $A \\to BCD$（$B, C, D \\in V$）或 $A \\to a$（$a \\in T$）。对推导步数 $k \\ge 0$ 归纳证明：从 $S$ 经 $k$ 步推导出的任意句型 $\\alpha$（$S \\Rightarrow^k \\alpha$）满足 **$|\\alpha|$ 为奇数**：',
          },
          {
            type: 'list',
            items: [
              '**基础（$k = 0$）**：$\\alpha = S$，$|S| = 1$ 为奇数，成立。',
              '**归纳步（$k \\ge 1$）**：设第 $k$ 步在句型 $\\alpha_{k-1}$（由归纳假设 $|\\alpha_{k-1}|$ 为奇数）中替换一个变元 $A$ 得 $\\alpha_k$：\n  - 若使用 $A \\to BCD$：$|\\alpha_k| = |\\alpha_{k-1}| - 1 + 3 = |\\alpha_{k-1}| + 2$，仍为奇数；\n  - 若使用 $A \\to a$：$|\\alpha_k| = |\\alpha_{k-1}| - 1 + 1 = |\\alpha_{k-1}|$，仍为奇数。',
            ],
          },
          {
            type: 'prose',
            text: '因此 $L(G)$ 中一切终结串的长度必为奇数（$2t + 1$），绝不可能派生长度为 $2$ 的串 $aa$，故无法生成 $L = \\{aa\\}$。$\\square$',
          },
          {
            type: 'prose',
            text: '**推广洞察（为何 CNF 必须选二元 $A \\to BC$？）**：若强行把规则统一为 $r$ 元形式 $A \\to B_1 B_2 \\cdots B_r$ 与 $A \\to a$，每步展开使句型长度模 $(r - 1)$ 不变，故所有派生串必满足 $|w| \\equiv 1 \\pmod{r - 1}$。唯有 **$r = 2$（即 CNF）** 时模数为 $r - 1 = 1$，才能无遗漏地覆盖全部正整数长度 $n \\ge 1$！',
          },
        ],
      },
    ],
  },
  {
    id: 'hw11-b1',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 7.2.1 (f)',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '用 CFL 泵引理证明 $\\{w w^R w \\mid w \\in \\{0, 1\\}^*\\}$ 不是 CFL',
    tags: ['泵引理与非正则/非CFL', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 7.2.1 (f)】用 CFL 泵引理证明语言 $L = \\{w w^R w \\mid w \\in \\{0, 1\\}^*\\}$ 不是上下文无关语言。',
      },
    ],
    strategy:
      '先立一条铁律（结构引理）：若非空串 $w_0$ 有 $r$ 个极大同色连续段，拼接 $w_0 w_0^R w_0$ 在两处接口各合并一次，段数恒为 **$3r - 2$**（所以 $L$ 中绝无 $3$ 段串，且 $4$ 段串 $0^{k_1} 1^{k_2} 0^{k_3} 1^{k_4} \\in L \\iff 2k_1 = k_3 \\land k_2 = 2k_4$）！再取 $z = (0^n 1^n)(1^n 0^n)(0^n 1^n) = 0^n 1^{2n} 0^{2n} 1^n$，滑窗 $|vwx| \\le n$ 至多跨相邻两段，统一取 **$i = 0$** 一击击破全部 $3$ 种相邻段位置！',
    solution: [
      {
        blocks: [
          {
            type: 'theorem',
            kind: '引理',
            title: '同色段数与 $4$ 段配比结构引理',
            body: '称串中极大的连续相同字符块为一个**段**（run）。设非空串 $w_0$ 恰有 $r \\ge 1$ 段，则在拼接 $w_0 \\cdot w_0^R \\cdot w_0$ 中，$w_0$ 末字符与 $w_0^R$ 首字符相同（合并 $1$ 次），$w_0^R$ 末字符与 $w_0$ 首字符相同（再合并 $1$ 次），故 $w_0 w_0^R w_0$ 的段数恒为 **$3r - 2$**（取值只能是 $1, 4, 7, \\dots$）。由此立得两条直接推论：\n1. **任何 $2$ 段串或 $3$ 段串（如 $1^+ 0^+ 1^+$、$0^+ 1^+ 0^+$）均不在 $L$ 中**；\n2. **$4$ 段串 $0^{k_1} 1^{k_2} 0^{k_3} 1^{k_4}$（$k_1, k_2, k_3, k_4 \\ge 1$）属于 $L$，当且仅当 $w_0 = 0^a 1^b$（$r = 2$），此时 $w_0 w_0^R w_0 = 0^a 1^{2b} 0^{2a} 1^b$，即必同时满足 $2k_1 = k_3$ 与 $k_2 = 2k_4$**！',
          },
          {
            type: 'prose',
            text: '**CFL 泵引理反证**：反设 $L$ 是 CFL，设其泵常数为 $n \\ge 1$。取基串 $w_0 = 0^n 1^n$，构造目标串：\n$$z = w_0 w_0^R w_0 = 0^n\\, 1^{2n}\\, 0^{2n}\\, 1^n \\in L$$\n显然 $|z| = 6n \\ge n$。对对手给出的任意合法拆分 $z = uvwxy$（满足 $|vwx| \\le n,\\; |vx| \\ge 1$），由于 $4$ 个同色段的长度依次为 $n, 2n, 2n, n$（均 $\\ge n$），长度不超过 $n$ 的滑窗 $vwx$ **至多触及相邻的两段**。无论哪种情形，统一取 **$i = 0$** 考察下泵串 $uwy$：',
          },
          {
            type: 'list',
            items: [
              '**情形 1：$vwx$ 落在第 $1, 2$ 段（$0^n 1^{2n}$）**：设 $vx$ 含 $r$ 个 $0$ 与 $s$ 个 $1$（$1 \\le r + s \\le n$），则 $uwy = 0^{n-r} 1^{2n-s} 0^{2n} 1^n$。第 $3, 4$ 段保持 $k_3 = 2n,\\; k_4 = n$ 不变，而 $k_1 = n - r$ 或 $k_2 = 2n - s$ 至少有一个严格减小：\n  - 若 $r = n$（则 $s = 0$），$uwy = 1^{2n} 0^{2n} 1^n$ 沦为 $3$ 段串，由引理知 $uwy \\notin L$；\n  - 若 $r < n$，$uwy$ 仍为 $4$ 段串（因 $s \\le n < 2n$），但 $2k_1 = 2(n - r) < 2n = k_3$ 或 $k_2 = 2n - s < 2n = 2k_4$ 必至少有一条破裂，故 $uwy \\notin L$！',
              '**情形 2：$vwx$ 落在第 $2, 3$ 段（$1^{2n} 0^{2n}$）**：设 $vx$ 含 $s$ 个 $1$ 与 $t$ 个 $0$（$1 \\le s + t \\le n < 2n$），则 $uwy = 0^n 1^{2n-s} 0^{2n-t} 1^n$ 必仍为 $4$ 段串。此时首尾段 $k_1 = n,\\; k_4 = n$ 不变，而 $k_2 = 2n - s < 2n = 2k_4$ 或 $k_3 = 2n - t < 2n = 2k_1$ 至少有一条成立，故 $uwy \\notin L$！',
              '**情形 3：$vwx$ 落在第 $3, 4$ 段（$0^{2n} 1^n$）**：设 $vx$ 含 $t$ 个 $0$ 与 $q$ 个 $1$（$1 \\le t + q \\le n$），则 $uwy = 0^n 1^{2n} 0^{2n-t} 1^{n-q}$。前两段 $k_1 = n,\\; k_2 = 2n$ 不变：\n  - 若 $q = n$（则 $t = 0$），$uwy = 0^n 1^{2n} 0^{2n}$ 沦为 $3$ 段串，故 $uwy \\notin L$；\n  - 若 $q < n$，$uwy$ 仍为 $4$ 段串，但 $k_3 = 2n - t < 2n = 2k_1$ 或 $2k_4 = 2(n - q) < 2n = k_2$ 必至少有一条成立，故 $uwy \\notin L$！',
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pumping',
              data: {
                mode: 'cfl',
                title: 'Ex. 7.2.1(f) 博弈：选 $z = 0^n 1^{2n} 0^{2n} 1^n$，用 $i = 0$ 逐一击破全部 $3$ 个相邻段情形',
                languageLatex: 'L = \\{w_0 w_0^R w_0 \\mid w_0 \\in \\{0, 1\\}^*\\}',
                chosenStringLatex: 'z = 0^n 1^{2n} 0^{2n} 1^n',
                chosenStringDesc: '四段长度均 $\\ge n$，滑窗 $|vwx| \\le n$ 至多跨相邻两段，恒破坏 $2k_1 = k_3$ 或 $k_2 = 2k_4$',
                cases: [
                  {
                    label: '情形 1：$vwx$ 落在第 $1, 2$ 段（$0^n 1^{2n}$）',
                    splitDesc: '滑窗 $|vwx| \\le n$ 落在前两段 $0^n 1^{2n}$ 内，$vx$ 含 $r$ 个 $0$ 与 $s$ 个 $1$（$1 \\le r + s \\le n$），后两段 $0^{2n} 1^n$ 保持不变。',
                    segments: [
                      { text: '$0^{\\cdots}$', role: 'u' },
                      { text: '泵翼 $v$（$0/1$）', role: 'v' },
                      { text: '中段 $w$', role: 'x' },
                      { text: '泵翼 $x$（$0/1$）', role: 'y' },
                      { text: '$1^{\\cdots} 0^{2n} 1^n$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$uwy = 0^{n-r} 1^{2n-s} 0^{2n} 1^n$',
                    contradiction: '若 $r = n$ 沦为 $3$ 段串 $\\notin L$；否则 $2(n - r) < 2n = k_3$ 或 $2n - s < 2n = 2k_4$，故 $uwy \\notin L$！',
                  },
                  {
                    label: '情形 2：$vwx$ 落在第 $2, 3$ 段（$1^{2n} 0^{2n}$）',
                    splitDesc: '滑窗 $|vwx| \\le n$ 落在中两段 $1^{2n} 0^{2n}$ 内，$vx$ 含 $s$ 个 $1$ 与 $t$ 个 $0$（$1 \\le s + t \\le n < 2n$），首尾段 $0^n$ 与 $1^n$ 保持不变。',
                    segments: [
                      { text: '$0^n 1^{\\cdots}$', role: 'u' },
                      { text: '泵翼 $v$（$1/0$）', role: 'v' },
                      { text: '中段 $w$', role: 'x' },
                      { text: '泵翼 $x$（$1/0$）', role: 'y' },
                      { text: '$0^{\\cdots} 1^n$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$uwy = 0^n 1^{2n-s} 0^{2n-t} 1^n$',
                    contradiction: '因 $s, t \\le n < 2n$ 仍为 $4$ 段串，但 $2n - s < 2n = 2k_4$ 或 $2n - t < 2n = 2k_1$，必违背结构引理！',
                  },
                  {
                    label: '情形 3：$vwx$ 落在第 $3, 4$ 段（$0^{2n} 1^n$）',
                    splitDesc: '滑窗 $|vwx| \\le n$ 落在后两段 $0^{2n} 1^n$ 内，$vx$ 含 $t$ 个 $0$ 与 $q$ 个 $1$（$1 \\le t + q \\le n$），前两段 $0^n 1^{2n}$ 保持不变。',
                    segments: [
                      { text: '$0^n 1^{2n} 0^{\\cdots}$', role: 'u' },
                      { text: '泵翼 $v$（$0/1$）', role: 'v' },
                      { text: '中段 $w$', role: 'x' },
                      { text: '泵翼 $x$（$0/1$）', role: 'y' },
                      { text: '$1^{\\cdots}$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$uwy = 0^n 1^{2n} 0^{2n-t} 1^{n-q}$',
                    contradiction: '若 $q = n$ 沦为 $3$ 段串 $\\notin L$；否则 $2n - t < 2n = 2k_1$ 或 $2(n - q) < 2n = k_2$，故 $uwy \\notin L$！',
                  },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '全部三种位置均导出矛盾，故 $L = \\{w w^R w \\mid w \\in \\{0, 1\\}^*\\}$ 不是上下文无关语言。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw11-b2',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 7.3.3 (b), (c)',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '证明 CFL 对 $\\max(L)$ 运算与 $\\text{half}(L)$ 运算均不封闭',
    tags: ['封闭性与CYK', '泵引理与非正则/非CFL'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 7.3.3 (b), (c)】证明上下文无关语言对以下两种运算均不封闭：\n(b) $\\max(L) = \\{w \\in L \\mid \\nexists x \\neq \\varepsilon,\\; wx \\in L\\}$（无真延伸的最大串）；\n(c) $\\text{half}(L) = \\{w \\mid \\exists x,\\; |x| = |w| \\land wx \\in L\\}$（所有偶数长串的前半段）。',
      },
    ],
    strategy:
      '反证不封闭的统一大法：**挑一个由极简 CFG / 并运算造出的 CFL $L$，让目标运算 $\\max(L)$ 或 $\\text{half}(L)$（再配合 CFL 对“与正则语言交”的封闭性！）恰好筛出经典非 CFL（如 $\\{0^i 1^j 2^{\\max(i, j)}\\}$ 或 $\\{0^i 1^i 2^i \\#\\}$）**！',
    solution: [
      {
        label: '(b) 证明 CFL 对 $\\max(L)$ 不封闭',
        blocks: [
          {
            type: 'prose',
            text: '**构造反例语言 $L \\in \\text{CFL}$**：取 $L = L_1 \\cup L_2$，其中\n- $L_1 = \\{0^i 1^j 2^k \\mid k \\le i\\}$（由 CFG $S_1 \\to 0 S_1 2 \\mid 0 S_1 \\mid B_1,\\; B_1 \\to 1 B_1 \\mid \\varepsilon$ 生成）；\n- $L_2 = \\{0^i 1^j 2^k \\mid k \\le j\\}$（由 CFG $S_2 \\to A_2 C_2,\\; A_2 \\to 0 A_2 \\mid \\varepsilon,\\; C_2 \\to 1 C_2 2 \\mid 1 C_2 \\mid \\varepsilon$ 生成）。\n因 CFL 对并运算封闭，故 $L = \\{0^i 1^j 2^k \\mid k \\le \\max(i, j)\\}$ 是 CFL。',
          },
          {
            type: 'prose',
            text: '**精确求解 $\\max(L)$**：对任意 $w = 0^i 1^j 2^k \\in L$：\n- 若 $k = 0$：当 $j = 0$ 时可在末尾追加 $0$ 得 $0^{i+1} \\in L$，当 $j \\ge 1$ 时可追加 $1$ 得 $0^i 1^{j+1} \\in L$，故所有 $k = 0$ 的串都不是极大串；\n- 若 $k \\ge 1$：保持 $0^* 1^* 2^*$ 格式的唯一可能真延伸是追加 $2$，它留在 $L$ 中当且仅当 $k + 1 \\le \\max(i, j)$。因此 $w$ 无法再延伸当且仅当 $k = \\max(i, j) \\ge 1$：',
          },
          {
            type: 'math',
            latex: '\\max(L) = \\{\\, 0^i 1^j 2^{\\max(i, j)} \\mid \\max(i, j) \\ge 1 \\,\\}',
          },
          {
            type: 'prose',
            text: '**用 CFL 泵引理证 $\\max(L) \\notin \\text{CFL}$**：反设其为 CFL，泵常数为 $p \\ge 1$，选 $z = 0^p 1^p 2^p \\in \\max(L)$。对任意拆分 $z = uvwxy$（$|vwx| \\le p,\\; |vx| \\ge 1$）：\n- 若 $v$ 或 $x$ 含两种不同字符，取 $i = 2$ 立得乱序串 $\\notin 0^* 1^* 2^*$，矛盾；\n- 否则 $v, x$ 各自单色，且 $|vwx| \\le p$ 导致 $vwx$ 不能同含 $0$ 和 $2$：\n  - **若 $vwx$ 不含 $2$**（落在 $0^p 1^p$ 内）：取 **$i = 2$**，至少使 $n_0$ 或 $n_1$ 增至 $> p$，故 $\\max(n_0, n_1) > p = n_2$，$u v^2 w x^2 y \\notin \\max(L)$；\n  - **若 $vwx$ 不含 $0$**（落在 $1^p 2^p$ 内）：若 $vx$ 含 $2$，取 **$i = 0$** 使 $n_2 < p = n_0 \\le \\max(n_0, n_1)$，得 $uwy \\notin \\max(L)$；若 $vx$ 全为 $1$，取 **$i = 2$** 使 $n_1 > p = n_2$，同样 $\\max(n_0, n_1) > n_2$，$u v^2 w x^2 y \\notin \\max(L)$！\n全部情形矛盾，故 $\\max(L) \\notin \\text{CFL}$，CFL 对 $\\max$ 运算不封闭。',
          },
        ],
      },
      {
        label: '(c) 证明 CFL 对 $\\text{half}(L)$ 不封闭',
        blocks: [
          {
            type: 'prose',
            text: '**构造反例语言 $L \\in \\text{CFL}$**：取 $L = \\{0^i 1^i 2^j \\# 3^{3j+1} \\mid i, j \\ge 0\\}$。它由极简 CFG\n$$S \\to AB,\\qquad A \\to 0 A 1 \\mid \\varepsilon,\\qquad B \\to 2 B 333 \\mid \\# 3$$\n生成，显然是 CFL！',
          },
          {
            type: 'prose',
            text: '**利用 $\\text{CFL} \\cap \\text{REG}$ 与同态封闭反证**：反设 $\\text{half}(L)$ 是 CFL。取正则语言 $R = 0^* 1^* 2^* \\#$，则 $K = \\text{half}(L) \\cap R$ 也必为 CFL。考察任意 $w \\in K$：因为分隔符 $\\#$ 在 $L$ 的每个串中**恰好出现一次**且紧隔 $2^j$ 与 $3^{3j+1}$，而 $w$ 以 $\\#$ 结尾，故 $w$ 必等于 $\\#$ 及其左侧全部前缀 $0^i 1^i 2^j \\#$，其配对后半段必为 $x = 3^{3j+1}$！由等长条件 $|w| = |x|$ 得：',
          },
          {
            type: 'math',
            latex: '|w| = 2i + j + 1 = 3j + 1 = |x| \\iff i = j \\implies \\text{half}(L) \\cap (0^* 1^* 2^* \\#) = \\{0^i 1^i 2^i \\# \\mid i \\ge 0\\}',
          },
          {
            type: 'prose',
            text: '再施加抹除同态 $h(\\#) = \\varepsilon$（$0, 1, 2$ 保持不变），因 CFL 对同态封闭，将推出 $h(K) = \\{0^i 1^i 2^i \\mid i \\ge 0\\}$ 是 CFL，与经典非 CFL 结论矛盾！故 CFL 对 $\\text{half}$ 运算不封闭。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw11-b3',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '思考题 3',
    isBonus: true,
    textbookRef: 'Ex. 7.3.6',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '形式化证明：CFL 对反转运算 $L^R$ 封闭',
    tags: ['封闭性与CYK', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 7.3.6】给出教材定理 7.25 的形式化证明：上下文无关语言在反转运算下封闭（若 $L$ 是 CFL，则 $L^R = \\{w^R \\mid w \\in L\\}$ 也是 CFL）。',
      },
    ],
    strategy:
      '把原 CFG 的每条产生式右部全部倒写得到反转文法 $G^R$，再用**对推导步数 $k$ 的强数学归纳法**证明更强命题：$A \\Rightarrow_G^k \\alpha \\iff A \\Rightarrow_{G^R}^k \\alpha^R$（反向直接利用对合性 $(G^R)^R = G$ 一行省去重复证明）！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '设 $L = L(G)$，其中 CFG $G = (V, T, P, S)$。构造反转文法 $G^R = (V, T, P^R, S)$，其中：',
          },
          {
            type: 'math',
            latex: 'P^R = \\{\\, A \\to \\beta^R \\mid (A \\to \\beta) \\in P \\,\\}',
          },
          {
            type: 'prose',
            text: '（例如 $S \\to a S b \\mid c$ 经反转变为 $S \\to b S a \\mid c$。）下面对推导步数 $k \\ge 0$ 做**强数学归纳**，证明对任意 $A \\in V$ 与句型 $\\alpha \\in (V \\cup T)^*$：',
          },
          {
            type: 'math',
            latex: 'A \\Rightarrow_G^k \\alpha \\iff A \\Rightarrow_{G^R}^k \\alpha^R',
          },
          {
            type: 'list',
            items: [
              '**基础（$k = 0$）**：$A \\Rightarrow_G^0 \\alpha \\iff \\alpha = A$。因单个变元满足 $A^R = A$，故等价于 $\\alpha^R = A \\iff A \\Rightarrow_{G^R}^0 \\alpha^R$。',
              '**归纳步（$k \\ge 1$，先证 $\\Rightarrow$）**：设强归纳假设对一切步数 $< k$ 成立。若 $A \\Rightarrow_G^k \\alpha$，拆分首步推导 $A \\Rightarrow_G \\beta \\Rightarrow_G^{k-1} \\alpha$，将产生式右部写为 $\\beta = X_1 X_2 \\cdots X_m$（$m \\ge 0$，当 $m = 0$ 即 $\\beta = \\varepsilon$ 时 $\\alpha = \\varepsilon = \\alpha^R$，$A \\to \\varepsilon \\in P^R$ 显然成立）。当 $m \\ge 1$ 时，后续 $k - 1$ 步推导可按每个符号独立分解为 $\\alpha = \\alpha_1 \\alpha_2 \\cdots \\alpha_m$，满足：\n  - 若 $X_i \\in T$（终结符），则 $k_i = 0$ 且 $\\alpha_i = X_i = \\alpha_i^R$，显然 $X_i \\Rightarrow_{G^R}^{0} \\alpha_i^R$；\n  - 若 $X_i \\in V$（变元），则 $X_i \\Rightarrow_G^{k_i} \\alpha_i$ 且 $k_i \\le k - 1 < k$，由强归纳假设得 $X_i \\Rightarrow_{G^R}^{k_i} \\alpha_i^R$；\n  其中 $\\sum_{i=1}^m k_i = k - 1$。因 $(A \\to \\beta) \\in P$，有 $(A \\to \\beta^R) = (A \\to X_m \\cdots X_2 X_1) \\in P^R$，于是在 $G^R$ 中执行：\n  $$A \\Rightarrow_{G^R} X_m \\cdots X_2 X_1 \\Rightarrow_{G^R}^{k-1} \\alpha_m^R \\cdots \\alpha_2^R \\alpha_1^R = (\\alpha_1 \\alpha_2 \\cdots \\alpha_m)^R = \\alpha^R$$\n  总步数恰好为 $1 + \\sum_{i=1}^m k_i = k$！',
              '**反向（$\\Leftarrow$）**：注意到文法反转是对合变换，即 $(G^R)^R = G$，且 $(\\alpha^R)^R = \\alpha$。将已证的 $\\Rightarrow$ 方向应用于文法 $G^R$，立得 $A \\Rightarrow_{G^R}^k \\alpha^R \\implies A \\Rightarrow_{(G^R)^R}^k (\\alpha^R)^R$，即 $A \\Rightarrow_G^k \\alpha$！',
            ],
          },
          {
            type: 'prose',
            text: '取 $A = S$ 且限制 $\\alpha = w \\in T^*$，立得 $w \\in L(G) \\iff w^R \\in L(G^R)$，即 $L(G^R) = L(G)^R = L^R$，故 $L^R$ 必为 CFL。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw11-b4',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '思考题 4',
    isBonus: true,
    textbookRef: 'Ex. 7.4.1 (a)',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '设计算法判定给定 CFG 生成的语言 $L(G)$ 是否为有限集',
    tags: ['封闭性与CYK'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 7.4.1 (a)】给出一个判定算法：对任意给定的 CFG $G$，判定 $L(G)$ 是否是有穷语言（提示：使用泵引理）。',
      },
    ],
    strategy:
      '掌握**两种等价判定算法**：① 紧扣提示套 **CFL 泵引理**——化 CNF 后设 $n = 2^{|V\'|}$，证明 $L(G)$ 无穷 $\\iff$ 存在长度落在窗口 $[n,\\; 2n - 1]$ 内的串属于 $L(G\')$，对窗口内有限个串逐一跑 CYK；② 更高效的多项式时间**依赖图判环法**——彻底消除无用符号后转 CNF，检查变元依赖图是否有有向环！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**算法一（基于 CFL 泵引理 $+$ CYK 窗口检测）**：\n1. 先对 $G$ 化简（消 $\\varepsilon$-产生式、单产生式、无用符号）并化为等价 CNF 文法 $G\' = (V\', T, P\', S)$（满足 $L(G\') = L(G) \\setminus \\{\\varepsilon\\}$；注意到增删单串 $\\varepsilon$ 不改变有穷性）。若 $S$ 已被删去，则 $L(G\') = \\emptyset$，直接输出“有限”。\n2. 记变元数 $m = |V\'|$，令泵常数 $n = 2^m$（CNF 中树高 $\\le m$ 的分析树叶数至多 $2^{m-1}$，故任意长度 $\\ge 2^m$ 的串必满足泵引理条件）。\n3. **核心等价命题**：$L(G)$ 是无穷语言 $\\iff$ 存在 $w \\in L(G\')$ 满足 **$n \\le |w| \\le 2n - 1$**。\n   - **($\\Leftarrow$)**：若存在 $w \\in L(G\')$ 且 $|w| \\ge n$，由 CFL 泵引理可拆为 $w = u v w_0 x y$（$|v x| \\ge 1$），则 $\\{u v^i w_0 x^i y \\mid i \\ge 0\\} \\subseteq L(G\')$ 含无穷多个不同长度的串，故 $L(G)$ 无穷。\n   - **($\\Rightarrow$)**：若 $L(G)$ 无穷，则 $L(G\')$ 必含长度 $\\ge n$ 的串。取其中**长度最短**者 $z \\in L(G\')$（$|z| \\ge n$）。反设 $|z| \\ge 2n$：按 CFL 泵引理拆为 $z = u v w_0 x y$（$1 \\le |v x| \\le |v w_0 x| \\le n$），下泵取 $z\' = u w_0 y \\in L(G\')$，则其长度满足\n     $$n = 2n - n \\le |z| - |vx| = |z\'| < |z|$$\n     这与 $z$ 是“长度 $\\ge n$ 的最短串”矛盾！故必有 $n \\le |z| \\le 2n - 1$。\n4. 枚举 $T^*$ 中全部满足 $n \\le |w| \\le 2n - 1$ 的有限个串，逐一运行 CYK 算法判定 $w \\in L(G\')$：只要命中任一串即输出“无穷（否）”，全部未命中则输出“有限（是）”。',
          },
          {
            type: 'prose',
            text: '**算法二（多项式时间依赖图判环法）**：将 $G$ 化为**彻底消除无用符号（先删非生成符，再删不可达符）**后的 CNF 文法 $G\'$，构造变元有向依赖图 $D = (V\', E)$：对每条二元产生式 $A \\to BC \\in P\'$，连有向边 $A \\to B$ 与 $A \\to C$。\n- **关键前提（为何必须先消无用符号？）**：若残留不可达环或非生成环，图中有环却无法产出终结串，会导致误判！消除无用符号后，每个 $A \\in V\'$ 既从 $S$ 可达（$S \\Rightarrow^* \\alpha A \\beta \\Rightarrow^* u A v$）又能生成非空终结串（$A \\Rightarrow^* t,\\; |t| \\ge 1$）。\n- **等价性**：若 $D$ 含环，沿环存在推导 $A \\Rightarrow^+ \\gamma A \\delta$（CNF 中每条二元步严格增加右部变元数，故 $|\\gamma \\delta| \\ge 1$），从而可无限泵出任意长串，$L(G)$ 无穷；若 $D$ 为有向无环图（DAG），则任意分析树高至多 $|V\'|$，叶数至多 $2^{|V\'| - 1}$，故 $L(G)$ 有限。用 DFS 或拓扑排序在 $O(|V\'| + |P\'|)$ 时间内即可判定！',
          },
          {
            type: 'table',
            caption: '两种 CFG 有限性判定算法对比',
            headers: ['维度', '算法一：泵引理窗口 $+$ CYK', '算法二：无用符号消除 $+$ 依赖图判环'],
            rows: [
              ['核心思想', '检验有限窗口 $[2^m,\\; 2^{m+1}-1]$ 内是否存在合法串', '检验消除无用符号后的 CNF 变元依赖图是否存在有向环'],
              ['理论依赖', 'CFL 泵引理 $+$ CYK 成员算法', 'CNF 化简（可达/生成闭包） $+$ 图论 DAG 检测'],
              ['时间复杂度', '双指数级（仅作可判定性理论证明）', '**多项式时间**（建 CNF 后仅需 $O(|V\'| + |P\'|)$）'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hw13-b1',
    hwNumber: 13,
    hwTitle: '第十三次作业 · 非确定图灵机、多带图灵机、计数器机与编码',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 8.5.1 (d)',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '用尽量少的计数器构造计数器机接受 $\\{a^i b^j c^k \\mid i = j \\lor i = k \\lor j = k\\}$',
    tags: ['图灵机与计数器机', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 8.5.1 (d)】使用尽量少的计数器（不超过 $2$ 个），清晰描述接受语言 $L = \\{a^i b^j c^k \\mid i = j \\lor i = k \\lor j = k\\}$ 的计数器机。',
      },
    ],
    strategy:
      '在教材标准（允许非确定性）的计数器机定义下，**只需 $1$ 个计数器 $C$**（且 $0$ 个计数器退化为有限自动机，无法识别 $a^i b^i$，故 **$1$ 个已达理论下界**）！起手非确定分叉三选一，分别检验 $i = j$、$i = k$ 或 $j = k$，每条分支都是最简单的单计数器加减抵消并严守 $a^* b^* c^*$ 顺序！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**最优构造：仅需 $1$ 个计数器 $C$（非确定 $3$ 分支）**。初态 $q_0$ 在 $C = 0$ 时经 $\\varepsilon$-转移非确定猜想成立的等式，分别进入 $q_{a1}$（验 $i = j$）、$q_{a2}$（验 $i = k$）或 $q_{a3}$（验 $j = k$），终态集 $F = \\{q_{c1},\\; q_{f2},\\; q_{f3}\\}$：',
          },
          {
            type: 'table',
            caption: '单计数器非确定计数器机全部 $3$ 分支转移表（无缝兼容 $i, j, k = 0$ 全部边界）',
            headers: ['分支目标', '状态', '条件 $(\\text{输入}, C)$', '动作 $(q\', \\Delta C)$', '语义说明'],
            rows: [
              ['起手分叉', '$\\to q_0$', '$(\\varepsilon,\\; C = 0)$', '$(q_{a1}, 0) \\mid (q_{a2}, 0) \\mid (q_{a3}, 0)$', '非确定猜想 $i = j$、$i = k$ 或 $j = k$'],
              ['分支 1（$i = j$）', '$q_{a1}$', '$(a,\\; \\text{任意})$ / $(\\varepsilon,\\; \\text{任意})$', '$(q_{a1}, +1)$ / $(q_{b1}, 0)$', '读 $a^i$ 令 $C \\leftarrow i$，随后转入 $b$ 段'],
              ['分支 1（$i = j$）', '$q_{b1}$', '$(b,\\; C > 0)$ / $(\\varepsilon,\\; C = 0)$', '$(q_{b1}, -1)$ / $(q_{c1}, 0)$', '用 $b^j$ 扣减 $C$，恰归零即达成 $i = j$ 进终态 $q_{c1}$'],
              ['分支 1（$i = j$）', '$* q_{c1}$', '$(c,\\; C = 0)$', '$(q_{c1}, 0)$', '吸收任意 $c^k$（严禁再出现 $a$ 或 $b$）'],
              ['分支 2（$i = k$）', '$q_{a2}$', '$(a,\\; \\text{任意})$ / $(\\varepsilon,\\; \\text{任意})$', '$(q_{a2}, +1)$ / $(q_{b2}, 0)$', '读 $a^i$ 令 $C \\leftarrow i$，随后转入 $b$ 段'],
              ['分支 2（$i = k$）', '$q_{b2}$', '$(b,\\; \\text{任意})$ / $(\\varepsilon,\\; \\text{任意})$', '$(q_{b2}, 0)$ / $(q_{c2}, 0)$', '忽略任意 $b^j$（$C$ 保持为 $i$），转入 $c$ 段'],
              ['分支 2（$i = k$）', '$q_{c2}$', '$(c,\\; C > 0)$ / $(\\varepsilon,\\; C = 0)$', '$(q_{c2}, -1)$ / $(q_{f2}, 0)$', '用 $c^k$ 扣减 $C$，归零进无出边终态 $q_{f2}$'],
              ['分支 3（$j = k$）', '$q_{a3}$', '$(a,\\; C = 0)$ / $(\\varepsilon,\\; C = 0)$', '$(q_{a3}, 0)$ / $(q_{b3}, 0)$', '忽略任意 $a^i$（$C$ 保持 $0$），转入 $b$ 段'],
              ['分支 3（$j = k$）', '$q_{b3}$', '$(b,\\; \\text{任意})$ / $(\\varepsilon,\\; \\text{任意})$', '$(q_{b3}, +1)$ / $(q_{c3}, 0)$', '读 $b^j$ 令 $C \\leftarrow j$，转入 $c$ 段'],
              ['分支 3（$j = k$）', '$q_{c3}$', '$(c,\\; C > 0)$ / $(\\varepsilon,\\; C = 0)$', '$(q_{c3}, -1)$ / $(q_{f3}, 0)$', '用 $c^k$ 扣减 $C$，归零进无出边终态 $q_{f3}$'],
            ],
          },
          {
            type: 'prose',
            text: '**极小性与确定性补充**：\n- $0$ 个计数器退化为有限自动机，无法识别非正则语言 $L$，故非确定模型下 **$1$ 个计数器为严格最小值**；\n- 若题目额外要求**确定性**计数器机，由双计数器机的图灵完备性，**$2$ 个计数器**即可通过哥德尔编码 $2^i 3^j$（或直接模拟单带图灵机）在有限步内确定判定三对等式。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw14-b1',
    hwNumber: 14,
    hwTitle: '第十四次作业 · 停机问题、Rice 定理与不可判定归约',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 9.1.3 (b)',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '非主对角线对角化：证明 $\\{w_i \\mid w_{2i} \\notin L(M_i)\\}$ 不是递归可枚举语言',
    tags: ['不可判定与归约', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 9.1.3 (b)】利用矩阵图 9-1 中非主对角线的无穷点序列，用对角化论证证明语言 $L = \\{w_i \\mid w_{2i} \\notin L(M_i)\\}$ 不能被任何图灵机接受（即 $L \\notin \\text{RE}$）。',
      },
    ],
    strategy:
      '本题翻转的是斜率为 $2$ 的射线上的格子 $(i,\\; 2i)$！核心桥梁是二进制编号规则下的**下标倍增恒等式**：$(1 w_i)_2 = i \\implies 2i = (1 w_i 0)_2 \\implies w_{2i} = w_i 0$！反设 $L = L(M)$，只需造一台“剥离末位 $0$ 后模拟 $M$”的新图灵机 $M\' = M_k$，在格子 $(k,\\; 2k)$ 立刻撞出经典对角矛盾！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**前置性质（下标倍增恒等式 $w_{2i} = w_i 0$）**：回顾输入串的二进制编码规则 $j = (1 w_j)_2$。将正整数 $i$ 乘以 $2$ 等价于在其二进制表示末尾补 $0$，因此 $2i = (1 w_i 0)_2$，即对一切 $i \\ge 1$ 恒有 **$w_{2i} = w_i 0$**（反之，恰当且仅当输入串 $x$ 以 $0$ 结尾时其编号为偶数，且删去末位 $0$ 唯一还原 $w_i$）：',
          },
          {
            type: 'table',
            caption: '斜率 $2$ 非主对角线位置 $(i, 2i)$ 与 $w_{2i} = w_i 0$ 对照',
            headers: ['行号 $i$', '$w_i$（$(1 w_i)_2 = i$）', '偶数倍列号 $2i$', '$w_{2i} = w_i 0$', '对角化矩阵中翻转的格子'],
            rows: [
              ['$i = 1$', '$w_1 = \\varepsilon$', '$2i = 2$', '$w_2 = 0$', '格子 $(M_1,\\; w_2)$'],
              ['$i = 2$', '$w_2 = 0$', '$2i = 4$', '$w_4 = 00$', '格子 $(M_2,\\; w_4)$'],
              ['$i = 3$', '$w_3 = 1$', '$2i = 6$', '$w_6 = 10$', '格子 $(M_3,\\; w_6)$'],
              ['$i = k$', '$w_k$', '$2i = 2k$', '$w_{2k} = w_k 0$', '格子 $(M_k,\\; w_{2k})$ **$\\leftarrow$ 矛盾点！**'],
            ],
          },
          {
            type: 'prose',
            text: '**反证与对角化构造**：反设存在图灵机 $M$ 使得 $L(M) = L = \\{w_i \\mid w_{2i} \\notin L(M_i)\\}$。构造新图灵机 $M\'$，它在任意输入串 $x \\in \\{0, 1\\}^*$ 上执行：\n1. 若 $x$ 为空串或以 $1$ 结尾（即 $x$ 的编号为奇数），直接拒绝；\n2. 若 $x = u 0$（即 $x = w_{2i}$ 且 $u = w_i$），擦掉末位 $0$，随后在 $u$ 上模拟 $M(u)$，接受当且仅当 $M$ 接受 $u$。\n由此对一切 $i \\ge 1$，恒有：\n$$w_{2i} \\in L(M\') \\iff w_i \\in L(M) = L$$',
          },
          {
            type: 'prose',
            text: '因为 $M\'$ 是一台合法图灵机，它在全部图灵机枚举 $M_1, M_2, \\dots$ 中必占有某个编号 $k$，即 $M\' = M_k$。将 $i = k$ 代入上式并结合 $L$ 的定义，考察矩阵第 $k$ 行第 $2k$ 列对应的串 $w_{2k}$：',
          },
          {
            type: 'math',
            latex: 'w_{2k} \\in L(M_k) \\iff w_{2k} \\in L(M\') \\iff w_k \\in L(M) = L \\iff w_{2k} \\notin L(M_k)',
          },
          {
            type: 'prose',
            text: '导出逻辑矛盾！故不存在接受 $L$ 的图灵机，即 $L \\notin \\text{RE}$。（注：若采用教材另一等价表述 $L\' = \\{w_{2i} \\mid w_{2i} \\notin L(M_i)\\}$，甚至无需构造 $M\'$，直接反设 $L\' = L(M_k)$ 并检验 $w_{2k} \\in L(M_k) \\iff w_{2k} \\notin L(M_k)$ 一步即得矛盾！）$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw14-b2',
    hwNumber: 14,
    hwTitle: '第十四次作业 · 停机问题、Rice 定理与不可判定归约',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 9.2.6',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '系统辨析递归语言（$\\text{REC}$）与递归可枚举语言（$\\text{RE}$）对六大运算的封闭性',
    tags: ['封闭性与CYK', '不可判定与归约'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 9.2.6】分别区分**递归语言（$\\text{REC}$）**与**递归可枚举语言（$\\text{RE}$）**对下列六种运算是否封闭，并给出清晰构造或反例：\n(a) 并；(b) 交；(c) 连接；(d) 克林闭包 $*$；(e) 同态；(f) 逆同态。',
      },
    ],
    strategy:
      '一眼记牢全景口诀：**$\\text{RE}$ 对这 $6$ 大运算全封闭；$\\text{REC}$ 对 $5$ 个封闭，唯独对一般同态不封闭**（因为允许擦除 $h(\\#) = \\varepsilon$ 会抹掉计步填充符 $\\#^t$，瞬间把可判定的“限时停机记录”压成不可判定的 $L_u$！）',
    solution: [
      {
        blocks: [
          {
            type: 'table',
            caption: '$\\text{REC}$ 与 $\\text{RE}$ 六大运算封闭性全景对照与证明纲要',
            headers: ['运算', '$\\text{REC}$（总停机判定器）', '$\\text{RE}$（一般识别机 / 等价 NTM）'],
            rows: [
              [
                '(a) 并 $L_1 \\cup L_2$',
                '**封闭**：依次运行总停机机 $M_1(w)$ 与 $M_2(w)$，任一接受则接受，均拒绝则拒绝。',
                '**封闭**：用双带**交错单步（并行）**模拟 $M_1(w)$ 与 $M_2(w)$，任一接受立刻停机接受。（绝不能串行！）',
              ],
              [
                '(b) 交 $L_1 \\cap L_2$',
                '**封闭**：依次运行 $M_1(w)$ 与 $M_2(w)$，两者均接受才接受，否则拒绝。',
                '**封闭**：先模拟 $M_1(w)$，若接受再模拟 $M_2(w)$，也接受才接受（亦可用交错并行模拟）。',
              ],
              [
                '(c) 连接 $L_1 L_2$',
                '**封闭**：枚举 $w$ 的全部 $|w| + 1$ 种有限切分 $w = u v$，依次调用必停机 $M_1(u), M_2(v)$，存在均接受者则接受。',
                '**封闭**：用 NTM（与标准 TM 等价）非确定猜测切分 $w = u v$，再依次模拟 $M_1(u)$ 与 $M_2(v)$。',
              ],
              [
                '(d) 星闭包 $L^*$',
                '**封闭**：$w = \\varepsilon$ 直接接受；否则枚举将 $w$ 划为非空子串的全部有限种切法（共 $2^{|w|-1}$ 种），逐段用 $M$ 判定。',
                '**封闭**：$w = \\varepsilon$ 直接接受；否则 NTM 非确定猜测分段点并逐段模拟 $M$。',
              ],
              [
                '(e) 同态 $h(L)$',
                '**不封闭！** 反例：取 $L = \\{\\langle M, w \\rangle \\#^t \\mid M \\text{ 在 } t \\text{ 步内接受 } w\\} \\in \\text{REC}$（限时 $t$ 步模拟必停机），令 $h(\\#) = \\varepsilon$ 且其余字符不变，则 $h(L) = L_u \\notin \\text{REC}$！',
                '**封闭**：对输入 $y$，NTM 非确定猜测原像串 $x$（或交错枚举一切 $x \\in \\Sigma^*$），验证 $h(x) = y$ 并模拟 $M(x)$，两者皆成立则接受。',
              ],
              [
                '(f) 逆同态 $h^{-1}(L)$',
                '**封闭**：对输入 $w$，先机械计算 $h(w)$，再喂给必停机判定器 $M(h(w))$，直接返回其判定结果。',
                '**封闭**：对输入 $w$，先机械计算 $h(w)$，再模拟 $M(h(w))$，接受当且仅当 $M$ 接受 $h(w)$。',
              ],
            ],
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '三大考场高频陷阱与延伸辨析',
            body: '1. **$\\text{RE}$ 并运算严禁串行模拟**：若先跑 $M_1(w)$ 再跑 $M_2(w)$，一旦 $M_1(w)$ 死循环而 $w \\in L_2$，整机会卡死在 $M_1$ 上永远无法接受 $w$！必须用多带交错单步（dovetailing）或等价 NTM 非确定二选一。\n2. **$\\varepsilon$-自由同态下 $\\text{REC}$ 反而是封闭的**：若限定同态满足 $|h(a)| \\ge 1$（无擦除），则对任意输出 $y$，其一切原像 $x$ 均满足 $|x| \\le |y|$，候选原像集合**有限**，逐一检验 $h(x) = y \\land x \\in L$ 必在有限步内停机！由此可见，$\\text{REC}$ 对一般同态不封闭的根源完全在于允许 $h(\\#) = \\varepsilon$ 擦除步数凭证，将有界验证投射为无界存在量词 $\\exists t$。\n3. **与补运算对照记忆**：$\\text{REC}$ 对补封闭（直接互换停机接受/拒绝态）；$\\text{RE}$ 对补**不封闭**（否则由 $L_u \\in \\text{RE}$ 推出 $\\overline{L_u} \\in \\text{RE} \\implies L_u \\in \\text{REC}$，矛盾）。',
          },
        ],
      },
    ],
  },
]
