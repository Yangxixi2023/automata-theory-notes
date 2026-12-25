import { Problem } from '../../types'

export const PROBLEMS_HW14: Problem[] = [
  {
    id: 'hw14-1',
    hwNumber: 14,
    hwTitle: '第十四次作业 · 停机问题、Rice 定理与不可判定归约',
    numberLabel: '第 1 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '图灵机停机问题的语言表达、$\\text{RE} \\setminus \\text{REC}$ 证明与不可判定性',
    tags: ['不可判定与归约', '归纳与证明'],
    statement: [
      {
        type: 'prose',
        text: '图灵机停机问题是指：任给图灵机 $M$ 和输入字符串 $w$，试问对于 $w$，$M$ 能够停机吗？\n(1) 请写出该问题对应的语言；\n(2) 求证：该问题对应的语言是递归可枚举语言但不是递归语言；\n(3) 在 (2) 的基础上，该问题是 ________（可/不可）判定的。',
      },
    ],
    strategy:
      '证 $\\text{RE}$ 靠**通用图灵机直接模拟**（只要 $M$ 停机就立刻接受）；证非 $\\text{REC}$ 有**双路线**——路线 A（判定器归约）：假设停机可判定，就能先判停机再安全模拟 $M(w)$ 从而判定 $L_u$；路线 B（直接映射归约 $L_u \\le_m L_{\\text{halt}}$）：把 $M$ 的一切**非接受停机**重定向进死循环态 $q_{\\text{loop}}$，使“$M$ 接受 $w$”与“$M\'$ 在 $w$ 上停机”严格等价！',
    solution: [
      {
        label: '(1) 停机问题对应的语言 $L_{\\text{halt}}$',
        blocks: [
          {
            type: 'math',
            latex: 'L_{\\text{halt}} = \\{\\, \\langle M, w \\rangle \\;\\big|\\; \\text{图灵机 } M \\text{ 在输入 } w \\text{ 上会在有限步内停机} \\,\\}',
          },
          {
            type: 'prose',
            text: '（采用课程二进制编码亦可写作 $L_{\\text{halt}} = \\{\\text{code}(M)111w \\mid M \\text{ 在输入 } w \\text{ 上停机}\\}$。）',
          },
        ],
      },
      {
        label: '(2) 证明 $L_{\\text{halt}} \\in \\text{RE} \\setminus \\text{REC}$',
        blocks: [
          {
            type: 'prose',
            text: '**第一步：证明 $L_{\\text{halt}} \\in \\text{RE}$（递归可枚举）**\n构造改造后的通用图灵机 $U_H$：输入 $\\langle M, w \\rangle$ 后逐拍模拟 $M$ 运行于 $w$。一旦 $M$ 在有限步内**停机**（无论停在终态还是非终态），$U_H$ 立即转入自己的接受态并停机；若 $M$ 在 $w$ 上永不停机，则 $U_H$ 亦永不停机（不接受）。因此 $L(U_H) = L_{\\text{halt}}$，故 $L_{\\text{halt}} \\in \\text{RE}$。',
          },
          {
            type: 'prose',
            text: '**第二步：证明 $L_{\\text{halt}} \\notin \\text{REC}$（给出两种等价标准证法）**',
          },
          {
            type: 'list',
            items: [
              '**证法 A（判定器归约 / 图灵归约）**：反设 $L_{\\text{halt}} \\in \\text{REC}$，则存在总停机图灵机 $H$ 判定 $L_{\\text{halt}}$。利用 $H$ 构造总停机判定器 $U_{\\text{dec}}$ 来判定通用语言 $L_u = \\{\\langle M, w \\rangle \\mid w \\in L(M)\\}$：\n  1. 对输入 $\\langle M, w \\rangle$，先调用必停机的 $H(\\langle M, w \\rangle)$；\n  2. 若 $H$ 回答“否”（$M$ 在 $w$ 上永不停机，故绝不可能接受 $w$），$U_{\\text{dec}}$ 直接**拒绝并停机**；\n  3. 若 $H$ 回答“是”（$M$ 必在有限步内停机），则安全地模拟 $M(w)$ 直至停机：若 $M$ 停在接受态则 $U_{\\text{dec}}$ 接受，否则拒绝。\n  显然 $U_{\\text{dec}}$ 对一切输入必停机且 $L(U_{\\text{dec}}) = L_u$，与已知的 $L_u \\notin \\text{REC}$ 矛盾！',
              '**证法 B（直接映射归约 $L_u \\le_m L_{\\text{halt}}$）**：给定任意 $\\langle M, w \\rangle$，通过纯机械语法变换构造新图灵机 $M\'$——新增死循环态 $q_{\\text{loop}}$，**将 $M$ 中所有非接受态 $q \\notin F$ 上原本无定义（会拒绝停机）的转移全部补齐为跳转至 $q_{\\text{loop}}$**，并令 $\\delta\'(q_{\\text{loop}}, X) = (q_{\\text{loop}}, X, S)$（$\\forall X \\in \\Gamma$）；所有接受态 $q \\in F$ 保持无出边（一旦进入立刻停机）。输出映射 $f(\\langle M, w \\rangle) = \\langle M\', w \\rangle$。',
            ],
          },
          {
            type: 'table',
            caption: '直接映射归约 $L_u \\le_m L_{\\text{halt}}$ 行为真值对照表（输入 $\\langle M, w \\rangle \\mapsto \\langle M\', w \\rangle$）',
            headers: ['原输入归属 $\\langle M, w \\rangle$', '$M$ 在 $w$ 上的原始行为', '构造机 $M\'$ 在 $w$ 上的行为', '目标归属 $\\langle M\', w \\rangle$'],
            rows: [
              ['$\\langle M, w \\rangle \\in L_u$', '有限步内进入终态 $q \\in F$ 接受停机', '沿完全相同的计算路径进入 $q \\in F$ 并**停机**', '$\\langle M\', w \\rangle \\in L_{\\text{halt}}$'],
              ['$\\langle M, w \\rangle \\notin L_u$（拒绝停机）', '有限步内停于非终态 $q \\notin F$', '在停机点被重定向入 $q_{\\text{loop}}$，**永不停机**', '$\\langle M\', w \\rangle \\notin L_{\\text{halt}}$'],
              ['$\\langle M, w \\rangle \\notin L_u$（死循环）', '永不进入终态且永不停机', '同步沿原路径无限运行，**永不停机**', '$\\langle M\', w \\rangle \\notin L_{\\text{halt}}$'],
            ],
          },
          {
            type: 'prose',
            text: '由此严格成立 $\\langle M, w \\rangle \\in L_u \\iff \\langle M\', w \\rangle \\in L_{\\text{halt}}$，即 $L_u \\le_m L_{\\text{halt}}$。因为 $\\text{REC}$ 对映射归约封闭且 $L_u \\notin \\text{REC}$，立得 $L_{\\text{halt}} \\notin \\text{REC}$。$\\square$',
          },
        ],
      },
      {
        label: '(3) 判定性结论',
        blocks: [
          {
            type: 'prose',
            text: '一个判定问题可判定当且仅当其对应语言为递归语言（$\\text{REC}$）。由 (2) 知 $L_{\\text{halt}} \\in \\text{RE} \\setminus \\text{REC}$，故图灵机停机问题是**不可**判定的（但属于半可判定 / 部分可判定问题）。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw14-2',
    hwNumber: 14,
    hwTitle: '第十四次作业 · 停机问题、Rice 定理与不可判定归约',
    numberLabel: '第 2 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '证明“图灵机接受所有回文串（$L_{\\text{pal}} \\subseteq L(M)$）”问题是不可判定的',
    tags: ['不可判定与归约'],
    statement: [
      {
        type: 'prose',
        text: '考虑问题 $P$：给定图灵机 $M$，$M$ 满足对所有的回文串作为输入，它都能输出接受吗（即 $L_{\\text{pal}} \\subseteq L(M)$）？求证：问题 $P$ 是不可判定的。',
      },
    ],
    strategy:
      '一眼识别这是纯粹关于**语言 $L(M)$ 的语义性质**（只看 $L(M)$ 包含什么串，不关心 $M$ 内部状态数或纸带怎么写——这正是 **Rice 定理适用**的典型场景，对比第 3 题！）。先用 Rice 定理两行秒杀，再附手写映射归约 $L_u \\le_m P$ 双保险！',
    solution: [
      {
        label: '法一：Rice 定理（语义性质 + 非平凡性，最简洁）',
        blocks: [
          {
            type: 'prose',
            text: '记回文串语言为 $L_{\\text{pal}} = \\{x \\in \\Sigma^* \\mid x = x^R\\}$，定义递归可枚举语言族的性质：',
          },
          {
            type: 'math',
            latex: '\\mathcal{P} = \\{\\, L \\in \\text{RE} \\;\\big|\\; L_{\\text{pal}} \\subseteq L \\,\\}',
          },
          {
            type: 'list',
            items: [
              '**语义性（为何 Rice 定理适用）**：对任意两台图灵机 $M_1, M_2$，只要 $L(M_1) = L(M_2)$，必有 $L_{\\text{pal}} \\subseteq L(M_1) \\iff L_{\\text{pal}} \\subseteq L(M_2)$。该判定只取决于语言 $L(M)$ 本身，与 $M$ 的具体转移表或运行过程无关。',
              '**非平凡性（非空且非全体 $\\text{RE}$）**：\n  - 全语言 $\\Sigma^* \\in \\text{RE}$ 显然包含一切回文串，故 $\\Sigma^* \\in \\mathcal{P}$（$\\mathcal{P} \\neq \\emptyset$）；\n  - 空语言 $\\emptyset \\in \\text{RE}$ 不含回文串 $0$，故 $\\emptyset \\notin \\mathcal{P}$（$\\mathcal{P} \\neq \\text{RE}$）。',
            ],
          },
          {
            type: 'prose',
            text: '由 Rice 定理，所有递归可枚举语言的非平凡语义性质均不可判定，故语言 $L_P = \\{\\langle M \\rangle \\mid L(M) \\in \\mathcal{P}\\}$ 不是递归语言，问题 $P$ 不可判定。$\\square$',
          },
        ],
      },
      {
        label: '法二：直接映射归约 $L_u \\le_m L_P$',
        blocks: [
          {
            type: 'prose',
            text: '对任意输入 $\\langle M, w \\rangle$，机械构造新图灵机 $M\'$：在任意输入 $x \\in \\Sigma^*$ 上，$M\'$ 忽略 $x$，转而模拟 $M$ 运行于 $w$；若 $M$ 接受 $w$，则 $M\'$ 接受 $x$（否则不接受）。',
          },
          {
            type: 'table',
            caption: '映射归约 $L_u \\le_m L_P$ 行为真值对照表（$\\langle M, w \\rangle \\mapsto \\langle M\' \\rangle$）',
            headers: ['原输入归属 $\\langle M, w \\rangle$', '构造机 $M\'$ 在任意输入 $x$ 上的行为', '接受语言 $L(M\')$', '目标归属 $\\langle M\' \\rangle$'],
            rows: [
              ['$\\langle M, w \\rangle \\in L_u$', '模拟 $M(w)$ 必在有限步接受，从而接受一切 $x$', '$L(M\') = \\Sigma^*$', '$L_{\\text{pal}} \\subseteq \\Sigma^* \\implies \\langle M\' \\rangle \\in L_P$'],
              ['$\\langle M, w \\rangle \\notin L_u$', '模拟 $M(w)$ 永不接受，从而拒绝或不停机于一切 $x$', '$L(M\') = \\emptyset$', '$L_{\\text{pal}} \\not\\subseteq \\emptyset \\implies \\langle M\' \\rangle \\notin L_P$'],
            ],
          },
          {
            type: 'prose',
            text: '于是 $\\langle M, w \\rangle \\in L_u \\iff \\langle M\' \\rangle \\in L_P$，即 $L_u \\le_m L_P$。由 $L_u \\notin \\text{REC}$ 推知 $L_P \\notin \\text{REC}$，故问题 $P$ 不可判定。$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw14-3',
    hwNumber: 14,
    hwTitle: '第十四次作业 · 停机问题、Rice 定理与不可判定归约',
    numberLabel: '第 3 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '证明“空输入下运行过程中写下至少一个 $1$”不是递归语言',
    tags: ['不可判定与归约'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。求证：由图灵机编码构成的语言\n$$L = \\{\\, \\langle M \\rangle \\;\\big|\\; \\text{当输入为 } \\varepsilon \\text{ 时，} M \\text{ 会在计算过程中在纸带某处写下至少一个 } 1 \\,\\}$$\n不是递归语言。',
      },
    ],
    strategy:
      '**极高危陷阱警告**：本题与第 2 题有本质区别——**绝不能直接套 Rice 定理**！因为“运行过程中是否写下字符 $1$”是关于机器**运行行为**的非语义性质，而非仅依赖语言 $L(M)$。必须手写映射归约 $L_u \\le_m L$，并用**字母表重命名（把模拟中的 $1$ 换成替身符号 $\\hat{1}$）**彻底杜绝模拟期间意外写出 $1$！',
    solution: [
      {
        blocks: [
          {
            type: 'theorem',
            kind: '命题',
            title: '为何 Rice 定理在本题彻底失效？',
            body: '构造两台接受**完全相同空语言** $L(M_1) = L(M_2) = \\emptyset$ 的图灵机：\n- $M_1$：在任意输入上先在纸带首格写下 $1$，随后直接拒绝停机 $\\implies \\langle M_1 \\rangle \\in L$；\n- $M_2$：在任意输入上什么也不写，立刻拒绝停机 $\\implies \\langle M_2 \\rangle \\notin L$。\n尽管 $L(M_1) = L(M_2)$，二者在 $L$ 中的归属却相反！因此 $L$ **不是关于语言 $L(M)$ 的语义性质**，Rice 定理的前提不满足，必须直接手写归约。',
          },
          {
            type: 'prose',
            text: '**直接映射归约 $L_u \\le_m L$（核心技巧：符号屏蔽 $1 \\mapsto \\hat{1}$）**\n给定任意图灵机 $M$（带字母表 $\\Gamma$）和输入串 $w$，引入一个不在 $\\Gamma$ 中的全新替身符号 $\\hat{1} \\notin \\Gamma$，令屏蔽字母表 $\\Gamma\' = (\\Gamma \\setminus \\{1\\}) \\cup \\{\\hat{1}\\}$（注意 $1 \\notin \\Gamma\'$），并把串 $w$ 中的所有 $1$ 替换为 $\\hat{1}$ 得到 $\\hat{w}$。机械构造新图灵机 $M\'$，它在空输入 $\\varepsilon$ 上按三步执行：\n1. **写入编码输入**：在空白纸带上逐格写下常量串 $\\hat{w}$（全程仅使用 $\\Gamma\'$ 中符号，绝不写 $1$）；\n2. **屏蔽态忠实模拟**：将读写头移回首端，用“$1$ 全替换为 $\\hat{1}$”后的转移表在 $\\Gamma\'$ 上逐步模拟 $M$ 运行于 $\\hat{w}$（此阶段纸带上依然**绝不会写下真正的 $1$**）；\n3. **接受时触发写 $1$**：将 $M$ 的全部接受态统一改为跳转至新状态 $q_{\\text{write}}$——一旦模拟到达接受态，$q_{\\text{write}}$ 在当前格**写下真正的字符 $1$** 并停机！',
          },
          {
            type: 'table',
            caption: '映射归约 $L_u \\le_m L$ 行为真值对照表（$\\langle M, w \\rangle \\mapsto \\langle M\' \\rangle$）',
            headers: ['原输入归属 $\\langle M, w \\rangle$', '构造机 $M\'$ 在空输入 $\\varepsilon$ 上的纸带行为', '是否写下过字符 $1$', '目标归属 $\\langle M\' \\rangle$'],
            rows: [
              ['$\\langle M, w \\rangle \\in L_u$', '步骤 2 必在有限步到达 $M$ 的原接受态，触发 $q_{\\text{write}}$ 在纸带写下 $1$ 后停机', '**是**（由 $q_{\\text{write}}$ 写出）', '$\\langle M\' \\rangle \\in L$'],
              ['$\\langle M, w \\rangle \\notin L_u$', '步骤 2 永不进入原接受态（拒绝停机或死循环），全程仅读写 $\\Gamma\'$ 中符号', '**否**（因 $1 \\notin \\Gamma\'$）', '$\\langle M\' \\rangle \\notin L$'],
            ],
          },
          {
            type: 'prose',
            text: '从 $\\langle M, w \\rangle$ 到 $\\langle M\' \\rangle$ 的构造完全机械可计算，且严格满足 $\\langle M, w \\rangle \\in L_u \\iff \\langle M\' \\rangle \\in L$，即 $L_u \\le_m L$。若 $L \\in \\text{REC}$ 则必推出 $L_u \\in \\text{REC}$，矛盾！因此 $L$ 不是递归语言。（延伸注：容易通过通用图灵机逐步模拟 $M(\\varepsilon)$ 并在其首次写出 $1$ 时立刻接受，故 $L \\in \\text{RE} \\setminus \\text{REC}$。）$\\square$',
          },
        ],
      },
    ],
  },
  {
    id: 'hw14-4',
    hwNumber: 14,
    hwTitle: '第十四次作业 · 停机问题、Rice 定理与不可判定归约',
    numberLabel: '第 4 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '判断“$L(M)$ 是有穷语言”是否部分可判定（$\\text{RE}$）并严格证明',
    tags: ['不可判定与归约'],
    statement: [
      {
        type: 'prose',
        text: '考虑问题 $P$：给定图灵机 $M$，$M$ 所接受的语言 $L(M)$ 是有穷的（即 $L_{\\text{fin}} = \\{\\langle M \\rangle \\mid |L(M)| < \\infty\\}$）。问题 $P$ 是**部分可判定**的吗？说明理由。',
      },
    ],
    strategy:
      '直觉先判：验证 $L(M)$ 有穷意味着要确认超过某个界限后的**无穷多个串全都不被接受**，靠模拟永远等不到尽头——因此它**连部分可判定（$\\text{RE}$）都不是**！注意：**仅用 Rice 定理或 $L_u \\le_m L_{\\text{fin}}$ 只能证不可判定（$\\notin \\text{REC}$），证不了非 $\\text{RE}$**！证非 $\\text{RE}$ 的王牌绝技是**从非 $\\text{RE}$ 语言 $\\overline{L_u}$ 归约**：构造 $M\'$ 在输入 $x$ 上只模拟 $M(w)$ 恰好 $|x|$ 步！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '**结论：问题 $P$ 不是部分可判定的（即 $L_{\\text{fin}} \\notin \\text{RE}$）。**',
          },
          {
            type: 'prose',
            text: '**前置事实（为何选用 $\\overline{L_u}$ 作为归约源）**：已知 $L_u \\in \\text{RE} \\setminus \\text{REC}$。由定理“$A \\in \\text{REC} \\iff A \\in \\text{RE} \\land \\overline{A} \\in \\text{RE}$”立知，其补语言 $\\overline{L_u} = \\{\\langle M, w \\rangle \\mid w \\notin L(M)\\}$ **不是递归可枚举语言**（$\\overline{L_u} \\notin \\text{RE}$）。又因为 $\\text{RE}$ 对映射归约 $\\le_m$ 封闭，只需构造 $\\overline{L_u} \\le_m L_{\\text{fin}}$ 即可证得 $L_{\\text{fin}} \\notin \\text{RE}$。',
          },
          {
            type: 'prose',
            text: '**构造映射归约 $\\overline{L_u} \\le_m L_{\\text{fin}}$（限时 $|x|$ 步技巧）**：\n对任意输入 $\\langle M, w \\rangle$，机械构造新图灵机 $M\'$，它在任意输入串 $x$ 上执行以下总停机算法：\n1. 计算输入串 $x$ 的长度 $k = |x|$；\n2. 在工作带上模拟 $M$ 运行于 $w$，**最多只运行 $k$ 步**（带计步器，必在有限步内结束）；\n3. 如果 $M$ 在这 $k$ 步之内进入了接受态，则 $M\'$ **接受 $x$**；否则 $M\'$ **拒绝 $x$**。',
          },
          {
            type: 'table',
            caption: '映射归约 $\\overline{L_u} \\le_m L_{\\text{fin}}$ 行为真值对照表（$\\langle M, w \\rangle \\mapsto \\langle M\' \\rangle$）',
            headers: ['原输入归属 $\\langle M, w \\rangle$', '$M\'$ 在输入 $x$ 上的限时 $|x|$ 步模拟行为', '接受语言 $L(M\')$ 规模', '目标归属 $\\langle M\' \\rangle$'],
            rows: [
              [
                '$\\langle M, w \\rangle \\in \\overline{L_u}$（即 $w \\notin L(M)$）',
                '无论运行多少步 $M$ 均不接受 $w$，故对一切 $x$，$M\'$ 皆拒绝',
                '$L(M\') = \\emptyset$（$|L(M\')| = 0 < \\infty$，有穷）',
                '$\\langle M\' \\rangle \\in L_{\\text{fin}}$',
              ],
              [
                '$\\langle M, w \\rangle \\notin \\overline{L_u}$（即 $w \\in L(M)$）',
                '存在有限步数 $t_0$ 使 $M$ 接受 $w$，故对一切 $|x| \\ge t_0$，$M\'$ 均接受',
                '$L(M\') = \\{x \\in \\Sigma^* \\mid |x| \\ge t_0\\}$（无穷集）',
                '$\\langle M\' \\rangle \\notin L_{\\text{fin}}$',
              ],
            ],
          },
          {
            type: 'prose',
            text: '因此严格满足 $\\langle M, w \\rangle \\in \\overline{L_u} \\iff \\langle M\' \\rangle \\in L_{\\text{fin}}$，即 $\\overline{L_u} \\le_m L_{\\text{fin}}$。反设 $L_{\\text{fin}} \\in \\text{RE}$（存在识别机 $R$），则对输入 $\\langle M, w \\rangle$ 先构造 $\\langle M\' \\rangle$ 再运行 $R(\\langle M\' \\rangle)$ 即可半判定 $\\overline{L_u}$，与 $\\overline{L_u} \\notin \\text{RE}$ 矛盾！故 $L_{\\text{fin}} \\notin \\text{RE}$，问题 $P$ **不是部分可判定的**。$\\square$',
          },
          {
            type: 'table',
            caption: 'HW14 四题不可判定证明武器库总对照（考场一眼选对工具！）',
            headers: ['题号与目标语言', '语言层级', '能否用 Rice 定理？', '核心归约武器与关键技巧'],
            rows: [
              ['第 1 题 $L_{\\text{halt}}$', '$\\text{RE} \\setminus \\text{REC}$', '否（涉及输入 $w$）', '通用机模拟证 $\\text{RE}$；$L_u \\le_m L_{\\text{halt}}$（非接受停机重定向 $q_{\\text{loop}}$）证非 $\\text{REC}$'],
              ['第 2 题 $L_{\\text{pal}} \\subseteq L(M)$', '$\\notin \\text{REC}$', '**能！**（纯语义性质）', 'Rice 定理两行秒杀（$\\Sigma^* \\in \\mathcal{P},\\; \\emptyset \\notin \\mathcal{P}$），或 $L_u \\le_m L_P$'],
              ['第 3 题 空输入写下 $1$', '$\\text{RE} \\setminus \\text{REC}$', '**绝不能！**（运行行为）', '必须手写 $L_u \\le_m L$ + **符号屏蔽 $1 \\mapsto \\hat{1}$** 仅在接受态写 $1$'],
              ['第 4 题 $L_{\\text{fin}}$（有穷性）', '**$\\notin \\text{RE}$**（且补亦 $\\notin \\text{RE}$）', 'Rice 仅证非 $\\text{REC}$，证不了非 $\\text{RE}$', '必须从非 $\\text{RE}$ 源归约 **$\\overline{L_u} \\le_m L_{\\text{fin}}$** + **限时 $|x|$ 步截断**'],
            ],
          },
        ],
      },
    ],
  },
]
