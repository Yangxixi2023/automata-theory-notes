import React, { useMemo, useState } from 'react'
import { MinimizationCell, MinimizationSpec, PumpingSpec } from '../../types'
import { MathFormula, MathText } from '../MathText'
import { AutomatonGraph } from './AutomatonGraph'

export const MinimizationTableViz: React.FC<{ spec: MinimizationSpec }> = ({ spec }) => {
  const [roundIdx, setRoundIdx] = useState(spec.rounds.length - 1)
  const [selectedPair, setSelectedPair] = useState<string | null>(null)

  const cellMap = useMemo(() => {
    const map = new Map<string, MinimizationCell>()
    for (let r = 0; r <= roundIdx; r++) {
      for (const cell of spec.rounds[r].marked) {
        map.set(`${cell.row}|${cell.col}`, cell)
        map.set(`${cell.col}|${cell.row}`, cell)
      }
    }
    return map
  }, [spec.rounds, roundIdx])

  const currentRound = spec.rounds[roundIdx]
  const activeCell = selectedPair ? cellMap.get(selectedPair) : undefined

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-jade-soft px-2 py-0.5 font-mono text-xs font-semibold text-jade dark:bg-emerald-950/60 dark:text-emerald-300">
            填表法最小化
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {spec.rounds.map((rd, idx) => (
            <button
              key={rd.round}
              type="button"
              onClick={() => {
                setRoundIdx(idx)
                setSelectedPair(null)
              }}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                idx === roundIdx
                  ? 'bg-cobalt text-white dark:bg-sky-600'
                  : 'bg-white text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              <MathText text={rd.label} />
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 p-4 lg:grid-cols-[1.2fr_1fr]">
        {/* Lower triangular table */}
        <div className="overflow-x-auto">
          <table className="border-collapse font-mono text-xs">
            <tbody>
              {spec.states.slice(1).map((rowState, rIdx) => (
                <tr key={rowState}>
                  <th className="pr-2.5 text-right font-semibold text-ink dark:text-zinc-200">
                    {spec.acceptStates.includes(rowState) ? `*${rowState}` : rowState}
                  </th>
                  {spec.states.slice(0, rIdx + 1).map((colState) => {
                    const key = `${rowState}|${colState}`
                    const cell = cellMap.get(key)
                    const isNew = cell && cell.round === currentRound.round
                    const isSel = selectedPair === key
                    return (
                      <td
                        key={colState}
                        onClick={() => setSelectedPair(key)}
                        className={`h-9 w-9 cursor-pointer border border-zinc-200 text-center font-semibold transition dark:border-zinc-700 ${
                          isSel ? 'ring-2 ring-inset ring-cobalt dark:ring-sky-400' : ''
                        } ${
                          cell
                            ? isNew
                              ? 'bg-vermilion-soft text-vermilion dark:bg-rose-950/60 dark:text-rose-300'
                              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                            : 'bg-jade-soft/50 text-jade dark:bg-emerald-950/30 dark:text-emerald-300'
                        }`}
                        title={cell ? cell.reason.replace(/\$/g, '') : `${rowState} ≡ ${colState}（尚未区分）`}
                      >
                        {cell ? (cell.round === 0 ? '×₀' : `×${cell.round}`) : '≡'}
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr>
                <td />
                {spec.states.slice(0, -1).map((colState) => (
                  <th
                    key={colState}
                    className="pt-2 text-center font-semibold text-ink dark:text-zinc-200"
                  >
                    {spec.acceptStates.includes(colState) ? `*${colState}` : colState}
                  </th>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Step explanation & Equivalence classes */}
        <div className="space-y-3 text-sm">
          <div className="rounded-lg bg-paper-subtle/70 p-3 dark:bg-zinc-900/60">
            <div className="mb-1 text-xs font-semibold text-cobalt dark:text-sky-300">
              当前轮次：<MathText text={currentRound.label} />
            </div>
            <MathText text={currentRound.description} className="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300" />
          </div>

          {selectedPair && (
            <div className="rounded-lg border border-cobalt/30 bg-cobalt-soft/40 p-3 text-xs dark:border-sky-800 dark:bg-sky-950/30">
              <div className="font-mono font-semibold text-cobalt dark:text-sky-300">
                状态对 ({selectedPair.replace('|', ', ')})
              </div>
              <div className="mt-1 text-zinc-700 dark:text-zinc-300">
                {activeCell ? (
                  <MathText text={activeCell.reason} />
                ) : (
                  '在本轮结束后仍未标记，说明两状态等价，可合并入同一等价类。'
                )}
              </div>
            </div>
          )}

          {roundIdx === spec.rounds.length - 1 && (
            <div className="rounded-lg border border-jade/30 bg-jade-soft/40 p-3 dark:border-emerald-800 dark:bg-emerald-950/30">
              <div className="mb-1.5 text-xs font-semibold text-jade dark:text-emerald-300">
                合并等价状态得到最小 DFA
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                {spec.equivalenceClasses.map((ec) => (
                  <span
                    key={ec.name}
                    className="rounded border border-jade/30 bg-white px-2 py-0.5 text-zinc-800 dark:border-emerald-700 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    {ec.isStart ? '→' : ''}
                    {ec.isAccept ? '*' : ''}
                    {ec.name} = {`{${ec.members.join(', ')}}`}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {roundIdx === spec.rounds.length - 1 && spec.minimizedGraph && (
        <div className="border-t border-zinc-100 px-4 pb-3 pt-1 dark:border-zinc-800">
          <AutomatonGraph spec={spec.minimizedGraph} compact />
        </div>
      )}
    </div>
  )
}

const ROLE_STYLES: Record<string, string> = {
  x: 'border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
  u: 'border-zinc-300 bg-zinc-100 text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200',
  y: 'border-vermilion bg-vermilion-soft text-vermilion font-semibold dark:border-orange-500 dark:bg-orange-950/60 dark:text-orange-300',
  v: 'border-vermilion bg-vermilion-soft text-vermilion font-semibold dark:border-orange-500 dark:bg-orange-950/60 dark:text-orange-300',
  z: 'border-cobalt/40 bg-cobalt-soft/60 text-cobalt dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
  w: 'border-cobalt/40 bg-cobalt-soft/60 text-cobalt dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300',
}

export const PumpingGameViz: React.FC<{ spec: PumpingSpec }> = ({ spec }) => {
  const [caseIdx, setCaseIdx] = useState(0)
  const active = spec.cases[caseIdx]

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-vermilion-soft px-2 py-0.5 font-mono text-xs font-semibold text-vermilion dark:bg-orange-950/60 dark:text-orange-300">
            {spec.mode === 'regular' ? '正则泵引理博弈' : 'CFL 泵引理博弈'}
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>
        <div className="text-xs text-ink-muted dark:text-zinc-400">
          <MathFormula latex={spec.languageLatex} />
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* Step 1-2 setup */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-paper-subtle/70 p-3 dark:bg-zinc-900/60">
            <div className="text-xs font-semibold text-cobalt dark:text-sky-300">
              <MathText text="① 对手给泵长度 $n$ → ② 我方精选构造串" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <MathFormula latex={spec.chosenStringLatex} />
              <span className="text-xs text-ink-muted dark:text-zinc-400">
                <MathText text={spec.chosenStringDesc} />
              </span>
            </div>
          </div>

          <div className="rounded-lg bg-paper-subtle/70 p-3 dark:bg-zinc-900/60">
            <div className="mb-1.5 text-xs font-semibold text-cobalt dark:text-sky-300">
              ③ 枚举对手所有合法切分情形
            </div>
            <div className="flex flex-wrap gap-1.5">
              {spec.cases.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCaseIdx(idx)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                    idx === caseIdx
                      ? 'bg-cobalt text-white dark:bg-sky-600'
                      : 'bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {c.label.includes('$') ? <MathText text={c.label} /> : c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual segment blocks */}
        <div className="rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
          <div className="mb-3 text-xs text-zinc-600 dark:text-zinc-400">
            <MathText text={active.splitDesc} />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {active.segments.map((seg, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {seg.role}
                </span>
                <div
                  className={`rounded-lg border px-3 py-1.5 text-sm ${
                    ROLE_STYLES[seg.role] ?? ROLE_STYLES.x
                  }`}
                >
                  <MathText text={seg.text} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg bg-vermilion-soft/60 px-3.5 py-2.5 text-sm dark:bg-rose-950/35">
            <span className="rounded bg-vermilion px-2 py-0.5 font-mono text-xs font-semibold text-white">
              ④ 泵取 i = {active.pumpI}
            </span>
            <span className="text-xs font-semibold text-ink dark:text-zinc-100">
              <MathText text={active.pumpedText} />
            </span>
            <span className="text-xs text-vermilion dark:text-rose-300">
              <MathText text={active.contradiction} />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
