import { Problem } from '../../types'

export const PROBLEMS_HW08: Problem[] = [
  {
    id: 'hw08-1',
    hwNumber: 8,
    hwTitle: '第八次作业 · CFG 应用与文法二义性',
    numberLabel: '第 1 题',
    unit: 'unit2',
    lectureId: 'lec08',
    title: '设计生成所有合法正则表示的上下文无关文法',
    tags: ['CFG与二义性', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '设字母表 $\\Sigma = \\{0, 1\\}$，终结符集 $T = \\{0, 1, (, ), +, *, \\emptyset, e\\}$（用 $e$ 表示空串 $\\varepsilon$）。请设计一个上下文无关文法，使其生成的语言恰好是 $\\Sigma$ 上所有合法的正则表示。',
      },
    ],
    strategy:
      '顺手按**算符优先级**分层（$*$ 与括号原子最高 $>$ 连接居中 $>$ 并 $+$ 最低），不仅严谨覆盖全部合法正则表示，还天然做到**左结合且完全无二义**！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '取 $G = (\\{R, C, F\\},\\; T,\\; R,\\; P)$，其中 $R$ 表示并式（最低优先级）、$C$ 表示连接项（中优先级）、$F$ 表示原子与闭包因子（最高优先级）：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} R &\\to C \\mid R + C \\\\ C &\\to F \\mid CF \\\\ F &\\to 0 \\mid 1 \\mid \\emptyset \\mid e \\mid (R) \\mid F* \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**正确性验证**：\n- **合法性（$L(G) \\subseteq \\text{合法 RE}$）**：四个原子 $0, 1, \\emptyset, e$ 均合法；按推导树结构归纳，并 $+$、连接、星闭包 $*$ 与括号 $(R)$ 均保持正则表示的合法性。\n- **完备性（$\\text{合法 RE} \\subseteq L(G)$）**：对任意合法正则表示，先按最外层 $+$ 切分为若干连接项（由 $R$ 左递归拼接）；再将每个连接项切分为连续因子（由 $C$ 左递归拼接）；每个因子由原子或括号包裹的更短子式 $(R)$ 起头，后接零或多个 $*$（由 $F$ 递归生成）。',
          },
          {
            type: 'prose',
            text: '**优先级可视化（以 `(0+1)*0` 为例）**：在下方语法分析树中，$+$ 被括号锁在最深层 $R$ 内，$*$ 在因子层 $F$ 紧贴 `(0+1)` 生效，连接则在 $C$ 层拼接 `(0+1)*` 与 `0`，直观体现 $* > \\cdot > +$ 的唯一结合结构：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: 'HW8 第 1 题：无二义文法解析 `(0+1)*0`（强制 $* > \\cdot > +$ 优先级）',
                grammarLatex: [
                  'R \\to C \\mid R + C',
                  'C \\to F \\mid CF',
                  'F \\to 0 \\mid 1 \\mid \\emptyset \\mid e \\mid (R) \\mid F*',
                ],
                targetString: '(0+1)*0',
                trees: [
                  {
                    label: '唯一语法分析树（$((0+1)*)\\cdot 0$）',
                    root: {
                      id: 're-r0',
                      label: 'R',
                      children: [
                        {
                          id: 're-c0',
                          label: 'C',
                          children: [
                            {
                              id: 're-c1',
                              label: 'C',
                              children: [
                                {
                                  id: 're-f1',
                                  label: 'F',
                                  children: [
                                    {
                                      id: 're-f2',
                                      label: 'F',
                                      children: [
                                        { id: 're-lp', label: '(', isTerminal: true },
                                        {
                                          id: 're-r1',
                                          label: 'R',
                                          children: [
                                            {
                                              id: 're-r2',
                                              label: 'R',
                                              children: [
                                                {
                                                  id: 're-c2',
                                                  label: 'C',
                                                  children: [
                                                    {
                                                      id: 're-f3',
                                                      label: 'F',
                                                      children: [{ id: 're-z1', label: '0', isTerminal: true }],
                                                    },
                                                  ],
                                                },
                                              ],
                                            },
                                            { id: 're-plus', label: '+', isTerminal: true },
                                            {
                                              id: 're-c3',
                                              label: 'C',
                                              children: [
                                                {
                                                  id: 're-f4',
                                                  label: 'F',
                                                  children: [{ id: 're-o1', label: '1', isTerminal: true }],
                                                },
                                              ],
                                            },
                                          ],
                                        },
                                        { id: 're-rp', label: ')', isTerminal: true },
                                      ],
                                    },
                                    { id: 're-star', label: '*', isTerminal: true },
                                  ],
                                },
                              ],
                            },
                            {
                              id: 're-f5',
                              label: 'F',
                              children: [{ id: 're-z2', label: '0', isTerminal: true }],
                            },
                          ],
                        },
                      ],
                    },
                    leftmost: [
                      '$R$',
                      '$C$',
                      '$CF$',
                      '$FF$',
                      '$F*F$',
                      '$(R)*F$',
                      '$(R+C)*F$',
                      '$(C+C)*F$',
                      '$(F+C)*F$',
                      '$(0+C)*F$',
                      '$(0+F)*F$',
                      '$(0+1)*F$',
                      '$(0+1)*0$',
                    ],
                    rightmost: [
                      '$R$',
                      '$C$',
                      '$CF$',
                      '$C0$',
                      '$F0$',
                      '$F*0$',
                      '$(R)*0$',
                      '$(R+C)*0$',
                      '$(R+F)*0$',
                      '$(R+1)*0$',
                      '$(C+1)*0$',
                      '$(F+1)*0$',
                      '$(0+1)*0$',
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
    id: 'hw08-2',
    hwNumber: 8,
    hwTitle: '第八次作业 · CFG 应用与文法二义性',
    numberLabel: '第 2 题',
    unit: 'unit2',
    lectureId: 'lec08',
    title: '为 HTML 部分文法扩充无序列表 `<UL>` 与表格 `<TABLE>`',
    tags: ['CFG与二义性'],
    statement: [
      {
        type: 'prose',
        text: '在课堂 HTML 文法片段基础上（$\\text{Doc} \\to \\varepsilon \\mid \\text{Element}\\,\\text{Doc}$、$\\text{Element} \\to \\text{Text} \\mid \\texttt{<EM>}\\,\\text{Doc}\\,\\texttt{</EM>} \\mid \\texttt{<P>}\\,\\text{Doc} \\mid \\texttt{<OL>}\\,\\text{List}\\,\\texttt{</OL>} \\mid \\cdots$、$\\text{List} \\to \\varepsilon \\mid \\text{ListItem}\\,\\text{List}$、$\\text{ListItem} \\to \\texttt{<LI>}\\,\\text{Doc}\\,\\texttt{</LI>}$），增添以下两个特性（仅需实现基本标签层级，不考虑属性及 `<caption>` / `<thead>` 等高级标签）：\n(1) 无序列表 `<UL>`；\n(2) 表格 `<TABLE>`（支持 `<TR>`、`<TH>`、`<TD>`）。',
      },
    ],
    strategy:
      '把每个开/闭标签视作单个终结符，按照 HTML DOM 嵌套层级自顶向下扩充：$\\text{Element}$ 增加 `<UL>` 和 `<TABLE>`；表格下辖零或多行 $\\text{Rows}$，每行 `<TR>` 下辖零或多个单元格 $\\text{Cells}$，单元格分表头 `<TH>` 与数据 `<TD>`，其内部递归容纳 $\\text{Doc}$！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '在原 $\\text{Element}$ 规则中增添 `<UL>` 与 `<TABLE>` 两个候选项，并定义表格行与单元格的产生式（无序列表直接复用原有的 $\\text{List}$ 与 $\\text{ListItem}$）：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\text{Element} &\\to \\text{Text} \\mid \\texttt{<EM>}\\,\\text{Doc}\\,\\texttt{</EM>} \\mid \\texttt{<P>}\\,\\text{Doc} \\mid \\texttt{<OL>}\\,\\text{List}\\,\\texttt{</OL>} \\\\ &\\quad \\mid \\texttt{<UL>}\\,\\text{List}\\,\\texttt{</UL>} \\mid \\texttt{<TABLE>}\\,\\text{Rows}\\,\\texttt{</TABLE>} \\\\ \\text{Rows} &\\to \\varepsilon \\mid \\text{Row}\\,\\text{Rows} \\\\ \\text{Row} &\\to \\texttt{<TR>}\\,\\text{Cells}\\,\\texttt{</TR>} \\\\ \\text{Cells} &\\to \\varepsilon \\mid \\text{Cell}\\,\\text{Cells} \\\\ \\text{Cell} &\\to \\texttt{<TH>}\\,\\text{Doc}\\,\\texttt{</TH>} \\mid \\texttt{<TD>}\\,\\text{Doc}\\,\\texttt{</TD>} \\end{aligned}',
          },
          {
            type: 'prose',
            text: '由于单元格内部递归引用 $\\text{Doc}$，因此天然支持任意深度嵌套——例如在表格单元格内嵌入无序列表：`<TABLE><TR><TH>a</TH><TD><UL><LI>b</LI></UL></TD></TR></TABLE>`。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw08-3',
    hwNumber: 8,
    hwTitle: '第八次作业 · CFG 应用与文法二义性',
    numberLabel: '第 3 题',
    unit: 'unit2',
    lectureId: 'lec08',
    title: '前缀表达式文法对 `+*-xyxy` 的最左推导、最右推导与语法分析树',
    tags: ['CFG与二义性'],
    statement: [
      {
        type: 'prose',
        text: '考虑前缀表达式（波兰表达式）文法 $E \\to +EE \\mid *EE \\mid -EE \\mid x \\mid y$。对输入串 `+*-xyxy`，请给出最左推导、最右推导和一棵语法分析树。',
      },
    ],
    strategy:
      '波兰前缀表达式的神奇之处在于**无需括号也天然无二义**：从左向右每见一个二元算符，它严格吃掉紧随其后的两棵完整子树。因此 `+*-xyxy` 的唯一结构是 `+( *(-(x, y), x), y )`！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '点击下方交互视图中的“最左推导 / 最右推导”按钮，可逐步观察每一步展开的变元如何与这棵唯一语法分析树一一对应：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: 'HW8 第 3 题：前缀表达式 `+*-xyxy` 的唯一语法分析树与推导',
                grammarLatex: ['E \\to +EE \\mid *EE \\mid -EE \\mid x \\mid y'],
                targetString: '+*-xyxy',
                trees: [
                  {
                    label: '唯一语法分析树',
                    root: {
                      id: 'r',
                      label: 'E',
                      children: [
                        { id: 'plus', label: '+', isTerminal: true },
                        {
                          id: 'e-mul',
                          label: 'E',
                          children: [
                            { id: 'mul', label: '*', isTerminal: true },
                            {
                              id: 'e-sub',
                              label: 'E',
                              children: [
                                { id: 'sub', label: '-', isTerminal: true },
                                { id: 'e-x1', label: 'E', children: [{ id: 'x1', label: 'x', isTerminal: true }] },
                                { id: 'e-y1', label: 'E', children: [{ id: 'y1', label: 'y', isTerminal: true }] },
                              ],
                            },
                            { id: 'e-x2', label: 'E', children: [{ id: 'x2', label: 'x', isTerminal: true }] },
                          ],
                        },
                        { id: 'e-y2', label: 'E', children: [{ id: 'y2', label: 'y', isTerminal: true }] },
                      ],
                    },
                    leftmost: [
                      '$E$',
                      '$+EE$',
                      '$+*EEE$',
                      '$+*-EEEE$',
                      '$+*-xEEE$',
                      '$+*-xyEE$',
                      '$+*-xyxE$',
                      '$+*-xyxy$',
                    ],
                    rightmost: [
                      '$E$',
                      '$+EE$',
                      '$+Ey$',
                      '$+*EEy$',
                      '$+*Exy$',
                      '$+*-EExy$',
                      '$+*-Eyxy$',
                      '$+*-xyxy$',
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
    id: 'hw08-4',
    hwNumber: 8,
    hwTitle: '第八次作业 · CFG 应用与文法二义性',
    numberLabel: '第 4 题',
    unit: 'unit2',
    lectureId: 'lec08',
    title: '消除 $S \\to aS \\mid aSbS \\mid \\varepsilon$ 的二义性并证明其语言刻画',
    tags: ['CFG与二义性', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '考虑文法 $S \\to aS \\mid aSbS \\mid \\varepsilon$：\n(1) 请为该文法消除二义性。\n(2) 求证：该文法生成的语言是 $\\{a, b\\}^*$ 上所有满足“任意前缀中 $a$ 的个数不少于 $b$ 的个数”的字符串集合。',
      },
    ],
    strategy:
      '一眼识破本质：把 $a$ 看成 `if`（或左括号 `(`），$b$ 看成 `else`（或右括号 `)`），这正是**悬挂 `else` 文法**的抽象版本！记高度 $h(w) = |w|_a - |w|_b$，按“首个高度回到 $0$ 的 $b$”把一般合法串 $A$ 与完全平衡串 $D$ 拆分，立刻同时拿下消二义与双向证明！',
    solution: [
      {
        label: '(1) 消除二义性（区分一般合法串 $A$ 与完全平衡串 $D$）',
        blocks: [
          {
            type: 'prose',
            text: '记高度 $h(w) = |w|_a - |w|_b$。令 $P$ 为“所有前缀高度非负”的串集合，$B = \\{w \\in P \\mid h(w) = 0\\}$ 为完全平衡串（Dyck 串）集合。设计等价无二义文法（$A$ 为开始符）：',
          },
          {
            type: 'math',
            latex: 'A \\to \\varepsilon \\mid aA \\mid aDbA, \\qquad D \\to \\varepsilon \\mid aDbD',
          },
          {
            type: 'prose',
            text: '**为何唯一无二义**？任取非空串 $w \\in P$，首字符必为 $a$：\n- 若 $w$ 的**所有非空前缀**高度都严格 $> 0$，则首字母 $a$ 永不被匹配，只能唯一使用 $A \\to aA$，拆得 $w = av$（$v \\in P$）；\n- 若存在高度归零的非空前缀，令**首次**归零处对应的字符为 $b$（高度从 $1$ 降为 $0$），则只能唯一使用 $A \\to aDbA$，在那个 $b$ 处唯一拆成 $w = aubv$，其中 $u \\in B$（因为读完 $a$ 高度为 $1$，且 $au$ 内部未归零，故 $u$ 的前缀高度 $\\ge 0$ 且总高度为 $0$），余串 $v \\in P$。\n对 $D$ 同理：非空 $w \\in B$ 必在总尾或中途首次归零，故只能唯一使用 $D \\to aDbD$。由于子串严格更短，按串长归纳可知 $A, D$ 分别无二义地生成 $P$ 与 $B$。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: '对比：原文法在串 `aab` 上的二义性（消二义后仅保留唯一拆分 $a(a\\varepsilon b\\varepsilon)$）',
                grammarLatex: [
                  '\\text{原二义文法：} S \\to aS \\mid aSbS \\mid \\varepsilon',
                  '\\text{无二义文法：} A \\to \\varepsilon \\mid aA \\mid aDbA,\\; D \\to \\varepsilon \\mid aDbD',
                ],
                targetString: 'aab',
                trees: [
                  {
                    label: '原文法树 1：$a(ab)$',
                    root: {
                      id: 'o1-r',
                      label: 'S',
                      children: [
                        { id: 'o1-a1', label: 'a', isTerminal: true },
                        {
                          id: 'o1-s1',
                          label: 'S',
                          children: [
                            { id: 'o1-a2', label: 'a', isTerminal: true },
                            { id: 'o1-e1', label: 'S', children: [{ id: 'o1-ep1', label: 'ε', isTerminal: true }] },
                            { id: 'o1-b', label: 'b', isTerminal: true },
                            { id: 'o1-e2', label: 'S', children: [{ id: 'o1-ep2', label: 'ε', isTerminal: true }] },
                          ],
                        },
                      ],
                    },
                    leftmost: ['$S$', '$aS$', '$aaSbS$', '$aabS$', '$aab$'],
                  },
                  {
                    label: '原文法树 2：$(aa)b$',
                    root: {
                      id: 'o2-r',
                      label: 'S',
                      children: [
                        { id: 'o2-a1', label: 'a', isTerminal: true },
                        {
                          id: 'o2-s1',
                          label: 'S',
                          children: [
                            { id: 'o2-a2', label: 'a', isTerminal: true },
                            { id: 'o2-e1', label: 'S', children: [{ id: 'o2-ep1', label: 'ε', isTerminal: true }] },
                          ],
                        },
                        { id: 'o2-b', label: 'b', isTerminal: true },
                        { id: 'o2-e2', label: 'S', children: [{ id: 'o2-ep2', label: 'ε', isTerminal: true }] },
                      ],
                    },
                    leftmost: ['$S$', '$aSbS$', '$aaSbS$', '$aabS$', '$aab$'],
                  },
                  {
                    label: '新文法唯一树：$A \\to aA \\to a(aDbA)$',
                    root: {
                      id: 'n-r',
                      label: 'A',
                      children: [
                        { id: 'n-a1', label: 'a', isTerminal: true },
                        {
                          id: 'n-a',
                          label: 'A',
                          children: [
                            { id: 'n-a2', label: 'a', isTerminal: true },
                            { id: 'n-d', label: 'D', children: [{ id: 'n-ep1', label: 'ε', isTerminal: true }] },
                            { id: 'n-b', label: 'b', isTerminal: true },
                            { id: 'n-a3', label: 'A', children: [{ id: 'n-ep2', label: 'ε', isTerminal: true }] },
                          ],
                        },
                      ],
                    },
                    leftmost: ['$A$', '$aA$', '$aaDbA$', '$aabA$', '$aab$'],
                  },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 证明 $L(S) = P$',
        blocks: [
          {
            type: 'list',
            items: [
              '**$L(S) \\subseteq P$（对推导步数归纳）**：基础 $\\varepsilon \\in P$。若 $u, v \\in P$，则 $au$ 的任意非空前缀高度 $\\ge 1 > 0$，故 $au \\in P$；在 $aubv$ 中，读完 $au$ 前高度 $\\ge 1$，读到 $b$ 时高度为 $h(u) \\ge 0$，再读 $v$ 过程中高度为 $h(u) + h(\\text{prefix of } v) \\ge 0$，故 $aubv \\in P$。',
              '**$P \\subseteq L(S)$（对串长 $|w|$ 强归纳）**：$|w| = 0$ 时 $S \\Rightarrow \\varepsilon$。对非空 $w \\in P$，按 (1) 中的唯一分解写成 $w = av$（$v \\in P$）或 $w = aubv$（$u \\in B \\subseteq P,\\; v \\in P$）。因为 $|u|, |v| < |w|$，由归纳假设有 $S \\Rightarrow^* u,\\; S \\Rightarrow^* v$，再用 $S \\to aS$ 或 $S \\to aSbS$ 即可推出 $w$。',
            ],
          },
          {
            type: 'prose',
            text: '综上 $L(A) = P = L(S)$，两文法严格等价。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw08-b1',
    hwNumber: 8,
    hwTitle: '第八次作业 · CFG 应用与文法二义性',
    numberLabel: '思考题 1',
    isBonus: true,
    unit: 'unit2',
    lectureId: 'lec08',
    title: '分析并证明第 2 题 HTML 文法的无二义性',
    tags: ['CFG与二义性', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '证明第 2 题中扩充后的 HTML 文法是无二义的。',
      },
    ],
    strategy:
      '验证文法无二义性的核心武器是 **LL(1) 首终结符互斥性**：检查同一变元的各候选式开头终结符是否两两不相交！同时要敏锐甄别原题简写中 $\\text{Text} \\to \\varepsilon$、相邻 $\\text{Text}$ 以及无闭标签 `<P>` 带来的隐蔽二义陷阱，加以精准规范。',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**先精准甄别原始简写的两个细节**：\n1. 若同时保留 $\\text{Doc} \\to \\varepsilon \\mid \\text{Element}\\,\\text{Doc}$、$\\text{Element} \\to \\text{Text} \\mid \\cdots$ 且 $\\text{Text} \\to \\varepsilon \\mid \\text{Char}\\,\\text{Text}$，则 $\\varepsilon$ 可由 $\\text{Doc} \\Rightarrow \\varepsilon$ 或 $\\text{Doc} \\Rightarrow \\text{Element}\\,\\text{Doc} \\Rightarrow \\text{Text}\\,\\text{Doc} \\Rightarrow^* \\varepsilon$ 导出，且连续文本 `ab` 可切为单个 $\\text{Text}(ab)$ 或两个 $\\text{Text}(a) + \\text{Text}(b)$，产生平凡二义；规范做法是令 $\\text{Element} \\to \\text{Char} \\mid \\cdots$（单字符原子）；\n2. 类似地，若段落标签写作无闭标签的 $\\texttt{<P>}\\,\\text{Doc}$，则 `<P>a` 既可归为 $\\texttt{<P>}(a)$ 也可归为 $\\texttt{<P>}(\\varepsilon)$ 后接 `a`；在标准教材规范中，`<P>` 要么作为独立空元素 $\\text{Element} \\to \\texttt{<P>}$，要么配对写作 $\\texttt{<P>}\\,\\text{Doc}\\,\\texttt{</P>}$。',
          },
          {
            type: 'prose',
            text: '**在规范化后的文法（$\\text{Element} \\to \\text{Char} \\mid \\texttt{<EM>}\\,\\text{Doc}\\,\\texttt{</EM>} \\mid \\texttt{<P>} \\mid \\texttt{<OL>}\\,\\text{List}\\,\\texttt{</OL>} \\mid \\texttt{<UL>}\\,\\text{List}\\,\\texttt{</UL>} \\mid \\texttt{<TABLE>}\\,\\text{Rows}\\,\\texttt{</TABLE>}$）下证明严格无二义**（按串长 $|w|$ 强归纳证明：对每个变元 $X$，任意 $w \\in L(X)$ 的最左推导唯一）：',
          },
          {
            type: 'list',
            items: [
              '**$\\text{Doc}$**：若 $w = \\varepsilon$，只能用 $\\text{Doc} \\to \\varepsilon$；若 $w \\neq \\varepsilon$，只能用 $\\text{Doc} \\to \\text{Element}\\,\\text{Doc}$。其首终结符唯一锁定 $\\text{Element}$ 的候选分支：',
              '**$\\text{Element}$ 各分支首终结符两两互斥**：$\\text{Char}$ 以普通字符开头，`<P>` 独立成元，`<EM>`、`<OL>`、`<UL>`、`<TABLE>` 分别以各自专属的开标签开头，首符集合两两不交！且每个成对容器标签（如 `<EM>...</EM>`、`</OL>`、`</UL>`、`</TABLE>`）按同名标签的嵌套深度计数，**唯一确定**与之匹配的闭标签位置，从而唯一切分出内部 $\\text{Doc}$ / $\\text{List}$ / $\\text{Rows}$ 与后续 $\\text{Doc}$。',
              '**$\\text{List}$ / $\\text{ListItem}$**：$\\text{List}$ 遇空串必选 $\\varepsilon$，非空必以 `<LI>` 开头从而唯一选 $\\text{ListItem}\\,\\text{List}$；$\\text{ListItem}$ 按 `<LI>...</LI>` 平衡深度唯一切出内部 $\\text{Doc}$。',
              '**$\\text{Rows}$ / $\\text{Row}$ / $\\text{Cells}$ / $\\text{Cell}$**：$\\text{Rows}$ 遇 `<TR>` 必选 $\\text{Row}\\,\\text{Rows}$，否则选 $\\varepsilon$；$\\text{Row}$ 按 `<TR>...</TR>` 平衡深度唯一切出 $\\text{Cells}$；$\\text{Cells}$ 遇 `<TH>` 或 `<TD>` 必选 $\\text{Cell}\\,\\text{Cells}$，否则选 $\\varepsilon$；$\\text{Cell}$ 由首符 `<TH>` 与 `<TD>` 互斥唯一决定分支并按配对闭标签切出内部 $\\text{Doc}$。',
            ],
          },
          {
            type: 'prose',
            text: '每一层非终结符展开的选择与子串边界均由首符号与标签平衡深度**唯一确定**，拆出的子串长度严格小于 $|w|$，故由强归纳法该规范化 HTML 标签文法严格无二义。$\\square$',
          },
        ],
      },
    ],
  },
]
