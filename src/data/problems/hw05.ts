import { Problem } from '../../types'

export const PROBLEMS_HW05: Problem[] = [
  {
    id: 'hw05-1',
    hwNumber: 5,
    hwTitle: '第五次作业 · 正则等式与正则文法',
    numberLabel: '第 1 题',
    unit: 'unit1',
    lectureId: 'lec05',
    title: '判断并证明/证伪两个正则表示等式',
    tags: ['正则表示', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '给定下列关于正则表示的等式命题，其中 $R, S$ 表示任意正则表示。判断每个命题是否成立；若成立给出证明，若不成立举出反例：\n(1) $(RS + R)^* R = R (SR + R)^*$\n(2) $(R + S)^* S = (R^* S)^*$',
      },
    ],
    strategy:
      '判定正则等式先做**空串 $\\varepsilon$ 体检**与**最短串对比**（一眼秒杀假等式）；真等式则利用分配律与移位律 $(XY)^*X = X(YX)^*$ 展开星闭包按幂次归纳证明。',
    solution: [
      {
        label: '(1) 成立：证明 $(RS + R)^* R = R (SR + R)^*$',
        blocks: [
          {
            type: 'prose',
            text: '先由连接对并的左右分配律提出公因子 $R$，记 $X = S + \\varepsilon$，则 $RS + R = R(S + \\varepsilon) = RX$ 且 $SR + R = (S + \\varepsilon)R = XR$，原等式化为经典的**移位律** $(RX)^*R = R(XR)^*$。先对整数 $k \\ge 0$ 归纳证明引理：$(RX)^k R = R(XR)^k$：',
          },
          {
            type: 'list',
            items: [
              '**归纳基础（$k=0$）**：$(RX)^0 R = \\varepsilon R = R = R \\varepsilon = R(XR)^0$，成立；',
              '**归纳步骤（$k \\to k+1$）**：设 $(RX)^k R = R(XR)^k$，利用语言连接的结合律得 $(RX)^{k+1} R = (RX)(RX)^k R = (RX) R (XR)^k = R (XR) (XR)^k = R (XR)^{k+1}$。',
            ],
          },
          {
            type: 'prose',
            text: '由连接对任意并（含可数无穷并）的分配律，对所有 $k \\ge 0$ 取并集：',
          },
          {
            type: 'math',
            latex: '(RS+R)^*R = \\Big(\\bigcup_{k=0}^{\\infty} (RX)^k\\Big) R = \\bigcup_{k=0}^{\\infty} (RX)^k R = \\bigcup_{k=0}^{\\infty} R(XR)^k = R\\Big(\\bigcup_{k=0}^{\\infty} (XR)^k\\Big) = R(SR+R)^*',
          },
          {
            type: 'prose',
            text: '两边语言完全相等，故等式恒成立。$\\square$',
          },
        ],
      },
      {
        label: '(2) 不成立：空串反例',
        blocks: [
          {
            type: 'prose',
            text: '取 $R = a,\\; S = b$。考察空串 $\\varepsilon$：\n- 右边 $L((a^*b)^*)$ 取星闭包 $0$ 次重复，包含 $\\varepsilon$（即 $\\varepsilon \\in L((a^*b)^*)$）；\n- 左边 $L((a+b)^*b)$ 中每个串必须以 `b` 结尾，长度至少为 $1$，故 $\\varepsilon \\notin L((a+b)^*b)$。\n因此两边语言不等，原等式不成立。（注：由拆套律 $(R+S)^* = (R^*S)^* R^*$，将右边改为正闭包 $(R^*S)^+ = (R^*S)^* R^*S$ 则对一切 $R, S$ 恒成立！）',
          },
        ],
      },
    ],
  },
  {
    id: 'hw05-2',
    hwNumber: 5,
    hwTitle: '第五次作业 · 正则等式与正则文法',
    numberLabel: '第 2 题',
    unit: 'unit1',
    lectureId: 'lec05',
    title: '将给定右线性正则文法转化为等价 DFA',
    tags: ['等价转换', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '给定正则文法如下，请构造对应于该文法的 DFA：',
      },
      {
        type: 'math',
        latex: 'S \\to aaA, \\qquad A \\to baB, \\qquad B \\to aA \\mid bb',
      },
    ],
    strategy:
      '按第 $5$ 讲套路：先把每条右线性规则拆成单字符边建成 NFA（$S \\xrightarrow{aa} A \\xrightarrow{ba} B$，$B \\xrightarrow{a} A$，$B \\xrightarrow{bb} F$），检查发现每个节点在 `a`, `b` 上都至多只有一条出边，天然无非确定性，补上死状态 $q_d$ 即得完备 DFA！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '将右部终结串长度 $> 1$ 的产生式引入中间状态拆分为单字符转移：\n- $S \\to aaA$ 拆为 $S \\xrightarrow{a} s_1 \\xrightarrow{a} A$；\n- $A \\to baB$ 拆为 $A \\xrightarrow{b} a_1 \\xrightarrow{a} B$；\n- $B \\to aA$ 为 $B \\xrightarrow{a} A$；\n- $B \\to bb$ 拆为 $B \\xrightarrow{b} b_1 \\xrightarrow{b} F$（$F$ 为唯一终态）。\n该文法生成的语言正是 $L(aaba(aba)^*bb)$。上述 $7$ 个有效状态在每个字母上至多一条出边，补上死状态 $q_d$ 承接所有未定义转移，即得 $8$ 状态完备 DFA（下图中隐去指向死态 $q_d$ 的边以保持清晰，完整转移见下表）：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW5 第 2 题：等价 DFA（所有未画出的边均进入死状态 $q_d$）',
                alphabet: ['a', 'b'],
                viewBox: [680, 230],
                nodes: [
                  { id: 'S', label: 'S', x: 65, y: 115, isStart: true },
                  { id: 's1', label: 's1', x: 155, y: 115 },
                  { id: 'A', label: 'A', x: 250, y: 115 },
                  { id: 'a1', label: 'a1', x: 350, y: 70 },
                  { id: 'B', label: 'B', x: 455, y: 115 },
                  { id: 'b1', label: 'b1', x: 550, y: 115 },
                  { id: 'F', label: 'F', x: 635, y: 115, isAccept: true },
                ],
                edges: [
                  { from: 'S', to: 's1', label: 'a' },
                  { from: 's1', to: 'A', label: 'a' },
                  { from: 'A', to: 'a1', label: 'b' },
                  { from: 'a1', to: 'B', label: 'a' },
                  { from: 'B', to: 'A', label: 'a', curve: 38 },
                  { from: 'B', to: 'b1', label: 'b' },
                  { from: 'b1', to: 'F', label: 'b' },
                ],
                presets: [
                  { input: 'aababb', note: '最短接受串，到达 F' },
                  { input: 'aabaababb', note: '经 B→A 循环一次后到达 F，接受' },
                  { input: 'aabaaba', note: '停在非终态 B，拒绝' },
                  { input: 'aababa', note: '在 b1 遇 a 进入死态 qd，拒绝' },
                ],
              },
            },
          },
          {
            type: 'table',
            caption: '完备 $8$ 状态 DFA 转移表（含死状态 $q_d$）',
            headers: ['状态', '输入 `a`', '输入 `b`'],
            rows: [
              ['$\\to S$', '$s_1$', '$q_d$'],
              ['$s_1$', '$A$', '$q_d$'],
              ['$A$', '$q_d$', '$a_1$'],
              ['$a_1$', '$B$', '$q_d$'],
              ['$B$', '$A$', '$b_1$'],
              ['$b_1$', '$q_d$', '$F$'],
              ['$* F$', '$q_d$', '$q_d$'],
              ['$q_d$', '$q_d$', '$q_d$'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hw05-3',
    hwNumber: 5,
    hwTitle: '第五次作业 · 正则等式与正则文法',
    numberLabel: '第 3 题',
    unit: 'unit1',
    lectureId: 'lec05',
    title: '为正则语言 $L(aa^*(ab+a)^*)$ 构造正则文法',
    tags: ['等价转换', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '已知语言 $L(aa^*(ab+a)^*)$，请写出一个对应于该语言的正则文法。',
      },
    ],
    strategy:
      '先化简正则表示再写右线性文法最清爽：$a^*$ 与 $(ab+a)^*$ 相接后吸收合并，原式等价于 $a(a+ab)^*$——既可一步写出 $2$ 变元极简右线性文法，也可对应成 $3$ 状态 NFA 实现与单终结符右线性文法的精准 $1$-对-$1$ 映射！',
    solution: [
      {
        label: '第 1 步：正则化简与右线性文法构造',
        blocks: [
          {
            type: 'prose',
            text: '观察语言结构：因 $a \\in L(ab+a)$，故 $a^* \\subseteq (ab+a)^*$，由克林闭包的幂等吸收性得 $a^*(ab+a)^* = (ab+a)^*$。因此原语言正是以至少一个 `a` 开头、后续由任意个 `a` 或 `ab` 拼接而成的串集合，即 $L(a(a+ab)^*)$。',
          },
          {
            type: 'math',
            label: '极简右线性文法 $G_1 = (\\{S, A\\}, \\{a, b\\}, S, P_1)$',
            latex: 'S \\to aA, \\qquad A \\to aA \\mid abA \\mid \\varepsilon',
          },
          {
            type: 'prose',
            text: '若要求严格采用**单终结符标准右线性形式**（每条产生式形如 $X \\to cY$ 或 $X \\to \\varepsilon$），只需引入中间变元 $B$ 将 $A \\to abA$ 拆为 $A \\to aB,\\; B \\to bA$：',
          },
          {
            type: 'math',
            label: '单终结符标准右线性文法 $G_2 = (\\{S, A, B\\}, \\{a, b\\}, S, P_2)$',
            latex: 'S \\to aA, \\qquad A \\to aA \\mid aB \\mid \\varepsilon, \\qquad B \\to bA',
          },
        ],
      },
      {
        label: '第 2 步：$3$ 状态 NFA $\\leftrightarrow$ 右线性文法精确一一对应',
        blocks: [
          {
            type: 'prose',
            text: '将标准右线性文法 $G_2$ 的变元 $\\{S, A, B\\}$ 直接看作 NFA 状态，每条产生式 $X \\to cY$ 对应一条转移边 $X \\xrightarrow{c} Y$，空产生式 $A \\to \\varepsilon$ 对应将 $A$ 设为终态，立刻得到精准 $1$-对-$1$ 对应的 $3$ 状态 NFA：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: 'HW5 第 3 题：$a(a+ab)^*$ 的 $3$ 状态 NFA（与标准右线性文法 $G_2$ 一一对应）',
                alphabet: ['a', 'b'],
                viewBox: [560, 200],
                nodes: [
                  { id: 'S', label: 'S', x: 105, y: 110, isStart: true, caption: '开始符 S' },
                  { id: 'A', label: 'A', x: 285, y: 110, isAccept: true, caption: 'A→ε (终态)' },
                  { id: 'B', label: 'B', x: 465, y: 110, caption: '等待 b' },
                ],
                edges: [
                  { from: 'S', to: 'A', label: 'a' },
                  { from: 'A', to: 'A', label: 'a', loopAngle: -90 },
                  { from: 'A', to: 'B', label: 'a', curve: -22 },
                  { from: 'B', to: 'A', label: 'b', curve: -22 },
                ],
                presets: [
                  { input: 'a', note: 'S → A，接受最短串 a' },
                  { input: 'aaaba', note: 'a · a · ab · a，接受' },
                  { input: 'aab', note: 'a · ab，接受' },
                  { input: 'abb', note: '不能出现连续两个 b，拒绝' },
                ],
              },
            },
          },
          {
            type: 'table',
            caption: '右线性文法 $G_2$ 与 $3$ 状态 NFA 逐条一一对应表',
            headers: ['右线性产生式', '等价 NFA 结构', '语言语义'],
            rows: [
              ['$S \\to aA$', '转移边 $S \\xrightarrow{a} A$', '强制首字符为 `a`'],
              ['$A \\to aA$', '自环 $A \\xrightarrow{a} A$', '继续追加一个 `a`'],
              ['$A \\to aB,\\; B \\to bA$', '二步环 $A \\xrightarrow{a} B \\xrightarrow{b} A$', '追加一对 `ab`'],
              ['$A \\to \\varepsilon$', '标记 $A \\in F$（唯一终态）', '允许在 $A$ 处终止推导'],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hw05-4',
    hwNumber: 5,
    hwTitle: '第五次作业 · 正则等式与正则文法',
    numberLabel: '第 4 题',
    unit: 'unit1',
    lectureId: 'lec05',
    title: '为 $\\{a^n b^m \\mid n \\ge 2,\\; m \\ge 3\\}$ 分别构造右线性与左线性文法',
    tags: ['等价转换', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '请为语言 $L = \\{a^n b^m \\mid n \\ge 2,\\; m \\ge 3\\}$，分别构造一个**右线性文法**和一个**左线性文法**。',
      },
    ],
    strategy:
      '右线性文法**从左到右**吐出字符（先吐至少 $2$ 个 `a`，再吐至少 $3$ 个 `b`）；左线性文法**从右到左**吐出字符（先在右边固定至少 $3$ 个 `b`，再向左生长至少 $2$ 个 `a`）。',
    solution: [
      {
        label: '1. 右线性文法 $G_R = (\\{S, A, B\\}, \\{a, b\\}, S, P_R)$',
        blocks: [
          {
            type: 'math',
            latex: 'S \\to aaA, \\qquad A \\to aA \\mid bbbB, \\qquad B \\to bB \\mid \\varepsilon',
          },
          {
            type: 'prose',
            text: '（单终结符标准展开写法：$S \\to aA_1,\\; A_1 \\to aA_2,\\; A_2 \\to aA_2 \\mid bB_1,\\; B_1 \\to bB_2,\\; B_2 \\to bB_3,\\; B_3 \\to bB_3 \\mid \\varepsilon$。）\n推导检验：$S \\Rightarrow aaA \\Rightarrow^* a^n A\\;(n \\ge 2) \\Rightarrow a^n bbbB \\Rightarrow^* a^n b^m B\\;(m \\ge 3) \\Rightarrow a^n b^m$，且无法反向在 `b` 后再产生 `a`，故 $L(G_R) = L$。',
          },
        ],
      },
      {
        label: '2. 左线性文法 $G_L = (\\{S, B, A\\}, \\{a, b\\}, S, P_L)$',
        blocks: [
          {
            type: 'math',
            latex: 'S \\to Bbbb, \\qquad B \\to Bb \\mid Aaa, \\qquad A \\to Aa \\mid \\varepsilon',
          },
          {
            type: 'prose',
            text: '（单终结符标准展开写法：$S \\to B_1b,\\; B_1 \\to B_2b,\\; B_2 \\to B_3b,\\; B_3 \\to B_3b \\mid A_1a,\\; A_1 \\to A_2a,\\; A_2 \\to A_2a \\mid \\varepsilon$。）\n推导检验：$S \\Rightarrow Bbbb \\Rightarrow^* B b^m\\;(m \\ge 3) \\Rightarrow Aaa b^m \\Rightarrow^* A a^n b^m\\;(n \\ge 2) \\Rightarrow a^n b^m$，故 $L(G_L) = L$。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw05-5',
    hwNumber: 5,
    hwTitle: '第五次作业 · 正则等式与正则文法',
    numberLabel: '第 5 题',
    unit: 'unit1',
    lectureId: 'lec05',
    title: '用正则文法证明正则语言对并运算和连接运算封闭',
    tags: ['封闭性与CYK', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '设 $L_1, L_2$ 为正则语言，请使用正则文法相关的知识证明：\n(1) $L_1 \\cup L_2$ 为正则语言。\n(2) $L_1 L_2$ 为正则语言。',
      },
    ],
    strategy:
      '第一步必须先声明**重命名使两文法变元集不交**（$V_1 \\cap V_2 = \\emptyset$），防止产生式相互串台；随后：并运算引入新开始符 $S \\to S_1 \\mid S_2$，连接运算把 $G_1$ 的全部“落地终结规则”$A \\to x$ 顺势接上 $S_2$ 变成 $A \\to xS_2$！',
    solution: [
      {
        label: '预处理',
        blocks: [
          {
            type: 'prose',
            text: '因为 $L_1, L_2$ 是正则语言，故存在右线性文法 $G_1 = (V_1, T_1, S_1, P_1)$ 和 $G_2 = (V_2, T_2, S_2, P_2)$ 使 $L(G_1)=L_1,\\; L(G_2)=L_2$（其中每条产生式形如 $A \\to xB$ 或 $A \\to x$，$x \\in T_i^*$）。必要时重命名变元，不妨设 $V_1 \\cap V_2 = \\emptyset$。',
          },
        ],
      },
      {
        label: '(1) 证明 $L_1 \\cup L_2$ 是正则语言',
        blocks: [
          {
            type: 'prose',
            text: '引入新开始符 $S \\notin V_1 \\cup V_2$，构造文法 $G_\\cup = (V_1 \\cup V_2 \\cup \\{S\\},\\; T_1 \\cup T_2,\\; S,\\; P_\\cup)$，其中：',
          },
          {
            type: 'math',
            latex: 'P_\\cup = P_1 \\cup P_2 \\cup \\{ S \\to S_1,\\; S \\to S_2 \\}',
          },
          {
            type: 'list',
            items: [
              '**仍是右线性文法**：$P_1, P_2$ 中原产生式均为右线性；新增规则 $S \\to S_1,\\; S \\to S_2$ 形如 $S \\to \\varepsilon B$（右部终结串为 $\\varepsilon$），符合右线性定义。（若课程要求不含单产生式，只需将 $S \\to S_1 \\mid S_2$ 替换为 $\\{S \\to \\alpha \\mid (S_1 \\to \\alpha) \\in P_1 \\text{ 或 } (S_2 \\to \\alpha) \\in P_2\\}$ 即可。）',
              '**语言相等**：从 $S$ 出发第一步只能推导到 $S_1$ 或 $S_2$。由于 $V_1 \\cap V_2 = \\emptyset$，进入 $S_1$ 后只能使用 $P_1$ 派生 $L_1$，进入 $S_2$ 后只能使用 $P_2$ 派生 $L_2$。故 $L(G_\\cup) = L(G_1) \\cup L(G_2) = L_1 \\cup L_2$，从而 $L_1 \\cup L_2$ 为正则语言。',
            ],
          },
        ],
      },
      {
        label: '(2) 证明 $L_1 L_2$ 是正则语言',
        blocks: [
          {
            type: 'prose',
            text: '构造文法 $G_\\cdot = (V_1 \\cup V_2,\\; T_1 \\cup T_2,\\; S_1,\\; P_\\cdot)$，将 $P_1$ 中所有不含变元的终止产生式末端接上 $S_2$：',
          },
          {
            type: 'math',
            latex: 'P_\\cdot = \\{ A \\to xB \\in P_1 \\mid B \\in V_1 \\} \\;\\cup\\; \\{ A \\to x S_2 \\mid (A \\to x) \\in P_1,\\; x \\in T_1^* \\} \\;\\cup\\; P_2',
          },
          {
            type: 'list',
            items: [
              '**仍是右线性文法**：第一、三部分本就是右线性规则；第二部分 $A \\to xS_2$ 中 $x \\in T_1^*$、$S_2 \\in V_2$，严格满足右线性形式。',
              '**语言相等**：因为 $V_1 \\cap V_2 = \\emptyset$ 且改造后的 $V_1$ 规则已无直接终结规则，任何从 $S_1$ 到终结串 $w$ 的推导必先在 $V_1$ 内使用 $P_1$ 派生出某前缀 $w_1 \\in L_1$，并在原终结步改用 $A \\to xS_2$ 切换为句型 $w_1 S_2$；此后只能用 $P_2$ 从 $S_2$ 派生出 $w_2 \\in L_2$，得 $w = w_1 w_2 \\in L_1 L_2$（特例：若 $\\varepsilon \\in L_1$，则 $A \\to \\varepsilon$ 变为 $A \\to S_2$ 仍正确接入 $S_2$；若 $L_1 = \\emptyset$，则无推导能进入 $V_2$，故 $L(G_\\cdot) = \\emptyset = L_1 L_2$）。反之对任意 $w_1 \\in L_1,\\; w_2 \\in L_2$，将 $S_1 \\Rightarrow_{G_1}^* w_1$ 的最后一步替换为 $A \\to xS_2$ 再接 $S_2 \\Rightarrow_{G_2}^* w_2$ 即可得 $S_1 \\Rightarrow_{G_\\cdot}^* w_1 w_2$。故 $L(G_\\cdot) = L_1 L_2$，正则。$\\square$',
            ],
          },
        ],
      },
    ],
  },
]
