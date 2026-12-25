import { Problem } from '../../types'

export const PROBLEMS_HW03: Problem[] = [
  {
    id: 'hw03-1',
    hwNumber: 3,
    hwTitle: '第三次作业 · 非确定有限自动机 (NFA)',
    numberLabel: '第 1 题',
    unit: 'unit1',
    lectureId: 'lec03',
    title: '将给定 $5$ 状态 NFA 用子集构造法转为 DFA 并刻画语言',
    tags: ['等价转换'],
    statement: [
      {
        type: 'prose',
        text: '给定 $5$ 状态 NFA（见下交互表格左侧）：(1) 把该 NFA 转化为 DFA；(2) 非形式化描述该 NFA 所接受的语言。',
      },
    ],
    strategy:
      '子集构造法切忌盲目列出全部 $2^5 = 32$ 个子集！**从初态 $\\{p\\}$ 出发按队列只展开可达子集**——本题展开到第 $4$ 个状态就自动封闭！再看终态的到达条件，一眼识破语言是“倒数第二位为 `0`”。',
    solution: [
      {
        label: '(1) 子集构造法逐步展开（仅 $4$ 个可达子集状态！）',
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'subset',
              data: {
                title: 'HW3 第 1 题：NFA $\\to$ $4$ 状态 DFA 子集构造全步骤',
                alphabet: ['0', '1'],
                nfaTable: [
                  { state: 'p', isStart: true, moves: { '0': '{p, q}', '1': '{p}' } },
                  { state: 'q', moves: { '0': '{r, s}', '1': '{t}' } },
                  { state: 'r', moves: { '0': '{p, r}', '1': '{t}' } },
                  { state: 's', isAccept: true, moves: { '0': '∅', '1': '∅' } },
                  { state: 't', isAccept: true, moves: { '0': '∅', '1': '∅' } },
                ],
                steps: [
                  {
                    title: '第 1 步：展开初态 {p}',
                    currentState: '{p}',
                    transitions: { '0': '{p, q}', '1': '{p}' },
                    discovered: ['{p, q}'],
                    isAccept: false,
                    note: '查原表 $\\delta(p,0)=\\{p,q\\},\\; \\delta(p,1)=\\{p\\}$，发现新子集 $\\{p,q\\}$。',
                  },
                  {
                    title: '第 2 步：展开 {p, q}',
                    currentState: '{p, q}',
                    transitions: { '0': '{p, q, r, s}', '1': '{p, t}' },
                    discovered: ['{p, q, r, s}', '{p, t}'],
                    isAccept: false,
                    note: '读 `0`：$\\{p,q\\}\\cup\\{r,s\\}=\\{p,q,r,s\\}$；读 `1`：$\\{p\\}\\cup\\{t\\}=\\{p,t\\}$。两者分别含原终态 $s$ 和 $t$，均标记为终态！',
                  },
                  {
                    title: '第 3 步：展开终态 {p, q, r, s}',
                    currentState: '{p, q, r, s}',
                    transitions: { '0': '{p, q, r, s}', '1': '{p, t}' },
                    discovered: [],
                    isAccept: true,
                    note: '读 `0`：$\\{p,q\\}\\cup\\{r,s\\}\\cup\\{p,r\\}\\cup\\emptyset=\\{p,q,r,s\\}$；读 `1`：$\\{p\\}\\cup\\{t\\}\\cup\\{t\\}\\cup\\emptyset=\\{p,t\\}$，无新状态。',
                  },
                  {
                    title: '第 4 步：展开终态 {p, t} 并收敛',
                    currentState: '{p, t}',
                    transitions: { '0': '{p, q}', '1': '{p}' },
                    discovered: [],
                    isAccept: true,
                    note: '因 $t$ 无出边，读 `0` 到 $\\{p,q\\}$，读 `1` 回 $\\{p\\}$。队列为空，构造完毕！',
                  },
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
                title: '转化得到的等价 $4$ 状态 DFA（可实时测试任意串）',
                alphabet: ['0', '1'],
                viewBox: [640, 230],
                nodes: [
                  { id: 'A', label: '{p}', x: 100, y: 120, isStart: true, caption: '尾非0/初态' },
                  { id: 'B', label: '{p,q}', x: 265, y: 120, caption: '尾10或单0' },
                  { id: 'C', label: 'pqrs', x: 470, y: 65, isAccept: true, caption: '尾00' },
                  { id: 'D', label: '{p,t}', x: 470, y: 185, isAccept: true, caption: '尾01' },
                ],
                edges: [
                  { from: 'A', to: 'A', label: '1', loopAngle: -90 },
                  { from: 'A', to: 'B', label: '0' },
                  { from: 'B', to: 'C', label: '0' },
                  { from: 'B', to: 'D', label: '1', curve: -18 },
                  { from: 'C', to: 'C', label: '0', loopAngle: -90 },
                  { from: 'C', to: 'D', label: '1' },
                  { from: 'D', to: 'B', label: '0', curve: -18 },
                  { from: 'D', to: 'A', label: '1', curve: 35 },
                ],
                presets: [
                  { input: '100', note: '倒数第 2 位为 0 (尾 00)，接受' },
                  { input: '1101', note: '倒数第 2 位为 0 (尾 01)，接受' },
                  { input: '010', note: '倒数第 2 位为 1，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 语言刻画',
        blocks: [
          {
            type: 'prose',
            text: '观察等价 DFA 的四个状态：进入 $\\{p,q,r,s\\}$ 当且仅当串以 `00` 结尾，进入 $\\{p,t\\}$ 当且仅当串以 `01` 结尾。合并起来，该 NFA 接受的语言是：**所有倒数第二个符号为 `0` 的二进制串（即以 `00` 或 `01` 结尾的串），对应正则表示 $(0+1)^* 0 (0+1)$**。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw03-2',
    hwNumber: 3,
    hwTitle: '第三次作业 · 非确定有限自动机 (NFA)',
    numberLabel: '第 2 题',
    unit: 'unit1',
    lectureId: 'lec03',
    title: '不使用 $\\varepsilon$-转移构造两道经典“猜想验证型” NFA',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '针对下列语言，在**不使用 $\\varepsilon$-转移**的情况下，请构造相应的 NFA：\n(1) $\\Sigma = \\{0,1,\\dots,9\\}$，满足“最后一位数字在前面没有出现过”的串的集合。\n(2) $\\Sigma = \\{0,1\\}$，满足“存在两个 `0`，间隔的位置数是 $4$ 的倍数（$0$ 算 $4$ 的倍数）”的串的集合。',
      },
    ],
    strategy:
      'NFA 的精髓是**提前猜想、事后验真**：(1) 读第一个字符时就非确定猜出“末位数字 $d$ 是谁”，后面只放行非 $d$ 字符，直到最终读到 $d$ 进终态（并单独放行长度为 $1$ 的串）；(2) 用一个 $4$ 态循环模 $4$ 计数器，读到任意 `0` 时既可猜它是起点，转回起点时遇 `0` 又可猜它是终点！',
    solution: [
      {
        label: '(1) 末位数字之前未出现过（无 $\\varepsilon$-转移，$12$ 状态数学定义）',
        blocks: [
          {
            type: 'prose',
            text: '设状态集 $Q = \\{q_{\\text{start}}, q_f\\} \\cup \\{q_d \\mid d \\in \\Sigma\\}$（$q_d$ 表示“猜末位数字是 $d$ 且此前尚未见过 $d$”），初态 $q_{\\text{start}}$，唯一终态 $F = \\{q_f\\}$。转移函数 $\\delta$（完全无 $\\varepsilon$-边）：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\delta(q_{\\text{start}}, a) &= \\{q_f\\} \\cup \\{q_d \\mid d \\in \\Sigma,\\; d \\neq a\\} && (\\forall a \\in \\Sigma) \\\\ \\delta(q_d, a) &= \\begin{cases} \\{q_d\\}, & a \\neq d \\\\ \\{q_f\\}, & a = d \\end{cases} && (\\forall d, a \\in \\Sigma) \\\\ \\delta(q_f, a) &= \\emptyset && (\\forall a \\in \\Sigma) \\end{aligned}',
          },
          {
            type: 'prose',
            text: '校验：空串 $\\varepsilon$ 无末位数字停于 $q_{\\text{start}} \\notin F$ 被拒；单字符串一步到 $q_f$ 直接接受；长 $\\ge 2$ 的串唯有“在第一步就猜中真正末位 $d$ 且此前不出现 $d$”的分支能恰在最后一步进入无出边的 $q_f$。下面用三个典型样例检验运行轨迹：',
          },
          {
            type: 'table',
            caption: '无 $\\varepsilon$-NFA 典型输入验证表',
            headers: ['输入串', '关键路径 / 全部可达状态追踪', '判定结果'],
            rows: [
              [
                '`5`',
                '存在接受路径 $q_{\\text{start}} \\xrightarrow{5} q_f \\in F$（总集合含 $q_f$）',
                '**接受**',
              ],
              [
                '`125`',
                '猜末位 $d=5$：$q_{\\text{start}} \\xrightarrow{1} q_5 \\xrightarrow{2} q_5 \\xrightarrow{5} q_f \\in F$',
                '**接受**',
              ],
              [
                '`515`',
                '首字符 `5` 排除了 $q_5$：$q_{\\text{start}} \\xrightarrow{5} q_f \\xrightarrow{1} \\emptyset$；$q_{\\text{start}} \\xrightarrow{5} q_1 \\xrightarrow{1} q_f \\xrightarrow{5} \\emptyset$；其余 $q_d\\;(d\\notin\\{1,5\\})$ 读 `15` 仍停在 $q_d \\notin F$。最终状态集 $\\{q_d \\mid d \\notin \\{1,5\\}\\} \\cap F = \\emptyset$',
                '**拒绝**',
              ],
            ],
          },
        ],
      },
      {
        label: '(2) 存在两个 `0` 间隔 $4k$ 个字符（无 $\\varepsilon$-转移，$6$ 状态 NFA）',
        blocks: [
          {
            type: 'prose',
            text: '注意 $0$ 也算 $4$ 的倍数（即连续 `00` 合法）。状态 $q_1$ 表示“距所猜第一个 `0` 已经过 $4k$ 个字符”，因此从 $q_1$ 读到 `0` 时，一方面可立刻跳入吸收终态 $q_f$（命中第二个 `0`！），另一方面也可继续进入 $q_2$ 迈向下一个 $4$ 字符周期！',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: 'HW3 第 2(2) 题：两 `0` 间隔 $4k$ 个字符的无 $\\varepsilon$-NFA',
                alphabet: ['0', '1'],
                viewBox: [660, 250],
                nodes: [
                  { id: 'q0', label: 'q0', x: 80, y: 120, isStart: true, caption: '寻找首0' },
                  { id: 'q1', label: 'q1', x: 245, y: 120, caption: '间隔≡0' },
                  { id: 'q2', label: 'q2', x: 370, y: 45, caption: '间隔≡1' },
                  { id: 'q3', label: 'q3', x: 500, y: 120, caption: '间隔≡2' },
                  { id: 'q4', label: 'q4', x: 370, y: 205, caption: '间隔≡3' },
                  { id: 'qf', label: 'qf', x: 605, y: 120, isAccept: true, caption: '接受' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '0,1', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '0' },
                  { from: 'q1', to: 'q2', label: '0,1' },
                  { from: 'q2', to: 'q3', label: '0,1' },
                  { from: 'q3', to: 'q4', label: '0,1' },
                  { from: 'q4', to: 'q1', label: '0,1' },
                  { from: 'q1', to: 'qf', label: '0', curve: 18 },
                  { from: 'qf', to: 'qf', label: '0,1', loopAngle: -90 },
                ],
                presets: [
                  { input: '1001', note: '间隔 0 个字符，接受' },
                  { input: '010110', note: '首尾两 0 间有 4 字符 1011，接受' },
                  { input: '01010', note: '任意两 0 间隔为 1 或 3，拒绝' },
                ],
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hw03-3',
    hwNumber: 3,
    hwTitle: '第三次作业 · 非确定有限自动机 (NFA)',
    numberLabel: '第 3 题',
    unit: 'unit1',
    lectureId: 'lec03',
    title: '多关键字结尾识别：$\\{0101, 101, 011\\}$ 与 $\\{ab, bc, ca\\}$ 的 NFA 及 DFA',
    tags: ['自动机构造', '等价转换'],
    statement: [
      {
        type: 'prose',
        text: '设计【识别】（即接受所有以集合中某串结尾的字符串）下列串集合的自动机：\n(1) NFA 识别 $\\{0101, 101, 011\\}$（$\\Sigma = \\{0,1\\}$）；\n(2) NFA 识别 $\\{ab, bc, ca\\}$（$\\Sigma = \\{a,b,c\\}$）；\n(3) 改为构造识别 (1) 中集合的 DFA。',
      },
    ],
    strategy:
      '关键字识别（AC 自动机前身）：NFA 只需初态挂全字母自环 $+$ 为每个关键字拉一条直链；转成 DFA 时直接用**“当前串的最长关键字前缀”**作状态（教材例 2.15），并敏锐注意到 `101` 本就是 `0101` 的后缀，经 $9$ 前缀状态等价合并后仅剩 $7$ 态！',
    solution: [
      {
        label: '(1) 识别 $\\{0101, 101, 011\\}$ 的 NFA',
        blocks: [
          {
            type: 'prose',
            text: '初态 $q_0$ 在 `0, 1` 上自环（跳过任意前缀），并分出匹配 `0101`、`011`（共享前缀 `01`）与 `101` 的三条检测路径：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: 'HW3 第 3(1) 题：识别 $\\{0101, 101, 011\\}$ 的 NFA',
                alphabet: ['0', '1'],
                viewBox: [640, 240],
                nodes: [
                  { id: 'q0', label: 'q0', x: 85, y: 120, isStart: true },
                  { id: 'a1', label: 'a1', x: 215, y: 70 },
                  { id: 'a2', label: 'a2', x: 345, y: 70 },
                  { id: 'a3', label: 'a3', x: 470, y: 40 },
                  { id: 'a4', label: 'a4', x: 585, y: 40, isAccept: true, caption: '0101' },
                  { id: 'c3', label: 'c3', x: 510, y: 115, isAccept: true, caption: '011' },
                  { id: 'b1', label: 'b1', x: 235, y: 185 },
                  { id: 'b2', label: 'b2', x: 380, y: 185 },
                  { id: 'b3', label: 'b3', x: 525, y: 185, isAccept: true, caption: '101' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '0,1', loopAngle: -90 },
                  { from: 'q0', to: 'a1', label: '0' },
                  { from: 'a1', to: 'a2', label: '1' },
                  { from: 'a2', to: 'a3', label: '0' },
                  { from: 'a3', to: 'a4', label: '1' },
                  { from: 'a2', to: 'c3', label: '1' },
                  { from: 'q0', to: 'b1', label: '1' },
                  { from: 'b1', to: 'b2', label: '0' },
                  { from: 'b2', to: 'b3', label: '1' },
                ],
                presets: [
                  { input: '00101', note: '同时命中 0101 与 101，接受' },
                  { input: '1011', note: '命中 011，接受' },
                  { input: '0100', note: '未以目标串结尾，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 识别 $\\{ab, bc, ca\\}$ 的 NFA',
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: 'HW3 第 3(2) 题：识别 $\\{ab, bc, ca\\}$ 的 NFA',
                alphabet: ['a', 'b', 'c'],
                viewBox: [560, 230],
                nodes: [
                  { id: 'q0', label: 'q0', x: 95, y: 115, isStart: true },
                  { id: 'pa', label: 'pa', x: 270, y: 45 },
                  { id: 'fa', label: 'fa', x: 450, y: 45, isAccept: true, caption: 'ab' },
                  { id: 'pb', label: 'pb', x: 270, y: 115 },
                  { id: 'fb', label: 'fb', x: 450, y: 115, isAccept: true, caption: 'bc' },
                  { id: 'pc', label: 'pc', x: 270, y: 185 },
                  { id: 'fc', label: 'fc', x: 450, y: 185, isAccept: true, caption: 'ca' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: 'a,b,c', loopAngle: -90 },
                  { from: 'q0', to: 'pa', label: 'a' },
                  { from: 'pa', to: 'fa', label: 'b' },
                  { from: 'q0', to: 'pb', label: 'b' },
                  { from: 'pb', to: 'fb', label: 'c' },
                  { from: 'q0', to: 'pc', label: 'c' },
                  { from: 'pc', to: 'fc', label: 'a' },
                ],
                presets: [
                  { input: 'ccab', note: '以 ab 结尾，接受' },
                  { input: 'abca', note: '以 ca 结尾，接受' },
                  { input: 'abcba', note: '以 ba 结尾，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(3) 识别 $\\{0101, 101, 011\\}$ 的最简 $7$ 状态 DFA',
        blocks: [
          {
            type: 'prose',
            text: '直接收集 $\\{0101, 101, 011\\}$ 的全部前缀，共有 $9$ 个前缀状态：$\\{\\varepsilon, 0, 1, 01, 10, 010, 011, 101, 0101\\}$。按“读入新字符后取最长合法关键字前缀后缀”填写转移表，立刻发现两对完全等价状态（本质源于 `101` 已是 `0101` 的后缀）：',
          },
          {
            type: 'table',
            caption: '$9$ 前缀状态 $\\to$ $7$ 最简状态合并表',
            headers: ['原前缀状态', '输入 `0`', '输入 `1`', '等价合并归属'],
            rows: [
              ['$\\to \\varepsilon$', '`0`', '`1`', '独立保留 $\\varepsilon$'],
              ['`0`', '`0`', '`01`', '独立保留 `0`'],
              ['`1`', '`10`', '`1`', '独立保留 `1`'],
              ['`01`', '`010` $\\equiv$ `10`', '`011`', '独立保留 `01`'],
              ['`10`', '`0`', '`101`', '与 `010` 合并为 **`10`**'],
              ['`010`', '`0`', '`0101` $\\equiv$ `101`', '合并入 **`10`**（同为非终态，后继等价）'],
              ['$*$ `011`', '`10`', '`1`', '独立保留 $*$ `011`'],
              ['$*$ `101`', '`010` $\\equiv$ `10`', '`011`', '与 `0101` 合并为 **$*$ `101`**'],
              ['$*$ `0101`', '`010` $\\equiv$ `10`', '`011`', '合并入 **$*$ `101`**（同为终态，后继完全一致）'],
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW3 第 3(3) 题：识别 $\\{0101, 101, 011\\}$ 的 $7$ 状态最简 DFA',
                alphabet: ['0', '1'],
                viewBox: [680, 270],
                nodes: [
                  { id: 'e', label: 'ε', x: 70, y: 135, isStart: true },
                  { id: '0', label: '0', x: 195, y: 70 },
                  { id: '1', label: '1', x: 195, y: 205 },
                  { id: '01', label: '01', x: 345, y: 70 },
                  { id: '10', label: '10', x: 345, y: 205 },
                  { id: '011', label: '011', x: 545, y: 70, isAccept: true },
                  { id: '101', label: '101', x: 545, y: 205, isAccept: true },
                ],
                edges: [
                  { from: 'e', to: '0', label: '0' },
                  { from: 'e', to: '1', label: '1' },
                  { from: '0', to: '0', label: '0', loopAngle: -90 },
                  { from: '0', to: '01', label: '1' },
                  { from: '1', to: '1', label: '1', loopAngle: 90 },
                  { from: '1', to: '10', label: '0' },
                  { from: '01', to: '011', label: '1' },
                  { from: '01', to: '10', label: '0' },
                  { from: '10', to: '0', label: '0', curve: -16 },
                  { from: '10', to: '101', label: '1', curve: -20 },
                  { from: '011', to: '10', label: '0', curve: -18 },
                  { from: '011', to: '1', label: '1', curve: 60 },
                  { from: '101', to: '10', label: '0', curve: -20 },
                  { from: '101', to: '011', label: '1' },
                ],
                presets: [
                  { input: '01011', note: '经 101 再到 011，接受' },
                  { input: '01101', note: '经 011 回 10 再到 101，接受' },
                  { input: '0111', note: '011 读 1 回状态 1，拒绝' },
                ],
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hw03-4',
    hwNumber: 3,
    hwTitle: '第三次作业 · 非确定有限自动机 (NFA)',
    numberLabel: '第 4 题',
    unit: 'unit1',
    lectureId: 'lec03',
    title: '$\\varepsilon$-NFA 的 $\\varepsilon$-闭包计算、短串枚举与子集构造转 DFA',
    tags: ['等价转换'],
    statement: [
      {
        type: 'prose',
        text: '给定含 $\\varepsilon$-转移的 $3$ 状态 NFA（见下交互表格左侧）：\n(1) 计算每个状态的 $\\varepsilon$-闭包；\n(2) 给出该 NFA 接受的所有长度 $\\le 3$ 的串；\n(3) 把该 NFA 转化为等价 DFA。',
      },
    ],
    strategy:
      '做题顺序小绝招：**先算 (1) $\\varepsilon$-闭包，再直接做 (3) 转出 DFA**！一旦转出极简的 $4$ 状态 DFA，就能一眼看透全部被接受与被拒绝的串，回过头答 (2) 长度 $\\le 3$ 的串绝不会多写或漏写哪怕一个！',
    solution: [
      {
        label: '(1) 每个状态的 $\\varepsilon$-闭包',
        blocks: [
          {
            type: 'math',
            latex: '\\text{ECLOSE}(p) = \\{p, q, r\\}, \\qquad \\text{ECLOSE}(q) = \\{q\\}, \\qquad \\text{ECLOSE}(r) = \\{r\\}',
          },
        ],
      },
      {
        label: '(3) 子集构造转化为 $4$ 状态完备 DFA',
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'subset',
              data: {
                title: 'HW3 第 4 题：$\\varepsilon$-NFA $\\to$ DFA 逐步构造',
                alphabet: ['a', 'b', 'c'],
                nfaTable: [
                  { state: 'p', isStart: true, epsilonClosure: '{p, q, r}', moves: { a: '∅', b: '{q}', c: '{r}' } },
                  { state: 'q', epsilonClosure: '{q}', moves: { a: '{p}', b: '{r}', c: '{p, q}' } },
                  { state: 'r', isAccept: true, epsilonClosure: '{r}', moves: { a: '∅', b: '∅', c: '∅' } },
                ],
                steps: [
                  {
                    title: '第 1 步：初态 ECLOSE(p) = {p, q, r}',
                    currentState: '{p, q, r}',
                    transitions: { a: '{p, q, r}', b: '{q, r}', c: '{p, q, r}' },
                    discovered: ['{q, r}'],
                    isAccept: true,
                    note: '读 `a` 得 $\\{p\\} \\xrightarrow{\\text{ECLOSE}} \\{p,q,r\\}$；读 `b` 得 $\\{q,r\\} \\xrightarrow{\\text{ECLOSE}} \\{q,r\\}$；读 `c` 得 $\\{p,q,r\\}$。因含 $r$ 为终态！',
                  },
                  {
                    title: '第 2 步：展开终态 {q, r}',
                    currentState: '{q, r}',
                    transitions: { a: '{p, q, r}', b: '{r}', c: '{p, q, r}' },
                    discovered: ['{r}'],
                    isAccept: true,
                    note: '读 `a` 经 $q \\to p$ 闭包回 $\\{p,q,r\\}$；读 `b` 经 $q \\to r$ 到 $\\{r\\}$；读 `c` 经 $q \\to \\{p,q\\}$ 闭包回 $\\{p,q,r\\}$。',
                  },
                  {
                    title: '第 3 步：展开终态 {r}',
                    currentState: '{r}',
                    transitions: { a: '∅', b: '∅', c: '∅' },
                    discovered: ['∅'],
                    isAccept: true,
                    note: '$r$ 在任何字母上均无转移，全部进入死状态 $\\emptyset$。',
                  },
                  {
                    title: '第 4 步：补齐死状态 ∅',
                    currentState: '∅',
                    transitions: { a: '∅', b: '∅', c: '∅' },
                    discovered: [],
                    isAccept: false,
                    note: '死状态自环，队列清空，得到完备 $4$ 状态 DFA！',
                  },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 所有被接受的长度 $\\le 3$ 的字符串（共 $37$ 个）',
        blocks: [
          {
            type: 'prose',
            text: '由 (3) 的 $4$ 状态 DFA 一眼看出：唯有进入 $\\emptyset$ 才被拒绝，这当且仅当在串中出现 `bb` 后**至少还跟着 $1$ 个字符**（即含 `bba`、`bbb` 或 `bbc` 作为子串）！因此对长度 $\\le 3$ 的全部 $1+3+9+27=40$ 个串，仅有 `bba, bbb, bbc` 这 $3$ 个串被拒绝，其余 **$37$ 个串全部接受**：',
          },
          {
            type: 'list',
            items: [
              '**长度 $0$（$1$ 个）**：$\\varepsilon$；',
              '**长度 $1$（$3$ 个）**：`a, b, c`；',
              '**长度 $2$（全部 $9$ 个）**：`aa, ab, ac, ba, bb, bc, ca, cb, cc`；',
              '**长度 $3$（$24$ 个）**：除 `bba, bbb, bbc` 外的全部长度为 $3$ 的串，即 `aaa, aab, aac, aba, abb, abc, aca, acb, acc, baa, bab, bac, bca, bcb, bcc, caa, cab, cac, cba, cbb, cbc, cca, ccb, ccc`。',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hw03-5',
    hwNumber: 3,
    hwTitle: '第三次作业 · 非确定有限自动机 (NFA)',
    numberLabel: '第 5 题',
    unit: 'unit1',
    lectureId: 'lec03',
    title: '利用 $\\varepsilon$-转移简洁构造识别 $a^* b^* c^*$ 的 NFA',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '在 $\\Sigma = \\{a, b, c\\}$ 上，构造 NFA 识别“$0$ 个或多个 `a`，后接 $0$ 个或多个 `b`，再接 $0$ 个或多个 `c`”构成的语言（即 $L(a^* b^* c^*)$）。',
      },
    ],
    strategy:
      '三阶段串联 $+$ $\\varepsilon$ 单向跳过：$3$ 个状态分别挂 `a`、`b`、`c` 自环，用两条单向 $\\varepsilon$-边 $q_0 \\xrightarrow{\\varepsilon} q_1 \\xrightarrow{\\varepsilon} q_2$ 连接，既保证顺序不可逆，又允许任意段出现 $0$ 次！',
    solution: [
      {
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'enfa',
                title: 'HW3 第 5 题：$3$ 状态 $\\varepsilon$-NFA 识别 $a^* b^* c^*$',
                alphabet: ['a', 'b', 'c'],
                viewBox: [540, 180],
                nodes: [
                  { id: 'q0', label: 'q0', x: 110, y: 105, isStart: true, caption: '读 a*' },
                  { id: 'q1', label: 'q1', x: 270, y: 105, caption: '读 b*' },
                  { id: 'q2', label: 'q2', x: 430, y: 105, isAccept: true, caption: '读 c*' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: 'a', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: 'ε' },
                  { from: 'q1', to: 'q1', label: 'b', loopAngle: -90 },
                  { from: 'q1', to: 'q2', label: 'ε' },
                  { from: 'q2', to: 'q2', label: 'c', loopAngle: -90 },
                ],
                presets: [
                  { input: 'aabccc', note: '合法顺序，接受' },
                  { input: 'acc', note: '跳过 b 段，接受' },
                  { input: 'aba', note: 'b 后又见 a，拒绝' },
                ],
              },
            },
          },
        ],
      },
    ],
  },
]
