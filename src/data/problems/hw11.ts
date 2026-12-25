import { Problem } from '../../types'

export const PROBLEMS_HW11: Problem[] = [
  {
    id: 'hw11-1',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '第 1 题',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '用 CFL 泵引理证明两个非上下文无关语言',
    tags: ['泵引理与非正则/非CFL', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '证明下列语言不是上下文无关语言：\n(1) $L_1 = \\{a^n b^n c^i \\mid n \\le i \\le 2n\\}$\n(2) $L_2 = \\{0^p \\mid p \\text{ 是素数}\\}$',
      },
    ],
    strategy:
      '(1) 选 $z = a^p b^p c^p$（取下界 $i = n$，把 $c$ 卡在临界线！）：滑窗 $|vwx| \\le p$ 不能跨三段——在 $a, b$ 区时向上泵 $i = 2$ 撑破 $c$ 的下界；在 $b, c$ 区时向下泵 $i = 0$ 跌破 $c$ 的下界或破坏 $a = b$！(2) 素数长直接复用正则泵引理的数论绝招：取素数 $p > n$，设 $|vx| = k \\ge 1$，取泵次 $i = p + 1$ 强行造出合数 $p(1 + k)$！',
    solution: [
      {
        label: '(1) 证明 $L_1 = \\{a^n b^n c^i \\mid n \\le i \\le 2n\\}$ 不是 CFL',
        blocks: [
          {
            type: 'prose',
            text: '反设 $L_1$ 是 CFL，设 CFL 泵引理常数为 $p \\ge 1$。选取字符串 **$z = a^p b^p c^p \\in L_1$**（$|z| = 3p \\ge p$）。对任意合法拆分 $z = uvwxy$（满足 $|vwx| \\le p,\\; |vx| \\ge 1$）：\n由于中间段 $b^p$ 长为 $p$，长度为 $\\le p$ 的滑窗 $vwx$ **绝不能同时包含 $a$ 和 $c$**，只分两种情形：',
          },
          {
            type: 'list',
            items: [
              '**情形 1：$vwx$ 不含 $c$**（完全落在 $a^p b^p$ 内）。设 $vx$ 含 $r$ 个 $a$ 和 $s$ 个 $b$（$r + s \\ge 1$）。取 **$i = 2$** 向上泵，得 $z_2 = u v^2 w x^2 y = a^{p+r} b^{p+s} c^p$（若 $v$ 或 $x$ 同时含 $a, b$ 则连字母顺序也被破坏）：\n  - 若 $r \\neq s$，则 $a$ 与 $b$ 个数不等，$z_2 \\notin L_1$；\n  - 若 $r = s \\ge 1$，则 $n\' = p + r > p = \\#_c(z_2)$，违背 $n\' \\le \\#_c$，故 $z_2 \\notin L_1$！',
              '**情形 2：$vwx$ 不含 $a$**（完全落在 $b^p c^p$ 内）。设 $vx$ 含 $s$ 个 $b$ 和 $t$ 个 $c$（$s + t \\ge 1$）。取 **$i = 0$** 向下泵，得 $z_0 = uwy = a^p b^{p-s} c^{p-t}$：\n  - 若 $s \\ge 1$，则 $\\#_b(z_0) = p - s < p = \\#_a(z_0)$，$z_0 \\notin L_1$；\n  - 若 $s = 0$，则必有 $t \\ge 1$，此时 $\\#_c(z_0) = p - t < p = \\#_a(z_0)$，违背 $n \\le \\#_c$，故 $z_0 \\notin L_1$！',
            ],
          },
          {
            type: 'prose',
            text: '所有情形均导出矛盾，故 $L_1$ 不是上下文无关语言。$\\square$',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pumping',
              data: {
                mode: 'cfl',
                title: 'HW11 第 1(1) 题博弈：选 $z = a^p b^p c^p$ 封杀全部滑窗位置',
                languageLatex: 'L_1 = \\{a^n b^n c^i \\mid n \\le i \\le 2n\\}',
                chosenStringLatex: 'z = a^p b^p c^p',
                chosenStringDesc: '将 $c$ 的个数卡在临界下界 $n$，左区上泵、右区下泵一击毙命',
                cases: [
                  {
                    label: '情形 1：$vwx$ 落在 $a, b$ 区（不含 $c$）',
                    splitDesc: '$|vwx| \\le p$ 无法碰到 $c$，设 $vx$ 含 $r$ 个 $a$、$s$ 个 $b$（$r + s \\ge 1$）。',
                    segments: [
                      { text: '$a^{\\cdots}$', role: 'u' },
                      { text: '$v$（仅含 $a, b$）', role: 'v' },
                      { text: '$w$', role: 'w' },
                      { text: '$x$（仅含 $a, b$）', role: 'x' },
                      { text: '$b^{\\cdots} c^p$', role: 'y' },
                    ],
                    pumpI: 2,
                    pumpedText: '$u v^2 w x^2 y = a^{p+r} b^{p+s} c^p$',
                    contradiction: '若 $r \\neq s$ 则 $\\#_a \\neq \\#_b$；若 $r = s \\ge 1$ 则 $\\#_c = p < p + r$，违背 $n \\le i$！',
                  },
                  {
                    label: '情形 2：$vwx$ 落在 $b, c$ 区（不含 $a$）',
                    splitDesc: '$|vwx| \\le p$ 无法碰到 $a$，设 $vx$ 含 $s$ 个 $b$、$t$ 个 $c$（$s + t \\ge 1$）。',
                    segments: [
                      { text: '$a^p b^{\\cdots}$', role: 'u' },
                      { text: '$v$（仅含 $b, c$）', role: 'v' },
                      { text: '$w$', role: 'w' },
                      { text: '$x$（仅含 $b, c$）', role: 'x' },
                      { text: '$c^{\\cdots}$', role: 'y' },
                    ],
                    pumpI: 0,
                    pumpedText: '$u w y = a^p b^{p-s} c^{p-t}$',
                    contradiction: '若 $s \\ge 1$ 则 $\\#_b < \\#_a$；若 $s = 0$ 则 $t \\ge 1$ 致 $\\#_c = p - t < p = \\#_a$！',
                  },
                ],
              },
            },
          },
        ],
      },
      {
        label: '(2) 证明 $L_2 = \\{0^p \\mid p \\text{ 是素数}\\}$ 不是 CFL',
        blocks: [
          {
            type: 'prose',
            text: '反设 $L_2$ 是 CFL，设泵常数为 $n$。因素数有无穷多个，取素数 $p > n$，令 $z = 0^p \\in L_2$（$|z| = p > n$）。按 CFL 泵引理将 $z$ 拆为 $uvwxy$，设 $|vx| = k$，则 $1 \\le k \\le n$。',
          },
          {
            type: 'math',
            latex: '\\text{取 } i = p + 1:\\qquad \\big|u v^{p+1} w x^{p+1} y\\big| = |z| + p \\cdot |vx| = p + pk = p(1 + k)',
          },
          {
            type: 'prose',
            text: '因为 $p \\ge 2$ 且 $1 + k \\ge 2$，乘积 $p(1 + k)$ 必为合数，故 $u v^{p+1} w x^{p+1} y \\notin L_2$，与泵引理矛盾！因此 $L_2$ 不是 CFL。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw11-2',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '第 2 题',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '利用 CNF 证明 CFL 对单字符右商运算 $L / a$ 封闭',
    tags: ['封闭性与CYK', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '定义语言 $L$ 对字符 $a$ 的商 $L / a = \\{w \\mid wa \\in L\\}$（例如 $\\{a, aab, baa\\}/a = \\{\\varepsilon, ba\\}$）。利用 Chomsky 范式（CNF）证明：上下文无关语言对运算 $L / a$ 封闭。',
      },
    ],
    strategy:
      '利用 CNF 的最大杀手锏：**CNF 中没有任何变元能派生空串 $\\varepsilon$**！因此对于任意二元分解 $A \\to BC$，串 $xy$（$B \\Rightarrow^* x,\\; C \\Rightarrow^* y$）的最后一个字符 $a$ **百分百落在右子串 $y$ 的末尾**！给每个变元造一个“削尾替身” $A\'$，只需两条规则 $A\' \\to BC\'$ 与 $A\' \\to \\varepsilon$（当 $A \\to a$）就彻底完工！',
    solution: [
      {
        label: '1. 基于 CNF 构造“削尾文法” $G\'$',
        blocks: [
          {
            type: 'prose',
            text: '设 $L$ 是 CFL。由于 $\\varepsilon$ 不可能以字符 $a$ 结尾，故 $(L - \\{\\varepsilon\\})/a = L/a$。若 $L - \\{\\varepsilon\\} = \\emptyset$，则 $L/a = \\emptyset$ 显然是 CFL。否则，存在无无用符号的 **CNF 文法** $G = (V, \\Sigma, S, P)$ 生成 $L - \\{\\varepsilon\\}$。',
          },
          {
            type: 'prose',
            text: '为每个变元 $A \\in V$ 引入新变元 $A\'$（记 $V\' = \\{A\' \\mid A \\in V\\}$ 且 $V\' \\cap V = \\emptyset$），意图使 $L(A\') = L(A)/a$。构造 CFG $G\' = (V \\cup V\', \\Sigma, S\', P\')$，其中 $P\'$ 包含三类产生式：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} 1.\\; & P \\text{ 中全部原产生式（保持 } A \\text{ 原语义不变）} \\\\ 2.\\; & \\text{对每条二元规则 } A \\to BC \\in P \\text{，加入 } A\' \\to B C\' \\\\ 3.\\; & \\text{对每条终结规则 } A \\to a \\in P \\text{，加入 } A\' \\to \\varepsilon \\end{aligned}',
          },
        ],
      },
      {
        label: '2. 具体实例追踪（从 `baa` 经 $S\' \\to BC\'$ 派生 `ba`）',
        blocks: [
          {
            type: 'prose',
            text: '取题干样例语言 $L = \\{a, aab, baa\\}$，其 CNF 文法 $G$ 为：\n$$S \\to a \\mid AD \\mid BC, \\qquad C \\to AA, \\qquad D \\to AB, \\qquad A \\to a, \\qquad B \\to b$$\n按上述三类规则生成 $G\'$ 的削尾产生式：$S\' \\to \\varepsilon \\mid AD\' \\mid BC\'$、$C\' \\to AA\'$、$D\' \\to AB\'$、$A\' \\to \\varepsilon$（注意 $B \\not\\to a$，故 $B\'$ 无产生式）。\n- **派生 `ba`（对应 `baa` $\\in L$）**：原推导为 $S \\Rightarrow BC \\Rightarrow bC \\Rightarrow bAA \\Rightarrow baA \\Rightarrow baa$；在 $G\'$ 中只需让右链沿带撇变元一路削去末尾 $a$：',
          },
          {
            type: 'math',
            latex: 'S\' \\Rightarrow BC\' \\Rightarrow bC\' \\Rightarrow bAA\' \\Rightarrow baA\' \\Rightarrow ba\\varepsilon = ba',
          },
          {
            type: 'prose',
            text: '- **派生 $\\varepsilon$（对应 `a` $\\in L$）**：$S\' \\Rightarrow \\varepsilon$；\n- **过滤 `aab`**：$S\' \\Rightarrow AD\' \\Rightarrow aAB\'$ 因 $B\'$ 无规则而死机，故 `aa` 不会被误生成，恰好得 $L(G\') = \\{\\varepsilon, ba\\} = L/a$！',
          },
        ],
      },
      {
        label: '3. 严格双向归纳证明',
        blocks: [
          {
            type: 'prose',
            text: '归纳证明：对一切 $A \\in V,\\; w \\in \\Sigma^*$，$A\' \\Rightarrow_{G\'}^* w \\iff A \\Rightarrow_G^* wa$：\n- **($\\Rightarrow$，对 $G\'$ 中推导步数归纳)**：基础 $1$ 步 $A\' \\Rightarrow \\varepsilon$ 必来自规则 3，故 $A \\to a \\in P$，有 $A \\Rightarrow_G \\varepsilon a = a$。归纳步：若 $A\' \\Rightarrow BC\' \\Rightarrow^* u v = w$（其中 $B \\Rightarrow_G^* u,\\; C\' \\Rightarrow_{G\'}^* v$），由归纳假设 $C \\Rightarrow_G^* va$，结合原规则 $A \\to BC$ 得 $A \\Rightarrow_G BC \\Rightarrow_G^* uva = wa$。\n- **($\\Leftarrow$，对 $G$ 中推导步数归纳)**：基础 $1$ 步 $A \\Rightarrow a$（即 $w = \\varepsilon$），由规则 3 得 $A\' \\Rightarrow_{G\'} \\varepsilon$。归纳步：若 $A \\Rightarrow BC \\Rightarrow_G^* xy = wa$，因为 $G$ 是 CNF，无 $\\varepsilon$-产生式，故必有 $|y| \\ge 1$，因此最后一个字符 $a$ 必落在 $y$ 的末尾，可写 $y = y_1 a$（$w = x y_1$）。由归纳假设 $C\' \\Rightarrow_{G\'}^* y_1$，结合规则 2 得 $A\' \\Rightarrow_{G\'} BC\' \\Rightarrow_{G\'}^* x y_1 = w$。\n取 $A = S$ 即得 $L(G\') = L(G)/a = L/a$，故 $L/a$ 是上下文无关语言。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw11-3',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '第 3 题',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '判断 $L = \\{a^n b^{2n} c^{4n} \\mid n \\ge 0\\}$ 是否为 CFL 并证明',
    tags: ['泵引理与非正则/非CFL', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '给定语言 $L = \\{a^n b^{2n} c^{4n} \\mid n \\ge 0\\}$，$L$ 是上下文无关语言吗？并证明你的结论。',
      },
    ],
    strategy:
      '三段字母 $a, b, c$ 的个数成定比 $1:2:4$ 联动，单栈绝无法同时核对三段长度——**不是 CFL**！直接选 $z = a^p b^{2p} c^{4p}$，中间段 $b^{2p}$ 长达 $2p > p$，$|vwx| \\le p$ 绝不能同时覆盖 $a$ 和 $c$，取 $i = 0$（删去 $v, x$ 仍保持 $a^* b^* c^*$ 顺序）一步破功！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**结论：$L$ 不是上下文无关语言。**\n**证明（CFL 泵引理）**：反设 $L$ 是 CFL，设泵常数为 $p \\ge 1$。选取字符串 $z = a^p b^{2p} c^{4p} \\in L$（$|z| = 7p \\ge p$）。按 CFL 泵引理拆为 $z = uvwxy$，满足 $|vwx| \\le p,\\; |vx| \\ge 1$。',
          },
          {
            type: 'prose',
            text: '因为中间段 $b^{2p}$ 长度为 $2p > p \\ge |vwx|$，子串 $vwx$ **绝不可能同时包含 $a$ 和 $c$**。无论哪种情形，考察向下泵 **$i = 0$** 得到的串 $uwy$（删去 $v, x$ 后 $a, b, c$ 相对顺序不变，但因 $|vx| \\ge 1$ 至少有一种字母数量严格减少，且至多两种减少）：\n- **情形 1（$vwx$ 不含 $c$）**：$uwy$ 中 $c$ 的个数仍为 $4p$，但 $a$ 或 $b$ 的个数至少有一个严格小于 $p$ 或 $2p$，破坏 $1:2:4$ 比例，故 $uwy \\notin L$；\n- **情形 2（$vwx$ 不含 $a$）**：$uwy$ 中 $a$ 的个数仍为 $p$，但 $b$ 或 $c$ 的个数至少有一个严格小于 $2p$ 或 $4p$，同样破坏 $1:2:4$ 比例，故 $uwy \\notin L$。\n这与 $uwy \\in L$ 矛盾！故 $L$ 不是上下文无关语言。$\\square$',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pumping',
              data: {
                mode: 'cfl',
                title: 'HW11 第 3 题博弈：选 $z = a^p b^{2p} c^{4p}$，$i = 0$ 一举破坏 $1:2:4$ 比例',
                languageLatex: 'L = \\{a^n b^{2n} c^{4n} \\mid n \\ge 0\\}',
                chosenStringLatex: 'z = a^p b^{2p} c^{4p}',
                chosenStringDesc: '中间段 $b^{2p}$ 长达 $2p > p$，滑窗 $|vwx| \\le p$ 绝无法同时触及 $a$ 与 $c$',
                cases: [
                  {
                    label: '情形 1：$vwx$ 不含 $c$（落在 $a^p b^{2p}$ 内）',
                    splitDesc: '$|vwx| \\le p < 2p$ 无法触及 $c$，设 $vx$ 含 $r$ 个 $a$、$s$ 个 $b$（$r + s \\ge 1$）。',
                    segments: [
                      { text: '$a^{\\cdots}$', role: 'u' },
                      { text: '$v$（仅含 $a, b$）', role: 'v' },
                      { text: '$w$', role: 'w' },
                      { text: '$x$（仅含 $a, b$）', role: 'x' },
                      { text: '$b^{\\cdots} c^{4p}$', role: 'y' },
                    ],
                    pumpI: 0,
                    pumpedText: '$u w y = a^{p-r} b^{2p-s} c^{4p}$',
                    contradiction: '$\\#_c = 4p$ 未变，但 $r \\ge 1$ 致 $4\\#_a < 4p$ 或 $s \\ge 1$ 致 $2\\#_b < 4p$，故 $uwy \\notin L$！',
                  },
                  {
                    label: '情形 2：$vwx$ 不含 $a$（落在 $b^{2p} c^{4p}$ 内）',
                    splitDesc: '$|vwx| \\le p < 2p$ 无法触及 $a$，设 $vx$ 含 $s$ 个 $b$、$t$ 个 $c$（$s + t \\ge 1$）。',
                    segments: [
                      { text: '$a^p b^{\\cdots}$', role: 'u' },
                      { text: '$v$（仅含 $b, c$）', role: 'v' },
                      { text: '$w$', role: 'w' },
                      { text: '$x$（仅含 $b, c$）', role: 'x' },
                      { text: '$c^{\\cdots}$', role: 'y' },
                    ],
                    pumpI: 0,
                    pumpedText: '$u w y = a^p b^{2p-s} c^{4p-t}$',
                    contradiction: '$\\#_a = p$ 未变，但 $s \\ge 1$ 致 $\\#_b < 2p$ 或 $t \\ge 1$ 致 $\\#_c < 4p$，故 $uwy \\notin L$！',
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
    id: 'hw11-4',
    hwNumber: 11,
    hwTitle: '第十一次作业 · CFL 泵引理、封闭性与 CYK 算法',
    numberLabel: '第 4 题',
    unit: 'unit2',
    lectureId: 'lec11',
    title: '用 CYK 算法判定 $w = aabab$ 是否属于给定 CNF 文法',
    tags: ['封闭性与CYK'],
    statement: [
      {
        type: 'prose',
        text: '给定 CNF 文法 $G$：$S \\to AB \\mid BC,\\; A \\to BA \\mid a,\\; B \\to CC \\mid b,\\; C \\to AB \\mid a$，以及串 $w = aabab$。使用 CYK 算法判断 $w \\in L(G)$ 是否成立。',
      },
    ],
    strategy:
      '先做**右部倒查表**防漏：$AB \\mapsto \\{S, C\\}$、$BA \\mapsto \\{A\\}$、$BC \\mapsto \\{S\\}$、$CC \\mapsto \\{B\\}$；再自底向上从长度 $1$ 填到长度 $5$，点击下方 CYK 金字塔任意格子即可逐一验算每个切分点 $k$！',
    solution: [
      {
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'cyk',
              data: {
                title: 'HW11 第 4 题：$w = aabab$ 的完整 CYK 动态规划表（点击任意格查看来源）',
                word: 'aabab',
                productions: [
                  { lhs: 'S', rhs: ['AB', 'BC'] },
                  { lhs: 'A', rhs: ['BA', 'a'] },
                  { lhs: 'B', rhs: ['CC', 'b'] },
                  { lhs: 'C', rhs: ['AB', 'a'] },
                ],
                accepted: true,
                cells: [
                  { i: 1, j: 1, vars: ['A', 'C'], derivations: ['单字符 `a`：$A \\to a,\\; C \\to a$'] },
                  { i: 2, j: 2, vars: ['A', 'C'], derivations: ['单字符 `a`：$A \\to a,\\; C \\to a$'] },
                  { i: 3, j: 3, vars: ['B'], derivations: ['单字符 `b`：$B \\to b$'] },
                  { i: 4, j: 4, vars: ['A', 'C'], derivations: ['单字符 `a`：$A \\to a,\\; C \\to a$'] },
                  { i: 5, j: 5, vars: ['B'], derivations: ['单字符 `b`：$B \\to b$'] },
                  {
                    i: 1,
                    j: 2,
                    vars: ['B'],
                    derivations: ['$k=1$：$X_{1,1} \\times X_{2,2} = \\{A, C\\} \\times \\{A, C\\}$ 含 $CC \\implies B \\to CC$'],
                  },
                  {
                    i: 2,
                    j: 3,
                    vars: ['S', 'C'],
                    derivations: ['$k=2$：$X_{2,2} \\times X_{3,3} = \\{A, C\\} \\times \\{B\\}$ 含 $AB \\implies S, C \\to AB$'],
                  },
                  {
                    i: 3,
                    j: 4,
                    vars: ['S', 'A'],
                    derivations: ['$k=3$：$X_{3,3} \\times X_{4,4} = \\{B\\} \\times \\{A, C\\}$ 含 $BA, BC \\implies A \\to BA,\\; S \\to BC$'],
                  },
                  {
                    i: 4,
                    j: 5,
                    vars: ['S', 'C'],
                    derivations: ['$k=4$：$X_{4,4} \\times X_{5,5} = \\{A, C\\} \\times \\{B\\}$ 含 $AB \\implies S, C \\to AB$'],
                  },
                  {
                    i: 1,
                    j: 3,
                    vars: ['B'],
                    derivations: [
                      '$k=1$：$X_{1,1} \\times X_{2,3} = \\{A, C\\} \\times \\{S, C\\}$ 含 $CC \\implies B \\to CC$',
                      '$k=2$：$X_{1,2} \\times X_{3,3} = \\{B\\} \\times \\{B\\} \\implies \\emptyset$',
                    ],
                  },
                  {
                    i: 2,
                    j: 4,
                    vars: ['B'],
                    derivations: [
                      '$k=2$：$X_{2,2} \\times X_{3,4} = \\{A, C\\} \\times \\{S, A\\} \\implies \\emptyset$',
                      '$k=3$：$X_{2,3} \\times X_{4,4} = \\{S, C\\} \\times \\{A, C\\}$ 含 $CC \\implies B \\to CC$',
                    ],
                  },
                  {
                    i: 3,
                    j: 5,
                    vars: ['S', 'C'],
                    derivations: [
                      '$k=3$：$X_{3,3} \\times X_{4,5} = \\{B\\} \\times \\{S, C\\}$ 含 $BC \\implies S \\to BC$',
                      '$k=4$：$X_{3,4} \\times X_{5,5} = \\{S, A\\} \\times \\{B\\}$ 含 $AB \\implies S, C \\to AB$',
                    ],
                  },
                  {
                    i: 1,
                    j: 4,
                    vars: ['S', 'A', 'C'],
                    derivations: [
                      '$k=1$：$X_{1,1} \\times X_{2,4} = \\{A, C\\} \\times \\{B\\}$ 含 $AB \\implies S, C$',
                      '$k=2$：$X_{1,2} \\times X_{3,4} = \\{B\\} \\times \\{S, A\\}$ 含 $BA \\implies A$',
                      '$k=3$：$X_{1,3} \\times X_{4,4} = \\{B\\} \\times \\{A, C\\}$ 含 $BA, BC \\implies S, A$',
                    ],
                  },
                  {
                    i: 2,
                    j: 5,
                    vars: ['B'],
                    derivations: [
                      '$k=2$：$X_{2,2} \\times X_{3,5} = \\{A, C\\} \\times \\{S, C\\}$ 含 $CC \\implies B$',
                      '$k=3$：$X_{2,3} \\times X_{4,5} = \\{S, C\\} \\times \\{S, C\\}$ 含 $CC \\implies B$',
                      '$k=4$：$X_{2,4} \\times X_{5,5} = \\{B\\} \\times \\{B\\} \\implies \\emptyset$',
                    ],
                  },
                  {
                    i: 1,
                    j: 5,
                    vars: ['S', 'C'],
                    derivations: [
                      '$k=1$：$X_{1,1} \\times X_{2,5} = \\{A, C\\} \\times \\{B\\}$ 含 $AB \\implies S, C$',
                      '$k=2$：$X_{1,2} \\times X_{3,5} = \\{B\\} \\times \\{S, C\\}$ 含 $BC \\implies S$',
                      '$k=3$：$X_{1,3} \\times X_{4,5} = \\{B\\} \\times \\{S, C\\}$ 含 $BC \\implies S$',
                      '$k=4$：$X_{1,4} \\times X_{5,5} = \\{S, A, C\\} \\times \\{B\\}$ 含 $AB \\implies S, C$',
                    ],
                  },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '因为顶层单元格 $X_{1,5} = \\{S, C\\}$ 包含开始符号 $S$，所以 **$w = aabab \\in L(G)$**！',
          },
        ],
      },
    ],
  },
]
