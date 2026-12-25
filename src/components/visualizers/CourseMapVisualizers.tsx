import React, { useState } from 'react'
import { MathText } from '../MathText'

interface HierarchyLayer {
  id: string
  name: string
  chomsky: string
  models: string
  memory: string
  examples: string
  nonExamples: string
  colorClass: string
  borderClass: string
}

const HIERARCHY_LAYERS: HierarchyLayer[] = [
  {
    id: 'reg',
    name: '正则语言 (Regular)',
    chomsky: 'Type 3',
    models: 'DFA ⇔ NFA ⇔ ε-NFA ⇔ 正则表示 (RE) ⇔ 右/左线性文法 (RG)',
    memory: '有限状态（无外部存储，不能任意计数）',
    examples: '$0^*1^*$, 含子串 $011$, 0的个数被5整除',
    nonExamples: '$\\{0^n1^n\\}$, 回文串 $\\{ww^R\\}$, 素数长 $\\{0^p\\}$',
    colorClass: 'bg-jade-soft/70 text-jade dark:bg-emerald-950/50 dark:text-emerald-300',
    borderClass: 'border-jade/50 dark:border-emerald-700',
  },
  {
    id: 'dcfl',
    name: '确定上下文无关语言 (DCFL)',
    chomsky: 'Type 2 (确定)',
    models: '终态型 DPDA（空栈型 DPDA ⇔ 终态型 DPDA + 前缀性质）',
    memory: '确定性单栈（LIFO），天然对应无二义 CFG（LR(k) 分析基础）',
    examples: '$\\{0^n1^n\\}$, $\\{wcw^R\\}$, $\\{0^n1^m0^n\\}$',
    nonExamples: '$\\{ww^R\\}$（需猜中点）, $\\{0^n1^n\\} \\cup \\{0^n1^{2n}\\}$',
    colorClass: 'bg-cobalt-soft/80 text-cobalt dark:bg-sky-950/50 dark:text-sky-300',
    borderClass: 'border-cobalt/50 dark:border-sky-700',
  },
  {
    id: 'cfl',
    name: '上下文无关语言 (CFL)',
    chomsky: 'Type 2',
    models: 'CFG ⇔ CNF ⇔ 终态型 PDA ⇔ 空栈型 PDA',
    memory: '非确定性单栈（可配对两段长度，无法同时匹配三段）',
    examples: '$\\{ww^R\\}$, $\\overline{\\{ww\\}}$, 合法括号/表达式/HTML',
    nonExamples: '$\\{a^nb^nc^n\\}$, $\\{ww\\}$, $\\{0^p \\mid p\\text{为素数}\\}$',
    colorClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
    borderClass: 'border-indigo-400/50 dark:border-indigo-700',
  },
  {
    id: 'rec',
    name: '递归语言 / 可判定语言 (REC)',
    chomsky: '可判定',
    models: '总停机图灵机（Decider），对输入 $w$ 必在有限步回答 Yes/No',
    memory: '无限读写纸带 + 保证停机',
    examples: '$\\{a^nb^nc^n\\}$, $\\{ww\\}$, 正则/CFL 的空性/成员判定',
    nonExamples: '通用语言 $L_u$, 停机问题 $L_H$, 非空性 $L_{ne}$',
    colorClass: 'bg-amberink-soft/80 text-amberink dark:bg-amber-950/45 dark:text-amber-300',
    borderClass: 'border-amberink/50 dark:border-amber-700',
  },
  {
    id: 're',
    name: '递归可枚举语言 / 半可判定 (RE)',
    chomsky: 'Type 0',
    models: '标准 TM ⇔ 多带 TM ⇔ NTM ⇔ 双栈机 ⇔ 双计数器机',
    memory: '无限读写纸带（接受必停机，拒绝可能死循环）',
    examples: '通用语言 $L_u$, 停机语言 $L_H$, $L_{ne}$, PCP',
    nonExamples: '对角化语言 $L_d$, 空语言判定 $L_e$, $\\overline{L_u}$',
    colorClass: 'bg-vermilion-soft/75 text-vermilion dark:bg-rose-950/45 dark:text-rose-300',
    borderClass: 'border-vermilion/50 dark:border-rose-700',
  },
]

export const ChomskyHierarchyViz: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('reg')
  const selected = HIERARCHY_LAYERS.find((l) => l.id === selectedId) ?? HIERARCHY_LAYERS[0]

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <span className="text-sm font-semibold text-ink dark:text-zinc-100">
          计算模型与语言谱系全景（点击任意层级查看等价模型与边界）
        </span>
      </div>

      <div className="grid gap-5 p-4 lg:grid-cols-[1.15fr_1fr]">
        {/* Nested concentric diagram */}
        <div className="flex items-center justify-center">
          <div className="w-full max-w-[460px]">
            <div
              onClick={() => setSelectedId('re')}
              className={`cursor-pointer rounded-2xl border-2 p-3 transition ${
                selectedId === 're'
                  ? 'border-vermilion bg-vermilion-soft/60 dark:bg-rose-950/40'
                  : 'border-zinc-200 bg-zinc-50/70 hover:border-vermilion/50 dark:border-zinc-800 dark:bg-zinc-900/40'
              }`}
            >
              <div className="mb-2 flex items-center justify-between text-xs font-semibold text-vermilion dark:text-rose-300">
                <span>RE · 递归可枚举（图灵机 / 双计数器机）</span>
                <span className="whitespace-nowrap opacity-85"><MathText text={'$L_u,\\; L_H$'} /></span>
              </div>

              <div
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedId('rec')
                }}
                className={`cursor-pointer rounded-xl border-2 p-3 transition ${
                  selectedId === 'rec'
                    ? 'border-amberink bg-amberink-soft/75 dark:bg-amber-950/40'
                    : 'border-zinc-200 bg-white/80 hover:border-amberink/50 dark:border-zinc-700 dark:bg-zinc-900/60'
                }`}
              >
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-amberink dark:text-amber-300">
                  <span>REC · 递归 / 可判定（必停机 TM）</span>
                  <span className="whitespace-nowrap opacity-85"><MathText text={'$a^n b^n c^n,\\; ww$'} /></span>
                </div>

                <div
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelectedId('cfl')
                  }}
                  className={`cursor-pointer rounded-xl border-2 p-3 transition ${
                    selectedId === 'cfl'
                      ? 'border-indigo-500 bg-indigo-50/90 dark:bg-indigo-950/45'
                      : 'border-zinc-200 bg-white/90 hover:border-indigo-400 dark:border-zinc-700 dark:bg-zinc-900/80'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    <span>CFL · 上下文无关（CFG ⇔ PDA）</span>
                    <span className="whitespace-nowrap opacity-85"><MathText text={'$ww^R$'} /></span>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedId('dcfl')
                    }}
                    className={`cursor-pointer rounded-xl border-2 p-3 transition ${
                      selectedId === 'dcfl'
                        ? 'border-cobalt bg-cobalt-soft/90 dark:bg-sky-950/50'
                        : 'border-zinc-200 bg-white hover:border-cobalt/50 dark:border-zinc-700 dark:bg-zinc-900'
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between text-xs font-semibold text-cobalt dark:text-sky-300">
                      <span>DCFL · 确定上下文无关（DPDA）</span>
                      <span className="whitespace-nowrap opacity-85"><MathText text={'$0^n 1^n$'} /></span>
                    </div>

                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedId('reg')
                      }}
                      className={`cursor-pointer rounded-lg border-2 px-3 py-2.5 transition ${
                        selectedId === 'reg'
                          ? 'border-jade bg-jade-soft dark:bg-emerald-950/55'
                          : 'border-zinc-200 bg-paper hover:border-jade/60 dark:border-zinc-700 dark:bg-zinc-950'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-jade dark:text-emerald-300">
                        <span>REG · 正则语言（DFA ⇔ NFA ⇔ RE ⇔ RG）</span>
                        <span className="whitespace-nowrap opacity-85"><MathText text={'$0^* 1^*$'} /></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-2 text-right text-[11px] text-zinc-500 dark:text-zinc-400">
                <MathText text={'层外（非 RE）：$L_d,\\; L_e,\\; \\overline{L_u}$'} />
              </div>
            </div>
          </div>
        </div>

        {/* Detail card */}
        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-paper/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-bold text-ink dark:text-white">{selected.name}</h4>
              <span className={`rounded px-2 py-0.5 font-mono text-xs font-semibold ${selected.colorClass}`}>
                {selected.chomsky}
              </span>
            </div>
            <div className="space-y-2.5 text-sm">
              <div>
                <div className="text-xs font-semibold text-ink-muted dark:text-zinc-400">等价表示模型</div>
                <div className="mt-0.5 font-medium text-ink dark:text-zinc-100">
                  <MathText text={selected.models} />
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-ink-muted dark:text-zinc-400">核心计算机制</div>
                <div className="mt-0.5 text-zinc-700 dark:text-zinc-300">
                  <MathText text={selected.memory} />
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-jade dark:text-emerald-400">典型属于该类</div>
                <div className="mt-0.5 text-zinc-700 dark:text-zinc-300">
                  <MathText text={selected.examples} />
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-vermilion dark:text-rose-400">典型跨越边界（不属于）</div>
                <div className="mt-0.5 text-zinc-700 dark:text-zinc-300">
                  <MathText text={selected.nonExamples} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface MatrixCell {
  ok: boolean | 'partial'
  short: string
  detail: string
}

const CLOSURE_ROWS: {
  op: string
  category: 'closure' | 'decision'
  cells: Record<'REG' | 'DCFL' | 'CFL' | 'REC' | 'RE', MatrixCell>
}[] = [
  {
    op: '并 $L_1 \\cup L_2$',
    category: 'closure',
    cells: {
      REG: { ok: true, short: '✓', detail: 'RE 直接写 $R_1+R_2$，或乘积 DFA 取终态并。' },
      DCFL: { ok: false, short: '✕', detail: '$\\{0^n1^n\\} \\cup \\{0^n1^{2n}\\}$ 不是 DCFL（无法在读 0 时确定按 1:1 还是 1:2 弹栈）。' },
      CFL: { ok: true, short: '✓', detail: 'CFG 新增 $S \\to S_1 \\mid S_2$。' },
      REC: { ok: true, short: '✓', detail: '先后模拟 $M_1, M_2$，任一接受则接受。' },
      RE: { ok: true, short: '✓', detail: '双带并行交错模拟 $M_1, M_2$，任一接受即停机接受。' },
    },
  },
  {
    op: '交 $L_1 \\cap L_2$',
    category: 'closure',
    cells: {
      REG: { ok: true, short: '✓', detail: 'DFA 乘积构造 $Q_1 \\times Q_2$，终态取 $F_1 \\times F_2$。' },
      DCFL: { ok: false, short: '✕', detail: '$\\{a^nb^nc^m\\} \\cap \\{a^mb^nc^n\\} = \\{a^nb^nc^n\\}$ 连 CFL 都不是。' },
      CFL: { ok: false, short: '✕', detail: '$\\{a^nb^nc^m\\} \\cap \\{a^mb^nc^n\\} = \\{a^nb^nc^n\\} \\notin \\text{CFL}$；但 **CFL ∩ REG 是 CFL**（PDA×DFA 乘积）！' },
      REC: { ok: true, short: '✓', detail: '依次运行 $M_1, M_2$，两者都接受才接受。' },
      RE: { ok: true, short: '✓', detail: '先模拟 $M_1$，若接受再模拟 $M_2$。' },
    },
  },
  {
    op: '补 $\\overline{L}$',
    category: 'closure',
    cells: {
      REG: { ok: true, short: '✓', detail: '完备 DFA 反转终态与非终态：$F\' = Q - F$。' },
      DCFL: { ok: true, short: '✓', detail: '终态型 DPDA 补全死状态并处理 $\\varepsilon$-循环后反转终态。' },
      CFL: { ok: false, short: '✕', detail: '若对补封闭，结合对并封闭将推出对交封闭，矛盾（例：$\\overline{\\{ww\\}}$ 是 CFL，但 $\\{ww\\}$ 不是）。' },
      REC: { ok: true, short: '✓', detail: '总停机 TM 交换接受/拒绝状态即可。' },
      RE: { ok: false, short: '✕', detail: '$L_u \\in \\text{RE}$，但 $\\overline{L_u} \\notin \\text{RE}$。定理：$L$ 与 $\\overline{L}$ 同属 RE $\\iff L \\in \\text{REC}$。' },
    },
  },
  {
    op: '连接 & 星闭包',
    category: 'closure',
    cells: {
      REG: { ok: true, short: '✓', detail: 'RE 定义本身就是并、连接、星闭包的闭包。' },
      DCFL: { ok: false, short: '✕', detail: '无非确定性猜测切分点的能力，故对连接与 $*$ 均不封闭。' },
      CFL: { ok: true, short: '✓', detail: '连接：$S \\to S_1 S_2$；闭包：$S \\to S_1 S \\mid \\varepsilon$。' },
      REC: { ok: true, short: '✓', detail: '枚举所有有限切分点，逐段调用判定器。' },
      RE: { ok: true, short: '✓', detail: '用 NTM 非确定猜测切分点并逐段模拟。' },
    },
  },
  {
    op: '与正则语言交 $L \\cap R$',
    category: 'closure',
    cells: {
      REG: { ok: true, short: '✓', detail: 'DFA 乘积构造。' },
      DCFL: { ok: true, short: '✓', detail: 'DPDA 与 DFA 做状态乘积，仍保持确定性。' },
      CFL: { ok: true, short: '✓', detail: 'PDA × DFA 乘积构造（仅需一个栈），证明非 CFL 的超级利器！' },
      REC: { ok: true, short: '✓', detail: 'REG ⊂ REC 且 REC 对交封闭。' },
      RE: { ok: true, short: '✓', detail: 'REG ⊂ RE 且 RE 对交封闭。' },
    },
  },
  {
    op: '成员判定 $w \\in L$?',
    category: 'decision',
    cells: {
      REG: { ok: true, short: '可判定', detail: 'DFA 线性扫描，$O(|w|)$。' },
      DCFL: { ok: true, short: '可判定', detail: 'DPDA 确定运行（无 $\\varepsilon$ 死循环），$O(|w|)$。' },
      CFL: { ok: true, short: '可判定', detail: '转为 CNF 后运行 **CYK 算法**，$O(|w|^3)$。' },
      REC: { ok: true, short: '可判定', detail: '按定义，存在必停机的判定 TM。' },
      RE: { ok: 'partial', short: '半可判定', detail: '即通用语言 $L_u$：若 $w \\in L$ 必停机接受，否则可能永不停机。' },
    },
  },
  {
    op: '空性判定 $L = \\emptyset$?',
    category: 'decision',
    cells: {
      REG: { ok: true, short: '可判定', detail: 'DFA 图上 BFS/DFS 判断初态能否到达终态。' },
      DCFL: { ok: true, short: '可判定', detail: '转为等价 CFG 检查开始符 $S$ 是否为生成符号。' },
      CFL: { ok: true, short: '可判定', detail: '自底向上求生成符号集，判断 $S$ 是否可生成终结串。' },
      REC: { ok: false, short: '不可判定', detail: '即使是必停机 TM 编码（或一般 TM），$L_e$ 均不可判定。' },
      RE: { ok: false, short: '非 RE', detail: '$L_{ne} \\in \\text{RE} \\setminus \\text{REC}$，$L_e = \\overline{L_{ne}} \\notin \\text{RE}$。' },
    },
  },
  {
    op: '等价性 $L_1 = L_2$?',
    category: 'decision',
    cells: {
      REG: { ok: true, short: '可判定', detail: '判定对称差 $(L_1 \\setminus L_2) \\cup (L_2 \\setminus L_1) = \\emptyset$，或对并图运行填表法。' },
      DCFL: { ok: true, short: '可判定', detail: 'Sénizergues 定理（1997）：DPDA 等价性可判定（极具难度）。' },
      CFL: { ok: false, short: '不可判定', detail: '可由 PCP 归约，甚至 $L(G) = \\Sigma^*$（满性）都不可判定。' },
      REC: { ok: false, short: '不可判定', detail: '由 Rice 定理直接得出不可判定。' },
      RE: { ok: false, short: '不可判定', detail: '连半可判定都不是（既非 RE 也非 co-RE）。' },
    },
  },
]

const COLS: ('REG' | 'DCFL' | 'CFL' | 'REC' | 'RE')[] = ['REG', 'DCFL', 'CFL', 'REC', 'RE']

export const ClosureMatrixViz: React.FC = () => {
  const [selected, setSelected] = useState<{ rowIdx: number; col: (typeof COLS)[number] }>({
    rowIdx: 1,
    col: 'CFL',
  })

  const activeRow = CLOSURE_ROWS[selected.rowIdx]
  const activeCell = activeRow.cells[selected.col]

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <span className="text-sm font-semibold text-ink dark:text-zinc-100">
          封闭性与判定性全对比矩阵（点击任意格子查看构造法或反例）
        </span>
      </div>

      <div className="overflow-x-auto p-4">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="border-b border-zinc-200 text-left dark:border-zinc-800">
              <th className="py-2 pr-3 font-semibold text-ink-muted dark:text-zinc-400">性质 / 运算</th>
              {COLS.map((c) => (
                <th key={c} className="px-2 py-2 text-center font-mono font-bold text-ink dark:text-zinc-200">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
            {CLOSURE_ROWS.map((row, rIdx) => (
              <tr key={row.op}>
                <td className="py-2 pr-3 font-medium text-ink dark:text-zinc-200">
                  <span className="mr-1.5 inline-block rounded bg-paper-subtle px-1.5 py-0.5 text-[10px] text-ink-muted dark:bg-zinc-800 dark:text-zinc-400">
                    {row.category === 'closure' ? '封闭' : '判定'}
                  </span>
                  <MathText text={row.op} />
                </td>
                {COLS.map((col) => {
                  const cell = row.cells[col]
                  const isSel = selected.rowIdx === rIdx && selected.col === col
                  return (
                    <td key={col} className="p-1 text-center">
                      <button
                        type="button"
                        onClick={() => setSelected({ rowIdx: rIdx, col })}
                        className={`w-full whitespace-nowrap rounded-md px-2 py-1.5 font-medium transition ${
                          isSel ? 'ring-2 ring-cobalt dark:ring-sky-400' : ''
                        } ${
                          cell.ok === true
                            ? 'bg-jade-soft/70 text-jade hover:bg-jade-soft dark:bg-emerald-950/45 dark:text-emerald-300'
                            : cell.ok === 'partial'
                            ? 'bg-amberink-soft/80 text-amberink hover:bg-amberink-soft dark:bg-amber-950/45 dark:text-amber-300'
                            : 'bg-vermilion-soft/65 text-vermilion hover:bg-vermilion-soft dark:bg-rose-950/45 dark:text-rose-300'
                        }`}
                      >
                        {cell.short}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-4 rounded-lg border border-cobalt/25 bg-cobalt-soft/35 px-4 py-3 text-sm dark:border-sky-800 dark:bg-sky-950/30">
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-cobalt dark:text-sky-300">
            <span>
              {selected.col} · <MathText text={activeRow.op} />
            </span>
            <span className="rounded bg-white px-2 py-0.5 dark:bg-zinc-900">
              {activeCell.short}
            </span>
          </div>
          <div className="text-zinc-700 dark:text-zinc-200">
            <MathText text={activeCell.detail} />
          </div>
        </div>
      </div>
    </div>
  )
}

const REDUCTION_STEPS = [
  {
    id: 'ld',
    name: '$L_d$（对角化语言）',
    status: '$L_d \\notin \\text{RE}$',
    formula: '$L_d = \\{ w_i \\mid w_i \\notin L(M_i) \\}$',
    idea: '把所有图灵机 $M_i$ 与所有输入串 $w_j$ 排成无穷真值表，沿主对角线取反。若 $L_d = L(M_k)$，考察 $(k,k)$ 格即得 $w_k \\in L(M_k) \\iff w_k \\notin L(M_k)$，矛盾！',
    bridge: '从“不存在任何识别机”出发，建立整座不可判定大厦的第一块基石。',
  },
  {
    id: 'lu',
    name: '$L_u$（通用语言）',
    status: '$\\text{RE} \\setminus \\text{REC}$',
    formula: '$L_u = \\{ \\langle M, w \\rangle \\mid w \\in L(M) \\}$',
    idea: '通用图灵机 $U$ 可直接模拟 $M(w)$，故 $L_u \\in \\text{RE}$。若 $L_u \\in \\text{REC}$，则其补 $\\overline{L_u} \\in \\text{REC}$，进而通过“查 $\\langle M_i, w_i \\rangle \\notin L_u$”即可判定 $L_d$，与 $L_d \\notin \\text{RE}$ 矛盾！',
    bridge: '规约方向：$L_d \\le_m \\overline{L_u}$，一举锁定停机/接受问题的不可判定性。',
  },
  {
    id: 'lne',
    name: '$L_{ne} / L_e$（非空与空语言）',
    status: '$L_{ne}\\in\\text{RE}\\setminus\\text{REC},\\; L_e\\notin\\text{RE}$',
    formula: '$L_{ne} = \\{ M \\mid L(M) \\neq \\emptyset \\},\\; L_e = \\{ M \\mid L(M) = \\emptyset \\}$',
    idea: '给定 $\\langle M, w \\rangle$，构造新机器 $M\'$：忽略自己的输入 $x$，直接模拟 $M$ 运行在 $w$ 上；若 $M$ 接受 $w$ 则 $M\'$ 接受 $x$。于是 $L(M\') = \\Sigma^* \\neq \\emptyset \\iff w \\in L(M)$。',
    bridge: '规约：$L_u \\le_m L_{ne}$。由于 $L_{ne}$ 可交错枚举并行模拟，故 $L_{ne} \\in \\text{RE} \\setminus \\text{REC}$，从而 $L_e \\notin \\text{RE}$。',
  },
  {
    id: 'rice',
    name: 'Rice 定理（语义性质总杀器）',
    status: '一切非平凡语义性质不可判定',
    formula: '$L_{\\mathcal{P}} = \\{ M \\mid L(M) \\in \\mathcal{P} \\}$',
    idea: '只要 $\\mathcal{P}$ 是关于 RE 语言（而非 TM 语法结构）的**非平凡**性质（既有满足的 RE 语言，也有不满足的），总可令 $L_0 \\in \\mathcal{P}$ 且 $\\emptyset \\notin \\mathcal{P}$（否则考虑补性质），构造 $M\'$：先模拟 $M(w)$，若接受再模拟 $M_{L_0}(x)$。于是 $L(M\') = L_0 \\iff w \\in L(M)$。',
    bridge: '秒杀技巧：凡是只依赖 $L(M)$ 的性质（如有限性、正则性、含全部回文串、是否接受 $\\varepsilon$），先检查平凡性，非平凡即由 Rice 定理直接不可判定！',
  },
  {
    id: 'pcp',
    name: 'PCP 与 CFG 不可判定',
    status: '不可判定',
    formula: '$L_u \\le \\text{MPCP} \\le \\text{PCP} \\le \\text{CFG 二义性}$',
    idea: '用多米诺骨牌把图灵机 $M$ 在 $w$ 上的合法计算历史（ID 序列 $\\#\\alpha_0\\#\\alpha_1\\#\\cdots$）编码为上下串匹配，证明 MPCP 与 PCP 不可判定；再把上下列表写成两个 CFG $G_A, G_B$，立刻推出 CFG 的二义性、$L(G_1)\\cap L(G_2)=\\emptyset$、$L(G)=\\Sigma^*$ 均不可判定。',
    bridge: '把图灵机的不可判定性跨越模型边界，一路传递到上下文无关文法！',
  },
]

export const ReductionChainViz: React.FC = () => {
  const [idx, setIdx] = useState(0)
  const cur = REDUCTION_STEPS[idx]

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <span className="text-sm font-semibold text-ink dark:text-zinc-100">
          不可判定性规约主链（点击任意节点查看构造映射与核心逻辑）
        </span>
      </div>

      <div className="p-4">
        <div className="flex flex-wrap items-center gap-2">
          {REDUCTION_STEPS.map((st, i) => (
            <React.Fragment key={st.id}>
              <button
                type="button"
                onClick={() => setIdx(i)}
                className={`rounded-lg border px-3 py-2 text-left transition ${
                  i === idx
                    ? 'border-vermilion bg-vermilion-soft text-vermilion shadow-sm dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                    : 'border-zinc-200 bg-paper text-zinc-700 hover:border-cobalt/50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                }`}
              >
                <div className="text-xs font-bold"><MathText text={st.name} /></div>
                <div className="mt-0.5 text-[10px] opacity-85"><MathText text={st.status} /></div>
              </button>
              {i < REDUCTION_STEPS.length - 1 && (
                <span className="font-mono text-sm font-bold text-zinc-400">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-zinc-200 bg-paper/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-ink dark:text-white">
              <MathText text={cur.name} />
            </span>
            <span className="rounded bg-white px-2.5 py-1 text-xs dark:bg-zinc-950">
              <MathText text={cur.formula} />
            </span>
          </div>
          <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
            <MathText text={cur.idea} />
          </p>
          <div className="mt-3 rounded-lg bg-cobalt-soft/50 px-3 py-2 text-xs text-cobalt dark:bg-sky-950/40 dark:text-sky-300">
            <strong>脉络定位：</strong>
            <MathText text={cur.bridge} />
          </div>
        </div>
      </div>
    </div>
  )
}
