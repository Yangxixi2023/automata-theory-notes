import { Problem } from '../../types'

export const PROBLEMS_HW10: Problem[] = [
  {
    id: 'hw10-1',
    hwNumber: 10,
    hwTitle: '第十次作业 · DPDA、前缀性质与 CFG 化简/CNF',
    numberLabel: '第 1 题',
    unit: 'unit2',
    lectureId: 'lec10',
    title: '为 $\\{0^n 1^m 0^n \\mid m, n \\in \\mathbb{N}\\}$ 构造终态型 DPDA',
    tags: ['PDA与栈', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '请为语言 $L = \\{0^n 1^m 0^n \\mid m, n \\in \\mathbb{N}\\}$ 构造一个**终态型 DPDA**。',
      },
    ],
    strategy:
      '设计 DPDA 时务必检查全部边界 $m = 0$ 与 $n = 0$！当 $m = 0$ 时串退化为偶数个 `0`（$0^{2n}$）；只需在读前段 `0` 时用两个控制状态 $q_e$（偶）、$q_o$（奇）同步记录 `0` 的奇偶性（同时把每个 `0` 压栈），就能在**完全确定**的前提下无缝兼容 $m = 0$ 与 $m \\ge 1$！',
    solution: [
      {
        label: '1. 构造 $6$ 状态终态型 DPDA',
        blocks: [
          {
            type: 'prose',
            text: '取 $P = (\\{q_e, q_o, q_{10}, q_1, q_p, q_f\\},\\; \\{0, 1\\},\\; \\{Z_0, X\\},\\; \\delta,\\; q_e,\\; Z_0,\\; \\{q_e, q_{10}, q_f\\})$（若约定 $\\mathbb{N} = \\mathbb{Z}^+$ 不含 $0$，只需令终态集 $F = \\{q_f\\}$ 即可）：',
          },
          {
            type: 'table',
            caption: '终态型 DPDA 完整状态转移表（每状态同栈顶无读入/$\\varepsilon$ 冲突）',
            headers: ['状态（语义）', '读入 / 栈顶', '目标（新状态，新栈顶）', '用途'],
            rows: [
              ['$\\to *q_e$（偶个首段 `0`）', '$0,\\, Z_0$ / $0,\\, X$', '$(q_o, XZ_0)$ / $(q_o, XX)$', '压入 $X$，奇偶翻转为奇'],
              ['$\\to *q_e$', '$1,\\, Z_0$ / $1,\\, X$', '$(q_{10}, Z_0)$ / $(q_1, X)$', '$n = 0$ 进 $q_{10}$ 接受；$n \\ge 2$ 进 $q_1$'],
              ['$q_o$（奇个首段 `0`）', '$0,\\, X$ / $1,\\, X$', '$(q_e, XX)$ / $(q_1, X)$', '再读 `0` 变偶；遇 `1` 进 $q_1$'],
              ['$*q_{10}$（$n = 0,\\; m \\ge 1$）', '$1,\\, Z_0$', '$(q_{10}, Z_0)$', '只允许继续读 `1`，遇 `0` 停机拒绝'],
              ['$q_1$（读中间段 `1`）', '$1,\\, X$ / $0,\\, X$', '$(q_1, X)$ / $(q_p, \\varepsilon)$', '跳过所有 `1`；见首个尾段 `0` 弹栈切 $q_p$'],
              ['$q_p$（弹栈匹配尾段 `0`）', '$0,\\, X$', '$(q_p, \\varepsilon)$', '每个尾段 `0` 弹一个 $X$'],
              ['$q_p$', '$\\varepsilon,\\, Z_0$', '$(q_f, Z_0)$', '栈底露出 $Z_0$，唯一 $\\varepsilon$-边进入终态 $q_f$'],
            ],
          },
          {
            type: 'prose',
            text: '**确定性与边界核验**：\n- **DPDA 双公理**：对一切 $(q, a, Y)$ 均有 $|\\delta(q, a, Y)| \\le 1$；全机唯一的 $\\varepsilon$-转移位于 $(q_p, \\varepsilon, Z_0)$，而状态 $q_p$ 在栈顶为 $Z_0$ 时对 `0` 与 `1` 均无定义（$\\delta(q_p, 0, Z_0) = \\delta(q_p, 1, Z_0) = \\emptyset$），绝无 $\\varepsilon$/读入冲突！\n- **四类合法边界全覆盖**：$\\varepsilon$ 停于初态 $q_e \\in F$；$1^m\\;(m \\ge 1)$ 停于 $q_{10} \\in F$；$0^{2n}\\;(n \\ge 1)$ 停于 $q_e \\in F$；$0^n 1^m 0^n\\;(n, m \\ge 1)$ 弹尽 $n$ 个 $X$ 后经唯一 $\\varepsilon$-边停于 $q_f \\in F$。\n- **越界自动拒绝**：奇数纯 `0` 停在 $q_o \\notin F$；$1^m 0 \\cdots$ 在 $q_{10}$ 遇 `0` 死机；尾段 `0` 偏少停在 $q_p \\notin F$；尾段 `0` 偏多或再现 `1` 时，已进入无出边的 $q_f$ 致剩余字符无法读完而拒绝。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: 'HW10 第 1 题：DPDA 全边界仿真（`001100`、`0000`、`111`、$\\varepsilon$）',
                acceptanceMode: 'final-state',
                traces: [
                  {
                    label: '常规串：`001100`（$n=2,\\; m=2$）',
                    input: '001100',
                    accepted: true,
                    steps: [
                      { state: 'qe', remaining: '001100', stack: ['Z₀'], note: '初始格局（$0$ 个 `0`，偶数）' },
                      { state: 'qo', remaining: '01100', stack: ['X', 'Z₀'], rule: '$0,\\, Z_0 \\,/\\, XZ_0$', note: '压入第 $1$ 个 $X$，转奇态 $q_o$' },
                      { state: 'qe', remaining: '1100', stack: ['X', 'X', 'Z₀'], rule: '$0,\\, X \\,/\\, XX$', note: '压入第 $2$ 个 $X$，回偶态 $q_e$' },
                      { state: 'q1', remaining: '100', stack: ['X', 'X', 'Z₀'], rule: '$1,\\, X \\,/\\, X$', note: '见 `1` 转入 $q_1$' },
                      { state: 'q1', remaining: '00', stack: ['X', 'X', 'Z₀'], rule: '$1,\\, X \\,/\\, X$', note: '跳过中间段 `1`' },
                      { state: 'qp', remaining: '0', stack: ['X', 'Z₀'], rule: '$0,\\, X \\,/\\, \\varepsilon$', note: '尾段首 `0`，弹 $X$ 进 $q_p$' },
                      { state: 'qp', remaining: 'ε', stack: ['Z₀'], rule: '$0,\\, X \\,/\\, \\varepsilon$', note: '全部 $X$ 弹完，露出 $Z_0$' },
                      { state: 'qf', remaining: 'ε', stack: ['Z₀'], rule: '$\\varepsilon,\\, Z_0 \\,/\\, Z_0$', note: '唯一 $\\varepsilon$-边进入终态 $q_f$ 接受！', isAccept: true },
                    ],
                  },
                  {
                    label: '边界 $m=0$：`0000`（$n=2,\\; m=0$）',
                    input: '0000',
                    accepted: true,
                    steps: [
                      { state: 'qe', remaining: '0000', stack: ['Z₀'], note: '初始格局' },
                      { state: 'qo', remaining: '000', stack: ['X', 'Z₀'], rule: '$0,\\, Z_0 \\,/\\, XZ_0$', note: '奇态 $q_o$' },
                      { state: 'qe', remaining: '00', stack: ['X', 'X', 'Z₀'], rule: '$0,\\, X \\,/\\, XX$', note: '偶态 $q_e$' },
                      { state: 'qo', remaining: '0', stack: ['X', 'X', 'X', 'Z₀'], rule: '$0,\\, X \\,/\\, XX$', note: '奇态 $q_o$' },
                      { state: 'qe', remaining: 'ε', stack: ['X', 'X', 'X', 'X', 'Z₀'], rule: '$0,\\, X \\,/\\, XX$', note: '读完 $4$ 个 `0` 停在终态 $q_e$，接受！', isAccept: true },
                    ],
                  },
                  {
                    label: '边界 $n=0$：`111`（$n=0,\\; m=3$）',
                    input: '111',
                    accepted: true,
                    steps: [
                      { state: 'qe', remaining: '111', stack: ['Z₀'], note: '初始格局，栈顶为 $Z_0$' },
                      { state: 'q10', remaining: '11', stack: ['Z₀'], rule: '$1,\\, Z_0 \\,/\\, Z_0$', note: '无首段 `0`，直接进入纯 `1` 终态 $q_{10}$' },
                      { state: 'q10', remaining: '1', stack: ['Z₀'], rule: '$1,\\, Z_0 \\,/\\, Z_0$', note: '继续读 `1`' },
                      { state: 'q10', remaining: 'ε', stack: ['Z₀'], rule: '$1,\\, Z_0 \\,/\\, Z_0$', note: '读完 `111` 停在终态 $q_{10}$，接受！', isAccept: true },
                    ],
                  },
                  {
                    label: '空串边界：$\\varepsilon$（$n=0,\\; m=0$）',
                    input: '',
                    accepted: true,
                    steps: [
                      { state: 'qe', remaining: 'ε', stack: ['Z₀'], note: '初态 $q_e \\in F$ 且对栈顶 $Z_0$ 无 $\\varepsilon$-转移，直接接受 $\\varepsilon$！', isAccept: true },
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
    id: 'hw10-2',
    hwNumber: 10,
    hwTitle: '第十次作业 · DPDA、前缀性质与 CFG 化简/CNF',
    numberLabel: '第 2 题',
    unit: 'unit2',
    lectureId: 'lec10',
    title: '证明空栈型 DPDA 定理“左推右”方向（前缀性质 $+$ 终态型 DPDA）',
    tags: ['PDA与栈', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '证明：若存在空栈型 DPDA $P$ 满足 $L = N(P)$，则：\n(1) 语言 $L$ 具有前缀性质（$\\forall x, y \\in L,\\; x \\neq y$，$x$ 不是 $y$ 的前缀）；\n(2) 存在终态型 DPDA $Q$ 使得 $L = L(Q)$。',
      },
    ],
    strategy:
      '(1) 抓住两件事的碰撞：**确定性（唯一计算前缀）$+$ 栈空即强制停机（无后续转移）**；(2) 直接复用第 9 讲哨兵底符 $X_0$ 构造 $P_N \\to P_F$，核对新规则仅作用于 $X_0 \\notin \\Gamma$ 不破坏 DPDA 双公理，并给出 $L(Q) = N(P)$ 的双向证明！',
    solution: [
      {
        label: '(1) 证明 $L$ 具有前缀性质（反证法）',
        blocks: [
          {
            type: 'prose',
            text: '反设存在 $x, y \\in L$ 且 $x$ 是 $y$ 的真前缀，写 $y = xz$（$z \\neq \\varepsilon$）。\n1. 因 $x \\in N(P)$，存在接受轨迹 $(q_0, x, Z_0) \\vdash_P^* (q, \\varepsilon, \\varepsilon)$。给所有格局的剩余输入串尾统一接上 $z$，得合法计算 $(q_0, xz, Z_0) \\vdash_P^* (q, z, \\varepsilon)$。\n2. 由于 $P$ 是**确定**的，在每一步格局下至多存在一条可执行转移，因此从 $(q_0, xz, Z_0)$ 出发的计算路径**唯一**，必然经过 $(q, z, \\varepsilon)$。\n3. 然而 PDA 转移函数 $\\delta_P$ 要求栈顶必须为 $\\Gamma$ 中的非空符号，一旦空栈即强制停机，剩余非空后缀 $z$ 永远无法消费。故 $P$ 不可能空栈接受 $y$，与 $y \\in N(P)$ 矛盾！从而 $L$ 必具前缀性质。',
          },
        ],
      },
      {
        label: '(2) 构造等价终态型 DPDA $Q$',
        blocks: [
          {
            type: 'prose',
            text: '设 $P = (Q_P, \\Sigma, \\Gamma, \\delta_P, q_0, Z_0)$。引入新初态 $p_0$、唯一终态 $p_f$ 及新栈底符 $X_0 \\notin \\Gamma$，构造终态型 PDA $Q = (Q_P \\cup \\{p_0, p_f\\}, \\Sigma, \\Gamma \\cup \\{X_0\\}, \\delta_Q, p_0, X_0, \\{p_f\\})$：\n1. $\\delta_Q(p_0, \\varepsilon, X_0) = \\{(q_0, Z_0 X_0)\\}$；\n2. 保留 $\\delta_P$ 中全部转移规则；\n3. 对所有 $q \\in Q_P$，新增 $\\delta_Q(q, \\varepsilon, X_0) = \\{(p_f, \\varepsilon)\\}$。',
          },
          {
            type: 'list',
            items: [
              '**验证 $Q$ 为 DPDA**：$p_0$ 仅在栈顶 $X_0$ 上有唯一 $\\varepsilon$-转移且无读字符转移；$p_f$ 无任何转移；对任意原状态 $q \\in Q_P$，原转移 $\\delta_P$ 仅定义在栈顶 $Y \\in \\Gamma$ 上，新增转移仅定义在栈顶 $X_0 \\notin \\Gamma$ 上，两者栈顶集合互不相交，故既不会产生多分支，也不会引发 $\\varepsilon$/读入冲突。',
              '**$N(P) \\subseteq L(Q)$**：若 $w \\in N(P)$，则 $(q_0, w, Z_0) \\vdash_P^* (q, \\varepsilon, \\varepsilon)$。因模拟过程从未触及 $Z_0$ 之下，栈底加垫 $X_0$ 后仍有 $(p_0, w, X_0) \\vdash_Q (q_0, w, Z_0 X_0) \\vdash_Q^* (q, \\varepsilon, X_0) \\vdash_Q (p_f, \\varepsilon, \\varepsilon)$，故 $w \\in L(Q)$。',
              '**$L(Q) \\subseteq N(P)$**：若 $w \\in L(Q)$，因唯一终态 $p_f$ 无出边且只能由 $\\delta_Q(q, \\varepsilon, X_0) = \\{(p_f, \\varepsilon)\\}$ 到达，必存在形如 $(p_0, w, X_0) \\vdash_Q (q_0, w, Z_0 X_0) \\vdash_Q^* (q, \\varepsilon, X_0) \\vdash_Q (p_f, \\varepsilon, \\varepsilon)$ 的路径，且中间诸步均未弹出 $X_0$、全由 $\\delta_P$ 驱动。剥去栈底 $X_0$ 即得 $(q_0, w, Z_0) \\vdash_P^* (q, \\varepsilon, \\varepsilon)$，故 $w \\in N(P)$。',
            ],
          },
          {
            type: 'prose',
            text: '综上 $L(Q) = N(P) = L$。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw10-3',
    hwNumber: 10,
    hwTitle: '第十次作业 · DPDA、前缀性质与 CFG 化简/CNF',
    numberLabel: '第 3 题',
    unit: 'unit2',
    lectureId: 'lec10',
    title: 'CFG 四步化简并转化为 Chomsky 范式（CNF）',
    tags: ['等价转换', 'CFG与二义性'],
    statement: [
      {
        type: 'prose',
        text: '给定文法 $S \\to 0A0 \\mid 1B1 \\mid BB,\\; A \\to C,\\; B \\to S \\mid A,\\; C \\to S \\mid \\varepsilon$，请依次：\n(1) 消去 $\\varepsilon$-产生式；\n(2) 消去单一产生式；\n(3) 消去无用产生式；\n(4) 转化为 Chomsky 范式（CNF）。',
      },
    ],
    strategy:
      '本题藏着一个极爽的对称结构：消完 $\\varepsilon$-产生式后，单一产生式构成了一条 **$4$ 元环 $S \\to B \\to A \\to C \\to S$**！因此四个变元两两互为单一偶对，全部继承 $S$ 的 $5$ 条非单一右部；随后 $C$ 立即沦为不可达变元被删掉！',
    solution: [
      {
        label: '(1) 消去 $\\varepsilon$-产生式',
        blocks: [
          {
            type: 'prose',
            text: '求可空变元集：$C \\to \\varepsilon \\implies C$ 可空；$A \\to C \\implies A$ 可空；$B \\to A \\implies B$ 可空；$S \\to BB \\implies S$ 可空。全部 $4$ 个变元 $\\{S, A, B, C\\}$ 均可空（注：原语言含 $\\varepsilon$，消去 $\\varepsilon$-产生式后生成 $L(G) - \\{\\varepsilon\\}$）。枚举保留/删去可空变元的所有非空组合并删去 $C \\to \\varepsilon$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} S &\\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB \\mid B \\\\ A &\\to C \\\\ B &\\to S \\mid A \\\\ C &\\to S \\end{aligned}',
          },
        ],
      },
      {
        label: '(2) 消去单一产生式',
        blocks: [
          {
            type: 'prose',
            text: '当前单一产生式为 $S \\to B,\\; B \\to A,\\; B \\to S,\\; A \\to C,\\; C \\to S$，形成强连通环 $S \\to B \\to A \\to C \\to S$！因此任意 $(X, Y) \\in \\{S, A, B, C\\}^2$ 都是单一偶对。唯一的非单一产生式全部来自 $S$（$0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB$），故四个变元全部继承这 $5$ 条右部，删去所有单一产生式：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} S &\\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB \\\\ A &\\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB \\\\ B &\\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB \\\\ C &\\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB \\end{aligned}',
          },
        ],
      },
      {
        label: '(3) 消去无用符号（先生成、后可达）',
        blocks: [
          {
            type: 'prose',
            text: '- **生成符号**：每个变元都能直接导出 `00`、`11`，故 $\\{S, A, B, C, 0, 1\\}$ 全部是生成符号；\n- **可达符号**：从 $S$ 出发右部只出现 $0, 1, A, B$，进而 $A, B$ 的右部也只出现 $0, 1, A, B$，因此 **$C$ 不可达**！\n删去 $C$ 及其全部产生式，余下：',
          },
          {
            type: 'math',
            latex: 'S, A, B \\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB',
          },
        ],
      },
      {
        label: '(4) 转化为 Chomsky 范式（CNF）',
        blocks: [
          {
            type: 'prose',
            text: '① 引入 $Z \\to 0,\\; O \\to 1$ 替换长度 $\\ge 2$ 右部中的终结符，得 $S, A, B \\to ZAZ \\mid ZZ \\mid OBO \\mid OO \\mid BB$；\n② 引入 $D \\to AZ,\\; E \\to BO$ 拆解长度为 $3$ 的右部 $ZAZ$ 与 $OBO$，得最终 CNF：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} S &\\to ZD \\mid ZZ \\mid OE \\mid OO \\mid BB \\\\ A &\\to ZD \\mid ZZ \\mid OE \\mid OO \\mid BB \\\\ B &\\to ZD \\mid ZZ \\mid OE \\mid OO \\mid BB \\\\ D &\\to AZ, \\qquad E \\to BO, \\qquad Z \\to 0, \\qquad O \\to 1 \\end{aligned}',
          },
        ],
      },
      {
        label: '(5) 四阶段演化总表与 CNF 派生验算',
        blocks: [
          {
            type: 'table',
            caption: 'CFG $\\to$ CNF 四步化简产生式演化全景对比',
            headers: ['阶段', '核心操作与中间量', '当前产生式集合'],
            rows: [
              ['原始文法 $G$', '—', '$S \\to 0A0 \\mid 1B1 \\mid BB;\\; A \\to C;\\; B \\to S \\mid A;\\; C \\to S \\mid \\varepsilon$'],
              ['步骤 (1) 消 $\\varepsilon$', '可空集 $\\{S, A, B, C\\}$；保留 $L(G) - \\{\\varepsilon\\}$', '$S \\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB \\mid B;\\; A \\to C;\\; B \\to S \\mid A;\\; C \\to S$'],
              ['步骤 (2) 消单一', '强连通环 $S \\to B \\to A \\to C \\to S$', '$S, A, B, C \\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB$'],
              ['步骤 (3) 消无用', '全生成；$C$ 从 $S$ 不可达被删', '$S, A, B \\to 0A0 \\mid 00 \\mid 1B1 \\mid 11 \\mid BB$'],
              ['步骤 (4) 转 CNF', '引入终结代理 $Z, O$ 与二元拆分 $D, E$', '$S, A, B \\to ZD \\mid ZZ \\mid OE \\mid OO \\mid BB;\\; D \\to AZ;\\; E \\to BO;\\; Z \\to 0;\\; O \\to 1$'],
            ],
          },
          {
            type: 'prose',
            text: '**一致性验算（以串 `0110` 为例）**：\n- 在原始文法 $G$ 中：$S \\Rightarrow 0A0 \\Rightarrow 0C0 \\Rightarrow 0S0 \\Rightarrow 01B10 \\Rightarrow 01A10 \\Rightarrow 01C10 \\Rightarrow 0110$；\n- 在最终 CNF 中（$|w| = 4$ 恰好经历 $2 \\times 4 - 1 = 7$ 步，吻合 CNF 推导步数定理）：',
          },
          {
            type: 'math',
            latex: 'S \\Rightarrow ZD \\Rightarrow 0D \\Rightarrow 0AZ \\Rightarrow 0OOZ \\Rightarrow 01OZ \\Rightarrow 011Z \\Rightarrow 0110',
          },
        ],
      },
    ],
  },
  {
    id: 'hw10-b1',
    hwNumber: 10,
    hwTitle: '第十次作业 · DPDA、前缀性质与 CFG 化简/CNF',
    numberLabel: '思考题 1',
    isBonus: true,
    unit: 'unit2',
    lectureId: 'lec10',
    title: '证明空栈型 DPDA 定理“右推左”方向（前缀性质 $+$ 终态 DPDA $\\Rightarrow$ 空栈 DPDA）',
    tags: ['PDA与栈', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '证明第 2 题定理的“右推左”方向：给定语言 $L$，如果 $L$ 满足前缀性质，且存在终态型 DPDA $Q$ 满足 $L = L(Q)$，则必定存在空栈型 DPDA $P$ 满足 $L = N(P)$。',
      },
    ],
    strategy:
      '若直接套用非确定版 $P_F \\to P_N$，终态 $q_f$ 既有原转移又有 $\\varepsilon$-清栈边会破坏确定性！而**前缀性质**赋予我们终极特权：一旦 $Q$ 踏进任意终态 $q_f \\in F$，后续不可能再读任何非空后缀并再次接受——所以可以**直接删光终态 $q_f$ 的全部原出边，专心清栈**！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '设终态型 DPDA $Q = (Q_0, \\Sigma, \\Gamma, \\delta_Q, q_0, Z_0, F)$ 满足 $L(Q) = L$。引入新初态 $p_0$、清栈状态 $d$ 与新栈底哨兵 $X_0 \\notin \\Gamma$，构造空栈型 PDA $P = (Q_0 \\cup \\{p_0, d\\}, \\Sigma, \\Gamma \\cup \\{X_0\\}, \\delta_P, p_0, X_0)$：',
          },
          {
            type: 'list',
            items: [
              '**启动垫底**：$\\delta_P(p_0, \\varepsilon, X_0) = \\{(q_0, Z_0 X_0)\\}$（保证模拟 $Q$ 期间永不意外空栈）；',
              '**非终态原样模拟**：对所有 $q \\in Q_0 \\setminus F$，完全保留 $\\delta_Q$ 在 $q$ 上的全部转移；',
              '**终态截断清栈**：对所有终态 $q_f \\in F$，**删除 $\\delta_Q$ 从 $q_f$ 出发的一切原转移**，改为对一切 $Y \\in \\Gamma \\cup \\{X_0\\}$ 设 $\\delta_P(q_f, \\varepsilon, Y) = \\{(d, \\varepsilon)\\}$；',
              '**清栈循环**：对一切 $Y \\in \\Gamma \\cup \\{X_0\\}$，设 $\\delta_P(d, \\varepsilon, Y) = \\{(d, \\varepsilon)\\}$。',
            ],
          },
          {
            type: 'prose',
            text: '**1. 证明 $P$ 是确定的（DPDA）**：\n- $p_0$ 仅对栈顶 $X_0$ 有唯一 $\\varepsilon$-转移，无读字符转移；\n- 非终态 $q \\in Q_0 \\setminus F$ 完全继承 $Q$ 的确定转移且仅作用于 $\\Gamma$（不涉及 $X_0$）；\n- 每个终态 $q_f \\in F$ 与清栈态 $d$ 对每个栈顶符 $Y \\in \\Gamma \\cup \\{X_0\\}$ 均恰有 $1$ 条 $\\varepsilon$-转移、没有任何读字符转移。\n因此 $P$ 严格满足 DPDA 双公理。',
          },
          {
            type: 'list',
            items: [
              '**2(a) 证明 $L(Q) \\subseteq N(P)$**：任取 $w \\in L(Q)$，考察 $Q$ 在输入 $w$ 上**首次**进入终态集合 $F$ 的时刻，设此时已消费前缀 $u$（$w = uv$）。若 $v \\neq \\varepsilon$，则 $u$ 是 $w$ 的真前缀且同时有 $u \\in L(Q) = L$ 与 $w \\in L$，与 **$L$ 满足前缀性质**矛盾！故必有 $u = w$（此前全程仅经过 $Q_0 \\setminus F$，即便 $q_0 \\in F$ 也迫使 $L = \\{\\varepsilon\\}$ 且 $u = w = \\varepsilon$）。于是 $P$ 完整复现 $Q$ 直至读完 $w$ 首次踏入该终态 $q_f \\in F$（此后无论 $Q$ 本身是否还有 $\\varepsilon$-边，$P$ 均立即截断），随后经 $q_f \\to d$ 连续弹空整栈（含 $X_0$），故 $w \\in N(P)$。',
              '**2(b) 证明 $N(P) \\subseteq L(Q)$**：任取 $w \\in N(P)$。在未进入 $F$ 前，$P$ 仅在 $Q_0 \\setminus F$ 内使用 $\\delta_Q$ 转移，其栈顶符全在 $\\Gamma$ 中，绝不可能弹出哨兵 $X_0$；因此 $P$ 欲使栈变空，必在某步进入某终态 $q_f \\in F$ 后再经 $d$ 清栈。而 $q_f$ 与 $d$ 均不再读取任何输入字符，故到达 $q_f$ 时必已消耗完整个 $w$，且此前每一步均严格按 $\\delta_Q$ 运行，剥去栈底 $X_0$ 即得 $(q_0, w, Z_0) \\vdash_Q^* (q_f, \\varepsilon, \\gamma)$，从而 $w \\in L(Q)$。',
            ],
          },
          {
            type: 'prose',
            text: '综合双向包含得 $N(P) = L(Q) = L$。$\\square$',
          },
        ],
      },
    ],
  },
]
