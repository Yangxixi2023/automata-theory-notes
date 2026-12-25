import { Problem } from '../../types'

export const PROBLEMS_HW06: Problem[] = [
  {
    id: 'hw06-1',
    hwNumber: 6,
    hwTitle: '第六次作业 · 非正则证明、DFA 最小化与 Moore 机',
    numberLabel: '第 1 题',
    unit: 'unit1',
    lectureId: 'lec06',
    title: '证明四个经典语言不是正则语言（双解法：区分前缀法 & 泵引理）',
    tags: ['泵引理与非正则/非CFL', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。给定下列四个语言，证明它们都不是正则语言：\n(1) $L_1 = \\{0^n 1^m \\mid n \\le m\\}$\n(2) $L_2 = \\{ww \\mid w \\in \\Sigma^*\\}$\n(3) $L_3 = \\{ww^R \\mid w \\in \\Sigma^*\\}$\n(4) $L_4 = \\{w\\bar{w} \\mid w \\in \\Sigma^*\\}$（$\\bar{w}$ 表示把 $w$ 中 `0`, `1` 互换所得的串）',
      },
    ],
    strategy:
      '这里展示两种统一秒杀模板：\n- **法一（区分前缀法 / Myhill-Nerode，解答首推）**：构造无穷前缀族 $x_k$，对任意 $i < j$ 给同一后缀 $z$ 使 $x_i z \\in L$ 而 $x_j z \\notin L$，说明这些前缀在任何 DFA 中必达不同状态，与状态有限矛盾！\n- **法二（泵引理标准四步）**：反设泵长度 $p$，选前段全为 $0^p$ 的串，借 $|xy| \\le p$ 锁定 $y = 0^k\\;(k \\ge 1)$ 后向上或向下泵破坏平衡。',
    solution: [
      {
        label: '交互博弈：四类非正则语言的泵引理切分对比',
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'pumping',
              data: {
                mode: 'regular',
                title: 'HW6 第 1 题：四语言正则泵引理一键博弈对比（记泵长度为 $n$）',
                languageLatex:
                  'L_1=\\{0^p 1^q \\mid p\\le q\\},\\; L_2=\\{ww\\},\\; L_3=\\{ww^R\\},\\; L_4=\\{w\\bar{w}\\}',
                chosenStringLatex: '0^n 1^n \\;/\\; 0^n 1 0^n 1 \\;/\\; 0^n 1 1 0^n \\;/\\; 0^n 1^n',
                chosenStringDesc: '均以前导 $0^n$ 开局，借 $|xy|\\le n$ 将循环节 $y$ 死锁在纯 `0` 前缀中',
                cases: [
                  {
                    label: '(1) $0^p 1^q\\;(p\\le q)$',
                    splitDesc:
                      '选串 $w = 0^n 1^n \\in L_1$。因 $|xy|\\le n$ 且 $|y|\\ge 1$，必有 $x = 0^a,\\; y = 0^k\\;(1\\le k\\le n),\\; z = 0^{n-a-k}1^n$。注意此题必须**向上泵**（$i=0$ 时 $0^{n-k}1^n$ 仍在 $L_1$ 中！）。',
                    segments: [
                      { text: '$0^a$', role: 'x' },
                      { text: '$0^k\\;(k\\ge 1)$', role: 'y' },
                      { text: '$0^{n-a-k} 1^n$', role: 'z' },
                    ],
                    pumpI: 2,
                    pumpedText: '$xy^2 z = 0^{n+k} 1^n$',
                    contradiction: '因 $k \\ge 1$ 有 $n+k > n$，违背 $p \\le q$，故 $xy^2 z \\notin L_1$！',
                  },
                  {
                    label: '(2) $ww$',
                    splitDesc:
                      '选串 $w = 0^n 1 0^n 1 \\in L_2$。由 $|xy|\\le n$ 知 $x = 0^a,\\; y = 0^k\\;(1\\le k\\le n)$ 仅位于前半段 $0^n$ 内。',
                    segments: [
                      { text: '$0^a$', role: 'x' },
                      { text: '$0^k\\;(k\\ge 1)$', role: 'y' },
                      { text: '$0^{n-a-k} 1 0^n 1$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$xy^0 z = 0^{n-k} 1 0^n 1$',
                    contradiction:
                      '若写成 $vv$，两半须各含一个 `1` 且以 `1` 结尾，迫使 $n-k = n$ 与 $k\\ge 1$ 矛盾，故 $\\notin L_2$！',
                  },
                  {
                    label: '(3) $ww^R$',
                    splitDesc:
                      '选串 $w = 0^n 1 1 0^n \\in L_3$。由 $|xy|\\le n$ 知 $y = 0^k\\;(1\\le k\\le n)$ 仅缩短左侧连续 `0` 段。',
                    segments: [
                      { text: '$0^a$', role: 'x' },
                      { text: '$0^k\\;(k\\ge 1)$', role: 'y' },
                      { text: '$0^{n-a-k} 1 1 0^n$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$xy^0 z = 0^{n-k} 1 1 0^n$',
                    contradiction: '左端连续 `0` 为 $n-k$ 个，右端为 $n$ 个（$n-k < n$），回文对称被破坏，故 $\\notin L_3$！',
                  },
                  {
                    label: '(4) $w\\bar{w}$',
                    splitDesc:
                      '选串 $w = 0^n 1^n = 0^n \\overline{0^n} \\in L_4$。由 $|xy|\\le n$ 知 $y = 0^k\\;(1\\le k\\le n)$ 全由 `0` 组成。',
                    segments: [
                      { text: '$0^a$', role: 'x' },
                      { text: '$0^k\\;(k\\ge 1)$', role: 'y' },
                      { text: '$0^{n-a-k} 1^n$', role: 'z' },
                    ],
                    pumpI: 2,
                    pumpedText: '$xy^2 z = 0^{n+k} 1^n$',
                    contradiction:
                      '$L_4$ 中任何串必满足 $n_0 = n_1$，但 $xy^2 z$ 中 `0` 的个数 $n+k > n$，故 $\\notin L_4$！',
                  },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(1) $L_1 = \\{0^n 1^m \\mid n \\le m\\}$',
        blocks: [
          {
            type: 'prose',
            text: '**法一（区分前缀法）**：取无穷前缀族 $x_k = 0^k\\;(k \\ge 1)$。对任意 $i < j$，取后缀 $z = 1^i$，则 $x_i z = 0^i 1^i \\in L_1$（因 $i \\le i$），而 $x_j z = 0^j 1^i \\notin L_1$（因 $j > i$）。故所有 $x_k$ 两两可区分，任何 DFA 至少需要无穷个状态，矛盾！',
          },
          {
            type: 'prose',
            text: '**法二（泵引理）**：反设 $L_1$ 正则且泵常数为 $p$，选串 $w = 0^p 1^p \\in L_1$。对任意合法拆分 $w = xyz$（$|xy|\\le p,\\; |y|\\ge 1$），必有 $y = 0^k\\;(k\\ge 1)$。取 $i = 2$（注意：此题必须**向上泵**，向下泵 $0^{p-k}1^p$ 仍在 $L_1$ 中！），得 $xy^2 z = 0^{p+k} 1^p \\notin L_1$，矛盾。',
          },
        ],
      },
      {
        label: '(2) $L_2 = \\{ww \\mid w \\in \\{0,1\\}^*\\}$',
        blocks: [
          {
            type: 'prose',
            text: '**法一（区分前缀法）**：取 $x_k = 0^k 1\\;(k \\ge 1)$。对任意 $i < j$，取后缀 $z = 0^i 1$，则 $x_i z = (0^i 1)(0^i 1) \\in L_2$；而 $x_j z = 0^j 1 0^i 1$ 若能写成 $vv$，两半各含一个 `1` 且均以 `1` 结尾，故两半必分别为 $0^j 1$ 与 $0^i 1$，迫使 $j = i$ 矛盾，故 $x_j z \\notin L_2$。从而 $L_2$ 非正则。',
          },
          {
            type: 'prose',
            text: '**法二（泵引理）**：设泵常数为 $p$，选串 $w = 0^p 1 0^p 1 \\in L_2$。由 $|xy| \\le p$ 知 $y = 0^k\\;(k\\ge 1)$，取 $i=0$ 得 $xz = 0^{p-k} 1 0^p 1 \\notin L_2$，矛盾。',
          },
        ],
      },
      {
        label: '(3) $L_3 = \\{ww^R \\mid w \\in \\{0,1\\}^*\\}$',
        blocks: [
          {
            type: 'prose',
            text: '**法一（区分前缀法）**：取 $x_k = 0^k 1\\;(k \\ge 1)$。对任意 $i < j$，取后缀 $z = 1 0^i$，则 $x_i z = 0^i 1 1 0^i \\in L_3$；而 $x_j z = 0^j 1 1 0^i$ 两端连续 `0` 的个数分别为 $j$ 与 $i$（$j \\neq i$），不是回文串，故 $x_j z \\notin L_3$。从而 $L_3$ 非正则。',
          },
          {
            type: 'prose',
            text: '**法二（泵引理）**：设泵常数为 $p$，选串 $w = 0^p 1 1 0^p \\in L_3$，必有 $y = 0^k\\;(k \\ge 1)$，取 $i=0$ 得 $xz = 0^{p-k} 1 1 0^p \\notin L_3$，矛盾。',
          },
        ],
      },
      {
        label: '(4) $L_4 = \\{w\\bar{w} \\mid w \\in \\{0,1\\}^*\\}$',
        blocks: [
          {
            type: 'prose',
            text: '**法一（区分前缀法）**：取 $x_k = 0^k\\;(k \\ge 1)$。对任意 $i < j$，取后缀 $z = 1^i$，则 $x_i z = 0^i 1^i = 0^i \\overline{0^i} \\in L_4$；而 $L_4$ 中每个串的 `0` 与 `1` 总数必定相等（前半段每出现一位 $b$，后半段都对应一位 $\\bar{b}$），故 $x_j z = 0^j 1^i$（$j > i$）不在 $L_4$ 中。从而 $L_4$ 非正则。',
          },
          {
            type: 'prose',
            text: '**法二（泵引理）**：设泵常数为 $p$，选串 $w = 0^p 1^p \\in L_4$，必有 $y = 0^k\\;(k \\ge 1)$，取 $i=2$ 得 $xy^2 z = 0^{p+k} 1^p$，其中 `0`、`1` 个数不等，故 $\\notin L_4$，矛盾。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw06-2',
    hwNumber: 6,
    hwTitle: '第六次作业 · 非正则证明、DFA 最小化与 Moore 机',
    numberLabel: '第 2 题',
    unit: 'unit1',
    lectureId: 'lec06',
    title: '用填表法最小化 $9$ 状态 DFA（含交互可区分性表）',
    tags: ['DFA 最小化'],
    statement: [
      {
        type: 'prose',
        text: '对下表给定的 $9$ 状态 DFA：(1) 基于填表法画出状态的可区分性表；(2) 给出等价的最小 DFA。',
      },
      {
        type: 'table',
        headers: ['状态', '输入 `0`', '输入 `1`'],
        rows: [
          ['$\\to A$', '$B$', '$E$'],
          ['$B$', '$C$', '$F$'],
          ['$* C$', '$D$', '$H$'],
          ['$D$', '$E$', '$H$'],
          ['$E$', '$F$', '$I$'],
          ['$* F$', '$G$', '$B$'],
          ['$G$', '$H$', '$B$'],
          ['$H$', '$I$', '$C$'],
          ['$* I$', '$A$', '$E$'],
        ],
      },
    ],
    strategy:
      '先快速确认全部 $9$ 个状态均从 $A$ 可达（$A \\xrightarrow{0} B \\xrightarrow{0} C \\xrightarrow{0} D \\xrightarrow{0} E \\xrightarrow{0} F \\xrightarrow{0} G \\xrightarrow{0} H \\xrightarrow{0} I$ 一条 `0`-链串起全部 $9$ 态！），再跑两轮填表法，$9$ 个状态惊人地坍缩为 $3$ 个等价类！',
    solution: [
      {
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'minimization',
              data: {
                title: 'HW6 第 2 题：$9$ 状态 DFA 填表法压缩为 $3$ 状态最小 DFA',
                states: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
                acceptStates: ['C', 'F', 'I'],
                alphabet: ['0', '1'],
                transitions: {
                  A: { '0': 'B', '1': 'E' },
                  B: { '0': 'C', '1': 'F' },
                  C: { '0': 'D', '1': 'H' },
                  D: { '0': 'E', '1': 'H' },
                  E: { '0': 'F', '1': 'I' },
                  F: { '0': 'G', '1': 'B' },
                  G: { '0': 'H', '1': 'B' },
                  H: { '0': 'I', '1': 'C' },
                  I: { '0': 'A', '1': 'E' },
                },
                rounds: [
                  {
                    round: 0,
                    label: '第 0 轮：终态 vs 非终态 (18对)',
                    description:
                      '标记终态 $\\{C, F, I\\}$ 与非终态 $\\{A, B, D, E, G, H\\}$ 之间的全部 $3 \\times 6 = 18$ 对状态。',
                    marked: [
                      { row: 'C', col: 'A', round: 0, reason: 'C ∈ F, A ∉ F' },
                      { row: 'C', col: 'B', round: 0, reason: 'C ∈ F, B ∉ F' },
                      { row: 'D', col: 'C', round: 0, reason: 'C ∈ F, D ∉ F' },
                      { row: 'E', col: 'C', round: 0, reason: 'C ∈ F, E ∉ F' },
                      { row: 'F', col: 'A', round: 0, reason: 'F ∈ F, A ∉ F' },
                      { row: 'F', col: 'B', round: 0, reason: 'F ∈ F, B ∉ F' },
                      { row: 'F', col: 'D', round: 0, reason: 'F ∈ F, D ∉ F' },
                      { row: 'F', col: 'E', round: 0, reason: 'F ∈ F, E ∉ F' },
                      { row: 'G', col: 'C', round: 0, reason: 'C ∈ F, G ∉ F' },
                      { row: 'G', col: 'F', round: 0, reason: 'F ∈ F, G ∉ F' },
                      { row: 'H', col: 'C', round: 0, reason: 'C ∈ F, H ∉ F' },
                      { row: 'H', col: 'F', round: 0, reason: 'F ∈ F, H ∉ F' },
                      { row: 'I', col: 'A', round: 0, reason: 'I ∈ F, A ∉ F' },
                      { row: 'I', col: 'B', round: 0, reason: 'I ∈ F, B ∉ F' },
                      { row: 'I', col: 'D', round: 0, reason: 'I ∈ F, D ∉ F' },
                      { row: 'I', col: 'E', round: 0, reason: 'I ∈ F, E ∉ F' },
                      { row: 'I', col: 'G', round: 0, reason: 'I ∈ F, G ∉ F' },
                      { row: 'I', col: 'H', round: 0, reason: 'I ∈ F, H ∉ F' },
                    ],
                  },
                  {
                    round: 1,
                    label: '第 1 轮：输入 0 触发传播 (9对)',
                    description:
                      '观察读入 `0` 后的后继：$\\{B, E, H\\} \\xrightarrow{0} \\{C, F, I\\} \\subseteq F$，而 $\\{A, D, G\\} \\xrightarrow{0} \\{B, E, H\\} \\cap F = \\emptyset$！因此 $\\{A, D, G\\}$ 与 $\\{B, E, H\\}$ 之间的全部 $3 \\times 3 = 9$ 对全部打叉。此后检查所有剩余 $9$ 个未打叉对的 `0`, `1` 后继均仍落在同一块内，算法收敛！',
                    marked: [
                      { row: 'B', col: 'A', round: 1, reason: '读 0 → (C, B)，已标 ×₀' },
                      { row: 'E', col: 'A', round: 1, reason: '读 0 → (F, B)，已标 ×₀' },
                      { row: 'H', col: 'A', round: 1, reason: '读 0 → (I, B)，已标 ×₀' },
                      { row: 'D', col: 'B', round: 1, reason: '读 0 → (E, C)，已标 ×₀' },
                      { row: 'E', col: 'D', round: 1, reason: '读 0 → (F, E)，已标 ×₀' },
                      { row: 'H', col: 'D', round: 1, reason: '读 0 → (I, E)，已标 ×₀' },
                      { row: 'G', col: 'B', round: 1, reason: '读 0 → (H, C)，已标 ×₀' },
                      { row: 'G', col: 'E', round: 1, reason: '读 0 → (H, F)，已标 ×₀' },
                      { row: 'H', col: 'G', round: 1, reason: '读 0 → (I, H)，已标 ×₀' },
                    ],
                  },
                ],
                equivalenceClasses: [
                  { name: 'X', members: ['A', 'D', 'G'], isStart: true },
                  { name: 'Y', members: ['B', 'E', 'H'] },
                  { name: 'Z', members: ['C', 'F', 'I'], isAccept: true },
                ],
                minimizedGraph: {
                  kind: 'dfa',
                  title: '合并后的 $3$ 状态最小 DFA（$X=\\{A,D,G\\},\\; Y=\\{B,E,H\\},\\; Z=\\{C,F,I\\}$）',
                  alphabet: ['0', '1'],
                  viewBox: [560, 200],
                  nodes: [
                    { id: 'X', label: 'X', x: 115, y: 105, isStart: true, caption: '{A,D,G}' },
                    { id: 'Y', label: 'Y', x: 295, y: 105, caption: '{B,E,H}' },
                    { id: 'Z', label: 'Z', x: 475, y: 105, isAccept: true, caption: '{C,F,I}' },
                  ],
                  edges: [
                    { from: 'X', to: 'Y', label: '0,1' },
                    { from: 'Y', to: 'Z', label: '0,1', curve: -20 },
                    { from: 'Z', to: 'Y', label: '1', curve: -20 },
                    { from: 'Z', to: 'X', label: '0', curve: 45 },
                  ],
                  presets: [
                    { input: '00', note: 'X→Y→Z，接受' },
                    { input: '0111', note: 'X→Y→Z→Y→Z，接受' },
                    { input: '000', note: 'X→Y→Z→X，拒绝' },
                  ],
                },
              },
            },
          },
          {
            type: 'table',
            caption: '最小 DFA 状态转移表',
            headers: ['等价类状态', '输入 `0`', '输入 `1`'],
            rows: [
              ['$\\to X = \\{A, D, G\\}$', '$Y$', '$Y$'],
              ['$Y = \\{B, E, H\\}$', '$Z$', '$Z$'],
              ['$* Z = \\{C, F, I\\}$', '$X$', '$Y$'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hw06-3',
    hwNumber: 6,
    hwTitle: '第六次作业 · 非正则证明、DFA 最小化与 Moore 机',
    numberLabel: '第 3 题',
    unit: 'unit1',
    lectureId: 'lec06',
    title: '证明 Moore 自动机所有可能输出串构成的语言是正则语言',
    tags: ['自动机构造', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '求证：一台 Moore 自动机，任给输入串所产生的所有可能的输出串构成的语言是正则语言。',
      },
    ],
    strategy:
      '把“输入驱动的状态机”瞬间翻面为“识别输出串的 NFA”：把每条边 $q \\xrightarrow{a} r$ 上原来的输入符号 $a$ 抹掉，**直接改写为目标状态的输出符号 $G(r)$**，再在初态前挂一条边 $s \\xrightarrow{G(q_0)} q_0$ 补上初始输出，并令原全部状态 $Q$ 为终态即可！',
    solution: [
      {
        label: '1. 一般性构造与严格证明',
        blocks: [
          {
            type: 'prose',
            text: '设 Moore 自动机为 $M = (Q, \\Sigma, \\Lambda, \\delta, G, q_0)$，其中 $G: Q \\to \\Lambda$ 为输出函数。对任意输入串 $a_1 a_2 \\cdots a_n \\in \\Sigma^*$（$n \\ge 0$），记 $M$ 经过的状态序列为 $q_0, q_1, \\dots, q_n$（满足 $q_i = \\delta(q_{i-1}, a_i)$），则产生的输出串为：',
          },
          {
            type: 'math',
            latex: 'y = G(q_0)\\, G(q_1)\\, \\cdots\\, G(q_n) \\in \\Lambda^+',
          },
          {
            type: 'prose',
            text: '构造以输出字母表 $\\Lambda$ 为输入字母表的 NFA $N = (Q \\cup \\{s\\},\\; \\Lambda,\\; \\delta_N,\\; s,\\; Q)$（新增初态 $s \\notin Q$，且令原状态集 $Q$ 中**全部状态**均为终态）：',
          },
          {
            type: 'list',
            items: [
              '**初始输出边**：从新初态 $s$ 读入 $G(q_0)$ 转到 $q_0$，即 $\\delta_N(s, G(q_0)) = \\{q_0\\}$（对其他 $b \\neq G(q_0)$ 为 $\\emptyset$）；',
              '**原边改标**：将 Moore 机的每条转移 $q \\xrightarrow{a} r$（$r = \\delta(q, a)$）改写为以目标输出为标签的边 $q \\xrightarrow{G(r)} r$，即：$$\\delta_N(q, b) = \\{ r \\in Q \\mid \\exists a \\in \\Sigma,\\; \\delta(q, a) = r \\land G(r) = b \\}$$（注：若不同输入将 $q$ 映向两个输出相同的不同状态 $r_1, r_2$，则 $|\\delta_N(q, b)| \\ge 2$；若无出边指向输出 $b$ 的状态则为空集——这正是 $N$ 一般为 **NFA** 而非 DFA 的原因。）',
            ],
          },
          {
            type: 'prose',
            text: '**等价性证明**：串 $b_0 b_1 \\cdots b_n \\in \\Lambda^*$ 被 $N$ 接受 $\\iff$ 存在路径 $s \\xrightarrow{b_0} q_0 \\xrightarrow{b_1} q_1 \\xrightarrow{b_2} \\cdots \\xrightarrow{b_n} q_n$（其中 $q_n \\in Q = F_N$）$\\iff$ $b_0 = G(q_0)$ 且存在输入串 $a_1 \\cdots a_n \\in \\Sigma^*$ 满足 $q_i = \\delta(q_{i-1}, a_i)$ 与 $b_i = G(q_i)$（$1 \\le i \\le n$）$\\iff$ $b_0 b_1 \\cdots b_n$ 恰好是 $M$ 在输入 $a_1 \\cdots a_n$ 上产生的输出串。\n因此 $L(N)$ 恰为该 Moore 机全部可能输出串的集合；因正则语言等价于可被 NFA 识别的语言，故该输出语言是正则语言。$\\square$',
          },
        ],
      },
      {
        label: '2. 具体实例图解：$2$ 状态 Moore 机 $\\to$ $3$ 状态输出识别 NFA',
        blocks: [
          {
            type: 'prose',
            text: '看一个具体小例子：设 $2$ 状态 Moore 机 $M$ 输入字母表 $\\Sigma = \\{0, 1\\}$、输出字母表 $\\Lambda = \\{a, b\\}$，初态 $q_0$ 输出 `a`（读 `0` 自环，读 `1` 去 $q_1$），状态 $q_1$ 输出 `b`（读 `0, 1` 均回 $q_0$）。因为 $q_1$ 无自环，它永远无法连续输出两个 `b`！按上述构造改标并挂上新初态 $s \\xrightarrow{a} q_0$，即得识别其全部输出串 $L(a(a+ba)^*(\\varepsilon+b))$ 的 $3$ 状态 NFA $N$：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'moore',
                title: '示例原机：$2$ 状态 Moore 机 $M$（试输 `0101` 观察实时输出 `aabab`）',
                alphabet: ['0', '1'],
                viewBox: [500, 185],
                nodes: [
                  { id: 'q0', label: 'q0', x: 155, y: 105, isStart: true, output: 'a', caption: 'G(q₀)=a' },
                  { id: 'q1', label: 'q1', x: 345, y: 105, output: 'b', caption: 'G(q₁)=b' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '0', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '1', curve: -22 },
                  { from: 'q1', to: 'q0', label: '0,1', curve: -22 },
                ],
                presets: [
                  { input: '0101', note: '状态轨迹 q0→q0→q1→q0→q1，输出 aabab' },
                  { input: '110', note: '状态轨迹 q0→q1→q0→q0，输出 abaa' },
                  { input: '', note: '空输入停留初态 q0，输出 a' },
                ],
              },
            },
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: '转换后：$3$ 状态输出识别 NFA $N$（输入字母表为 $\\Lambda = \\{a, b\\}$，原状态全为终态）',
                alphabet: ['a', 'b'],
                viewBox: [560, 195],
                nodes: [
                  { id: 's', label: 's', x: 95, y: 105, isStart: true, caption: '新初态' },
                  { id: 'q0', label: 'q0', x: 275, y: 105, isAccept: true, caption: '原 q₀ (G=a)' },
                  { id: 'q1', label: 'q1', x: 455, y: 105, isAccept: true, caption: '原 q₁ (G=b)' },
                ],
                edges: [
                  { from: 's', to: 'q0', label: 'a' },
                  { from: 'q0', to: 'q0', label: 'a', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: 'b', curve: -22 },
                  { from: 'q1', to: 'q0', label: 'a', curve: -22 },
                ],
                presets: [
                  { input: 'aabab', note: '对应输入 0101 的合法输出，接受' },
                  { input: 'a', note: '对应空输入 ε 的合法输出，接受' },
                  { input: 'abb', note: '不可能连续输出 bb，拒绝' },
                  { input: 'ba', note: '首个输出必为 G(q0)=a，拒绝' },
                ],
              },
            },
          },
        ],
      },
    ],
  },
]
