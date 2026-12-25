import { Problem } from '../../types'

export const PROBLEMS_HW13: Problem[] = [
  {
    id: 'hw13-1',
    hwNumber: 13,
    hwTitle: '第十三次作业 · 非确定图灵机、多带图灵机、计数器机与编码',
    numberLabel: '第 1 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '追踪非确定图灵机（NTM）在输入 $011$ 上的全部 ID 转移序列',
    tags: ['图灵机与计数器机'],
    statement: [
      {
        type: 'prose',
        text: '考虑非确定型图灵机（初态 $q_0$、终态 $q_2$）：\n- $q_0$：自环 $0;\\; 1, R$；转至 $q_1$ 的转移 $1;\\; 0, R$；\n- $q_1$：自环 $0;\\; 0, R$、$1;\\; 1, R$；返回 $q_0$ 的转移 $0;\\; 0, L$、$1;\\; 1, L$；转至终态 $q_2$ 的转移 $B;\\; B, R$。\n给定输入串 $011$，请给出从初始状态开始，**所有可能的 ID 转移序列**。',
      },
    ],
    strategy:
      '非确定分叉只发生在状态 $q_1$ 读到非空字符（$0$ 或 $1$）时：既可以原地右移留在 $q_1$，又可以左移退回 $q_0$。顺着计算树穷举每个分叉：分支 2 退回 $q_0$ 后把刚刚改成的 $0$ 翻回 $1$、再把末位 $1$ 翻成 $0$ 并进入 $q_1$ 时读写头恰好已落到空白 $B$（不会死循环！），因此全树只有**恰好两条**有限序列，且两条最终都进入终态 $q_2$ 接受！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '从初始格局 $q_0 011$ 出发，前两步转移均唯一确定：$q_0 011 \\vdash 1 q_0 11 \\vdash 10 q_1 1$。在 $10 q_1 1$ 处读写头于状态 $q_1$ 扫描 $1$，发生唯一一次非确定分叉（选择 $1;\\; 1, R$ 留在 $q_1$，或选择 $1;\\; 1, L$ 退回 $q_0$），衍生出以下**全部两条**完整 ID 转移序列：',
          },
          {
            type: 'math',
            latex: '\\begin{aligned} \\text{分支 1：}\\;& q_0 011 \\vdash 1 q_0 11 \\vdash 10 q_1 1 \\vdash 101 q_1 B \\vdash 101 B q_2 B \\quad (\\text{进入终态 } q_2 \\text{ 接受}) \\\\ \\text{分支 2：}\\;& q_0 011 \\vdash 1 q_0 11 \\vdash 10 q_1 1 \\vdash 1 q_0 01 \\vdash 11 q_0 1 \\vdash 110 q_1 B \\vdash 110 B q_2 B \\quad (\\text{进入终态 } q_2 \\text{ 接受}) \\end{aligned}',
          },
          {
            type: 'prose',
            text: '**无死循环检验**：分支 2 在 $10 q_1 1 \\vdash 1 q_0 01$ 退回第 $2$ 格读到 $0$ 后，$q_0$ 将该 $0$ 改回 $1$ 并右移至第 $3$ 格的 $1$，再将末位 $1$ 改为 $0$ 并右移入 $q_1$——此时读写头已越过全部非空字符到达空白格 $B$，只剩唯一的接受转移 $B;\\; B, R$ 到 $q_2$，因此不可能再次分叉或振荡。',
          },
          {
            type: 'visualizer',
            viz: {
              type: 'turing',
              data: {
                title: 'HW13 第 1 题：NTM 输入 $011$ 的两条纸带演化分支（切换上方分支查看）',
                traces: [
                  {
                    label: '分支 1（$q_1$ 遇 $1$ 右移 $\\to$ 接受）',
                    input: '011',
                    steps: [
                      { state: 'q0', tapes: [{ cells: ['0', '1', '1', 'B', 'B'], head: 0 }], note: '初始格局 $q_0 011$' },
                      { state: 'q0', tapes: [{ cells: ['1', '1', '1', 'B', 'B'], head: 1 }], rule: '0 ; 1, R', note: '读 $0$ 写 $1$ 并右移，得格局 $1 q_0 11$' },
                      { state: 'q1', tapes: [{ cells: ['1', '0', '1', 'B', 'B'], head: 2 }], rule: '1 ; 0, R', note: '读 $1$ 写 $0$ 右移入 $q_1$，到达分叉点 $10 q_1 1$' },
                      { state: 'q1', tapes: [{ cells: ['1', '0', '1', 'B', 'B'], head: 3 }], rule: '1 ; 1, R', note: '分支 1：保持 $1$ 右移至空白 $B$，得 $101 q_1 B$' },
                      { state: 'q2', tapes: [{ cells: ['1', '0', '1', 'B', 'B'], head: 4 }], rule: 'B ; B, R', note: '读 $B$ 右移进入终态 $q_2$，得 $101 B q_2 B$（接受！）', status: 'accept' },
                    ],
                  },
                  {
                    label: '分支 2（$q_1$ 遇 $1$ 左移回 $q_0$ $\\to$ 接受）',
                    input: '011',
                    steps: [
                      { state: 'q0', tapes: [{ cells: ['0', '1', '1', 'B', 'B'], head: 0 }], note: '初始格局 $q_0 011$' },
                      { state: 'q0', tapes: [{ cells: ['1', '1', '1', 'B', 'B'], head: 1 }], rule: '0 ; 1, R', note: '读 $0$ 写 $1$ 并右移，得格局 $1 q_0 11$' },
                      { state: 'q1', tapes: [{ cells: ['1', '0', '1', 'B', 'B'], head: 2 }], rule: '1 ; 0, R', note: '到达分叉点 $10 q_1 1$' },
                      { state: 'q0', tapes: [{ cells: ['1', '0', '1', 'B', 'B'], head: 1 }], rule: '1 ; 1, L', note: '分支 2：左移退回 $q_0$ 指向 $0$，得 $1 q_0 01$' },
                      { state: 'q0', tapes: [{ cells: ['1', '1', '1', 'B', 'B'], head: 2 }], rule: '0 ; 1, R', note: '将 $0$ 改回 $1$ 并右移至末位 $1$，得 $11 q_0 1$' },
                      { state: 'q1', tapes: [{ cells: ['1', '1', '0', 'B', 'B'], head: 3 }], rule: '1 ; 0, R', note: '末位 $1$ 改 $0$ 入 $q_1$，头已指向 $B$，得 $110 q_1 B$' },
                      { state: 'q2', tapes: [{ cells: ['1', '1', '0', 'B', 'B'], head: 4 }], rule: 'B ; B, R', note: '读 $B$ 右移进入终态 $q_2$，得 $110 B q_2 B$（接受！）', status: 'accept' },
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
    id: 'hw13-2',
    hwNumber: 13,
    hwTitle: '第十三次作业 · 非确定图灵机、多带图灵机、计数器机与编码',
    numberLabel: '第 2 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '设计 $2$ 带可停止图灵机接受 $\\{w \\mid n_0(w) = n_1(w)\\}$',
    tags: ['图灵机与计数器机', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '$\\Sigma = \\{0, 1\\}$。请设计一个 $2$ 带的、可带停止功能的图灵机，接受语言 $L = \\{w \\mid n_0(w) = n_1(w)\\}$，并用自然语言解释每个状态的直观目的。',
      },
    ],
    strategy:
      '把第 $2$ 条带当成**有符号一元计数栈**：若已读前缀 $0$ 多就放一串 $0$，$1$ 多就放一串 $1$，相等就全空（$B$），且让带 2 读写头**始终停在最右端有效字符上**（空时停在 $B$）。同类加 $1$、异类擦除抵消，扫完带 1 看带 2 是否为 $B$ 即可在 $O(|w|)$ 步内必停机判定！',
    solution: [
      {
        label: '1. 状态直观目的与核心循环不变量（共 $5$ 状态，线性时间 $O(|w|)$ 必停机）',
        blocks: [
          {
            type: 'theorem',
            kind: '命题',
            title: '带 2 差值编码的循环不变量',
            body: '设带 1 已扫描的前缀为 $u$，记净盈余 $\\Delta(u) = n_0(u) - n_1(u)$。每当机器回到主态 $q_{\\text{scan}}$ 时，恒满足：\n1. 带 1 读写头恰好指向 $u$ 之后的下一个待读字符（若 $u = w$ 则指向空白 $B$）；\n2. 若 $\\Delta(u) > 0$，带 2 上恰好存有连续 $\\Delta(u)$ 个 $0$，读写头停在**最右端的 $0$**；\n3. 若 $\\Delta(u) < 0$，带 2 上恰好存有连续 $|\\Delta(u)|$ 个 $1$，读写头停在**最右端的 $1$**；\n4. 若 $\\Delta(u) = 0$，带 2 全为空白 $B$，读写头停在空白格 $B$ 上。',
          },
          {
            type: 'list',
            items: [
              '**$q_{\\text{scan}}$（主扫描/平衡维护态，初态）**：同步读取带 1 下一输入符号与带 2 当前盈余符号；按“同号扩写、异号抵消”维护不变量。',
              '**$q_{w0}$ / $q_{w1}$（带 2 右扩写符号态）**：当带 2 原有盈余与新读字符同类（$|\\Delta|$ 需 $+1$）时，带 2 先右移 $1$ 格到空白处，由 $q_{w0}$/$q_{w1}$ 原地写下 $0$/$1$ 并立刻返回 $q_{\\text{scan}}$（带 1 原地不动 $S$，避免漏读字符）。',
              '**$q_{\\text{acc}}$（接受停机态）**：带 1 读毕遇 $B$ 且带 2 也为 $B$（即 $\\Delta(w) = 0$），停机接受。',
              '**$q_{\\text{rej}}$（拒绝停机态）**：带 1 读毕遇 $B$ 但带 2 仍为 $0$ 或 $1$（即 $\\Delta(w) \\neq 0$），停机拒绝。',
            ],
          },
          {
            type: 'prose',
            text: '**停机性保证**：每次从 $q_{\\text{scan}}$ 读到带 1 非空字符，带 1 读写头必严格右移 $1$ 格（至多中间经 $q_{w0}$ 或 $q_{w1}$ 多花 $1$ 步），因此对任意输入 $w$，总运行步数不超过 $2|w| + 1$，必定停机于 $q_{\\text{acc}}$ 或 $q_{\\text{rej}}$。',
          },
        ],
      },
      {
        label: '2. 完整转移函数 $\\delta(q, (a_1, a_2)) = (q\', (b_1/D_1, b_2/D_2))$',
        blocks: [
          {
            type: 'table',
            caption: '双向无穷 $2$ 带图灵机转移表（$x \\in \\{0, 1, B\\}$，$y \\in \\{0, 1\\}$）',
            headers: ['当前状态', '读取 $(a_1, a_2)$', '转移 $(q\',\\; b_1/D_1,\\; b_2/D_2)$', '操作含义与 $\\Delta$ 变化'],
            rows: [
              ['$q_{\\text{scan}}$', '$(0, B)$', '$(q_{\\text{scan}},\\; 0/R,\\; 0/S)$', '原平衡，$0$ 多 $1$ 个，带 2 原地写 $0$（$0 \\to +1$）'],
              ['$q_{\\text{scan}}$', '$(1, B)$', '$(q_{\\text{scan}},\\; 1/R,\\; 1/S)$', '原平衡，$1$ 多 $1$ 个，带 2 原地写 $1$（$0 \\to -1$）'],
              ['$q_{\\text{scan}}$', '$(0, 0)$', '$(q_{w0},\\; 0/R,\\; 0/R)$', '$0$ 再多 $1$ 个，带 2 右移准备扩写 $0$'],
              ['$q_{\\text{scan}}$', '$(1, 1)$', '$(q_{w1},\\; 1/R,\\; 1/R)$', '$1$ 再多 $1$ 个，带 2 右移准备扩写 $1$'],
              ['$q_{\\text{scan}}$', '$(0, 1)$', '$(q_{\\text{scan}},\\; 0/R,\\; B/L)$', '用 $0$ 抵消 $1$ 个 $1$，擦除并左移（$\\Delta$ 增 $1$）'],
              ['$q_{\\text{scan}}$', '$(1, 0)$', '$(q_{\\text{scan}},\\; 1/R,\\; B/L)$', '用 $1$ 抵消 $1$ 个 $0$，擦除并左移（$\\Delta$ 减 $1$）'],
              ['$q_{\\text{scan}}$', '$(B, B)$', '$(q_{\\text{acc}},\\; B/S,\\; B/S)$', '读毕且 $\\Delta(w) = 0$ $\\implies$ 接受停机'],
              ['$q_{\\text{scan}}$', '$(B, y)$', '$(q_{\\text{rej}},\\; B/S,\\; y/S)$', '读毕但 $\\Delta(w) \\neq 0$ $\\implies$ 拒绝停机'],
              ['$q_{w0}$', '$(x, B)$', '$(q_{\\text{scan}},\\; x/S,\\; 0/S)$', '带 2 写 $0$（$\\Delta$ 增 $1$），带 1 不动，返回主态'],
              ['$q_{w1}$', '$(x, B)$', '$(q_{\\text{scan}},\\; x/S,\\; 1/S)$', '带 2 写 $1$（$\\Delta$ 减 $1$），带 1 不动，返回主态'],
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'turing',
              data: {
                title: 'HW13 第 2 题：$2$ 带图灵机模拟接受串 $0011$ 与拒绝串 $001$',
                traces: [
                  {
                    label: '接受样例：$0011$（$\\to q_{\\text{acc}}$）',
                    input: '0011',
                    steps: [
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 0 }, { label: '带 2（差值）', cells: ['B', 'B', 'B', 'B'], head: 1 }], note: '初始平衡：$\\Delta = 0$，带 2 全空' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 1 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 1 }], rule: '(0, B) -> (0/R, 0/S)', note: '读第 $1$ 个 $0$，写首个盈余 $0$（$\\Delta = +1$）' },
                      { state: 'q_w0', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 2 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 2 }], rule: '(0, 0) -> (0/R, 0/R)', note: '读第 $2$ 个 $0$，带 2 右移准备扩写 $0$' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 2 }, { label: '带 2（差值）', cells: ['B', '0', '0', 'B'], head: 2 }], rule: '(1, B) -> (1/S, 0/S)', note: '带 2 写下第 $2$ 个 $0$（$\\Delta = +2$），带 1 保持指 $1$' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 3 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 1 }], rule: '(1, 0) -> (1/R, B/L)', note: '读第 $1$ 个 $1$ 擦除 $1$ 个 $0$（$\\Delta = +1$）' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 4 }, { label: '带 2（差值）', cells: ['B', 'B', 'B', 'B'], head: 0 }], rule: '(1, 0) -> (1/R, B/L)', note: '读第 $2$ 个 $1$ 抵消最后的 $0$，重回全空 $B$（$\\Delta = 0$）' },
                      { state: 'q_acc', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', '1', 'B'], head: 4 }, { label: '带 2（差值）', cells: ['B', 'B', 'B', 'B'], head: 0 }], rule: '(B, B) -> ACCEPT', note: '两带同时为 $B$（$\\Delta = 0$），进入 $q_{\\text{acc}}$ 接受停机！', status: 'accept' },
                    ],
                  },
                  {
                    label: '拒绝样例：$001$（$\\to q_{\\text{rej}}$）',
                    input: '001',
                    steps: [
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', 'B'], head: 0 }, { label: '带 2（差值）', cells: ['B', 'B', 'B', 'B'], head: 1 }], note: '初始平衡：$\\Delta = 0$，带 2 全空' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', 'B'], head: 1 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 1 }], rule: '(0, B) -> (0/R, 0/S)', note: '读第 $1$ 个 $0$，写首个盈余 $0$（$\\Delta = +1$）' },
                      { state: 'q_w0', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', 'B'], head: 2 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 2 }], rule: '(0, 0) -> (0/R, 0/R)', note: '读第 $2$ 个 $0$，带 2 右移一格准备扩写 $0$' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', 'B'], head: 2 }, { label: '带 2（差值）', cells: ['B', '0', '0', 'B'], head: 2 }], rule: '(1, B) -> (1/S, 0/S)', note: '带 2 写下第 $2$ 个 $0$（$\\Delta = +2$），带 1 保持指 $1$' },
                      { state: 'q_scan', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', 'B'], head: 3 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 1 }], rule: '(1, 0) -> (1/R, B/L)', note: '读入 $1$ 抵消 $1$ 个 $0$ 并左移，仍余 $1$ 个 $0$（$\\Delta = +1$）' },
                      { state: 'q_rej', tapes: [{ label: '带 1（输入）', cells: ['0', '0', '1', 'B'], head: 3 }, { label: '带 2（差值）', cells: ['B', '0', 'B', 'B'], head: 1 }], rule: '(B, 0) -> REJECT', note: '带 1 已读毕（遇 $B$）而带 2 仍见 $0$（$\\Delta = +1 \\neq 0$），进入 $q_{\\text{rej}}$ 拒绝停机！', status: 'reject' },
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
    id: 'hw13-3',
    hwNumber: 13,
    hwTitle: '第十三次作业 · 非确定图灵机、多带图灵机、计数器机与编码',
    numberLabel: '第 3 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '设计 $3$ 带图灵机模拟栈（压栈、弹栈输出、空栈报错 $q_e$ 与终态判空 $q_f$）',
    tags: ['图灵机与计数器机', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '用 $3$ 带图灵机实现栈：带 1 保存只读输入（$\\Sigma = \\{\\uparrow, a, b\\}$，$\\uparrow$ 为弹栈，$a, b$ 为压栈）；带 2 保存栈；带 3 为输出带（每次弹出必须顺序追加写在带 3）。对空栈执行 $\\uparrow$ 进入错误态 $q_e$ 停机；读完输入后若栈为空进入终态 $q_f$ 停机接受。',
      },
    ],
    strategy:
      '起手在带 2 第 $0$ 格放一个**栈底哨兵 $\\#$** 并右移 $1$ 格，保持读写头不变量：**主态 $q_{\\text{run}}$ 时，带 2 读写头永远停在栈顶上方的第一个空白格 $B$，带 3 读写头永远停在下一个空白输出格 $B$**！压栈原地写并右移；弹栈带 2 左移一步看栈顶（见 $\\#$ 立刻报 $q_e$，见 $a/b$ 擦成 $B$ 留在原地并追加输出到带 3）；输入毕左移验空（见 $\\#$ 进 $q_f$，见 $a/b$ 进 $q_r$）！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '状态集 $Q = \\{q_{\\text{init}}, q_{\\text{run}}, q_{\\text{pop}}, q_{\\text{chk}}, q_f, q_e, q_r\\}$，带字母表 $\\Gamma = \\{\\uparrow, a, b, \\#, B\\}$，终态 $F = \\{q_f\\}$。三个停机出口语义泾渭分明：\n- **$q_f$（接受停机）**：输入全部合法执行完毕，且最终栈为空；\n- **$q_e$（空栈报错停机）**：执行中对空栈收到 $\\uparrow$ 指令（栈下溢错误）；\n- **$q_r$（普通拒绝停机）**：输入全部合法执行完毕（未发生下溢），但最终栈仍非空。',
          },
          {
            type: 'table',
            caption: '$3$ 带栈模拟图灵机完整转移表（$x \\in \\{\\uparrow, a, b, B\\}$，$y \\in \\{a, b\\}$）',
            headers: ['状态', '读取 $(a_1, a_2, a_3)$', '转移 $(q\',\\; \\text{带1},\\; \\text{带2},\\; \\text{带3})$', '语义说明'],
            rows: [
              ['$q_{\\text{init}}$', '$(x, B, B)$', '$(q_{\\text{run}},\\; x/S,\\; \\#/R,\\; B/S)$', '带 2 写入栈底哨兵 $\\#$ 并右移至首空位'],
              ['$q_{\\text{run}}$', '$(a, B, B)$', '$(q_{\\text{run}},\\; a/R,\\; a/R,\\; B/S)$', '压入 $a$，带 1、带 2 同步右移'],
              ['$q_{\\text{run}}$', '$(b, B, B)$', '$(q_{\\text{run}},\\; b/R,\\; b/R,\\; B/S)$', '压入 $b$，带 1、带 2 同步右移'],
              ['$q_{\\text{run}}$', '$(\\uparrow, B, B)$', '$(q_{\\text{pop}},\\; \\uparrow/R,\\; B/L,\\; B/S)$', '收到弹栈指令，带 2 左移定位栈顶'],
              ['$q_{\\text{pop}}$', '$(x, a, B)$', '$(q_{\\text{run}},\\; x/S,\\; B/S,\\; a/R)$', '弹出 $a$（擦空留原地）并追加写入带 3'],
              ['$q_{\\text{pop}}$', '$(x, b, B)$', '$(q_{\\text{run}},\\; x/S,\\; B/S,\\; b/R)$', '弹出 $b$（擦空留原地）并追加写入带 3'],
              ['$q_{\\text{pop}}$', '$(x, \\#, B)$', '$(q_e,\\; x/S,\\; \\#/S,\\; B/S)$', '空栈弹栈下溢！进入错误态 $q_e$ 停机'],
              ['$q_{\\text{run}}$', '$(B, B, B)$', '$(q_{\\text{chk}},\\; B/S,\\; B/L,\\; B/S)$', '输入读毕，带 2 左移检验栈是否已空'],
              ['$q_{\\text{chk}}$', '$(B, \\#, B)$', '$(q_f,\\; B/S,\\; \\#/S,\\; B/S)$', '见哨兵 $\\#$ 说明栈空 $\\implies$ 终态 $q_f$ 接受！'],
              ['$q_{\\text{chk}}$', '$(B, y, B)$', '$(q_r,\\; B/S,\\; y/S,\\; B/S)$', '栈仍残余 $y \\in \\{a, b\\}$ $\\implies$ 普通拒绝态 $q_r$ 停机'],
            ],
          },
          {
            type: 'visualizer',
            viz: {
              type: 'turing',
              data: {
                title: 'HW13 第 3 题：$3$ 带图灵机模拟栈的全部三种停机结局（$q_f$ / $q_e$ / $q_r$）',
                traces: [
                  {
                    label: '正常接受：$ab\\!\\uparrow\\uparrow$（输出 $ba \\to q_f$）',
                    input: 'ab↑↑',
                    steps: [
                      { state: 'q_init', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 0 }, { label: '带 2（栈）', cells: ['B', 'B', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['B', 'B', 'B'], head: 0 }], note: '准备在带 2 写入栈底哨兵 $\\#$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 0 }, { label: '带 2（栈）', cells: ['#', 'B', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['B', 'B', 'B'], head: 0 }], rule: 'T2: #/R', note: '哨兵 $\\#$ 就绪，带 2 头停在栈顶上方 $B$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 1 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['B', 'B', 'B'], head: 0 }], rule: 'push a', note: '压入 $a$，带 1、带 2 同步右移' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 2 }, { label: '带 2（栈）', cells: ['#', 'a', 'b', 'B'], head: 3 }, { label: '带 3（输出）', cells: ['B', 'B', 'B'], head: 0 }], rule: 'push b', note: '压入 $b$，当前栈为 $\\#ab$' },
                      { state: 'q_pop', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'a', 'b', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['B', 'B', 'B'], head: 0 }], rule: 'read ↑, T2 L', note: '读首个 $\\uparrow$，带 2 左移定位栈顶 $b$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['b', 'B', 'B'], head: 1 }], rule: 'pop b -> T3', note: '擦除栈顶 $b$ 并追加写至带 3' },
                      { state: 'q_pop', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 4 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['b', 'B', 'B'], head: 1 }], rule: 'read ↑, T2 L', note: '读第 $2$ 个 $\\uparrow$，带 2 左移定位栈顶 $a$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 4 }, { label: '带 2（栈）', cells: ['#', 'B', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['b', 'a', 'B'], head: 2 }], rule: 'pop a -> T3', note: '弹出 $a$ 写入带 3（已输出 $ba$），带 1 已指 $B$' },
                      { state: 'q_chk', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 4 }, { label: '带 2（栈）', cells: ['#', 'B', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['b', 'a', 'B'], head: 2 }], rule: 'EOF, T2 L', note: '输入读毕，带 2 左移检查栈顶' },
                      { state: 'q_f', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', '↑', 'B'], head: 4 }, { label: '带 2（栈）', cells: ['#', 'B', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['b', 'a', 'B'], head: 2 }], rule: '读 $\\# \\to q_f$', note: '见哨兵 $\\#$ 确认栈空，进终态 $q_f$ 接受！输出为 $ba$', status: 'accept' },
                    ],
                  },
                  {
                    label: '空栈报错：$a\\!\\uparrow\\uparrow$（下溢 $\\to q_e$）',
                    input: 'a↑↑',
                    steps: [
                      { state: 'q_init', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 0 }, { label: '带 2（栈）', cells: ['B', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], note: '准备初始化栈底哨兵 $\\#$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 0 }, { label: '带 2（栈）', cells: ['#', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'T2: #/R', note: '哨兵 $\\#$ 就绪' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 1 }, { label: '带 2（栈）', cells: ['#', 'a', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'push a', note: '压入 $a$' },
                      { state: 'q_pop', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 2 }, { label: '带 2（栈）', cells: ['#', 'a', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'read ↑, T2 L', note: '读第 $1$ 个 $\\uparrow$，左移定位栈顶 $a$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 2 }, { label: '带 2（栈）', cells: ['#', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['a', 'B'], head: 1 }], rule: 'pop a -> T3', note: '弹出 $a$ 写至带 3，此时栈已空' },
                      { state: 'q_pop', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['a', 'B'], head: 1 }], rule: 'read ↑, T2 L', note: '读第 $2$ 个 $\\uparrow$，带 2 左移撞上哨兵 $\\#$' },
                      { state: 'q_e', tapes: [{ label: '带 1（输入）', cells: ['a', '↑', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['a', 'B'], head: 1 }], rule: '读 $\\# \\to q_e$', note: '空栈执行 $\\uparrow$ 下溢，进入错误态 $q_e$ 停机！', status: 'reject' },
                    ],
                  },
                  {
                    label: '栈未空拒绝：$ab\\!\\uparrow$（残余 $a \\to q_r$）',
                    input: 'ab↑',
                    steps: [
                      { state: 'q_init', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 0 }, { label: '带 2（栈）', cells: ['B', 'B', 'B', 'B'], head: 0 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], note: '准备初始化栈底哨兵 $\\#$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 0 }, { label: '带 2（栈）', cells: ['#', 'B', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'T2: #/R', note: '哨兵 $\\#$ 就绪' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 1 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'push a', note: '压入 $a$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 2 }, { label: '带 2（栈）', cells: ['#', 'a', 'b', 'B'], head: 3 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'push b', note: '压入 $b$，栈为 $\\#ab$' },
                      { state: 'q_pop', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'a', 'b', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['B', 'B'], head: 0 }], rule: 'read ↑, T2 L', note: '读 $\\uparrow$，带 2 左移定位栈顶 $b$' },
                      { state: 'q_run', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 2 }, { label: '带 3（输出）', cells: ['b', 'B'], head: 1 }], rule: 'pop b -> T3', note: '弹出 $b$ 写至带 3，带 1 已指 $B$，但栈中仍有 $a$' },
                      { state: 'q_chk', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['b', 'B'], head: 1 }], rule: 'EOF, T2 L', note: '输入读毕，带 2 左移验空，发现栈顶为 $a \\neq \\#$' },
                      { state: 'q_r', tapes: [{ label: '带 1（输入）', cells: ['a', 'b', '↑', 'B'], head: 3 }, { label: '带 2（栈）', cells: ['#', 'a', 'B', 'B'], head: 1 }, { label: '带 3（输出）', cells: ['b', 'B'], head: 1 }], rule: '读 $a \\to q_r$', note: '输入毕但栈非空，进入普通拒绝态 $q_r$（非错误态 $q_e$）停机！', status: 'reject' },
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
    id: 'hw13-4',
    hwNumber: 13,
    hwTitle: '第十三次作业 · 非确定图灵机、多带图灵机、计数器机与编码',
    numberLabel: '第 4 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '构造单计数器机与双计数器机识别两类计数语言',
    tags: ['图灵机与计数器机', '自动机构造'],
    statement: [
      {
        type: 'prose',
        text: '构造接受下列语言 $L$ 的计数器机（Counter Machine）：\n(1) $L = \\{0^n 1^m \\mid m \\ge n \\ge 1\\}$，使用**一个**计数器；\n(2) $L = \\{a^i b^j c^k \\mid i = j \\lor i = k\\}$，使用**两个**计数器。',
      },
    ],
    strategy:
      '计数器机只能判定“计数器是否为 $0$”并执行 $+1 / -1 / 0$！\n- (1) 单计数器：读 $0$ 不断 $+1$（首 $0$ 强制保证 $n \\ge 1$），读 $1$ 不断 $-1$，归零后切入终态继续吸收多余的 $1$（满足 $m \\ge n$）！\n- (2) 双计数器：读 $a^i$ 时**同时**给 $C_1, C_2$ 都 $+1$（把 $i$ 存成两份备份！）；读 $b^j$ 扣减 $C_1$，若恰归零先入中转终态 $q_{\\text{eq}}$（再遇 $c$ 锁定 $i=j$ 全盘接收，若再遇 $b$ 则 $j>i$ 离开终态）；其余 $i \\neq j$ 情形全部用完好保留的备份 $C_2$ 与 $c^k$ 逐个抵消（同时单独分出 $i=0$ 态 $q_{b0}$ 处理纯 $b^+$ 边界）！',
    solution: [
      {
        label: '(1) $L = \\{0^n 1^m \\mid m \\ge n \\ge 1\\}$（$1$ 个计数器 $C_1$，全确定构造）',
        blocks: [
          {
            type: 'prose',
            text: '计数器 $C_1$ 初始为 $0$，状态集 $\\{q_0, q_1, q_2, q_3\\}$，终态 $F = \\{q_3\\}$。转移格式为 $(q, \\text{输入}, C_1 \\text{ 判零}) \\to (q\', \\Delta C_1)$（其中 $q_2$ 上 $C_1 > 0$ 与 $C_1 = 0$ 互斥，整机严格确定）：',
          },
          {
            type: 'table',
            headers: ['状态', '条件 $(\\text{输入}, C_1)$', '动作 $(q\', \\Delta C_1)$', '设计意图'],
            rows: [
              ['$\\to q_0$', '$(0,\\; C_1 = 0)$', '$(q_1, +1)$', '强制至少读取 $1$ 个 $0$（保证 $n \\ge 1$）'],
              ['$q_1$', '$(0,\\; C_1 > 0)$', '$(q_1, +1)$', '每读一个 $0$，计数器 $C_1$ 加 $1$'],
              ['$q_1$', '$(1,\\; C_1 > 0)$', '$(q_2, -1)$', '见首个 $1$ 切入递减态并抵消 $1$ 个 $0$'],
              ['$q_2$', '$(1,\\; C_1 > 0)$', '$(q_2, -1)$', '继续用 $1$ 抵消剩余的 $0$'],
              ['$q_2$', '$(\\varepsilon,\\; C_1 = 0)$', '$(q_3, 0)$', '$C_1$ 归零说明已读满 $n$ 个 $1$，进终态 $q_3$'],
              ['$* q_3$', '$(1,\\; C_1 = 0)$', '$(q_3, 0)$', '放行多余的 $1$（满足 $m \\ge n$），遇 $0$ 无转移即拒'],
            ],
          },
        ],
      },
      {
        label: '(2) $L = \\{a^i b^j c^k \\mid i = j \\lor i = k\\}$（$2$ 个计数器 $C_1, C_2$，全确定构造）',
        blocks: [
          {
            type: 'prose',
            text: '初态 $q_0$，终态集 $F = \\{q_0,\\; q_{b0},\\; q_{\\text{eq}},\\; q_{\\text{acc}\\_c},\\; q_{\\text{acc}\\_\\text{end}}\\}$。每个状态在给定 $(C_1 = 0?,\\; C_2 = 0?)$ 条件下，$\\varepsilon$-转移与读字符转移完全互斥，构成**严格确定性双计数器机**，且无缝覆盖 $i=0, j=0, k=0$ 全部边界：',
          },
          {
            type: 'table',
            caption: '严格确定性 $2$ 计数器机完整转移表（所有未列出的情形均停机拒绝）',
            headers: ['状态', '条件 $(\\text{输入}, C_1, C_2)$', '动作 $(q\', \\Delta C_1, \\Delta C_2)$', '设计意图'],
            rows: [
              ['$\\to * q_0$', '$(a,\\; C_1 = 0,\\; C_2 = 0)$', '$(q_a, +1, +1)$', '开始 $a^i$（$i \\ge 1$），同步给 $C_1, C_2$ 加 $1$（$q_0$ 本身接受 $\\varepsilon$）'],
              ['$\\to * q_0$', '$(b,\\; C_1 = 0,\\; C_2 = 0)$', '$(q_{b0}, 0, 0)$', '$i = 0, j \\ge 1$，须检 $k = 0$（纯 $b^+$）'],
              ['$\\to * q_0$', '$(c,\\; C_1 = 0,\\; C_2 = 0)$', '$(q_{\\text{acc}\\_c}, 0, 0)$', '$i = j = 0$ 已成立，吸收任意 $c^+$'],
              ['$q_a$', '$(a,\\; C_1 > 0,\\; C_2 > 0)$', '$(q_a, +1, +1)$', '把 $i$ 同时存入 $C_1, C_2$ 两份完整备份'],
              ['$q_a$', '$(b,\\; C_1 > 0,\\; C_2 > 0)$', '$(q_b, -1, 0)$', '进入 $b$ 段扣减 $C_1$，$C_2 = i$ 保持完好'],
              ['$q_a$', '$(c,\\; C_1 > 0,\\; C_2 > 0)$', '$(q_c, 0, -1)$', '$j = 0 < i$，跳过 $b$ 段直接用 $C_2$ 核对 $i = k$'],
              ['$q_b$', '$(b,\\; C_1 > 0,\\; \\text{任意})$', '$(q_b, -1, 0)$', '继续用 $b$ 扣减 $C_1$'],
              ['$q_b$', '$(c,\\; C_1 > 0,\\; C_2 > 0)$', '$(q_c, 0, -1)$', '$j < i$，放弃 $i = j$，转用 $C_2$ 匹配 $c^k$'],
              ['$q_b$', '$(\\varepsilon,\\; C_1 = 0,\\; \\text{任意})$', '$(q_{\\text{eq}}, 0, 0)$', '恰满足 $i = j$（与 $C_1 > 0$ 互斥）！切入暂定终态 $q_{\\text{eq}}$'],
              ['$* q_{\\text{eq}}$', '$(c,\\; \\text{任意},\\; \\text{任意})$', '$(q_{\\text{acc}\\_c}, 0, 0)$', '锁死 $i = j$ 且进入 $c$ 段，后续任意 $c^*$ 均接受'],
              ['$* q_{\\text{eq}}$', '$(b,\\; \\text{任意},\\; \\text{任意})$', '$(q_{b\\text{over}}, 0, 0)$', '又遇 $b$ 使 $j > i$！退出终态，改靠 $C_2$ 检 $i = k$'],
              ['$* q_{b0}$', '$(b,\\; C_1 = 0,\\; C_2 = 0)$', '$(q_{b0}, 0, 0)$', '纯 $b^j$（$i = k = 0$）保持接受；若遇 $c$ 则无转移立即拒绝！'],
              ['$q_{b\\text{over}}$', '$(b,\\; \\text{任意},\\; \\text{任意})$', '$(q_{b\\text{over}}, 0, 0)$', '吸收多余的 $b$，$C_2 = i > 0$ 纹丝不动'],
              ['$q_{b\\text{over}}$', '$(c,\\; \\text{任意},\\; C_2 > 0)$', '$(q_c, 0, -1)$', '进入 $c$ 段扣减 $C_2$ 核对 $i = k$'],
              ['$q_c$', '$(c,\\; \\text{任意},\\; C_2 > 0)$', '$(q_c, 0, -1)$', '逐个用 $c$ 扣减 $C_2$'],
              ['$q_c$', '$(\\varepsilon,\\; \\text{任意},\\; C_2 = 0)$', '$(q_{\\text{acc}\\_\\text{end}}, 0, 0)$', '恰满足 $i = k$（与 $C_2 > 0$ 互斥）！进无出边终态接受'],
              ['$* q_{\\text{acc}\\_c}$', '$(c,\\; \\text{任意},\\; \\text{任意})$', '$(q_{\\text{acc}\\_c}, 0, 0)$', '$i = j$ 已成立，任意多个 $c$ 均接受'],
            ],
          },
          {
            type: 'table',
            caption: '边界与分支全覆盖追踪校验表（格局写作 $(q, C_1, C_2)$）',
            headers: ['测试串 $w$', '指数 $(i, j, k)$', '完整执行轨迹 $(q, C_1, C_2)$', '停机判定'],
            rows: [
              [
                '`aabbccc`',
                '$(2, 2, 3)$（$i = j$）',
                '$(q_0, 0, 0) \\xrightarrow{aa} (q_a, 2, 2) \\xrightarrow{bb} (q_b, 0, 2) \\xrightarrow{\\varepsilon} (q_{\\text{eq}}, 0, 2) \\xrightarrow{ccc} (q_{\\text{acc}\\_c}, 0, 2)$',
                '**接受**（终态 $q_{\\text{acc}\\_c}$）',
              ],
              [
                '`aabcc`',
                '$(2, 1, 2)$（$i \\neq j,\\; i = k$）',
                '$(q_0, 0, 0) \\xrightarrow{aa} (q_a, 2, 2) \\xrightarrow{b} (q_b, 1, 2) \\xrightarrow{cc} (q_c, 1, 0) \\xrightarrow{\\varepsilon} (q_{\\text{acc}\\_\\text{end}}, 1, 0)$',
                '**接受**（终态 $q_{\\text{acc}\\_\\text{end}}$）',
              ],
              [
                '`bbb`',
                '$(0, 3, 0)$（边界 $i = k = 0$）',
                '$(q_0, 0, 0) \\xrightarrow{b} (q_{b0}, 0, 0) \\xrightarrow{bb} (q_{b0}, 0, 0)$',
                '**接受**（终态 $q_{b0}$）',
              ],
              [
                '`bbbccc`',
                '$(0, 3, 3)$（$i \\neq j$ 且 $i \\neq k$）',
                '$(q_0, 0, 0) \\xrightarrow{bbb} (q_{b0}, 0, 0)$，读入首个 $c$ 时无定义转移立即停机',
                '**拒绝**（未读完输入）',
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'hw13-5',
    hwNumber: 13,
    hwTitle: '第十三次作业 · 非确定图灵机、多带图灵机、计数器机与编码',
    numberLabel: '第 5 题',
    unit: 'unit3',
    lectureId: 'lec13',
    title: '图灵机输入串二进制编码：求第 $100$ 个输入串 $w_{100}$',
    tags: ['不可判定与归约'],
    statement: [
      {
        type: 'prose',
        text: '回忆图灵机与字符串编码的知识（第十三讲 PPT 第 99 页）。第 $100$ 个输入串是 ________。',
      },
    ],
    strategy:
      '牢记课件二进制串编号法则：**把整数 $j$ 写成二进制，抹去最左边的最高位 $1$，余下部分就是第 $j$ 个输入串 $w_j$**（前置的“虚拟 $1$”确保了前导 $0$ 不会被吞掉，使长度递增字典序与正整数 $\\mathbb{N}^+$ 构成一一双射）！',
    solution: [
      {
        blocks: [
          {
            type: 'prose',
            text: '按课件规定，任意二进制串 $w \\in \\{0, 1\\}^*$ 对应的正整数编号满足 $j = (1w)_2$。反向求解第 $100$ 个输入串 $w_{100}$：',
          },
          {
            type: 'math',
            latex: '100_{10} = 64 + 32 + 4 = 2^6 + 2^5 + 2^2 = (1\\mathbf{100100})_2 \\implies w_{100} = \\mathbf{100100}',
          },
          {
            type: 'table',
            caption: '二进制编号规则 $j = (1w_j)_2$ 典型对照表（强化前导 $0$ 与长度区间规律）',
            headers: ['编号 $j$', '$2$ 的幂次分解', '二进制 $(1w_j)_2$', '抹去最高位 $1$ 得 $w_j$', '串长 $|w_j| = \\lfloor \\log_2 j \\rfloor$'],
            rows: [
              ['$j = 1$', '$2^0$', '$(1)_2$', '$\\varepsilon$（空串）', '$0$'],
              ['$j = 2$', '$2^1$', '$(1\\mathbf{0})_2$', '$0$', '$1$'],
              ['$j = 3$', '$2^1 + 2^0$', '$(1\\mathbf{1})_2$', '$1$', '$1$'],
              ['$j = 4$', '$2^2$', '$(1\\mathbf{00})_2$', '$00$（保留前导 $0$！）', '$2$'],
              ['$j = 30$', '$16 + 8 + 4 + 2$', '$(1\\mathbf{1110})_2$', '$1110$（课堂测验例）', '$4$'],
              ['**$j = 100$**', '**$64 + 32 + 4$**', '**$(1\\mathbf{100100})_2$**', '**$100100$（本题答案）**', '**$6$**'],
            ],
          },
          {
            type: 'prose',
            text: '**速算验算技巧**：所有长度为 $k$ 的串恰好占据区间 $[2^k,\\; 2^{k+1} - 1]$。因为 $64 = 2^6 \\le 100 < 2^7 = 128$，故 $|w_{100}| = 6$，且 $100 - 64 = 36 = (100100)_2$ 恰为 $6$ 位。因此第 $100$ 个输入串是 **`100100`**。',
          },
        ],
      },
    ],
  },
]
