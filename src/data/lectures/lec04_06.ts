import { Lecture } from '../../types'

export const LECTURES_04_06: Lecture[] = [
  {
    id: 'lec04',
    number: 4,
    unit: 'unit1',
    title: '正则语言与正则表示',
    subtitle: '单终态 NFA 与封闭性构造、正则表示语法与化简律、状态消去法与路径迭代法',
    sourceFile: 'Unit I · 正则表示与状态消去',
    drivingQuestion:
      '自动机是“识别语言”的动态机器视角，能否改用代数公式直接“描述语言”？正则语言对各类集合运算为何全面封闭，正则表示与有限自动机又为何完全等价？',
    keyTakeaways: [
      '任意 NFA 均可等价化为唯一终态 NFA（DFA 则不成立）',
      '正则语言对 $\\cup, \\cdot, *, R, \\overline{L}, \\cap, -, +$ 全面封闭',
      '算符优先级：$* > \\cdot > +$，严分 $L(\\emptyset)=\\emptyset$ 与 $L(\\varepsilon)=\\{\\varepsilon\\}$',
      'FA $\\to$ RE 两大标准算法：状态消去法与路径迭代法 $R_{ij}^{(k)}$',
    ],
    relatedHomeworkIds: ['hw04-1', 'hw04-2', 'hw04-3', 'hw04-4', 'hw04-b1', 'hw04-b2', 'hw04-b3'],
    sections: [
      {
        id: 'lec04-closure',
        title: '唯一终态 NFA 与正则语言的运算封闭性',
        summary: '先统一自动机的唯一出口，再像搭积木一样系统完成全部语言运算的构造证明',
        blocks: [
          {
            type: 'theorem',
            kind: '命题',
            title: '单终态 NFA 归约定理（及为何对 DFA 不成立）',
            body: '任意有限自动机 $M = (Q, \\Sigma, \\delta, q_0, F)$ 均可转化为恰好只有**唯一终态**（且该终态无出边、初态无入边）的等价 $\\varepsilon$-NFA：\n- **当 $|F| \\ge 1$ 时**：引入全新唯一终态 $q_f \\notin Q$，从每个原终态 $q \\in F$ 引一条 $\\varepsilon$-边 $q \\xrightarrow{\\varepsilon} q_f$，并取消原 $F$ 中所有状态的终态资格（若需初态无入边，再添新初态 $s \\xrightarrow{\\varepsilon} q_0$）。\n- **当 $F = \\emptyset$ 时**：原语言为 $L(M) = \\emptyset$，只需添加一个没有任何入边的孤立终态 $q_f$，语言仍保持为 $\\emptyset$。\n- **为何对 DFA 不成立？** 考察有限语言 $L = \\{\\varepsilon, 0\\}$：若存在单终态 DFA 识别 $L$，因 $\\varepsilon \\in L$ 必有初态 $q_0$ 为唯一终态；再由 $0 \\in L$ 必有 $\\delta(q_0, 0) = q_0$，从而形成自环导致 $00 \\in L$，矛盾！更一般地，只要语言含某串 $u$ 及其真扩展 $uv$（$v \\neq \\varepsilon$）却不含全部 $uv^*$，就不存在单终态 DFA。',
          },
          {
            type: 'prose',
            text: '完成单终态预处理后，设 $M_1 = (Q_1, \\Sigma, \\delta_1, s_1, \\{f_1\\})$ 与 $M_2 = (Q_2, \\Sigma, \\delta_2, s_2, \\{f_2\\})$ 为状态集不交（$Q_1 \\cap Q_2 = \\emptyset$）的单终态 $\\varepsilon$-NFA，且均无进入初态或离开终态的边。正则语言的全部核心运算均可一步构造封闭：',
          },
          {
            type: 'table',
            caption: '正则语言六大基本封闭性及派生运算统一构造法',
            headers: ['语言运算', '标准构造方式', '核心原理与关键点'],
            rows: [
              [
                '并 $L_1 \\cup L_2$',
                '引入新初态 $s$ 与新终态 $f$，添加 $\\varepsilon$-边 $s \\to s_1,\\; s \\to s_2,\\; f_1 \\to f,\\; f_2 \\to f$',
                '要求 $Q_1 \\cap Q_2 = \\emptyset$，非确定地二选一进入 $M_1$ 或 $M_2$',
              ],
              [
                '连接 $L_1 \\cdot L_2$',
                '以 $s_1$ 为初态、$f_2$ 为唯一终态，加边 $f_1 \\xrightarrow{\\varepsilon} s_2$，取消 $f_1$ 终态资格',
                '因 $Q_1 \\cap Q_2 = \\emptyset$，一旦跨入 $M_2$ 便无法折返 $M_1$',
              ],
              [
                '星闭包 $L_1^*$',
                '引入新初态 $s$ 与新终态 $f$，加 $\\varepsilon$-边 $s \\to s_1,\\; f_1 \\to f,\\; s \\to f,\\; f_1 \\to s_1$',
                '$s \\to f$ 接受 $\\varepsilon$，$f_1 \\to s_1$ 实现任意次循环；独立 $s, f$ 避免 $s_1$ 入边引发误接受',
              ],
              [
                '反转 $L_1^R$',
                '将单终态 NFA $M_1$ 的全部有向边（含 $\\varepsilon$-边）反向，并互换初态 $s_1$ 与终态 $f_1$',
                '必须先化为唯一终态，否则反向后会出现多个初态而违背 NFA 定义',
              ],
              [
                '补 $\\overline{L_1}$',
                '先子集构造并补死状态得到**完备 DFA**，再反转终态集 $F\' = Q \\setminus F$',
                '绝不可直接对 NFA 或缺边 DFA 反转终态（NFA 靠“存在一条接受路径”判定，直接取补语义错位）',
              ],
              [
                '交 $L_1 \\cap L_2$',
                '由德摩根律 $L_1 \\cap L_2 = \\overline{\\overline{L_1} \\cup \\overline{L_2}}$（第 5 讲亦提供积自动机直构法）',
                '由并、补封闭性立即推出',
              ],
              [
                '差 $L_1 - L_2$ 与正闭包 $L_1^+$',
                '$L_1 - L_2 = L_1 \\cap \\overline{L_2}$；$L_1^+ = L_1 \\cdot L_1^*$（或在干净单终态 NFA 上仅加回边 $f_1 \\xrightarrow{\\varepsilon} s_1$）',
                '常用派生封闭性，在非正则反证归约中出场极高',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec04-re-def',
        title: '正则表示的递归定义、化简律与建模例题',
        summary: '用并、连接、闭包三种最基本运算从原子生成全部正则语言，掌握代数化简与自然语言双向翻译',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '正则表示（Regular Expression）的归纳语法与语义',
            body: '设字母表为 $\\Sigma$，正则表示及其表示的语言 $L(r)$ 递归定义如下：\n- **基础**：$\\emptyset$（表示空语言 $L(\\emptyset) = \\emptyset$）、$\\varepsilon$（表示仅含空串的语言 $L(\\varepsilon) = \\{\\varepsilon\\}$）、任意 $a \\in \\Sigma$（表示单串语言 $L(a) = \\{a\\}$）都是正则表示。\n- **归纳**：若 $r_1, r_2$ 是正则表示，则 $r_1 + r_2$、$r_1 \\cdot r_2$、$r_1^*$、$(r_1)$ 都是正则表示，分别对应语言 $L(r_1) \\cup L(r_2)$、$L(r_1)L(r_2)$、$(L(r_1))^*$、$L(r_1)$。\n- **算符优先级**：星闭包 $*$ 最高，连接 $\\cdot$ 次之（通常省略），并 $+$ 最低。若 $L(r_1) = L(r_2)$，记作等式 $r_1 = r_2$。',
          },
          {
            type: 'prose',
            text: '务必要把两个“空”原子区分透彻：**$L(\\emptyset) = \\emptyset$ 不含任何字符串**（是连接的零元，满足 $\\emptyset R = R \\emptyset = \\emptyset$），而 **$L(\\varepsilon) = \\{\\varepsilon\\}$ 包含长度为 $0$ 的空串**（是连接的单位元，满足 $\\varepsilon R = R \\varepsilon = R$）；但两者取星闭包都满足 $\\emptyset^* = \\varepsilon^* = \\varepsilon$，因为任何语言的 $0$ 次幂均为 $\\{\\varepsilon\\}$。',
          },
          {
            type: 'table',
            caption: '正则表示常用代数化简恒等式大全',
            headers: ['规律类别', '核心恒等式', '使用说明'],
            rows: [
              [
                '交换律与结合律',
                '$R + S = S + R$；$(R+S)+T = R+(S+T)$；$(RS)T = R(ST)$',
                '并运算满足交换律，但**连接运算一般不满足交换律**（$RS \\neq SR$）',
              ],
              [
                '单位元与零元',
                '$\\emptyset + R = R$；$\\varepsilon R = R \\varepsilon = R$；$\\emptyset R = R \\emptyset = \\emptyset$',
                '路径迭代与状态消去中用于第一时间消除 $\\emptyset$ 项',
              ],
              [
                '幂等律与分配律',
                '$R + R = R$；$R(S+T) = RS + RT$；$(S+T)R = SR + TR$',
                '提取公因子（左分配与右分配均成立）',
              ],
              [
                '基本闭包律',
                '$\\emptyset^* = \\varepsilon$；$\\varepsilon^* = \\varepsilon$；$(R^*)^* = R^*$；$R^* R^* = R^*$；$(\\varepsilon + R)^* = R^*$',
                '连续星闭包与 $\\varepsilon$ 吸收的标准剪枝法则',
              ],
              [
                '正闭包关系',
                '$R^+ = RR^* = R^*R$；$R^* = \\varepsilon + R^+ = \\varepsilon + RR^*$',
                '用于拆出首字符或合并 $R + RR^*$',
              ],
              [
                '移位律（Shift Law）',
                '$(RS)^* R = R(SR)^*$；$(RS + R)^* R = R(SR + R)^*$',
                'HW5 第 1 题核心恒等式，状态消去化简的利器',
              ],
              [
                '去嵌套律（Denesting）',
                '$(R + S)^* = (R^* S^*)^* = R^*(S R^*)^* = (R^* S)^* R^*$',
                '把双层星闭包拉平为单层，亦推得 $(0^* 1^*)^* = (0+1)^*$',
              ],
            ],
          },
          {
            type: 'table',
            caption: '自然语言 $\\leftrightarrow$ 正则表示高频实战例题（$\\Sigma = \\{0, 1\\}$）',
            headers: ['语言描述 / 正则表示', '等价表示 / 语言含义', '构造或读解思路'],
            rows: [
              [
                '不含连续两个 $0$（无子串 $00$）',
                '$(1 + 01)^*(0 + \\varepsilon)$（等价于 $(\\varepsilon + 0)(1 + 10)^*$）',
                '每个 $0$ 后面强制绑定一个安全分隔符 $1$ 形成合法块 $01$，串尾单独放行至多一个 $0$',
              ],
              [
                '$0$ 与 $1$ 严格交替出现',
                '$(\\varepsilon + 1)(01)^*(\\varepsilon + 0)$',
                '先写核心交替段 $(01)^*$，串首可选补一个 $1$、串尾可选补一个 $0$，一步涵盖四类奇偶起止情形',
              ],
              [
                '倒数第 $3$ 位是 $1$',
                '$(0 + 1)^* 1 (0 + 1)(0 + 1)$',
                '锁定一个 $1$，其后紧跟恰好 $2$ 位任意字符；推广到倒数第 $k$ 位即 $(0+1)^* 1 (0+1)^{k-1}$',
              ],
              [
                '$(1 + \\varepsilon)(00^* 1)^* 0^*$',
                '所有不含连续两个 $1$（无子串 $11$）的串',
                '串首至多一个 $1$，此后每出现新 $1$ 前都由 $00^* = 0^+$ 强制垫至少一个 $0$',
              ],
              [
                '$(0^* 1^*)^* 00 (0 + 1)^*$',
                '所有包含子串 $00$ 的串',
                '由去嵌套律 $(0^* 1^*)^* = (0+1)^*$，立即可化简为 $(0+1)^* 00 (0+1)^*$',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec04-equivalence',
        title: '核心等价定理：正则表示与有限自动机等价',
        summary: 'RE $\\to$ NFA 靠结构归纳搭积木；FA $\\to$ RE 靠状态消去法与路径迭代法双向贯通',
        blocks: [
          {
            type: 'theorem',
            kind: '定理',
            title: 'Kleene 等价定理：$\\{L(r) \\mid r \\text{ 为正则表示}\\} = \\text{RL}$',
            body: '正则表示所描述的语言类与有限自动机所识别的正则语言类完全一致。\n- **正向证明（$\\text{RE} \\to \\text{NFA}$）**：对正则表示 $r$ 的结构做归纳，始终维护**单终态 $\\varepsilon$-NFA** 不变量。\n  - **基础**：$\\emptyset$ 对应无边两态图 $s \\quad f$；$\\varepsilon$ 对应单边 $s \\xrightarrow{\\varepsilon} f$；$a \\in \\Sigma$ 对应单边 $s \\xrightarrow{a} f$。\n  - **归纳**：由归纳假设已得 $r_1, r_2$ 对应的单终态 $\\varepsilon$-NFA $N_1, N_2$，直接套用第一节的并、连接、星闭包拼接图，即得 $r_1 + r_2$、$r_1 r_2$、$r_1^*$ 的等价单终态 $\\varepsilon$-NFA。\n- **反向证明（$\\text{FA} \\to \\text{RE}$）**：以下两种完全机械化算法均可将任意有限自动机转化为等价正则表示。',
          },
          {
            type: 'pattern',
            title: '算法一：状态消去法（State Elimination）',
            steps: [
              '**广义化与预处理**：将平行边 $a, b$ 合并为单边 $a+b$，先删去不可达状态以及无法通向任何终态的死状态。',
              '**一般四边消元规则**：消去中间状态 $q$（设其自环为 $E$，无自环则取 $E^* = \\varepsilon$）时，对每一对入邻居 $p$（边 $p \\xrightarrow{A} q$）与出邻居 $r$（边 $q \\xrightarrow{B} r$，包含 $p = r$ 的自环情形），将原边 $p \\xrightarrow{C} r$（无原边时 $C = \\emptyset$）更新为 $p \\xrightarrow{C + AE^*B} r$。',
              '**按终态逐个读出双态公式**：对每个终态 $q_f \\in F$ 分别消去除 $\\{q_0, q_f\\}$ 外的全部状态。若 $q_f = q_0$ 且自环为 $R$，贡献 $R^*$；若 $q_f \\neq q_0$（$q_0$ 自环 $R$，$q_f$ 自环 $U$，前向边 $q_0 \\xrightarrow{T} q_f$，回边 $q_f \\xrightarrow{S} q_0$），贡献以下两个恒等对称公式之一：$$R^* T (U + S R^* T)^* \\;=\\; (R + T U^* S)^* T U^*$$',
              '**求和汇总**：将全部终态 $q_f \\in F$ 对应的正则表示用 $+$ 相加并化简。',
            ],
            insight:
              '两条双态公式视角对称：前者先经 $R^*T$ 抵达 $q_f$，再在 $q_f$ 上借自环 $U$ 或往返环 $SR^*T$ 任意循环；后者先在 $q_0$ 上借 $R$ 或往返环 $TU^*S$ 循环，最后跨过 $T$ 在 $q_f$ 上转 $U^*$。也可以先加新初态 $s \\xrightarrow{\\varepsilon} q_0$ 与新终态 $q_f \\xrightarrow{\\varepsilon} f$，一口气消光所有原状态后直接读出 $s \\to f$ 唯一边。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'elimination',
              data: {
                title: '课堂例题：不含连续 $0$ 的 DFA 状态消去全过程',
                steps: [
                  {
                    title: '原 DFA（剔除死状态 q₂）',
                    note: '状态 $q_2$ 一旦进入便再无出路（非终态死状态），对任何接受路径无贡献，直接删除。余下 $q_0, q_1$ 均为终态，分别求到达 $q_0$ 与 $q_1$ 的正则表示。',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [560, 190],
                      nodes: [
                        { id: 'q0', label: 'q0', x: 140, y: 95, isStart: true, isAccept: true },
                        { id: 'q1', label: 'q1', x: 300, y: 95, isAccept: true },
                        { id: 'q2', label: 'q2', x: 460, y: 95, caption: '死状态' },
                      ],
                      edges: [
                        { from: 'q0', to: 'q0', label: '1', loopAngle: -90 },
                        { from: 'q0', to: 'q1', label: '0', curve: -22 },
                        { from: 'q1', to: 'q0', label: '1', curve: -22 },
                        { from: 'q1', to: 'q2', label: '0' },
                        { from: 'q2', to: 'q2', label: '0,1', loopAngle: -90 },
                      ],
                    },
                  },
                  {
                    title: '终态 q₀：消去 q₁',
                    eliminated: 'q₁',
                    formula: '$r_1 = (1 + 01)^*$',
                    note: '删去 $q_2$ 后仅剩 $q_0, q_1$。消去 $q_1$（无自环，$E^* = \\varepsilon$）时，路径 $q_0 \\xrightarrow{0} q_1 \\xrightarrow{1} q_0$ 为 $q_0$ 并入新自环 $01$，与原自环 $1$ 合并为 $1 + 01$，故终点为 $q_0$ 的语言是 $r_1 = (1+01)^*$。',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [560, 190],
                      nodes: [{ id: 'q0', label: 'q0', x: 280, y: 110, isStart: true, isAccept: true }],
                      edges: [{ from: 'q0', to: 'q0', label: '1+01', loopAngle: -90 }],
                    },
                  },
                  {
                    title: '终态 q₁：套用双态公式',
                    formula: '$r_2 = 1^*0(11^*0)^* = (1+01)^*0$',
                    note: '保留 $q_0, q_1$，读出参数 $R=1,\\; T=0,\\; S=1,\\; U=\\emptyset$（$U^* = \\varepsilon$）。套第一公式得 $1^*0(11^*0)^*$，套对称公式 $(R+TU^*S)^*TU^*$ 更直接一步得 $(1+01)^*0$！',
                    graph: {
                      kind: 'dfa',
                      alphabet: ['0', '1'],
                      viewBox: [560, 190],
                      nodes: [
                        { id: 'q0', label: 'q0', x: 180, y: 105, isStart: true },
                        { id: 'q1', label: 'q1', x: 380, y: 105, isAccept: true },
                      ],
                      edges: [
                        { from: 'q0', to: 'q0', label: '1', loopAngle: -90 },
                        { from: 'q0', to: 'q1', label: '0', curve: -24 },
                        { from: 'q1', to: 'q0', label: '1', curve: -24 },
                      ],
                    },
                  },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '将两终态结果相加并用移位律与去嵌套律化简，即可完美还原我们用“安全块法”手写出的最简形式：',
          },
          {
            type: 'math',
            label: '不含连续 $0$ 的正则表示代数化简全步骤',
            latex: '\\begin{aligned} r_1 + r_2 &= (1 + 01)^* + 1^* 0 (1 1^* 0)^* \\\\ &= (1 + 01)^* + 1^* (0 1 1^*)^* 0 && \\text{（移位律 } A(BA)^* = (AB)^*A\\text{）} \\\\ &= (1 + 01)^* + (1 + 01)^* 0 && \\text{（去嵌套律 } R^*(SR^*)^* = (R+S)^*\\text{）} \\\\ &= (1 + 01)^*(0 + \\varepsilon) \\end{aligned}',
          },
          {
            type: 'theorem',
            kind: '算法',
            title: '算法二：路径迭代法（$R_{ij}^{(k)}$ 动态规划）',
            body: '将自动机状态编号为 $1, 2, \\dots, n$（不妨设初态为 $1$），定义 $R_{ij}^{(k)}$ 表示从状态 $i$ 出发到达状态 $j$，且**路径上所有严格中间状态的编号均 $\\le k$** 的字符串集合（本质上是 Kleene 代数上的 Floyd-Warshall 动态规划）：\n- **初值（$k = 0$，不允许任何中间状态）**：\n  - 当 $i \\neq j$ 时，$R_{ij}^{(0)}$ 为从 $i$ 到 $j$ 的全部直接边标签之和（无边则为 $\\emptyset$）；\n  - 当 $i = j$ 时，$R_{ii}^{(0)} = \\varepsilon + \\text{所有 } i \\to i \\text{ 自环边之和}$。\n- **递推（$k = 1, 2, \\dots, n$）**：从 $i$ 到 $j$ 要么不经过 $k$，要么经过 $k$ 至少一次（先到 $k$、在 $k$ 上绕若干圈再离开到 $j$）。最终接受语言为 $\\sum_{j \\in F} R_{1j}^{(n)}$。',
            math: 'R_{ij}^{(k)} = R_{ij}^{(k-1)} + R_{ik}^{(k-1)} \\big(R_{kk}^{(k-1)}\\big)^* R_{kj}^{(k-1)}',
          },
          {
            type: 'prose',
            text: '**完整演算示例**：考察 $2$ 状态 DFA（初态 $1$、终态 $2$），转移为 $1 \\xrightarrow{1} 1,\\; 1 \\xrightarrow{0} 2,\\; 2 \\xrightarrow{1} 1,\\; 2 \\xrightarrow{0} 2$（易见它识别所有以 $0$ 结尾的二进制串）。下面完整展开 $k = 0, 1, 2$ 三层矩阵的全部 $12$ 个元素：',
          },
          {
            type: 'table',
            caption: '路径迭代法 $2$ 状态 DFA 完整矩阵演算（$k = 0, 1, 2$）',
            headers: ['层数与核心闭包', '$R_{11}^{(k)}$', '$R_{12}^{(k)}$', '$R_{21}^{(k)}$', '$R_{22}^{(k)}$'],
            rows: [
              [
                '$k = 0$（直接边）',
                '$\\varepsilon + 1$',
                '$0$',
                '$1$',
                '$\\varepsilon + 0$',
              ],
              [
                '$k = 1$（$(R_{11}^{(0)})^* = 1^*$）',
                '$(\\varepsilon+1) + (\\varepsilon+1)1^*(\\varepsilon+1) = 1^*$',
                '$0 + (\\varepsilon+1)1^*0 = 1^*0$',
                '$1 + 1 \\cdot 1^*(\\varepsilon+1) = 1^+$',
                '$(\\varepsilon+0) + 1 \\cdot 1^*0 = \\varepsilon + 1^*0$',
              ],
              [
                '$k = 2$（$(R_{22}^{(1)})^* = (1^*0)^*$）',
                '$1^* + 1^*0(1^*0)^*1^+ = \\varepsilon + (0+1)^*1$',
                '$1^*0 + 1^*0(1^*0)^*(\\varepsilon+1^*0) = (1^*0)^+ = (0+1)^*0$',
                '$1^+ + (\\varepsilon+1^*0)(1^*0)^*1^+ = (0+1)^*1$',
                '$(\\varepsilon+1^*0)(1^*0)^* = (1^*0)^* = \\varepsilon + (0+1)^*0$',
              ],
            ],
          },
          {
            type: 'prose',
            text: '初态为 $1$、唯一终态为 $2$，故最终正则表示为 $R_{12}^{(2)} = 1^*0(1^*0)^* = (1^*0)^* 1^* 0 = (0+1)^*0$（其中用了去嵌套律 $(1^*0)^*1^* = (0+1)^*$），与自动机语义严丝合缝。',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '自然语言 $\\to$ RE 建模双绝招',
        trigger: '要求为约束语言（如不含 $00$、至多一对 $11$、不含 $101$）写正则表示',
        template: '① **安全块法**：把危险字符绑定安全分隔符（如不含 $00$ 绑 $01$）；② **先画小 DFA 再状态消去**：一旦状态数在 $3\\sim 4$ 以内，画完直接消元最稳且不重不漏。',
      },
      {
        name: '状态消去法提速诀窍',
        trigger: '未指定算法时的 FA $\\to$ RE 转换',
        template: '① 先删不可达状态与死状态；② 优先消去出入度之和最小、无自环的中间状态；③ 每消一点立刻用 $\\emptyset, \\varepsilon$ 与移位律化简，防止表达式膨胀。',
      },
      {
        name: '路径迭代法防错技巧',
        trigger: '题目明确要求计算 $R_{ij}^{(k)}$ 矩阵',
        template: '进入第 $k$ 层前先一口气化简公用核心因子 $(R_{kk}^{(k-1)})^*$（注意 $\\varepsilon$ 吸收律 $(\\varepsilon + X)^* = X^*$）；最后一层 $k = n$ 只需计算目标格 $R_{1f}^{(n)}$（$f \\in F$），无需算满整张表！',
      },
    ],
  },

  {
    id: 'lec05',
    number: 5,
    unit: 'unit1',
    title: '正则文法与积自动机',
    subtitle: '形式文法四元组与线性层级、正则文法与 NFA 双向转换、左线性反转技巧与积自动机',
    sourceFile: 'Unit I · 正则文法与积自动机',
    drivingQuestion:
      '有限自动机擅长“识别”，正则表示擅长“代数描述”，如何从“生成规则（文法）”视角刻画正则语言？面对多重约束并存的 DFA 设计，又如何系统化拆分与合成？',
    keyTakeaways: [
      '文法四元组 $G = (V, T, S, P)$，区分句型与句子、$G_1 \\equiv G_2$',
      '严格层级：正则文法（纯右线性 / 纯左线性）$\\subsetneq$ 线性文法 $\\subsetneq$ CFG',
      '右线性文法 $\\leftrightarrow$ NFA 一一对应；左线性先倒写右部化右线性再反转 NFA',
      '积自动机 $M = A \\times B$ 靠切换终态集一步拿下 $\\cap, \\cup, -$',
    ],
    relatedHomeworkIds: ['hw05-1', 'hw05-2', 'hw05-3', 'hw05-4', 'hw05-5'],
    sections: [
      {
        id: 'lec05-grammar',
        title: '形式文法四元组与线性文法层级',
        summary: '建立形式文法的推导语义，厘清正则文法、线性文法与上下文无关文法的严格边界',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '形式文法 $G = (V, T, S, P)$、句型与句子',
            body: '形式文法是一个四元组 $G = (V, T, S, P)$，其中 $V$ 为有限变元（非终结符）集，$T$ 为有限终结符集（$V \\cap T = \\emptyset$），$S \\in V$ 为开始符，$P$ 为有限产生式集。\n- **推导关系**：若 $\\alpha \\to \\beta \\in P$，则对任意 $u, v \\in (V \\cup T)^*$ 记一步推导 $u\\alpha v \\Rightarrow u\\beta v$；经 $0$ 步或多步推导记为 $\\stackrel{*}{\\Rightarrow}$（至少 $1$ 步记为 $\\stackrel{+}{\\Rightarrow}$）。\n- **句型（Sentential Form）与句子（Sentence）**：凡满足 $S \\stackrel{*}{\\Rightarrow} \\gamma$ 的符号串 $\\gamma \\in (V \\cup T)^*$ 称为**句型**（可含变元）；仅含终结符的句型 $w \\in T^*$ 称为**句子**。\n- **语言与文法等价**：$L(G) = \\{w \\in T^* \\mid S \\stackrel{*}{\\Rightarrow} w\\}$；若 $L(G_1) = L(G_2)$，称两文法等价，记作 $G_1 \\equiv G_2$。',
          },
          {
            type: 'table',
            caption: '文法严格包含谱系：正则文法 $\\subsetneq$ 线性文法 $\\subsetneq$ 上下文无关文法（CFG）',
            headers: ['文法类别', '产生式形态（$A, B \\in V,\\; x, y \\in T^*$）', '表达能力与典型分界语言'],
            rows: [
              [
                '右线性文法（Right-Linear）',
                '$A \\to xB$ 或 $A \\to x$',
                '恰生成全部正则语言 $\\text{RL}$（字符自左向右逐个吐出）',
              ],
              [
                '左线性文法（Left-Linear）',
                '$A \\to Bx$ 或 $A \\to x$',
                '同样恰生成全部正则语言 $\\text{RL}$（字符自右向左逐个生长）',
              ],
              [
                '正则文法（Type-3）',
                '**纯粹**右线性 **或** **纯粹**左线性',
                '与有限自动机、正则表示完全等价',
              ],
              [
                '线性文法（Linear）',
                '$A \\to xBy$ 或 $A \\to x$（右部至多 $1$ 个变元）',
                '真包含正则语言：可生成 $\\{a^n b^n\\}$、回文串，但不能生成 $\\{a^n b^n c^m d^m\\}$',
              ],
              [
                '上下文无关文法（CFG / Type-2）',
                '$A \\to \\alpha$（$\\alpha \\in (V \\cup T)^*$，变元个数不限）',
                '真包含线性文法：可独立拼接多段嵌套结构（如 $S \\to XY$ 生成 $\\{a^n b^n c^m d^m\\}$）',
              ],
            ],
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '为何混用右线性与左线性产生式会破坏正则性？',
            body: '考察同时包含右线性规则与左线性规则的线性文法：$$S \\to A, \\qquad A \\to aB \\mid \\varepsilon, \\qquad B \\to Ab$$ 每条规则单独看都合法（$A \\to aB$ 为右线性，$B \\to Ab$ 为左线性），且右部至多含一个变元。但两者交替触发会使字符串**向左右两端同步对称生长**：$$S \\Rightarrow A \\Rightarrow aB \\Rightarrow aAb \\Rightarrow aaBb \\stackrel{*}{\\Rightarrow} a^n A b^n \\Rightarrow a^n b^n$$ 容易对步数归纳验证 $L(G) = \\{a^n b^n \\mid n \\ge 0\\}$，这正是第 6 讲将证明的经典**非正则语言**！因此正则文法严禁左右混用。',
          },
        ],
      },
      {
        id: 'lec05-conversion',
        title: '正则文法与有限自动机双向互转',
        summary: '变元即状态、产生式即转移边，掌握右线性直转、左线性反转与 NFA 抄文法三套完整例题',
        blocks: [
          {
            type: 'compare',
            leftTitle: '算法一：右线性文法 $G \\to$ NFA',
            leftItems: [
              '每个变元成为一个状态，$S$ 为初态；**新增唯一终态 $V_f$**。',
              '$A \\to a_1 a_2 \\cdots a_m B$（$m \\ge 1$）：引入 $m-1$ 个中间状态，连路径 $A \\xrightarrow{a_1} \\circ \\cdots \\xrightarrow{a_m} B$；若 $m=0$（$A \\to B$）则连 $\\varepsilon$-边 $A \\xrightarrow{\\varepsilon} B$。',
              '$A \\to a_1 \\cdots a_m$（$m \\ge 1$）：经中间状态连路径至终态 $V_f$；若 $A \\to \\varepsilon$ 则连 $A \\xrightarrow{\\varepsilon} V_f$。',
              '所得 NFA 恰满足 $L(M) = L(G)$ 且天然为单终态 NFA。',
            ],
            rightTitle: '算法二：NFA $M \\to$ 右线性文法',
            rightItems: [
              '每个状态成为一个变元（$V = Q$），初态 $q_0$ 为开始符 $S$。',
              '每条字符边 $q \\xrightarrow{a} p$（$a \\in \\Sigma$）直接写为产生式 $q \\to a p$。',
              '每条 $\\varepsilon$-边 $q \\xrightarrow{\\varepsilon} p$ 写为单位产生式 $q \\to p$。',
              '对每个终态 $q_f \\in F$，添加终止规则 $q_f \\to \\varepsilon$。',
            ],
          },
          {
            type: 'prose',
            text: '**例题 (a)（右线性文法 $\\to$ NFA）**：将右线性文法 $S \\to aA \\mid B,\\; A \\to aaB,\\; B \\to bB \\mid a$ 转化为等价 $\\varepsilon$-NFA。其中 $A \\to aaB$ 引入单个中间态 $m$ 拆为两步 $a$-转移，$S \\to B$ 变为 $\\varepsilon$-边，$B \\to a$ 指向新终态 $V_f$（易见语言为 $L((aaa + \\varepsilon)b^*a)$）：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'enfa',
                title: '例题 (a)：右线性文法 $S \\to aA \\mid B,\\; A \\to aaB,\\; B \\to bB \\mid a$ 转等价 $\\varepsilon$-NFA',
                alphabet: ['a', 'b'],
                viewBox: [640, 230],
                nodes: [
                  { id: 'S', label: 'S', x: 90, y: 120, isStart: true },
                  { id: 'A', label: 'A', x: 220, y: 65 },
                  { id: 'm1', label: 'm', x: 350, y: 65, caption: '拆分 aa' },
                  { id: 'B', label: 'B', x: 350, y: 170 },
                  { id: 'Vf', label: 'Vf', x: 520, y: 170, isAccept: true },
                ],
                edges: [
                  { from: 'S', to: 'A', label: 'a' },
                  { from: 'S', to: 'B', label: 'ε' },
                  { from: 'A', to: 'm1', label: 'a' },
                  { from: 'm1', to: 'B', label: 'a' },
                  { from: 'B', to: 'B', label: 'b', loopAngle: 90 },
                  { from: 'B', to: 'Vf', label: 'a' },
                ],
                presets: [
                  { input: 'ba', note: 'S⇒B⇒bB⇒ba，接受' },
                  { input: 'aaabba', note: 'S⇒aA⇒aaaB⇒aaabB⇒aaabbB⇒aaabba，接受' },
                  { input: 'aa', note: '停在 m，拒绝' },
                ],
              },
            },
          },
          {
            type: 'pattern',
            title: '例题 (b)：左线性文法反转法 $L(G) = L(G\')^R$ 实战',
            steps: [
              '**给定左线性文法 $G$**：$S \\to Aa \\mid b,\\quad A \\to Ab \\mid Ba,\\quad B \\to ab$（易验证 $L(G) = L(b + abab^*a)$）。',
              '**逐条倒写右部化为右线性文法 $G\'$**：把 $A \\to Bx$ 翻成 $A \\to x^R B$，把 $A \\to x$ 翻成 $A \\to x^R$（务必连同多字符终结串一起翻转，$ab$ 须翻作 $ba$！）：$$S \\to aA \\mid b, \\qquad A \\to bA \\mid aB, \\qquad B \\to ba$$ 此时 $L(G\') = L(b + ab^*aba) = L(G)^R$。',
              '**构造 $G\'$ 的单终态 NFA $M\'$**：以 $S$ 为初态、$V_f$ 为唯一终态，有边 $S \\xrightarrow{b} V_f$、$S \\xrightarrow{a} A$、$A \\xrightarrow{b} A$、$A \\xrightarrow{a} B$ 及拆分后的 $B \\xrightarrow{b} m \\xrightarrow{a} V_f$。',
              '**全图反向并互换初终态得 $M$**：以 $V_f$ 为初态、$S$ 为唯一终态，所有边反向为 $V_f \\xrightarrow{b} S$、$V_f \\xrightarrow{a} m \\xrightarrow{b} B \\xrightarrow{a} A$、$A \\xrightarrow{b} A$、$A \\xrightarrow{a} S$。于是 $L(M) = L(M\')^R = (L(G)^R)^R = L(G)$！',
            ],
            insight:
              '这正是第 4 讲“单终态 NFA 反转封闭性”的直接应用：无需为左线性文法单造一套复杂转换规则，两步反转立刻复用右线性引擎。',
          },
          {
            type: 'prose',
            text: '**例题 (c)（NFA $\\to$ 右线性文法）**：为正则语言 $L(ab^*ab(b^*ab)^*)$ 构造 NFA 并转化为右线性文法。先观察结构：先读首字符 $a$ 进入 $q_1$，从 $q_1$ 经 $b^*ab$ 首次到达终态 $q_3$；之后在 $q_3$ 上每重复一轮 $b^*ab$，若 $b^*$ 取空则走 $q_3 \\xrightarrow{a} q_2 \\xrightarrow{b} q_3$，若 $b^*$ 至少含一个 $b$ 则走 $q_3 \\xrightarrow{b} q_1$ 复用 $q_1$ 的 $b^*ab$ 通道：',
          },
          {
            type: 'list',
            items: [
              '**$4$ 状态 NFA（初态 $q_0$、终态 $F = \\{q_3\\}$）**：转移为 $q_0 \\xrightarrow{a} q_1$，$q_1 \\xrightarrow{b} q_1$，$q_1 \\xrightarrow{a} q_2$，$q_2 \\xrightarrow{b} q_3$，$q_3 \\xrightarrow{b} q_1$，$q_3 \\xrightarrow{a} q_2$。（若使用 $\\varepsilon$-回边，亦可将 $q_3$ 的两条出边简化为单条 $\\varepsilon$-边 $q_3 \\xrightarrow{\\varepsilon} q_1$。）',
              '**直接抄出右线性文法** $G = (\\{q_0, q_1, q_2, q_3\\},\\; \\{a, b\\},\\; q_0,\\; P)$（无 $\\varepsilon$-边版本每条产生式均含显式终结符；$\\varepsilon$-NFA 版本则对应 $q_3 \\to q_1 \\mid \\varepsilon$）：',
            ],
          },
          {
            type: 'math',
            label: '对应 $L(ab^*ab(b^*ab)^*)$ 的右线性文法',
            latex: 'q_0 \\to a q_1, \\qquad q_1 \\to b q_1 \\mid a q_2, \\qquad q_2 \\to b q_3, \\qquad q_3 \\to b q_1 \\mid a q_2 \\mid \\varepsilon',
          },
        ],
      },
      {
        id: 'lec05-product',
        title: '自动机的积与多约束并行建模',
        summary: '平行同步运行两台完备 DFA，一套状态笛卡尔积同时拿下交、并、差与模计数网格',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '积自动机（Product Automaton）$M = A \\times B$',
            body: '设两个**完备** DFA 为 $A = (Q_A, \\Sigma, \\delta_A, q_{0A}, F_A)$ 与 $B = (Q_B, \\Sigma, \\delta_B, q_{0B}, F_B)$（若有缺边须先补死状态）。构造积自动机 $M = (Q_A \\times Q_B,\\; \\Sigma,\\; \\delta,\\; (q_{0A}, q_{0B}),\\; F)$，状态同步更新：',
            math: '\\delta\\big((q_A, q_B), a\\big) = \\big(\\delta_A(q_A, a),\\; \\delta_B(q_B, a)\\big)',
          },
          {
            type: 'prose',
            text: '对输入串长度 $|w|$ 做简单归纳立得并行不变量 $\\delta^*\\big((q_{0A}, q_{0B}), w\\big) = \\big(\\delta_A^*(q_{0A}, w),\\; \\delta_B^*(q_{0B}, w)\\big)$。因此无需改动任何状态与转移边，仅调整终态集 $F$ 即可一步构造所有布尔组合：\n- **交 $L(A) \\cap L(B)$**：$F = F_A \\times F_B$（两机同时接受）；\n- **并 $L(A) \\cup L(B)$**：$F = (F_A \\times Q_B) \\cup (Q_A \\times F_B)$（至少一机接受）；\n- **差 $L(A) - L(B)$**：$F = F_A \\times (Q_B \\setminus F_B)$（$A$ 接受且 $B$ 拒绝）。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'dfa',
                title: '积自动机示例：同时含 $0$ 且含 $1$ 的串（$A$: 含 $0$ $\\times$ $B$: 含 $1$）',
                alphabet: ['0', '1'],
                viewBox: [560, 250],
                nodes: [
                  { id: 'pr', label: 'pr', x: 150, y: 75, isStart: true, caption: '无0 无1' },
                  { id: 'qr', label: 'qr', x: 390, y: 75, caption: '有0 无1' },
                  { id: 'ps', label: 'ps', x: 150, y: 185, caption: '无0 有1' },
                  { id: 'qs', label: 'qs', x: 390, y: 185, isAccept: true, caption: '有0 有1' },
                ],
                edges: [
                  { from: 'pr', to: 'qr', label: '0' },
                  { from: 'pr', to: 'ps', label: '1' },
                  { from: 'qr', to: 'qr', label: '0', loopAngle: -90 },
                  { from: 'qr', to: 'qs', label: '1' },
                  { from: 'ps', to: 'ps', label: '1', loopAngle: 180 },
                  { from: 'ps', to: 'qs', label: '0' },
                  { from: 'qs', to: 'qs', label: '0,1', loopAngle: 0 },
                ],
                presets: [
                  { input: '0010', note: '同时含 0 与 1，接受' },
                  { input: '111', note: '缺 0，停在 ps，拒绝' },
                  { input: '01', note: '最短接受串之一' },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '**双模计数网格例题**：构造 DFA 识别 $L = \\{w \\in \\{0, 1\\}^* \\mid 3 \\mid \\#_0(w) \\land \\#_1(w) \\equiv 1 \\pmod 3\\}$。拆成两台独立 $3$ 态循环机——$A$ 跟踪 $\\#_0(w) \\bmod 3$（终态 $0$），$B$ 跟踪 $\\#_1(w) \\bmod 3$（终态 $1$）——其积自动机 $A \\times B$ 是一个优雅的 $3 \\times 3$ 环面网格 $Q = \\mathbb{Z}_3 \\times \\mathbb{Z}_3$：',
          },
          {
            type: 'math',
            label: '$3 \\times 3$ 模计数积自动机转移规则（初态 $(0, 0)$，唯一终态 $(0, 1)$）',
            latex: '\\delta\\big((i, j), 0\\big) = \\big((i + 1) \\bmod 3,\\; j\\big), \\qquad \\delta\\big((i, j), 1\\big) = \\big(i,\\; (j + 1) \\bmod 3\\big)',
          },
          {
            type: 'table',
            caption: '$3 \\times 3$ 模计数网格状态布局（读 $0$ 向下循环一行，读 $1$ 向右循环一列）',
            headers: ['$\\#_0 \\bmod 3 \\setminus \\#_1 \\bmod 3$', '$j = 0$', '$j = 1$（$B$ 接受列）', '$j = 2$'],
            rows: [
              ['$i = 0$（$A$ 接受行）', '$\\to (0, 0)$', '$*\\,(0, 1)$（唯一终态）', '$(0, 2)$'],
              ['$i = 1$', '$(1, 0)$', '$(1, 1)$', '$(1, 2)$'],
              ['$i = 2$', '$(2, 0)$', '$(2, 1)$', '$(2, 2)$'],
            ],
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: 'RE / 语言 $\\to$ 正则文法',
        trigger: '题目给正则表示或语言，要求写右线性或左线性文法',
        template: '先画简洁 NFA/DFA，按“边 $q \\xrightarrow{a} p$ 写 $q \\to ap$、终态加 $q_f \\to \\varepsilon$”抄出右线性文法；若求左线性，先反转语言写右线性再逐条倒写右部（含终结串本身）。',
      },
      {
        name: '用正则文法直接证封闭性',
        trigger: '要求利用右线性文法证明 $L_1 \\cup L_2$ 或 $L_1 L_2$ 正则（HW5 第 5 题）',
        template: '先声明重命名使 $V_1 \\cap V_2 = \\emptyset$：并运算加 $S \\to S_1 \\mid S_2$；连接运算把 $G_1$ 中全部无变元规则 $A \\to x$ 改写为 $A \\to x S_2$，其余规则原样保留。',
      },
      {
        name: '多条件 DFA 拆解与积自动机合成',
        trigger: '语言由多个独立计数或子串条件经“且 / 或 / 差”组合而成',
        template: '把各子条件拆成互不干扰的极简完备 DFA，直接取笛卡尔积 $A \\times B$，最后只需依据逻辑连接词挑选终态集 $F$（通常只需保留从初态可达的配对状态）。',
      },
    ],
  },

  {
    id: 'lec06',
    number: 6,
    unit: 'unit1',
    title: '泵引理、判定性质与 DFA 最小化',
    subtitle: '四大判定问题与复杂度、泵引理证明与六大经典反例、Myhill-Nerode 前缀法、填表最小化与最优性定理',
    sourceFile: 'Unit I · 正则泵引理与最小化',
    drivingQuestion:
      '给定正则语言，哪些语义性质可在多项式时间内自动判定？如何用泵引理或 Myhill-Nerode 前缀法严密证明一个语言超越了有限状态机的能力边界？对于同一正则语言，如何构造并证明状态数全局最小的唯一 DFA？',
    keyTakeaways: [
      '成员、空性（DFA $O(|Q|^2)$ / RE $O(|R|)$）、无限性与等价性全部可判定',
      '泵引理靠鸽笼原理逼出状态环，是正则性的必要非充分条件',
      'Myhill-Nerode 两两可区分前缀法往往比泵引理更简洁',
      '先删不可达态再填表合并，商 DFA 状态数达到全局唯一最优',
    ],
    relatedHomeworkIds: ['hw06-1', 'hw06-2', 'hw06-3', 'hw06-b1', 'hw06-b2'],
    sections: [
      {
        id: 'lec06-decision',
        title: '正则语言的四大基本判定问题',
        summary: '有限自动机结构极度规整，成员、空性、无限性与等价性均存在多项式时间判定算法',
        blocks: [
          {
            type: 'table',
            caption: '正则语言四大判定问题算法与课件时间复杂度速查',
            headers: ['判定问题', '核心判定算法', '课件复杂度'],
            rows: [
              [
                '成员判定 $w \\in L$?',
                'DFA 沿输入 $w$（$|w|=n$）单步追踪转移；NFA（$s = |Q|$ 态）每步动态维护活跃状态子集，避免指数级子集构造',
                'DFA $O(n)$；NFA $O(ns^2)$',
              ],
              [
                '空性判定 $L = \\emptyset$?',
                'DFA：从 $q_0$ 做图可达性搜索，判能否抵达某个 $q_f \\in F$；RE：沿语法树做结构递归判空',
                'DFA $O(|Q|^2)$；RE $O(|R|)$',
              ],
              [
                '无限性判定 $|L| = \\infty$?',
                '检查 DFA 从 $q_0$ 到某个终态 $q_f \\in F$ 的路径上是否存在有向环（等价于存在满足 $n \\le |w| < 2n$ 的接受串，$n = |Q|$）',
                '图搜索多项式时间',
              ],
              [
                '等价性判定 $L_1 = L_2$?',
                '法一：判对称差 $(L_1 \\cap \\overline{L_2}) \\cup (\\overline{L_1} \\cap L_2) = \\emptyset$；法二：将两完备 DFA 状态不交并后跑填表法，检验 $(q_{01}, q_{02})$ 是否等价',
                '朴素 $O(n^4)$，优化后 $O(n^2)$',
              ],
            ],
          },
          {
            type: 'theorem',
            kind: '算法',
            title: '正则表示的线性时间结构递归判空（$O(|R|)$）',
            body: '无需将正则表示转回自动机，直接在语法树上自底向上递归判定 $\\text{Empty}(R)$：\n- **基础**：$\\text{Empty}(\\emptyset) = \\text{true}$；$\\text{Empty}(\\varepsilon) = \\text{false}$；对任意 $a \\in \\Sigma$，$\\text{Empty}(a) = \\text{false}$。\n- **归纳**：$\\text{Empty}(R_1 + R_2) = \\text{Empty}(R_1) \\land \\text{Empty}(R_2)$；$\\text{Empty}(R_1 \\cdot R_2) = \\text{Empty}(R_1) \\lor \\text{Empty}(R_2)$；$\\text{Empty}(R_1^*) = \\text{false}$（星闭包永远包含 $\\varepsilon$，绝不为空！）。\n每个运算符与原子仅访问一次，总时间严格为 $O(|R|)$。',
          },
        ],
      },
      {
        id: 'lec06-pumping',
        title: '正则语言泵引理与非正则证明体系',
        summary: '掌握鸽笼原理证明、量词否定对抗博弈、Myhill-Nerode 速杀法、六大经典反例与非充分性反例',
        blocks: [
          {
            type: 'theorem',
            kind: '引理',
            title: '正则语言泵引理（Pumping Lemma for Regular Languages）',
            body: '若 $L$ 是正则语言，则存在常数 $m \\in \\mathbb{Z}^+$（取识别 $L$ 的 DFA 状态数 $m = |Q|$），使得对**任意** $w \\in L$ 且 $|w| \\ge m$，均可将 $w$ 拆分为 $w = xyz$，同时满足：\n1. $|xy| \\le m$；\n2. $|y| \\ge 1$；\n3. 对**一切** $k \\ge 0$，均有 $x y^k z \\in L$。',
            math: '\\exists m \\ge 1\\; \\forall w \\in L_{|w| \\ge m}\\; \\exists x, y, z:\\; \\Big(w = xyz \\land |xy| \\le m \\land |y| \\ge 1 \\land \\forall k \\ge 0,\\; x y^k z \\in L\\Big)',
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '泵引理的鸽笼原理完整证明',
            body: '设 $M = (Q, \\Sigma, \\delta, q_0, F)$ 是识别 $L$ 的 DFA 且 $m = |Q|$。任取 $w = a_1 a_2 \\cdots a_n \\in L$（$n \\ge m$），考察读入前 $m$ 个字符时依次经过的 $m + 1$ 个状态：$p_0 = q_0,\\; p_r = \\delta(p_{r-1}, a_r)\\;(1 \\le r \\le m)$。\n- 这 $m + 1$ 个状态取自仅含 $m$ 个元素的集合 $Q$，由**鸽笼原理**必存在首次重复下标 $0 \\le i < j \\le m$ 使得 $p_i = p_j$。\n- 令 $x = a_1 \\cdots a_i$、$y = a_{i+1} \\cdots a_j$、$z = a_{j+1} \\cdots a_n$，立得 $|xy| = j \\le m$ 且 $|y| = j - i \\ge 1$。\n- 因为 $y$ 在状态 $p_i$ 上构成一条有向环路 $\\delta^*(p_i, y) = p_j = p_i$，故无论跳过该环（$k=0$）还是重复绕行任意次（$k \\ge 1$），均有 $\\delta^*(q_0, x y^k z) = \\delta^*(p_i, y^k z) = \\delta^*(p_i, z) = p_n \\in F$，从而 $x y^k z \\in L$。$\\square$',
          },
          {
            type: 'math',
            label: '泵引理的一阶逻辑否定（反证非正则的精确对抗博弈协议）',
            latex: '\\forall m \\ge 1\\; \\exists w \\in L_{|w| \\ge m}\\; \\forall x, y, z\\; (w = xyz \\land |xy| \\le m \\land |y| \\ge 1)\\; \\exists k \\ge 0:\\; x y^k z \\notin L',
          },
          {
            type: 'pattern',
            title: '非正则证明四步博弈模板（及 Myhill-Nerode 两两可区分前缀替代法）',
            steps: [
              '**反设接招（$\\forall m$）**：假设 $L$ 是正则语言，由泵引理对手给出任意泵常数 $m \\ge 1$。',
              '**我方精巧选串（$\\exists w$）**：构造依赖 $m$ 的串 $w \\in L$（$|w| \\ge m$），核心策略是让前 $m$ 位由单一字符构成，利用 $|xy| \\le m$ 把可泵环 $y$ 死死锁进第一段。',
              '**全称覆盖对手切分（$\\forall x,y,z$）**：对任意满足 $|xy| \\le m,\\; |y| \\ge 1$ 的切分写出 $y$ 的唯一通式（绝不能自己替对手挑某一种切分！）。',
              '**选定破坏泵次（$\\exists k$）**：取 $k=0$（抽空）、$k=2$（拉长夹逼）或数论构造（如素数取 $k=p+1$），证得 $xy^k z \\notin L$，引发矛盾。',
            ],
            insight:
              '**Myhill-Nerode 两两可区分前缀替代法**（HW6 第 1 题首推利器）：若能构造无穷前缀族 $x_1, x_2, \\dots \\in \\Sigma^*$，使得对任意 $i \\neq j$ 均存在区分后缀 $z$ 让 $x_i z \\in L$ 与 $x_j z \\in L$ 恰有一真，则由鸽笼原理任意有限态 DFA 必把某两个 $x_i, x_j$ 映到同一状态，读同一后缀 $z$ 必同接受或同拒绝，立得矛盾！例如证 $\\{0^n 1^n\\}$ 只需取 $x_k = 0^k$、$z = 1^i$，三行收工且无需分类讨论。',
          },
          {
            type: 'table',
            caption: '六大经典非正则语言完整泵引理证明速查',
            headers: ['非正则语言 $L$', '构造串 $w \\in L$', '锁定环 $y$（$|xy|\\le m$）', '破坏泵次 $k$ 与矛盾结论'],
            rows: [
              [
                '$\\{0^n 1^n \\mid n \\ge 1\\}$',
                '$w = 0^m 1^m$',
                '$y = 0^j\\;(1 \\le j \\le m)$',
                '取 $k = 0$：$xy^0 z = 0^{m-j} 1^m$，$0$ 的个数 $m - j < m$，故 $\\notin L$',
              ],
              [
                '$\\{w w^R \\mid w \\in \\{0, 1\\}^*\\}$',
                '$w = 0^m 1 1 0^m$',
                '$y = 0^j\\;(1 \\le j \\le m)$',
                '取 $k = 0$：$xy^0 z = 0^{m-j} 1 1 0^m$，中间 $11$ 隔板把两侧 $0$ 隔开，$m-j \\neq m$ 非回文',
              ],
              [
                '$\\{a^n b^l c^{n+l} \\mid n, l \\ge 0\\}$',
                '$w = a^m b^m c^{2m}$',
                '$y = a^j\\;(1 \\le j \\le m)$',
                '取 $k = 0$：$xy^0 z = a^{m-j} b^m c^{2m}$，$(m-j)+m = 2m-j < 2m$，故 $\\notin L$',
              ],
              [
                '$\\{a^{n!} \\mid n \\ge 1\\}$',
                '$w = a^{(m+1)!}$',
                '$y = a^j\\;(1 \\le j \\le m)$',
                '取 $k = 2$：$(m+1)! < (m+1)! + j \\le (m+1)! + m < (m+2)!$，严格夹在相邻阶乘之间',
              ],
              [
                '$\\{0^p \\mid p \\text{ 为素数}\\}$',
                '取素数 $p > m + 1$，$w = 0^p$',
                '$y = 0^j\\;(1 \\le j \\le m)$',
                '**法一** $k = p+1$：$|xy^{p+1}z| = p(1+j)$ 必为合数；**法二（课件）** $k = p - j \\ge 2$：$|xy^{p-j}z| = (p-j)(1+j)$ 亦必为合数',
              ],
              [
                '$\\{0^{2^n} \\mid n \\ge 0\\}$',
                '$w = 0^{2^m}$',
                '$y = 0^j\\;(1 \\le j \\le m)$',
                '取 $k = 2$：$2^m < 2^m + j \\le 2^m + m < 2^{m+1}$，严格夹在相邻 $2$ 的幂之间',
              ],
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pumping',
              data: {
                mode: 'regular',
                title: '正则泵引理博弈演示：四类典型非正则语言',
                languageLatex: 'L_1=\\{0^n1^n\\},\\; L_2=\\{ww^R\\},\\; L_3=\\{a^{n!}\\},\\; L_4=\\{0^{2^n}\\}',
                chosenStringLatex: 'w \\in \\{0^m 1^m,\\; 0^m 11 0^m,\\; a^{(m+1)!},\\; 0^{2^m}\\}',
                chosenStringDesc: '记泵常数为 $m$，利用 $|xy| \\le m$ 强行把环 $y$ 锁进纯前缀',
                cases: [
                  {
                    label: '示例 A：$0^n 1^n$（向下泵）',
                    splitDesc: '选 $w = 0^m 1^m$。由于 $|xy| \\le m$，整个 $xy$ 必落在前 $m$ 个 $0$ 中，故 $y = 0^j\\;(1 \\le j \\le m)$。',
                    segments: [
                      { text: '$0^{m-a-j}$', role: 'x' },
                      { text: '$0^j\\;(j \\ge 1)$', role: 'y' },
                      { text: '$0^a 1^m$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$x y^0 z = 0^{m-j} 1^m$',
                    contradiction: '因 $j \\ge 1$，$0$ 的个数 $m - j$ 严格小于 $1$ 的个数 $m$，故 $x y^0 z \\notin L_1$！',
                  },
                  {
                    label: '示例 B：$ww^R$（隔板锁环）',
                    splitDesc: '选 $w = 0^m 11 0^m$（中间插入 $11$ 隔板，防止全 $0$ 串泵完仍是回文）。由 $|xy| \\le m$ 得 $y = 0^j\\;(1 \\le j \\le m)$。',
                    segments: [
                      { text: '$0^{m-a-j}$', role: 'x' },
                      { text: '$0^j\\;(j \\ge 1)$', role: 'y' },
                      { text: '$0^a 11 0^m$', role: 'z' },
                    ],
                    pumpI: 0,
                    pumpedText: '$x y^0 z = 0^{m-j} 11 0^m$',
                    contradiction: '左端仅 $m - j$ 个 $0$，右端有 $m$ 个 $0$，不对称非回文，故 $x y^0 z \\notin L_2$！',
                  },
                  {
                    label: '示例 C：$a^{n!}$（阶乘夹逼）',
                    splitDesc: '选 $w = a^{(m+1)!}$（对一切 $m \\ge 1$ 均有 $(m+1)! > m$），则 $y = a^j\\;(1 \\le j \\le m)$。向上泵一次将其夹在相邻阶乘之间。',
                    segments: [
                      { text: '$a^r$', role: 'x' },
                      { text: '$a^j\\;(1 \\le j \\le m)$', role: 'y' },
                      { text: '$a^{(m+1)! - r - j}$', role: 'z' },
                    ],
                    pumpI: 2,
                    pumpedText: '$x y^2 z = a^{(m+1)! + j}$',
                    contradiction: '$(m+1)! < (m+1)! + j \\le (m+1)! + m < (m+2)!$，绝非阶乘，故 $x y^2 z \\notin L_3$！',
                  },
                  {
                    label: '示例 D：$0^{2^n}$（幂次夹逼）',
                    splitDesc: '选 $w = 0^{2^m}$，则 $y = 0^j\\;(1 \\le j \\le m)$。向上泵一次把新长度严格夹在 $2^m$ 与 $2^{m+1}$ 之间。',
                    segments: [
                      { text: '$0^r$', role: 'x' },
                      { text: '$0^j\\;(1 \\le j \\le m)$', role: 'y' },
                      { text: '$0^{2^m - r - j}$', role: 'z' },
                    ],
                    pumpI: 2,
                    pumpedText: '$x y^2 z = 0^{2^m + j}$',
                    contradiction: '$2^m < 2^m + j \\le 2^m + m < 2^{m+1}$，绝不是 $2$ 的幂，故 $x y^2 z \\notin L_4$！',
                  },
                ],
              },
            },
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '泵引理不是充分条件：经典反例语言',
            body: '考察语言 $L = \\{a^i b^j c^k \\mid i, j, k \\ge 0,\\; \\text{若 } i = 1 \\text{ 则 } j = k\\} = b^* c^* \\cup \\{a b^j c^j\\} \\cup a^2 a^* b^* c^*$。\n- **满足泵引理（取 $m = 2$）**：任取 $w = a^i b^j c^k \\in L$ 且 $|w| \\ge 2$：\n  - 若 $i = 0$、$i = 1$ 或 $i \\ge 3$，取 $x = \\varepsilon$、$y$ 为首字符（$|xy| = 1 \\le 2$）：当 $i = 0$ 时始终保持 $i = 0$；当 $i = 1$ 时 $y = a$，泵取 $k = 0$ 得 $i = 0$、$k \\ge 2$ 得 $i \\ge 2$，均满足条件；当 $i \\ge 3$ 时 $y = a$，任意 $k \\ge 0$ 仍有 $i\' \\ge 2$。\n  - 若 $i = 2$，巧妙取 $x = \\varepsilon,\\; y = aa$（$|xy| = 2 \\le 2$），则 $k = 0$ 直接跳过 $i = 1$ 落到 $i = 0$，$k \\ge 1$ 时 $i\' = 2k \\ge 2$，对一切 $k \\ge 0$ 均有 $x y^k z \\in L$！\n- **却不是正则语言**：与正则语言 $L(ab^*c^*)$ 求交（或减去正则语言 $L((\\varepsilon + aa^+)b^*c^*)$）得 $L \\cap L(ab^*c^*) = \\{a b^j c^j \\mid j \\ge 0\\}$，后者非正则，由正则语言对交（差）封闭立得 $L$ 非正则！\n可见泵引理只能用于**证非正则**，绝不能用来证明某语言正则。',
          },
        ],
      },
      {
        id: 'lec06-minimization',
        title: 'DFA 状态等价、填表最小化与最优性定理',
        summary: '通过状态不可区分关系压缩冗余记忆，从填表法正确性一路证至商 DFA 的全局唯一最优性',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: 'DFA 状态不可区分等价关系（$p \\sim q$）',
            body: '在完备 DFA $A = (Q, \\Sigma, \\delta, q_0, F)$ 上，称状态 $p, q \\in Q$ **等价（不可区分）**，记作 $p \\sim q$，当且仅当从两者出发读入任意相同后缀 $w$ 的接受结果完全一致；否则称 $p, q$ **可区分**（$p \\not\\sim q$），使结果不同的 $w$ 称为它们的**区分串**。易证 $\\sim$ 是 $Q$ 上的等价关系，且满足前向保等价性（右同余性）：$p \\sim q \\implies \\forall a \\in \\Sigma,\\; \\delta(p, a) \\sim \\delta(q, a)$，从而商自动机的转移函数 $\\delta_B([q], a) = [\\delta(q, a)]$ 良定义。',
            math: 'p \\sim q \\iff \\forall w \\in \\Sigma^*,\\quad \\delta^*(p, w) \\in F \\iff \\delta^*(q, w) \\in F',
          },
          {
            type: 'pattern',
            title: 'DFA 最小化标准三步流水线',
            steps: [
              '**第一步：先删不可达状态**——从初态 $q_0$ 做 BFS/DFS，彻底剔除所有不可达状态及其关联边（**切不可跳过或后置**，否则不可达状态会残留为多余等价类，破坏最小性！）。',
              '**第二步：填表法（Table-Filling）求全部可区分状态对**——画下三角表，第 $0$ 轮给所有“一终态、一非终态”对标 $\\times_0$；此后每轮迭代，凡存在 $a \\in \\Sigma$ 使 $\\{\\delta(p, a), \\delta(q, a)\\}$ 已被标记，就给 $\\{p, q\\}$ 标 $\\times_k$，直至整轮无新增标记。',
              '**第三步：合并等价类构造商 DFA**——所有未打叉对构成等价类 $[q]$，建立最小 DFA $B = (Q_B, \\Sigma, \\delta_B, [q_0], F_B)$，其中 $\\delta_B([q], a) = [\\delta(q, a)]$、$F_B = \\{[q] \\mid q \\in F\\}$。',
            ],
            insight:
              '记忆口诀：**等价正向传，可区分逆向传**——两状态等价则读同一字母的后继必等价；反之只要读某字母走向了已知可区分对，它们自己就立刻可区分。',
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '填表法正确性证明（最短区分串反证法）',
            body: '填表法终止时，状态对 $\\{p, q\\}$ 被标记 $\\iff$ $p$ 与 $q$ 可区分（$p \\not\\sim q$）。\n- **可靠性（标记 $\\implies$ 可区分）**：对标记轮次 $k$ 归纳。第 $0$ 轮标记对由空串 $\\varepsilon$ 区分；若第 $k$ 轮因 $\\{\\delta(p, a), \\delta(q, a)\\}$ 被串 $w$ 区分而标记 $\\{p, q\\}$，则串 $aw$ 必区分 $\\{p, q\\}$。\n- **完备性（可区分 $\\implies$ 必被标记）**：反设算法终止后仍存在**未被标记却可区分**的状态对。在所有这类漏网之对中，任选一对**最短区分串 $w$ 长度最小**的状态对 $\\{p, q\\}$。\n  1. 必有 $|w| \\ge 1$（若 $w = \\varepsilon$，则 $p, q$ 一在 $F$ 一不在 $F$，早在第 $0$ 轮已被标记）。\n  2. 写 $w = au$（$a \\in \\Sigma,\\; |u| = |w| - 1$），记 $p\' = \\delta(p, a),\\; q\' = \\delta(q, a)$，则短串 $u$ 必区分 $\\{p\', q\'\\}$。\n  3. 因 $|u| < |w|$ 且 $w$ 在所有未标记可区分对中长度最短，故 $\\{p\', q\'\\}$ **必定已经被标记**。\n  4. 但由填表法迭代规则，一旦 $\\{\\delta(p, a), \\delta(q, a)\\}$ 已标记，算法必将标记 $\\{p, q\\}$，与假设矛盾！$\\square$',
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '最小 DFA 全局最优性定理（不交并 + 鸽笼原理证明）',
            body: '设 $M = (Q_M, \\Sigma, \\delta_M, q_0, F_M)$ 是经上述三步流水线得到的商 DFA（无不可达状态，且任意两不同状态均可区分）。则对任意与 $M$ 等价的 DFA $N = (Q_N, \\Sigma, \\delta_N, p_0, F_N)$，必有 $|Q_N| \\ge |Q_M|$（且最小 DFA 在状态重命名同构意义下唯一）。\n- **证明**：反设存在等价 DFA $N$ 满足 $|Q_N| < |Q_M|$，重命名使 $Q_M \\cap Q_N = \\emptyset$，在状态不交并自动机 $M \\cup N$ 上考察不可区分关系 $\\sim$。\n  1. 因为 $L(M) = L(N)$，两初态必等价：$q_0 \\sim p_0$。\n  2. 由前向保等价性对 $|w|$ 归纳，对一切 $w \\in \\Sigma^*$ 均有 $\\delta_M^*(q_0, w) \\sim \\delta_N^*(p_0, w)$。\n  3. 因为 $M$ 中**每个状态 $q \\in Q_M$ 均从 $q_0$ 可达**（存在 $w_q$ 使 $\\delta_M^*(q_0, w_q) = q$），故每个 $q \\in Q_M$ 都至少等价于 $N$ 中的一个状态 $f(q) = \\delta_N^*(p_0, w_q) \\in Q_N$。\n  4. 因为 $|Q_M| > |Q_N|$，由**鸽笼原理**必存在两个**不同**状态 $q_1, q_2 \\in Q_M$（$q_1 \\neq q_2$）等价于 $N$ 中同一个状态 $p \\in Q_N$，即 $q_1 \\sim p$ 且 $q_2 \\sim p$。\n  5. 由等价关系的对称性与传递性立得 $q_1 \\sim q_2$，与 $M$ 中不同状态两两可区分矛盾！故 $|Q_N| \\ge |Q_M|$。$\\square$',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'minimization',
              data: {
                title: '课堂经典例题：$7$ 状态 DFA 填表最小化为 $5$ 状态',
                states: ['1', '2', '3', '4', '5', '6', '7'],
                acceptStates: ['5', '6', '7'],
                alphabet: ['a', 'b'],
                transitions: {
                  '1': { a: '6', b: '3' },
                  '2': { a: '7', b: '3' },
                  '3': { a: '1', b: '5' },
                  '4': { a: '4', b: '6' },
                  '5': { a: '7', b: '3' },
                  '6': { a: '4', b: '1' },
                  '7': { a: '4', b: '2' },
                },
                rounds: [
                  {
                    round: 0,
                    label: '第 0 轮：终态 vs 非终态',
                    description: '终态集合 $F=\\{5,6,7\\}$ 与非终态集合 $\\{1,2,3,4\\}$ 之间共 $12$ 对状态可被空串 $\\varepsilon$ 直接区分，全部标记 $\\times_0$。',
                    marked: [
                      { row: '5', col: '1', round: 0, reason: '5 ∈ F, 1 ∉ F（空串 ε 区分）' },
                      { row: '5', col: '2', round: 0, reason: '5 ∈ F, 2 ∉ F（空串 ε 区分）' },
                      { row: '5', col: '3', round: 0, reason: '5 ∈ F, 3 ∉ F（空串 ε 区分）' },
                      { row: '5', col: '4', round: 0, reason: '5 ∈ F, 4 ∉ F（空串 ε 区分）' },
                      { row: '6', col: '1', round: 0, reason: '6 ∈ F, 1 ∉ F（空串 ε 区分）' },
                      { row: '6', col: '2', round: 0, reason: '6 ∈ F, 2 ∉ F（空串 ε 区分）' },
                      { row: '6', col: '3', round: 0, reason: '6 ∈ F, 3 ∉ F（空串 ε 区分）' },
                      { row: '6', col: '4', round: 0, reason: '6 ∈ F, 4 ∉ F（空串 ε 区分）' },
                      { row: '7', col: '1', round: 0, reason: '7 ∈ F, 1 ∉ F（空串 ε 区分）' },
                      { row: '7', col: '2', round: 0, reason: '7 ∈ F, 2 ∉ F（空串 ε 区分）' },
                      { row: '7', col: '3', round: 0, reason: '7 ∈ F, 3 ∉ F（空串 ε 区分）' },
                      { row: '7', col: '4', round: 0, reason: '7 ∈ F, 4 ∉ F（空串 ε 区分）' },
                    ],
                  },
                  {
                    round: 1,
                    label: '第 1 轮：单步前驱传播',
                    description: '检查未标记对的 $a, b$ 后继：如 $(1,3)$ 读 $a$ 到 $(6,1)$ 已标 $\\times_0$，$(5,6)$ 读 $a$ 到 $(7,4)$ 已标 $\\times_0$，新增 $6$ 对 $\\times_1$。',
                    marked: [
                      { row: '3', col: '1', round: 1, reason: '读 a → (1, 6) 已在第 0 轮标记' },
                      { row: '4', col: '1', round: 1, reason: '读 a → (4, 6) 已在第 0 轮标记' },
                      { row: '3', col: '2', round: 1, reason: '读 a → (1, 7) 已在第 0 轮标记' },
                      { row: '4', col: '2', round: 1, reason: '读 a → (4, 7) 已在第 0 轮标记' },
                      { row: '6', col: '5', round: 1, reason: '读 a → (4, 7) 已在第 0 轮标记' },
                      { row: '7', col: '5', round: 1, reason: '读 a → (4, 7) 已在第 0 轮标记' },
                    ],
                  },
                  {
                    round: 2,
                    label: '第 2 轮：继续传播并收敛',
                    description: '检查剩余未标记对 $(2,1),(4,3),(7,6)$：$(4,3)$ 读 $a$ 到 $(4,1)$（或读 $b$ 到 $(6,5)$）均已标 $\\times_1$，故标 $(4,3)$ 为 $\\times_2$；$(2,1)$ 与 $(7,6)$ 的 $a,b$ 后继均未标记，算法收敛！',
                    marked: [
                      { row: '4', col: '3', round: 2, reason: '读 a → (4, 1)（或读 b → (6, 5)）已在第 1 轮标记' },
                    ],
                  },
                ],
                equivalenceClasses: [
                  { name: '[1]', members: ['1', '2'], isStart: true },
                  { name: '[3]', members: ['3'] },
                  { name: '[4]', members: ['4'] },
                  { name: '[5]', members: ['5'], isAccept: true },
                  { name: '[6]', members: ['6', '7'], isAccept: true },
                ],
                minimizedGraph: {
                  kind: 'dfa',
                  title: '合并后的 $5$ 状态最小 DFA',
                  alphabet: ['a', 'b'],
                  viewBox: [640, 240],
                  nodes: [
                    { id: 'c1', label: '[1]', x: 100, y: 120, isStart: true, caption: '{1,2}' },
                    { id: 'c3', label: '[3]', x: 250, y: 60 },
                    { id: 'c5', label: '[5]', x: 420, y: 60, isAccept: true },
                    { id: 'c6', label: '[6]', x: 280, y: 185, isAccept: true, caption: '{6,7}' },
                    { id: 'c4', label: '[4]', x: 480, y: 185 },
                  ],
                  edges: [
                    { from: 'c1', to: 'c6', label: 'a', curve: -18 },
                    { from: 'c1', to: 'c3', label: 'b', curve: -18 },
                    { from: 'c3', to: 'c1', label: 'a', curve: -18 },
                    { from: 'c3', to: 'c5', label: 'b', curve: -18 },
                    { from: 'c5', to: 'c3', label: 'b', curve: -18 },
                    { from: 'c5', to: 'c6', label: 'a' },
                    { from: 'c6', to: 'c1', label: 'b', curve: -18 },
                    { from: 'c6', to: 'c4', label: 'a', curve: -18 },
                    { from: 'c4', to: 'c6', label: 'b', curve: -18 },
                    { from: 'c4', to: 'c4', label: 'a', loopAngle: 0 },
                  ],
                  presets: [
                    { input: 'a', note: '[1]→[6] 接受' },
                    { input: 'bb', note: '[1]→[3]→[5] 接受' },
                    { input: 'ba', note: '[1]→[3]→[1] 拒绝' },
                  ],
                },
              },
            },
          },
          {
            type: 'prose',
            text: '**滑动窗口压缩案例（$16 \\to 4$ 状态）**：考虑识别“倒数第 $2$ 位是 $1$”（即 $L = (0+1)^* 1 (0+1)$）的 $4$ 位移位寄存器 DFA——状态集为全部 $2^4 = 16$ 个四位串 $Q = \\{0, 1\\}^4$，初态 $0000$，转移 $\\delta(b_1 b_2 b_3 b_4, a) = b_2 b_3 b_4 a$，终态为第 $3$ 位是 $1$ 的 $8$ 个状态 $F = \\{b_1 b_2 1 b_4\\}$。尽管全部 $16$ 个状态均从 $0000$ 可达，但前两位历史 $b_1 b_2$ 对未来接受与否毫无影响：填表法第 $0$ 轮按 $b_3$ 二分，第 $1$ 轮读入任意字符把 $b_4$ 左移至 $b_3$ 位从而按 $b_4$ 细分为 $4$ 块，第 $2$ 轮立即收敛，将 $16$ 状态无损压至信息论下界 $2^2 = 4$ 状态：',
          },
          {
            type: 'table',
            caption: '$4$ 位滑动窗口 DFA 最小化（$16 \\to 4$ 状态，自动剥离高 $2$ 位冗余历史）',
            headers: ['等价类状态', '合并的原 $4$ 位窗口状态（各含 $4$ 态）', '输入 $0$', '输入 $1$'],
            rows: [
              ['$\\to C_{00}$', '$\\{0000,\\; 0100,\\; 1000,\\; 1100\\}$', '$C_{00}$', '$C_{01}$'],
              ['$C_{01}$', '$\\{0001,\\; 0101,\\; 1001,\\; 1101\\}$', '$C_{10}$', '$C_{11}$'],
              ['$*\\,C_{10}$', '$\\{0010,\\; 0110,\\; 1010,\\; 1110\\}$', '$C_{00}$', '$C_{01}$'],
              ['$*\\,C_{11}$', '$\\{0011,\\; 0111,\\; 1011,\\; 1111\\}$', '$C_{10}$', '$C_{11}$'],
            ],
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '非正则证明：两剑选一',
        trigger: '证明某语言 $L$ 不是正则语言',
        template: '首选 **Myhill-Nerode 两两可区分前缀法**（挑 $x_k$ 与区分后缀 $z$，无需分类讨论）；若题目指定泵引理，严格走四步博弈模板，用 $|xy| \\le m$ 锁定 $y$ 后按结构选 $k=0$、$k=2$ 或数论泵次。',
      },
      {
        name: '填表法最小化与两 DFA 等价判定',
        trigger: '求最小 DFA 或判定 $L(A_1) = L(A_2)$',
        template: '① 先删不可达态；② 画下三角表，第 $0$ 轮标终态/非终态，再逐轮沿 $\\Sigma$ 逆向传播标记至收敛；③ 合并未打叉态建商 DFA。判两 DFA 等价只需将两完备 DFA 状态不交并入同一张表，核查 $(q_{01}, q_{02})$ 是否被打叉。',
      },
      {
        name: '判定问题封闭性归约',
        trigger: '判定 $L_1 \\subseteq L_2$、$L_1 = \\Sigma^*$、$L_1 \\cap L_2 = \\emptyset$ 等派生问题',
        template: '全都能归约为“空性判定”：$L_1 \\subseteq L_2 \\iff L_1 \\cap \\overline{L_2} = \\emptyset$，$L_1 = \\Sigma^* \\iff \\overline{L_1} = \\emptyset$，借助封闭性构造对应 DFA 再做可达性搜索即可。',
      },
    ],
  },
]
