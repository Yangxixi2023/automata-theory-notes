import { Lecture } from '../../types'

export const LECTURES_07_09: Lecture[] = [
  {
    id: 'lec07',
    number: 7,
    unit: 'unit2',
    title: 'DFA 扩展与上下文无关文法',
    subtitle: 'Moore / Mealy 输出型自动机、FA 复杂性与 ReDoS 本质、CFG 定义、五元等价闭环与双向语言证明',
    sourceFile: 'Unit II · 有输出自动机与上下文无关文法',
    drivingQuestion:
      '有限自动机除了回答“接受/拒绝”，如何流式输出计算结果？NFA 模拟的多项式上界为何会在工业正则引擎里崩塌为指数级 ReDoS？而面对括号嵌套与递归语法等非正则语言，又该如何升级文法规则跨越正则边界？',
    keyTakeaways: [
      'Moore 机输出仅取决于当前状态（串长 $n \\mapsto$ 输出长 $n+1$）；Mealy 机输出取决于状态与输入（串长 $n \\mapsto$ 输出长 $n$）',
      'DFA 时间 $O(|w|)$；NFA 状态集推进 $O(|Q|^2|w|)$、记忆化回溯 $O(|Q||w|)$；ReDoS 根源于反向引用突破正则边界',
      'CFG 四元组 $G=(V,T,S,P)$ 打破单变元限制，产生式右部可任意嵌套递归',
      '五元等价闭环：归约 $\\to$ 语法分析树 $\\to$ 最左/最右推导 $\\to$ 一般推导 $\\to$ 归约',
    ],
    relatedHomeworkIds: ['hw07-1', 'hw07-2', 'hw07-b1', 'hw07-b2', 'hw07-b3'],
    sections: [
      {
        id: 'lec07-moore-mealy',
        title: '带输出的有限自动机：Moore 机与 Mealy 机',
        summary: '去掉终态集 $F$、配备输出字母表 $\\Lambda$ 与输出函数 $G$，将识别器升级为“边读边算”的流式转换器',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: 'Moore 自动机与 Mealy 自动机的形式六元组',
            body: '两类带输出的确定有限自动机共享六元组骨架 $M = (Q, \\Sigma, \\Lambda, \\delta, G, q_0)$，其中 $Q$ 为有限状态集、$\\Sigma$ 为输入字母表、$\\Lambda$ 为输出字母表、$\\delta: Q \\times \\Sigma \\to Q$ 为全定义确定转移函数、$q_0 \\in Q$ 为初态；二者的唯一本质差别在于输出函数 $G$ 的定义域。对输入串 $w = a_1 a_2 \\cdots a_n$，设运行轨迹为 $q_0 \\xrightarrow{a_1} q_1 \\xrightarrow{a_2} \\cdots \\xrightarrow{a_n} q_n$：',
            math: '\\begin{aligned} \\text{Moore 机：}&\\; G: Q \\to \\Lambda, && \\text{输出串} = G(q_0)\\,G(q_1)\\cdots G(q_n) \\quad (\\text{长 } n+1) \\\\ \\text{Mealy 机：}&\\; G: Q \\times \\Sigma \\to \\Lambda, && \\text{输出串} = G(q_0,a_1)\\,G(q_1,a_2)\\cdots G(q_{n-1},a_n) \\quad (\\text{长 } n) \\end{aligned}',
          },
          {
            type: 'compare',
            leftTitle: 'Moore 自动机（输出挂在状态上）',
            leftItems: [
              '刚进入初态 $q_0$ 尚未读入任何字符时即输出 $G(q_0)$，故空串 $\\varepsilon$ 对应长度为 $1$ 的输出 $G(q_0)$。',
              '同一状态无论从哪条边进入，输出完全一致；电路实现中输出直接同步于状态寄存器，无毛刺延迟。',
              '转 Mealy 机极简：保持状态与转移不变，令 $G\'(q, a) = G(\\delta(q, a))$ 即可（仅省去初始输出 $G(q_0)$）。',
            ],
            rightTitle: 'Mealy 自动机（输出挂在转移边上）',
            rightItems: [
              '每读取一个输入符号、跨过一条转移边恰好吐出一个输出符号，输出与输入严格等长（$\\varepsilon \\mapsto \\varepsilon$）。',
              '对输入的响应比 Moore 机早一拍，且表达同一流式变换时状态数通常更少。',
              '转 Moore 机方法：将每个状态 $q$ 按入边输出 $y \\in \\Lambda$ 拆分为 $(q, y)$ 并令 $G\'(q, y) = y$，状态数至多增至 $|Q|\\cdot|\\Lambda|$（另加初态）。',
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'moore',
                title: 'Moore 机示例：二进制数模 $5$ 余数（试输 `10010` $= 18 \\to$ 末位余数 $3$）',
                alphabet: ['0', '1'],
                viewBox: [640, 260],
                nodes: [
                  { id: 'q0', label: 'q0', output: '0', x: 90, y: 130, isStart: true },
                  { id: 'q1', label: 'q1', output: '1', x: 230, y: 55 },
                  { id: 'q2', label: 'q2', output: '2', x: 420, y: 55 },
                  { id: 'q3', label: 'q3', output: '3', x: 420, y: 205 },
                  { id: 'q4', label: 'q4', output: '4', x: 230, y: 205 },
                ],
                edges: [
                  { from: 'q0', to: 'q0', label: '0', loopAngle: -90 },
                  { from: 'q0', to: 'q1', label: '1' },
                  { from: 'q1', to: 'q2', label: '0' },
                  { from: 'q1', to: 'q3', label: '1', curve: -18 },
                  { from: 'q2', to: 'q4', label: '0', curve: 18 },
                  { from: 'q2', to: 'q0', label: '1', curve: -32 },
                  { from: 'q3', to: 'q1', label: '0', curve: -18 },
                  { from: 'q3', to: 'q2', label: '1' },
                  { from: 'q4', to: 'q3', label: '0' },
                  { from: 'q4', to: 'q4', label: '1', loopAngle: 90 },
                ],
                presets: [
                  { input: '10010', note: '18 mod 5 = 3，输出 012443' },
                  { input: '1010', note: '10 mod 5 = 0，输出 01200' },
                  { input: '111', note: '7 mod 5 = 2，输出 0132' },
                ],
              },
            },
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'mealy',
                title: 'Mealy 机示例：二进制数除以 $5$ 的商（试输 `10010` $= 18 \\to$ `00011` $= 3$）',
                alphabet: ['0', '1'],
                viewBox: [640, 260],
                nodes: [
                  { id: 's0', label: '0', x: 90, y: 130, isStart: true, caption: '余 0' },
                  { id: 's1', label: '1', x: 230, y: 55, caption: '余 1' },
                  { id: 's2', label: '2', x: 430, y: 55, caption: '余 2' },
                  { id: 's3', label: '3', x: 430, y: 205, caption: '余 3' },
                  { id: 's4', label: '4', x: 230, y: 205, caption: '余 4' },
                ],
                edges: [
                  { from: 's0', to: 's0', label: '0/0', loopAngle: -90 },
                  { from: 's0', to: 's1', label: '1/0' },
                  { from: 's1', to: 's2', label: '0/0' },
                  { from: 's1', to: 's3', label: '1/0', curve: -18 },
                  { from: 's2', to: 's4', label: '0/0', curve: 18 },
                  { from: 's2', to: 's0', label: '1/1', curve: -32 },
                  { from: 's3', to: 's1', label: '0/1', curve: -18 },
                  { from: 's3', to: 's2', label: '1/1' },
                  { from: 's4', to: 's3', label: '0/1' },
                  { from: 's4', to: 's4', label: '1/1', loopAngle: 90 },
                ],
                presets: [
                  { input: '10010', note: '18 / 5 = 3 (00011)' },
                  { input: '11001', note: '25 / 5 = 5 (00101)' },
                  { input: '11110', note: '30 / 5 = 6 (00110)' },
                ],
              },
            },
          },
          {
            type: 'pattern',
            title: '精讲例题：4 位分组流密码 $f(x) = \\overline{(x^R + 1)^R}$ 的 Mealy 机设计',
            steps: [
              '**看穿双重反转的妙用**：设 $4$ 位分组输入为 $x = b_0 b_1 b_2 b_3$（按位从左到右流入）。反转后 $x^R = b_3 b_2 b_1 b_0$ 中，$b_0$ 恰好是最低位（LSB）、$b_3$ 是最高位（MSB）。对 $x^R$ 做模 $16$ 加 $1$ 运算时，进位从最低位 $b_0$ 向 $b_3$ 逐位传播；设所得和的各位为 $s_3 s_2 s_1 s_0$，再反转一次得到 $(x^R + 1)^R = s_0 s_1 s_2 s_3$——**按 $b_0, b_1, b_2, b_3$ 顺序边读边算即可零缓冲实时输出**！',
              '**设计状态二元组 $(\\text{pos}, \\text{carry})$**：记录当前在 $4$ 位分组中的位序 $\\text{pos} \\in \\{0, 1, 2, 3\\}$ 与当前传入进位 $\\text{carry} \\in \\{0, 1\\}$。每个分组起点（$\\text{pos}=0$）恰对应加 $1$ 的初始进位 $\\text{carry}=1$，故仅需 $1$ 个起态 $(0,1)$；后续 $\\text{pos}=1,2,3$ 各有进位 $0, 1$ 两种可能，总共仅需 **$7$ 个状态**！读完第 $4$ 位（$\\text{pos}=3$）后丢弃溢出进位并无条件复位回 $(0, 1)$。',
              '**输出位直接取反实现外层 $\\overline{\\phantom{x}}$**：先算内部加 $1$ 的本位和 $s_k = b_k \\oplus c_k$ 与下一位进位 $c_{k+1} = b_k \\land c_k$；外层按位取反完全不改变任何状态与转移边，只需把每条边的输出位直接翻转为 $y_k = \\overline{b_k \\oplus c_k}$ 即可！',
              '**样例核验**：① $x = \\texttt{1010}$：$x^R = \\texttt{0101} = 5 \\xrightarrow{+1} \\texttt{0110} \\xrightarrow{R} \\texttt{0110} \\xrightarrow{\\text{取反}} \\texttt{1001}$；机运行 $(0,1)\\xrightarrow{1/1}(1,1)\\xrightarrow{0/0}(2,0)\\xrightarrow{1/0}(3,0)\\xrightarrow{0/1}(0,1)$，输出 `1001`！② $x = \\texttt{1111}$：溢出回零再取反得 `1111`，机沿 $(0,1)\\xrightarrow{1/1}(1,1)\\xrightarrow{1/1}(2,1)\\xrightarrow{1/1}(3,1)\\xrightarrow{1/1}(0,1)$，输出 `1111`！',
            ],
            insight: '流式转换器设计黄金法则：先拆代数语义找“从左到右的可递推状态”（此处是位序与进位），遇到外层逐位双射后处理（如按位取反、异或掩码）直接覆写输出函数 $G$，不必重绘转移图。',
          },
          {
            type: 'table',
            caption: '4 位分组密码 $f(x)=\\overline{(x^R+1)^R}$ 的 7 状态 Mealy 转移/输出表（初态 $(0, 1)$）',
            headers: ['当前状态 $(\\text{pos}, \\text{carry})$', '读入 $0$（下一状态 / 输出 $y_k$）', '读入 $1$（下一状态 / 输出 $y_k$）', '进位与本位语义'],
            rows: [
              ['$(0, 1)$（分组起始）', '$(1, 0) \\;/\\; 0$', '$(1, 1) \\;/\\; 1$', '加 $1$ 初始进位 $c_0=1$：$s_0 = \\overline{b_0}$，取反得 $y_0 = b_0$'],
              ['$(1, 0)$', '$(2, 0) \\;/\\; 1$', '$(2, 0) \\;/\\; 0$', '无进位 $c_1=0$：本位不变再取反得 $y_1 = \\overline{b_1}$'],
              ['$(1, 1)$', '$(2, 0) \\;/\\; 0$', '$(2, 1) \\;/\\; 1$', '有进位 $c_1=1$：仅读 $1$ 时继续进位，$y_1 = b_1$'],
              ['$(2, 0)$', '$(3, 0) \\;/\\; 1$', '$(3, 0) \\;/\\; 0$', '无进位 $c_2=0$：$y_2 = \\overline{b_2}$'],
              ['$(2, 1)$', '$(3, 0) \\;/\\; 0$', '$(3, 1) \\;/\\; 1$', '有进位 $c_2=1$：$y_2 = b_2$'],
              ['$(3, 0)$（分组末位）', '$(0, 1) \\;/\\; 1$', '$(0, 1) \\;/\\; 0$', '末位输出后复位至 $(0, 1)$ 开启下一分组'],
              ['$(3, 1)$（分组末位）', '$(0, 1) \\;/\\; 0$', '$(0, 1) \\;/\\; 1$', '末位溢出进位舍弃，复位至 $(0, 1)$'],
            ],
          },
        ],
      },
      {
        id: 'lec07-complexity',
        title: '有限自动机的计算复杂性与 ReDoS 本质',
        summary: '理论上的多项式匹配上界，为何会在现实正则引擎里退化为指数级拒绝服务漏洞？',
        blocks: [
          {
            type: 'table',
            caption: '有限自动机五种模拟策略的时空复杂度对比（$|Q|$ 为状态数，$|w|$ 为输入串长）',
            headers: ['模拟策略', '时间复杂度', '空间复杂度', '核心机制与工程取舍'],
            rows: [
              ['DFA 查表运行', '$O(|w|)$', '$O(1)$ 运行状态', '每字符单次数组索引，速度最快（建表空间 $O(|Q|\\cdot|\\Sigma|)$）'],
              ['NFA 子集构造转 DFA', '$O(2^{|Q|} + |w|)$', '$O(2^{|Q|})$', '一次编译多次线性运行，但最坏面临 $2^{|Q|}$ 指数级状态爆炸'],
              ['NFA 非回溯状态集推进', '$O(|Q|^2 \\cdot |w|)$', '$O(|Q|^2)$', 'Thompson 经典算法：预存 $\\varepsilon$-闭包，每步同步推进全部活跃状态子集'],
              ['NFA 记忆化剪枝回溯', '$O(|Q| \\cdot |w|)$', '$O(|Q| \\cdot |w|)$', '记录已失败的 $(\\text{state}, \\text{pos})$ 偶对避免重复探索（出度有界时线性于状态×串长）'],
              ['NFA 朴素回溯（无记忆化）', '$O(2^{|w|})$', '$O(|w|)$', '遇歧义路径指数级反复回退，正是工业界 ReDoS 的直接诱因'],
            ],
          },
          {
            type: 'theorem',
            kind: '命题',
            title: 'ReDoS（正则表达式拒绝服务攻击）的理论根源：反向引用突破正则边界',
            body: '既然纯 NFA 可以用 Thompson 算法或记忆化回溯在严格的**多项式时间**内完成匹配，为何 PCRE、Python `re`、Java、JavaScript 等主流正则引擎却坚持采用可能触发 $O(2^{|w|})$ 指数爆炸（例如用 `(a+)+b` 匹配 `aaaa...ac`）的回溯引擎？\n核心根源在于工业界为正则表达式加入了**反向引用（Backreferences，如 `\\1`, `\\2`）**：形如 `([ab]*)\\1` 的模式能够匹配非正则、甚至非上下文无关的重复串语言 $\\{ww\\}$。一旦引入反向引用，所谓“正则表达式”就**彻底打破了正则语言的边界**，其表达与计算能力跨越有限自动机与下推自动机、直逼图灵机级别（带反向引用的匹配问题已是 **NP-完全**）。有限状态子集推进法随之失效，引擎被迫退回回溯搜索，从而埋下 ReDoS 的结构性隐患。（反之，Google RE2 与 Rust `regex` 刻意禁用反向引用，从而牢牢守住正则边界并保证线性时间匹配。）',
          },
        ],
      },
      {
        id: 'lec07-cfg-equiv',
        title: '上下文无关文法、五元等价闭环与语言证明范式',
        summary: '从单侧线性规则跃升到任意位置递归嵌套，用语法分析树统一自底向上与自顶向下两套视角',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '上下文无关文法（CFG）四元组与 BNF 记法',
            body: '上下文无关文法是一个四元组 $G = (V, T, S, P)$，其中 $V$ 为有限变元（非终结符）集、$T$ 为有限终结符集（满足 $V \\cap T = \\emptyset$）、$S \\in V$ 为开始符号、$P$ 为有限产生式集，每条产生式形如 $A \\to \\alpha$（$A \\in V,\\; \\alpha \\in (V \\cup T)^*$）。\n在编程语言规范中常使用 **BNF（巴科斯-诺尔范式）** 简写：把同一变元的多个候选式用竖线合并为 $A \\to \\alpha_1 \\mid \\alpha_2 \\mid \\cdots \\mid \\alpha_k$（或写作 `<A> ::= ...`）。文法生成的语言定义为所有可从 $S$ 推出的终结符串集合：',
            math: 'L(G) = \\{\\, w \\in T^* \\mid S \\Rightarrow_G^* w \\,\\}',
          },
          {
            type: 'compare',
            leftTitle: '自底向上：递归推理（归约）',
            leftItems: [
              '从已知终结串出发，反复把产生式**右部归约为左部变元**。',
              '**基础**：若 $A \\to w \\in P$ 且 $w \\in T^*$，则 $w$ 属于变元 $A$ 的语言。',
              '**归纳**：若 $A \\to X_1 X_2 \\cdots X_k \\in P$，且每个 $X_i$ 若为终结符则取 $w_i = X_i$、若为变元则已有 $w_i$ 归约到 $X_i$，则拼接串 $w_1 w_2 \\cdots w_k$ 归约到 $A$。',
            ],
            rightTitle: '自顶向下：推导与语法分析树',
            rightItems: [
              '单步推导 $\\alpha A \\beta \\Rightarrow_G \\alpha \\gamma \\beta$（$A \\to \\gamma \\in P$）；多步推导记作 $\\Rightarrow_G^*$。若 $S \\Rightarrow^* \\alpha$，称 $\\alpha \\in (V \\cup T)^*$ 为**句型**；不含变元的句型 $w \\in T^*$ 称为**句子**。',
              '每步展开最左（或最右）变元称为**最左推导** $\\Rightarrow_{lm}$（**最右推导** $\\Rightarrow_{rm}$）。',
              '**语法分析树**：根为 $A \\in V$、内节点为变元、叶子为终结符/变元/$\\varepsilon$，父子关系对应产生式；从左到右拼接全部叶节点即得树的**产物（Yield）**。',
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: 'CFG 五元等价定理与完整证明闭环',
            body: '对任意 CFG $G = (V, T, S, P)$、任意变元 $A \\in V$ 与终结串 $w \\in T^*$，以下五条陈述**完全等价**：\n1. $w$ 可经由**递归推理（归约）**判定属于变元 $A$ 的语言；\n2. 存在以 $A$ 为根、产物为 $w$ 的**语法分析树**；\n3. 存在**最左推导** $A \\Rightarrow_{lm}^* w$；\n4. 存在**最右推导** $A \\Rightarrow_{rm}^* w$；\n5. 存在一般**推导** $A \\Rightarrow^* w$。',
            math: '\\text{(1) 归约} \\xrightarrow{\\text{对归约步数归纳}} \\text{(2) 语法分析树} \\xrightarrow{\\text{对树高归纳}} \\text{(3)(4) 最左/最右推导} \\xrightarrow{\\text{特例}} \\text{(5) 一般推导} \\xrightarrow{\\text{对推导步数强归纳}} \\text{(1) 归约}',
          },
          {
            type: 'list',
            ordered: true,
            items: [
              '**归约 $\\implies$ 语法分析树（对归约步数归纳）**：一步归约 $A \\to w$ 直接得高为 $1$ 的分析树；若 $w = w_1 \\cdots w_k$ 由 $A \\to X_1 \\cdots X_k$ 归约而成，则对每个变元 $X_i$ 由归纳假设取出以 $X_i$ 为根、产物为 $w_i$ 的子树，统一挂在根节点 $A$ 下即得产物为 $w$ 的分析树。',
              '**语法分析树 $\\implies$ 最左/最右推导（对树高归纳）**：高为 $1$ 时即一步推导 $A \\Rightarrow w$。高 $\\ge 2$ 时设根 $A$ 的子节点为 $X_1 \\cdots X_k$、子树产物依次为 $w_1 \\cdots w_k$。先走一步 $A \\Rightarrow_{lm} X_1 X_2 \\cdots X_k$，再按归纳假设**从左到右**依次完成每个变元的最左推导 $X_i \\Rightarrow_{lm}^* w_i$（展开 $X_i$ 时左侧已是纯终结串 $w_1 \\cdots w_{i-1}$，故每步必是最左变元！）；反之从右到左依次展开即得最右推导 $A \\Rightarrow_{rm}^* w$。',
              '**最左/最右推导 $\\implies$ 一般推导**：最左与最右推导本就是一般推导的特殊情形，显然成立。',
              '**一般推导 $\\implies$ 归约（对推导步数 $k$ 强归纳）**：$k=1$ 时 $A \\to w \\in P$ 直接归约。$k \\ge 2$ 时拆出首步 $A \\Rightarrow X_1 \\cdots X_m \\Rightarrow^{k-1} w$；因 CFG 替换相互独立，$w$ 可分解为 $w_1 \\cdots w_m$ 使每个 $X_i \\Rightarrow^{k_i} w_i$（$k_i \\le k-1$），由强归纳假设各 $X_i$ 均可归约到 $w_i$，再套用 $A \\to X_1 \\cdots X_m$ 即归约出 $w$ 属于 $A$！',
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: '课堂例题：表达式文法推导 $(v+d)*d$（切换对照最左与最右推导）',
                grammarLatex: [
                  'E \\to EOE \\mid (E) \\mid v \\mid d',
                  'O \\to + \\mid *',
                ],
                targetString: '(v+d)*d',
                trees: [
                  {
                    label: '语法分析树',
                    root: {
                      id: 'r',
                      label: 'E',
                      children: [
                        {
                          id: 'l',
                          label: 'E',
                          children: [
                            { id: 'lp', label: '(', isTerminal: true },
                            {
                              id: 'in',
                              label: 'E',
                              children: [
                                { id: 'e1', label: 'E', children: [{ id: 'v', label: 'v', isTerminal: true }] },
                                { id: 'o1', label: 'O', children: [{ id: 'pl', label: '+', isTerminal: true }] },
                                { id: 'e2', label: 'E', children: [{ id: 'd1', label: 'd', isTerminal: true }] },
                              ],
                            },
                            { id: 'rp', label: ')', isTerminal: true },
                          ],
                        },
                        { id: 'o2', label: 'O', children: [{ id: 'mul', label: '*', isTerminal: true }] },
                        { id: 'e3', label: 'E', children: [{ id: 'd2', label: 'd', isTerminal: true }] },
                      ],
                    },
                    leftmost: [
                      '$E$',
                      '$EOE$',
                      '$(E)OE$',
                      '$(EOE)OE$',
                      '$(vOE)OE$',
                      '$(v+E)OE$',
                      '$(v+d)OE$',
                      '$(v+d)*E$',
                      '$(v+d)*d$',
                    ],
                    rightmost: [
                      '$E$',
                      '$EOE$',
                      '$EOd$',
                      '$E*d$',
                      '$(E)*d$',
                      '$(EOE)*d$',
                      '$(EOd)*d$',
                      '$(E+d)*d$',
                      '$(v+d)*d$',
                    ],
                  },
                ],
              },
            },
          },
          {
            type: 'pattern',
            title: '双向证明 $L(G) = L$ 标准范式——以回文语言 $L_{\\text{pal}} = \\{w \\in \\{0,1\\}^* \\mid w = w^R\\}$ 为例',
            steps: [
              '**文法**：$S \\to 0S0 \\mid 1S1 \\mid 0 \\mid 1 \\mid \\varepsilon$。证明两集合相等必须拆成“正确性”与“完备性”两个方向。',
              '**方向一 · 正确性（$L(G) \\subseteq L_{\\text{pal}}$，对推导步数 $k$ 归纳）**：基础 $k=1$ 时 $w \\in \\{0, 1, \\varepsilon\\}$，显然满足 $w = w^R$。设推导步数 $< k$ 的终结串均为回文；对 $k \\ge 2$ 步推导，首步必为 $S \\Rightarrow 0S0$ 或 $S \\Rightarrow 1S1$，故 $w = aua$（$a \\in \\{0,1\\}$）且 $S \\Rightarrow^{k-1} u$。由归纳假设 $u = u^R$，从而 $w^R = (aua)^R = a u^R a = aua = w \\in L_{\\text{pal}}$。',
              '**方向二 · 完备性（$L_{\\text{pal}} \\subseteq L(G)$，对串长 $|w|$ 强归纳）**：基础 $|w| \\le 1$ 时 $w \\in \\{\\varepsilon, 0, 1\\}$，均可在 $1$ 步内由 $S$ 直接推出。对 $|w| \\ge 2$ 且 $w = w^R$，其首尾字符必相等，故可写为 $w = 0u0$ 或 $w = 1u1$，其中 $|u| = |w| - 2 < |w|$ 且 $u = u^R \\in L_{\\text{pal}}$。由强归纳假设 $S \\Rightarrow^* u$，于是 $S \\Rightarrow 0S0 \\Rightarrow^* 0u0 = w$（或 $S \\Rightarrow 1S1 \\Rightarrow^* 1u1 = w$），即 $w \\in L(G)$。',
            ],
            insight: '记住口诀：**证 $L(G) \\subseteq L$ 对推导步数（或树高）归纳**，验证每条产生式保持语言性质；**证 $L \\subseteq L(G)$ 对串长 $|w|$ 强归纳**，给出剥壳/切分规则并调用归纳假设！',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '流式 Moore / Mealy 设计套路',
        trigger: '按位输入二进制/字符流，实时输出商、余数或分组变换密文',
        template: '状态仅保留“截至当前的最小递推信息”（如模余数 $0 \\dots m-1$ 或分组的 $(\\text{pos}, \\text{carry})$）；若外层还叠加按位取反等逐位双射，直接翻转输出函数 $G$ 即可，无需改动转移图。',
      },
      {
        name: 'FA 复杂性与 ReDoS 辨析',
        trigger: '比较 DFA / NFA 模拟时空复杂度，或解释工业正则引擎为何发生 ReDoS',
        template: '纯 NFA 可在 $O(|Q|^2|w|)$（状态集推进）或 $O(|Q||w|)$（记忆化回溯）内完成匹配；工业引擎引入**反向引用**突破正则边界，不得不保留无记忆回溯，从而在歧义量词上退化为 $O(2^{|w|})$。',
      },
      {
        name: '证明 $L(G) = L$ 双向归纳模板',
        trigger: '证明所构造的 CFG 恰好生成目标语言 $L$',
        template: '① 正确性 $L(G) \\subseteq L$：对推导步数（或语法树高）归纳；② 完备性 $L \\subseteq L(G)$：对串长 $|w|$ 强归纳，给出严格变短的合法拆法。',
      },
    ],
  },

  {
    id: 'lec08',
    number: 8,
    unit: 'unit2',
    title: 'CFG 的应用与文法的二义性',
    subtitle: '编译前后端分工、逻辑与标记语言 BNF、二义性判定与三大消除法则、平衡函数引理与高阶 CFG 构造',
    sourceFile: 'Unit II · CFG 应用与二义性',
    drivingQuestion:
      '如果同一个字符串能画出两棵不同的语法分析树，程序语义就会瞬间分裂！如何系统地消除算符优先级、结合性与悬挂 `else` 的二义性？又如何借助平衡函数引理与奇中心重划分，写出最棘手的非正则 CFG？',
    keyTakeaways: [
      '编译器天然两层分工：词法分析（Lex）用正则切分扁平 token，语法分析（Yacc）用 CFG 构建嵌套 AST',
      '二义性 $\\iff$ 存在串有 $\\ge 2$ 棵语法分析树 $\\iff \\ge 2$ 个最左（最右）推导；二义性不可判定，且存在固有二义 CFL',
      '消二义三板斧：分层定优先级、单侧递归定结合性、匹配/未匹配拆分治悬挂 `else`',
      '平衡函数引理统一攻克 $n_0=n_1$ 与 $n_0=2n_1$；奇中心重划分优雅构造 $\\overline{\\{ww\\}}$',
    ],
    relatedHomeworkIds: ['hw08-1', 'hw08-2', 'hw08-3', 'hw08-4', 'hw08-b1'],
    sections: [
      {
        id: 'lec08-apps',
        title: 'CFG 在编译、形式逻辑与标记语言中的落地',
        summary: '凡是出现成对括号、嵌套块或递归树结构的地方，都离不开上下文无关文法',
        blocks: [
          {
            type: 'prose',
            text: '现代编译器前端严格划分为两级流水线：**词法分析（Lex）**使用正则表示与 DFA 将原始字符流切分为关键字、标识符、字面量等扁平 token 序列；**语法分析（Yacc / Bison）**再以 CFG 驱动分析器，将 token 序列还原为带有层级嵌套关系的**抽象语法树（AST）**。正则负责“认词”，CFG 负责“组句”，各司其职。',
          },
          {
            type: 'table',
            caption: '形式系统与规范语言的典型 CFG / BNF 定义',
            headers: ['形式系统', '核心 BNF 产生式', '结构特点'],
            rows: [
              ['正则表示（RE）', '$R \\to C \\mid R+C,\\quad C \\to F \\mid CF,\\quad F \\to 0 \\mid 1 \\mid \\emptyset \\mid e \\mid (R) \\mid F^*$', '按 $+ < \\text{连接} < *$ 分层，天然无二义（HW8 第 1 题）'],
              ['命题逻辑（PL）', '$\\varphi \\to p \\mid \\neg \\varphi \\mid (\\varphi \\land \\varphi) \\mid (\\varphi \\lor \\varphi) \\mid (\\varphi \\to \\varphi)$', '全括号形式保证唯一可读性'],
              ['一阶逻辑（FOL）', '$t \\to x \\mid f(t_1,\\dots,t_n);\\quad \\varphi \\to P(t_1,\\dots,t_n) \\mid \\neg\\varphi \\mid (\\varphi\\land\\varphi) \\mid \\forall x\\,\\varphi \\mid \\exists x\\,\\varphi$', '分“项（Term）”与“公式（Formula）”两类互递归'],
              ['线性时序逻辑（LTL）', '$\\varphi \\to p \\mid \\neg\\varphi \\mid \\varphi \\lor \\varphi \\mid \\mathbf{X}\\varphi \\mid \\mathbf{F}\\varphi \\mid \\mathbf{G}\\varphi \\mid \\varphi\\,\\mathbf{U}\\,\\varphi$', '在命题逻辑上扩充下一刻 $\\mathbf{X}$、未来 $\\mathbf{F}$、全局 $\\mathbf{G}$、直到 $\\mathbf{U}$'],
            ],
          },
          {
            type: 'table',
            caption: 'XML / DTD 声明 $\\to$ CFG 产生式的标准翻译规则',
            headers: ['DTD 结构语法', '等价 CFG 产生式', '说明与典型场景'],
            rows: [
              ['顺序 `(A, B)`', '$E \\to AB$', '子元素按固定先后顺序出现'],
              ['选择 `(A | B)`', '$E \\to A \\mid B$', '多类子元素中任选其一'],
              ['零或多次 `A*`', '$E \\to AE \\mid \\varepsilon$', '任意长度列表（如 `Doc`、`List`、`Rows`）'],
              ['一或多次 `A+`', '$E \\to AE \\mid A$', '至少包含一项的非空列表'],
              ['可选 `A?`', '$E \\to A \\mid \\varepsilon$', '出现零次或一次的可选字段'],
              ['成对标签 `<!ELEMENT Tag (Body)>`', '$\\text{Tag} \\to \\texttt{<Tag>}\\,\\text{Body}\\,\\texttt{</Tag>}$', '将开闭标签视作终结符，天然保证严格嵌套配对'],
            ],
          },
          {
            type: 'math',
            label: '课堂 HTML 文档片段文法（HW8 第 2 题在此基础上扩充 `<UL>` 与 `<TABLE>`）',
            latex: '\\begin{aligned} \\text{Doc} &\\to \\varepsilon \\mid \\text{Element}\\,\\text{Doc} \\\\ \\text{Element} &\\to \\text{Text} \\mid \\texttt{<EM>}\\,\\text{Doc}\\,\\texttt{</EM>} \\mid \\texttt{<P>}\\,\\text{Doc} \\mid \\texttt{<OL>}\\,\\text{List}\\,\\texttt{</OL>} \\\\ \\text{List} &\\to \\varepsilon \\mid \\text{ListItem}\\,\\text{List}, \\qquad \\text{ListItem} \\to \\texttt{<LI>}\\,\\text{Doc}\\,\\texttt{</LI>} \\end{aligned}',
          },
        ],
      },
      {
        id: 'lec08-ambiguity',
        title: '二义性的严格刻画、不可判定性与三大消除法则',
        summary: '二义性判据绝不是“存在两种一般推导顺序”，而是“存在两棵不同的语法分析树”',
        blocks: [
          {
            type: 'theorem',
            kind: '定理',
            title: '二义性的等价刻画、不可判定性与固有二义 CFL',
            body: 'CFG $G$ 称为**二义文法**，当且仅当存在某个终结串 $w \\in L(G)$ 拥有至少两棵不同的语法分析树——等价地，$w$ 拥有至少两个不同的**最左推导**，或至少两个不同的**最右推导**。（注意：仅存在两个不同的一般推导并不构成二义，因为先展开左子树还是右子树对应同一棵树！）\n- **不可判定性**：不存在通用算法判定任意给定 CFG 是否二义，也不存在通用自动消二义算法。\n- **固有二义语言（Inherently Ambiguous CFL）**：若生成某 CFL $L$ 的**每一个** CFG 都必然二义，则称 $L$ 为固有二义语言。经典例子如下——其交集 $\\{a^n b^n c^n \\mid n \\ge 1\\}$ 既可按“配对 $a,b$”生成、又可按“配对 $b,c$”生成，任何 CFG 都无法彻底抹除这两种结构来源：',
            math: 'L = \\{\\, a^n b^n c^m \\mid n, m \\ge 1 \\,\\} \\cup \\{\\, a^n b^m c^m \\mid n, m \\ge 1 \\,\\}',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'parse-tree',
              data: {
                title: '二义性直观对比：$E \\to E + E \\mid E * E \\mid a$ 在串 `a+a*a` 上裂出两棵语义截然不同的树',
                grammarLatex: ['E \\to E + E \\mid E * E \\mid a'],
                targetString: 'a+a*a',
                trees: [
                  {
                    label: '树 1：先算 $*$（正确优先级）',
                    root: {
                      id: 't1-r',
                      label: 'E',
                      children: [
                        { id: 't1-l', label: 'E', children: [{ id: 't1-a1', label: 'a', isTerminal: true }] },
                        { id: 't1-op1', label: '+', isTerminal: true },
                        {
                          id: 't1-r2',
                          label: 'E',
                          children: [
                            { id: 't1-a2', label: 'E', children: [{ id: 't1-l2', label: 'a', isTerminal: true }] },
                            { id: 't1-op2', label: '*', isTerminal: true },
                            { id: 't1-a3', label: 'E', children: [{ id: 't1-l3', label: 'a', isTerminal: true }] },
                          ],
                        },
                      ],
                    },
                    leftmost: ['$E$', '$E+E$', '$a+E$', '$a+E*E$', '$a+a*E$', '$a+a*a$'],
                    rightmost: ['$E$', '$E+E$', '$E+E*E$', '$E+E*a$', '$E+a*a$', '$a+a*a$'],
                  },
                  {
                    label: '树 2：先算 $+$（错误优先级）',
                    root: {
                      id: 't2-r',
                      label: 'E',
                      children: [
                        {
                          id: 't2-l',
                          label: 'E',
                          children: [
                            { id: 't2-a1', label: 'E', children: [{ id: 't2-l1', label: 'a', isTerminal: true }] },
                            { id: 't2-op1', label: '+', isTerminal: true },
                            { id: 't2-a2', label: 'E', children: [{ id: 't2-l2', label: 'a', isTerminal: true }] },
                          ],
                        },
                        { id: 't2-op2', label: '*', isTerminal: true },
                        { id: 't2-r2', label: 'E', children: [{ id: 't2-l3', label: 'a', isTerminal: true }] },
                      ],
                    },
                    leftmost: ['$E$', '$E*E$', '$E+E*E$', '$a+E*E$', '$a+a*E$', '$a+a*a$'],
                    rightmost: ['$E$', '$E*E$', '$E*a$', '$E+E*a$', '$E+a*a$', '$a+a*a$'],
                  },
                ],
              },
            },
          },
          {
            type: 'pattern',
            title: '三大系统消二义设计模板',
            steps: [
              '**模板一 · 优先级分层（$E \\to T \\to F$）**：把不同优先级的运算符分配给不同变元，**优先级越低越靠近树根（后计算），优先级越高越靠近叶子（先计算）**。括号 `(E)` 放在最底层 $F$ 以重置优先级：$E \\to E + T \\mid T,\\quad T \\to T * F \\mid F,\\quad F \\to (E) \\mid a$。',
              '**模板二 · 单侧递归定结合性**：禁止在同层两侧同时递归（如 $E \\to E+E$）。**左结合**用左递归 $E \\to E + T \\mid E - T \\mid T$（右操作数强制升入高层 $T$，迫使 $a - b - c$ 唯一解析为 $(a - b) - c$）；**右结合**用右递归 $P \\to F \\wedge P \\mid F$（左操作数升入 $F$，迫使 $a \\wedge b \\wedge c$ 解析为 $a \\wedge (b \\wedge c)$）。',
              '**模板三 · 匹配/未匹配拆分治悬挂 `else`（最近匹配原则）**：在 `if C1 then if C2 then S1 else S2` 中，规定 `else` 必须配给最近未匹配的 `if`，核心禁令是 **“夹在 `then` 与 `else` 之间的语句必须是完全匹配语句 $M$，绝不允许夹带悬空 `if`”**！将一般语句 $S$ 拆为完全匹配 $M$ 与未匹配 $U$（或简写为抽象配对文法，直接对应 HW8 第 4 题）：',
            ],
            insight: '把 `if` 抽象成 $i$（或 $a$）、`else` 抽象成 $e$（或 $b$），悬挂 `else` 的无二义核心 $S \\to \\varepsilon \\mid iS \\mid iMeS,\\; M \\to \\varepsilon \\mid iMeM$ 与 HW8 第 4 题的 $A \\to \\varepsilon \\mid aA \\mid aDbA,\\; D \\to \\varepsilon \\mid aDbD$ 完全同构！',
          },
          {
            type: 'math',
            label: '悬挂 else 消二义标准写法（完整语句版 & 抽象紧凑版）',
            latex: '\\begin{aligned} \\text{完整语句版：}&\\; S \\to M \\mid U, \\quad M \\to \\texttt{if } C \\texttt{ then } M \\texttt{ else } M \\mid \\text{other}, \\quad U \\to \\texttt{if } C \\texttt{ then } S \\mid \\texttt{if } C \\texttt{ then } M \\texttt{ else } U \\\\ \\text{抽象紧凑版：}&\\; S \\to \\varepsilon \\mid iS \\mid iMeS, \\qquad M \\to \\varepsilon \\mid iMeM \\end{aligned}',
          },
        ],
      },
      {
        id: 'lec08-constructions',
        title: '高阶 CFG 构造精讲：平衡函数引理与奇中心重划分',
        summary: '打通“高度/平衡函数”与“几何重切分”两把利器，彻底征服最难的 CFG 构造与完备性证明',
        blocks: [
          {
            type: 'theorem',
            kind: '引理',
            title: '平衡函数引理（Balance-Function Lemma）及完整证明',
            body: '设二进制串 $w \\in \\{0, 1\\}^*$ 恰好包含 $n$ 个 `0` 与 $n+1$ 个 `1`（$n \\ge 0$）。则 $w$ 必可分解为 $w = \\alpha 1 \\beta$，使得前后两段均平衡：$n_0(\\alpha) = n_1(\\alpha)$ 且 $n_0(\\beta) = n_1(\\beta)$。（对称地，含 $n+1$ 个 `0` 与 $n$ 个 `1` 的串必可分解为 $\\alpha 0 \\beta$。）\n**证明**：记 $w = c_1 c_2 \\cdots c_{2n+1}$，定义前缀平衡函数 $h_k = n_1(c_1 \\cdots c_k) - n_0(c_1 \\cdots c_k)$（$0 \\le k \\le 2n+1$）。于是 $h_0 = 0,\\; h_{2n+1} = +1$，且相邻两步满足离散连续性 $h_k - h_{k-1} \\in \\{+1, -1\\}$。取**首次**使 $h_k = +1$ 的下标 $k \\ge 1$（由 $h_{2n+1}=1$ 知其必存在）：\n1. 因为 $h_0 = 0 < 1$ 且每次至多上升 $1$，首次跃升至 $+1$ 前必有 $h_{k-1} = 0$，从而 $c_k = 1$；\n2. 令 $\\alpha = c_1 \\cdots c_{k-1}$、$\\beta = c_{k+1} \\cdots c_{2n+1}$，则 $h(\\alpha) = h_{k-1} = 0$，且 $h(\\beta) = h(w) - h(\\alpha) - h(1) = 1 - 0 - 1 = 0$。\n故 $\\alpha, \\beta$ 皆满足 `0` 与 `1` 个数相等。$\\square$',
          },
          {
            type: 'table',
            caption: '经典语言 $L_{=} = \\{w \\in \\{0,1\\}^* \\mid n_0(w) = n_1(w)\\}$ 的四种构造法深度辨析',
            headers: ['方法', '候选文法', '正确性与核心洞见'],
            rows: [
              [
                '**方法 1（典型错解）**',
                '$S \\to 0S1 \\mid 1S0 \\mid 01S \\mid 10S \\mid S01 \\mid S10 \\mid \\varepsilon$',
                '**不完备！致命反例 `00111100`**：首尾皆为 `0`（排除 $0S1, 1S0$），首两位与末两位皆为 `00`（排除 $01S, 10S, S01, S10$）——它由两个独立平衡块 `0011` 与 `1100` 拼接而成，方法 1 缺少块间串联能力！',
              ],
              [
                '**方法 2（补串联法）**',
                '$S \\to 0S1 \\mid 1S0 \\mid SS \\mid \\varepsilon$',
                '**正确**（二义）：若 $w$ 首尾异色直接剥壳（$0S1 / 1S0$）；若首尾同色（如 `0...0`），则 $h_1 = -1,\\; h_{|w|-1} = +1$，由离散连续性必存在中间归零点 $h_k = 0$ 将 $w$ 劈为两段更短非空平衡串，交由 $S \\to SS$ 完成！',
              ],
              [
                '**方法 3（平衡引理法）**',
                '$S \\to 0S1S \\mid 1S0S \\mid \\varepsilon$',
                '**正确且极简**：非空 $w \\in L_{=}$ 若以 `0` 开头则 $w = 0w\'$，余串 $w\'$ 恰多一个 `1`，直接套平衡函数引理拆得 $w = 0\\alpha 1\\beta$（如 `00111100` $= 0(01)1(1100)$）；以 `1` 开头对称拆为 $1\\alpha 0\\beta$！',
              ],
              [
                '**方法 4（差值变元法）**',
                '$S \\to 0B \\mid 1A \\mid \\varepsilon$，$A \\to 0S \\mid 1AA$，$B \\to 1S \\mid 0BB$',
                '**正确（互递归状态视角）**：$S$ 记平衡态（差 $0$），$A$ 记多 $1$ 个 `0`，$B$ 记多 $1$ 个 `1`。以 $A$ 为例：读 `0` 后余串归零（$0S$）；读 `1` 后余串多 $2$ 个 `0`，由连续性必可切为两段各多 $1$ 个 `0` 的串（$1AA$）！',
              ],
            ],
          },
          {
            type: 'pattern',
            title: '三大进阶非正则语言的统一构造与证明要点',
            steps: [
              '**倍数计数 $L_{2:1} = \\{w \\mid n_0(w) = 2 n_1(w)\\}$**：构造 $S \\to 0S0S1S \\mid 0S1S0S \\mid 1S0S0S \\mid \\varepsilon$（两个 `0` 配一个 `1` 的全部 $3$ 种排列，缝隙插入平衡串）。完备性证明定义加权高度 $h(u) = n_0(u) - 2n_1(u)$（`0` 升 $+1$、`1` 降 $-2$）：若 $w = 1w\'$，则 $h(w\') = +2$，因上升步长恰为 $+1$，必在首次达 $+1$ 与 $+2$ 处遇到两个 `0`，拆得 $1\\alpha 0\\beta 0\\gamma$；若 $w = 0w\'$，则 $h(w\') = -1$，考察 $w\'$ 首次落入负值时的那个 `1`：若此前高度为 $0$（落至 $-2$），后段从 $-2$ 回升至 $-1$ 必遇一个 `0`，拆得 $0\\alpha 1\\beta 0\\gamma$；若此前高度为 $+1$（落至 $-1$），前段最后一次从 $0$ 升至 $+1$ 必遇一个 `0`，拆得 $0\\alpha 0\\beta 1\\gamma$！',
              '**析取不等式 $\\{a^i b^j c^k \\mid i \\neq j \\lor j \\neq k\\}$**：利用 CFL 对并封闭，把析取拆为两个独立子语言 $L_1 \\cup L_2$（分别保证 $i \\neq j$ 与 $j \\neq k$），再把每个不等号拆为“严格大于”与“严格小于”两支：$S \\to XC \\mid AY$，其中 $A \\to aA \\mid \\varepsilon,\\; C \\to cC \\mid \\varepsilon$，$X \\to aXb \\mid X_a \\mid X_b$（$X_a \\to aX_a \\mid a,\\; X_b \\to bX_b \\mid b$），$Y \\to bYc \\mid Y_b \\mid Y_c$（$Y_b \\to bY_b \\mid b,\\; Y_c \\to cY_c \\mid c$）。',
              '**非重复串 $\\overline{\\{ww\\}} = \\{a, b\\}^* \\setminus \\{ww\\}$（奇中心重划分绝技）**：任意 $x \\notin \\{ww\\}$ 只有两种可能：① $|x|$ 为奇数（由 $O$ 生成）；② $|x| = 2n$ 为偶数，且存在 $1 \\le i \\le n$ 使 $x_i \\neq x_{n+i}$。**关键神来之笔——不在中点 $n$ 切开，而改在位置 $2i - 1$ 切开**：\n  - 左段 $x_1 \\cdots x_{2i-1}$ 长 $2i - 1$（奇数），左右各 $i - 1$ 位，**正中心恰是 $x_i$**！\n  - 右段 $x_{2i} \\cdots x_{2n}$ 长 $2(n-i) + 1$（奇数），前后各 $n - i$ 位，**正中心恰是 $x_{n+i}$**！\n  反之，任取中心为 `a` 的奇长串 $u$（长 $2p+1$）与中心为 `b` 的奇长串 $v$（长 $2q+1$），拼接 $uv$ 总长 $2n = 2(p+q+1)$，两中心分别位于 $i = p+1$ 与 $(2p+1)+(q+1) = n + i$，相距恰为 $n$ 且字符不同，故必有 $uv \\notin \\{ww\\}$！',
            ],
            insight: '$\\{ww\\}$ 并非上下文无关语言（第 11 讲用泵引理证明），但它的补集 $\\overline{\\{ww\\}}$ 却拥有仅 5 行产生式的精巧 CFG——这直接见证了**上下文无关语言对补运算不封闭**！',
          },
          {
            type: 'math',
            label: '非重复串语言 $\\overline{\\{ww\\}} = \\{a,b\\}^* \\setminus \\{ww\\}$ 的完整 5 行 CFG（对应 HW7 第 1 题）',
            latex: '\\begin{aligned} S &\\to O \\mid AB \\mid BA \\\\ O &\\to COC \\mid C, \\qquad A \\to CAC \\mid a, \\qquad B \\to CBC \\mid b, \\qquad C \\to a \\mid b \\end{aligned}',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '三大标准消二义套路',
        trigger: '表达式文法、悬挂 `else` 或括号/前缀匹配类文法消二义（HW8 第 4 题）',
        template: '表达式按“低优先级在上 + 左递归定左结合”分层为 $E, T, F$；悬挂 `else` 与前缀匹配类拆出“一般合法串 $S$”与“完全匹配串 $M$”，用首次归零点锁定唯一切分。',
      },
      {
        name: '平衡函数与差值变元构造',
        trigger: '构造 $n_0(w) = n_1(w)$、$n_0(w) = k\\,n_1(w)$ 或带偏移计数 CFG',
        template: '优先写前缀平衡函数 $h(u)$：既可直接利用首次跃迁点写出单变元分解（$0S1S \\mid 1S0S \\mid \\varepsilon$），也可按余量状态引入互递归变元 $S, A, B$。',
      },
      {
        name: '析取拆并 & 奇中心重划分',
        trigger: '形如 $i \\neq j \\lor j \\neq k$ 的析取条件，或偶数长错位不等 $\\overline{\\{ww\\}}$',
        template: '析取条件拆成并集 $S \\to S_1 \\mid S_2$ 逐一击破；偶数长相隔半长失配 $x_i \\neq x_{n+i}$ 改在 $2i-1$ 处切开，化为两个不同中心的奇长串 $AB \\mid BA$！',
      },
    ],
  },

  {
    id: 'lec09',
    number: 9,
    unit: 'unit2',
    title: '下推自动机（PDA）与 CFG 等价性',
    subtitle: 'PDA 运行铁律与即时描述、定理 6.5 不变性、六大经典设计模板、终态与空栈互转及 CFG 双向等价构造',
    sourceFile: 'Unit II · 下推自动机与 CFG 等价性',
    drivingQuestion:
      '正则语言对应有限自动机，上下文无关语言对应的计算机器长什么样？给 NFA 配上一个无限深度 LIFO 栈后，为何终态接受与空栈接受能力完全等价，且与 CFG 刻画的语言类分毫不差？',
    keyTakeaways: [
      'PDA = NFA + 无限深度 LIFO 栈；每步恰弹出 1 个栈顶符号并压入串 $\\alpha \\in \\Gamma^*$；**空栈即停**；课程默认指终态型 NPDA',
      '定理 6.5（上下文不变性）：合法 ID 演进可任意追加未读输入后缀与栈底垫层，是等价证明的基石',
      '六大设计模板涵盖配对、猜中点、不等容忍、预加载偏移、双向带符号计数与 $F=\\{q_0\\}$ 非连接封闭陷阱',
      '$P_N \\leftrightarrow P_F$ 均需新栈底哨兵 $X_0$（一为测栈空，一为防误空）；CFG $\\leftrightarrow$ 空栈 PDA 经单态模拟与 $[pXq]$ 三元组实现双向等价',
    ],
    relatedHomeworkIds: ['hw09-1', 'hw09-2', 'hw09-3', 'hw09-b1', 'hw09-b2', 'hw09-b3', 'hw09-b4'],
    sections: [
      {
        id: 'lec09-def-id',
        title: 'PDA 形式定义、运行铁律与即时描述（ID）',
        summary: '每步动作同时受限于“当前状态 + 当前输入（或 $\\varepsilon$）+ 栈顶单符号”，空栈瞬间机器立即停机',
        blocks: [
          {
            type: 'prose',
            text: '下推自动机（Pushdown Automaton, PDA）本质上是**非确定有限自动机 + 一个无限容量的后进先出（LIFO）栈**。掌握 PDA 必须牢记三条运行铁律：\n1. **单弹多压**：每次转移必须读取并弹出**恰好一个**栈顶符号 $X \\in \\Gamma$，再将有限长字符串 $\\alpha \\in \\Gamma^*$ 压回栈顶（$\\alpha$ 最左符号成为新栈顶；$\\alpha = \\varepsilon$ 表示纯弹出，$\\alpha = X$ 表示栈不变）；\n2. **空栈即停**：因每条转移都以匹配非空栈顶 $X \\in \\Gamma$ 为前提，**一旦栈变为空（$\\varepsilon$），PDA 无法再执行任何一步转移，立即停机**（即使输入尚未读完）；\n3. **课程默认约定**：凡未特别注明接受方式时，“PDA”默认指**终态型非确定 PDA（NPDA）**。',
          },
          {
            type: 'compare',
            leftTitle: '终态型 PDA（七元组，课程默认）',
            leftItems: [
              '七元组 $P = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0, F)$，其中 $Z_0 \\in \\Gamma$ 为初始栈底符号，$F \\subseteq Q$ 为终态集。',
              '转移函数 $\\delta: Q \\times (\\Sigma \\cup \\{\\varepsilon\\}) \\times \\Gamma \\to 2^{Q \\times \\Gamma^*}$（值域为有限子集）。',
              '接受语言 $L(P) = \\{w \\in \\Sigma^* \\mid \\exists q \\in F,\\; \\exists \\alpha \\in \\Gamma^*,\\; (q_0, w, Z_0) \\vdash_P^* (q, \\varepsilon, \\alpha)\\}$（读完输入且落入终态即可，**不要求栈空**）。',
            ],
            rightTitle: '空栈型 PDA（六元组）',
            rightItems: [
              '六元组 $P = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0)$，去掉终态集 $F$，其余分量与转移函数完全相同。',
              '依靠“空栈即停”机制，必须在恰好读完最后一个输入符号时把栈彻底弹空。',
              '接受语言 $N(P) = \\{w \\in \\Sigma^* \\mid \\exists q \\in Q,\\; (q_0, w, Z_0) \\vdash_P^* (q, \\varepsilon, \\varepsilon)\\}$（读完输入且栈为空即可，**不限最终状态**）。',
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '即时描述（ID）与定理 6.5（后缀与栈底不变性）',
            body: '三元组 **ID** $(q, w, \\gamma) \\in Q \\times \\Sigma^* \\times \\Gamma^*$ 完整刻画 PDA 的瞬时格局（当前状态 $q$、剩余未读输入 $w$、从栈顶到栈底排列的栈串 $\\gamma$）。若 $(p, \\alpha) \\in \\delta(q, a, X)$，则定义单步演进 $(q, aw, X\\beta) \\vdash_P (p, w, \\alpha\\beta)$；多步演进为其自反传递闭包 $\\vdash_P^*$。\n**定理 6.5（上下文不变性）**指出 PDA 的局部计算过程独立于未触及的输入后缀与底层栈内容：\n1. **追加上下文不变**：若 $(q, x, \\alpha) \\vdash_P^* (p, y, \\beta)$，则对**任意**输入后缀 $w \\in \\Sigma^*$ 与**任意**栈底垫层 $\\gamma \\in \\Gamma^*$，均有 $(q, xw, \\alpha\\gamma) \\vdash_P^* (p, yw, \\beta\\gamma)$；\n2. **剥离未读后缀不变**：反之，若 $(q, xw, \\alpha) \\vdash_P^* (p, yw, \\beta)$，因 PDA 只能单向消费输入前缀，未读后缀 $w$ 全程未参与决策，故必有 $(q, x, \\alpha) \\vdash_P^* (p, y, \\beta)$。（注意：反向剥离栈底 $\\gamma$ 仅当该段运行全程从未弹出过 $\\gamma$ 时才成立！）',
            math: '(q, x, \\alpha) \\vdash_P^* (p, y, \\beta) \\implies \\forall w \\in \\Sigma^*,\\; \\forall \\gamma \\in \\Gamma^*,\\; (q, xw, \\alpha\\gamma) \\vdash_P^* (p, yw, \\beta\\gamma)',
          },
        ],
      },
      {
        id: 'lec09-templates',
        title: '六大经典 PDA 设计模板与栈状态陷阱',
        summary: '从单向配对、非确定猜中点、预加载偏移到双向带符号计数，再看清“状态回归 $\\neq$ 格局回归”的深刻陷阱',
        blocks: [
          {
            type: 'table',
            caption: '五大高频 PDA 构造模板速查（均以终态型 PDA 呈现核心转移）',
            headers: ['模板类型与目标语言', '核心策略', '关键转移骨架'],
            rows: [
              [
                '**1. 前后严格配对** $\\{a^n b^n \\mid n \\ge 0\\}$',
                '前半段压栈计数，见分界字符切换至弹栈态，露底 $Z_0$ 即接受',
                '$q_0$ 自环 $(a, Z_0/AZ_0),\\; (a, A/AA)$；$q_0 \\xrightarrow{\\varepsilon, Z_0/Z_0} q_2$；$q_0 \\xrightarrow{b, A/\\varepsilon} q_1$；$q_1$ 自环 $(b, A/\\varepsilon)$，$q_1 \\xrightarrow{\\varepsilon, Z_0/Z_0} q_2 \\in F$',
              ],
              [
                '**2. 非确定猜中点** $\\{w w^R \\mid w \\in \\{0,1\\}^*\\}$',
                '无显式分界符时，随时允许经 $\\varepsilon$-边猜测中点并切入弹栈比对',
                '$q_0$ 读 $x \\in \\{0,1\\}$ 压 $x$；$\\forall Y \\in \\{0,1,Z_0\\},\\; q_0 \\xrightarrow{\\varepsilon, Y/Y} q_1$；$q_1$ 自环 $(0,0/\\varepsilon),\\; (1,1/\\varepsilon)$，$q_1 \\xrightarrow{\\varepsilon, Z_0/Z_0} q_2 \\in F$',
              ],
              [
                '**3. 不等式容忍** $\\{a^n b^m \\mid n \\ge m \\ge 0\\}$',
                '与模板 1 相同，但允许读完后栈里残留盈余 `A`（只需禁止栈空见 `b`）',
                '在模板 1 中令 $F = \\{q_0, q_1\\}$（或 $q_0, q_1$ 见 $A$ 或 $Z_0$ 皆可 $\\varepsilon$-转终态），且不定义 $\\delta(q_1, b, Z_0)$',
              ],
              [
                '**4. 预加载偏移法** $\\{a^{m-1} b^m \\mid m \\ge 1\\}$',
                '需 `b` 比 `a` 恰多 $1$ 个：未读输入前先凭空往栈里**预压 1 个虚拟 `a`**！',
                '**起手预压**：$q_0 \\xrightarrow{\\varepsilon, Z_0 / a Z_0} q_1$；此后 $q_1$ 读 `a` 压 `a`，遇 `b` 转 $q_2$ 弹 `a`，$q_2 \\xrightarrow{\\varepsilon, Z_0 / Z_0} q_3 \\in F$（推广：偏移 $c$ 即预压 $a^c$）',
              ],
              [
                '**5. 双向带符号栈计数** $\\{w \\mid n_a(w) = n_b(w)\\}$',
                '用 `0` 记多出的 `a`、`1` 记多出的 `b`，栈内永不混存：同类压栈、异类弹栈抵消',
                '$q_1$ 读 `a`：$(Z_0/0Z_0,\\; 0/00,\\; 1/\\varepsilon)$；读 `b`：$(Z_0/1Z_0,\\; 1/11,\\; 0/\\varepsilon)$；露底 $q_1 \\xrightarrow{\\varepsilon, Z_0 / Z_0} q_2 \\in F$',
              ],
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: '模板 5 交互演示：双向带符号栈计数识别 $\\{w \\in \\{a,b\\}^* \\mid n_a(w) = n_b(w)\\}$',
                acceptanceMode: 'final-state',
                traces: [
                  {
                    label: '接受样例：`abbaba`',
                    input: 'abbaba',
                    accepted: true,
                    steps: [
                      { state: 'q₁', remaining: 'abbaba', stack: ['Z₀'], note: '初始平衡，栈内仅含底符 $Z_0$' },
                      { state: 'q₁', remaining: 'bbaba', stack: ['0', 'Z₀'], rule: 'a, Z₀ / 0Z₀', note: '$a$ 比 $b$ 多 $1$，压入 $0$' },
                      { state: 'q₁', remaining: 'baba', stack: ['Z₀'], rule: 'b, 0 / ε', note: '读 $b$ 抵消栈顶 $0$，重回平衡' },
                      { state: 'q₁', remaining: 'aba', stack: ['1', 'Z₀'], rule: 'b, Z₀ / 1Z₀', note: '$b$ 比 $a$ 多 $1$，压入 $1$' },
                      { state: 'q₁', remaining: 'ba', stack: ['Z₀'], rule: 'a, 1 / ε', note: '读 $a$ 抵消栈顶 $1$，重回平衡' },
                      { state: 'q₁', remaining: 'a', stack: ['1', 'Z₀'], rule: 'b, Z₀ / 1Z₀', note: '读 $b$ 压入 $1$' },
                      { state: 'q₁', remaining: 'ε', stack: ['Z₀'], rule: 'a, 1 / ε', note: '输入读毕且栈顶露出 $Z_0$' },
                      { state: 'q₂', remaining: 'ε', stack: ['Z₀'], rule: 'ε, Z₀ / Z₀', note: '$\\varepsilon$-转移进入终态 $q_2$，接受！', isAccept: true },
                    ],
                  },
                  {
                    label: '拒绝样例：`aab`',
                    input: 'aab',
                    accepted: false,
                    steps: [
                      { state: 'q₁', remaining: 'aab', stack: ['Z₀'], note: '初始格局' },
                      { state: 'q₁', remaining: 'ab', stack: ['0', 'Z₀'], rule: 'a, Z₀ / 0Z₀', note: '压入第 $1$ 个 $0$' },
                      { state: 'q₁', remaining: 'b', stack: ['0', '0', 'Z₀'], rule: 'a, 0 / 00', note: '压入第 $2$ 个 $0$' },
                      { state: 'q₁', remaining: 'ε', stack: ['0', 'Z₀'], rule: 'b, 0 / ε', note: '抵消 $1$ 个 $0$ 后栈顶仍为 $0$，无法经 $Z_0$ 进入 $q_2$，拒绝' },
                    ],
                  },
                ],
              },
            },
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '模板 6 · 经典反例：即便 $F = \\{q_0\\}$，PDA 接受的语言也不一定对连接封闭！',
            body: '对于 DFA，若唯一终态就是初态（$F = \\{q_0\\}$），则每接受一个串必然精确回到初始格局，从而必有 $L(D) \\cdot L(D) \\subseteq L(D)$。但对终态型 PDA，**这一直觉彻底失效**——因为控制器回到 $q_0$ 时，栈内可能残留着非初始符号！\n构造两状态终态型 PDA $P = (\\{q_0, q_1\\}, \\{a, b\\}, \\{Z_0, A\\}, \\delta, q_0, Z_0, \\{q_0\\})$（唯一终态正是初态 $q_0$！），仅有 $4$ 条转移：',
            math: '\\delta(q_0, a, Z_0) = \\{(q_1, A Z_0)\\}, \\quad \\delta(q_1, a, A) = \\{(q_1, AA)\\}, \\quad \\delta(q_1, b, A) = \\{(q_0, \\varepsilon)\\}, \\quad \\delta(q_0, b, A) = \\{(q_0, \\varepsilon)\\}',
          },
          {
            type: 'list',
            items: [
              '**`ab` $\\in L(P)$**：$(q_0, ab, Z_0) \\vdash (q_1, b, AZ_0) \\vdash (q_0, \\varepsilon, Z_0)$，落入终态 $q_0$（且栈恰好清回 $Z_0$）。',
              '**`aab` $\\in L(P)$**：$(q_0, aab, Z_0) \\vdash (q_1, ab, AZ_0) \\vdash (q_1, b, AAZ_0) \\vdash (q_0, \\varepsilon, AZ_0)$，落入终态 $q_0$，**但栈顶残留了多余的 `A`**！',
              '**`aabab` $\\notin L(P)$**：读完前缀 `aab` 后机器处于 $(q_0, ab, AZ_0)$；此时面对下一个输入 `a`，栈顶是 `A` 而非 $Z_0$，而 $\\delta(q_0, a, A) = \\emptyset$，直接卡死拒绝！可见在 PDA 中，只有完整的 **ID** $(q, w, \\gamma)$ 才代表机器状态，单独回到 $q_0$ 绝不等于回到初始格局。',
            ],
          },
        ],
      },
      {
        id: 'lec09-equiv-acceptance',
        title: '终态接受与空栈接受的双向等价转换',
        summary: '两者都引入新初态 $p_0$ 与新栈底哨兵 $X_0$，但 $X_0$ 在两个方向上扮演着截然不同的护卫角色',
        blocks: [
          {
            type: 'compare',
            leftTitle: '空栈型 $P_N \\to$ 终态型 $P_F$（$L(P_F) = N(P_N)$）',
            leftItems: [
              '新增初态 $p_0$、唯一终态 $p_f$ 与新栈底哨兵 $X_0 \\notin \\Gamma$。',
              '**启动垫底**：$\\delta_F(p_0, \\varepsilon, X_0) = \\{(q_0, Z_0 X_0)\\}$，把 $P_N$ 的整个运行栈垫在 $X_0$ 上方。',
              '**保留原转移**：原 $P_N$ 的全部转移规则原样照搬（均只操作 $\\Gamma$ 中的符号）。',
              '**空栈检测跳转**：对所有 $q \\in Q$，添加 $\\delta_F(q, \\varepsilon, X_0) = \\{(p_f, \\varepsilon)\\}$——一旦栈顶露出 $X_0$，说明 $P_N$ 恰好弹空原栈，立刻跃入终态 $p_f$ 接受！',
            ],
            rightTitle: '终态型 $P_F \\to$ 空栈型 $P_N$（$N(P_N) = L(P_F)$）',
            rightItems: [
              '新增初态 $p_0$、清栈态 $p$ 与新栈底哨兵 $X_0 \\notin \\Gamma$。',
              '**启动垫底**：$\\delta_N(p_0, \\varepsilon, X_0) = \\{(q_0, Z_0 X_0)\\}$，将 $X_0$ 垫在最底层。',
              '**保留原转移**：原 $P_F$ 的全部转移规则原样照搬。',
              '**终态触发清栈**：对所有 $q_f \\in F$ 与所有 $Y \\in \\Gamma \\cup \\{X_0\\}$，加 $(p, \\varepsilon) \\in \\delta_N(q_f, \\varepsilon, Y)$，且在清栈态 $p$ 上对一切 $Y \\in \\Gamma \\cup \\{X_0\\}$ 设 $\\delta_N(p, \\varepsilon, Y) = \\{(p, \\varepsilon)\\}$，把包括 $X_0$ 在内的全部栈内容吸干！',
            ],
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '直击考眼：为什么两个方向都离不开新栈底哨兵 $X_0$？',
            body: '初学最易犯的错是在 $P_F \\to P_N$ 时省去 $X_0$，直接给终态接上清栈态 $p$。对比两个方向便豁然开朗：\n- **$P_N \\to P_F$ 中，$X_0$ 是“空栈探测器”**：由于 PDA 遵循“空栈即停”铁律，机器无法在栈已空后才跳进 $p_f$；垫上 $X_0$ 后，$P_N$ 弹空原栈的瞬间恰好转化为可读的栈顶事件“见 $X_0$”，从而触发进入 $p_f$。\n- **$P_F \\to P_N$ 中，$X_0$ 是“防误空安全垫”**：若原终态型 $P_F$ 在某个**非终态** $q \\notin F$ 中途把自己的原栈 $Z_0$ 弹空了，$P_F$ 本应拒绝该输入；若没有 $X_0$ 垫底，$P_N$ 就会随之空栈而**错误接受**！有了 $X_0$ 后，原转移绝碰不到 $X_0$，唯有真正抵达 $q_f \\in F$ 进入清栈态 $p$ 才能清掉 $X_0$ 完成空栈接受！',
          },
        ],
      },
      {
        id: 'lec09-cfg-pda',
        title: '核心定理：CFG 与空栈型 PDA 的双向等价构造',
        summary: '单态 PDA 用栈直接跑最左推导；三元组变元 $[pXq]$ 把每次“从 $p$ 到 $q$ 弹空 $X$”翻译为产生式',
        blocks: [
          {
            type: 'theorem',
            kind: '算法',
            title: '方向一：CFG $G = (V, T, S, P) \\to$ 单态空栈型 PDA $P_G$',
            body: '构造仅含 $1$ 个状态 $q$ 的空栈型 PDA $P_G = (\\{q\\}, T, V \\cup T, \\delta, q, S)$，以开始符号 $S$ 为栈初符，转移仅分两类：\n1. **变元展开（$\\varepsilon$-转移）**：对每个变元 $A \\in V$，置 $\\delta(q, \\varepsilon, A) = \\{(q, \\beta) \\mid (A \\to \\beta) \\in P\\}$；\n2. **终结符匹配弹消**：对每个终结符 $a \\in T$，置 $\\delta(q, a, a) = \\{(q, \\varepsilon)\\}$。\n**正确性归纳纲要**：\n- **$L(G) \\subseteq N(P_G)$（最左推导尾串不变量）**：对最左推导步数归纳证明——若 $S \\Rightarrow_{lm}^* x\\alpha$，其中 $x \\in T^*$ 为当前最左句型的最长终结前缀、$\\alpha \\in V(V \\cup T)^* \\cup \\{\\varepsilon\\}$ 为剩余尾串，则 $(q, x, S) \\vdash_{P_G}^* (q, \\varepsilon, \\alpha)$（每展开一次最左变元 $A \\to \\gamma$，PDA 同步弹出 $A$ 压入 $\\gamma$，并立刻逐个匹配消去新暴露出的终结前缀！）。取 $\\alpha = \\varepsilon$ 即得 $w \\in L(G) \\implies (q, w, S) \\vdash_{P_G}^* (q, \\varepsilon, \\varepsilon)$。\n- **$N(P_G) \\subseteq L(G)$（对 PDA 步数强归纳）**：对任意符号 $X \\in V \\cup T$，若 $(q, w, X) \\vdash_{P_G}^m (q, \\varepsilon, \\varepsilon)$，则 $X \\Rightarrow_G^* w$。当 $X = A \\in V$ 时，首步用 $A \\to Y_1 \\cdots Y_k$ 替换 $A$，LIFO 栈迫使后 $m-1$ 步依次弹空 $Y_1, \\dots, Y_k$，将 $w$ 分为 $w_1 \\cdots w_k$ 且各段步数 $< m$，由强归纳假设 $Y_i \\Rightarrow_G^* w_i$，拼得 $A \\Rightarrow Y_1 \\cdots Y_k \\Rightarrow_G^* w$！取 $X = S$ 即证。',
          },
          {
            type: 'theorem',
            kind: '算法',
            title: '方向二：空栈型 PDA $P = (Q, \\Sigma, \\Gamma, \\delta, q_0, Z_0) \\to$ CFG $G$',
            body: '构造文法 $G = (V, \\Sigma, S, P_G)$，变元集 $V = \\{S\\} \\cup \\{[pXq] \\mid p, q \\in Q,\\; X \\in \\Gamma\\}$。核心不变量为三元组语义：**$[pXq] \\Rightarrow_G^* w \\iff (p, w, X) \\vdash_P^* (q, \\varepsilon, \\varepsilon)$**（即“从状态 $p$ 读入 $w$ 抵达状态 $q$，并恰好将栈顶 $X$ 及其衍生物完全弹空”）。产生式 $P_G$ 按以下三条机械生成：',
            math: '\\begin{aligned} &\\text{1. 开始产生式：} && \\forall p \\in Q,\\quad S \\to [q_0 Z_0 p] \\\\ &\\text{2. 纯弹栈（}k=0\\text{）：} && (q, \\varepsilon) \\in \\delta(p, a, X) \\implies [p X q] \\to a \\\\ &\\text{3. 压栈串（}k \\ge 1\\text{）：} && (r_0, Y_1 Y_2 \\cdots Y_k) \\in \\delta(p, a, X) \\implies \\forall r_1, \\dots, r_k \\in Q, \\\\ & && [p X r_k] \\to a\\,[r_0 Y_1 r_1][r_1 Y_2 r_2]\\cdots[r_{k-1} Y_k r_k] \\end{aligned}',
          },
          {
            type: 'pattern',
            title: '完整演练：将识别 $\\{0^n 1^n \\mid n \\ge 1\\}$ 的空栈型 PDA 转化为等价 CFG',
            steps: [
              '**给定空栈型 PDA $P = (\\{q_0, q_1\\}, \\{0, 1\\}, \\{Z_0, X\\}, \\delta, q_0, Z_0)$**：首 `0` 将 $Z_0$ 换为 `X`（保证 $n \\ge 1$），后续 `0` 压 `X`，遇 `1` 切入 $q_1$ 逐个弹 `X` 至空栈：\n  $\\delta(q_0, 0, Z_0) = \\{(q_0, X)\\},\\quad \\delta(q_0, 0, X) = \\{(q_0, XX)\\},\\quad \\delta(q_0, 1, X) = \\{(q_1, \\varepsilon)\\},\\quad \\delta(q_1, 1, X) = \\{(q_1, \\varepsilon)\\}$。',
              '**套公式枚举全部 $10$ 条原始产生式**（状态集仅 $\\{q_0, q_1\\}$）：\n  - 开始规则（2 条）：$S \\to [q_0 Z_0 q_0] \\mid [q_0 Z_0 q_1]$；\n  - 由 $\\delta(q_0, 0, Z_0) = \\{(q_0, X)\\}$（$k=1$，2 条）：$[q_0 Z_0 q_0] \\to 0[q_0 X q_0],\\quad [q_0 Z_0 q_1] \\to 0[q_0 X q_1]$；\n  - 由 $\\delta(q_0, 0, X) = \\{(q_0, XX)\\}$（$k=2$，枚举 $r_1, r_2 \\in \\{q_0, q_1\\}$ 共 4 条）：\n    $[q_0 X q_0] \\to 0[q_0 X q_0][q_0 X q_0] \\mid 0[q_0 X q_1][q_1 X q_0]$；\n    $[q_0 X q_1] \\to 0[q_0 X q_0][q_0 X q_1] \\mid 0[q_0 X q_1][q_1 X q_1]$；\n  - 由 $\\delta(q_0, 1, X) = \\{(q_1, \\varepsilon)\\}$ 与 $\\delta(q_1, 1, X) = \\{(q_1, \\varepsilon)\\}$（$k=0$，各 1 条）：$[q_0 X q_1] \\to 1,\\quad [q_1 X q_1] \\to 1$。',
              '**剪除无法生成终结串的无用三元组**：因 $P$ 一旦进入 $q_1$ 永不返回 $q_0$，变元 $[q_1 X q_0]$ 没有任何产生式；由此牵连 $[q_0 X q_0]$ 的两条右部均无法终止，连带 $[q_0 Z_0 q_0]$ 也沦为非生成变元！删去含这三者的规则，仅剩干净的 $4$ 条有效规则：',
              '**化简与轨迹对照**：把 $[q_1 X q_1] = 1$ 代入并记 $A = [q_0 X q_1]$，文法立刻化简为 $S \\to 0A,\\; A \\to 0A1 \\mid 1$——恰好生成 $\\{0^n 1^n \\mid n \\ge 1\\}$！以串 `0011` 为例，推导 $S \\Rightarrow [q_0 Z_0 q_1] \\Rightarrow 0[q_0 X q_1] \\Rightarrow 00[q_0 X q_1][q_1 X q_1] \\Rightarrow 001[q_1 X q_1] \\Rightarrow 0011$ 逐帧复刻了 PDA “压入两 `X` $\\to$ 顶 `X` 在 $q_0 \\to q_1$ 弹空 $\\to$ 底 `X` 在 $q_1 \\to q_1$ 弹空”的全过程！',
            ],
            insight: '若题目给出的是**终态型 PDA** 要求转 CFG（如 HW9 第 2(4) 题），标准做法是先按上一节借哨兵 $X_0$ 转为等价空栈型 PDA $P_N$，再套用 $[pXq]$ 三元组公式并剪去无用变元！',
          },
          {
            type: 'math',
            label: '剪枝后保留的全部有效三元组产生式（与极简等价文法）',
            latex: '\\begin{aligned} S &\\to [q_0 Z_0 q_1], \\qquad [q_0 Z_0 q_1] \\to 0[q_0 X q_1], \\qquad [q_0 X q_1] \\to 0[q_0 X q_1][q_1 X q_1] \\mid 1, \\qquad [q_1 X q_1] \\to 1 \\\\ &\\Longleftrightarrow \\qquad S \\to 0A, \\qquad A \\to 0A1 \\mid 1 \\qquad (L = \\{0^n 1^n \\mid n \\ge 1\\}) \\end{aligned}',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '六大 PDA 构造与避坑模板',
        trigger: '为非正则 CFL 设计终态型或空栈型 PDA（HW9 第 3 题 & 思考题 1–3）',
        template: '① 明确两段边界用压栈/弹栈配对；② 无分界回文用 $\\varepsilon$-边猜中点；③ 常数偏移（如 $a^{m-1}b^m$）用起手 $\\varepsilon$-预压偏移量；④ 乱序计数（$n_a=n_b$ 或 $2n_a=n_b$）用双符号栈互消（遇跨零借过渡态）；⑤ 切记仅回初态 $q_0$ 不代表栈已重置。',
      },
      {
        name: '终态型与空栈型互转模板',
        trigger: '要求构造 $N(P_1) = L(P)$ 或 $L(P_2) = N(P)$（HW9 第 2(2)(3) 题）',
        template: '两向统一先加新初态 $p_0$ 与哨兵底符 $X_0$，连启动边 $p_0 \\xrightarrow{\\varepsilon, X_0/Z_0 X_0} q_0$；空栈转终态加“见 $X_0$ 进 $p_f$”，终态转空栈接“终态进清栈态 $p$ 弹空一切含 $X_0$ 的符号”。',
      },
      {
        name: 'CFG $\\leftrightarrow$ 空栈 PDA 机械互转',
        trigger: '文法转空栈 PDA 或 PDA 转 CFG（HW9 第 2(4)、3(1) 题 & 思考题 4）',
        template: 'CFG $\\to$ 单态空栈 PDA 只需两类规则（变元 $\\varepsilon$-展开 + 终结符匹配弹消）；PDA $\\to$ CFG 先确保为空栈型，再逐条按 $[p X r_k] \\to a[r_0 Y_1 r_1]\\cdots[r_{k-1} Y_k r_k]$ 展开（$s$ 态 $t$ 栈符变元总数恰为 $s^2 t + 1$），最后剪去非生成三元组。',
      },
    ],
  },
]
