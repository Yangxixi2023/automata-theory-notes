import { Problem } from '../../types'

export const PROBLEMS_HW09: Problem[] = [
  {
    id: 'hw09-1',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '第 1 题',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '追踪带权计数 PDA 在串 `abb` 与 $b^7 a^4$ 上的 ID 执行轨迹',
    tags: ['PDA与栈', '等价转换'],
    statement: [
      {
        type: 'prose',
        text: '对 PDA $P = (\\{q_0, q_1, q_2, q_3, f\\}, \\{a, b\\}, \\{Z_0, A, B\\}, \\delta, q_0, Z_0, \\{f\\})$，其中 $\\delta$ 为：\n- $\\delta(q_0, a, Z_0)=\\{(q_1, AAZ_0)\\},\\; \\delta(q_0, b, Z_0)=\\{(q_2, BZ_0)\\},\\; \\delta(q_0, \\varepsilon, Z_0)=\\{(f, \\varepsilon)\\}$\n- $\\delta(q_1, a, A)=\\{(q_1, AAA)\\},\\; \\delta(q_1, b, A)=\\{(q_1, \\varepsilon)\\},\\; \\delta(q_1, \\varepsilon, Z_0)=\\{(q_0, Z_0)\\}$\n- $\\delta(q_2, a, B)=\\{(q_3, \\varepsilon)\\},\\; \\delta(q_2, b, B)=\\{(q_2, BB)\\},\\; \\delta(q_2, \\varepsilon, Z_0)=\\{(q_0, Z_0)\\}$\n- $\\delta(q_3, \\varepsilon, B)=\\{(q_2, \\varepsilon)\\},\\; \\delta(q_3, \\varepsilon, Z_0)=\\{(q_1, AZ_0)\\}$\n(1) 以即时描述 (ID) 序列形式给出接受串 `abb` 的执行轨迹；\n(2) 给出输入串 `bbbbbbbaaaa`（即 $b^7 a^4$）后到达的状态和栈内容。',
      },
    ],
    strategy:
      '先看穿它的语义直觉（第 10 讲带符号倍数计数模板）：每读一个 `a` 净增 $2$ 个 $A$（或通过 $q_2 \\to q_3 \\to q_2$ 抵消 $2$ 个 $B$）；每读一个 `b` 净增 $1$ 个 $B$（或抵消 $1$ 个 $A$）——它识别的是 $\\{w \\mid 2n_a(w) = n_b(w)\\}$！因此 $b^7 a^4$ 的净差值为 $2\\times 4 - 7 = +1$，最后必定落在状态 $q_1$、栈含 $AZ_0$！',
    solution: [
      {
        blocks: [
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: 'HW9 第 1 题：切换查看 `abb` 与 $b^7 a^4$ 的完整栈演化动画',
                acceptanceMode: 'final-state',
                traces: [
                  {
                    label: '(1) 输入 `abb`（接受）',
                    input: 'abb',
                    accepted: true,
                    steps: [
                      { state: 'q₀', remaining: 'abb', stack: ['Z₀'], note: '初始 ID' },
                      { state: 'q₁', remaining: 'bb', stack: ['A', 'A', 'Z₀'], rule: '$a,\\, Z_0 \\,/\\, AAZ_0$', note: '读 `a` 压入两个 $A$' },
                      { state: 'q₁', remaining: 'b', stack: ['A', 'Z₀'], rule: '$b,\\, A \\,/\\, \\varepsilon$', note: '读第 $1$ 个 `b` 弹一个 $A$' },
                      { state: 'q₁', remaining: 'ε', stack: ['Z₀'], rule: '$b,\\, A \\,/\\, \\varepsilon$', note: '读第 $2$ 个 `b` 弹最后一个 $A$' },
                      { state: 'q₀', remaining: 'ε', stack: ['Z₀'], rule: '$\\varepsilon,\\, Z_0 \\,/\\, Z_0$', note: '露出 $Z_0$，$\\varepsilon$-返回平衡态 $q_0$' },
                      { state: 'f', remaining: 'ε', stack: [], rule: '$\\varepsilon,\\, Z_0 \\,/\\, \\varepsilon$', note: '进入终态 $f$，接受 `abb`！', isAccept: true },
                    ],
                  },
                  {
                    label: '(2) 输入 $b^7 a^4$（停在 $q_1,\\; AZ_0$）',
                    input: 'bbbbbbbaaaa',
                    accepted: false,
                    steps: [
                      { state: 'q₀', remaining: 'bbbbbbbaaaa', stack: ['Z₀'], note: '初始 ID' },
                      { state: 'q₂', remaining: 'bbbbbbaaaa', stack: ['B', 'Z₀'], rule: '$b,\\, Z_0 \\,/\\, BZ_0$', note: '第 $1$ 个 `b` 压入 $B$' },
                      { state: 'q₂', remaining: 'aaaa', stack: ['B', 'B', 'B', 'B', 'B', 'B', 'B', 'Z₀'], rule: '连续 $6$ 次 $b,\\, B \\,/\\, BB$', note: '读完 $7$ 个 `b`，栈内为 $B^7 Z_0$' },
                      { state: 'q₃', remaining: 'aaa', stack: ['B', 'B', 'B', 'B', 'B', 'B', 'Z₀'], rule: '$a,\\, B \\,/\\, \\varepsilon$', note: '第 $1$ 个 `a` 弹出第 $1$ 个 $B$' },
                      { state: 'q₂', remaining: 'aaa', stack: ['B', 'B', 'B', 'B', 'B', 'Z₀'], rule: '$\\varepsilon,\\, B \\,/\\, \\varepsilon$', note: '$\\varepsilon$-步再弹 $1$ 个 $B$（栈余 $B^5 Z_0$）' },
                      { state: 'q₂', remaining: 'aa', stack: ['B', 'B', 'B', 'Z₀'], rule: '第 $2$ 个 `a` 经 $q_3$ 抵消 $2$ 个 $B$', note: '栈余 $B^3 Z_0$' },
                      { state: 'q₂', remaining: 'a', stack: ['B', 'Z₀'], rule: '第 $3$ 个 `a` 经 $q_3$ 抵消 $2$ 个 $B$', note: '栈余 $B Z_0$' },
                      { state: 'q₃', remaining: 'ε', stack: ['Z₀'], rule: '$a,\\, B \\,/\\, \\varepsilon$', note: '第 $4$ 个 `a` 弹掉最后 $1$ 个 $B$，露出 $Z_0$' },
                      { state: 'q₁', remaining: 'ε', stack: ['A', 'Z₀'], rule: '$\\varepsilon,\\, Z_0 \\,/\\, AZ_0$', note: '还差 $1$ 个 $B$ 抵消，翻转欠债压入 $A$ 并进 $q_1$ 停机！' },
                    ],
                  },
                ],
              },
            },
          },
          {
            type: 'prose',
            text: '**结论汇总**：\n- **(1)** $(q_0, abb, Z_0) \\vdash (q_1, bb, AAZ_0) \\vdash (q_1, b, AZ_0) \\vdash (q_1, \\varepsilon, Z_0) \\vdash (q_0, \\varepsilon, Z_0) \\vdash (f, \\varepsilon, \\varepsilon)$，到达终态 $f$，接受。\n- **(2)** 读完 $b^7 a^4$ 并完成强制 $\\varepsilon$-转移后，最终停机于状态 **$q_1$**，栈上内容为 **$AZ_0$**（$A$ 在栈顶；在执行最后一步 $\\varepsilon$-转移前瞬时经过 $(q_3, \\varepsilon, Z_0)$）。',
          },
        ],
      },
    ],
  },
  {
    id: 'hw09-2',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '第 2 题',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '非确定 PDA 的全部可达 ID、终态 $\\leftrightarrow$ 空栈互转及转 CFG',
    tags: ['PDA与栈', '等价转换'],
    statement: [
      {
        type: 'prose',
        text: '给定两状态 PDA（初态 $q$、终态 $p$、栈底符 $Z$）：\n- $q$ 自环：$0,\\, Z \\,/\\, XZ$、$0,\\, X \\,/\\, XX$、$1,\\, X \\,/\\, X$；转移 $q \\to p$：$\\varepsilon,\\, X \\,/\\, \\varepsilon$；\n- $p$ 自环：$\\varepsilon,\\, X \\,/\\, \\varepsilon$、$1,\\, X \\,/\\, XX$、$1,\\, Z \\,/\\, \\varepsilon$。\n(1) 理解为终态型 PDA $P$，给出输入 `0011` 时**所有可达的即时描述 (ID)**；\n(2) 构造空栈型 PDA $P_1$ 使 $L(P_1) = L(P)$；\n(3) 理解为空栈型 PDA $P\'$，构造终态型 PDA $P_2$ 使 $L(P_2) = L(P\')$；\n(4) 将终态型 PDA $P$ 转化为上下文无关文法。',
      },
    ],
    strategy:
      '第 (1) 问按**剩余串长分层 BFS**穷举所有可达 ID（无 $\\varepsilon$-环，恰好 $17$ 个可达 ID，一个不漏）；第 (2)(3) 问直接套用第 9 讲**哨兵底符 $X_0$ 标准模板**；第 (4) 问基于 (2) 的空栈 PDA $P_1$ 套三元组 $[r Y s]$ 构造法！',
    solution: [
      {
        label: '(1) 输入 `0011` 的全部 $17$ 个可达 ID（按剩余输入分层）',
        blocks: [
          {
            type: 'prose',
            text: '先通过下方交互模拟器直观对比 `0011` 上的非确定分支（正常接受分支 vs 过早 $\\varepsilon$-跳入 $p$ 的死胡同分支 vs 同时空栈的接受分支），再核对按剩余串长分层穷举的全部 $17$ 个可达 ID：',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: 'HW9 第 2(1) 题：非确定 PDA 在 `0011` 上的典型接受分支与死胡同分支',
                acceptanceMode: 'final-state',
                traces: [
                  {
                    label: '接受分支：$(q, 0011, Z) \\vdash^* (p, \\varepsilon, Z)$',
                    input: '0011',
                    accepted: true,
                    steps: [
                      { state: 'q', remaining: '0011', stack: ['Z'], note: '初始 ID' },
                      { state: 'q', remaining: '011', stack: ['X', 'Z'], rule: '$0,\\, Z \\,/\\, XZ$', note: '读第 $1$ 个 `0`，压入 $X$' },
                      { state: 'q', remaining: '11', stack: ['X', 'X', 'Z'], rule: '$0,\\, X \\,/\\, XX$', note: '读第 $2$ 个 `0`，再压入 $X$' },
                      { state: 'q', remaining: '1', stack: ['X', 'X', 'Z'], rule: '$1,\\, X \\,/\\, X$', note: '在 $q$ 读第 $1$ 个 `1`，保持 $XXZ$' },
                      { state: 'q', remaining: 'ε', stack: ['X', 'X', 'Z'], rule: '$1,\\, X \\,/\\, X$', note: '在 $q$ 读第 $2$ 个 `1`，输入读毕' },
                      { state: 'p', remaining: 'ε', stack: ['X', 'Z'], rule: '$q \\to p:\\; \\varepsilon,\\, X \\,/\\, \\varepsilon$', note: '$\\varepsilon$-跃迁至终态 $p$ 并弹 $1$ 个 $X$（已接受）', isAccept: true },
                      { state: 'p', remaining: 'ε', stack: ['Z'], rule: '$\\varepsilon,\\, X \\,/\\, \\varepsilon$', note: '继续 $\\varepsilon$-弹栈至 $(p, \\varepsilon, Z)$，终态接受！', isAccept: true },
                    ],
                  },
                  {
                    label: '死胡同分支：过早 $\\varepsilon$-跳转停在 $(p, 011, Z)$',
                    input: '0011',
                    accepted: false,
                    steps: [
                      { state: 'q', remaining: '0011', stack: ['Z'], note: '初始 ID' },
                      { state: 'q', remaining: '011', stack: ['X', 'Z'], rule: '$0,\\, Z \\,/\\, XZ$', note: '读第 $1$ 个 `0`，压入 $X$' },
                      { state: 'p', remaining: '011', stack: ['Z'], rule: '$q \\to p:\\; \\varepsilon,\\, X \\,/\\, \\varepsilon$', note: '过早 $\\varepsilon$-跳至 $p$；$p$ 对输入 `0` 无转移，死胡同停机！' },
                    ],
                  },
                  {
                    label: '终态且空栈分支：$(q, 0011, Z) \\vdash^* (p, \\varepsilon, \\varepsilon)$',
                    input: '0011',
                    accepted: true,
                    steps: [
                      { state: 'q', remaining: '0011', stack: ['Z'], note: '初始 ID' },
                      { state: 'q', remaining: '011', stack: ['X', 'Z'], rule: '$0,\\, Z \\,/\\, XZ$', note: '读第 $1$ 个 `0`，压入 $X$' },
                      { state: 'q', remaining: '11', stack: ['X', 'X', 'Z'], rule: '$0,\\, X \\,/\\, XX$', note: '读第 $2$ 个 `0`，压入 $X$' },
                      { state: 'q', remaining: '1', stack: ['X', 'X', 'Z'], rule: '$1,\\, X \\,/\\, X$', note: '读第 $1$ 个 `1`，栈维持 $XXZ$' },
                      { state: 'p', remaining: '1', stack: ['X', 'Z'], rule: '$q \\to p:\\; \\varepsilon,\\, X \\,/\\, \\varepsilon$', note: '$\\varepsilon$-跳至 $p$，弹出 $1$ 个 $X$' },
                      { state: 'p', remaining: '1', stack: ['Z'], rule: '$\\varepsilon,\\, X \\,/\\, \\varepsilon$', note: '再 $\\varepsilon$-弹 $X$，露出栈底 $Z$' },
                      { state: 'p', remaining: 'ε', stack: [], rule: '$1,\\, Z \\,/\\, \\varepsilon$', note: '读最后 `1` 弹空 $Z$，终态与空栈同时达成！', isAccept: true },
                    ],
                  },
                ],
              },
            },
          },
          {
            type: 'table',
            caption: '穷举全部 $17$ 个可达 ID（标 $*$ 者为读完输入且在终态 $p$ 的接受格局）',
            headers: ['剩余输入', '可达 ID 集合', '关键转移来源'],
            rows: [
              ['`0011`（$1$ 个）', '$(q, 0011, Z)$', '初始 ID'],
              ['`011`（$2$ 个）', '$(q, 011, XZ),\\; (p, 011, Z)$', '读首 `0` 压 $X$；可立刻 $\\varepsilon$-跳 $p$（遇 `0` 死胡同停机）'],
              ['`11`（$3$ 个）', '$(q, 11, XXZ),\\; (p, 11, XZ),\\; (p, 11, Z)$', '再读 `0` 得 $XXZ$；经 $q \\to p$ 与 $p$ 自环 $\\varepsilon$-弹栈'],
              ['`1`（$5$ 个）', '$(q, 1, XXZ),\\; (p, 1, XXZ),\\; (p, 1, XZ),\\; (p, 1, Z),\\; (p, 1, \\varepsilon)$', '$q$ 读 `1` 留 $XXZ$；$p$ 读 `1` 可 $X \\to XX$ 或 $Z \\to \\varepsilon$，再配 $\\varepsilon$-弹 $X$'],
              ['$\\varepsilon$（$6$ 个）', '$(q, \\varepsilon, XXZ),\\; *(p, \\varepsilon, XXXZ),\\; *(p, \\varepsilon, XXZ),\\; *(p, \\varepsilon, XZ),\\; *(p, \\varepsilon, Z),\\; *(p, \\varepsilon, \\varepsilon)$', '共 $5$ 个终态接受格局（栈高从 $4$ 到 $0$ 全覆盖）'],
            ],
          },
        ],
      },
      {
        label: '(2) 终态型 $P \\to$ 等价空栈型 PDA $P_1$',
        blocks: [
          {
            type: 'prose',
            text: '新增初态 $p_0$、清栈态 $d$ 与新栈底哨兵 $X_0$，令 $P_1 = (\\{p_0, q, p, d\\}, \\{0, 1\\}, \\{X, Z, X_0\\}, \\delta_1, p_0, X_0)$：\n1. **启动垫底**：$\\delta_1(p_0, \\varepsilon, X_0) = \\{(q, Z X_0)\\}$（防止 $P$ 中途空栈误接受）；\n2. **保留原转移**：原 $\\delta$ 的全部 $7$ 条转移原样保留；\n3. **到达终态 $p$ 后随时清栈**：对一切 $Y \\in \\{X, Z, X_0\\}$，加 $\\delta_1(p, \\varepsilon, Y) \\ni (d, \\varepsilon)$ 及 $\\delta_1(d, \\varepsilon, Y) = \\{(d, \\varepsilon)\\}$。',
          },
        ],
      },
      {
        label: '(3) 空栈型 $P\' \\to$ 等价终态型 PDA $P_2$',
        blocks: [
          {
            type: 'prose',
            text: '新增初态 $p_0$、唯一终态 $p_f$ 与新栈底哨兵 $X_0$，令 $P_2 = (\\{p_0, q, p, p_f\\}, \\{0, 1\\}, \\{X, Z, X_0\\}, \\delta_2, p_0, X_0, \\{p_f\\})$：\n1. **启动垫底**：$\\delta_2(p_0, \\varepsilon, X_0) = \\{(q, Z X_0)\\}$；\n2. **保留原转移**：原 $\\delta$ 的全部 $7$ 条转移原样保留；\n3. **检测空栈**：$\\delta_2(q, \\varepsilon, X_0) = \\{(p_f, \\varepsilon)\\},\\; \\delta_2(p, \\varepsilon, X_0) = \\{(p_f, \\varepsilon)\\}$（当且仅当 $P\'$ 栈空露出 $X_0$ 时进入终态 $p_f$）。',
          },
        ],
      },
      {
        label: '(4) 将终态型 PDA $P$ 转化为 CFG',
        blocks: [
          {
            type: 'prose',
            text: '**标准步骤**：对第 (2) 问构造的等价空栈型 PDA $P_1$（状态集 $Q_1 = \\{p_0, q, p, d\\}$）套用三元组变元 $[r Y s]$ 构造法（对所有 $r, r_1, r_2 \\in Q_1$）：\n- **开始产生式**：$S \\to [p_0 X_0 r]$（仅 $r = d$ 能生成终结串，即有效规则 $S \\to [p_0 X_0 d]$）；\n- **启动边 $(q, Z X_0) \\in \\delta_1(p_0, \\varepsilon, X_0)$**：$[p_0 X_0 r_2] \\to [q Z r_1][r_1 X_0 r_2]$；\n- **原 $7$ 条转移逐条展开**：\n  - $q,\\; 0, Z \\,/\\, XZ$：$[q Z r_2] \\to 0 [q X r_1][r_1 Z r_2]$；\n  - $q,\\; 0, X \\,/\\, XX$：$[q X r_2] \\to 0 [q X r_1][r_1 X r_2]$；\n  - $q,\\; 1, X \\,/\\, X$：$[q X r_1] \\to 1 [q X r_1]$；\n  - $q \\to p,\\; \\varepsilon, X \\,/\\, \\varepsilon$：$[q X p] \\to \\varepsilon$；\n  - $p,\\; \\varepsilon, X \\,/\\, \\varepsilon$：$[p X p] \\to \\varepsilon$；\n  - $p,\\; 1, X \\,/\\, XX$：$[p X r_2] \\to 1 [p X r_1][r_1 X r_2]$；\n  - $p,\\; 1, Z \\,/\\, \\varepsilon$：$[p Z p] \\to 1$；\n- **清栈边**（对所有 $Y \\in \\{X, Z, X_0\\}$）：$[p Y d] \\to \\varepsilon$ 与 $[d Y d] \\to \\varepsilon$。',
          },
          {
            type: 'prose',
            text: '**直观化简检验**：剔除全部无用三元组后可见，$P$ 在 $q$ 中先读首字符 `0` 压入 $X$，此后在 $q$ 内可任意读入 $(0+1)^*$（栈中始终保留至少 $1$ 个 $X$），最后随时 $\\varepsilon$-跳进终态 $p$ 接受（或在 $p$ 再读若干 `1`）。因此该文法与极简文法 $S \\to 0T,\\; T \\to 0T \\mid 1T \\mid \\varepsilon$（语言 $0(0+1)^*$）完全等价！',
          },
        ],
      },
    ],
  },
  {
    id: 'hw09-3',
    hwNumber: 9,
    hwTitle: '第九次作业 · 下推自动机 (PDA)',
    numberLabel: '第 3 题',
    unit: 'unit2',
    lectureId: 'lec09',
    title: '构造等价于给定 CFG 及 $\\{0^n 1^m \\mid n \\le m \\le 2n\\}$ 的空栈型 PDA',
    tags: ['PDA与栈', '等价转换', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '请按要求构造**空栈型 PDA**：\n(1) 构造与文法 $S \\to aAA,\\; A \\to aS \\mid bS \\mid a$ 等价的空栈型 PDA；\n(2) 构造识别语言 $L = \\{0^n 1^m \\mid n \\le m \\le 2n\\}$ 的空栈型 PDA。',
      },
    ],
    strategy:
      '(1) 直接套用“CFG $\\to$ 单态空栈 PDA”机械公式（$2$ 类规则搞定），运行轨迹一一对应最左推导；(2) 核心灵感——每个 `0` 对应 $1$ 个或 $2$ 个 `1`，利用非确定性在读每个 `0` 时**猜它将来匹配 $1$ 个还是 $2$ 个 `1`**，相应压入 $1$ 个或 $2$ 个 $X$，随后每个 `1` 弹掉 $1$ 个 $X$ 至栈空！',
    solution: [
      {
        label: '(1) CFG $\\to$ 单态空栈型 PDA',
        blocks: [
          {
            type: 'prose',
            text: '取六元组 $P = (\\{q\\}, \\{a, b\\}, \\{S, A, a, b\\}, \\delta, q, S)$，所有转移分为“变元展开”与“终结符匹配”两类：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\delta(q, \\varepsilon, S) &= \\{(q, aAA)\\} \\\\ \\delta(q, \\varepsilon, A) &= \\{(q, aS),\\; (q, bS),\\; (q, a)\\} \\\\ \\delta(q, a, a) &= \\{(q, \\varepsilon)\\}, \\qquad \\delta(q, b, b) = \\{(q, \\varepsilon)\\} \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**样例轨迹检验（模拟最左推导 $S \\Rightarrow aAA \\Rightarrow aaA \\Rightarrow aaa$）**：每步满足不变量 **已消费前缀 $\\cdot$ 栈内容 $=$ 当前最左句型**：',
          },
          {
            type: 'math',
            latex: '(q, aaa, S) \\vdash (q, aaa, aAA) \\vdash (q, aa, AA) \\vdash (q, aa, aA) \\vdash (q, a, A) \\vdash (q, a, a) \\vdash (q, \\varepsilon, \\varepsilon)',
          },
        ],
      },
      {
        label: '(2) 语言 $\\{0^n 1^m \\mid n \\le m \\le 2n\\}$ 的 $2$ 状态空栈型 PDA',
        blocks: [
          {
            type: 'prose',
            text: '取六元组 $P = (\\{q_0, q_1\\}, \\{0, 1\\}, \\{Z_0, X\\}, \\delta, q_0, Z_0)$：$q_0$ 读 `0` 并为每个 `0` 非确定压入 $1$ 个或 $2$ 个 $X$（读首个 `0` 时直接替换掉 $Z_0$，免去清底步骤）；读到第一个 `1` 时切换至 $q_1$ 逐个弹出 $X$，若 $n = m = 0$ 则允许在 $q_0$ 直接弹空 $Z_0$ 接受 $\\varepsilon$：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\delta(q_0, \\varepsilon, Z_0) &= \\{(q_1, \\varepsilon)\\} && \\text{（接受 } n=m=0 \\text{ 时的空串 } \\varepsilon\\text{）} \\\\ \\delta(q_0, 0, Z_0) &= \\{(q_0, X),\\; (q_0, XX)\\} && \\text{（首 } 0 \\text{ 替掉 } Z_0\\text{，猜配 } 1 \\text{ 或 } 2 \\text{ 个 } 1\\text{）} \\\\ \\delta(q_0, 0, X) &= \\{(q_0, XX),\\; (q_0, XXX)\\} && \\text{（后续每个 } 0 \\text{ 净压 } 1 \\text{ 或 } 2 \\text{ 个 } X\\text{）} \\\\ \\delta(q_0, 1, X) &= \\{(q_1, \\varepsilon)\\} && \\text{（遇首个 } 1 \\text{ 切入弹栈阶段）} \\\\ \\delta(q_1, 1, X) &= \\{(q_1, \\varepsilon)\\} && \\text{（每个 } 1 \\text{ 弹 } 1 \\text{ 个 } X\\text{，弹完恰空栈）} \\end{aligned}',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'pda',
              data: {
                title: 'HW9 第 3(2) 题验证：空栈型 PDA 接受 `00111`（$n=2,\\; m=3$）',
                acceptanceMode: 'empty-stack',
                traces: [
                  {
                    label: '接受样例：`00111`（$n=2,\\; m=3$）',
                    input: '00111',
                    accepted: true,
                    steps: [
                      { state: 'q₀', remaining: '00111', stack: ['Z₀'], note: '初始格局' },
                      { state: 'q₀', remaining: '0111', stack: ['X'], rule: '$0,\\, Z_0 \\,/\\, X$', note: '第 $1$ 个 `0` 猜配 $1$ 个 `1`' },
                      { state: 'q₀', remaining: '111', stack: ['X', 'X', 'X'], rule: '$0,\\, X \\,/\\, XXX$', note: '第 $2$ 个 `0` 猜配 $2$ 个 `1`，栈共 $3$ 个 $X$' },
                      { state: 'q₁', remaining: '11', stack: ['X', 'X'], rule: '$1,\\, X \\,/\\, \\varepsilon$', note: '切入弹栈态 $q_1$' },
                      { state: 'q₁', remaining: '1', stack: ['X'], rule: '$1,\\, X \\,/\\, \\varepsilon$', note: '再弹 $1$ 个 $X$' },
                      { state: 'q₁', remaining: 'ε', stack: [], rule: '$1,\\, X \\,/\\, \\varepsilon$', note: '输入读完且空栈，接受！', isAccept: true },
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
]
