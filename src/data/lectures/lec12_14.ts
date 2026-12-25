import { Lecture } from '../../types'

export const LECTURES_12_14: Lecture[] = [
  {
    id: 'lec12',
    number: 12,
    unit: 'unit3',
    title: '图灵机（Turing Machine）',
    subtitle: '标准图灵机七元组、即时描述与四条边界例外、RE 与 REC、一元函数计算、三大编程技巧、王浩机与丘奇-图灵论题',
    sourceFile: 'Unit III · 标准图灵机模型',
    drivingQuestion:
      '单栈下推自动机无法同步匹配三段 $\\{0^n 1^n 2^n \\mid n \\ge 1\\}$ 或重复串 $\\{ww\\}$。如果把单向只读输入带与单栈合二为一，升级为一条**可双向自由移动、可任意擦写的无限纸带**，计算模型会跃升到怎样的极限？',
    keyTakeaways: [
      '标准 TM 七元组 $M=(Q,\\Sigma,\\Gamma,\\delta,q_0,B,F)$：确定部分函数、无 $\\varepsilon$-转移、默认进入终态即停机接受',
      '即时描述 $X_1\\cdots X_{i-1} q X_i\\cdots X_n$：保留内部空白 $B$，精确掌握 4 条边界补 $B$ / 剥 $B$ 例外',
      '$\\text{REC}$（总停机判定）与 $\\text{RE}$（接受必停机，拒绝可死循环），以及一元函数可计算性',
      '三大模块化编程技术（状态存信息 $Q=S\\times T$、多道纸带 $\\Gamma^k$、子程序 `Copy`）+ 王浩机与丘奇-图灵论题',
    ],
    relatedHomeworkIds: ['hw13-1', 'hw13-2', 'hw13-3', 'hw13-4'],
    sections: [
      {
        id: 'lec12-def',
        title: '标准图灵机定义与即时描述（ID）法则',
        summary: '有限控制器配上一条双向无限读写纸带，即构成通用计算的完整理论原型',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '标准确定型图灵机（7-Tuple）',
            body: '标准图灵机是一个七元组 $M = (Q, \\Sigma, \\Gamma, \\delta, q_0, B, F)$，其中：\n- $Q$ 为有限状态集，$q_0 \\in Q$ 为初态，$F \\subseteq Q$ 为终态（接受态）集；\n- $\\Sigma$ 为输入字母表，$\\Gamma$ 为带字母表，满足 $\\Sigma \\subseteq \\Gamma$ 且空白符 $B \\in \\Gamma \\setminus \\Sigma$；\n- **确定部分转移函数** $\\delta: Q \\times \\Gamma \\to Q \\times \\Gamma \\times \\{L, R\\}$：**无 $\\varepsilon$-转移**，每一步必须读取当前格符号、改写该格符号，并将读写头向左（$L$）或向右（$R$）移动恰好一格。\n- **停机、接受与拒绝的三分关系**：若 $\\delta(q, X)$ 无定义则机器**停机**；进入任意终态 $p \\in F$ 即**接受**；停机于非终态 $q \\notin F$ 或**陷入死循环永不停机**均属于**拒绝**。\n- **终态停机范式**：不失一般性，约定所有终态 $p \\in F$ 均无出边（$\\delta(p, X)$ 全无定义），因此一旦接受便立即停机，语言定义为：',
            math: 'L(M) = \\{\\, w \\in \\Sigma^* \\;\\big|\\; q_0 w \\vdash^* \\alpha p \\beta,\\; p \\in F \\,\\}',
          },
          {
            type: 'pattern',
            title: '即时描述（ID）书写规范与 4 条边界伸缩例外',
            steps: [
              '**标准格式与内部空白保留**：格局写作 $X_1 X_2 \\cdots X_{i-1} \\, q \\, X_i \\cdots X_n$，表示当前态为 $q$、读写头正指向其**紧右侧符号 $X_i$**。最左非空格以左、最右非空格以右的无穷空白 $B$ 省去，但**夹在非空符号与读写头之间的内部 $B$ 必须保留**（例如格局 $adq aBc$ 中 `a` 与 `c` 之间的 $B$ 绝不可省）。',
              '**常规转移**（设 $\\delta(q, X_i) = (p, Y, D)$）：左移得 $X_1\\cdots X_{i-2} p X_{i-1} Y X_{i+1}\\cdots X_n$；右移得 $X_1\\cdots X_{i-1} Y p X_{i+1}\\cdots X_n$。',
              '**边界例外 ①（左移且头在最左 $i=1$）**：读写头左出当前串界，自动补出一个空白 $B$ 供头指向：$q X_1 X_2 \\cdots X_n \\vdash p B Y X_2 \\cdots X_n$。',
              '**边界例外 ②（左移且头在最右 $i=n$ 并改写为 $B$）**：尾部被抹成空白后立即剥去：$X_1 \\cdots X_{n-1} q X_n \\vdash X_1 \\cdots X_{n-2} p X_{n-1}$（例如若 $\\delta(q, b)=(p, B, L)$，则 $aqb \\vdash pa$）。',
              '**边界例外 ③（右移且头在最右 $i=n$）**：读写头右出当前串界，自动补出一个空白 $B$：$X_1 \\cdots X_{n-1} q X_n \\vdash X_1 \\cdots X_{n-1} Y p B$。',
              '**边界例外 ④（右移且头在最左 $i=1$ 并改写为 $B$）**：首部被抹成空白后立即剥去：$q X_1 X_2 \\cdots X_n \\vdash p X_2 \\cdots X_n$（例如若 $\\delta(q, a)=(p, B, R)$，则 $qab \\vdash pb$）。',
            ],
            insight:
              '课堂经典推演例：设 $\\delta(q, a)=(q, a, R)$ 且 $\\delta(q, b)=(q, c, R)$，在输入 `abaa` 上逐拍演化为 $qabaa \\vdash aqbaa \\vdash acqaa \\vdash acaqa \\vdash acaaqB$——最后一步精准触发右移例外 ③，右侧自动补出 $B$！',
          },
        ],
      },
      {
        id: 'lec12-examples',
        title: '单带图灵机核心范例与纸带动画模拟',
        summary: '掌握“来回标记划消法”这一单带图灵机的通用设计范式',
        blocks: [
          {
            type: 'prose',
            text: '单带图灵机识别多段等长语言的核心模板是**来回标记划消法**：每一轮把第一段最左端尚未标记的符号改写为辅助标记（如 $X$），向右跨过中间符号找到对应段的首个未标记符号并改写（如 $Y, Z$），随后一路左返撞上边界标记 $X$ 再右移开启下一轮；当第一段耗尽时转入**收尾校验态**，确认后续各段均无残余未标字符并直达空白 $B$。下表给出识别 $L = \\{a^n b^n \\mid n \\ge 1\\}$ 的完整 5 状态转移表：',
          },
          {
            type: 'table',
            caption: '识别 $L = \\{a^n b^n \\mid n \\ge 1\\}$ 的标准图灵机完整转移表（初态 $q_0$，终态 $F=\\{q_4\\}$，“—”表示无定义拒停）',
            headers: ['状态 / 职责', '读 $a$', '读 $b$', '读 $X$', '读 $Y$', '读 $B$'],
            rows: [
              ['$\\to q_0$（寻最左未标 $a$）', '$(q_1, X, R)$', '—', '—', '$(q_3, Y, R)$', '—'],
              ['$q_1$（右寻首个未标 $b$）', '$(q_1, a, R)$', '$(q_2, Y, L)$', '—', '$(q_1, Y, R)$', '—'],
              ['$q_2$（左返寻标记边界 $X$）', '$(q_2, a, L)$', '—', '$(q_0, X, R)$', '$(q_2, Y, L)$', '—'],
              ['$q_3$（收尾校验无多余 $b$）', '—', '—', '—', '$(q_3, Y, R)$', '$(q_4, B, R)$'],
              ['$* q_4$（接受停机态）', '—', '—', '—', '—', '—'],
            ],
          },
          {
            type: 'prose',
            text: '检验边界即可验证完备性：空串 $\\varepsilon$ 在 $q_0$ 见 $B$ 无定义拒绝（确保 $n \\ge 1$）；`a` 多于 `b` 时 $q_1$ 扫至 $B$ 拒停；`b` 多于 `a` 或混入 `a` 时 $q_3$ 遇非 $Y$ 字符拒停。将同一套路顺延至三段标记 $(X, Y, Z)$，便得到识别非 CFL 语言 $\\{0^n 1^n 2^n \\mid n \\ge 1\\}$ 的 7 状态图灵机，点击下方切换**接受样例**与**拒绝样例**逐格观察读写头移动：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'turing',
              data: {
                title: '单带 TM 逐格模拟：来回标记划消法识别 $\\{0^n 1^n 2^n \\mid n \\ge 1\\}$',
                traces: [
                  {
                    label: '接受样例：001122',
                    input: '001122',
                    steps: [
                      { state: 'q₀', tapes: [{ cells: ['0', '0', '1', '1', '2', '2', 'B', 'B'], head: 0 }], note: '初始格局：第 1 轮寻找最左未标 $0$' },
                      { state: 'q₁', tapes: [{ cells: ['X', '0', '1', '1', '2', '2', 'B', 'B'], head: 1 }], rule: '0 → X, R', note: '标首个 $0$ 为 $X$，右扫寻找 $1$' },
                      { state: 'q₁', tapes: [{ cells: ['X', '0', '1', '1', '2', '2', 'B', 'B'], head: 2 }], rule: '0 → 0, R', note: '跳过未标 $0$' },
                      { state: 'q₂', tapes: [{ cells: ['X', '0', 'Y', '1', '2', '2', 'B', 'B'], head: 3 }], rule: '1 → Y, R', note: '标首个 $1$ 为 $Y$，右扫寻找 $2$' },
                      { state: 'q₂', tapes: [{ cells: ['X', '0', 'Y', '1', '2', '2', 'B', 'B'], head: 4 }], rule: '1 → 1, R', note: '跳过未标 $1$' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', '1', 'Z', '2', 'B', 'B'], head: 3 }], rule: '2 → Z, L', note: '标首个 $2$ 为 $Z$，掉头左返' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', '1', 'Z', '2', 'B', 'B'], head: 2 }], rule: '1 → 1, L', note: '左返跳过 $1$' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', '1', 'Z', '2', 'B', 'B'], head: 1 }], rule: 'Y → Y, L', note: '左返跳过 $Y$' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', '1', 'Z', '2', 'B', 'B'], head: 0 }], rule: '0 → 0, L', note: '左返触达边界标记 $X$' },
                      { state: 'q₀', tapes: [{ cells: ['X', '0', 'Y', '1', 'Z', '2', 'B', 'B'], head: 1 }], rule: 'X → X, R', note: '遇 $X$ 右移，开启第 2 轮匹配' },
                      { state: 'q₁', tapes: [{ cells: ['X', 'X', 'Y', '1', 'Z', '2', 'B', 'B'], head: 2 }], rule: '0 → X, R', note: '标第 2 个 $0$ 为 $X$，右寻 $1$' },
                      { state: 'q₁', tapes: [{ cells: ['X', 'X', 'Y', '1', 'Z', '2', 'B', 'B'], head: 3 }], rule: 'Y → Y, R', note: '跳过已标 $Y$' },
                      { state: 'q₂', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', '2', 'B', 'B'], head: 4 }], rule: '1 → Y, R', note: '标第 2 个 $1$ 为 $Y$，右寻 $2$' },
                      { state: 'q₂', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', '2', 'B', 'B'], head: 5 }], rule: 'Z → Z, R', note: '跳过已标 $Z$' },
                      { state: 'q₃', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 4 }], rule: '2 → Z, L', note: '标第 2 个 $2$ 为 $Z$，掉头左返' },
                      { state: 'q₃', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 3 }], rule: 'Z → Z, L', note: '左返跳过 $Z$' },
                      { state: 'q₃', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 2 }], rule: 'Y → Y, L', note: '左返跳过 $Y$' },
                      { state: 'q₃', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 1 }], rule: 'Y → Y, L', note: '左返触达边界 $X$' },
                      { state: 'q₀', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 2 }], rule: 'X → X, R', note: '第 3 轮起手遇 $Y$，说明 $0$ 已全配完' },
                      { state: 'q₄', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 3 }], rule: 'Y → Y, R', note: '进入收尾校验：扫完剩余 $Y$（防残留 $1$）' },
                      { state: 'q₄', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 4 }], rule: 'Y → Y, R', note: '扫完 $Y$ 段，触达 $Z$ 段' },
                      { state: 'q₅', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 5 }], rule: 'Z → Z, R', note: '扫完剩余 $Z$（防残留 $2$）' },
                      { state: 'q₅', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 6 }], rule: 'Z → Z, R', note: '扫完 $Z$ 段，触达空白 $B$' },
                      { state: 'q₆', tapes: [{ cells: ['X', 'X', 'Y', 'Y', 'Z', 'Z', 'B', 'B'], head: 7 }], rule: 'B → B, R', note: '进入终态 $q_6$，停机接受 `001122`！', status: 'accept' },
                    ],
                  },
                  {
                    label: '拒绝样例：00122',
                    input: '00122',
                    steps: [
                      { state: 'q₀', tapes: [{ cells: ['0', '0', '1', '2', '2', 'B'], head: 0 }], note: '初始格局：第 1 轮匹配（$1$ 的数量不足）' },
                      { state: 'q₁', tapes: [{ cells: ['X', '0', '1', '2', '2', 'B'], head: 1 }], rule: '0 → X, R', note: '标首个 $0$ 为 $X$' },
                      { state: 'q₁', tapes: [{ cells: ['X', '0', '1', '2', '2', 'B'], head: 2 }], rule: '0 → 0, R', note: '跳过未标 $0$' },
                      { state: 'q₂', tapes: [{ cells: ['X', '0', 'Y', '2', '2', 'B'], head: 3 }], rule: '1 → Y, R', note: '标唯一 $1$ 为 $Y$，右寻 $2$' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', 'Z', '2', 'B'], head: 2 }], rule: '2 → Z, L', note: '标首个 $2$ 为 $Z$，掉头左返' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', 'Z', '2', 'B'], head: 1 }], rule: 'Y → Y, L', note: '左返跳过 $Y$' },
                      { state: 'q₃', tapes: [{ cells: ['X', '0', 'Y', 'Z', '2', 'B'], head: 0 }], rule: '0 → 0, L', note: '左返触达边界 $X$' },
                      { state: 'q₀', tapes: [{ cells: ['X', '0', 'Y', 'Z', '2', 'B'], head: 1 }], rule: 'X → X, R', note: '第 2 轮起手发现还有未标 $0$' },
                      { state: 'q₁', tapes: [{ cells: ['X', 'X', 'Y', 'Z', '2', 'B'], head: 2 }], rule: '0 → X, R', note: '标第 2 个 $0$ 为 $X$，右寻未标 $1$' },
                      { state: 'q₁', tapes: [{ cells: ['X', 'X', 'Y', 'Z', '2', 'B'], head: 3 }], rule: 'Y → Y, R (下步 δ(q₁,Z) 无定义)', note: '越过唯一 $Y$ 后直撞 $Z$：$\\delta(q_1, Z)$ 无定义，停机拒绝 `00122`！', status: 'reject' },
                    ],
                  },
                ],
              },
            },
          },
        ],
      },
      {
        id: 'lec12-re-rec-func',
        title: 'RE 与 REC 辨析及一元函数计算',
        summary: '区分“能识别”与“必停机判定”，并用图灵机直接计算自然数函数',
        blocks: [
          {
            type: 'compare',
            leftTitle: '递归语言 $\\text{REC}$（可判定语言）',
            leftItems: [
              '存在一台**对一切输入 $w \\in \\Sigma^*$ 必然停机**的图灵机 $M$ 识别 $L$（称为判定器 Decider）。',
              '$w \\in L$ 必停在接受态 $F$；$w \\notin L$ 必停在非接受态 $Q \\setminus F$，**绝不死循环**。',
              '严格对应直观上的**可判定问题（存在终止算法）**。',
            ],
            rightTitle: '递归可枚举语言 $\\text{RE}$（半可判定语言）',
            rightItems: [
              '存在图灵机 $M$ 满足 $L(M) = L$（称为识别器 Recognizer）。',
              '$w \\in L$ 必在有限步停机接受；但 $w \\notin L$ 时，机器可能停在非终态，也可能**永不停机**。',
              '完整语言谱系严格包含：$\\text{REG} \\subsetneq \\text{DCFL} \\subsetneq \\text{CFL} \\subsetneq \\text{REC} \\subsetneq \\text{RE}$。',
            ],
          },
          {
            type: 'theorem',
            kind: '定义',
            title: '图灵机的一元函数计算规范',
            body: '采用**一元编码**表示自然数：整数 $x \\ge 0$ 编码为 $0^x$，多参数函数 $f(x_1, \\dots, x_k)$ 的输入格式为 `1` 分隔的串 $w = 0^{x_1} 1 0^{x_2} 1 \\cdots 1 0^{x_k}$。称 $f$ 是**图灵可计算函数**，若存在图灵机 $M$ 对一切定义域输入 $w$ 满足：\n- 停机时到达终态 $q_f \\in F$，纸带上仅保留输出串 $0^{f(x_1,\\dots,x_k)}$（其余全为空白 $B$），且读写头精准停在输出最左端：',
            math: 'q_0\\, 0^{x_1} 1 \\cdots 1 0^{x_k} \\vdash^* q_f\\, 0^{f(x_1, \\dots, x_k)}',
          },
          {
            type: 'table',
            caption: '课堂四大经典一元函数图灵机设计模板',
            headers: ['目标函数', '输入 $\\to$ 输出', '核心单带实现步骤'],
            rows: [
              ['加法 $f(x, y) = x + y$', '$0^x 1 0^y \\to 0^{x+y}$', '右扫找到分隔符 `1` 改写为 `0`；继续右扫至串尾将最后一个 `0` 擦为空白 $B$；左返至最左端 `0` 停机接受。'],
              ['倍增 $f(x) = 2x$', '$0^x \\to 0^{2x}$', '逐个将最左未标 `0` 改为 `X`，每标一个就右扫到尾端空白处追加一个 `0`（或原位双倍复制）；全部标记完毕后将所有 `X` 还原为 `0` 并左返归位。'],
              ['大于比较 $f(x, y) = \\mathbf{1}_{x > y}$', '$0^x 1 0^y \\to 0^1$（若 $x>y$）或 $\\varepsilon$', '以 `1` 为界，每轮在左侧与右侧各划消一个 `0`（左标 `X`、右标 `Y`）。若左侧先耗尽或同时耗尽（$x \\le y$），全带清为空白 $B$ 停机；若右侧先耗尽而左侧尚有 `0`（$x > y$），清除全部标记与残余并仅保留单个 `0` 归位停机。'],
              ['平方 $f(x) = x^2$', '$0^x \\to 0^{x^2}$', '先在 $0^x$ 后写分隔符 `1` 并复制出一份 $0^x$ 与尾部 `1`，造出 $0^x 1 0^x 1$，随后调用一元乘法（见下节 `Copy` 子程序）累加 $x$ 份 $0^x$ 得 $0^{x^2}$，清场归位。'],
            ],
          },
        ],
      },
      {
        id: 'lec12-programming-thesis',
        title: '三大编程技巧、王浩机与丘奇-图灵论题',
        summary: '像写结构化程序一样构造复杂图灵机，并理解“算法 = 图灵机”的理论基石',
        blocks: [
          {
            type: 'pattern',
            title: '图灵机三大模块化编程技巧与 `Copy` 子程序乘法',
            steps: [
              '**技巧一 · 状态存储有限信息（$Q = S \\times T$）**：把控制状态扩充为二元组 $[q, a]$，在不改写纸带的前提下用有限控制记住常数规模信息（如首字符值、奇偶位或局部缓存）。例如检验首字符是否在后续串中不再出现，仅需 $[q_1, 0]$ 与 $[q_1, 1]$ 两分支一路右扫即可。',
              '**技巧二 · 多道纸带（$\\Gamma = \\Gamma_1 \\times \\cdots \\times \\Gamma_k$）**：把单格字母表取作 $k$ 元组，使同一条纸带在逻辑上并行拥有 $k$ 条磁道（共享同一个读写头，空白符为 $[B,\\dots,B]$）。常用于增设标记道、坐标道或第 13 讲中用 $2k$ 道模拟 $k$ 带图灵机。',
              '**技巧三 · 子程序调用（Subroutines）**：将完成固定任务的局部状态图封装为独立子机（约定入口态与出口态，状态名互不相交），按需嵌入主控图灵机。',
              '**实战范例 · 用 `Copy` 子程序计算一元乘法 $0^m 1 0^n 1 \\to 0^{mn}$**：\n  ① **`Copy` 子程序**：入口态读写头位于中间段 $0^n$ 最左端（纸带形如 $\\cdots 1 0^n 1 0^k$），逐个把 $0^n$ 中的 `0` 标为 `X` 并右移至末尾空白处写下一个 `0`，全部复制完后将所有 `X` 恢复为 `0` 并左返出口，结果变为 $\\cdots 1 0^n 1 0^{k+n}$。\n  ② **乘法主控流程**：每轮在最左块 $0^m$ 擦掉一个 `0`（改写为 $B$），右移定位到 $0^n$ 首端并**调用 `Copy`**；反复执行共 $m$ 轮后右端恰累积出 $0^{mn}$；最后擦除中间模板 `1`、$0^n$ 与第二个 `1`，读写头停在 $0^{mn}$ 最左端接受！',
            ],
          },
          {
            type: 'pattern',
            title: '王浩与王浩机（Wang Machine，1957）—— 4 条指令的图灵完备奇迹',
            steps: [
              '**极简模型**：美籍华裔逻辑学家**王浩（Hao Wang）**提出一种单向标格纸带机——每格仅有空白（`0`）或已标记（`*`）两种状态，程序仅为带行号的 **4 条指令**：① `→`（头右移一格）；② `←`（头左移一格）；③ `*`（在当前格打标记，**甚至没有擦除指令！**）；④ `C n`（条件跳转：若当前格已有标记 `*` 则跳至第 $n$ 行，否则顺序执行下一行）。',
              '**一元加 1 程序（$1^x \\to 1^{x+1}$，初始头在最左 `*`）**：仅需 3 行代码——`1: →`、`2: C 1`、`3: *`（执行完第 3 行自然停机）。',
              '**输入 `***`（$x = 3$）完整追踪**：初态 `[*]**0` $\\xrightarrow{\\text{1:}\\to}$ `*[*]*0` $\\xrightarrow{\\text{2: C 1}}$ 跳回第 1 行 $\\xrightarrow{\\text{1:}\\to}$ `**[*]0` $\\xrightarrow{\\text{2: C 1}}$ 跳回第 1 行 $\\xrightarrow{\\text{1:}\\to}$ `***[0]` $\\xrightarrow{\\text{2: C 1}}$ 当前格为空不跳转 $\\xrightarrow{\\text{3: *}}$ `***[*]` 停机，输出 `****`（$4$）！',
            ],
            insight:
              '王浩证明了这套连“擦除”都没有的 4 指令机器居然与标准图灵机计算能力完全等价，成为丘奇-图灵论题最有力的直观佐证之一！',
          },
          {
            type: 'theorem',
            kind: '命题',
            title: '丘奇-图灵论题、图灵测试与模拟等价框架',
            body: '- **丘奇-图灵论题（Church-Turing Thesis）**：一切直观意义下能被“机械算法”计算的函数，均可由图灵机计算。因“直观算法”是非形式概念，它是被普遍接受的**论题**而非可证定理；事实上 $\\lambda$-演算、递归函数、王浩机与现代冯·诺依曼计算机均被严格证明与图灵机等价。\n- **图灵测试（Turing Test，1950）**：图灵在论文《计算机器与智能》中以“模仿游戏”给出机器智能的操作性判据——若评审者通过纯文本对话无法区分机器与人类，则称机器展现智能。\n- **模拟等价框架（通往第 13 讲的桥梁）**：要证明两个计算模型 $\\mathcal{M}_1, \\mathcal{M}_2$ 计算能力等价（识别完全相同的语言类 $\\text{RE}$），只需建立**双向逐步模拟** $\\mathcal{M}_1 \\preceq \\mathcal{M}_2$ 与 $\\mathcal{M}_2 \\preceq \\mathcal{M}_1$——任何一方的一步动作都能用另一方的有限步忠实复现。',
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '单带图灵机配对构造',
        trigger: '构造识别 $\\{a^n b^n\\},\\; \\{0^n 1^n 2^n\\},\\; \\{ww\\}$ 等语言的图灵机',
        template: '统一套用**来回标记划消法**：每轮将各段最左未标字符改写为辅助标记（$X, Y, Z$）$\\to$ 一路左返碰边界 $X$ 右移启下一轮 $\\to$ 首段耗尽后进收尾态扫描剩余标记直达 $B$ 接受；务必检验空串 $\\varepsilon$ 与某段偏短/偏长边界。',
      },
      {
        name: '一元函数图灵机与子程序拼装',
        trigger: '设计计算 $x+y,\\; 2x,\\; \\mathbf{1}_{x>y},\\; x\\cdot y,\\; x^2$ 的图灵机',
        template: '参数以 `1` 分隔，严格按“标记原参 $\\to$ 搬运/调用 `Copy` 复制 $\\to$ 清理辅助标记与分隔符 $\\to$ 读写头归位至最左输出位”四阶段组织状态。',
      },
      {
        name: 'ID 推演防错自检',
        trigger: '写出给定 TM 在输入串上的 ID 转移序列',
        template: '每拍写完立即核对三件事：① 状态 $q$ 永远紧贴当前扫描格**左侧**；② 夹在非空符与头之间的**内部 $B$** 未被误删；③ 左右越界补 $B$、首尾写 $B$ 后移走剥 $B$ 四条例外无一遗漏。',
      },
    ],
  },

  {
    id: 'lec13',
    number: 13,
    unit: 'unit3',
    title: '图灵机扩展与不可判定问题',
    subtitle: '七大等价模型与复杂度对比、双计数器编码、TM 二进制编码、对角化 $L_d$、通用机 $L_u$、Rice 定理、PCP 与 $\\text{P}/\\text{NP}$',
    sourceFile: 'Unit III · 图灵机等价模型与不可判定性',
    drivingQuestion:
      '给图灵机加上多条纸带、二维平面、非确定性，或者削减到只剩两个整数计数器，可识别语言类为何纹丝不动地锁死在 $\\text{RE}$？既然图灵机已是计算能力的绝对天花板，为何依然存在任何算法都永远无法判定的问题？',
    keyTakeaways: [
      '等价全景：多带 / 2 维带 / 可静止 / NTM / 半无穷带 / 双栈 PDA / 双计数器机 全部等价于标准 TM',
      '时间复杂度分水岭：多带与半无穷带模拟为多项式时间；DTM 用 **BFS**（绝非 DFS！）模拟 NTM 为指数时间',
      '精确二进制编码：$w_j$ 删去 $j$ 二进制首 `1`；转移 $0^i10^j10^k10^l10^m$；整机 $11C_111C_2\\cdots11C_n$',
      '不可判定铁链：$L_d \\notin \\text{RE} \\to L_u \\in \\text{RE}\\setminus\\text{REC} \\to L_{ne}, L_H \\to \\text{Rice 定理} \\to \\text{PCP} \\to \\text{CFG 二义性}$',
    ],
    relatedHomeworkIds: ['hw13-1', 'hw13-2', 'hw13-3', 'hw13-4', 'hw13-5', 'hw13-b1', 'hw14-1', 'hw14-2', 'hw14-3', 'hw14-4', 'hw14-b1', 'hw14-b2'],
    sections: [
      {
        id: 'lec13-extensions',
        title: '等价计算模型全景与时间复杂度对比',
        summary: '看似强弱悬殊的七种模型在可计算能力上完全等价，但时间开销却暗藏 $\\text{P}$ 与 $\\text{NP}$ 的分水岭',
        blocks: [
          {
            type: 'table',
            caption: '七大扩展 / 受限模型与标准单带图灵机的双向模拟构造及时间开销',
            headers: ['计算模型', '核心等价模拟构造', '标准 TM 模拟时间'],
            rows: [
              ['$k$ 带图灵机', '用 **$2k$-道标准单带 TM**：第 $i$ 条带对应 1 条符号道 + 1 条读写头位置标记道（头处写 `X`/`1`）；每步两趟扫描（右扫收集 $k$ 格符号入状态，左扫更新符号与移头）。', '**多项式时间** $O(T^2)$'],
              ['2 维带图灵机', '用 **2-道标准 TM** 存储已访问格：以 `#` 分隔记录各非空格的坐标 $(x, y)$ 与字符；上下左右移动只需更新坐标并扫表查改。', '多项式时间'],
              ['可静止 TM（$L, R, S$）', '将每条静止规则 $\\delta(q, a) = (p, b, S)$ 借过渡态 $q\'$ 拆为两步：先 $(q, a)\\to(q\', b, L)$，再对所有 $x\\in\\Gamma$ 走 $(q\', x)\\to(p, x, R)$。', '常数倍（$2\\times$）'],
              ['非确定图灵机（NTM）', '用 3 带 DTM 对计算树做 **BFS（广度优先搜索）**：带 2 维护以 `#` 分隔的活跃 ID 队列，逐层展开全部后继 ID，一旦弹出含终态的 ID 立即接受。', '**指数时间** $O(b^T)$'],
              ['半无穷带 TM', '沿原点将双向带对折为 **2-道半无穷带**（上道存 $0, 1, 2, \\dots$，下道存 $-1, -2, \\dots$），左端贴哨兵 `#`；状态拆分为 $q_i^R$（上道正向）与 $q_i^L$（下道反向），遇 `#` 折返切换。', '**多项式 / 线性时间** $O(T)$'],
              ['双栈 PDA', '栈 1 存读写头左侧内容（栈顶紧邻头左），栈 2 存当前格及右侧内容（栈顶即当前扫描格）；头左/右移分别对应两栈间的弹压倒手。', '常数倍'],
              ['双计数器机', '两级跳板：① **3 计数器 $\\leftrightarrow$ 双栈**（基数 $r = |\\Gamma|+1$ 整数编码栈，第 3 计数器作乘除草稿）；② **2 计数器 $\\leftrightarrow$ 3 计数器**（哥德尔素幂编码 $C_1 = 2^i 3^j 5^k$）。', '指数时间'],
            ],
          },
          {
            type: 'compare',
            leftTitle: '多项式加速对比：多带 TM 为何不增加可计算力？',
            leftItems: [
              '以 $\\{a^n b^n\\}$ 为例：**单带 TM** 必须来回划消，时间复杂度为 **$O(n^2)$**；**双带 TM** 只需把 $a^n$ 拷到带 2 再边读 $b^n$ 边回退匹配，时间骤降至 **$O(n)$**！',
              '但 $k$ 带 TM 运行 $T(n)$ 步后每条带活跃长度至多 $O(T(n))$，单带 $2k$-道模拟每步仅耗 $O(T(n))$ 扫描，总时间 $O(T(n)^2)$ 仍在**多项式时间**之内。',
              '结论：多带、二维、半无穷带与可静止均**不改变 $\\text{RE}$、$\\text{REC}$ 乃至 $\\text{P}$ 的边界**。',
            ],
            rightTitle: '模拟 NTM 的致命陷阱：为何必须用 BFS 而不能用 DFS？',
            rightItems: [
              'NTM 接受输入 $w$ 当且仅当计算树中**至少存在一条**有限长度的接受分支（即使其他分支全部死循环）。',
              '**DFS 必然失败**：若某条靠前的非接受分支永不停机，DFS 会顺着这条无穷深枝一头扎死，**永远无法回溯**去发现另一侧仅需 3 步就能到达的接受态！',
              '**BFS 保证完备**：按步数 $d = 0, 1, 2, \\dots$ 逐层排队展开，深度 $d$ 的接受分支必在 $O(b^d)$ 时间内被扫到——代价则是**指数级时间膨胀**。',
            ],
          },
          {
            type: 'pattern',
            title: '双计数器机图灵完备性：两级整数编码跳板（含课堂算例）',
            steps: [
              '**第一级（3 计数器 $\\leftrightarrow$ 双栈 PDA，基数 $r$ 栈编码）**：设栈字母表有 $r-1$ 个符号，依次编号为 $1, 2, \\dots, r-1$（底数 $r = |\\Gamma|+1$）。将自底向顶的栈串 $d_m \\cdots d_1 d_0$ 编为非负整数 $c = \\sum_{t=0}^{m} d_t r^t$，分存计数器 $C_1, C_2$，用 $C_3$ 当草稿器实现乘除 $r$：\n  - **读栈顶** $= c \\bmod r$；**弹栈** $c \\leftarrow \\lfloor c / r \\rfloor$（每从 $c$ 减 $r$ 就给 $C_3$ 加 1 再倒回）；**压栈符号 $a$** $c \\leftarrow c \\cdot r + a$（每从 $c$ 减 1 就给 $C_3$ 加 $r$，最后加 $a$ 再倒回）。',
              '**课堂必会算例**：栈字母表 $\\{Z_0, a, b\\}$ 编号 $Z_0 = 1,\\; a = 2,\\; b = 3$，取基数 $r = 4$。当计数器值 $c = 27 = 1\\cdot 4^2 + 2\\cdot 4^1 + 3\\cdot 4^0 = (123)_4$ 时，栈顶为 $27 \\bmod 4 = 3$（即 `b`），全栈自顶到底为 $b\\,a\\,Z_0$；执行一次**弹栈**后新值为 $\\lfloor 27 / 4 \\rfloor = 6 = (12)_4$（栈剩 $a\\,Z_0$，新栈顶 $6 \\bmod 4 = 2$ 即 `a`）；若改为压入 `a`（$2$）则变为 $27 \\times 4 + 2 = 110 = (1232)_4$。',
              '**第二级（2 计数器 $\\leftrightarrow$ 3 计数器，哥德尔素幂编码）**：用单个计数器 $C_1 = 2^i \\cdot 3^j \\cdot 5^k$ 打包存储三个非负整数 $(i, j, k)$，$C_2$ 作草稿计数器。对第 1 个计数器 $i$（素因子 $p=2$；$j, k$ 同理用 $p=3, 5$）：\n  - **加 1（$i \\leftarrow i+1$）**：$C_1 \\leftarrow 2 C_1$（每减 $C_1$ 一次向 $C_2$ 加 2，再移回 $C_1$）；\n  - **判零（$i = 0$?）**：检查 $C_1 \\bmod 2 \\neq 0$（以 2 为步长把 $C_1$ 除以 2 移入 $C_2$，用有限状态记余数，随后乘 2 加余数还原 $C_1$）；\n  - **减 1（$i \\leftarrow i-1$）**：仅在 $i > 0$ 时将 $C_1$ 整除 $2$ 移入 $C_2$ 再移回 $C_1$。',
            ],
            insight:
              '两级串联即证：**标准 TM $\\equiv$ 双栈 PDA $\\equiv$ 3 计数器机 $\\equiv$ 2 计数器机**！注意单计数器机严格弱于图灵机，连 $\\{0^n 1^n 2^n\\}$ 都无法识别。',
          },
        ],
      },
      {
        id: 'lec13-encoding',
        title: '图灵机与输入串的精确二进制编码',
        summary: '只有把图灵机也编成二进制串（代码即数据），才能构造通用图灵机并实施对角化反证',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '标准二进制编码规范（图灵机与二进制串索引）',
            body: '1. **输入串 $w_j \\in \\{0, 1\\}^*$ 编码（`1w` 规则）**：在任意二进制串 $w$ 前补一个最高位 `1`，将 `1w` 视作无符号二进制正整数 $j$。**反向求第 $j$ 个输入串**：把 $j$ 转为二进制后**删去最左边的最高位 `1`**！\n   - 示例：$1 = (1)_2 \\Rightarrow w_1 = \\varepsilon$；$2 = (10)_2 \\Rightarrow w_2 = 0$；$3 = (11)_2 \\Rightarrow w_3 = 1$；$30 = (1\\mathbf{1110})_2 \\Rightarrow w_{30} = 1110$；$100 = (1\\mathbf{100100})_2 \\Rightarrow w_{100} = 100100$。\n2. **规范化图灵机约定**：固定输入字母表 $\\Sigma = \\{0, 1\\}$；**$q_1$ 为唯一初态**、**$q_2$ 为唯一终态**；带符编号 **$X_1 = 0,\\; X_2 = 1,\\; X_3 = B$**（其余带符依次 $X_4, \\dots$）；移动方向 **$D_1 = L,\\; D_2 = R$**。\n3. **单条转移与整机编码**：转移 $\\delta(q_i, X_j) = (q_k, X_l, D_m)$ 编为含 5 段全 `0` 块的二进制码 $C$；整台图灵机的全部转移 $C_1, \\dots, C_n$ 以 `11` 为前缀和分隔拼接；而机器与输入配对 $\\langle M, w \\rangle$ 则以 `111` 隔开（因为 $C$ 内无 `11`，整机码内无 `111`，天然唯一可译！）：',
            math: 'C = 0^i 1 0^j 1 0^k 1 0^l 1 0^m, \\qquad \\langle M \\rangle = 11\\, C_1\\, 11\\, C_2\\, 11 \\cdots 11\\, C_n, \\qquad \\langle M, w \\rangle = \\langle M \\rangle\\, 111\\, w',
          },
          {
            type: 'table',
            caption: '经典编码全流程实例（Hopcroft 例 9.1）：$Q=\\{q_1,q_2,q_3\\},\\; F=\\{q_2\\}$',
            headers: ['转移规则 $\\delta(q_i, X_j) = (q_k, X_l, D_m)$', '五元组下标 $(i, j, k, l, m)$', '单条转移二进制码 $C_r = 0^i 1 0^j 1 0^k 1 0^l 1 0^m$'],
            rows: [
              ['$\\delta(q_1, 1) = (q_3, 0, R)$', '$(1, 2, 3, 1, 2)$', '`0100100010100`'],
              ['$\\delta(q_3, 0) = (q_1, 1, R)$', '$(3, 1, 1, 2, 2)$', '`0001010100100`'],
              ['$\\delta(q_3, 1) = (q_2, 0, R)$', '$(3, 2, 2, 1, 2)$', '`00010010010100`'],
              ['$\\delta(q_3, B) = (q_3, 1, L)$', '$(3, 3, 3, 2, 1)$', '`0001000100010010`'],
            ],
          },
          {
            type: 'prose',
            text: '将上述 4 条规则以 `11` 拼接，即得该机的一个完整编码 $\\langle M \\rangle = \\texttt{11}\\,C_1\\,\\texttt{11}\\,C_2\\,\\texttt{11}\\,C_3\\,\\texttt{11}\\,C_4$ = `1101001000101001100010101001001100010010010100110001000100010010`。注意两点：① 因规则排列次序任意（$n!$ 种），同一台图灵机可有**多个合法编码**；② 对所有正整数 $i \\ge 1$，若 $w_i$ 是合法 TM 编码则记该机为 $M_i$，若 $w_i$ 语法非法则约定 $M_i$ 为无任何转移的空机（$L(M_i) = \\emptyset$），从而建立起全体图灵机的可数枚举 $M_1, M_2, M_3, \\dots$！',
          },
        ],
      },
      {
        id: 'lec13-undecidable',
        title: '不可判定性完整证明链：对角化、通用机、Rice 定理与 PCP',
        summary: '从第一块基石 $L_d \\notin \\text{RE}$ 出发，一条无缝衔接的规约铁链横跨图灵机与上下文无关文法',
        blocks: [
          {
            type: 'visualizer',
            viz: { type: 'reduction-chain' },
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '对角化语言 $L_d \\notin \\text{RE}$（理发师悖论的计算化身）',
            body: '把所有图灵机 $M_1, M_2, \\dots$ 作为行、所有输入串 $w_1, w_2, \\dots$ 作为列，排成无穷真值矩阵（第 $(i, j)$ 格为 `1` 当且仅当 $w_j \\in L(M_i)$）。沿主对角线逐格**取反**定义对角化语言：\n- 直观正如**理发师悖论**（“只给不给自己理发的人理发的理发师能否给自己理发？”）：反设 $L_d \\in \\text{RE}$，则必存在某台图灵机 $M_k$ 满足 $L(M_k) = L_d$。考察第 $(k, k)$ 格立得 $w_k \\in L(M_k) \\iff w_k \\in L_d \\iff w_k \\notin L(M_k)$，矛盾！故**不存在任何图灵机能接受 $L_d$**（$L_d \\notin \\text{RE}$）。',
            math: 'L_d = \\{\\, w_i \\;\\big|\\; w_i \\notin L(M_i) \\,\\} \\notin \\text{RE}',
          },
          {
            type: 'table',
            caption: '对角化真值矩阵示意（将主对角线粗体位全部取反即得 $L_d$，它与每一行至少在对角格不同）',
            headers: ['图灵机 / 语言', '$w_1 = \\varepsilon$', '$w_2 = 0$', '$w_3 = 1$', '$w_4 = 00$', '$\\cdots$'],
            rows: [
              ['$M_1$', '**`0`**', '`1`', '`1`', '`0`', '$\\cdots$'],
              ['$M_2$', '`1`', '**`1`**', '`0`', '`1`', '$\\cdots$'],
              ['$M_3$', '`0`', '`0`', '**`0`**', '`1`', '$\\cdots$'],
              ['$M_4$', '`1`', '`0`', '`1`', '**`1`**', '$\\cdots$'],
              ['**$L_d$（主对角取反）**', '**`1`**（$\\neq$ $M_1$）', '**`0`**（$\\neq$ $M_2$）', '**`1`**（$\\neq$ $M_3$）', '**`0`**（$\\neq$ $M_4$）', '$\\cdots$'],
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: '通用图灵机 $U$ 与通用语言 $L_u \\in \\text{RE} \\setminus \\text{REC}$',
            body: '定义通用语言 $L_u = \\{\\langle M, w \\rangle \\mid w \\in L(M)\\}$：\n1. **证 $L_u \\in \\text{RE}$（构造 3 带通用图灵机 $U$）**：带 1 存放规则表 $\\langle M \\rangle$，带 2 模拟 $M$ 的工作纸带（初值为 $w$），带 3 以 $0^i$ 记录 $M$ 的当前状态（初值为 `0` 即 $q_1$）。$U$ 先校验编码合法性，随后每步读取带 3 状态与带 2 当前格符号，在带 1 查表找到匹配转移 $0^i10^j10^k10^l10^m$ 并同步更新带 2、带 3；一旦带 3 变为 `00`（终态 $q_2$）即接受！这正是现代**存储程序计算机**的理论原型。\n2. **证 $L_u \\notin \\text{REC}$（归约 $L_d \\le \\overline{L_u}$）**：反设 $L_u \\in \\text{REC}$，因 $\\text{REC}$ 对补封闭，存在必停机图灵机 $\\overline{M_u}$ 判定 $\\overline{L_u}$。给定输入 $w = w_i$，构造图灵机直接把 $w$ 复制拼成 $w 111 w = \\langle M_i, w_i \\rangle$ 并喂给 $\\overline{M_u}$——接受当且仅当 $w_i \\notin L(M_i)$，即 $w_i \\in L_d$！这推出 $L_d \\in \\text{REC} \\subseteq \\text{RE}$，与 $L_d \\notin \\text{RE}$ 矛盾！',
            math: 'L_u = \\{\\, \\langle M, w \\rangle \\;\\big|\\; w \\in L(M) \\,\\} \\in \\text{RE} \\setminus \\text{REC}',
          },
          {
            type: 'table',
            caption: '补运算黄金定理（$L \\in \\text{RE} \\land \\overline{L} \\in \\text{RE} \\iff L \\in \\text{REC}$）与 $(L, \\overline{L})$ 四象限全景',
            headers: ['$(L, \\overline{L})$ 归属情形', '语言类别定位', '典型代表语言', '核心机理说明'],
            rows: [
              ['$L \\in \\text{RE}$ 且 $\\overline{L} \\in \\text{RE}$', '**两者均属 $\\text{REC}$**', '$\\{0^n1^n2^n\\}$、REG、CFL', '并行交错模拟 $M_L$ 与 $M_{\\overline{L}}$，对任意 $w$ 必有一台在有限步停机接受。'],
              ['$L \\in \\text{RE}$ 且 $\\overline{L} \\notin \\text{RE}$', '**$L \\in \\text{RE} \\setminus \\text{REC}$**', '$L_u,\\; L_H,\\; L_{ne},\\; \\text{PCP}$', '存在有限见证可半判定，但拒绝时可能永不停机；其补不在 $\\text{RE}$ 中。'],
              ['$L \\notin \\text{RE}$ 且 $\\overline{L} \\in \\text{RE}$', '**$L \\in \\text{co-RE} \\setminus \\text{REC}$**', '$\\overline{L_u},\\; \\overline{L_H},\\; L_e,\\; L_d$', '注意 $\\overline{L_d} = \\{w_i \\mid w_i \\in L(M_i)\\}$ 可由 $U(w111w)$ 识别，故 $L_d \\in \\text{co-RE} \\setminus \\text{REC}$。'],
              ['$L \\notin \\text{RE}$ 且 $\\overline{L} \\notin \\text{RE}$', '**既非 $\\text{RE}$ 也非 $\\text{co-RE}$**', '$L_{\\text{eq}},\\; L_{\\text{fin}},\\; L_{\\text{reg}}$', '验证“真”或“假”都需要检查无穷信息，正反均无法半判定。'],
            ],
          },
          {
            type: 'pattern',
            title: '规约方向铁律（$P_1 \\le P_2$）与核心不可判定问题族（$L_{ne}, L_e, L_H$）',
            steps: [
              '**规约定义与方向铁律**：若存在总停机图灵机将任意实例 $x$ 机械变换为 $f(x)$，满足 $x \\in P_1 \\iff f(x) \\in P_2$，记为 $P_1 \\le P_2$（意为 $P_2$ 至少与 $P_1$ 一样难）。由逆否命题得：**$P_1 \\notin \\text{REC} \\implies P_2 \\notin \\text{REC}$**，且 **$P_1 \\notin \\text{RE} \\implies P_2 \\notin \\text{RE}$**！证目标问题 $T$ 难，方向永远是 **已知难问题 $\\le$ 目标 $T$**，绝不可写反。',
              '**非空语言 $L_{ne} = \\{\\langle M \\rangle \\mid L(M) \\neq \\emptyset\\} \\in \\text{RE} \\setminus \\text{REC}$**：① 证 $\\text{RE}$：用 NTM 猜一个串 $x$ 并模拟 $M(x)$（或 DTM 鸽笼交错枚举 $(w_j, t)$ 步模拟），只要任一串被接受即停机接受；② 证非 $\\text{REC}$（$L_u \\le L_{ne}$）：给 $\\langle M, w \\rangle$ 造新机 $M\'$，忽略自身输入 $x$ 直接模拟 $M(w)$，若 $M$ 接受 $w$ 则 $M\'$ 接受 $x$。于是 $w \\in L(M) \\implies L(M\')=\\Sigma^* \\neq \\emptyset$，$w \\notin L(M) \\implies L(M\')=\\emptyset$！',
              '**空语言 $L_e = \\{\\langle M \\rangle \\mid L(M) = \\emptyset\\} \\notin \\text{RE}$**：因 $L_e = \\overline{L_{ne}}$ 而 $L_{ne} \\in \\text{RE} \\setminus \\text{REC}$，由补运算夹逼定理立得 $L_e \\notin \\text{RE}$！（一对互补语言**绝不可能**同属 $\\text{RE} \\setminus \\text{REC}$。）',
              '**停机问题 $L_H = \\{\\langle M, w \\rangle \\mid M \\text{ 在 } w \\text{ 上停机}\\} \\in \\text{RE} \\setminus \\text{REC}$**：① 改造通用机 $U$，只要 $M(w)$ 停机（无论终态或非终态）就接受，故 $L_H \\in \\text{RE}$；② 证 $L_u \\le L_H$：将 $M$ 改造为 $M\'$，把 $M$ 原先一切停在非终态的缺失转移全部改为进入一个显式死循环，仅终态停机——于是 $M\'$ 在 $w$ 上停机 $\\iff M$ 接受 $w$！（亦可用图灵规约：若有停机判定器，先判是否停机再安全模拟 $M(w)$ 即可判定 $L_u$。）',
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: 'Rice 定理及其完整双情形证明',
            body: '设 $\\mathcal{P}$ 是递归可枚举语言类的任意一个**非平凡性质**（即 $\\emptyset \\subsetneq \\mathcal{P} \\subsetneq \\text{RE}$，既有满足 $\\mathcal{P}$ 的 RE 语言，也有不满足 $\\mathcal{P}$ 的 RE 语言），则语言 $L_{\\mathcal{P}} = \\{\\langle M \\rangle \\mid L(M) \\in \\mathcal{P}\\}$ **不可判定**（$L_{\\mathcal{P}} \\notin \\text{REC}$）。\n- **情形 1（$\\emptyset \\notin \\mathcal{P}$）**：因 $\\mathcal{P}$ 非空，任取一个具体语言 $L_0 \\in \\mathcal{P}$，设其识别机为 $M_{L_0}$。作规约 $L_u \\le L_{\\mathcal{P}}$：给定 $\\langle M, w \\rangle$，机械构造新图灵机 $M\'$，其在任意输入 $x$ 上依次执行两步——① 先在工作带上忽略 $x$ 模拟 $M(w)$；② 若 $M$ 接受 $w$，再模拟 $M_{L_0}(x)$ 并按其结局接受/拒绝。\n  - 若 $\\langle M, w \\rangle \\in L_u$，步① 必通过，故 $L(M\') = L(M_{L_0}) = L_0 \\in \\mathcal{P}$，即 $\\langle M\' \\rangle \\in L_{\\mathcal{P}}$；\n  - 若 $\\langle M, w \\rangle \\notin L_u$，步① 永不到达步②，故 $L(M\') = \\emptyset \\notin \\mathcal{P}$，即 $\\langle M\' \\rangle \\notin L_{\\mathcal{P}}$。\n  由此 $L_u \\le L_{\\mathcal{P}}$，故 $L_{\\mathcal{P}} \\notin \\text{REC}$。\n- **情形 2（$\\emptyset \\in \\mathcal{P}$）**：考虑互补性质 $\\overline{\\mathcal{P}} = \\text{RE} \\setminus \\mathcal{P}$，则 $\\overline{\\mathcal{P}}$ 依然非平凡且满足 $\\emptyset \\notin \\overline{\\mathcal{P}}$。由情形 1 知 $L_{\\overline{\\mathcal{P}}} = \\overline{L_{\\mathcal{P}}} \\notin \\text{REC}$；因 $\\text{REC}$ 对补封闭，故 $L_{\\mathcal{P}} \\notin \\text{REC}$。$\\square$',
          },
          {
            type: 'compare',
            leftTitle: 'Rice 定理可直接秒杀的问题（纯语义 + 非平凡）',
            leftItems: [
              '“$L(M)$ 是否为空 / 有限 / 无穷 / 正则 / CFL / 等于 $\\Sigma^*$？”',
              '“$L(M)$ 是否包含串 `01` / 包含全部回文串（HW14 第 2 题）？”',
              '“$L(M)$ 是否等于某个给定固定 RE 语言 $L_0$？”',
              '判定口诀：若 $L(M_1) = L(M_2)$ 必同真同假，且举得出一个正例和一个反例 $\\Rightarrow$ 不可判定！',
            ],
            rightTitle: '严禁套用 Rice 定理的三大禁区',
            rightItems: [
              '**平凡性质**：如“$L(M)$ 是否为 RE 语言？”（恒真）或“$L(M)$ 是否等于 $L_d$？”（恒假），均**可判定**！',
              '**语法或运行行为性质**：如“$M$ 状态数 $\\ge 5$？”（可判定）；“$M$ 在空串上是否曾写下 `1`？”（HW14 第 3 题，虽不可判定但两台同语言机器行为可不同，**必须手写 $L_u \\le P$**！）。',
              '**非图灵机受限模型**：Rice 定理仅针对图灵机；对 DFA / CFG 而言，空性与有限性都是可判定的！',
            ],
          },
          {
            type: 'theorem',
            kind: '定理',
            title: 'Post 对应问题（PCP）与 PCP $\\le$ CFG 二义性完整构造',
            body: '**PCP 问题**：给定两个等长非空串列表 $A = (w_1, \\dots, w_k)$ 与 $B = (x_1, \\dots, x_k)$，是否存在非空下标序列 $i_1, \\dots, i_m \\in \\{1, \\dots, k\\}$（$m \\ge 1$）使 $w_{i_1} w_{i_2} \\cdots w_{i_m} = x_{i_1} x_{i_2} \\cdots x_{i_m}$？\n- **PCP 不可判定脉络**：通过多米诺骨牌编码图灵机 $M(w)$ 的合法计算历史 $\\#\\alpha_0\\#\\alpha_1\\#\\cdots\\#$，建立 $L_u \\le \\text{MPCP} \\le \\text{PCP}$。\n- **规约 $\\text{PCP} \\le \\text{CFG 二义性}$**：引入 $k$ 个全新终结符下标标记 $a_1, \\dots, a_k \\notin \\Sigma$，构造 CFG $G$：\n  - 因后缀下标 $a_{i_m} \\cdots a_{i_1}$ 唯一逆推推导步，子文法 $G_A$ 与 $G_B$ 各自均**无二义**；\n  - 故 $G$ 具有二义性 $\\iff \\exists z \\in L(A) \\cap L(B) \\iff \\exists (i_1,\\dots,i_m),\\; w_{i_1}\\cdots w_{i_m} = x_{i_1}\\cdots x_{i_m} \\iff$ PCP 有解！\n  - 同一构造顺带证明：**两个 CFG 交是否为空**（$L(G_A) \\cap L(G_B) = \\emptyset$?）同样不可判定。',
            math: '\\begin{aligned} S &\\to A \\mid B \\\\ A &\\to w_1 A a_1 \\mid w_2 A a_2 \\mid \\cdots \\mid w_k A a_k \\mid w_1 a_1 \\mid w_2 a_2 \\mid \\cdots \\mid w_k a_k \\\\ B &\\to x_1 B a_1 \\mid x_2 B a_2 \\mid \\cdots \\mid x_k B a_k \\mid x_1 a_1 \\mid x_2 a_2 \\mid \\cdots \\mid x_k a_k \\end{aligned}',
          },
          {
            type: 'table',
            caption: '经典 PCP 正反双实例对比（Hopcroft 例 9.13–9.14）',
            headers: ['实例类型', '列表 $A$（上串）与列表 $B$（下串）', '结论与严密验证'],
            rows: [
              [
                '**有解实例**',
                '1: $(1,\\; 111)$； 2: $(10111,\\; 10)$； 3: $(10,\\; 0)$',
                '**有解，下标序列 $(2, 1, 1, 3)$**：\n上串 $w_2 w_1 w_1 w_3 = 10111 \\cdot 1 \\cdot 1 \\cdot 10 = \\mathbf{101111110}$；\n下串 $x_2 x_1 x_1 x_3 = 10 \\cdot 111 \\cdot 111 \\cdot 0 = \\mathbf{101111110}$！',
              ],
              [
                '**无解实例**',
                '1: $(10,\\; 101)$； 2: $(011,\\; 11)$； 3: $(101,\\; 011)$',
                '**无解（不变式证明）**：唯一满足前缀匹配的首对是下标 `1`，得上串 `10`、下串 `101`（下串恰多 1 个 `1`）。若当前上串为 $u$、下串为 $u1$：接 `1` 得 $u10$ vs $u1101$（失配）；接 `2` 得 $u011$ vs $u111$（失配）；唯接 `3` 得 $u101$ vs $u1011 = (u101)1$，下串永远保持多一个 `1`，永无法追平！',
              ],
            ],
          },
        ],
      },
      {
        id: 'lec13-complexity',
        title: '计算复杂性概览：P、NP、NP-Complete 与 Cook 定理',
        summary: '在可判定世界内部继续细化——从“能不能算出来”跃迁到“能不能在多项式时间内算出来”',
        blocks: [
          {
            type: 'table',
            caption: '计算复杂性核心类别定义与层级关系',
            headers: ['复杂性概念', '形式化刻画', '直觉要点与典型归属'],
            rows: [
              ['**$\\text{P}$ 类**', '存在确定型图灵机（DTM）在多项式时间 $O(n^k)$ 内判定的语言类', '“可高效求解”的理论刻画（多带 / 单带 TM 间仅多项式差异，故 $\\text{P}$ 与带数无关）。'],
              ['**$\\text{NP}$ 类**', '存在非确定型图灵机（NTM）在多项式时间 $O(n^k)$ 内判定的语言类', '等价于“给定候选解（多项式长证书），可在多项式时间内确定性**验证**”。显然 $\\text{P} \\subseteq \\text{NP}$。'],
              ['**多项式时间规约 $\\le_p$**', '存在多项式时间 DTM 计算变换 $f$，使 $x \\in P_1 \\iff f(x) \\in P_2$', '若 $P_1 \\le_p P_2$ 且 $P_2 \\in \\text{P}$，则 $P_1 \\in \\text{P}$；用于比较难度的“标尺”。'],
              ['**$\\text{NP-Hard}$**', '满足 $\\forall L\' \\in \\text{NP},\\; L\' \\le_p L$ 的问题 $L$（**不要求** $L \\in \\text{NP}$）', '至少与 $\\text{NP}$ 中最难的问题一样难（连不可判定的 $L_u, L_H$ 都是 NP-Hard）。'],
              ['**$\\text{NP-Complete}$（NPC）**', '同时满足 ① $L \\in \\text{NP}$ 且 ② $L$ 是 $\\text{NP-Hard}$', '$\\text{NP}$ 类中的“难度天花板”：只要任意一个 NPC 问题落入 $\\text{P}$，立得 $\\text{P} = \\text{NP}$！'],
            ],
          },
          {
            type: 'pattern',
            title: 'Cook 定理与经典 NPC 规约家族',
            steps: [
              '**Cook 定理（Cook-Levin，1971）**：布尔公式可满足性问题 **SAT** 是人类发现的第一个 **NP-Complete** 问题——证明核心是将任意多项式时间 NTM 的整张 $p(n) \\times p(n)$ 计算格局表编码为一个多项式规模的布尔合取范式公式，使其可满足当且仅当该 NTM 接受输入。',
              '**经典 NPC 规约谱系**：从 SAT 出发，经一系列多项式时间规约连成两大主干——\n  - 图论覆盖链：$\\text{SAT} \\le_p \\text{3SAT} \\le_p \\text{独立集（Independent Set）} \\le_p \\text{顶点覆盖（Vertex Cover）}$；\n  - 路径巡游链：$\\text{3SAT} \\le_p \\text{哈密顿回路（Hamiltonian Cycle）} \\le_p \\text{旅行商问题判定版（TSP）}$。',
              '**证明新问题 $T$ 为 NPC 的两步模板**：① 证 $T \\in \\text{NP}$（给出多项式大小的解证书及多项式时间验证算法）；② 挑一个已知 NPC 问题 $K$，构造多项式时间规约 $K \\le_p T$（方向同样切勿写反！）。',
            ],
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '语言判定性四象限速断',
        trigger: '判断关于图灵机 $M$ 的问题是 $\\text{REC}$、$\\text{RE}\\setminus\\text{REC}$、$\\text{co-RE}\\setminus\\text{REC}$ 还是非 $\\text{RE}$ 非 $\\text{co-RE}$',
        template: '① 先检是否纯语义且非平凡 $\\to$ Rice 定理秒杀非 $\\text{REC}$；② 看肯定答案能否靠**有限步见证**确认（如“存在某串接受”“某步停机/写 `1`”）$\\to$ 属于 $\\text{RE}$；③ 若需断言**无穷多串或无穷多步全满足**（如 $L_e,\\; L_{\\text{fin}}$），通常非 $\\text{RE}$，用 $\\overline{L_u} \\le P$（带 $|x|$ 步计步器，见 HW14 第 4 题）一击证毕！',
      },
      {
        name: '避开 Rice 定理误用陷阱',
        trigger: '题目涉及“运行步数”“是否进入某状态”“是否往纸带写下某字符”（HW14 第 3 题）',
        template: '这是**运行行为/语法性质**，严禁直接套 Rice 定理！手写归约 $L_u \\le P$：改造 $M$（如用替身符 $\\hat{1}$ 屏蔽模拟阶段的字符 `1`），仅在模拟 $M(w)$ 到达接受态后再触发目标行为。',
      },
      {
        name: '二进制编码与计数器互转速算',
        trigger: '求第 $j$ 个输入串 $w_j$、编写 TM 二进制码或计算基数 $r$ 栈编码（HW13 第 5 题）',
        template: '① $w_j$ = 把 $j$ 写为二进制并砍掉最高位 `1`；② 单条转移 $0^i10^j10^k10^l10^m$ 牢记 $q_1$ 初态、$q_2$ 终态、$X_1=0, X_2=1, X_3=B, D_1=L, D_2=R$；③ 栈转整数取基数 $r=|\\Gamma|+1$，栈顶=$c\\bmod r$、弹栈=$\\lfloor c/r\\rfloor$。',
      },
    ],
  },

  {
    id: 'lec14',
    number: 14,
    unit: 'unit4',
    title: '自动机扩展应用、形式化验证与正则引擎实践',
    subtitle: '时间自动机与时钟不变式、Büchi $\\omega$-自动机、定理证明与模型检测、路径记录型 $\\varepsilon$-NFA 正则执行器',
    sourceFile: 'Unit IV · 自动机前沿应用与正则引擎实现',
    drivingQuestion:
      '当经典自动机走出教科书，进入严格受时间约束的实时嵌入式系统、永不停机的并发协议、高可靠软件形式化验证与工业级正则引擎时，如何把连续时间、无穷轨迹与高效工程算法纳入统一框架？',
    keyTakeaways: [
      '时间自动机六元组 $(L, L_0, L_{\\text{acc}}, \\Sigma, X, E)$：延时迁移 $+\\tau$ 与离散迁移（守卫 $g$ + 复位 $Y$）',
      'Büchi 自动机六元组 $(S, \\Sigma, \\delta, L, I, F)$：支持多初态，接受 $\\omega$-路径 $\\iff$ 无穷多次访问终态集 $F$',
      '形式化验证双支柱：定理证明（Hoare 逻辑 + `wp` 反向推导）& 模型检测（$S \\models F$，2007 图灵奖）',
      '正则引擎工程实现：4 类转移规则 + `(state, index)` 分层 BFS/DP 配合父指针，以 $O(|w|(|Q|+|E|))$ 彻底消灭 $\\varepsilon$-环与指数回溯',
    ],
    relatedHomeworkIds: [],
    sections: [
      {
        id: 'lec14-timed',
        title: '时间自动机与时钟不变式分析',
        summary: '在有限状态机中引入同步流逝的实值时钟，用守卫与复位精确刻画实时系统约束',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: '时间自动机（Timed Automaton，6-Tuple）与两类状态迁移',
            body: '时间自动机是一个六元组 $A = (L, L_0, L_{\\text{acc}}, \\Sigma, X, E)$，其中 $L$ 为有限位置集、$L_0 \\subseteq L$ 为初始位置集、$L_{\\text{acc}} \\subseteq L$ 为接受位置集、$\\Sigma$ 为动作字母表、$X$ 为有限实值**时钟集**（初值全为 $0$）、$E \\subseteq L \\times \\Sigma \\times \\Phi(X) \\times 2^X \\times L$ 为带守卫条件 $g$ 与复位时钟集 $Y$ 的迁移边。\n- 运行格局为 $(l, v)$（当前位置 $l \\in L$ + 时钟赋值 $v: X \\to \\mathbb{R}_{\\ge 0}$），包含两类基本迁移：\n  1. **延时迁移（Delay Transition）**：$(l, v) \\xrightarrow{\\tau} (l, v + \\tau)$（$\\tau \\in \\mathbb{R}_{\\ge 0}$），位置不动，**全体时钟以完全相同的速率 $+\\tau$ 同步流逝**；\n  2. **离散迁移（Discrete Transition）**：若边 $(l, a, g, Y, l\') \\in E$ 的守卫条件满足 $v \\models g$，则瞬时跳转 $(l, v) \\xrightarrow{a} (l\', v[Y := 0])$，仅把 $Y$ 中时钟清零、其余时钟保持原值。\n- **时间字（Timed Word）**：形如 $(a_0, t_0)(a_1, t_1)\\cdots(a_k, t_k)$（时间戳单调非减 $0 \\le t_0 \\le t_1 \\le \\cdots \\le t_k$）。从 $(l_0, \\mathbf{0})$ 交替经历延时 $\\tau_i = t_i - t_{i-1}$ 与动作 $a_i$ 后落入 $L_{\\text{acc}}$ 即接受。例如若边 $l_0 \\xrightarrow{a, x \\le 2, \\{x\\}} l_1 \\xrightarrow{b, x \\ge 1, \\emptyset} l_2$，则时间字 $(a, 1.5)(b, 2.8)$ 轨迹为 $(l_0, 0) \\xrightarrow{1.5} (l_0, 1.5) \\xrightarrow{a} (l_1, 0) \\xrightarrow{1.3} (l_1, 1.3) \\xrightarrow{b} (l_2, 1.3)$ 接受！',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: '时间自动机经典时钟谜题示意图：为何动作 `b` 对应的边永远不可达？',
                alphabet: [],
                interactive: false,
                viewBox: [680, 175],
                nodes: [
                  { id: 'l0', label: 'l0', x: 75, y: 88, isStart: true, caption: '初始 x=0, y=0' },
                  { id: 'l1', label: 'l1', x: 265, y: 88, caption: '恒有 x > y' },
                  { id: 'l2', label: 'l2', x: 455, y: 88, caption: '必有 x > 1' },
                  { id: 'l3', label: 'l3', x: 615, y: 88, isAccept: true, caption: '不可达' },
                ],
                edges: [
                  { from: 'l0', to: 'l1', label: 'a, x>0, y:=0' },
                  { from: 'l1', to: 'l2', label: 'y=1' },
                  { from: 'l2', to: 'l3', label: 'b, x<1' },
                ],
              },
            },
          },
          {
            type: 'pattern',
            title: '时钟谜题 `b`-不可达性不变式严密证明',
            steps: [
              '**阶段 1（建立严格偏序）**：系统从 $(l_0, x=0, y=0)$ 启动。为了满足离边守卫 $x > 0$，必须在 $l_0$ 等待正延时 $\\tau_0 > 0$；触发动作 `a` 并将 $y$ 复位归零（而 $x$ **不复位**），到达 $l_1$ 瞬间有 $x = \\tau_0 > 0,\\; y = 0$，故严格满足差值关系 $x - y = \\tau_0 > 0$（即 $x > y$）。',
              '**阶段 2（不变式保持）**：离开 $l_0$ 后，任何延时迁移 $+\\tau$ 给 $x$ 和 $y$ 加上相同的 $\\tau$，差值 $x - y = \\tau_0 > 0$ 纹丝不动（若中途再次复位 $y$ 只会让 $x - y$ 更大）。因此 **$x > y$ 是后续一切可达状态的不变式**！',
              '**阶段 3（推翻 $x < 1$）**：要从 $l_1$ 跨入 $l_2$，必须满足守卫 $y = 1$；结合不变式立得此时 $x > y = 1$。此后时钟只增不减且 $x$ 从不复位，故在 $l_2$ 恒有 $x > 1$，守卫 $x < 1$ 永不可满足——动作 `b` 与终态 $l_3$ **绝对不可达**！',
            ],
            insight:
              '即使底层状态图在拓扑上明显连通，连续时钟不等式链依然可能彻底封死路径——这正是实时模型检测工具（如 UPPAAL）必须维护**时钟区域图（Zone Graph）**而非仅做普通图搜索的根本原因。',
          },
        ],
      },
      {
        id: 'lec14-buchi',
        title: 'Büchi ω-自动机与无穷运行接受',
        summary: '操作系统与并发协议永不终止——把接受条件从“终点落入 $F$”升级为“无穷多次经过 $F$”',
        blocks: [
          {
            type: 'theorem',
            kind: '定义',
            title: 'Büchi 自动机（6-Tuple）与 $\\omega$-语言接受条件',
            body: 'Büchi 自动机是一个六元组 $A = (S, \\Sigma, \\delta, L, I, F)$，其中 $S$ 为有限状态集、$\\Sigma$ 为字母表（在模型检测中取原子命题幂集 $2^{AP}$）、$\\delta \\subseteq S \\times S$（或 $\\delta: S \\times \\Sigma \\to 2^S$）为状态迁移关系、$L: S \\to 2^{AP}$ 为状态标记函数、**$I \\subseteq S$ 为初始状态集（允许多个初态！）**、$F \\subseteq S$ 为接受态集。\n- 输入为无穷长字符串（**$\\omega$-词**）$\\sigma = a_0 a_1 a_2 \\cdots \\in \\Sigma^\\omega$，对应无穷运行路径 $\\pi = s_0 s_1 s_2 \\cdots \\in S^\\omega$（$s_0 \\in I$）。\n- 记 $\\text{inf}(\\pi)$ 为路径 $\\pi$ 中出现**无穷多次**的状态集合。路径 $\\pi$ 被接受当且仅当它**无穷多次访问接受态集 $F$**，所有拥有接受路径的 $\\omega$-词构成其 $\\omega$-语言 $L_\\omega(A)$：',
            math: '\\pi \\text{ 被接受} \\iff \\text{inf}(\\pi) \\cap F \\neq \\emptyset',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'automaton',
              data: {
                kind: 'nfa',
                title: 'Büchi 自动机示意图：终态集 $F = \\{S_2\\}$，仅当无穷多次访问 $S_2$ 时接受',
                alphabet: [],
                interactive: false,
                viewBox: [560, 195],
                nodes: [
                  { id: 'S0', label: 'S0', x: 115, y: 105, isStart: true, caption: '初态' },
                  { id: 'S1', label: 'S1', x: 285, y: 105, caption: '非接受态' },
                  { id: 'S2', label: 'S2', x: 455, y: 105, isAccept: true, caption: '须无穷次访问' },
                ],
                edges: [
                  { from: 'S0', to: 'S1', label: 'δ' },
                  { from: 'S1', to: 'S1', label: 'δ', loopAngle: -90 },
                  { from: 'S1', to: 'S2', label: 'δ', curve: -22 },
                  { from: 'S2', to: 'S1', label: 'δ', curve: -22 },
                  { from: 'S2', to: 'S2', label: 'δ', loopAngle: -90 },
                ],
              },
            },
          },
          {
            type: 'table',
            caption: '上述 Büchi 自动机（$F = \\{S_2\\}$）上三条典型无穷 $\\omega$-路径的接受判定',
            headers: ['无穷运行路径 $\\pi$', '无穷次出现集 $\\text{inf}(\\pi)$', '交集 $\\text{inf}(\\pi) \\cap F$', '判定结论与要点'],
            rows: [
              ['$\\pi_1 = S_0 (S_1 S_2)^\\omega$', '$\\{S_1, S_2\\}$', '$\\{S_2\\} \\neq \\emptyset$', '**接受**：即使不断离开 $S_2$，只要无穷多次回访 $S_2$ 即满足活性条件！'],
              ['$\\pi_2 = S_0 S_1 S_2^\\omega$', '$\\{S_2\\}$', '$\\{S_2\\} \\neq \\emptyset$', '**接受**：最终永久驻留在接受态 $S_2$。'],
              ['$\\pi_3 = S_0 S_1 S_2 S_1^\\omega$', '$\\{S_1\\}$', '$\\emptyset$', '**拒绝**：尽管曾访问过 $S_2$ 一次，但访问次数仅有限次，不满足 Büchi 条件！'],
            ],
          },
        ],
      },
      {
        id: 'lec14-verification',
        title: '软件形式化验证：定理证明与模型检测',
        summary: 'Dijkstra 名言：测试只能证明错误的存在，却永远无法证明错误的不存在',
        blocks: [
          {
            type: 'prose',
            text: '从 Therac-25 竞态事故、Ariane V 整数溢出到 Boeing 737 MAX 飞控缺陷，安全攸关软件亟需数学级别的正确性保证。**形式化验证（Formal Verification）**不含传统软件测试与仿真，其两大核心支柱是**定理证明**与**模型检测**。',
          },
          {
            type: 'compare',
            leftTitle: '定理证明（Theorem Proving）',
            leftItems: [
              '基于 **Hoare 逻辑**三元组 $\\{P\\}\\, C\\, \\{Q\\}$（前置条件、程序语句、后置条件）与循环不变式做逻辑演绎。',
              '可处理**无限状态空间**与参数化系统，数学表达力极强。',
              '局限：**自动化程度较低**，构造关键循环不变式与引导证明（Coq / Isabelle / Lean）高度依赖人工专家经验。',
            ],
            rightTitle: '模型检测（Model Checking，2007 图灵奖）',
            rightItems: [
              '由 Clarke、Emerson 与 Sifakis 创立：将系统建模为有限迁移系统 $S$，性质写为时序逻辑公式 $F$，**全自动搜索**判定 $S \\models F$。',
              '最大工程亮点：一旦性质不成立（$S \\not\\models F$），自动吐出一条具体**反例路径（Counterexample）**直指 Bug 根源！',
              'Büchi 桥梁：LTL 模型检测把 $\\neg F$ 转为 Büchi 自动机 $A_{\\neg F}$，验证 $S \\models F$ 精确等价于判定乘积 $\\omega$-语言为空 $L_\\omega(S \\times A_{\\neg F}) = \\emptyset$！',
            ],
          },
          {
            type: 'pattern',
            title: 'Hoare 反向验证实战：C 语言 `abs(int x)` 最弱前置条件推导',
            steps: [
              '**待证程序与规约**：`if (x < 0) y = -x; else y = x;`；目标后置条件 $Q \\equiv \\big(y \\ge 0 \\land (y = x \\lor y = -x)\\big)$（即 $y = |x|$），前置条件 $P \\equiv \\text{true}$。',
              '**`then` 分支反向代入（`y = -x`）**：将 $y$ 替换为 $-x$，得 $\\text{wp}(y := -x,\\; Q) \\equiv \\big(-x \\ge 0 \\land (-x = x \\lor -x = -x)\\big) \\equiv (x \\le 0)$；在该分支条件 $x < 0$ 下，蕴含式 $(x < 0) \\implies (x \\le 0)$ 恒真！',
              '**`else` 分支反向代入（`y = x`）**：将 $y$ 替换为 $x$，得 $\\text{wp}(y := x,\\; Q) \\equiv \\big(x \\ge 0 \\land (x = x \\lor x = -x)\\big) \\equiv (x \\ge 0)$；在分支条件 $\\neg(x < 0) \\equiv (x \\ge 0)$ 下，$(x \\ge 0) \\implies (x \\ge 0)$ 恒真！',
              '**合并分支收口**：整条 `if` 语句的最弱前置条件为 $(x < 0 \\to x \\le 0) \\land (x \\ge 0 \\to x \\ge 0) \\equiv \\text{true}$，显然 $P \\implies \\text{true}$ 成立，数学上严格证毕！（顺带提示：在有界 32 位补码整数下还需额外前置条件 $x > \\texttt{INT\\_MIN}$ 以防 `-x` 溢出——形式化验证能精准暴露这类隐蔽假设。）',
            ],
          },
          {
            type: 'table',
            caption: '模型检测主流逻辑、工业级工具与工程核心瓶颈速览',
            headers: ['维度', '代表体系 / 核心内容'],
            rows: [
              ['**LTL + SPIN**', '线性时序逻辑（如 $\\Box(p \\to \\Diamond q)$），面向并发通信协议，底层基于 **Büchi 自动机**乘积判空。'],
              ['**CTL + SMV / NuSMV**', '分支时间时序逻辑，开创**符号模型检测**（BDD / SAT），擅长硬件电路与同步状态机验证。'],
              ['**TCTL + UPPAAL**', '实时分支时序逻辑，专为**时间自动机**设计，验证实时调度、汽车/航空嵌入式控制协议。'],
              ['**PCTL + PRISM**', '概率时序逻辑，面向马尔可夫链与随机协议，定量验证可靠性与丢包概率界。'],
              ['**形式化方法优势**', '尽早揭示需求不一致与规范二义性、在编码前发现极难复现的并发死锁与竞态缺陷、加深对系统边界的理解。'],
              ['**三大工程瓶颈**', '① **状态空间爆炸（State Space Explosion）**（并发组件状态数呈乘积指数膨胀）；② 高安全软件的**源代码保密性限制**；③ 真实代码到形式模型的抽象建模鸿沟。'],
            ],
          },
        ],
      },
      {
        id: 'lec14-lab1',
        title: '工程实践：路径记录型 ε-NFA 正则执行器',
        summary: '将第 3 讲 $\\varepsilon$-NFA 理论与第 7 讲复杂性分析落地为无死循环、无指数回溯的正则匹配引擎',
        blocks: [
          {
            type: 'prose',
            text: '工程级正则引擎常需要实现路径记录型 `exec(text)`：在给定 $\\varepsilon$-NFA 上判定输入串 `text` 是否被接受；若接受，不仅返回真，还需完整输出一条合法接受路径（状态序列 `states` 与对应每步消费字符串 `consumes`）。',
          },
          {
            type: 'table',
            caption: '正则执行器 4 类转移规则与接受路径核心不变式',
            headers: ['类别 / 约束', '匹配与消费语义', '实现细节要点'],
            rows: [
              ['`NORMAL`', '精确匹配单个指定字符 $c$，消费长度为 $1$ 的子串', '仅当 `text[i] == rule.by[0]` 时允许从第 $i$ 层跃迁至第 $i+1$ 层。'],
              ['`RANGE`', '匹配 ASCII 闭区间 `[by, to]` 内任意单字符，消费长度为 $1$', '如 `a..z`、`0..9`，校验 `by <= text[i] && text[i] <= to`。'],
              ['`SPECIAL`', '匹配正则预定义字符类（如 `\\d`、`\\w`、`\\s`、`.` 及其补集）', '消费长度恒为 $1$；注意通配符 `.` 对换行符的排除规范与取反类边界。'],
              ['`EPSILON`', '空转移，**不消费任何字符**（`consumes` 记空串 `""`）', '停留在同一输入下标 $i$ 层内部推进，可能构成 $\\varepsilon$-环！'],
              ['**路径不变式**', '若接受路径历经 $k$ 条边，则必满足三项守恒', '`states.size() == k + 1`（首态为初态、末态满足 `is_final`）；`consumes.size() == k`；顺次拼接全部 `consumes` 恰还原 `text`！'],
            ],
          },
          {
            type: 'pattern',
            title: '正则执行器核心算法：`(state, index)` 分层 BFS / DP + 父指针回溯',
            steps: [
              '**直击两大工程死穴**：朴素递归 DFS 回溯在两类图上必然崩溃——遇 **`EPSILON` 环**（如 `(a*)*`）无限递归爆栈；遇**高度二义 NFA**（如 `(a|a)*b` 匹配长 `a...ac`）触发 $O(2^{|w|})$ 指数级重复搜索超时。',
              '**构建乘积搜索空间 `(state, index)`**：把搜索状态定义为二元组 `(s, i)` $\\in Q \\times \\{0, 1, \\dots, |w|\\}$（“当前自动机状态” + “已消费输入下标”），全局节点总数严格封顶为 $|Q| \\cdot (|w| + 1)$。维护布尔表 `visited[s][i]` 与父指针表 `parent[s][i] = (prev_s, prev_i, consumed)`。',
              '**按输入下标 `i = 0 .. |w|` 分层推进**：\n  ① **层内 $\\varepsilon$-闭包 BFS**：从当前第 `i` 层所有可达状态出发，仅沿 `EPSILON` 边扩展 `(t, i)`；凡 `visited[t][i]` 已为真立即跳过——**天然免疫一切 $\\varepsilon$-环**且每层每条边至多访问一次！\n  ② **跨层字符消费转移**（当 `i < |w|`）：枚举第 `i` 层所有可达态 `(s, i)` 的 `NORMAL` / `RANGE` / `SPECIAL` 出边，若匹配 `text[i]` 且 `!visited[t][i+1]`，标记访问、记录 `parent[t][i+1] = (s, i, text[i])` 并推入第 `i + 1` 层。',
              '**父指针逆序重建路径与复杂度封顶**：第 `|w|` 层 $\\varepsilon$-闭包完成后，检查是否存在终态 `s`（`is_final[s] == true`）满足 `visited[s][|w|]`；若存在，沿 `parent` 指针一路回溯至 $(q_0, 0)$ 后翻转即得精确合法的 `states` 与 `consumes`。每个 `(s, i)` 至多入队展开一次，总时间复杂度严格锁定在 **$O(|w| \\cdot (|Q| + |E|))$**（含初始空串层为 $O((|w|+1)(|Q|+|E|))$），空间复杂度 $O(|w| \\cdot |Q|)$！',
            ],
          },
        ],
      },
    ],
    methodSummary: [
      {
        name: '时间自动机与 Büchi 自动机高频考点',
        trigger: '期末概念题或分析题考查扩展自动机六元组、时钟可达性或 $\\omega$-路径接受',
        template: '① 时间自动机抓**延时同步 $+\\tau$ + 守卫 $g$ + 复位 $Y$**，用时钟差值不变式（如 $x > y$）秒判路径可达性；② Büchi 自动机抓**多初态 $I \\subseteq S$ + 无穷 $\\omega$-词 + 无穷多次访问 $F$**（访问有限次必拒！）。',
      },
      {
        name: '形式化验证概念与方法速记',
        trigger: '辨析形式化验证分类、代表工具、优缺点与核心瓶颈',
        template: '两大方法 = **定理证明（Hoare 前后置条件 / 不变式）+ 模型检测（$S \\models F$，自动给反例）**，不包含测试与仿真；工具对应记牢 **SPIN(LTL) / NuSMV(CTL) / UPPAAL(TCTL) / PRISM(PCTL)**；最大瓶颈 = **状态空间爆炸**与源码保密性。',
      },
      {
        name: 'NFA 正则引擎复杂度与防环套路',
        trigger: '分析正则表达式匹配为何会死循环或指数超时，及如何优化至多项式时间',
        template: '把状态与下标打包为 `(state, index)` 做去重记忆化 / 分层 BFS + 父指针回溯，即可一举根除 $\\varepsilon$-环与指数回溯，把时间压至 $O(|w|(|Q|+|E|))$。',
      },
    ],
  },
]
