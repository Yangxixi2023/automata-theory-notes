import { Problem } from '../../types'

export const BONUS_PROBLEMS_UNIT1: Problem[] = [
  {
    id: 'hw02-b1',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 2.2.5 (b)',
    unit: 'unit1',
    lectureId: 'lec02',
    title: '倒数第 $10$ 个符号是 `1` 的二进制串 DFA（状态爆炸经典）',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 2.2.5 (b)】给出接受字母表 $\\{0, 1\\}$ 上“所有倒数第 $10$ 个符号是 `1` 的串”的 DFA。',
      },
    ],
    strategy:
      'DFA 无法预知串何时结束，被迫随时记住**最近读入的 $10$ 个符号**（共 $2^{10} = 1024$ 个满窗状态）；状态数过多时采用数学五元组滑动窗口法精确定义（对比 NFA 只需 $11$ 个状态，这是 NFA $\\to$ DFA 指数爆炸的教科书级见证！）。',
    solution: [
      {
        label: '1. 滑动窗口 DFA 五元组构造',
        blocks: [
          {
            type: 'prose',
            text: '令状态记录当前已读入的**最近至多 $10$ 位字符**（窗口滑移更新），初态为 $\\varepsilon$，凡长度恰好为 $10$ 且**最左位为 `1`** 的状态都是终态：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} Q &= \\{w \\in \\{0, 1\\}^* \\mid |w| \\le 10\\}, \\quad q_0 = \\varepsilon, \\quad F = \\{1u \\mid u \\in \\{0, 1\\}^9\\} \\\\ \\delta(w, a) &= \\begin{cases} wa, & |w| < 10 \\\\ \\text{tail}_{10}(wa), & |w| = 10 \\end{cases} \\qquad (\\forall a \\in \\{0, 1\\}) \\end{aligned}',
          },
          {
            type: 'prose',
            text: '其中 $\\text{tail}_{10}(b_1 b_2 \\cdots b_{10} a) = b_2 \\cdots b_{10} a$。若提前用前导 `0` 将窗口填满（令 $Q = \\{0,1\\}^{10},\\; q_0 = 0^{10}$），则状态集精简为恰好 $2^{10} = 1024$ 个定长状态，其行为完全等价（任何长度 $< 10$ 的串最左位必是补齐的前导 `0`，自动拒绝）。',
          },
        ],
      },
      {
        label: '2. 为什么 $1024$ 态已是绝对下界（Myhill-Nerode 极小性洞察）',
        blocks: [
          {
            type: 'prose',
            text: '任取两个不同的 $10$ 位串 $u, v \\in \\{0,1\\}^{10}$，它们必在某个位置 $k \\in \\{1, \\dots, 10\\}$（从左数第 $k$ 位）不同。在两者后拼接同一后缀 $z = 0^{k-1}$，则 $uz$ 与 $vz$ 的**倒数第 $10$ 位**恰好分别是 $u[k]$ 与 $v[k]$，从而一者被接受、一者被拒绝！因此这 $2^{10} = 1024$ 个前缀两两可区分，**任何识别该语言的 DFA 至少需要 $1024$ 个状态**（而对应的 NFA 仅需 $11$ 态！）。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw02-b2',
    hwNumber: 2,
    hwTitle: '第二次作业 · 确定有限自动机 (DFA)',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 2.2.6',
    unit: 'unit1',
    lectureId: 'lec02',
    title: '正序与倒序解释为二进制整数被 $5$ 整除的 DFA',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 2.2.6】给出接受字母表 $\\{0, 1\\}$ 上下列语言的 DFA：\n(a) 所有以 `1` 开头，当解释成二进制整数时是 $5$ 的倍数的串（如 `101, 1010, 1111` 属于，而 `0, 100, 111` 不属于）。\n(b) 所有**倒过来**解释成二进制整数时被 $5$ 整除的串（如 `0, 10011, 1001100, 0101` 属于）。',
      },
    ],
    strategy:
      '(a) 经典模 $5$ 余数递推 $r \\mapsto (2r + b) \\bmod 5$，额外加初态与死态强制首字符为 `1`；(b) **数论逆元绝技**：因为 $\\gcd(2, 5) = 1$，$2^{-1} \\equiv 3 \\pmod 5$，将正序 $5$ 态模 $5$ 图的所有边**直接反向**（转移变为 $t \\mapsto 3(t - b) \\bmod 5$），竟然仍是一台确定 DFA！',
    solution: [
      {
        label: '(a) 以 `1` 开头且正序二进制被 $5$ 整除（$7$ 状态 DFA）',
        blocks: [
          {
            type: 'prose',
            text: '状态 $q_0, q_1, q_2, q_3, q_4$ 记录已读二进制串模 $5$ 的余数（每读一位 $b \\in \\{0, 1\\}$，原值左移加 $b$，即 $N \\mapsto 2N + b$）。另设非终态初态 $s$（首字符为 `1` 进 $q_1$，首字符为 `0` 进死状态 $d$），唯一终态为 $q_0$：',
          },
          {
            type: 'math',
            latex: '\\delta(s, 1) = q_1,\\; \\delta(s, 0) = d,\\; \\delta(d, a) = d; \\qquad \\delta(q_r, b) = q_{(2r + b) \\bmod 5}\\; (r \\in \\{0,1,2,3,4\\},\\; b \\in \\{0,1\\})',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'Ex. 2.2.6 (a)：以 `1` 开头且二进制被 $5$ 整除的 $7$ 状态 DFA',
                alphabet: ['0', '1'],
                viewBox: [700, 320],
                nodes: [
                  { id: 's', label: 's', x: 80, y: 155, isStart: true, caption: '初态(须首1)' },
                  { id: 'd', label: 'd', x: 145, y: 260, caption: '首0死态' },
                  { id: 'q1', label: 'q1', x: 240, y: 155, caption: '余1' },
                  { id: 'q0', label: 'q0', x: 385, y: 85, isAccept: true, caption: '余0' },
                  { id: 'q2', label: 'q2', x: 530, y: 85, caption: '余2' },
                  { id: 'q3', label: 'q3', x: 385, y: 235, caption: '余3' },
                  { id: 'q4', label: 'q4', x: 590, y: 235, caption: '余4' },
                ],
                edges: [
                  { from: 's', to: 'q1', label: '1' },
                  { from: 's', to: 'd', label: '0' },
                  { from: 'd', to: 'd', label: '0,1', loopAngle: 180 },
                  { from: 'q0', to: 'q0', label: '0', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '1' },
                  { from: 'q1', to: 'q2', label: '0', curve: 26 },
                  { from: 'q1', to: 'q3', label: '1', curve: -20 },
                  { from: 'q2', to: 'q0', label: '1' },
                  { from: 'q2', to: 'q4', label: '0' },
                  { from: 'q3', to: 'q1', label: '0', curve: -20 },
                  { from: 'q3', to: 'q2', label: '1' },
                  { from: 'q4', to: 'q3', label: '0' },
                  { from: 'q4', to: 'q4', label: '1', loopAngle: 0 },
                ],
                presets: [
                  { input: '101', note: '101₂ = 5，接受' },
                  { input: '1010', note: '1010₂ = 10，接受' },
                  { input: '1111', note: '1111₂ = 15，接受' },
                  { input: '0101', note: '以 0 开头进死态 d，拒绝' },
                  { input: '111', note: '111₂ = 7 ≡ 2 (mod 5)，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(b) 倒序解释为二进制被 $5$ 整除（$6$ 状态极简逆图 DFA）',
        blocks: [
          {
            type: 'prose',
            text: '在正序模 $5$ 自动机 $M_5$ 中，唯一初态和终态都是 $q_0$，且固定输入 $b \\in \\{0,1\\}$ 时映射 $r \\mapsto (2r+b) \\bmod 5$ 是 $\\mathbb{Z}_5$ 上的**双射**！将 $M_5$ 所有边反向，其转移自动保持确定性：$t \\xrightarrow{b} 3(t - b) \\bmod 5$（因 $2 \\times 3 \\equiv 1 \\pmod 5$）！\n**不变量证明**：读完 $w = b_0 b_1 \\cdots b_{k-1}$（倒序值 $N_{\\text{rev}}(w) = \\sum_{j=0}^{k-1} b_j 2^j$）处于状态 $r_t$ 当且仅当满足 $N_{\\text{rev}}(w) + 2^k t \\equiv 0 \\pmod 5$。读入新位 $b_k$ 后，为使 $N_{\\text{rev}}(w) + b_k 2^k + 2^{k+1} t\' \\equiv 0 \\pmod 5$，代入 $N_{\\text{rev}}(w) \\equiv -2^k t$ 得 $2t\' \\equiv t - b_k \\pmod 5 \\iff t\' \\equiv 3(t - b_k) \\pmod 5$！从而 $5 \\mid N_{\\text{rev}}(w) \\iff t = 0$。为排除空串 $\\varepsilon$，将初态单独拆为非终态 $s$（出边同 $r_0$），终态集 $F = \\{r_0\\}$：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: 'Ex. 2.2.6 (b)：倒序二进制模 $5$ 的 $6$ 状态 DFA（试输 `10011` 或 `0101`）',
                alphabet: ['0', '1'],
                viewBox: [640, 260],
                nodes: [
                  { id: 's', label: 's', x: 75, y: 130, isStart: true, caption: '初态(拒ε)' },
                  { id: 'r0', label: 'r0', x: 205, y: 130, isAccept: true },
                  { id: 'r2', label: 'r2', x: 350, y: 55 },
                  { id: 'r1', label: 'r1', x: 520, y: 55 },
                  { id: 'r3', label: 'r3', x: 520, y: 205 },
                  { id: 'r4', label: 'r4', x: 350, y: 205 },
                ],
                edges: [
                  { from: 's', to: 'r0', label: '0' },
                  { from: 's', to: 'r2', label: '1', curve: -28 },
                  { from: 'r0', to: 'r0', label: '0', loopAngle: 90 },
                  { from: 'r0', to: 'r2', label: '1' },
                  { from: 'r2', to: 'r1', label: '0', curve: -18 },
                  { from: 'r2', to: 'r3', label: '1' },
                  { from: 'r1', to: 'r3', label: '0', curve: -18 },
                  { from: 'r1', to: 'r0', label: '1', curve: -20 },
                  { from: 'r3', to: 'r4', label: '0' },
                  { from: 'r3', to: 'r1', label: '1', curve: -18 },
                  { from: 'r4', to: 'r2', label: '0', curve: 18 },
                  { from: 'r4', to: 'r4', label: '1', loopAngle: 90 },
                ],
                presets: [
                  { input: '10011', note: '倒序 11001₂ = 25，接受' },
                  { input: '0101', note: '倒序 1010₂ = 10，接受' },
                  { input: '0', note: '倒序 0 = 0，接受' },
                  { input: '11', note: '倒序 11₂ = 3，拒绝' },
                ],
              },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'hw03-b1',
    hwNumber: 3,
    hwTitle: '第三次作业 · 非确定有限自动机 (NFA)',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 2.5.3 (b), (c)',
    unit: 'unit1',
    lectureId: 'lec03',
    title: '利用 $\\varepsilon$-转移设计 $(01)^+ \\cup (010)^+$ 与“后 $10$ 位含 `1`”的 $\\varepsilon$-NFA',
    tags: ['自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 2.5.3 (b), (c)】利用 $\\varepsilon$-转移简化设计以下语言的 $\\varepsilon$-NFA：\n(b) `01` 重复一次或多次，或 `010` 重复一次或多次构成的串集合（即 $(01)^+ \\cup (010)^+$）；\n(c) 最后 $10$ 个位置上至少有一个 `1` 的 `0`/`1` 串集合。',
      },
    ],
    strategy:
      '(b) 初态用两条 $\\varepsilon$-边分叉到两条正闭包链，每条链尾拉 $\\varepsilon$-回边构成正闭包（也是第 $5$ 讲例题 4）；(c) 先自环跳过前缀，猜某个 `1` 落在最后 $10$ 位内，后面用 $9$ 步**带 $\\varepsilon$ 短路**的链条允许只走 $0 \\sim 9$ 步就到终态！',
    solution: [
      {
        label: '(b) $(01)^+ \\cup (010)^+$ 的 $8$ 状态 $\\varepsilon$-NFA',
        blocks: [
          {
            type: 'prose',
            text: '从初态 $q_0$ 经两条 $\\varepsilon$-边分别进入识别 $(01)^+$ 的上支链与识别 $(010)^+$ 的下支链；两支链必须至少读完一轮后再由回边 $a_3 \\xrightarrow{\\varepsilon} a_1$、$b_4 \\xrightarrow{\\varepsilon} b_1$ 任意重复（故天然排除空串 $\\varepsilon$ 且禁止两分支交叉混拼！）：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'enfa',
                title: 'Ex. 2.5.3 (b)：$(01)^+ \\cup (010)^+$ 的 $\\varepsilon$-NFA',
                alphabet: ['0', '1'],
                viewBox: [640, 230],
                nodes: [
                  { id: 'q0', label: 'q0', x: 75, y: 115, isStart: true },
                  { id: 'a1', label: 'a1', x: 205, y: 60 },
                  { id: 'a2', label: 'a2', x: 350, y: 60 },
                  { id: 'a3', label: 'a3', x: 495, y: 60, isAccept: true },
                  { id: 'b1', label: 'b1', x: 205, y: 175 },
                  { id: 'b2', label: 'b2', x: 330, y: 175 },
                  { id: 'b3', label: 'b3', x: 455, y: 175 },
                  { id: 'b4', label: 'b4', x: 580, y: 175, isAccept: true },
                ],
                edges: [
                  { from: 'q0', to: 'a1', label: 'ε' },
                  { from: 'a1', to: 'a2', label: '0' },
                  { from: 'a2', to: 'a3', label: '1' },
                  { from: 'a3', to: 'a1', label: 'ε', curve: -42 },
                  { from: 'q0', to: 'b1', label: 'ε' },
                  { from: 'b1', to: 'b2', label: '0' },
                  { from: 'b2', to: 'b3', label: '1' },
                  { from: 'b3', to: 'b4', label: '0' },
                  { from: 'b4', to: 'b1', label: 'ε', curve: 45 },
                ],
                presets: [
                  { input: '0101', note: '(01)²，接受' },
                  { input: '010010', note: '(010)²，接受' },
                  { input: '01010', note: '混合拼接，拒绝' },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(c) 最后 $10$ 位至少有一个 `1`（仅 $11$ 状态 $\\varepsilon$-NFA）',
        blocks: [
          {
            type: 'prose',
            text: '构造 $11$ 状态 $\\varepsilon$-NFA $N = (\\{q_0, q_1, \\dots, q_{10}\\},\\; \\{0, 1\\},\\; \\delta,\\; q_0,\\; \\{q_{10}\\})$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\delta(q_0, 0) &= \\{q_0\\}, \\qquad \\delta(q_0, 1) = \\{q_0, q_1\\} \\\\ \\delta(q_k, 0) &= \\delta(q_k, 1) = \\delta(q_k, \\varepsilon) = \\{q_{k+1}\\} && (1 \\le k \\le 9) \\\\ \\delta(q_{10}, a) &= \\emptyset && (a \\in \\{0, 1, \\varepsilon\\}) \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**正确性证明**：从 $q_1$ 到 $q_{10}$ 共有 $9$ 条串联弧，每步可选消费 `0`、`1` 或走 $\\varepsilon$（不消费字符），因此 $q_1 \\leadsto q_{10}$ 可精确读入**任意长度在 $0 \\sim 9$ 之间的后缀 $v$**（取 $|v|$ 步实字符弧与 $9 - |v|$ 步 $\\varepsilon$-弧）。故串 $w$ 被 $N$ 接受 $\\iff w$ 可分解为 $u \\cdot 1 \\cdot v$ 且 $0 \\le |v| \\le 9 \\iff w$ 的最后 $10$ 个位置中至少有一个 `1`。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw04-b1',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 3.1.3 (b), (c)',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '前缀差值受限的平衡串与双模余数语言的正则表示',
    tags: ['正则表示'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 3.1.3 (b), (c)】写出表示下列语言的正则表示：\n(b) `0` 与 `1` 个数相同，且在任何前缀中 `0` 不比 `1` 多 $2$ 个、`1` 也不比 `0` 多 $2$ 个（即 $|n_0 - n_1| \\le 1$）的所有串；\n(c) `0` 的个数被 $5$ 整除且 `1` 的个数为偶数的所有 `0`/`1` 串。',
      },
    ],
    strategy:
      '(b) 画一下前缀高度轨迹就会笑出声：高度只能在 $\\{-1, 0, +1\\}$ 间跳动，每两步必须回到 $0$，直接是 $(01 + 10)^*$！(c) 把每块 $1^*0$ 按 `1` 的奇偶性分为两种原子 $e, o$，分层倍增拼出 $5$ 个 `0` 的奇偶块 $E_5, O_5$，再写 $2$ 态奇偶状态机的正则表示，极简且绝不爆炸！',
    solution: [
      {
        label: '(b) 每前缀 $|n_0 - n_1| \\le 1$ 且总平衡',
        blocks: [
          {
            type: 'prose',
            text: '记前缀 $u$ 的高度为 $h(u) = n_0(u) - n_1(u)$。从 $h(\\varepsilon) = 0$ 出发：第 $1$ 个字符使高度变为 $+1$（读 `0`）或 $-1$（读 `1`）；为了不让高度触及 $\\pm 2$，第 $2$ 个字符**必须**与之相反使高度归零！因此每相邻两位必为 `01` 或 `10`，且由全串平衡 $h(w) = 0$ 知串长必为偶数：',
          },
          {
            type: 'math',
            latex: '(01 + 10)^*',
          },
          {
            type: 'prose',
            text: '**双向验证**：① 任意 $w \\in L((01+10)^*)$ 在每对 `01`/`10` 结束后高度为 $0$，中间位高度为 $\\pm 1$，故满足 $|n_0 - n_1| \\le 1$ 且总平衡；② 反之对任意合法非空串 $w$，其前两位只能是 `01` 或 `10`，删去前两位后剩余后缀仍从高度 $0$ 开始且全程 $|h| \\le 1$、终高为 $0$，按长度归纳即得 $w \\in L((01+10)^*)$。',
          },
        ],
      },
      {
        label: '(c) `0` 的个数被 $5$ 整除且 `1` 的个数为偶数',
        blocks: [
          {
            type: 'prose',
            text: '将每个 `0` 与其紧邻左侧的一段 $1^*$ 绑定为一个原子，按含 `1` 的奇偶性拆为两个互斥原子：$e = (11)^* 0$（偶个 `1` $+$ 一 `0`）、$o = 1(11)^* 0$（奇个 `1` $+$ 一 `0`）。逐层倍增合成恰好含 $5$ 个 `0`、且含偶/奇个 `1` 的块 $E_5, O_5$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} E_2 &= ee + oo, & O_2 &= eo + oe \\\\ E_4 &= E_2 E_2 + O_2 O_2, & O_4 &= E_2 O_2 + O_2 E_2 \\\\ E_5 &= E_4 e + O_4 o, & O_5 &= E_4 o + O_4 e \\end{aligned}',
          },
          {
            type: 'prose',
            text: '于是任何 `0` 个数为 $5$ 的倍数的串，都唯一分解为“若干 $E_5, O_5$ 块”接上“末尾一段 $1^*$”。在字母表 $\\{E_5, O_5\\}$ 上用 $2$ 状态奇偶自动机：若前面含**偶数个 $O_5$**（即 $(E_5 + O_5 E_5^* O_5)^*$），则尾部须接偶数个 `1`（$(11)^*$）；若含**奇数个 $O_5$**（即 $(E_5 + O_5 E_5^* O_5)^* O_5 E_5^*$），则尾部须接奇数个 `1`（$1(11)^*$）。提取公因式得：',
          },
          {
            type: 'math',
            latex: '(E_5 + O_5 E_5^* O_5)^* \\Big( (11)^* + O_5 E_5^* 1(11)^* \\Big)',
          },
        ],
      },
    ],
  },
  {
    id: 'hw04-b2',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 3.1.5',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '克林闭包 $L^*$ 为有限集的两个唯一语言',
    tags: ['语言运算', '正则表示'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 3.1.5】$\\emptyset$ 是其克林闭包 $L^*$ 为有穷集的两个语言之一。另一个语言是什么？请说明理由。',
      },
    ],
    strategy:
      '只要语言 $L$ 里混进了哪怕一个非空串 $w$（$|w| \\ge 1$），它的全部幂 $w^0, w^1, w^2, \\dots$ 长度严格递增，立刻让 $L^*$ 无穷大！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**结论**：另一个语言是仅含空串的单元素语言 **$\\{\\varepsilon\\}$**。',
          },
          {
            type: 'list',
            items: [
              '**充分性验证**：$\\emptyset^* = \\{\\varepsilon\\}$ 且 $\\{\\varepsilon\\}^* = \\bigcup_{k=0}^{\\infty} \\{\\varepsilon\\}^k = \\{\\varepsilon\\}$，两者的克林闭包均仅含 $1$ 个元素，是有穷集。',
              '**唯一性证明（反证法）**：若 $L \\neq \\emptyset$ 且 $L \\neq \\{\\varepsilon\\}$，则 $L$ 中必存在至少一个非空字符串 $w \\in L$（$|w| \\ge 1$）。此时对一切整数 $k \\ge 0$ 均有 $w^k \\in L^k \\subseteq L^*$，而 $|w^k| = k|w|$ 随 $k$ 严格递增，故 $w^0, w^1, w^2, \\dots$ 两两不同，从而 $L^*$ 必为无穷集。',
            ],
          },
          {
            type: 'prose',
            text: '因此，仅有 $\\emptyset$ 与 $\\{\\varepsilon\\}$ 两个语言的克林闭包是有限集。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw04-b3',
    hwNumber: 4,
    hwTitle: '第四次作业 · 正则表示与 FA→RE 转换',
    numberLabel: '思考题 3',
    isBonus: true,
    textbookRef: 'Ex. 3.2.6',
    unit: 'unit1',
    lectureId: 'lec04',
    title: '对单终态 $\\varepsilon$-NFA 添加四类 $\\varepsilon$-边后的语言变换',
    tags: ['封闭性与CYK', '等价转换'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 3.2.6】设 $A = (Q, \\Sigma, \\delta, q_0, \\{q_f\\})$ 是 $\\varepsilon$-NFA，既无进入 $q_0$ 的边也无离开 $q_f$ 的边，记 $L = L(A)$。用 $L$ 描述以下四种修改后自动机接受的语言：\n(a) 加边 $q_f \\xrightarrow{\\varepsilon} q_0$；\n(b) 从 $q_0$ 向所有从 $q_0$ 可达的状态加 $\\varepsilon$-边；\n(c) 从所有能到达 $q_f$ 的状态向 $q_f$ 加 $\\varepsilon$-边；\n(d) 同时执行 (b) 和 (c)。',
      },
    ],
    strategy:
      '抓住“无入 $q_0$、无出 $q_f$”的干净边界条件：每条原接受路径 $q_0 \\xrightarrow{u} p \\xrightarrow{v} r \\xrightarrow{w} q_f$ 对应 $uvw \\in L$，添加 $\\varepsilon$-捷径就是跳过前缀 $u$、跳过后缀 $w$ 或循环回到起点！',
    solution: [
      {
        blocks: [
          {
            type: 'table',
            caption: '四类 $\\varepsilon$-边修改对接受语言的精确变换',
            headers: ['修改方式', '新接受的语言', '路径分解直觉'],
            rows: [
              [
                '(a) 加 $q_f \\xrightarrow{\\varepsilon} q_0$',
                '**$L^+$**（正闭包 $\\bigcup_{k=1}^{\\infty} L^k$）',
                '因无入 $q_0$、无出 $q_f$ 的原边，任意新接受路径按经过新回边 $q_f \\xrightarrow{\\varepsilon} q_0$ 的次数 $k-1\\;(k\\ge 1)$ 唯一拆为 $k$ 段原接受路径之串联，对应 $w_1 \\cdots w_k \\in L^k$；不会凭空新增 $\\varepsilon$。',
              ],
              [
                '(b) $q_0 \\xrightarrow{\\varepsilon}$ 所有 $q_0$-可达态',
                '**$\\text{Suffix}(L) = \\{v \\mid \\exists u,\\; uv \\in L\\}$**',
                '借新 $\\varepsilon$-边跳过任意一段 $q_0 \\xrightarrow{u} p$，再沿原路径 $p \\xrightarrow{v} q_f$ 读完后缀 $v$。',
              ],
              [
                '(c) 所有能达 $q_f$ 的态 $\\xrightarrow{\\varepsilon} q_f$',
                '**$\\text{Prefix}(L) = \\{u \\mid \\exists v,\\; uv \\in L\\}$**',
                '沿原路径 $q_0 \\xrightarrow{u} r$ 读完前缀 $u$ 后，借新 $\\varepsilon$-边直接跃至 $q_f$ 跳过后缀 $r \\xrightarrow{v} q_f$。',
              ],
              [
                '(d) 同时做 (b) 和 (c)',
                '**$\\text{Substr}(L) = \\{v \\mid \\exists u, w,\\; uvw \\in L\\}$**',
                '先 $\\varepsilon$-跳进某有效路径的中间态 $p$（省前缀 $u$），读一段 $v$ 至 $r$，再 $\\varepsilon$-跳至 $q_f$（省后缀 $w$）；恰取遍 $L$ 的全部子串！',
              ],
            ],
          },
          {
            type: 'prose',
            text: '**边界情况核验**：\n- 当 $L = \\emptyset$ 时，$q_0$ 无法到达 $q_f$，因此不存在任何既从 $q_0$ 可达又能到达 $q_f$ 的中间状态；此时 (a)(b)(c)(d) 产生的新语言均严格为 $\\emptyset$，与 $\\emptyset^+ = \\text{Suffix}(\\emptyset) = \\text{Prefix}(\\emptyset) = \\text{Substr}(\\emptyset) = \\emptyset$ 完全吻合！\n- 当 $L \\neq \\emptyset$ 时，$q_f$ 本身从 $q_0$ 可达且 $q_0$ 本身能到达 $q_f$，故 (b)(c)(d) 均会添加捷径 $q_0 \\xrightarrow{\\varepsilon} q_f$ 使 $\\varepsilon$ 被接受（这与 $\\varepsilon$ 是任何非空语言 $L$ 的前缀、后缀及子串完全一致）。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw06-b1',
    hwNumber: 6,
    hwTitle: '第六次作业 · 非正则证明、DFA 最小化与 Moore 机',
    numberLabel: '思考题 1',
    isBonus: true,
    textbookRef: 'Ex. 4.1.2 (c)',
    unit: 'unit1',
    lectureId: 'lec06',
    title: '证明 $\\{0^n \\mid n \\text{ 是 } 2 \\text{ 的幂}\\}$ 不是正则语言',
    tags: ['泵引理与非正则/非CFL', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 4.1.2 (c)】证明语言 $L = \\{0^{2^k} \\mid k \\ge 0\\}$ 不是正则语言。',
      },
    ],
    strategy:
      '一元超线性增长语言（如 $2^k, k!, k^2$）的泵引理万能模板：**向上泵一次（$i=2$），把新长度严丝合缝夹在两个相邻合法长度之间**！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '反设 $L$ 是正则语言，设其泵常数为 $m \\ge 1$。选取字符串 $w = 0^{2^m} \\in L$（由 $2^m > m$ 知 $|w| = 2^m \\ge m$）。由泵引理，$w$ 存在拆分 $w = xyz$ 满足 $|xy| \\le m$、$|y| \\ge 1$，且对一切 $i \\ge 0$ 有 $xy^i z \\in L$。\n因 $w$ 全由 `0` 组成，记 $y = 0^j$，则 $1 \\le j \\le m$。取 $i = 2$，考察 $xy^2 z = 0^{2^m + j}$ 的长度：',
          },
          {
            type: 'math',
            latex: '2^m < 2^m + j \\le 2^m + m < 2^m + 2^m = 2^{m+1}',
          },
          {
            type: 'prose',
            text: '因为对任意 $m \\ge 1$ 均有 $m < 2^m$，故 $2^m + j$ 严格介于相邻两个 $2$ 的幂 $2^m$ 与 $2^{m+1}$ 之间，绝不可能是 $2$ 的幂，从而 $xy^2 z \\notin L$，矛盾！因此 $L$ 不是正则语言。$\\square$\n（**易错提醒**：此题切忌习惯性取 $i = 0$——当 $m = 1,\\; j = 1$ 时，$2^1 - 1 = 1 = 2^0$ 仍是 $2$ 的幂！取 $i = 2$ 对所有 $m \\ge 1$ 一刀通杀，绝无漏洞。）',
          },
        ],
      },
    ],
  },
  {
    id: 'hw06-b2',
    hwNumber: 6,
    hwTitle: '第六次作业 · 非正则证明、DFA 最小化与 Moore 机',
    numberLabel: '思考题 2',
    isBonus: true,
    textbookRef: 'Ex. 4.1.3 (a)',
    unit: 'unit1',
    lectureId: 'lec06',
    title: '证明“二进制素数集合”不是正则语言（费马小定理绝杀）',
    tags: ['泵引理与非正则/非CFL', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '【教材习题 4.1.3 (a)】证明以下语言不是正则语言：由 `0` 和 `1` 构成、以 `1` 开头，且解释为二进制整数时恰好是一个素数的所有字符串集合。',
      },
    ],
    strategy:
      '二进制串每泵一次会移位乘 $2^{|y|}$，不再是简单加法！用**费马小定理**一招通关：选大奇素数 $p$，把泵次设为 **$i = 1 + p(p-1)$**，无论 $p$ 是否整除 $2^{|y|}-1$，新整数都恒与 $p$ 同余模 $p$ 且严格大于 $p$，必为合数！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '反设该语言 $L$ 正则，设泵常数为 $m \\ge 1$。因素数无穷多，选取一个**奇素数 $p > 2$** 使其二进制表示 $w \\in L$ 的长度 $|w| \\ge m$。由泵引理写 $w = xyz$（$|xy| \\le m,\\; |y| = r \\ge 1,\\; |z| = s \\ge 0$），并记 $v(x), v(y), v(z)$ 为各段对应的无符号二进制整数值（约定 $v(\\varepsilon) = 0$）。对任意 $i \\ge 1$，泵后的串 $xy^i z$ 对应的二进制整数为：',
          },
          {
            type: 'math',
            latex: 'N(i) = v(x) \\cdot 2^{ir + s} + v(y) \\cdot 2^s \\sum_{t=0}^{i-1} 2^{tr} + v(z), \\qquad \\text{且 } N(1) = p',
          },
          {
            type: 'prose',
            text: '令 **$i = 1 + p(p-1)$**（显然 $i \\ge 7$）。因为 $p$ 为奇素数，有 $\\gcd(2, p) = 1$，由**费马小定理**知 $2^{p-1} \\equiv 1 \\pmod p$，从而：',
          },
          {
            type: 'list',
            items: [
              '**第一项移位系数**：$2^{ir + s} = 2^{r+s} \\cdot (2^{p-1})^{pr} \\equiv 2^{r+s} \\cdot 1^{pr} = 2^{r+s} \\pmod p$；',
              '**第二项等比和**：拆出首项 $t=0$，得 $\\sum_{t=0}^{p(p-1)} 2^{tr} = 1 + 2^r \\sum_{u=0}^{p(p-1)-1} 2^{ur}$。记 $q = 2^r$ 并记 $S = \\sum_{u=0}^{p(p-1)-1} q^u$：\n  - 若 $q \\equiv 1 \\pmod p$：则 $S \\equiv p(p-1) \\equiv 0 \\pmod p$；\n  - 若 $q \\not\\equiv 1 \\pmod p$：则 $(q - 1)S = q^{p(p-1)} - 1 = (2^{p-1})^{pr} - 1 \\equiv 1 - 1 = 0 \\pmod p$；因 $p$ 是素数且 $p \\nmid (q - 1)$，由欧几里得引理仍有 $S \\equiv 0 \\pmod p$。\n  两种情形均有 $\\sum_{t=0}^{i-1} 2^{tr} \\equiv 1 \\pmod p$！',
            ],
          },
          {
            type: 'prose',
            text: '代回 $N(i)$ 即得：\n$$N(i) \\equiv v(x)\\cdot 2^{r+s} + v(y)\\cdot 2^s \\cdot 1 + v(z) = N(1) = p \\equiv 0 \\pmod p$$\n又因为 $w = xyz$ 以 `1` 开头，无论 $x$ 是否为空，$xy^i z$ 的首位与 $w$ 相同仍为 `1`（无前导 `0`），且其二进制长度 $|xy^i z| = |w| + p(p-1)r > |w|$，故 $N(i) \\ge 2^{|w|} > N(1) = p$。综上，$N(i)$ 是严格大于 $p$ 的 $p$ 的倍数，必为**合数**！从而 $xy^i z \\notin L$，与泵引理矛盾。故二进制素数语言不是正则语言。$\\square$',
          },
        ],
      },
    ],
  },
]
