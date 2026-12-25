import React, { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { EliminationSpec, SubsetSpec } from '../../types'
import { MathText } from '../MathText'
import { AutomatonGraph } from './AutomatonGraph'

export const SubsetConstructionViz: React.FC<{ spec: SubsetSpec }> = ({ spec }) => {
  const [step, setStep] = useState(0)
  const hasEps = spec.nfaTable.some((r) => r.epsilonClosure !== undefined)
  const visibleSteps = spec.steps.slice(0, step + 1)
  const current = spec.steps[step]

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-cobalt/10 px-2 py-0.5 font-mono text-xs font-semibold text-cobalt dark:bg-sky-500/15 dark:text-sky-300">
            子集构造法
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded border border-zinc-200 bg-white px-2 py-1 text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            <ChevronLeft className="inline h-3.5 w-3.5" /> 上一步
          </button>
          <span className="px-1.5 font-mono text-zinc-600 dark:text-zinc-400">
            {step + 1} / {spec.steps.length}
          </span>
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(spec.steps.length - 1, s + 1))}
            disabled={step === spec.steps.length - 1}
            className="rounded border border-zinc-200 bg-white px-2 py-1 text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          >
            下一步 <ChevronRight className="inline h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-2">
        {/* Original NFA Table */}
        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
            原 NFA 状态转移表
          </div>
          <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-paper-subtle text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                <tr>
                  <th className="px-3 py-2">状态</th>
                  {hasEps && <th className="px-3 py-2">ε-闭包</th>}
                  {spec.alphabet.map((a) => (
                    <th key={a} className="px-3 py-2">
                      {a}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {spec.nfaTable.map((row) => (
                  <tr key={row.state} className="bg-white dark:bg-[#151821]">
                    <td className="px-3 py-2 font-semibold text-ink dark:text-zinc-100">
                      {row.isStart ? '→ ' : ''}
                      {row.isAccept ? '* ' : ''}
                      {row.state}
                    </td>
                    {hasEps && (
                      <td className="px-3 py-2 text-cobalt dark:text-sky-300">
                        {row.epsilonClosure}
                      </td>
                    )}
                    {spec.alphabet.map((a) => (
                      <td key={a} className="px-3 py-2 text-zinc-700 dark:text-zinc-300">
                        {row.moves[a] ?? '∅'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Constructed DFA Table */}
        <div>
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
            构造中的 DFA 状态表（仅保留可达子集）
          </div>
          <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left font-mono text-xs">
              <thead className="bg-paper-subtle text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                <tr>
                  <th className="px-3 py-2">DFA 子集状态</th>
                  {spec.alphabet.map((a) => (
                    <th key={a} className="px-3 py-2">
                      {a}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {visibleSteps.map((st, i) => {
                  const isCur = i === step
                  return (
                    <tr
                      key={st.currentState}
                      onClick={() => setStep(i)}
                      className={`cursor-pointer transition ${
                        isCur
                          ? 'bg-cobalt-soft/80 dark:bg-sky-950/50'
                          : 'bg-white hover:bg-zinc-50 dark:bg-[#151821] dark:hover:bg-zinc-900/50'
                      }`}
                    >
                      <td className="px-3 py-2 font-semibold text-ink dark:text-zinc-100">
                        {i === 0 ? '→ ' : ''}
                        {st.isAccept ? '* ' : ''}
                        {st.currentState}
                      </td>
                      {spec.alphabet.map((a) => (
                        <td
                          key={a}
                          className={`px-3 py-2 ${
                            isCur && st.discovered.includes(st.transitions[a])
                              ? 'font-semibold text-vermilion dark:text-orange-300'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }`}
                        >
                          {st.transitions[a]}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {current && (
        <div className="border-t border-zinc-100 bg-paper-subtle/50 px-4 py-3 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/40 dark:text-zinc-300">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <span className="font-semibold text-cobalt dark:text-sky-300">
              <MathText text={current.title} />
            </span>
            {current.discovered.length > 0 && (
              <span className="rounded bg-vermilion-soft px-2 py-0.5 font-mono text-xs text-vermilion dark:bg-orange-950/60 dark:text-orange-300">
                新发现：{current.discovered.join(', ')}
              </span>
            )}
          </div>
          <MathText text={current.note} />
        </div>
      )}
    </div>
  )
}

export const StateEliminationViz: React.FC<{ spec: EliminationSpec }> = ({ spec }) => {
  const [step, setStep] = useState(0)
  const current = spec.steps[step]

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-vermilion-soft px-2 py-0.5 font-mono text-xs font-semibold text-vermilion dark:bg-orange-950/60 dark:text-orange-300">
            状态消去法
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          {spec.steps.map((st, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`rounded-md px-2.5 py-1 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                i === step
                  ? 'bg-cobalt !text-white dark:bg-sky-600'
                  : 'bg-white !text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:!text-zinc-300'
              }`}
            >
              {i + 1}. {st.eliminated ? <MathText text={`消 ${st.eliminated}`} /> : <MathText text={st.title} />}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-paper-subtle/70 px-3.5 py-2.5 text-sm dark:bg-zinc-900/60">
          <div className="text-zinc-800 dark:text-zinc-200">
            <strong className="mr-2 text-cobalt dark:text-sky-300">
              <MathText text={current.title} />
            </strong>
            <MathText text={current.note} />
          </div>
          {current.formula && (
            <div className="rounded bg-white px-2.5 py-1 text-xs dark:bg-zinc-950">
              <MathText text={current.formula} />
            </div>
          )}
        </div>
        <AutomatonGraph spec={{ ...current.graph, interactive: false }} compact />
      </div>
    </div>
  )
}
