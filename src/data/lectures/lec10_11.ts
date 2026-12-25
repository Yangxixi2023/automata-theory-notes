import { Lecture } from '../../types'

export const LECTURES_10_11: Lecture[] = [
  {
    id: 'lec10',
    number: 10,
    unit: 'unit2',
    title: '确定下推自动机（DPDA）与 CFG 化简',
    subtitle: 'DPDA 确定性公理、四层严格谱系、前缀性质与 $\\$$ 标记技巧、CFG 化简次序与 Chomsky 范式（CNF）',
    sourceFile: 'Unit II · 确定下推自动机与 CFG 化简',
    drivingQuestion:
      '对 NFA 去掉非确定性并不损失能力（$\\text{NFA} = \\text{DFA}$），但对 PDA 去掉非确定性会发生什么？同时，任意杂乱的 CFG 如何按严格次序规整为标准二叉树形态（CNF），从而撑起第 11 讲的泵引理与 $O(n^3)$ 成员判定算法？',
    keyTakeaways: [
      'DPDA 两条公理：单出口 $|\\delta(q,a,X)| \\le 1$ + 同格局 $(q,X)$ 无 $\\varepsilon$/读入冲突（异栈顶可共存）',
      '严格四层谱系：$\\text{REG} \\subsetneq \\text{DCFL} \\subsetneq \\text{无二义 CFL} \\subsetneq \\text{CFL}$',
      '空栈型 DPDA $\\iff$ 终态型 DPDA + 前缀性质；加末尾标记 $\\$$ 证 $\\text{DCFL} \\subseteq \\text{无二义 CFL}$',
      'CFG $\\to$ CNF 强制全局次序：消 $\\varepsilon$ $\\to$ 消单一 $\\to$ 消无用（先生成后可达）$\\to$ 隔离终结符 $\\to$ 拆长右部',
    ],
    relatedHomeworkIds: ['hw10-1', 'hw10-2', 'hw10-3', 'hw10-b1', 'hw10-b2'],
    sections: [
      {
        id: 'lec10-dpda',
        title: '确定下推自动机（DPDA）、四层谱系与前缀性质',
        summary: '剥离猜测能力后，单栈自动机能力严格收缩——终态型与空栈型首次分道扬镳，但换来了确定性线性解析与无二义文法',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: 'DPDA 的两条确定性公理',
            body: '下推自动机 $P = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0, F)$ 每步必须读取并弹出一个**非空栈顶符号** $X \\in \\Gamma$（一旦空栈即无后续转移而停机）。称 $P$ 为**确定下推自动机（DPDA）**，当且仅当同时满足：\n1. **单分支公理**：对任意 $q \\in Q,\\; a \\in \\Sigma \\cup \\{\\varepsilon\\},\\; X \\in \\Gamma$，都有 $|\\delta(q, a, X)| \\le 1$；\n2. **同栈顶无 $\\varepsilon$/读入冲突公理**：对任意固定的状态与栈顶对 $(q, X) \\in Q \\times \\Gamma$，若存在某输入符 $a \\in \\Sigma$ 使 $\\delta(q, a, X) \\neq \\emptyset$，则必有 $\\delta(q, \\varepsilon, X) = \\emptyset$。\n\n**关键辨析**：公理 2 约束的是**同一个 $(q, X)$**！在**同一状态 $q$** 下，**不同栈顶符号 $X \\neq Y$ 完全可以共存**——例如栈顶为 $X$ 时读输入字符，栈顶为 $Y$ 时走 $\\varepsilon$-转移，因为机器读栈顶瞬间就能唯一决定走哪条路。由于空栈型 DPDA 能力严格变弱，课程默认 **DPDA 指终态型 DPDA**，其识别的语言类记为 **$\\text{DCFL}$**。',
            math: '\\forall q \\in Q,\\; X \\in \\Gamma:\\quad \\big(\\forall a \\in \\Sigma \\cup \\{\\varepsilon\\},\\; |\\delta(q, a, X)| \\le 1\\big) \\;\\land\\; \\big(\\exists a \\in \\Sigma,\\; \\delta(q,a,X)\\neq\\emptyset \\implies \\delta(q,\\varepsilon,X)=\\emptyset\\big)',
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '正则到上下文无关的四层严格真包含谱系',
            body: '去掉非确定性并未让 PDA 退化为 DFA，但也未能触及全部无二义 CFL；由此在正则语言与上下文无关语言之间形成四层严格嵌套结构：',
            math: '\\text{REG} \\;\\subsetneq\\; \\text{DCFL} \\;\\subsetneq\\; \\text{无二义 CFL} \\;\\subsetneq\\; \\text{CFL}',
          },
          {
            type: 'table',
            caption: '四层严格谱系的模型刻画与逐级分离见证语言',
            headers: ['语言类', '等价模型 / 文法', '分离见证（属本层、不属下层）', '跨越下层边界的本质机制'],
            rows: [
              [
                '$\\text{REG}$',
                'DFA $\\Leftrightarrow$ NFA $\\Leftrightarrow$ RE',
                '$\\{0^n 1^m \\mid n, m \\ge 0\\}$',
                '有限状态记忆，无法进行无界计数与括号配对',
              ],
              [
                '$\\text{DCFL}$',
                '终态型 DPDA（编译器 $\\text{LR}(k)$ 理论基石）',
                '$L_1 = \\{w c w^R \\mid w \\in \\{0, 1\\}^*\\}$',
                '显式中心符 $c$ 告知精确转折点，单栈确定匹配；非正则由正则泵引理即证',
              ],
              [
                '$\\text{无二义 CFL}$',
                '存在无二义 CFG 的语言',
                '$L_2 = \\{w w^R \\mid w \\in \\{0, 1\\}^*\\}$',
                '有显然无二义文法 $S \\to 0S0 \\mid 1S1 \\mid \\varepsilon$，但缺失中心符使确定性机器无法从左到右判定中点',
              ],
              [
                '$\\text{CFL}$',
                '一般 CFG $\\Leftrightarrow$ NPDA',
                '$L_3 = \\{a^n b^n c^m \\mid n,m\\ge 1\\} \\cup \\{a^n b^m c^m \\mid n,m\\ge 1\\}$',
                '固有二义语言：交集 $\\{a^n b^n c^n\\}$ 必有两种不同匹配来源，任何 CFG 均不可避免二义性',
              ],
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '空栈型 DPDA 的前缀性质刻画定理',
            body: '称语言 $L$ 具有**前缀性质（Prefix Property）**，若不存在不同的两个串 $x, y \\in L$ 使得 $x$ 是 $y$ 的真前缀（即 $\\forall x, y \\in L,\\; x \\neq y \\implies x$ 不是 $y$ 的前缀）。则：\n**$L = N(P)$ 对某空栈型 DPDA $P$ 成立 $\\iff$ (1) $L$ 具有前缀性质，且 (2) $L = L(Q)$ 对某终态型 DPDA $Q$ 成立。**\n- **($\\Rightarrow$) 证明要点（HW10 第 2 题）**：① 若 $y = xz \\in N(P)$（$z \\neq \\varepsilon$）且 $x \\in N(P)$，确定性迫使处理 $y$ 的前缀 $x$ 后立即空栈停机，剩余 $z$ 无法消费，矛盾；② 按第 9 讲引入新底符 $X_0 \\notin \\Gamma$ 转终态型 $Q$，新 $\\varepsilon$-转移仅作用于栈顶 $X_0$，与原栈符 $\\Gamma$ 完全不交，确定性毫发无损。\n- **($\\Leftarrow$) 证明要点（HW10 思考题 1）**：同样以 $X_0$ 垫底模拟 $Q$；由前缀性质，一旦进入任意终态 $q_f \\in F$ 就不可能再读非空后缀并再次接受，故直接**删光所有 $q_f \\in F$ 的原出边**，统一改为确定性 $\\varepsilon$-清栈边排空至 $X_0$！\n- **推论（$N(\\text{DPDA})$ 与 $\\text{REG}$ 互不包含）**：$\\{wcw^R \\mid w \\in \\{0, 1\\}^*\\}$ 具前缀性质且可被空栈型 DPDA 识别，却非正则；反之 $\\{0\\}^*$ 是正则语言，但 $\\varepsilon, 0, 00$ 互为真前缀违背前缀性质，故**不能被任何空栈型 DPDA 识别**！',
          },
          {
            type: 'pattern',
            title: '末尾标记 $\\$$ 技巧：证明 $\\text{DCFL} \\subseteq \\text{无二义 CFL}$',
            steps: [
              '**强造前缀性质**：任取 $L \\in \\text{DCFL}$（由终态型 DPDA 识别），引入全新末尾标记符 $\\$ \\notin \\Sigma$，构造语言 $L\\$ = \\{w\\$ \\mid w \\in L\\}$。因 $\\$$ 只出现在串末，没有任何串能成为另一串的真前缀，故 $L\\$$ 自动满足前缀性质，且仍属于 $\\text{DCFL}$。',
              '**转为空栈型 DPDA**：由前缀性质定理，存在**空栈型 DPDA** $P\'$ 满足 $N(P\') = L\\$$。',
              '**转无二义文法 $G\'$**：用第 9 讲标准三元组变元 $[pXq]$ 算法将 $P\'$ 转为等价 CFG $G\'$（$L(G\') = L\\$$）。由于该构造令 $P\'$ 的接受计算轨迹与 $G\'$ 的**最左推导一一对应**，而确定性保证每个 $w\\$ \\in N(P\')$ 恰有**唯一**计算路径，因此 $G\'$ 必为**无二义文法**！',
              '**令 $\\$ \\to \\varepsilon$ 回归 $L$**：将终结符 $\\$$ 升级为新变元并加入唯一产生式 $\\$ \\to \\varepsilon$，得文法 $G$ 满足 $L(G) = L$。$G$ 中任意 $w \\in L$ 的最左推导，恰好由 $G\'$ 中 $w\\$$ 的最左推导在最后一步展开最右叶节点 $\\$ \\to \\varepsilon$ 唯一获得；若 $w$ 在 $G$ 中有两条最左推导，去掉末步即得 $w\\$$ 在 $G\'$ 中的两条最左推导，矛盾！故 $G$ 仍无二义。',
            ],
            insight:
              '这一四步链条不仅优雅地证明了 $\\text{DCFL} \\subseteq \\text{无二义 CFL}$，也解释了为什么实用编译器总在输入流末尾追加一个 `EOF`（即 $\\$$）——它把一般输入强行变成了满足前缀性质的可确定解析语言！',
          },
        ],
      },
      {
        id: 'lec10-dpda-design',
        title: 'DPDA 实战演示与多倍加权计数器模板',
        summary: '通过显式分界符配对与跨零点多步弹栈，掌握确定性单栈自动机的两大标志性构造技术',
        blocks: [
          {
            type: 'prose',
            text: '下面先在经典语言 $\\{w c w^R \\mid w \\in \\{0, 1\\}^*\\}$ 上观察 DPDA 如何借助分界符 $c$ 与“同状态异栈顶不冲突”机制做到全程零猜测，并同时对比**接受串**与**拒绝串**的唯一演化路径：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: '典型 DPDA 演示：$\\{w c w^R \\mid w \\in \\{0, 1\\}^*\\}$（状态 $q_1$ 演示同状态异栈顶无冲突）',
                acceptanceMode: 'final-state',
                traces: [
                  {
                    label: '接受样例：$01c10$',
                    input: '01c10',
                    accepted: true,
                    steps: [
                      { state: 'q0', remaining: '01c10', stack: ['Z0'], note: '阶段 1（$q_0$）：压栈记住前半段 $w$' },
                      { state: 'q0', remaining: '1c10', stack: ['0', 'Z0'], rule: '0, Z0 / 0Z0', note: '读入 $0$ 并压栈' },
                      { state: 'q0', remaining: 'c10', stack: ['1', '0', 'Z0'], rule: '1, 0 / 10', note: '读入 $1$ 并压栈' },
                      { state: 'q1', remaining: '10', stack: ['1', '0', 'Z0'], rule: 'c, 1 / 1', note: '见显式分界符 $c$，确定切入弹栈态 $q_1$' },
                      { state: 'q1', remaining: '0', stack: ['0', 'Z0'], rule: '1, 1 / ε', note: '栈顶 $1$ 匹配输入 $1$，弹出' },
                      { state: 'q1', remaining: 'ε', stack: ['Z0'], rule: '0, 0 / ε', note: '栈顶 $0$ 匹配输入 $0$，弹出并露出 $Z_0$' },
                      { state: 'q2', remaining: 'ε', stack: ['Z0'], rule: 'ε, Z0 / Z0', note: '仅在栈顶 $Z_0$ 走唯一 $\\varepsilon$-边至终态 $q_2$，与栈顶 $0, 1$ 读入边无冲突！', isAccept: true },
                    ],
                  },
                  {
                    label: '拒绝样例：$01c01$',
                    input: '01c01',
                    accepted: false,
                    steps: [
                      { state: 'q0', remaining: '01c01', stack: ['Z0'], note: '阶段 1（$q_0$）：压栈记录前半段 $w = 01$' },
                      { state: 'q0', remaining: '1c01', stack: ['0', 'Z0'], rule: '0, Z0 / 0Z0', note: '读入 $0$ 并压栈' },
                      { state: 'q0', remaining: 'c01', stack: ['1', '0', 'Z0'], rule: '1, 0 / 10', note: '读入 $1$ 并压栈' },
                      { state: 'q1', remaining: '01', stack: ['1', '0', 'Z0'], rule: 'c, 1 / 1', note: '切入 $q_1$ 后待读 $0$ 而栈顶为 $1$：$\\delta(q_1, 0, 1) = \\emptyset$ 且无备用分支，唯一路径立即卡死拒绝！' },
                    ],
                  },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '第 9 讲用“双向带符号栈计数器”解决了 $n_a(w) = n_b(w)$；当比例升级为**多倍加权计数** $L_k = \\{w \\in \\{a, b\\}^* \\mid n_a(w) = k \\cdot n_b(w)\\}$（如 $n_a = 2 n_b$、$n_a = 3 n_b$）时，每个 $a$ 记作 $+1$、每个 $b$ 记作 $-k$。难点在于：**PDA 每步只能检查并弹出 1 个栈顶符号**——若栈里仅余 $r < k$ 个正余量 $A$ 却读到一个 $b$，必须分步弹完所有 $A$、越过栈底 $Z_0$ 再把剩余欠债 $k - r$ 翻面压成 $B^{k-r}$！',
          },
          {
            type: 'pattern',
            title: '多倍加权带符号栈计数器（$n_a = k\\,n_b$ 严格 DPDA 通用模板）',
            steps: [
              '**双栈符编码符号差值**：栈符 $A$ 表示盈余 $+1$ 个 $a$，栈符 $B$ 表示欠缺 $-1$ 个 $a$；栈中始终保持纯 $A^r Z_0$ 或纯 $B^s Z_0$，绝不混存 $A$ 与 $B$。',
              '**拆分平衡终态与工作态消除冲突**：设初态兼唯一终态 $q_{\\text{eq}} \\in F$（恒对应空差值、栈仅为 $Z_0$），设工作态 $q_{\\text{work}} \\notin F$。在 $q_{\\text{eq}}$ 仅定义读入边（$a$ 压 $A$，$b$ 一次压 $B^k$，并进 $q_{\\text{work}}$）；在 $q_{\\text{work}}$ 仅在栈顶为 $A, B$ 时读输入，仅在栈顶露出 $Z_0$ 时走唯一 $\\varepsilon$-边 $\\delta(q_{\\text{work}}, \\varepsilon, Z_0) = \\{(q_{\\text{eq}}, Z_0)\\}$——彻底杜绝 $(q, Z_0)$ 处的 $\\varepsilon$/读入冲突！',
              '**引入 $k - 1$ 个中间 $\\varepsilon$-弹栈过渡态 $p_{k-1}, p_{k-2}, \\dots, p_1$**：状态 $p_m$ 表示“当前还欠 $m$ 个 $-1$ 待抵消”。当 $q_{\\text{work}}$ 在栈顶 $A$ 上读入 $b$ 时，先弹出第 1 个 $A$ 并进入 $p_{k-1}$：$\\delta(q_{\\text{work}}, b, A) = \\{(p_{k-1}, \\varepsilon)\\}$。',
              '**跨零点 $Z_0$ 翻面结算**：在每个过渡态 $p_m$（$m = k-1, \\dots, 1$）仅执行 $\\varepsilon$-转移：\n  - 若栈顶仍是 $A$：继续弹 1 个 $A$，欠债减 1（$m \\ge 2$ 时进 $p_{m-1}$；$m = 1$ 时欠债清零，回 $q_{\\text{work}}$）；\n  - 若栈顶露出 $Z_0$（**恰好越过零点！**）：说明原本只有 $k - m$ 个 $A$，立刻将剩余 $m$ 份欠债一步压入 $B^m Z_0$ 并返回 $q_{\\text{work}}$！',
            ],
            insight:
              '压栈一次可压任意长的 $B^k$，但弹栈每次只能弹 1 格，因此 $-k$ 的跨零抵消**恰好需要 $k - 1$ 个中间 $\\varepsilon$-弹栈态**。所有过渡态只有 $\\varepsilon$-出边，工作态 $q_{\\text{work}}$ 按栈顶 $A, B$ vs $Z_0$ 彻底分流，整台机器是 100% 严格的 DPDA！',
          },
          {
            type: 'table',
            caption: '多倍加权 DPDA 模板实例化：$n_a = 2n_b$（$k=2$，1 个过渡态）与 $n_a = 3n_b$（$k=3$，2 个过渡态）',
            headers: ['阶段 / 状态', '$k = 2$（$n_a = 2n_b$）转移规则', '$k = 3$（$n_a = 3n_b$）转移规则', '语义说明'],
            rows: [
              [
                '平衡终态 $\\to *q_{\\text{eq}}$',
                '$(a, Z_0) \\mapsto (q_{\\text{work}}, AZ_0)$\n$(b, Z_0) \\mapsto (q_{\\text{work}}, BBZ_0)$',
                '$(a, Z_0) \\mapsto (q_{\\text{work}}, AZ_0)$\n$(b, Z_0) \\mapsto (q_{\\text{work}}, BBBZ_0)$',
                '栈为 $Z_0$ 时读首字符打破平衡并切入 $q_{\\text{work}}$',
              ],
              [
                '工作态 $q_{\\text{work}}$（读 $a$）',
                '$(a, A) \\mapsto (q_{\\text{work}}, AA)$\n$(a, B) \\mapsto (q_{\\text{work}}, \\varepsilon)$',
                '$(a, A) \\mapsto (q_{\\text{work}}, AA)$\n$(a, B) \\mapsto (q_{\\text{work}}, \\varepsilon)$',
                '每个 $a$ 令净值 $+1$（同符压栈、异符抵消）',
              ],
              [
                '工作态 $q_{\\text{work}}$（读 $b$）',
                '$(b, B) \\mapsto (q_{\\text{work}}, BBB)$\n$(b, A) \\mapsto (p_1, \\varepsilon)$',
                '$(b, B) \\mapsto (q_{\\text{work}}, BBBB)$\n$(b, A) \\mapsto (p_2, \\varepsilon)$',
                '栈顶为 $B$ 一次补压 $k$ 个 $B$；栈顶为 $A$ 弹 1 个并进 $p_{k-1}$',
              ],
              [
                '工作态 $q_{\\text{work}}$（归零）',
                '$(\\varepsilon, Z_0) \\mapsto (q_{\\text{eq}}, Z_0)$',
                '$(\\varepsilon, Z_0) \\mapsto (q_{\\text{eq}}, Z_0)$',
                '仅栈顶为 $Z_0$ 时唯一 $\\varepsilon$-回归平衡终态',
              ],
              [
                '过渡态 $p_2$（仅 $k=3$）',
                '—',
                '$(\\varepsilon, A) \\mapsto (p_1, \\varepsilon)$\n$(\\varepsilon, Z_0) \\mapsto (q_{\\text{work}}, BBZ_0)$',
                '尚欠 2 单位：有 $A$ 再弹转 $p_1$；见 $Z_0$ 跨零压 $BB$',
              ],
              [
                '过渡态 $p_1$（末步）',
                '$(\\varepsilon, A) \\mapsto (q_{\\text{work}}, \\varepsilon)$\n$(\\varepsilon, Z_0) \\mapsto (q_{\\text{work}}, BZ_0)$',
                '$(\\varepsilon, A) \\mapsto (q_{\\text{work}}, \\varepsilon)$\n$(\\varepsilon, Z_0) \\mapsto (q_{\\text{work}}, BZ_0)$',
                '尚欠 1 单位：有 $A$ 弹毕回 $q_{\\text{work}}$；见 $Z_0$ 跨零压 $B$',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec10-cnf',
        title: 'CFG 化简算法与 Chomsky 范式（CNF）',
        summary: '用归纳算法逐项清除 $\\varepsilon$-产生式、单一产生式与无用符号，将任意非空无 $\\varepsilon$ 的 CFG 规整为纯二叉树形态',
        blocks: [
          {
            type: 'theorem',
            kind: '算法',
            title: '三大化简子算法的精确定义与归纳计算',
            body: '设上下文无关文法 $G = (V, T, S, P)$：\n1. **消去 $\\varepsilon$-产生式（可空变元集）**：称变元 $A \\in V$ **可空（Nullable）**，若 $A \\Rightarrow^* \\varepsilon$。\n   - *归纳求法*：基础——若 $A \\to \\varepsilon \\in P$，则 $A$ 可空；归纳——若 $A \\to B_1 B_2 \\cdots B_k \\in P$ 且所有 $B_i$ 均可空，则 $A$ 可空。\n   - *改写规则*：对每条 $A \\to X_1 \\cdots X_m \\in P$，枚举其中全部可空变元“保留/省略”的所有 $2^r$ 种组合（**丢弃全删后的空右部 $\\varepsilon$**），最后删去全部 $A \\to \\varepsilon$。新文法生成 $L(G) \\setminus \\{\\varepsilon\\}$。\n2. **消去单一产生式（单一偶对）**：形如 $A \\to B$（$A, B \\in V$）的规则称为**单一产生式**。称 $(A, B)$ 为**单一偶对（Unit Pair）**，若仅用单一产生式即可得 $A \\Rightarrow^* B$。\n   - *归纳求法*：基础——对所有 $A \\in V$，$(A, A)$ 是单一偶对（自反性）；归纳——若 $(A, B)$ 是单一偶对且 $B \\to C \\in P$ 是单一产生式，则 $(A, C)$ 是单一偶对。\n   - *改写规则*：对每个单一偶对 $(A, B)$ 及每条非单一产生式 $B \\to \\alpha \\in P$，加入 $A \\to \\alpha$，随后删除全部单一产生式（天然化解 $A \\to B \\to A$ 循环！）。\n3. **消去无用符号（生成符号 + 可达符号）**：称符号 $X \\in V \\cup T$ **有用（Useful）**，若存在推导 $S \\Rightarrow^* \\alpha X \\beta \\Rightarrow^* w \\in T^*$。它拆解为两项必要条件：\n   - **生成（Generating）**：$X \\Rightarrow^* w$ 对某 $w \\in T^*$ 成立。基础——所有终结符 $a \\in T$ 生成（若允许 $\\varepsilon$-规则则 $A \\to \\varepsilon$ 的 $A$ 也生成）；归纳——若 $A \\to X_1 \\cdots X_k \\in P$ 中所有 $X_i$ 均生成，则 $A$ 生成。\n   - **可达（Reachable）**：$S \\Rightarrow^* \\alpha X \\beta$。基础——$S$ 可达；归纳——若 $A$ 可达且 $A \\to \\alpha \\in P$，则 $\\alpha$ 中每个符号均可达。',
          },
          {
            type: 'compare',
            leftTitle: '反例警示：错用“先可达、后生成”会残留死符号！',
            leftItems: [
              '考察文法 $G$：$S \\to AB \\mid a,\\quad A \\to a$（变元 $B$ 无任何产生式）。',
              '**第 1 步先算可达**：从 $S$ 出发可触及 $S, A, B, a$——所有符号全部保留！',
              '**第 2 步再算生成**：$B$ 不生成，删去 $B$ 及 $S \\to AB$，余下 $S \\to a,\\; A \\to a$。',
              '**致命残留**：此时 **$A$ 已从 $S$ 不可达**，却成了漏网的无用符号！',
            ],
            rightTitle: '铁律证明：为何必须“先生成、后可达”？',
            rightItems: [
              '对同一文法 $S \\to AB \\mid a,\\; A \\to a$：',
              '**第 1 步先删非生成**：生成集为 $\\{a, S, A\\}$，删去 $B$ 及 $S \\to AB$，得 $S \\to a,\\; A \\to a$。',
              '**第 2 步再删不可达**：从 $S$ 出发仅可达 $\\{S, a\\}$，删去 $A$ 及 $A \\to a$，得干净的 $S \\to a$！',
              '**一般性证明**：第 1 步后每个留存符号均能生出终结串；第 2 步只删去从 $S$ 不可达的符号，而任一可达符号 $X$ 的任一终结派生树中所用符号必可由 $X$（进而由 $S$）到达，故绝不会被删——留下的符号**全部同时满足可达与生成**！',
            ],
          },
          {
            type: 'pattern',
            title: 'CFG $\\to$ CNF 五步全局强制次序流水线',
            steps: [
              '**第 1 步 · 消去 $\\varepsilon$-产生式**：求可空变元集，展开所有非空组合并删除 $A \\to \\varepsilon$（生成 $L(G) \\setminus \\{\\varepsilon\\}$）。',
              '**第 2 步 · 消去单一产生式**：求全部单一偶对 $(A, B)$（勿漏自反与环路传递），将非单一右部拷贝给 $A$，删除全部 $A \\to B$。',
              '**第 3 步 · 消去无用符号（严格先生成、后可达）**：先自底向上剔除非生成符号及其产生式，再从 $S$ 自顶向下剔除不可达符号。',
              '**第 4 步 · 隔离长右部中的终结符**：对所有右部长度 $\\ge 2$ 中出现的终结符 $a \\in T$，引入专属变元 $A_a \\to a$ 并替换之，使每条长产生式右部全为变元。',
              '**第 5 步 · 级联拆解长度 $\\ge 3$ 的右部**：将 $A \\to B_1 B_2 \\cdots B_k$（$k \\ge 3$）引入 $k - 2$ 个新变元拆成 $A \\to B_1 C_1,\\; C_1 \\to B_2 C_2,\\; \\dots,\\; C_{k-2} \\to B_{k-1} B_k$，最终每条规则均满足 **$A \\to BC$**（两变元）或 **$A \\to a$**（单终结符）。',
            ],
            insight:
              '为何全局顺序绝不可颠倒？① 消 $\\varepsilon$ 会制造新的单一产生式（如 $A \\to BC$ 在 $C$ 可空时生出 $A \\to B$）；② 消单一虽不会造新 $\\varepsilon$-规则，却会让被绕过的中间变元沦为不可达符号（成为新的无用符号）；③ 消无用内部又必须“先生成后可达”；④ 唯有扫净 $\\varepsilon$、单一与无用后，最后两步才直接落入纯 CNF！',
          },
          {
            type: 'table',
            caption: '端到端完整追踪：$\\{0^n 1^n \\mid n \\ge 1\\}$ 从简化 PDA 文法到 6 条 CNF 产生式',
            headers: ['流水线阶段', '本步核心计算', '执行后的完整产生式集合'],
            rows: [
              [
                '初始文法（简化 PDA 三元组文法）',
                '记 $S_0 = [q_0 Z_0 q_1],\\; U = [q_0 Z_0 q_0],\\; B = [q_0 X q_1],\\; C = [q_1 X q_1],\\; E = [q_1 Z_0 q_1]$',
                '$S \\to S_0 \\mid U,\\; S_0 \\to 0BE,\\; U \\to 0U,\\; B \\to 0BC \\mid 1,\\; C \\to 1,\\; E \\to \\varepsilon$',
              ],
              [
                '第 1 步 · 消 $\\varepsilon$',
                '可空集 $= \\{E\\}$；展开 $S_0 \\to 0BE$ 得 $0BE \\mid 0B$，删 $E \\to \\varepsilon$',
                '$S \\to S_0 \\mid U,\\; S_0 \\to 0BE \\mid 0B,\\; U \\to 0U,\\; B \\to 0BC \\mid 1,\\; C \\to 1$',
              ],
              [
                '第 2 步 · 消单一',
                '单一规则 $S \\to S_0,\\; S \\to U$；偶对 $(S, S_0), (S, U)$ 令 $S$ 继承 $0BE, 0B, 0U$',
                '$S \\to 0BE \\mid 0B \\mid 0U,\\; S_0 \\to 0BE \\mid 0B,\\; U \\to 0U,\\; B \\to 0BC \\mid 1,\\; C \\to 1$',
              ],
              [
                '第 3a 步 · 消非生成',
                '生成集 $= \\{0, 1, B, C, S, S_0\\}$；剔除非生成变元 $E, U$ 及其相关产生式',
                '$S \\to 0B,\\; S_0 \\to 0B,\\; B \\to 0BC \\mid 1,\\; C \\to 1$',
              ],
              [
                '第 3b 步 · 消不可达',
                '从 $S$ 出发可达 $\\{S, 0, B, C, 1\\}$；第 2 步使 $S_0$ 沦为不可达，剔除 $S_0$',
                '$S \\to 0B,\\; B \\to 0BC \\mid 1,\\; C \\to 1$',
              ],
              [
                '第 4 步 · 隔离终结符',
                '长右部 $0B, 0BC$ 仅含终结符 $0$，引入 $A \\to 0$ 替换长右部中的 $0$',
                '$S \\to AB,\\; B \\to ABC \\mid 1,\\; C \\to 1,\\; A \\to 0$',
              ],
              [
                '第 5 步 · 拆长右部（最终 6 条 CNF）',
                '仅 $B \\to ABC$ 长为 3，引入 $D \\to BC$ 拆为 $B \\to AD$（验证：$L(B)=\\{0^k 1^{k+1}\\},\\; L(S)=\\{0^n 1^n \\mid n\\ge 1\\}$）',
                '**$S \\to AB,\\; B \\to AD,\\; D \\to BC,\\; A \\to 0,\\; B \\to 1,\\; C \\to 1$**',
              ],
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: 'CNF 二叉树高度与产物长度上界（通往第 11 讲的桥梁）',
            body: '设文法 $G = (V, T, S, P)$ 为 Chomsky 范式，若以某变元 $A \\in V$ 为根的语法分析树**树高为 $h$**（定义为从根到叶节点最长路径的**边数**），则该树派生的终结串 $w$ 的长度必满足 $|w| \\le 2^{h-1}$。\n**对 $h \\ge 1$ 数学归纳证明**：\n- **基础（$h = 1$）**：根 $A$ 经单步终结规则 $A \\to a$ 直达叶节点，$|w| = |a| = 1 = 2^{1-1}$。\n- **归纳步（$h \\ge 2$）**：根 $A$ 必使用二元规则 $A \\to BC$ 展开为两棵子树，各自树高均 $\\le h - 1$。由归纳假设，两子树产物 $w_1, w_2$ 满足 $|w_1| \\le 2^{h-2}$ 且 $|w_2| \\le 2^{h-2}$，从而 $|w| = |w_1| + |w_2| \\le 2^{h-2} + 2^{h-2} = 2^{h-1}$。$\\square$\n\n**逆否推论**：只要 $|w| \\ge 2^{|V|}$，便有 $2^{|V|} \\le |w| \\le 2^{h-1} \\implies h \\ge |V| + 1$，最长根叶路径必含至少 $|V| + 1$ 个变元——这正是第 11 讲 **CFL 泵引理**与 $O(n^3)$ **CYK 算法**的共同基石！',
            math: '\\text{CNF 树高 } h \\implies |w| \\le 2^{h-1}, \\qquad |w| \\ge 2^{|V|} \\implies h \\ge |V| + 1',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '构造终态型 DPDA 与多倍计数器',
        trigger: '为确定分界语言（如 $wcw^R, 0^n1^m0^n$）或加权计数（如 $n_a = k\\,n_b$）设计 DPDA',
        template: '逐一核对每对 $(q, X)$：**同栈顶下读字符边与 $\\varepsilon$-边绝不并存**；若需归零进终态，将平衡态 $q_{\\text{eq}}$ 与工作态 $q_{\\text{work}}$ 拆开，让 $q_{\\text{work}}$ 仅在栈顶 $Z_0$ 走 $\\varepsilon$-边；比例 $1:k$ 用 $k-1$ 个中间 $\\varepsilon$-弹栈态处理跨 $Z_0$ 翻面（$m=0$ 等退化边界参考 HW10 第 1 题）。',
      },
      {
        name: '前缀性质与无二义性证明',
        trigger: '判定某语言能否被空栈 DPDA 识别，或证明 DCFL 拥有无二义 CFG',
        template: '空栈型 DPDA $\\iff$ 终态型 DPDA + 前缀性质（反证不属空栈 DPDA 只需挑出互为真前缀的两个串 $x, xz \\in L$！）；一般终态 DPDA 转无二义 CFG 统一走“加末尾标记 $\\$$ $\\to$ 空栈 DPDA $\\to$ 无二义 CFG $\\to$ 令 $\\$ \\to \\varepsilon$”。',
      },
      {
        name: 'CFG $\\to$ CNF 五步化简防错清单',
        trigger: '题目要求依次消 $\\varepsilon$、消单一、消无用并转 CNF（HW10 第 3 题必考）',
        template: '严格锁定次序：**消 $\\varepsilon$ $\\to$ 消单一 $\\to$ 消无用（先生成、后可达）$\\to$ 隔离终结符 $\\to$ 拆长右部**。每一步结束都把完整产生式抄清再进下一步；算单一偶对别漏自反 $(A, A)$ 与环路强连通分量！',
      },
    ],
  },

  {
    id: 'lec11',
    number: 11,
    unit: 'unit2',
    title: 'CFL 泵引理、封闭性与 CYK 算法',
    subtitle: '由 CNF 二叉树直出的 CFL 泵引理、CFL 封闭性与判定边界、CYK 区间动态规划',
    sourceFile: 'Unit II · CFL 泵引理、封闭性与 CYK 算法',
    drivingQuestion:
      '配上一个栈后，自动机能轻松匹配两段对称结构 $\\{0^n 1^n\\}$，但面对三段同步计数 $\\{a^n b^n c^n\\}$ 或整体复制 $\\{ww\\}$ 时，单栈的数学极限究竟在哪里？又该如何用多项式时间判定任意串 $w \\in L(G)$？',
    keyTakeaways: [
      'CNF 树高界 $|w| \\le 2^{h-1}$ 令 $|V| = m$ 时取 $n = 2^m$，底端 $m+1$ 变元鸽笼重复直出 CFL 泵引理',
      'CFL 泵引理核心：$z = uvwxy$，自由滑窗 $|vwx| \\le n$，非空双翼 $|vx| \\ge 1$，$\\forall i \\ge 0,\\; uv^i w x^i y \\in L$',
      'CFL 对 $\\cup, \\cdot, *, R, h, h^{-1}, L/a$ 与 $\\text{CFL} \\cap \\text{REG}$ 封闭；对 $\\cap, \\overline{L}, \\max, \\text{half}$ 不封闭',
      'CYK 算法在 CNF 上自底向上做区间 DP，以 $O(n^3)$ 彻底解决成员判定，配合倒查表手算零漏项',
    ],
    relatedHomeworkIds: ['hw11-1', 'hw11-2', 'hw11-3', 'hw11-4', 'hw11-b1', 'hw11-b2', 'hw11-b3', 'hw11-b4'],
    sections: [
      {
        id: 'lec11-pumping',
        title: 'CFL 泵引理：由 CNF 二叉树界直接推导',
        summary: '正则泵引理靠 DFA 状态重复“抽 1 个环 $y$”；CFL 泵引理靠 CNF 树底端变元重复“同步抽对称双翼 $v, x$”',
        blocks: [
          {
            type: 'theorem',
            kind: '引理',
            title: '上下文无关语言泵引理（Pumping Lemma for CFLs）',
            body: '若 $L$ 是上下文无关语言，则存在常数 $n \\ge 1$，使得对任意字符串 $z \\in L$ 且 $|z| \\ge n$，均可将 $z$ 拆分为五段 $z = uvwxy$，同时满足：\n1. **滑窗宽度受限**：$|vwx| \\le n$（重复子树扎根在语法树底端，窗口最多覆盖 $n$ 个连续字符）；\n2. **双翼不全为空**：$|vx| \\ge 1$（两翼 $v, x$ 中至少有一个非空）；\n3. **对称同步泵取**：对一切整数 $i \\ge 0$，都有 $u v^i w x^i y \\in L$。',
            math: '\\exists n \\ge 1 \\; \\forall z \\in L_{|z| \\ge n} \\; \\exists u,v,w,x,y:\\; (z = uvwxy) \\land |vwx| \\le n \\land |vx| \\ge 1 \\land \\forall i \\ge 0,\\; u v^i w x^i y \\in L',
          },
          {
            type: 'pattern',
            title: '从第 10 讲 CNF 高度界 $|w| \\le 2^{h-1}$ 五步直出证明',
            steps: [
              '**取泵常数 $n = 2^m$**：若 $L = \\emptyset$ 或 $L = \\{\\varepsilon\\}$，任取 $n \\ge 1$ 均空真成立；否则将 $L \\setminus \\{\\varepsilon\\}$ 化为 CNF 文法 $G = (V, T, S, P)$，记变元数 $m = |V|$，令 **$n = 2^m$**。',
              '**由长度逼出树高下界**：任取 $z \\in L$ 且 $|z| \\ge n = 2^m$（必有 $z \\neq \\varepsilon$），考察 $z$ 在 $G$ 中的任一语法分析树 $T$。由第 10 讲定理 $|z| \\le 2^{h-1}$，得 $2^m \\le 2^{h-1} \\implies h \\ge m + 1$。',
              '**底端 $m + 1$ 个变元鸽笼重复**：取 $T$ 中一条最长根叶路径（含 $h \\ge m + 1$ 条边，即自顶向下经 $h$ 个变元后抵达 1 个终结符叶子）。聚焦该路径**最底端的 $m + 1$ 个变元**——由鸽笼原理，必有某变元 $A \\in V$ 至少出现两次，记上方为 $A_{\\text{hi}}$、下方为 $A_{\\text{lo}}$。',
              '**由嵌套子树读出 $|vwx| \\le n$ 与 $|vx| \\ge 1$**：令 $A_{\\text{lo}}$ 子树产物为 $w$，$A_{\\text{hi}}$ 子树产物为 $vwx$，树其余部分为左 $u$、右 $y$。\n  - 因 $A_{\\text{hi}}$ 位于最长路径的底端 $m + 1$ 个变元内，$A_{\\text{hi}}$ 子树的高度必 $\\le m + 1$，再套 CNF 高度界立得 **$|vwx| \\le 2^{(m+1)-1} = 2^m = n$**！\n  - 在 $A_{\\text{hi}}$ 处必应用二元规则 $A_{\\text{hi}} \\to BC$，其中一分支通向 $A_{\\text{lo}}$，另一兄弟子树完全落在 $A_{\\text{lo}}$ 之外；因 CNF **无 $\\varepsilon$-产生式**，该兄弟子树必贡献至少 1 个终结符进 $v$ 或 $x$，故 **$|vx| \\ge 1$**！',
              '**剪贴同根子树完成泵取**：用 $A_{\\text{lo}}$ 子树替换 $A_{\\text{hi}}$ 子树得 $uwy$（$i = 0$）；反复将 $A_{\\text{hi}}$ 子树嫁接到 $A_{\\text{lo}}$ 处，即对任意 $i \\ge 0$ 派生出合法串 $u v^i w x^i y \\in L$。$\\square$',
            ],
            insight:
              '为什么必须从路径**底端**向上数 $m + 1$ 个变元，而不能从树根向下数？因为从底端数才能把 $A_{\\text{hi}}$ 子树的高度封死在 $\\le m + 1$，从而换来最致命的约束 $|vwx| \\le 2^m = n$！',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pumping',
              data: {
                mode: 'cfl',
                title: 'CFL 泵引理滑窗博弈：证明 $L = \\{a^k b^k c^k \\mid k \\ge 0\\}$ 不是 CFL',
                languageLatex: 'L = \\{a^k b^k c^k \\mid k \\ge 0\\}',
                chosenStringLatex: 'z = a^n b^n c^n',
                chosenStringDesc: '中间隔离段 $b^n$ 长为 $n$，导致 $|vwx| \\le n$ 的滑窗绝无法同时触及 $a$ 与 $c$！',
                cases: [
                  {
                    label: '情形 1：$vwx$ 落在 $a, b$ 区（不含 $c$）',
                    splitDesc: '因为 $|vwx| \\le n$，若滑窗左端始于 $a^n$，最远只能伸入 $b^n$，绝不含任何 $c$。设 $vx$ 含 $r$ 个 $a$ 与 $s$ 个 $b$，由 $|vx| \\ge 1$ 知 $r + s \\ge 1$。',
                    segments: [
                      { text: '$a \\cdots a$', role: 'u' },
                      { text: '$v$（仅含 $a, b$）', role: 'v' },
                      { text: '$w$（仅含 $a, b$）', role: 'w' },
                      { text: '$x$（仅含 $a, b$）', role: 'x' },
                      { text: '$b \\cdots b\\, c^n$', role: 'y' },
                    ],
                    pumpI: 0,
                    pumpedText: '$u v^0 w x^0 y = uwy$：$\\#_a + \\#_b = 2n - (r + s) < 2n$，而 $\\#_c = n$',
                    contradiction: '因 $r + s \\ge 1$，$a$ 或 $b$ 的个数严格小于 $n = \\#_c$，故 $uwy \\notin L$！',
                  },
                  {
                    label: '情形 2：$vwx$ 落在 $b, c$ 区（不含 $a$）',
                    splitDesc: '若滑窗左端始于 $b^n$ 或 $c^n$，则滑窗完全避开 $a^n$。设 $vx$ 含 $s$ 个 $b$ 与 $t$ 个 $c$，由 $|vx| \\ge 1$ 知 $s + t \\ge 1$。',
                    segments: [
                      { text: '$a^n\\, b \\cdots b$', role: 'u' },
                      { text: '$v$（仅含 $b, c$）', role: 'v' },
                      { text: '$w$（仅含 $b, c$）', role: 'w' },
                      { text: '$x$（仅含 $b, c$）', role: 'x' },
                      { text: '$c \\cdots c$', role: 'y' },
                    ],
                    pumpI: 0,
                    pumpedText: '$u v^0 w x^0 y = uwy$：$\\#_a = n$，而 $\\#_b + \\#_c = 2n - (s + t) < 2n$',
                    contradiction: '因 $s + t \\ge 1$，$b$ 或 $c$ 的个数严格小于 $n = \\#_a$，故 $uwy \\notin L$！',
                  },
                ],
              },
            },
          },
          {
            type: 'table',
            caption: '正则泵引理 vs CFL 泵引理核心差异速查',
            headers: ['对比维度', '正则语言泵引理（第 5 讲）', '上下文无关语言泵引理（本讲）'],
            rows: [
              ['推导模型与泵常数', 'DFA 状态数鸽笼，$n = |Q|$', 'CNF 二叉树底端变元鸽笼，$n = 2^{|V|}$'],
              ['串拆分形态', '$w = xyz$（**单翼环** $y$）', '$z = uvwxy$（**对称双翼** $v, x$）'],
              ['位置 / 宽度限制', '$|xy| \\le n$（**钉死在串首**前 $n$ 位）', '$|vwx| \\le n$（**自由滑动窗口**，宽度 $\\le n$）'],
              ['非空条件', '$|y| \\ge 1$', '$|vx| \\ge 1$（允许其一为空，不能同空）'],
              ['泵取形态', '$\\forall i \\ge 0,\\; x y^i z \\in L$', '$\\forall i \\ge 0,\\; u v^i w x^i y \\in L$'],
              ['选串与破局心法', '令首段长度 $\\ge n$ 将 $y$ 锁死于首段（如 $0^n 1^n$）', '令**中间隔离段**长度 $\\ge n$ 封杀“跨三段”（如 $a^n b^n c^n$），按情形灵活配合 $i = 0$ 与 $i = 2$（如 HW11 第 1 题）'],
            ],
          },
        ],
      },
      {
        id: 'lec11-closure',
        title: 'CFL 的封闭性构造与判定性质边界',
        summary: '系统掌握八大封闭构造与四大不封闭反例，重点精通 $\\text{CFL} \\cap \\text{REG}$ 乘积大法与可判定边界',
        blocks: [
          {
            type: 'table',
            caption: 'CFL 封闭运算的标准构造配方（设 $G_1, G_2$ 变元集不交）',
            headers: ['封闭运算', '构造模型', '核心构造方法与正确性要点'],
            rows: [
              ['并 $L_1 \\cup L_2$', 'CFG', '新增开始符 $S$，加入 $S \\to S_1 \\mid S_2$ 并合并 $P_1 \\cup P_2$'],
              ['连接 $L_1 L_2$', 'CFG', '新增开始符 $S$，加入 $S \\to S_1 S_2$ 并合并 $P_1 \\cup P_2$'],
              ['星闭包 $L_1^*$', 'CFG', '新增开始符 $S$，加入 $S \\to S_1 S \\mid \\varepsilon$（零或多次串联）'],
              ['反转 $L^R$', 'CFG', '将 $P$ 中每条产生式 $A \\to \\beta$ 倒写为 $A \\to \\beta^R$，对推导步数归纳即得 $L(G^R) = L^R$（HW11 思考题 3）'],
              ['同态 $h(L)$（及代换 $s(L)$）', 'CFG', '把每条产生式右部出现的终结符 $a$ 直接替换为串 $h(a)$（若为 CFL 代换则替换为 $s(a)$ 的开始符 $S_a$）'],
              [
                '逆同态 $h^{-1}(L)$',
                '带缓冲区 PDA',
                '状态扩充为 $(q, x)$，其中有限缓冲区 $x$ 为某 $h(a)$ 的后缀：缓冲为空时读入 $a$ 装填 $h(a)$；缓冲非空时用 $\\varepsilon$-步逐字符喂给原 PDA $P$ 并同步演栈，终态为 $F \\times \\{\\varepsilon\\}$',
              ],
              [
                '与正则语言交 $L \\cap R$',
                'PDA $\\times$ DFA',
                '状态取笛卡尔积 $Q_P \\times Q_D$，**仅保留原 PDA 唯一的栈**；特例得对正则集合差 $L - R = L \\cap \\overline{R}$ 也封闭！',
              ],
              [
                '单字符右商 $L / a$',
                'CNF 文法',
                '利用 CNF **无 $\\varepsilon$-产生式**（故 $A \\to BC$ 的尾字符 $a$ 必落于右子树 $C$），为每个变元设削尾副本 $A\'$：保留原规则，对 $A \\to BC$ 加 $A\' \\to BC\'$，对 $A \\to a$ 加 $A\' \\to \\varepsilon$，以 $S\'$ 为新开始符（HW11 第 2 题）',
              ],
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '$\\text{CFL} \\cap \\text{REG}$ 乘积构造与“先交正则再泵”杀手锏',
            body: '设终态型 PDA $P = (Q_P, \\Sigma, \\Gamma, \\delta_P, q_0, Z_0, F_P)$ 识别 $L \\in \\text{CFL}$，DFA $D = (Q_D, \\Sigma, \\delta_D, p_0, F_D)$ 识别 $R \\in \\text{REG}$。构造终态型乘积 PDA $M = (Q_P \\times Q_D,\\; \\Sigma,\\; \\Gamma,\\; \\delta,\\; (q_0, p_0),\\; Z_0,\\; F_P \\times F_D)$：\n- **读字符步（$a \\in \\Sigma$）**：若 $(q\', \\gamma) \\in \\delta_P(q, a, X)$，则 $\\big((q\', \\delta_D(p, a)),\\; \\gamma\\big) \\in \\delta((q, p), a, X)$（两机同步前进）；\n- **$\\varepsilon$-步**：若 $(q\', \\gamma) \\in \\delta_P(q, \\varepsilon, X)$，则 $\\big((q\', p),\\; \\gamma\\big) \\in \\delta((q, p), \\varepsilon, X)$（PDA 走空步演栈，DFA 保持原状态 $p$ 不动）。\n\n**为何只需一个栈？** 因为 DFA 不使用栈，乘积机只复用 $P$ 的单栈，故仍为合法 PDA（而两个 PDA 相交需要两个栈，能力跃迁至图灵机！）。\n**实战大杀器——过滤乱序变有序**：欲证 $L = \\{w \\in \\{a, b, c\\}^* \\mid n_a(w) = n_b(w) = n_c(w)\\} \\notin \\text{CFL}$，直接泵引理极易陷入字符交错的繁杂分类；反设 $L \\in \\text{CFL}$，立即与正则语言 $a^* b^* c^*$ 求交得 $L \\cap a^* b^* c^* = \\{a^n b^n c^n \\mid n \\ge 0\\} \\notin \\text{CFL}$，三行一击毙命！',
            math: 'L \\in \\text{CFL} \\land R \\in \\text{REG} \\implies L \\cap R = L(P \\times D) \\in \\text{CFL}',
          },
          {
            type: 'table',
            caption: 'CFL 不封闭运算与精确反例库',
            headers: ['不封闭运算', '经典反例构造', '反证结论'],
            rows: [
              [
                '交 $L_1 \\cap L_2$',
                '$L_1 = \\{a^n b^n c^m \\mid n,m \\ge 0\\}$，$L_2 = \\{a^m b^n c^n \\mid n,m \\ge 0\\}$',
                '$L_1 \\cap L_2 = \\{a^n b^n c^n \\mid n \\ge 0\\} \\notin \\text{CFL}$',
              ],
              [
                '补 $\\overline{L}$ 与差 $L_1 - L_2$',
                '德摩根律反推；具体反例 $\\overline{\\{ww \\mid w \\in \\{a,b\\}^*\\}} \\in \\text{CFL}$',
                '若对补封闭则结合对并封闭推出对交封闭，矛盾；且 $\\{ww\\} \\notin \\text{CFL}$',
              ],
              [
                '极大串 $\\max(L)$',
                '$L = \\{0^i 1^j 2^k \\mid k \\le i\\} \\cup \\{0^i 1^j 2^k \\mid k \\le j\\} \\in \\text{CFL}$',
                '$\\max(L) = \\{0^i 1^j 2^{\\max(i,j)} \\mid \\max(i,j) \\ge 1\\} \\notin \\text{CFL}$（HW11 思考题 2(b)）',
              ],
              [
                '前半段 $\\text{half}(L)$',
                '$L = \\{0^i 1^i 2^j \\# 3^{3j+1} \\mid i, j \\ge 0\\} \\in \\text{CFL}$',
                '$\\text{half}(L) \\cap 0^* 1^* 2^* \\# = \\{0^i 1^i 2^i \\# \\mid i \\ge 0\\} \\notin \\text{CFL}$（HW11 思考题 2(c)）',
              ],
            ],
          },
          {
            type: 'compare',
            leftTitle: 'CFL 的可判定性质（均有明确算法）',
            leftItems: [
              '**成员判定（$w \\in L(G)?$）**：空串查 $S$ 是否可空；非空串转 CNF 后跑 **CYK 算法**，时间 $O(|w|^3)$。',
              '**空性判定（$L(G) = \\emptyset?$）**：运行第 10 讲的**生成符号算法**，检验开始符 $S$ 是否属于生成符号集，时间 $O(|G|)$。',
              '**有限性判定（$L(G)$ 是否有限？）**：方法一（泵引理 + CYK）——转无无用 CNF（$n = 2^{|V|}$），$L(G)$ 无穷 $\\iff$ 存在长度满足 $n \\le |w| \\le 2n - 1$ 的串属于 $L(G)$；方法二（多项式图论法）——在无无用 CNF 依赖图上判是否存在有向环，时间 $O(|V|+|P|)$（HW11 思考题 4）。',
            ],
            rightTitle: 'CFL 的不可判定性质（第 14 讲经 PCP 证明）',
            rightItems: [
              '**等价性**：判定两个文法是否满足 $L(G_1) = L(G_2)$ 不可判定。',
              '**满性（全域性）**：判定 $L(G) = \\Sigma^*$ 不可判定（与正则形成鲜明对比！）。',
              '**包含性与交空性**：$L(G_1) \\subseteq L(G_2)?$、$L(G_1) \\cap L(G_2) = \\emptyset?$ 均不可判定。',
              '**二义性**：判定任意 CFG $G$ 是否二义，以及判定 $L(G)$ 是否为固有二义语言均不可判定。',
            ],
          },
        ],
      },
      {
        id: 'lec11-cyk',
        title: 'CYK 算法：CNF 上的区间动态规划',
        summary: '依托 CNF 的二元分解结构，自底向上填充三角形动态规划表，以 $O(n^3)$ 彻底攻克任意 CFL 成员判定',
        blocks: [
          {
            type: 'theorem',
            kind: '算法',
            title: 'CYK 算法（Cocke-Younger-Kasami）形式化递推',
            body: '设文法 $G = (V, T, S, P)$ 已化为 Chomsky 范式，给定非空输入串 $w = a_1 a_2 \\cdots a_n$（$n = |w| \\ge 1$）。对所有 $1 \\le i \\le j \\le n$，定义动态规划表项 $X_{i,j} = \\{A \\in V \\mid A \\Rightarrow^* a_i a_{i+1} \\cdots a_j\\}$：\n- **底层初始化（长度 $\\ell = 1$）**：$X_{i,i} = \\{A \\in V \\mid A \\to a_i \\in P\\}$；\n- **区间递推（长度 $\\ell = 2, 3, \\dots, n$）**：对每个长为 $\\ell$ 的区间 $[i, j]$（$j = i + \\ell - 1$），枚举所有切分点 $k \\in \\{i, i+1, \\dots, j-1\\}$，合并所有满足 $A \\to BC \\in P$（$B \\in X_{i,k},\\; C \\in X_{k+1,j}$）的变元 $A$；\n- **验收判定**：$w \\in L(G) \\iff S \\in X_{1,n}$。',
            math: 'X_{i,j} = \\bigcup_{k=i}^{j-1} \\big\\{\\, A \\in V \\;\\big|\\; A \\to BC \\in P,\\; B \\in X_{i,k},\\; C \\in X_{k+1,j} \\,\\big\\}',
          },
          {
            type: 'pattern',
            title: '自底向上填表、$O(n^3)$ 复杂度分析与“右部倒查表”手算技巧',
            steps: [
              '**手算前置神技——建立右部倒查表**：先将全部 CNF 产生式按右部归类反查（如 $AB \\mapsto \\{S, C\\}$），填表时只做集合笛卡尔积配对再查字典，彻底杜绝漏看产生式！',
              '**自底向上逐层填表**：按子串长度 $\\ell = 1 \\to 2 \\to \\cdots \\to n$ 从金字塔底行一路填到顶格 $X_{1,n}$。计算 $X_{i,j}$ 时，所依赖的左半 $X_{i,k}$ 与右半 $X_{k+1,j}$ 长度均严格小于 $\\ell$，保证全部已就绪。',
              '**精确 $O(n^3)$ 复杂度证明**：三角形表格共 $\\frac{n(n+1)}{2} = \\Theta(n^2)$ 格；第 $\\ell$ 层有 $n - \\ell + 1$ 格，每格枚举 $\\ell - 1$ 个断点 $k$，总断点检查次数恰好为 $\\sum_{\\ell=2}^{n} (n - \\ell + 1)(\\ell - 1) = \\frac{n(n^2 - 1)}{6} = \\Theta(n^3)$。对固定文法，每对配对查表耗时 $O(|P|)$，故总时间复杂度 **$O(|P| \\cdot n^3) = O(n^3)$**、空间复杂度 **$O(|V| \\cdot n^2) = O(n^2)$**。',
              '**顶格判归属（及回溯建树）**：检验 $S \\in X_{1,n}$ 即可判定 $w \\in L(G)$；若需输出语法分析树，只需在每格顺手记下命中的断点 $k$ 与规则 $A \\to BC$ 回溯还原。',
            ],
            insight:
              'CYK 之所以能把指数级暴力搜索压成多项式 $O(n^3)$，全靠 **CNF 消除了 $\\varepsilon$-规则、单一规则和三元以上分支**——任何长度 $\\ge 2$ 的派生都严格对应唯一一次二元切分 $a_i \\cdots a_k$ 与 $a_{k+1} \\cdots a_j$，把问题变成标准的区间动态规划！',
          },
          {
            type: 'table',
            caption: '演示文法 $S \\to AB \\mid BC,\\; A \\to BA \\mid a,\\; B \\to CC \\mid b,\\; C \\to AB \\mid a$ 的右部倒查表',
            headers: ['右部形态（单字符 / 变元偶对）', '$a$', '$b$', '$AB$', '$BA$', '$BC$', '$CC$', '其他偶对'],
            rows: [
              ['对应左部变元集合', '$\\{A, C\\}$', '$\\{B\\}$', '$\\{S, C\\}$', '$\\{A\\}$', '$\\{S\\}$', '$\\{B\\}$', '$\\emptyset$'],
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'cyk',
              data: {
                title: 'CYK 交互式金字塔演示：$w = baaba$（点击任意格逐一核验断点 $k$ 与倒查表匹配）',
                word: 'baaba',
                productions: [
                  { lhs: 'S', rhs: ['AB', 'BC'] },
                  { lhs: 'A', rhs: ['BA', 'a'] },
                  { lhs: 'B', rhs: ['CC', 'b'] },
                  { lhs: 'C', rhs: ['AB', 'a'] },
                ],
                accepted: true,
                cells: [
                  { i: 1, j: 1, vars: ['B'], derivations: ['单字符 $b$：匹配 $B \\to b \\implies \\{B\\}$'] },
                  { i: 2, j: 2, vars: ['A', 'C'], derivations: ['单字符 $a$：匹配 $A \\to a,\\; C \\to a \\implies \\{A, C\\}$'] },
                  { i: 3, j: 3, vars: ['A', 'C'], derivations: ['单字符 $a$：匹配 $A \\to a,\\; C \\to a \\implies \\{A, C\\}$'] },
                  { i: 4, j: 4, vars: ['B'], derivations: ['单字符 $b$：匹配 $B \\to b \\implies \\{B\\}$'] },
                  { i: 5, j: 5, vars: ['A', 'C'], derivations: ['单字符 $a$：匹配 $A \\to a,\\; C \\to a \\implies \\{A, C\\}$'] },
                  {
                    i: 1,
                    j: 2,
                    vars: ['S', 'A'],
                    derivations: ['$k = 1$: $X_{1,1} \\times X_{2,2} = \\{B\\} \\times \\{A, C\\} = \\{BA, BC\\} \\implies A \\to BA,\\; S \\to BC$'],
                  },
                  {
                    i: 2,
                    j: 3,
                    vars: ['B'],
                    derivations: ['$k = 2$: $X_{2,2} \\times X_{3,3} = \\{A, C\\} \\times \\{A, C\\}$ 含 $CC \\implies B \\to CC$'],
                  },
                  {
                    i: 3,
                    j: 4,
                    vars: ['S', 'C'],
                    derivations: ['$k = 3$: $X_{3,3} \\times X_{4,4} = \\{A, C\\} \\times \\{B\\}$ 含 $AB \\implies S \\to AB,\\; C \\to AB$'],
                  },
                  {
                    i: 4,
                    j: 5,
                    vars: ['S', 'A'],
                    derivations: ['$k = 4$: $X_{4,4} \\times X_{5,5} = \\{B\\} \\times \\{A, C\\} = \\{BA, BC\\} \\implies A \\to BA,\\; S \\to BC$'],
                  },
                  {
                    i: 1,
                    j: 3,
                    vars: [],
                    derivations: [
                      '$k = 1$: $X_{1,1} \\times X_{2,3} = \\{B\\} \\times \\{B\\} = \\{BB\\} \\implies \\emptyset$',
                      '$k = 2$: $X_{1,2} \\times X_{3,3} = \\{S, A\\} \\times \\{A, C\\} \\implies \\emptyset$',
                    ],
                  },
                  {
                    i: 2,
                    j: 4,
                    vars: ['B'],
                    derivations: [
                      '$k = 2$: $X_{2,2} \\times X_{3,4} = \\{A, C\\} \\times \\{S, C\\}$ 含 $CC \\implies B \\to CC$',
                      '$k = 3$: $X_{2,3} \\times X_{4,4} = \\{B\\} \\times \\{B\\} = \\{BB\\} \\implies \\emptyset$',
                    ],
                  },
                  {
                    i: 3,
                    j: 5,
                    vars: ['B'],
                    derivations: [
                      '$k = 3$: $X_{3,3} \\times X_{4,5} = \\{A, C\\} \\times \\{S, A\\} \\implies \\emptyset$',
                      '$k = 4$: $X_{3,4} \\times X_{5,5} = \\{S, C\\} \\times \\{A, C\\}$ 含 $CC \\implies B \\to CC$',
                    ],
                  },
                  {
                    i: 1,
                    j: 4,
                    vars: [],
                    derivations: [
                      '$k = 1$: $X_{1,1} \\times X_{2,4} = \\{B\\} \\times \\{B\\} \\implies \\emptyset$',
                      '$k = 2$: $X_{1,2} \\times X_{3,4} = \\{S, A\\} \\times \\{S, C\\} \\implies \\emptyset$',
                      '$k = 3$: $X_{1,3} \\times X_{4,4} = \\emptyset \\times \\{B\\} \\implies \\emptyset$',
                    ],
                  },
                  {
                    i: 2,
                    j: 5,
                    vars: ['S', 'A', 'C'],
                    derivations: [
                      '$k = 2$: $X_{2,2} \\times X_{3,5} = \\{A, C\\} \\times \\{B\\}$ 含 $AB \\implies \\{S, C\\}$',
                      '$k = 3$: $X_{2,3} \\times X_{4,5} = \\{B\\} \\times \\{S, A\\}$ 含 $BA \\implies \\{A\\}$',
                      '$k = 4$: $X_{2,4} \\times X_{5,5} = \\{B\\} \\times \\{A, C\\}$ 含 $BA, BC \\implies \\{S, A\\}$',
                    ],
                  },
                  {
                    i: 1,
                    j: 5,
                    vars: ['S', 'A', 'C'],
                    derivations: [
                      '$k = 1$: $X_{1,1} \\times X_{2,5} = \\{B\\} \\times \\{S, A, C\\}$ 含 $BA, BC \\implies \\{S, A\\}$',
                      '$k = 2$: $X_{1,2} \\times X_{3,5} = \\{S, A\\} \\times \\{B\\}$ 含 $AB \\implies \\{S, C\\}$',
                      '$k = 3$: $X_{1,3} \\times X_{4,5} = \\emptyset \\times \\{S, A\\} \\implies \\emptyset$',
                      '$k = 4$: $X_{1,4} \\times X_{5,5} = \\emptyset \\times \\{A, C\\} \\implies \\emptyset$',
                      '合并得 $X_{1,5} = \\{S, A, C\\}$，含开始符号 $S$，故 $baaba \\in L(G)$！',
                    ],
                  },
                ],
              },
            },
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '证明非 CFL 的两步组合拳',
        trigger: '证明某语言（如 $a^n b^n c^i\\,(n\\le i\\le 2n)$、$a^n b^{2n} c^{4n}$、$0^p$ 素数、$ww^R w$、$n_a=n_b=n_c$）不是 CFL',
        template: '① **先过滤再泵**：遇字符乱序或带干扰模式，先反设 $L \\in \\text{CFL}$ 并与正则语言 $R$ 求交（利用 $\\text{CFL} \\cap \\text{REG}$ 封闭）滤成标准有序形式；② **直接上 CFL 泵引理**：选串令中间隔离段长度 $\\ge n$ 封杀“跨三段”，分滑窗在左两段 / 右两段讨论，灵活配合上泵 $i = 2$ 与下泵 $i = 0$（素数长取 $i = p + 1$ 造合数 $p(1+k)$）。',
      },
      {
        name: '证明 CFL 封闭性与不封闭性',
        trigger: '要求证明 CFL 对某新运算（如 $L/a, L^R$）封闭，或对某运算（如 $\\max, \\text{half}$）不封闭',
        template: '证封闭优先选趁手模型：拼凑类用 CFG、剪尾/前缀类用 **CNF（无 $\\varepsilon$-产生式！）**、交正则与逆同态用 **PDA**；证不封闭则构造易得的 CFL $L$，使运算结果（必要时再交一个正则语言）恰好落出 $\\{a^n b^n c^n\\}$ 或 $\\{0^i 1^j 2^{\\max(i,j)}\\}$ 等经典非 CFL！',
      },
      {
        name: 'CYK 手算与判定性质速判',
        trigger: '运行 CYK 判 $w \\in L(G)$（HW11 第 4 题）或设计 CFL 空性/有限性判定算法',
        template: 'CYK 起手必先列**右部倒查表**，按层 $\\ell = 1 \\to n$ 逐格枚举断点 $k$ 绝不漏项；空性判定走“生成符号集”，有限性判定走“$[n, 2n-1]$ + CYK”或“无无用 CNF 依赖图判环”。',
      },
    ],
  },
]
