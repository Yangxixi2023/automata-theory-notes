import React, { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw, StepBack, StepForward } from 'lucide-react'
import { PdaSpec, TmSpec } from '../../types'
import { MathText } from '../MathText'

export const PdaSimulatorViz: React.FC<{ spec: PdaSpec }> = ({ spec }) => {
  const [traceIdx, setTraceIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  const trace = spec.traces[traceIdx]
  const step = trace.steps[Math.min(stepIdx, trace.steps.length - 1)]

  useEffect(() => {
    setStepIdx(0)
    setPlaying(false)
  }, [traceIdx])

  useEffect(() => {
    if (!playing) return
    if (stepIdx >= trace.steps.length - 1) {
      setPlaying(false)
      return
    }
    const t = window.setTimeout(() => setStepIdx((s) => s + 1), 780)
    return () => window.clearTimeout(t)
  }, [playing, stepIdx, trace.steps.length])

  const consumedLen =
    trace.input.length - (step.remaining === 'ε' ? 0 : step.remaining.length)

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-cobalt/10 px-2 py-0.5 font-mono text-xs font-semibold text-cobalt dark:bg-sky-500/15 dark:text-sky-300">
            {spec.acceptanceMode === 'final-state' ? '终态型 PDA' : '空栈型 PDA'}
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {spec.traces.map((tr, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setTraceIdx(i)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                i === traceIdx
                  ? 'bg-cobalt text-white dark:bg-sky-600'
                  : 'bg-white text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              <MathText text={tr.label} />
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[1fr_1.15fr]">
        {/* Left: Visual State + Tape + Vertical Stack */}
        <div className="flex flex-col justify-between gap-4 rounded-lg border border-zinc-100 bg-paper/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
          {/* Input Tape */}
          <div>
            <div className="mb-1.5 text-xs font-medium text-ink-muted dark:text-zinc-400">
              输入带（已读 / 剩余）
            </div>
            <div className="flex flex-wrap items-center gap-1 font-mono">
              {trace.input.split('').map((ch, idx) => (
                <span
                  key={idx}
                  className={`inline-flex h-8 w-8 items-center justify-center rounded border text-sm font-semibold ${
                    idx < consumedLen
                      ? 'border-zinc-200 bg-zinc-100 text-zinc-400 line-through dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-600'
                      : idx === consumedLen
                      ? 'border-vermilion bg-vermilion-soft text-vermilion dark:border-orange-500 dark:bg-orange-950/60 dark:text-orange-300'
                      : 'border-zinc-300 bg-white text-ink dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100'
                  }`}
                >
                  {ch}
                </span>
              ))}
              {consumedLen >= trace.input.length && (
                <span className="ml-1 rounded bg-jade-soft px-2 py-1 text-xs font-semibold text-jade dark:bg-emerald-950/50 dark:text-emerald-300">
                  输入读毕 (ε)
                </span>
              )}
            </div>
          </div>

          {/* Control State & Stack */}
          <div className="grid grid-cols-2 items-end gap-4">
            <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
              <span className="text-[11px] text-ink-muted dark:text-zinc-400">当前控制器状态</span>
              <div
                className={`mt-2 flex h-14 w-14 items-center justify-center rounded-full border-2 font-mono text-base font-bold ${
                  step.isAccept
                    ? 'border-jade bg-jade-soft text-jade dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-cobalt bg-cobalt-soft text-cobalt dark:border-sky-400 dark:bg-sky-950/60 dark:text-sky-200'
                }`}
              >
                {step.state}
              </div>
              {step.rule && (
                <div className="mt-2 text-center font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
                  <MathText text={step.rule} />
                </div>
              )}
            </div>

            {/* Vertical Stack */}
            <div className="flex flex-col items-center">
              <span className="mb-1.5 text-[11px] text-ink-muted dark:text-zinc-400">
                下推栈（顶部在上方）
              </span>
              <div className="flex min-h-[136px] w-28 flex-col justify-end rounded-b-lg border-x-2 border-b-2 border-zinc-400 bg-white/80 p-1.5 dark:border-zinc-600 dark:bg-zinc-900/80">
                {step.stack.length === 0 ? (
                  <div className="py-5 text-center font-mono text-xs text-jade dark:text-emerald-400">
                    空栈 (ε)
                  </div>
                ) : (
                  step.stack.map((sym, idx) => (
                    <div
                      key={`${sym}-${idx}`}
                      className={`mt-1 rounded border py-1 text-center font-mono text-xs font-semibold ${
                        idx === 0
                          ? 'border-vermilion bg-vermilion-soft text-vermilion dark:border-orange-500 dark:bg-orange-950/60 dark:text-orange-300'
                          : 'border-zinc-200 bg-paper-subtle text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                      }`}
                    >
                      {sym}
                      {idx === 0 && (
                        <span className="ml-1 text-[9px] font-normal opacity-75">TOP</span>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between gap-2 border-t border-zinc-200/70 pt-3 dark:border-zinc-800">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStepIdx((s) => Math.max(0, s - 1))
                }}
                disabled={stepIdx === 0}
                className="rounded border border-zinc-200 bg-white p-1.5 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800"
              >
                <StepBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= trace.steps.length - 1) setStepIdx(0)
                  setPlaying((p) => !p)
                }}
                className="flex items-center gap-1 rounded bg-cobalt px-2.5 py-1.5 text-xs font-medium text-white dark:bg-sky-600"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? '暂停' : '单步动画'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStepIdx((s) => Math.min(trace.steps.length - 1, s + 1))
                }}
                disabled={stepIdx >= trace.steps.length - 1}
                className="rounded border border-zinc-200 bg-white p-1.5 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800"
              >
                <StepForward className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStepIdx(0)
                }}
                className="rounded border border-zinc-200 bg-white p-1.5 dark:border-zinc-700 dark:bg-zinc-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
            <span className="font-mono text-xs text-zinc-500">
              步 {stepIdx} / {trace.steps.length - 1}
            </span>
          </div>
        </div>

        {/* Right: ID Sequence */}
        <div className="flex flex-col rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-ink-muted dark:text-zinc-400">
              即时描述 (ID) 演化轨迹
            </span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                trace.accepted
                  ? 'bg-jade-soft text-jade dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              {trace.accepted ? '✓ 接受轨迹' : '停机 / 非接受分支'}
            </span>
          </div>

          <div className="max-h-64 space-y-1 overflow-y-auto font-mono text-xs">
            {trace.steps.map((st, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setPlaying(false)
                  setStepIdx(idx)
                }}
                className={`cursor-pointer rounded px-2.5 py-1.5 transition ${
                  idx === stepIdx
                    ? 'bg-cobalt-soft font-semibold text-cobalt dark:bg-sky-950/60 dark:text-sky-200'
                    : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900'
                }`}
              >
                <span>
                  {idx === 0 ? '  ' : '⊢ '}({st.state}, {st.remaining},{' '}
                  {st.stack.length > 0 ? st.stack.join('') : 'ε'})
                </span>
                {st.note && (
                  <span className="ml-2 font-sans text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
                    — <MathText text={st.note} />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export const TuringMachineViz: React.FC<{ spec: TmSpec }> = ({ spec }) => {
  const [traceIdx, setTraceIdx] = useState(0)
  const [stepIdx, setStepIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  const trace = spec.traces[traceIdx]
  const step = trace.steps[Math.min(stepIdx, trace.steps.length - 1)]

  useEffect(() => {
    setStepIdx(0)
    setPlaying(false)
  }, [traceIdx])

  useEffect(() => {
    if (!playing) return
    if (stepIdx >= trace.steps.length - 1) {
      setPlaying(false)
      return
    }
    const t = window.setTimeout(() => setStepIdx((s) => s + 1), 650)
    return () => window.clearTimeout(t)
  }, [playing, stepIdx, trace.steps.length])

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-amberink-soft px-2 py-0.5 font-mono text-xs font-semibold text-amberink dark:bg-amber-950/60 dark:text-amber-300">
            图灵机纸带模拟
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {spec.traces.map((tr, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setTraceIdx(i)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                i === traceIdx
                  ? 'bg-cobalt text-white dark:bg-sky-600'
                  : 'bg-white text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              <MathText text={tr.label} />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-4">
        {/* State & Rule header */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-paper-subtle/70 px-3.5 py-2.5 dark:bg-zinc-900/60">
          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 font-mono text-xs font-bold ${
                step.status === 'accept'
                  ? 'bg-jade text-white'
                  : step.status === 'reject'
                  ? 'bg-vermilion text-white'
                  : 'bg-cobalt text-white dark:bg-sky-600'
              }`}
            >
              状态：{step.state}
            </span>
            {step.rule && (
              <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                规则：<MathText text={step.rule} />
              </span>
            )}
          </div>
          {step.note && (
            <span className="text-xs text-ink-muted dark:text-zinc-400">
              <MathText text={step.note} />
            </span>
          )}
        </div>

        {/* Tapes */}
        <div className="space-y-3">
          {step.tapes.map((tape, tIdx) => (
            <div key={tIdx} className="overflow-x-auto pb-1">
              {tape.label && (
                <div className="mb-1 text-xs font-medium text-ink-muted dark:text-zinc-400">
                  {tape.label}
                </div>
              )}
              <div className="inline-flex items-center gap-0.5 rounded-lg border border-zinc-200 bg-paper p-1.5 font-mono dark:border-zinc-800 dark:bg-zinc-950">
                <span className="px-1.5 text-xs text-zinc-400">…</span>
                {tape.cells.map((cell, cIdx) => {
                  const isHead = cIdx === tape.head
                  return (
                    <div key={cIdx} className="flex flex-col items-center">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded border text-sm font-semibold transition ${
                          isHead
                            ? 'border-vermilion bg-vermilion-soft text-vermilion shadow-sm dark:border-orange-500 dark:bg-orange-950/60 dark:text-orange-300'
                            : cell === 'B' || cell === '␣'
                            ? 'border-zinc-200 bg-zinc-50 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-600'
                            : 'border-zinc-300 bg-white text-ink dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100'
                        }`}
                      >
                        {cell}
                      </div>
                      <span
                        className={`mt-0.5 text-[10px] leading-none ${
                          isHead ? 'text-vermilion dark:text-orange-400' : 'text-transparent'
                        }`}
                      >
                        ▲
                      </span>
                    </div>
                  )
                })}
                <span className="px-1.5 text-xs text-zinc-400">…</span>
              </div>
            </div>
          ))}
        </div>

        {/* Playback Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setPlaying(false)
                setStepIdx((s) => Math.max(0, s - 1))
              }}
              disabled={stepIdx === 0}
              className="rounded border border-zinc-200 bg-white p-1.5 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800"
            >
              <StepBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= trace.steps.length - 1) setStepIdx(0)
                setPlaying((p) => !p)
              }}
              className="flex items-center gap-1 rounded bg-cobalt px-2.5 py-1.5 text-xs font-medium text-white dark:bg-sky-600"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? '暂停' : '运行纸带'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false)
                setStepIdx((s) => Math.min(trace.steps.length - 1, s + 1))
              }}
              disabled={stepIdx >= trace.steps.length - 1}
              className="rounded border border-zinc-200 bg-white p-1.5 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800"
            >
              <StepForward className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false)
                setStepIdx(0)
              }}
              className="rounded border border-zinc-200 bg-white p-1.5 dark:border-zinc-700 dark:bg-zinc-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={Math.max(0, trace.steps.length - 1)}
              value={stepIdx}
              onChange={(e) => {
                setPlaying(false)
                setStepIdx(Number(e.target.value))
              }}
              className="w-32 accent-cobalt"
            />
            <span className="font-mono text-xs text-zinc-500">
              步 {stepIdx} / {trace.steps.length - 1}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
