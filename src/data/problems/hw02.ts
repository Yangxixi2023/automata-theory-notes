import { Problem } from '../../types'

export const PROBLEMS_HW02: Problem[] = [
  {
    id: 'hw02-1',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '第 1 题',
    unit: 'unit1',
    lectureId: 'lec02',
    title: '严格证明扩展转移函数的路径拆分性质 $\\delta^*(q, xy) = \\delta^*(\\delta^*(q, x), y)$',
    tags: ['归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '回忆 DFA 扩展转移函数 $\\delta^*$ 的递归定义：对 $\\forall q \\in Q,\\; \\sigma \\in \\Sigma,\\; w \\in \\Sigma^*$，基础 $\\delta^*(q, \\varepsilon) = q$，归纳 $\\delta^*(q, w\\sigma) = \\delta(\\delta^*(q, w), \\sigma)$。求证：对 $\\forall q \\in Q,\\; x, y \\in \\Sigma^*$，总有：',
      },
      {
        type: 'math',
        latex: '\\delta^*(q, xy) = \\delta^*(\\delta^*(q, x), y)',
      },
    ],
    strategy:
      '因为 $\\delta^*$ 是按字符串**最末一个字符**递归定义的，所以必须**对后半串长度 $|y|$ 做数学归纳**（如果对 $|x|$ 归纳，归纳步拆 $x$ 尾部会卡在中间，无法直接套定义！）。',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '固定任意状态 $q \\in Q$ 和任意字符串 $x \\in \\Sigma^*$，对字符串 $y$ 的长度 $|y|$ 进行数学归纳：',
          },
          {
            type: 'list',
            items: [
              '**归纳基础（$|y| = 0$，即 $y = \\varepsilon$）**：\n左边 $= \\delta^*(q, x\\varepsilon) = \\delta^*(q, x)$；\n右边 $= \\delta^*(\\delta^*(q, x), \\varepsilon) = \\delta^*(q, x)$（由 $\\delta^*$ 的基础定义）。\n左右相等，基础成立。',
              '**归纳假设**：设对所有长度为 $n$（$n \\ge 0$）的字符串 $u \\in \\Sigma^*$，均有 $\\delta^*(q, xu) = \\delta^*(\\delta^*(q, x), u)$。',
              '**归纳步骤（$|y| = n+1$）**：将 $y$ 唯一写为 $y = u\\sigma$，其中 $|u| = n,\\; \\sigma \\in \\Sigma$。依次套用 $\\delta^*$ 的归纳定义与归纳假设：',
            ],
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\delta^*(q, xy) &= \\delta^*(q, xu\\sigma) \\\\ &= \\delta\\big(\\delta^*(q, xu),\\; \\sigma\\big) && \\text{（由 } \\delta^* \\text{ 归纳定义）} \\\\ &= \\delta\\big(\\delta^*(\\delta^*(q, x), u),\\; \\sigma\\big) && \\text{（由归纳假设）} \\\\ &= \\delta^*\\big(\\delta^*(q, x),\\; u\\sigma\\big) && \\text{（再由 } \\delta^* \\text{ 归纳定义）} \\\\ &= \\delta^*\\big(\\delta^*(q, x),\\; y\\big) \\end{aligned}',
          },
          {
            type: 'prose',
            text: '由数学归纳法原理，命题对一切 $q \\in Q,\\; x, y \\in \\Sigma^*$ 恒成立。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw02-2',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '第 2 题',
    unit: 'unit1',
    lectureId: 'lec02',
    title: '构造识别“含连续 $3$ 个 `0`”与“含子串 `011`”的 DFA',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。针对下列语言，请给出相应的 DFA：\n(1) 所有含有连续 $3$ 个 `0` 的串的集合。\n(2) 含有子串 `011` 的串的集合。',
      },
    ],
    strategy:
      '子串匹配 DFA 的统一套路（KMP 自动机直觉）：状态 $q_k$ 记住**当前已读前缀的后缀最多匹配目标子串的前 $k$ 位**；一旦进入终态 $q_m$ 就永远自环锁定；中途失配时回退到能保留的最长有效前缀！',
    solution: [
      {
        label: '(1) 含子串 `000` 的 DFA',
        blocks: [
          {
            type: 'prose',
            text: '状态语义：$q_0$（未连续见 `0`）、$q_1$（刚见 $1$ 个 `0`）、$q_2$（刚见 $2$ 个 `0`）、$q_3$（已见 `000`，吸收终态）。遇 `1` 则连续 `0` 清零回到 $q_0$。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW2 第 2(1) 题：含连续 $3$ 个 `0` 的 DFA',
                alphabet: ['0', '1'],
                viewBox: [640, 210],
                nodes: [
                  { id: 'q0', label: 'q0', x: 100, y: 115, isStart: true, caption: '0个连续0' },
                  { id: 'q1', label: 'q1', x: 255, y: 115, caption: '末尾0' },
                  { id: 'q2', label: 'q2', x: 410, y: 115, caption: '末尾00' },
                  { id: 'q3', label: 'q3', x: 560, y: 115, isAccept: true, caption: '含000' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '1', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '0', curve: -18 },
                  { from: 'q1', to: 'q0', label: '1', curve: -18 },
                  { from: 'q1', to: 'q2', label: '0' },
                  { from: 'q2', to: 'q0', label: '1', curve: 48 },
                  { from: 'q2', to: 'q3', label: '0' },
                  { from: 'q3', to: 'q3', label: '0,1', loopAngle: -90 },
                ],
                presets: [
                  { input: '10010001', note: '含 000，接受' },
                  { input: '00100100', note: '最多连续 2 个 0，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 含子串 `011` 的 DFA',
        blocks: [
          {
            type: 'prose',
            text: '状态语义：$q_0$（匹配空）、$q_1$（末尾匹配 `0`）、$q_2$（末尾匹配 `01`）、$q_3$（已匹配 `011`，吸收终态）。**防错关键**：在 $q_2$（刚读完 `01`）又读入 `0` 时，末尾变成 `010`，它依然以 `0` 结尾，故应回退到 **$q_1$** 而非 $q_0$！',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW2 第 2(2) 题：含子串 `011` 的 DFA',
                alphabet: ['0', '1'],
                viewBox: [640, 210],
                nodes: [
                  { id: 'q0', label: 'q0', x: 100, y: 115, isStart: true, caption: '无匹配' },
                  { id: 'q1', label: 'q1', x: 255, y: 115, caption: '匹配0' },
                  { id: 'q2', label: 'q2', x: 410, y: 115, caption: '匹配01' },
                  { id: 'q3', label: 'q3', x: 560, y: 115, isAccept: true, caption: '含011' },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '1', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '0' },
                  { from: 'q1', to: 'q1', label: '0', loopAngle: -90 },
                  { from: 'q1', to: 'q2', label: '1', curve: -20 },
                  { from: 'q2', to: 'q1', label: '0', curve: -20 },
                  { from: 'q2', to: 'q3', label: '1' },
                  { from: 'q3', to: 'q3', label: '0,1', loopAngle: -90 },
                ],
                presets: [
                  { input: '010110', note: 'q2 遇 0 回 q1 再接 11，接受' },
                  { input: '101010', note: '反复在 q1, q2 往返，拒绝' },
                ],
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hw02-3',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '第 3 题',
    unit: 'unit1',
    lectureId: 'lec02',
    title: '滑动窗口、首尾“或”条件与双模余数三道进阶 DFA 构造',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。针对下列语言，请给出相应的 DFA：\n(1) 任何连续的 $5$ 个符号，至多只包含 $3$ 个 `1` 的串的集合（串长小于 $5$ 时，整个串至多含 $3$ 个 `1`）。\n(2) 以 `01` 开头**或**以 `01` 结尾的串的集合。\n(3) 串中 `0` 的个数被 $5$ 整除，且 `1` 的个数被 $3$ 整除的串的集合。',
      },
    ],
    strategy:
      '三问分别代表 DFA 构造的三大范式：(1) **滑动窗口记忆法**（状态过多时果断用数学五元组定义，记住最近 $4$ 位即可校验任意 $5$ 位窗）；(2) **分支融合法**（先看前 $2$ 位，匹配 `01` 直接吸收入终态，否则切入末尾 `01` 追踪器）；(3) **积自动机网格法**（用二维余数对 $(i, j) \\in \\mathbb{Z}_5 \\times \\mathbb{Z}_3$）。',
    solution: [
      {
        label: '(1) 任意连续 $5$ 个符号至多含 $3$ 个 `1`（数学五元组定义）',
        blocks: [
          {
            type: 'prose',
            text: '每当读入一个新字符 $a$，只要知道**紧邻的前至多 $4$ 个字符 $w$**，就能检查新形成的长度为 $5$ 的窗口 $wa$ 是否超过 $3$ 个 `1`！因此直接令状态为合法的“最近至多 $4$ 位缓冲串”，另加一个死状态 $d$：',
          },
          {
            type: 'math',
            latex: 'Q = \\{w \\in \\{0,1\\}^* \\mid |w| \\le 4,\\; n_1(w) \\le 3\\} \\cup \\{d\\}, \\quad q_0 = \\varepsilon, \\quad F = Q \\setminus \\{d\\}',
          },
          {
            type: 'prose',
            text: '（共 $1+2+4+8+(16-1)=30$ 个接受态 $+$ $1$ 个死状态 $d$，总计 $31$ 态。）转移函数 $\\delta(s, a)$ 定义如下（对任意 $a \\in \\{0,1\\}$）：',
          },
          {
            type: 'math',
            latex: '\\delta(s, a) = \\begin{cases} d, & s = d \\text{ 或 } n_1(sa) > 3 \\\\ sa, & s \\neq d,\\; |s| < 4,\\; n_1(sa) \\le 3 \\\\ \\text{tail}_4(sa), & s \\neq d,\\; |s| = 4,\\; n_1(sa) \\le 3 \\end{cases}',
          },
          {
            type: 'prose',
            text: '其中 $\\text{tail}_4(b_1b_2b_3b_4a) = b_2b_3b_4a$ 表示窗口向右滑动一位。任何违法窗口一旦出现立即永久落入死状态 $d$；反之所有长度 $\\le 5$ 窗口合法则始终停留在 $F$ 中。下面用两个典型样例验证状态轨迹：',
          },
          {
            type: 'table',
            caption: '滑动窗口 DFA 样例运行轨迹验证',
            headers: ['输入串', '状态转移轨迹（附 $5$-窗检验）', '判定结果'],
            rows: [
              [
                '`11101`',
                '$\\varepsilon \\xrightarrow{1} \\texttt{1} \\xrightarrow{1} \\texttt{11} \\xrightarrow{1} \\texttt{111} \\xrightarrow{0} \\texttt{1110} \\xrightarrow{1} d$（窗口 `11101` 含 $n_1 = 4 > 3$）',
                '**拒绝**（落入死态 $d$）',
              ],
              [
                '`111001`',
                '$\\varepsilon \\xrightarrow{1} \\texttt{1} \\xrightarrow{1} \\texttt{11} \\xrightarrow{1} \\texttt{111} \\xrightarrow{0} \\texttt{1110} \\xrightarrow{0} \\texttt{1100}$（窗 `11100` 含 $3$ 个 `1`）$\\xrightarrow{1} \\texttt{1001}$（窗 `11001` 含 $3$ 个 `1`）',
                '**接受**（停于 $\\texttt{1001} \\in F$）',
              ],
            ],
          },
        ],
      },
      {
        label: '(2) 以 `01` 开头或以 `01` 结尾（$6$ 状态最简 DFA）',
        blocks: [
          {
            type: 'prose',
            text: '分两条路：前两位读出 `01` 直接跳进吸收终态 $q_a$；否则用 $q_4$（末尾非 `0`）、$q_5$（末尾为 `0`）、$q_6$（末尾为 `01`，终态）实时跟踪结尾。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW2 第 3(2) 题：以 `01` 开头或结尾的 $6$ 状态 DFA',
                alphabet: ['0', '1'],
                viewBox: [640, 260],
                nodes: [
                  { id: 'q0', label: 'q0', x: 85, y: 125, isStart: true, caption: '初态' },
                  { id: 'q1', label: 'q1', x: 225, y: 65, caption: '首0' },
                  { id: 'qacc', label: 'qa', x: 425, y: 65, isAccept: true, caption: '01开头(吸收)' },
                  { id: 'q4', label: 'q4', x: 225, y: 195, caption: '非01头/尾1' },
                  { id: 'q5', label: 'q5', x: 385, y: 195, caption: '非01头/尾0' },
                  { id: 'q6', label: 'q6', x: 545, y: 195, isAccept: true, caption: '尾01' },
                ],
                edges: [
                  { from: 'q0', to: 'q1', label: '0' },
                  { from: 'q0', to: 'q4', label: '1' },
                  { from: 'q1', to: 'qacc', label: '1' },
                  { from: 'q1', to: 'q5', label: '0' },
                  { from: 'qacc', to: 'qacc', label: '0,1', loopAngle: -90 },
                  { from: 'q4', to: 'q4', label: '1', loopAngle: 90 },
                  { from: 'q4', to: 'q5', label: '0' },
                  { from: 'q5', to: 'q5', label: '0', loopAngle: 90 },
                  { from: 'q5', to: 'q6', label: '1', curve: -18 },
                  { from: 'q6', to: 'q5', label: '0', curve: -18 },
                  { from: 'q6', to: 'q4', label: '1', curve: 45 },
                ],
                presets: [
                  { input: '01000', note: '01 开头，接受' },
                  { input: '11001', note: '01 结尾，接受' },
                  { input: '0010', note: '既非 01 头也非 01 尾，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(3) `0` 的个数被 $5$ 整除且 `1` 的个数被 $3$ 整除（$15$ 状态积自动机）',
        blocks: [
          {
            type: 'prose',
            text: '同时维护模 $5$ 余数 $i = n_0(w) \\bmod 5$ 与模 $3$ 余数 $j = n_1(w) \\bmod 3$，给出规范数学五元组 $M = (Q, \\Sigma, \\delta, q_0, F)$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} Q &= \\{(i, j) \\mid i \\in \\{0,1,2,3,4\\},\\; j \\in \\{0,1,2\\}\\}, \\quad \\Sigma = \\{0, 1\\} \\\\ q_0 &= (0, 0), \\qquad F = \\{(0, 0)\\} \\\\ \\delta((i, j), 0) &= ((i+1) \\bmod 5,\\; j), \\qquad \\delta((i, j), 1) = (i,\\; (j+1) \\bmod 3) \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**几何直觉（$5 \\times 3$ 环面网格 / 笛卡尔积自动机）**：把 $15$ 个状态排成 $3$ 行 $5$ 列的环形网格——每读一个 `0` 就**水平右移一格**（第 $4$ 列右移回绕至第 $0$ 列），每读一个 `1` 就**垂直下移一格**（第 $2$ 行下移回绕至第 $0$ 行）。横纵两维计数器完全正交独立，这正是识别 $L_1 = \\{w \\mid 5 \\mid n_0(w)\\}$ 的 $5$ 态环与识别 $L_2 = \\{w \\mid 3 \\mid n_1(w)\\}$ 的 $3$ 态环之**交运算积自动机** $M_1 \\times M_2$！\n例如对串 `01001010`（含 $5$ 个 `0`、$3$ 个 `1`）：$(0,0) \\xrightarrow{0} (1,0) \\xrightarrow{1} (1,1) \\xrightarrow{00} (3,1) \\xrightarrow{1} (3,2) \\xrightarrow{0} (4,2) \\xrightarrow{1} (4,0) \\xrightarrow{0} (0,0) \\in F$，恰好绕横环 $1$ 圈、纵环 $1$ 圈回到原点接受！',
          },
        ],
      },
    ],
  },
  {
    id: 'hw02-4',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '第 4 题',
    unit: 'unit1',
    lectureId: 'lec02',
    title: '读表刻画 DFA 语言并用归纳法严格证明正确性',
    tags: ['归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '给定 DFA 状态转移表如下：(1) 非形式化描述它接受的语言；(2) 用数学归纳法证明你的描述是正确的。',
      },
      {
        type: 'table',
        headers: ['状态', '输入 `0`', '输入 `1`'],
        rows: [
          ['$\\to A$', '$A$', '$B$'],
          ['$* B$', '$B$', '$A$'],
        ],
      },
    ],
    strategy:
      '证明 DFA 接受某语言的铁律：**建立覆盖所有状态的加强归纳假设**（同时断言哪些串到达 $A$、哪些串到达 $B$），对串长 $|w|$ 归纳，归纳步按最后一个字符 `0`/`1` 分情况核对转移表即可！',
    solution: [
      {
        label: '(1) 语言描述与状态图可视化',
        blocks: [
          {
            type: 'prose',
            text: '该 DFA 接受的语言是 $\\{0, 1\\}^*$ 上**所有包含奇数个 `1` 的字符串集合**：$L = \\{w \\in \\{0,1\\}^* \\mid n_1(w) \\text{ 为奇数}\\}$。（注：这恰是第一次作业第 2 题中奇偶校验同态 $f(w) = n_1(w) \\bmod 2$ 对应的原像 $f^{-1}(1)$！）',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW2 第 4 题：识别含奇数个 `1` 的 $2$ 状态奇偶 DFA（$A \\leftrightarrow B$）',
                alphabet: ['0', '1'],
                viewBox: [520, 195],
                nodes: [
                  { id: 'A', label: 'A', x: 160, y: 110, isStart: true, caption: '偶数个 1' },
                  { id: 'B', label: 'B', x: 360, y: 110, isAccept: true, caption: '奇数个 1' },
                ],
                edges: [
                  { from: 'A', to: 'A', label: '0', loopAngle: -90 },
                  { from: 'A', to: 'B', label: '1', curve: -24 },
                  { from: 'B', to: 'B', label: '0', loopAngle: -90 },
                  { from: 'B', to: 'A', label: '1', curve: -24 },
                ],
                presets: [
                  { input: '0100', note: '含 1 个 1（奇数），接受' },
                  { input: '10110', note: '含 3 个 1（奇数），接受' },
                  { input: '1001', note: '含 2 个 1（偶数），拒绝' },
                  { input: '', note: '空串含 0 个 1（偶数），拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 加强归纳证明',
        blocks: [
          {
            type: 'prose',
            text: '对串长 $|w| \\ge 0$ 归纳证明覆盖全部状态的更强命题 $P(w)$：\n- $\\delta^*(A, w) = A \\iff n_1(w)$ 为偶数；\n- $\\delta^*(A, w) = B \\iff n_1(w)$ 为奇数。',
          },
          {
            type: 'list',
            items: [
              '**归纳基础（$|w|=0$，即 $w=\\varepsilon$）**：$n_1(\\varepsilon) = 0$ 为偶数，且 $\\delta^*(A, \\varepsilon) = A$，两项等价式同时成立。',
              '**归纳假设**：设对所有长度为 $k$（$k \\ge 0$）的串 $u$，$P(u)$ 成立。',
              '**归纳步骤（$|w|=k+1$）**：写 $w = ua$（$|u|=k,\\; a \\in \\{0,1\\}$），按 $a$ 分类：\n  - 若 $a = 0$：$n_1(u0) = n_1(u)$ 奇偶不变；查表 $\\delta(A,0)=A,\\; \\delta(B,0)=B$ 状态亦不变。由归纳假设，$\\delta^*(A, u0) = \\delta(\\delta^*(A, u), 0) = A \\iff \\delta^*(A, u) = A \\iff n_1(u)$ 偶 $\\iff n_1(u0)$ 偶（进而 $= B \\iff n_1(u0)$ 奇）。\n  - 若 $a = 1$：$n_1(u1) = n_1(u)+1$ 奇偶翻转；查表 $\\delta(A,1)=B,\\; \\delta(B,1)=A$ 状态同步翻转。由归纳假设，$\\delta^*(A, u1) = \\delta(\\delta^*(A, u), 1) = B \\iff \\delta^*(A, u) = A \\iff n_1(u)$ 偶 $\\iff n_1(u1)$ 奇（进而 $= A \\iff n_1(u1)$ 偶）。',
            ],
          },
          {
            type: 'prose',
            text: '由数学归纳法原理，$P(w)$ 对一切 $w \\in \\{0,1\\}^*$ 成立。因为唯一终态为 $B$，故 $w \\in L(M) \\iff \\delta^*(A, w) = B \\iff n_1(w)$ 为奇数。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw02-b3',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '思考题 3',
    isBonus: true,
    unit: 'unit1',
    lectureId: 'lec02',
    title: '证明 $\\{w \\in \\{0,1\\}^* \\mid w \\text{ 中 } 0, 1 \\text{ 个数奇偶性相同}\\}$ 是正则语言',
    tags: ['自动机构造', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\},\\; L = \\{w \\in \\Sigma^* \\mid w \\text{ 中 } 0, 1 \\text{ 个数的奇偶性相同}\\}$。求证 $L$ 是正则语言。',
      },
    ],
    strategy:
      '既可以直接用 $4$ 状态奇偶网格 DFA（记 `0` 和 `1` 各自的奇偶），更可以一眼看穿代数等价：**`0` 与 `1` 个数奇偶相同 $\\iff n_0(w) + n_1(w) = |w|$ 为偶数**——只需 $2$ 个状态即可构造出等价最简 DFA！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '对任意二进制串 $w \\in \\{0,1\\}^*$，有 $|w| = n_0(w) + n_1(w)$。两整数奇偶性相同当且仅当它们的和为偶数，因此 $L = \\{w \\in \\{0,1\\}^* \\mid |w| \\text{ 为偶数}\\}$。（若按常规思路先建 $4$ 态积自动机 $\\{(e,e), (e,o), (o,e), (o,o)\\}$、终态 $\\{(e,e), (o,o)\\}$，最小化后亦恰坍缩为 $q_e = \\{(e,e),(o,o)\\}$ 与 $q_o = \\{(e,o),(o,e)\\}$ 两个等价类！）构造如下 $2$ 状态 DFA $M = (\\{q_e, q_o\\}, \\{0,1\\}, \\delta, q_e, \\{q_e\\})$：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'HW2 思考题 3：识别 `0`、`1` 奇偶相同（即偶数长度串）的 $2$ 状态 DFA',
                alphabet: ['0', '1'],
                viewBox: [480, 170],
                nodes: [
                  { id: 'qe', label: 'qe', x: 150, y: 85, isStart: true, isAccept: true, caption: '偶数长' },
                  { id: 'qo', label: 'qo', x: 340, y: 85, caption: '奇数长' },
                ],
                edges: [
                  { from: 'qe', to: 'qo', label: '0,1', curve: -24 },
                  { from: 'qo', to: 'qe', label: '0,1', curve: -24 },
                ],
                presets: [
                  { input: '0110', note: '2 个 0, 2 个 1，接受' },
                  { input: '010', note: '2 个 0, 1 个 1，拒绝' },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '每读一个字符状态在 $q_e, q_o$ 间切换一次，易对串长 $|w|$ 归纳得 $\\delta^*(q_e, w) = q_e \\iff |w|$ 为偶数。因存在识别 $L$ 的 DFA，故 $L$ 为正则语言。$\\square$',
          },
        ],
      },
    ],
  },
]
