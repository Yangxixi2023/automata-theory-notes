import { UnitId } from '../types'

export const UNITS: {
  id: UnitId
  code: string
  title: string
  subtitle: string
  lectures: string
  coreQuestion: string
}[] = [
  {
    id: 'unit1',
    code: 'UNIT I',
    title: '正则语言世界',
    subtitle: '第 1–6 讲 · 有限记忆的边界',
    lectures: 'Lec 1–6',
    coreQuestion: '只有有限个状态、没有外部存储时，机器能识别什么语言？等价模型如何互转？如何证明极限与最小化？',
  },
  {
    id: 'unit2',
    code: 'UNIT II',
    title: '上下文无关世界',
    subtitle: '第 7–11 讲 · 递归结构与单栈记忆',
    lectures: 'Lec 7–11',
    coreQuestion: '加入一个后进先出栈（或递归产生式）后，如何描述嵌套语法、消除二义性、范式化简并用 CYK 判定？',
  },
  {
    id: 'unit3',
    code: 'UNIT III',
    title: '可计算性与图灵机',
    subtitle: '第 12–13 讲 · 通用计算与不可判定边界',
    lectures: 'Lec 12–13',
    coreQuestion: '拥有无限读写纸带后，一切合理计算模型为何等价？又为何依然存在算法永远无法判定的问题？',
  },
  {
    id: 'unit4',
    code: 'UNIT IV',
    title: '自动机前沿与应用',
    subtitle: '第 14 讲 · 从理论到工程实践',
    lectures: 'Lec 14',
    coreQuestion: '正则引擎、词法/语法分析、形式化验证与复杂性视野下，自动机理论如何落地？',
  },
]

export const MASTER_PATTERNS: {
  id: string
  title: string
  scope: string
  coreIdea: string
  recipe: string[]
  exampleLinkTag: string
}[] = [
  {
    id: 'construct',
    title: '一、机器与文法构造套路（语义编码法）',
    scope: 'DFA / NFA / RE / CFG / PDA / TM',
    coreIdea: '所有构造题的本质都是“决定状态/变量记住什么最小信息”。先写清语义不变式，再填转移，绝不靠猜。',
    recipe: [
      '**DFA**：每个状态对应一个清晰的前缀等价类（如“已匹配后缀长度”“模 $m$ 余数”“最近 4 位窗口”）；复合条件用状态乘积 $Q_1 \\times Q_2$。',
      '**NFA**：善用非确定性“猜位置、猜字符、猜分支”，如猜倒数第 $k$ 位或猜出现过的两个 0，用 $\\varepsilon$-转移串联并/连接/闭包。',
      '**CFG**：先按语言结构拆分为若干独立阶段（串联 $AB$）或递归嵌套（包裹 $aSb$、对称回文、首次归零拆分）。',
      '**PDA**：栈就是计数器或反转器——前半段压栈，到达分界点（确定或非确定猜测）后弹栈抵消。',
      '**TM / 计数器机**：多带分工（输入带 + 差值/栈带 + 输出带）；单带用标记符号（如 $X, Y$）来回划消配对。',
    ],
    exampleLinkTag: '自动机构造',
  },
  {
    id: 'induction',
    title: '二、正确性证明套路（三类归纳法）',
    scope: 'DFA 正确性 / 扩展转移 / CFG 等价性',
    coreIdea: '递归定义的对象，必用结构归纳或长度归纳证明。证明机器语言时，**务必对每个状态都写明刻画命题**，不要只写终态。',
    recipe: [
      '**路径/串长归纳**：证 $\\delta^*(q, xy) = \\delta^*(\\delta^*(q, x), y)$ 或证 DFA 识别 $L$，对 $|w|$（或 $|y|$）归纳，归纳步拆成 $w = u a$。',
      '**推导树/步数双向归纳**：证 $L(G) = L$ 必分两半——Soundness（$L(G)\\subseteq L$ 对推导步数归纳）+ Completeness（$L\\subseteq L(G)$ 对串长归纳并按首条规则拆分）。',
      '**无二义性证明**：对每个串找到唯一结构特征（如“前缀高度首次归零处”），证明最左推导的第一步及子串拆分唯一，再按串长归纳。',
    ],
    exampleLinkTag: '归纳与证明',
  },
  {
    id: 'transform',
    title: '三、等价模型互转套路（五大标准流水线）',
    scope: 'NFA→DFA / DFA→RE / RG↔FA / PDA↔CFG / CFG→CNF',
    coreIdea: '同一层级内各模型能力完全等价，转换全靠确定性机械步骤，牢记顺序与边界条件即零失误。',
    recipe: [
      '**NFA / $\\varepsilon$-NFA → DFA**：先算每态 $\\varepsilon$-闭包；初态取 $\\text{ECLOSE}(q_0)$；按 BFS 只展开可达子集，遇空集补死状态 $\\emptyset$。',
      '**DFA → RE**：优先用**状态消去法**（加唯一初态与唯一终态后逐个删中间态，更新 $R_{ij} \\leftarrow R_{ij} + R_{ik}R_{kk}^*R_{kj}$）；题目要求时用路径迭代 $R_{ij}^{(k)}$。',
      '**RG ↔ FA**：右线性 $A \\to aB$ 对应 $A \\xrightarrow{a} B$，$A \\to a$ 指向新增终态 $f$；左线性可先反转为右线性再转自动机并反转图。',
      '**PDA 终态 ↔ 空栈**：终态→空栈需加新初态防中途空栈 + 新清栈终态；空栈→终态加新底符 $X_0$，见 $X_0$ 即转唯一终态。',
      '**CFG → CNF 固定四步顺序**：① 消 $\\varepsilon$-产生式 → ② 消单一产生式 → ③ 消无用符号（先留生成、再留可达） → ④ 拆长右部并隔离终结符。',
    ],
    exampleLinkTag: '等价转换',
  },
  {
    id: 'minimize',
    title: '四、极小化与等价类套路（填表法 / Myhill-Nerode）',
    scope: 'DFA 最小化 / 状态不可区分性',
    coreIdea: '两个状态等价 $\\iff$ 对任意后缀 $w$ 同接受或同拒绝。先删不可达状态，再做反推传播填表。',
    recipe: [
      '**第 0 轮**：把所有 $(p, q)$ 中“一终态、一非终态”的格子全打 $\\times$。',
      '**迭代传播**：检查每个未打叉的 $(p, q)$，若存在输入 $a \\in \\Sigma$ 使 $(\\delta(p,a), \\delta(q,a))$ 已打叉，则给 $(p, q)$ 打 $\\times$。',
      '**收尾合并**：直到一整轮无新标记，所有未打叉的等价状态合并为同一等价类，重连转移即得**唯一最小 DFA**。',
    ],
    exampleLinkTag: 'DFA 最小化',
  },
  {
    id: 'nonreg-noncfl',
    title: '五、非正则与非 CFL 反证套路（两把利剑）',
    scope: '泵引理 / Myhill-Nerode / 封闭性降维',
    coreIdea: '证非正则优先用 **Myhill-Nerode 两两可区分前缀**（一行秒杀且无分情况讨论）；证非 CFL 用 **CFL 泵引理**或**交正则语言降维**。',
    recipe: [
      '**Myhill-Nerode 秒杀非正则**：构造无穷前缀族 $x_k$，对任意 $i < j$ 给同一个区分后缀 $z$ 使 $x_iz \\in L$ 而 $x_jz \\notin L$，直接与 DFA 状态有限矛盾。',
      '**正则泵引理四步**：对手给 $n$ → 我选含 $n$ 的长串 $s$（使前缀长度为 $n$ 锁死 $xy$ 落点）→ 任意切分 $s=xyz$（$|xy|\\le n, |y|\\ge 1$）→ 选 $i=0$ 或 $i=2$ 破环计数。',
      '**CFL 泵引理四步**：选串使三段依赖拉满（如 $a^nb^nc^n$ 或 $a^nb^nc^{2n}$），利用 $|vxy|\\le n$ 限制 $vxy$ **至多跨相邻两段**，枚举滑窗位置取 $i=0$ 或 $i=2$ 均失衡。',
      '**先交正则再泵**：复杂语言先与正则语言 $R$ 取交（如 $L \\cap 0^*1^*0^*1^*$），利用 CFL 对与正则交封闭简化结构后再泵！',
    ],
    exampleLinkTag: '泵引理与非正则/非CFL',
  },
  {
    id: 'cyk-closure',
    title: '六、封闭性构造与 CYK 判定套路',
    scope: '封闭性证明 / 商运算 $L/a$ / CYK 算法',
    coreIdea: '证明某运算封闭，优先挑最顺手的等价模型下手（正则选 DFA/RE/RG，CFL 选 CFG/CNF/PDA）；成员判定上 CYK 区间 DP。',
    recipe: [
      '**利用已有封闭性组合**：如用 DFA 补 + 并得交，用 PDA×DFA 得 CFL∩REG，用 CNF 尾部替换证商运算 $L/a$。',
      '**CYK 自底向上填表**：底层 $X_{ii} = \\{A \\mid A \\to a_i\\}$；长度 $\\ell \\ge 2$ 时枚举断点 $k \\in [i, j-1]$，凡 $B \\in X_{ik}, C \\in X_{k+1,j}$ 且 $A \\to BC$ 则将 $A$ 收入 $X_{ij}$；看顶格是否含 $S$。',
    ],
    exampleLinkTag: '封闭性与CYK',
  },
  {
    id: 'undecidable',
    title: '七、不可判定性归约套路（Rice + 构造机器 $M\'$）',
    scope: '停机问题 / 非递归 / 非 RE / Rice 定理',
    coreIdea: '判定题分清**语义性质**还是**行为/语法性质**：纯语义看 Rice 定理，涉及运行过程（如“是否写下过 1”“是否停机”）或证非 RE 时，手写标准归约机器 $M\'$。',
    recipe: [
      '**纯语义不可判定（Rice 定理）**：确认性质 $\\mathcal{P}$ 只依赖 $L(M)$ 且非平凡（举一个满足的 RE 语言与一个不满足的 RE 语言）→ 直接断言不可判定！',
      '**手写归约 $L_u \\le_m P$**：给 $\\langle M, w \\rangle$ 构造新机器 $M\'$，让 $M\'$ 在运行中调用 $M(w)$，使“$M$ 接受 $w$”等价于“$M\'$ 满足性质 $P$”。',
      '**区分半可判定（RE）与非 RE**：想证 $P \\in \\text{RE}$ 用鸽笼交错枚举模拟；想证 $P \\notin \\text{RE}$ 常用归约 $\\overline{L_u} \\le_m P$（或 $L_e \\le_m P$），让“$M$ 接受 $w$”导出“$M\' \\notin P$”！',
    ],
    exampleLinkTag: '不可判定与归约',
  },
]
