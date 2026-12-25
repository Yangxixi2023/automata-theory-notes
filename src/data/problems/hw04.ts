import { Problem } from '../../types'

export const PROBLEMS_HW04: Problem[] = [
  {
    id: 'hw04-1',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '第 1 题',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '为四类经典二进制语言构造正则表示',
    tags: ['正则表示'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。针对下列语言，请给出相应的正则表示：\n(1) 倒数第 $10$ 个符号是 `1` 的串的集合。\n(2) 串中**至多**只有一对连续的 `1` 的串的集合。\n(3) `0` 的个数被 $5$ 整除的串的集合。\n(4) 不包含 `101` 作为子串的串的集合。',
      },
    ],
    strategy:
      '写复杂正则表示两大绝招：① **安全块切分法**（不含 `11` 就用 `0` 与 `10` 拼块；不含 `101` 就强制相邻两段 $1^+$ 间至少隔两个 `0`）；② **先画极简小 DFA 再状态消去**，复杂约束（如不含 `101`）30 秒零失误！',
    solution: [
      {
        label: '(1) 倒数第 $10$ 个符号是 `1`',
        blocks: [
          {
            type: 'math',
            latex: '(0+1)^* 1 (0+1)^9',
          },
          {
            type: 'prose',
            text: '（其中 $(0+1)^9$ 是 $9$ 个 $(0+1)$ 的连接，锁定倒数第 $10$ 位必为 `1`，其后恰好跟 $9$ 位任意字符。）',
          },
        ],
      },
      {
        label: '(2) 串中至多只有一对连续的 `1`（即 `11` 至多出现 $1$ 次，且禁止 `111`）',
        blocks: [
          {
            type: 'prose',
            text: '先写出“不含 `11`”的正则表示：$(0 + 10)^*(\\varepsilon + 1)$（每个 `1` 后面都紧跟一个 `0`，串尾单独放行一个 `1`）。若恰有一对 `11`，它左侧必须不以 `1` 结尾（即 $(0+10)^*$），右侧必须不以 `1` 开头且不含 `11`（即 $(0+01)^*$）。合二为一得：',
          },
          {
            type: 'math',
            latex: '(0+10)^*(\\varepsilon + 1) + (0+10)^* 11 (0+01)^* \\;=\\; (0+10)^*\\big(\\varepsilon + 1 + 11(0+01)^*\\big)',
          },
        ],
      },
      {
        label: '(3) `0` 的个数被 $5$ 整除',
        blocks: [
          {
            type: 'prose',
            text: '每 $5$ 个 `0` 打包成一组，任意位置可穿插任意多个 `1`：',
          },
          {
            type: 'math',
            latex: '1^* (0 1^* 0 1^* 0 1^* 0 1^* 0 1^*)^* \\;=\\; (1 + 0 1^* 0 1^* 0 1^* 0 1^* 0)^*',
          },
        ],
      },
      {
        label: '(4) 不包含 `101` 作为子串（附 $4$ 状态 DFA 状态消去推导）',
        blocks: [
          {
            type: 'prose',
            text: '结构洞察：不含 `101` 意味着——**只要某段连续的 $1^+$ 后面还会再次出现 `1`，中间就必须至少隔着两个 `0`（即 $000^*$）**；唯一允许只跟一个 `0` 的情形是在整个串的末尾（$1^+0$ 后面不再出现 `1`）。下面直接画出识别“不含 `101`”的 $4$ 状态 DFA（$q_0, q_1, q_2$ 为终态，$q_d$ 为含 `101` 的死态）：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW4 第 1(4) 题：不含子串 `101` 的 $4$ 状态 DFA（消去 $q_2, q_1$ 即得正则表示）',
                alphabet: ['0', '1'],
                viewBox: [640, 225],
                nodes: [
                  { id: 'q0', label: 'q0', x: 95, y: 115, isStart: true, isAccept: true, caption: '初态/尾00' },
                  { id: 'q1', label: 'q1', x: 255, y: 115, isAccept: true, caption: '末尾为1' },
                  { id: 'q2', label: 'q2', x: 415, y: 115, isAccept: true, caption: '末尾为10' },
                  { id: 'qd', label: 'qd', x: 565, y: 115, caption: '含101(死态)' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '0', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '1' },
                  { from: 'q1', to: 'q1', label: '1', loopAngle: -90 },
                  { from: 'q1', to: 'q2', label: '0' },
                  { from: 'q2', to: 'q0', label: '0', curve: 46 },
                  { from: 'q2', to: 'qd', label: '1' },
                  { from: 'qd', to: 'qd', label: '0,1', loopAngle: -90 },
                ],
                presets: [
                  { input: '11000110', note: '两段 1 间有 000，尾 10，接受' },
                  { input: '00110', note: '末尾 10 不再见 1，接受' },
                  { input: '011010', note: 'q2 遇 1 落入死态 qd，拒绝' },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '**从该 DFA 状态消去直接导出公式**：删去对接受路径无贡献的死态 $q_d$ 后，剩余有效路径均在 $\\{q_0, q_1, q_2\\}$ 内流转：\n- 先消 $q_2$ 得回边 $q_1 \\xrightarrow{00} q_0$；再消 $q_1$ 得 $q_0$ 的总自环 $(0 + 11^*00)^* = 0^*(11^*000^*)^*$（由拆套律 $(A+B)^* = A^*(BA^*)^*$）；\n- 分别统计停在 $q_0, q_1, q_2$ 三个终态的路径并取并集，再利用吸收恒等式 $0^*(11^*000^*)^* \\cdot 0 \\subseteq 0^*(11^*000^*)^*$ 合并，一步化简出最清爽形式：',
          },
          {
            type: 'math',
            label: '不含 `101` 的最简正则表示',
            latex: '\\begin{aligned} R &= 0^*(11^*000^*)^* (\\varepsilon + 11^* + 11^*0) \\\\ &= 0^*(11^*000^*)^* (\\varepsilon + 0 + 11^* + 11^*0) \\\\ &= 0^* (11^* 00 0^*)^* 1^* (\\varepsilon + 0) \\end{aligned}',
          },
        ],
      },
    ],
  },
  {
    id: 'hw04-2',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '第 2 题',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '非形式化描述给定正则表示所代表的语言',
    tags: ['正则表示'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。用自然语言非形式化描述下列正则表示所表示的语言：\n(1) $(1 + \\varepsilon)(00^*1)^*0^*$\n(2) $(0^*1^*)^*000(0+1)^*$',
      },
    ],
    strategy:
      '读懂正则表示靠**结构化简**：看清 $(0^*1^*)^* = (0+1)^*$，以及 $00^* = 0^+$ 代表“至少一个 `0`”从而隔开任意两个 `1`！',
    solution: [
      {
        label: '(1) $(1 + \\varepsilon)(00^*1)^*0^*$',
        blocks: [
          {
            type: 'prose',
            text: '串首至多一个 `1`；中间每出现一个新 `1` 前面都由 $00^* = 0^+$ 强制垫了至少一个 `0`；串尾跟任意个 `0`。因此表示：**$\\{0,1\\}^*$ 上所有不包含连续两个 `1`（即不含子串 `11`）的串的集合**。',
          },
        ],
      },
      {
        label: '(2) $(0^*1^*)^*000(0+1)^*$',
        blocks: [
          {
            type: 'prose',
            text: '因为 $L((0^*1^*)^*) = \\{0,1\\}^* = L((0+1)^*)$，原式等价于 $(0+1)^*000(0+1)^*$，即：**$\\{0,1\\}^*$ 上所有包含连续三个 `0`（子串 `000`）的串的集合**。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw04-3',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '第 3 题',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '用状态消去法将给定 $4$ 状态 DFA 转化为正则表示',
    tags: ['等价转换', '正则表示'],
    statement: [
      {
        type: 'prose',
        text: '对下图所示的 $4$ 状态 DFA（$p$ 既是初态又是唯一终态），使用**状态消去法**将其转化为正则表示，并给出消去过程。',
      },
    ],
    strategy:
      '选好**消元顺序**事半功倍！观察节点度数：$r$ 只有 $1$ 条入边（$s \\to r$）和 $1$ 条出边（$r \\to q$），最适合第一个消；接着消只有 $1$ 条入边的 $q$；最后消 $s$，只剩既是初态又是终态的 $p$，直接给自环套 $*$ 收工！',
    solution: [
      {
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'elimination',
              data: {
                title: 'HW4 第 3 题：逐步消去 $r \\to q \\to s$ 得最终正则表示',
                steps: [
                  {
                    title: '初始 4 状态 DFA',
                    note: '唯一初态与唯一终态均为 $p$，先挑出入度最简的 $r$ 开刀（入边仅 $s \\xrightarrow{1} r$，自环 $r \\xrightarrow{0} r$，出边仅 $r \\xrightarrow{1} q$）。',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [600, 260],
                      nodes: [
                        { id: 'p', label: 'p', x: 110, y: 90, isStart: true, isAccept: true },
                        { id: 's', label: 's', x: 300, y: 90 },
                        { id: 'r', label: 'r', x: 490, y: 90 },
                        { id: 'q', label: 'q', x: 300, y: 215 },
                      ],
                      edges: [
                        { from: 'p', to: 'p', label: '1', loopAngle: -90 },
                        { from: 'p', to: 's', label: '0' },
                        { from: 's', to: 'r', label: '1' },
                        { from: 's', to: 'q', label: '0', curve: -24 },
                        { from: 'r', to: 'r', label: '0', loopAngle: -90 },
                        { from: 'r', to: 'q', label: '1', curve: 20 },
                        { from: 'q', to: 's', label: '1', curve: -24 },
                        { from: 'q', to: 'p', label: '0', curve: -20 },
                      ],
                    },
                  },
                  {
                    title: '消去状态 r',
                    eliminated: 'r',
                    formula: '$s \\to q:\\; 0 + 10^*1$',
                    note: '经过 $r$ 的唯一路径是 $s \\xrightarrow{1} r \\xrightarrow{0^*} r \\xrightarrow{1} q$，与原边 $s \\xrightarrow{0} q$ 合并为 $E = 0 + 10^*1$；其余边不受影响。',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [600, 260],
                      nodes: [
                        { id: 'p', label: 'p', x: 110, y: 90, isStart: true, isAccept: true },
                        { id: 's', label: 's', x: 340, y: 90 },
                        { id: 'q', label: 'q', x: 340, y: 215 },
                      ],
                      edges: [
                        { from: 'p', to: 'p', label: '1', loopAngle: -90 },
                        { from: 'p', to: 's', label: '0' },
                        { from: 's', to: 'q', label: '0+10*1', curve: -30 },
                        { from: 'q', to: 's', label: '1', curve: -30 },
                        { from: 'q', to: 'p', label: '0', curve: -20 },
                      ],
                    },
                  },
                  {
                    title: '消去状态 q',
                    eliminated: 'q',
                    formula: '$s \\to s:\\; E1,\\quad s \\to p:\\; E0$',
                    note: '记 $E = 0+10^*1$。$q$ 无自环，入边仅 $s \\xrightarrow{E} q$，两条出边 $q \\xrightarrow{1} s$ 和 $q \\xrightarrow{0} p$ 分别生成 $s$ 的自环 $E1 = (0+10^*1)1$ 与回边 $s \\xrightarrow{E0} p$。',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [600, 240],
                      nodes: [
                        { id: 'p', label: 'p', x: 140, y: 125, isStart: true, isAccept: true },
                        { id: 's', label: 's', x: 430, y: 125 },
                      ],
                      edges: [
                        { from: 'p', to: 'p', label: '1', loopAngle: -90 },
                        { from: 'p', to: 's', label: '0', curve: -28 },
                        { from: 's', to: 's', label: '(0+10*1)1', loopAngle: -90 },
                        { from: 's', to: 'p', label: '(0+10*1)0', curve: -28 },
                      ],
                    },
                  },
                  {
                    title: '消去状态 s 得最终结果',
                    eliminated: 's',
                    formula: '$R = \\big(1 + 0((0+10^*1)1)^*(0+10^*1)0\\big)^*$',
                    note: '消去 $s$ 后，$p \\xrightarrow{0} s \\xrightarrow{(E1)^*} s \\xrightarrow{E0} p$ 为 $p$ 新增自环 $0(E1)^*E0$，与原自环 $1$ 合并再取 $*$ 即得最终正则表示！',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [600, 210],
                      nodes: [
                        { id: 'p', label: 'p', x: 300, y: 120, isStart: true, isAccept: true },
                      ],
                      edges: [
                        { from: 'p', to: 'p', label: '1 + 0((0+10*1)1)*(0+10*1)0', loopAngle: -90 },
                      ],
                    },
                  },
                ],
              },
            },
          },
          {
            type: 'math',
            label: '最终正则表示',
            latex: '\\Big(1 + 0\\big((0 + 10^*1)1\\big)^*(0 + 10^*1)0\\Big)^*',
          },
          {
            type: 'prose',
            text: '**快速抽检验证**：空串 $\\varepsilon$ 与任意 $1^*$ 直接停于 $p$；最短含 `0` 回路 `000` 对应 $p \\xrightarrow{0} s \\xrightarrow{0} q \\xrightarrow{0} p$，恰为公式中 $0 \\cdot \\varepsilon \\cdot 0 \\cdot 0$；绕经 $r$ 与 $q \\to s$ 的串 `01001100` 对应 $0 \\cdot (1001)1 \\cdot 0 \\cdot 0$，与原 DFA 路径 $p \\xrightarrow{0} s \\xrightarrow{1} r \\xrightarrow{00} r \\xrightarrow{1} q \\xrightarrow{1} s \\xrightarrow{0} q \\xrightarrow{0} p$ 严丝合缝！',
          },
        ],
      },
    ],
  },
  {
    id: 'hw04-4',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '第 4 题',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '路径迭代法计算 $R_{ij}^{(2)}$ 并求 DFA 正则表示',
    tags: ['等价转换', '正则表示'],
    statement: [
      {
        type: 'prose',
        text: '给定 $3$ 状态 DFA（$\\to q_1: (0 \\to q_2,\\; 1 \\to q_1)$；$q_2: (0 \\to q_3,\\; 1 \\to q_1)$；$*q_3: (0 \\to q_3,\\; 1 \\to q_2)$）及已求出的 $R_{ij}^{(1)}$：\n$R_{11}^{(1)}=1^*,\\; R_{12}^{(1)}=1^*0,\\; R_{13}^{(1)}=\\emptyset,\\; R_{21}^{(1)}=11^*,\\; R_{22}^{(1)}=\\varepsilon+11^*0,\\; R_{23}^{(1)}=0,\\; R_{31}^{(1)}=\\emptyset,\\; R_{32}^{(1)}=1,\\; R_{33}^{(1)}=\\varepsilon+0$。\n(1) 求出所有 $9$ 个 $R_{ij}^{(2)}$ 并尽量化简；\n(2) 基于 (1) 给出该 DFA 的正则表示。',
      },
    ],
    strategy:
      '核心提速技巧：先一口气化简公用核心因子 $(R_{22}^{(1)})^* = (\\varepsilon + 11^*0)^* = (1^+0)^*$，再把所有 $9$ 格代入公式 $R_{ij}^{(2)} = R_{ij}^{(1)} + R_{i2}^{(1)}(1^+0)^*R_{2j}^{(1)}$，最后只需算唯一目标格 $R_{13}^{(3)} = R_{13}^{(2)}(R_{33}^{(2)})^*$！',
    solution: [
      {
        label: '(1) 计算并化简全部 $9$ 个 $R_{ij}^{(2)}$',
        blocks: [
          {
            type: 'prose',
            text: '记 $1^+ = 11^*$，先化简公用关键闭包：$(R_{22}^{(1)})^* = (\\varepsilon + 1^+0)^* = (1^+0)^*$。代入路径迭代递推式 $R_{ij}^{(2)} = R_{ij}^{(1)} + R_{i2}^{(1)} (1^+0)^* R_{2j}^{(1)}$ 逐格展开并化简：',
          },
          {
            type: 'table',
            caption: '路径迭代第 $2$ 层全部 $9$ 项（附最简等价形式）',
            headers: ['项', '直接代入展开', '化简结果'],
            rows: [
              ['$R_{11}^{(2)}$', '$1^* + 1^*0(1^+0)^*1^+$', '$1^*(01^+)^* = (1+01)^*$'],
              ['$R_{12}^{(2)}$', '$1^*0 + 1^*0(1^+0)^*(\\varepsilon+1^+0)$', '$1^*0(1^+0)^* = (1+01)^*0$'],
              ['$R_{13}^{(2)}$', '$\\emptyset + 1^*0(1^+0)^*0$', '$1^*0(1^+0)^*0 = (1+01)^*00$'],
              ['$R_{21}^{(2)}$', '$1^+ + (\\varepsilon+1^+0)(1^+0)^*1^+$', '$(1^+0)^*1^+ = 1(1+01)^*$'],
              ['$R_{22}^{(2)}$', '$(\\varepsilon+1^+0) + (\\varepsilon+1^+0)(1^+0)^*(\\varepsilon+1^+0)$', '$(1^+0)^*$'],
              ['$R_{23}^{(2)}$', '$0 + (\\varepsilon+1^+0)(1^+0)^*0$', '$(1^+0)^*0$'],
              ['$R_{31}^{(2)}$', '$\\emptyset + 1(1^+0)^*1^+$', '$1(1^+0)^*1^+ = 11(1+01)^*$'],
              ['$R_{32}^{(2)}$', '$1 + 1(1^+0)^*(\\varepsilon+1^+0)$', '$1(1^+0)^*$'],
              ['$R_{33}^{(2)}$', '$(\\varepsilon+0) + 1(1^+0)^*0$', '$\\varepsilon + 0 + 1(1^+0)^*0$'],
            ],
          },
          {
            type: 'prose',
            text: '**关键三项的显式代数化简细节**（反复用到吸收律 $X^*(\\varepsilon+X) = X^*$、移位律 $A(BA)^* = (AB)^*A$ 与拆套律 $A^*(BA^*)^* = (A+B)^*$）：',
          },
          {
            type: 'list',
            items: [
              '**$R_{11}^{(2)}$ 化简**：由 $0(1^+0)^*1^+ = (01^+)^+$，得 $1^* + 1^*0(1^+0)^*1^+ = 1^*(\\varepsilon + (01^+)^+) = 1^*(01^+)^* = 1^*(01 \\cdot 1^*)^* = (1+01)^*$（取 $A=1,\\; B=01$ 套拆套律）。',
              '**$R_{12}^{(2)}$ 化简**：先用 $(1^+0)^*(\\varepsilon + 1^+0) = (1^+0)^*$ 得 $1^*0 + 1^*0(1^+0)^* = 1^*0(1^+0)^*$；再用移位律 $0(1^+0)^* = (01^+)^*0$，立即化为 $1^*(01^+)^*0 = (1+01)^*0$。',
              '**$R_{21}^{(2)}$ 化简**：由 $(\\varepsilon + 1^+0)(1^+0)^* = (1^+0)^*$，得 $1^+ + (1^+0)^*1^+ = (1^+0)^*1^+$；再由移位律 $(1^+0)^*1^+ = 1^+(01^+)^* = 1 \\cdot 1^*(01^+)^* = 1(1+01)^*$（直观上：$q_2$ 在不经 $q_3$ 时第一步必读 `1` 进入 $q_1$，之后任意走 $R_{11}^{(2)}$！）。',
            ],
          },
        ],
      },
      {
        label: '(2) 求最终正则表示 $R_{13}^{(3)}$',
        blocks: [
          {
            type: 'prose',
            text: '初态为 $q_1$、唯一终态为 $q_3$，只需计算 $R_{13}^{(3)}$（利用 $A + AB^*B = AB^*$ 与 $(\\varepsilon + X)^* = X^*$）：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} R_{13}^{(3)} &= R_{13}^{(2)} + R_{13}^{(2)} \\big(R_{33}^{(2)}\\big)^* R_{33}^{(2)} = R_{13}^{(2)} \\big(R_{33}^{(2)}\\big)^* \\\\ &= (1+01)^* 00 \\big(\\varepsilon + 0 + 1(1^+0)^*0\\big)^* \\\\ &= (1+01)^* 00 \\big(0 + 1(11^*0)^*0\\big)^* \\end{aligned}',
          },
        ],
      },
    ],
  },
]
