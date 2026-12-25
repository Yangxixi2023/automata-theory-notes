import { Problem } from '../../types'

export const PROBLEMS_HW07: Problem[] = [
  {
    id: 'hw07-1',
    hwNumber: 7,
    hwTitle: '第七次作业 · 上下文无关文法与推导树',
    numberLabel: '第 1 题',
    unit: 'unit2',
    lectureId: 'lec07',
    title: '为非重复串语言 $\\overline{L} = \\{a, b\\}^* - \\{ww\\}$ 构造上下文无关文法',
    tags: ['CFG与二义性', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{a, b\\}$，语言 $L = \\{ww \\mid w \\in \\Sigma^*\\}$。请为 $\\overline{L}$（$L$ 的补，即 $\\Sigma^* - L$）构造一个能生成它的上下文无关文法。',
      },
    ],
    strategy:
      '全课最惊艳的 CFG 构造之一（也是“CFL 对补不封闭”的绝佳见证：$\\{ww\\}$ 非 CFL，但其补 $\\overline{\\{ww\\}}$ 却是 CFL！）。核心洞见：**偶数长串 $x \\notin \\{ww\\}$ 等价于存在第 $i$ 位与第 $n+i$ 位字符不同——把这两个错位字符当成两段奇数长子串的“正中心”，立刻变成两个对称生长的 CFG 变元拼接！**',
    solution: [
      {
        label: '1. 几何重划分洞察',
        blocks: [
          {
            type: 'prose',
            text: '一个串 $x \\in \\{a, b\\}^*$ 不属于 $\\{ww\\}$，恰好只有两种可能：\n1. **$|x|$ 为奇数**：所有奇数长串都在 $\\overline{L}$ 中；\n2. **$|x| = 2n$ 为偶数（$n \\ge 1$），且前后两半在某位置失配**：存在 $1 \\le i \\le n$ 使得 $x_i \\neq x_{n+i}$。关键重切分：不要在正中间 $n$ 处切开，而是在位置 $2i - 1$ 处切开！\n   - 左段 $x_1 \\cdots x_{2i-1}$：长度为 $2i - 1$（**奇数**），左右各有 $i - 1$ 个字符，正中心恰是第 $i$ 位字符 $x_i$！\n   - 右段 $x_{2i} \\cdots x_{2n}$：长度为 $2n - (2i - 1) = 2(n - i) + 1$（**奇数**），左右各有 $n - i$ 个字符，正中心位于 $(2i - 1) + (n - i) + 1 = n + i$，恰是第 $n + i$ 位字符 $x_{n+i}$！\n反之，任意两个“中心字符不同（一个为 $a$，一个为 $b$）”的奇数长串拼在一起，总长为偶数 $2n$，且两中心恰相隔 $n$ 位，故绝不可能是 $ww$！',
          },
        ],
      },
      {
        label: '2. 构造完整 CFG 与样例分析树',
        blocks: [
          {
            type: 'prose',
            text: '取 $G = (\\{S, O, A, B, C\\},\\; \\{a, b\\},\\; S,\\; P)$，用 $O$ 生成所有奇数长串，用 $A$ 生成“正中心为 $a$ 的奇数长串”，用 $B$ 生成“正中心为 $b$ 的奇数长串”：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} S &\\to O \\mid AB \\mid BA \\\\ O &\\to COC \\mid C \\\\ A &\\to CAC \\mid a \\\\ B &\\to CBC \\mid b \\\\ C &\\to a \\mid b \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**直观验证（以偶数长串 `abba` 为例，$n = 2$）**：第 $1$ 位 $x_1 = a \\neq b = x_3$（取 $i = 1$），按 $2i - 1 = 1$ 切分为左段 `a`（中心 $a$，$A \\Rightarrow a$）与右段 `bba`（中心 $b$，$B \\Rightarrow CBC \\Rightarrow bba$），经 $S \\Rightarrow AB \\Rightarrow^* abba$ 生成；同样也可按第 $2$ 位 $x_2 = b \\neq a = x_4$（$i = 2$）切分为 `abb` + `a`，经 $S \\Rightarrow BA \\Rightarrow^* abba$ 生成。切换下方标签对比两种奇中心划分：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: 'HW7 第 1 题：`abba` 的奇中心划分语法分析树与推导',
                grammarLatex: [
                  'S \\to O \\mid AB \\mid BA',
                  'O \\to COC \\mid C, \\quad C \\to a \\mid b',
                  'A \\to CAC \\mid a, \\quad B \\to CBC \\mid b',
                ],
                targetString: 'abba',
                trees: [
                  {
                    label: '划分 1（$i=1$）：$S \\Rightarrow AB$（`a` $+$ `bba`）',
                    root: {
                      id: 't1-s',
                      label: 'S',
                      children: [
                        {
                          id: 't1-a',
                          label: 'A',
                          children: [{ id: 't1-a1', label: 'a', isTerminal: true }],
                        },
                        {
                          id: 't1-b',
                          label: 'B',
                          children: [
                            {
                              id: 't1-c1',
                              label: 'C',
                              children: [{ id: 't1-b1', label: 'b', isTerminal: true }],
                            },
                            {
                              id: 't1-bmid',
                              label: 'B',
                              children: [{ id: 't1-b2', label: 'b', isTerminal: true }],
                            },
                            {
                              id: 't1-c2',
                              label: 'C',
                              children: [{ id: 't1-a2', label: 'a', isTerminal: true }],
                            },
                          ],
                        },
                      ],
                    },
                    leftmost: [
                      '$S$',
                      '$AB$',
                      '$aB$',
                      '$aCBC$',
                      '$abBC$',
                      '$abbC$',
                      '$abba$',
                    ],
                    rightmost: [
                      '$S$',
                      '$AB$',
                      '$ACBC$',
                      '$ACBa$',
                      '$ACba$',
                      '$Abba$',
                      '$abba$',
                    ],
                  },
                  {
                    label: '划分 2（$i=2$）：$S \\Rightarrow BA$（`abb` $+$ `a`）',
                    root: {
                      id: 't2-s',
                      label: 'S',
                      children: [
                        {
                          id: 't2-b',
                          label: 'B',
                          children: [
                            {
                              id: 't2-c1',
                              label: 'C',
                              children: [{ id: 't2-a1', label: 'a', isTerminal: true }],
                            },
                            {
                              id: 't2-bmid',
                              label: 'B',
                              children: [{ id: 't2-b1', label: 'b', isTerminal: true }],
                            },
                            {
                              id: 't2-c2',
                              label: 'C',
                              children: [{ id: 't2-b2', label: 'b', isTerminal: true }],
                            },
                          ],
                        },
                        {
                          id: 't2-a',
                          label: 'A',
                          children: [{ id: 't2-a2', label: 'a', isTerminal: true }],
                        },
                      ],
                    },
                    leftmost: [
                      '$S$',
                      '$BA$',
                      '$CBCA$',
                      '$aBCA$',
                      '$abCA$',
                      '$abbA$',
                      '$abba$',
                    ],
                    rightmost: [
                      '$S$',
                      '$BA$',
                      '$Ba$',
                      '$CBCa$',
                      '$CBba$',
                      '$Cbba$',
                      '$abba$',
                    ],
                  },
                ],
              },
            },
          },
        ],
      },
      {
        label: '3. 双向正确性证明（$L(G) = \\overline{L}$）',
        blocks: [
          {
            type: 'prose',
            text: '**先刻画辅助变元语言**（按推导步数 / 串长直接归纳立得）：\n- $L(C) = \\{a, b\\}$，$L(O) = \\{w \\in \\Sigma^* \\mid |w| \\text{ 为奇数}\\}$；\n- $L(A) = \\{u a v \\mid u, v \\in \\Sigma^*,\\; |u| = |v|\\}$（正中心为 $a$ 的奇数长串）；\n- $L(B) = \\{u b v \\mid u, v \\in \\Sigma^*,\\; |u| = |v|\\}$（正中心为 $b$ 的奇数长串）。',
          },
          {
            type: 'list',
            items: [
              '**可靠性（$L(G) \\subseteq \\overline{L}$）**：任取 $x \\in L(G)$，按 $S$ 的首步展开分类：\n  - 若经 $S \\to O$ 导出，则 $|x|$ 为奇数，而任何 $ww$ 的长度均为偶数 $2|w|$，故 $x \\notin L$，即 $x \\in \\overline{L}$；\n  - 若经 $S \\to AB$ 导出，则 $x = (u_1 a v_1)(u_2 b v_2)$，其中 $|u_1| = |v_1| = k_1 \\ge 0$、$|u_2| = |v_2| = k_2 \\ge 0$。总长 $|x| = (2k_1 + 1) + (2k_2 + 1) = 2(k_1 + k_2 + 1) = 2n$（记 $n = k_1 + k_2 + 1$）。取 $i = k_1 + 1 \\in \\{1, \\dots, n\\}$，则 $x_i = a$（$u_1$ 之后的中心字符），而 $x_{n+i} = x_{(2k_1 + 1) + k_2 + 1} = b$（$u_2$ 之后的中心字符）。因 $x_i \\neq x_{n+i}$，故 $x \\notin \\{ww\\}$，即 $x \\in \\overline{L}$；\n  - 若经 $S \\to BA$ 导出，完全对称可得 $x_i = b \\neq a = x_{n+i}$，故 $x \\in \\overline{L}$。',
              '**完备性（$\\overline{L} \\subseteq L(G)$）**：任取 $x \\in \\overline{L} = \\Sigma^* - \\{ww\\}$：\n  - 若 $|x|$ 为奇数，则 $x \\in L(O) \\subseteq L(G)$（经 $S \\to O$）；\n  - 若 $|x|$ 为偶数，写 $|x| = 2n$（因 $\\varepsilon = \\varepsilon\\varepsilon \\in L$，故必有 $n \\ge 1$）。因 $x \\notin \\{ww\\}$，存在 $1 \\le i \\le n$ 使得 $x_i \\neq x_{n+i}$。在位置 $2i - 1$ 处切分 $x = yz$：左段 $y = x_1 \\cdots x_{2i-1}$ 的前后两翼 $x_1 \\cdots x_{i-1}$ 与 $x_{i+1} \\cdots x_{2i-1}$ 长度均为 $i - 1$，正中心是 $x_i$；右段 $z = x_{2i} \\cdots x_{2n}$ 的前后两翼 $x_{2i} \\cdots x_{n+i-1}$ 与 $x_{n+i+1} \\cdots x_{2n}$ 长度均为 $n - i$，正中心是 $x_{n+i}$。若 $(x_i, x_{n+i}) = (a, b)$，则 $y \\in L(A),\\; z \\in L(B)$，由 $S \\to AB$ 得 $x = yz \\in L(G)$；若 $(x_i, x_{n+i}) = (b, a)$，则 $y \\in L(B),\\; z \\in L(A)$，由 $S \\to BA$ 得 $x = yz \\in L(G)$。',
            ],
          },
          {
            type: 'prose',
            text: '综合两个方向，必有 $L(G) = \\overline{L}$。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw07-2',
    hwNumber: 7,
    hwTitle: '第七次作业 · 上下文无关文法与推导树',
    numberLabel: '第 2 题',
    unit: 'unit2',
    lectureId: 'lec07',
    title: '为串 `00011` 给出最左推导、最右推导与语法分析树',
    tags: ['CFG与二义性'],
    statement: [
      {
        type: 'prose',
        text: '考虑文法 $S \\to A1B,\\; A \\to 0A \\mid \\varepsilon,\\; B \\to 0B \\mid 1B \\mid \\varepsilon$。给定输入串 `00011`：\n(1) 请分别给出该串的最左推导和最右推导；\n(2) 请给出对应上述推导的一棵语法分析树。',
      },
    ],
    strategy:
      '观察文法：$A$ 只能生成 $0^*$，$B$ 能生成 $(0+1)^*$，而分隔符 `1` 把串切分为左段纯 `0` 与右段任意串——故对 `00011`，$A$ 必须唯一匹配前三个 `0`（`000`），中间的 `1` 匹配第 $4$ 位 `1`，$B$ 匹配最后的 `1`！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '点击下方交互框中的“最左推导 / 最右推导”切换查看每一步展开，树叶从左到右读出 $000\\varepsilon 11\\varepsilon = 00011$：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: 'HW7 第 2 题：串 `00011` 的语法分析树与最左/最右推导',
                grammarLatex: [
                  'S \\to A1B',
                  'A \\to 0A \\mid \\varepsilon',
                  'B \\to 0B \\mid 1B \\mid \\varepsilon',
                ],
                targetString: '00011',
                trees: [
                  {
                    label: '唯一语法分析树',
                    root: {
                      id: 's',
                      label: 'S',
                      children: [
                        {
                          id: 'a1',
                          label: 'A',
                          children: [
                            { id: 'z1', label: '0', isTerminal: true },
                            {
                              id: 'a2',
                              label: 'A',
                              children: [
                                { id: 'z2', label: '0', isTerminal: true },
                                {
                                  id: 'a3',
                                  label: 'A',
                                  children: [
                                    { id: 'z3', label: '0', isTerminal: true },
                                    { id: 'a4', label: 'A', children: [{ id: 'ep1', label: 'ε', isTerminal: true }] },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                        { id: 'one1', label: '1', isTerminal: true },
                        {
                          id: 'b1',
                          label: 'B',
                          children: [
                            { id: 'one2', label: '1', isTerminal: true },
                            { id: 'b2', label: 'B', children: [{ id: 'ep2', label: 'ε', isTerminal: true }] },
                          ],
                        },
                      ],
                    },
                    leftmost: [
                      '$S$',
                      '$A1B$',
                      '$0A1B$',
                      '$00A1B$',
                      '$000A1B$',
                      '$0001B$',
                      '$00011B$',
                      '$00011$',
                    ],
                    rightmost: [
                      '$S$',
                      '$A1B$',
                      '$A11B$',
                      '$A11$',
                      '$0A11$',
                      '$00A11$',
                      '$000A11$',
                      '$00011$',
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
]
