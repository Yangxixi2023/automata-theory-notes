import { Problem } from '../../types'

export const PROBLEMS_HW01: Problem[] = [
  {
    id: 'hw01-1',
    hwNumber: 1,
    hwTitle: '第一次作业 · 基础知识与代数结构',
    numberLabel: '第 1 题',
    unit: 'unit1',
    lectureId: 'lec01',
    title: '证明两个有限半群 $(S, *)$ 与 $(T, \\circ)$ 同构',
    tags: ['代数结构', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '设集合 $S = \\{a, b, c\\},\\; T = \\{x, y, z\\}$，在 $S$ 上定义二元运算 $*$，在 $T$ 上定义二元运算 $\\circ$，其运算表如下所示。求证：半群 $(S, *)$ 和 $(T, \\circ)$ 同构。',
      },
      {
        type: 'table',
        caption: '半群 $(S, *)$ 运算表',
        headers: ['$*$', '$a$', '$b$', '$c$'],
        rows: [
          ['$a$', '$a$', '$b$', '$c$'],
          ['$b$', '$b$', '$c$', '$a$'],
          ['$c$', '$c$', '$a$', '$b$'],
        ],
      },
      {
        type: 'table',
        caption: '半群 $(T, \\circ)$ 运算表',
        headers: ['$\\circ$', '$x$', '$y$', '$z$'],
        rows: [
          ['$x$', '$z$', '$x$', '$y$'],
          ['$y$', '$x$', '$y$', '$z$'],
          ['$z$', '$y$', '$z$', '$x$'],
        ],
      },
    ],
    strategy:
      '证明有限代数系统同构的铁律：**先找不变量（单位元、幂等元、元素的阶）锁定双射 $f$**，再逐格验证保运算性 $f(u * v) = f(u) \\circ f(v)$。在 $S$ 中 $a$ 是单位元，在 $T$ 中 $y$ 是单位元，必有 $f(a)=y$！',
    solution: [
      {
        label: '第 1 步：识别 3 阶循环群 $\\mathbb{Z}_3$ 结构并锁定双射 $f$',
        blocks: [
          {
            type: 'prose',
            text: '观察两张运算表的代数结构：\n- 在 $(S, *)$ 中，$a$ 所在的行与列完全复制表头，故 **$a$ 是唯一单位元**；其余两元满足 $b * b = c,\\; b * c = a,\\; c * c = b$，即 $b$ 的阶为 $3$（$b^1 = b,\\; b^2 = c,\\; b^3 = a$）。将 $a, b, c$ 分别对应 $0, 1, 2$，可知 $(S, *) \\cong (\\mathbb{Z}_3, +_3)$。\n- 在 $(T, \\circ)$ 中，$y$ 所在的行与列完全复制表头，故 **$y$ 是唯一单位元**；其余两元满足 $x \\circ x = z,\\; x \\circ z = y,\\; z \\circ z = x$，即 $x$ 的阶亦为 $3$（$x^1 = x,\\; x^2 = z,\\; x^3 = y$）。将 $y, x, z$ 分别对应 $0, 1, 2$，可知 $(T, \\circ) \\cong (\\mathbb{Z}_3, +_3)$。\n\n任何同构映射必把单位元映到单位元（$f(a) = y$），并将生成元 $b$ 映为 $T$ 中的生成元（取 $f(b) = x$）；由此被迫决定 $f(c) = f(b * b) = f(b) \\circ f(b) = x \\circ x = z$：',
          },
          {
            type: 'math',
            label: '构造双射 $f : S \\to T$',
            latex: 'f(a) = y, \\qquad f(b) = x, \\qquad f(c) = z',
          },
          {
            type: 'prose',
            text: '显然 $f$ 既是单射又是满射（一一对应），故 $f$ 是 $S$ 到 $T$ 的双射。（注：由 $\\mathbb{Z}_3$ 的自同构 $k \\mapsto -k \\pmod 3$，另一生成元选择 $g(a)=y,\\; g(b)=z,\\; g(c)=x$ 同样构成同构。）',
          },
        ],
      },
      {
        label: '第 2 步：逐项验证同态条件 $f(u * v) = f(u) \\circ f(v)$',
        blocks: [
          {
            type: 'table',
            caption: '全部 9 对元素的保运算验证表',
            headers: ['$(u, v)$', '$u * v$', '$f(u * v)$', '$f(u) \\circ f(v)$', '是否相等'],
            rows: [
              ['$(a, a)$', '$a$', '$y$', '$y \\circ y = y$', '✓'],
              ['$(a, b)$', '$b$', '$x$', '$y \\circ x = x$', '✓'],
              ['$(a, c)$', '$c$', '$z$', '$y \\circ z = z$', '✓'],
              ['$(b, a)$', '$b$', '$x$', '$x \\circ y = x$', '✓'],
              ['$(b, b)$', '$c$', '$z$', '$x \\circ x = z$', '✓'],
              ['$(b, c)$', '$a$', '$y$', '$x \\circ z = y$', '✓'],
              ['$(c, a)$', '$c$', '$z$', '$z \\circ y = z$', '✓'],
              ['$(c, b)$', '$a$', '$y$', '$z \\circ x = y$', '✓'],
              ['$(c, c)$', '$b$', '$x$', '$z \\circ z = x$', '✓'],
            ],
          },
          {
            type: 'prose',
            text: '因为 $f: S \\to T$ 是双射且对所有 $u, v \\in S$ 均有 $f(u * v) = f(u) \\circ f(v)$，故半群 $(S, *)$ 与 $(T, \\circ)$ 同构。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw01-2',
    hwNumber: 1,
    hwTitle: '第一次作业 · 基础知识与代数结构',
    numberLabel: '第 2 题',
    unit: 'unit1',
    lectureId: 'lec01',
    title: '证明奇偶校验映射 $f : (A^*, \\cdot) \\to (A, +)$ 是同态但非同构',
    tags: ['代数结构', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '设 $A = \\{0, 1\\}$，半群 $(A^*, \\cdot)$ 和 $(A, +)$，其中 $\\cdot$ 是字符串连接运算，$+$ 为模 $2$ 加法（$0+0=0,\\; 0+1=1,\\; 1+0=1,\\; 1+1=0$）。定义函数 $f: A^* \\to A$ 为：',
      },
      {
        type: 'math',
        latex: 'f(\\alpha) = \\begin{cases} 1, & \\text{如果 } \\alpha \\text{ 中有奇数个 } 1 \\\\ 0, & \\text{如果 } \\alpha \\text{ 中有偶数个 } 1 \\end{cases}',
      },
      {
        type: 'prose',
        text: '求证：$f$ 是同态映射，但不是同构。',
      },
    ],
    strategy:
      '同态 = 保运算（只需验证 $f(\\alpha \\cdot \\beta) = f(\\alpha) + f(\\beta)$）；非同构 = 否定双射（直接举两个不同串映射到同一元素否定单射）。代数上看，$f$ 是自由幺半群 $(A^*, \\cdot)$ 到异或群 $(\\mathbb{Z}_2, \\oplus)$ 的奇偶校验满同态！',
    solution: [
      {
        label: '1. 证明 $f$ 是同态映射（XOR 奇偶校验同态）',
        blocks: [
          {
            type: 'prose',
            text: '对任意 $\\alpha, \\beta \\in A^*$，记 $n_1(w)$ 为串 $w$ 中字符 `1` 的个数。代数上，$(A, +)$ 正是 $2$ 阶异或群 $(\\mathbb{Z}_2, \\oplus)$，而映射 $f(w) = n_1(w) \\bmod 2$ 恰为将串中各位作模 $2$ 异或累加。由字符串连接运算的定义，连接后的串 $\\alpha \\cdot \\beta$ 中 `1` 的总数为 $n_1(\\alpha \\cdot \\beta) = n_1(\\alpha) + n_1(\\beta)$，从而：',
          },
          {
            type: 'math',
            latex: 'f(\\alpha \\cdot \\beta) = \\big(n_1(\\alpha) + n_1(\\beta)\\big) \\bmod 2 = \\big(n_1(\\alpha) \\bmod 2\\big) + \\big(n_1(\\beta) \\bmod 2\\big) = f(\\alpha) + f(\\beta)',
          },
          {
            type: 'prose',
            text: '也可按 $n_1(\\alpha), n_1(\\beta)$ 的 $4$ 种奇偶组合逐一核对运算表：',
          },
          {
            type: 'list',
            items: [
              '偶 $+$ 偶 $=$ 偶：$f(\\alpha\\beta) = 0 = 0 + 0 = f(\\alpha) + f(\\beta)$；',
              '偶 $+$ 奇 $=$ 奇：$f(\\alpha\\beta) = 1 = 0 + 1 = f(\\alpha) + f(\\beta)$；',
              '奇 $+$ 偶 $=$ 奇：$f(\\alpha\\beta) = 1 = 1 + 0 = f(\\alpha) + f(\\beta)$；',
              '奇 $+$ 奇 $=$ 偶：$f(\\alpha\\beta) = 0 = 1 + 1 = f(\\alpha) + f(\\beta)$。',
            ],
          },
          {
            type: 'prose',
            text: '因此对一切 $\\alpha, \\beta \\in A^*$ 均有 $f(\\alpha \\cdot \\beta) = f(\\alpha) + f(\\beta)$，$f$ 是半群同态（且因 $f(0)=0,\\; f(1)=1$，它还是满同态；其原像 $f^{-1}(1)$ 与 $f^{-1}(0)$ 正对应于第二次作业第 4 题中 $2$ 状态奇偶 DFA 的两个状态！）。',
          },
        ],
      },
      {
        label: '2. 证明 $f$ 不是同构',
        blocks: [
          {
            type: 'prose',
            text: '取两个不同的字符串 $\\alpha_1 = 0,\\; \\alpha_2 = 00 \\in A^*$（或 $\\varepsilon$ 与 $11$），它们含 `1` 的个数均为偶数，故 $f(0) = f(00) = 0$。这说明 $f$ **不是单射**，因而不是双射，故 $f$ 不是同构。（从集合基数角度看，$|A^*| = \\aleph_0 \\neq 2 = |A|$ 亦直接排除了任何双射存在的可能。）$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw01-3',
    hwNumber: 1,
    hwTitle: '第一次作业 · 基础知识与代数结构',
    numberLabel: '第 3 题',
    unit: 'unit1',
    lectureId: 'lec01',
    title: '判断四个字符串是否属于克林闭包 $L^*$',
    tags: ['语言运算'],
    statement: [
      {
        type: 'prose',
        text: '设语言 $L = \\{ab, aa, baa\\}$。请判断下列四个字符串中，哪些是在 $L^*$ 中的？\n1. `abaabaaabaa`\n2. `aaaabaaaa`\n3. `baaaaabaaaab`\n4. `baaaaabaa`',
      },
    ],
    strategy:
      '观察词典 $L = \\{ab, aa, baa\\}$ 的**前缀码（Prefix-Free Code）性质**：以 `b` 开头的词只有 `baa`，以 `ab` 开头的只有 `ab`，以 `aa` 开头的只有 `aa`！任意两词互不为前缀，因此**从左到右贪心切分唯一确定且绝无回溯**！',
    solution: [
      {
        label: '第 1 步：证明 $L$ 是前缀码（保证贪心切分充要且无回溯）',
        blocks: [
          {
            type: 'prose',
            text: '检查词典 $L = \\{ab, aa, baa\\}$ 中任意两个不同的词 $u, v \\in L$：\n- 以 `b` 开头的词仅有 `baa`，不可能与其他词互为前缀；\n- 以 `a` 开头的两词 `ab` 与 `aa` 在第 $2$ 个字符即发生分叉，互不为前缀。\n\n因此 $L$ 是一个**前缀码**。若任意非空串 $w \\in L^*$ 存在两种分解 $w = u_1 x = u_2 y$（其中 $u_1, u_2 \\in L,\\; x, y \\in L^*$），则 $u_1$ 与 $u_2$ 必有一者是另一者的前缀；由前缀码性质立即迫使 $u_1 = u_2$，进而 $x = y$。按长度归纳可知：**每个属于 $L^*$ 的串都有唯一的从左向右词典切分**；一旦某步无法按规则切出 $L$ 中的词，即可严格断定该串不属于 $L^*$（无需任何回溯！）。',
          },
        ],
      },
      {
        label: '第 2 步：对四个字符串逐一执行唯一切分判定',
        blocks: [
          {
            type: 'prose',
            text: '唯一切分规则：遇首字母 `b` 必切 `baa`；遇前两位 `ab` 必切 `ab`；遇前两位 `aa` 必切 `aa`。',
          },
          {
            type: 'table',
            caption: '四串逐一唯一切分判定表',
            headers: ['待测字符串', '从左向右唯一切分过程', '结论'],
            rows: [
              ['`abaabaaabaa`', '`ab` · `aa` · `baa` · `ab` · `aa`（$5$ 个词均 $\\in L$）', '**是**（$\\in L^5 \\subseteq L^*$）'],
              ['`aaaabaaaa`', '`aa` · `aa` · `baa` · `aa`（$4$ 个词均 $\\in L$）', '**是**（$\\in L^4 \\subseteq L^*$）'],
              ['`baaaaabaaaab`', '`baa` · `aa` · `ab` · `aa` · `aa` · **`b`**（末尾余单个 `b`，长度不足以匹配 `baa`）', '**否**（$\\notin L^*$）'],
              ['`baaaaabaa`', '`baa` · `aa` · `ab` · `aa`（$4$ 个词均 $\\in L$）', '**是**（$\\in L^4 \\subseteq L^*$）'],
            ],
          },
          {
            type: 'prose',
            text: '综上所述，第 1、2、4 个字符串属于 $L^*$，第 3 个字符串不属于 $L^*$。',
          },
        ],
      },
    ],
  },
]
