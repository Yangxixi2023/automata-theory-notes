import React, { useEffect, useMemo, useState } from 'react'
import { Play, Pause, RotateCcw, StepBack, StepForward } from 'lucide-react'
import { AutomatonSpec } from '../../types'
import { MathText } from '../MathText'

const SUB_DIGITS: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
}

function prettyLabel(raw: string): string {
  // Format state labels like q0, s1, r2, a1, p0, qf -> q₀, s₁, ...
  if (/^[a-zA-Z]\d+$/.test(raw)) {
    return raw[0] + raw.slice(1).split('').map((d) => SUB_DIGITS[d] ?? d).join('')
  }
  return raw
}

interface Props {
  spec: AutomatonSpec
  compact?: boolean
}

const NODE_R = 23

function splitEdgeSymbols(label: string): string[] {
  return label
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function computeEpsilonClosure(spec: AutomatonSpec, startSet: Set<string>): Set<string> {
  const closure = new Set(startSet)
  const queue = Array.from(startSet)
  while (queue.length > 0) {
    const cur = queue.shift()!
    for (const e of spec.edges) {
      if (e.from !== cur) continue
      const syms = splitEdgeSymbols(e.label)
      if (syms.some((s) => s === 'ε' || s === 'eps' || s === 'λ')) {
        if (!closure.has(e.to)) {
          closure.add(e.to)
          queue.push(e.to)
        }
      }
    }
  }
  return closure
}

interface SimSnapshot {
  step: number
  states: string[]
  lastEdges: { from: string; to: string; label: string }[]
  outputs: string[]
}

function simulateInput(spec: AutomatonSpec, rawInput: string): SimSnapshot[] {
  const input = rawInput.replace(/\s+/g, '')
  const startNode = spec.nodes.find((n) => n.isStart)
  if (!startNode) return []

  const isEps = spec.kind === 'enfa' || spec.kind === 'nfa'
  const initSet = isEps
    ? computeEpsilonClosure(spec, new Set([startNode.id]))
    : new Set([startNode.id])

  const initOutputs: string[] = []
  if (spec.kind === 'moore' && startNode.output !== undefined) {
    initOutputs.push(startNode.output)
  }

  const snapshots: SimSnapshot[] = [
    {
      step: 0,
      states: Array.from(initSet),
      lastEdges: [],
      outputs: initOutputs,
    },
  ]

  let currentStates = initSet
  let outputs = [...initOutputs]

  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    const nextDirect = new Set<string>()
    const usedEdges: { from: string; to: string; label: string }[] = []

    for (const s of currentStates) {
      for (const e of spec.edges) {
        if (e.from !== s) continue
        const syms = splitEdgeSymbols(e.label)
        for (const sym of syms) {
          if (spec.kind === 'mealy') {
            const [inSym, outSym] = sym.split('/').map((x) => x.trim())
            if (inSym === ch) {
              nextDirect.add(e.to)
              usedEdges.push({ from: e.from, to: e.to, label: e.label })
              if (outSym !== undefined) outputs = [...outputs, outSym]
            }
          } else if (sym === ch) {
            nextDirect.add(e.to)
            usedEdges.push({ from: e.from, to: e.to, label: e.label })
          }
        }
      }
    }

    const nextClosed = isEps ? computeEpsilonClosure(spec, nextDirect) : nextDirect
    if (spec.kind === 'moore') {
      const targetId = Array.from(nextClosed)[0]
      const targetNode = spec.nodes.find((n) => n.id === targetId)
      if (targetNode?.output !== undefined) {
        outputs = [...outputs, targetNode.output]
      }
    }

    currentStates = nextClosed
    snapshots.push({
      step: i + 1,
      states: Array.from(currentStates),
      lastEdges: usedEdges,
      outputs,
    })
  }

  return snapshots
}

export const AutomatonGraph: React.FC<Props> = ({ spec, compact = false }) => {
  const [w, h] = spec.viewBox ?? [640, 260]
  const canSimulate = spec.interactive !== false && spec.alphabet.length > 0
  const [inputStr, setInputStr] = useState(spec.presets?.[0]?.input ?? '')
  const [stepIdx, setStepIdx] = useState(0)
  const [playing, setPlaying] = useState(false)

  const snapshots = useMemo(
    () => (canSimulate ? simulateInput(spec, inputStr) : []),
    [spec, inputStr, canSimulate]
  )

  useEffect(() => {
    setStepIdx(0)
    setPlaying(false)
  }, [inputStr, spec])

  useEffect(() => {
    if (!playing) return
    if (stepIdx >= snapshots.length - 1) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, snapshots.length - 1))
    }, 680)
    return () => window.clearTimeout(timer)
  }, [playing, stepIdx, snapshots.length])

  const currentSnap = canSimulate ? snapshots[Math.min(stepIdx, snapshots.length - 1)] : undefined
  const activeSet = new Set(currentSnap?.states ?? [])
  const activeEdgeKeys = new Set(
    (currentSnap?.lastEdges ?? []).map((e) => `${e.from}->${e.to}:${e.label}`)
  )

  const isFinished = canSimulate && stepIdx === snapshots.length - 1 && snapshots.length > 0
  const isAccepted =
    isFinished &&
    (currentSnap?.states ?? []).some((id) => spec.nodes.find((n) => n.id === id)?.isAccept)

  const nodeMap = useMemo(() => {
    const m = new Map<string, (typeof spec.nodes)[number]>()
    spec.nodes.forEach((n) => m.set(n.id, n))
    return m
  }, [spec.nodes])

  const reverseEdgeSet = useMemo(() => {
    const set = new Set<string>()
    spec.edges.forEach((e) => {
      if (e.from !== e.to) set.add(`${e.from}->${e.to}`)
    })
    return set
  }, [spec.edges])

  const markerId = useMemo(
    () => `arrow-${Math.random().toString(36).slice(2, 9)}`,
    []
  )

  const cleanedInput = inputStr.replace(/\s+/g, '')

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      {spec.title && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex items-center gap-2">
            <span className="rounded bg-cobalt/10 px-2 py-0.5 font-mono text-xs font-semibold uppercase tracking-wide text-cobalt dark:bg-sky-500/15 dark:text-sky-300">
              {spec.kind === 'enfa' ? 'ε-NFA' : spec.kind.toUpperCase()}
            </span>
            <span className="text-sm font-semibold text-ink dark:text-zinc-100">
              <MathText text={spec.title} />
            </span>
          </div>
          {canSimulate && isFinished && spec.kind !== 'moore' && spec.kind !== 'mealy' && (
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                isAccepted
                  ? 'bg-jade-soft text-jade dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-vermilion-soft text-vermilion dark:bg-rose-950/60 dark:text-rose-300'
              }`}
            >
              {isAccepted ? '✓ 接受 (Accept)' : '✕ 拒绝 (Reject)'}
            </span>
          )}
        </div>
      )}

      <div className={compact ? 'p-2' : 'p-3 sm:p-4'}>
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="mx-auto block h-auto w-full max-w-[760px] select-none overflow-visible"
        >
          <defs>
            <marker
              id={`${markerId}-default`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" className="fill-zinc-500 dark:fill-zinc-400" />
            </marker>
            <marker
              id={`${markerId}-active`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.2 L 9 5 L 0 8.8 z" className="fill-vermilion dark:fill-orange-400" />
            </marker>
          </defs>

          {/* Edges */}
          {spec.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from)
            const to = nodeMap.get(edge.to)
            if (!from || !to) return null

            const isActive = activeEdgeKeys.has(`${edge.from}->${edge.to}:${edge.label}`)
            const strokeClass = isActive
              ? 'stroke-vermilion dark:stroke-orange-400'
              : 'stroke-zinc-400 dark:stroke-zinc-500'
            const markerUrl = isActive ? `url(#${markerId}-active)` : `url(#${markerId}-default)`

            if (edge.from === edge.to) {
              const rawAngle = edge.loopAngle ?? -90
              const angleDeg = from.isStart && rawAngle === 180 ? -90 : rawAngle
              const rad = (angleDeg * Math.PI) / 180
              const spread = 0.44
              const rOuter = from.isAccept ? NODE_R + 3 : NODE_R
              const sx = from.x + Math.cos(rad - spread) * rOuter
              const sy = from.y + Math.sin(rad - spread) * rOuter
              const ex = from.x + Math.cos(rad + spread) * (rOuter + 2)
              const ey = from.y + Math.sin(rad + spread) * (rOuter + 2)
              const ctrlDist = NODE_R + 36
              const c1x = from.x + Math.cos(rad - 0.65) * ctrlDist
              const c1y = from.y + Math.sin(rad - 0.65) * ctrlDist
              const c2x = from.x + Math.cos(rad + 0.65) * ctrlDist
              const c2y = from.y + Math.sin(rad + 0.65) * ctrlDist
              const lx = from.x + Math.cos(rad) * (NODE_R + 39)
              const ly = from.y + Math.sin(rad) * (NODE_R + 39)

              return (
                <g key={idx}>
                  <path
                    d={`M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${ex} ${ey}`}
                    fill="none"
                    strokeWidth={isActive ? 2.5 : 1.7}
                    markerEnd={markerUrl}
                    className={`automaton-edge ${strokeClass}`}
                  />
                  <rect
                    x={lx - Math.max(12, edge.label.length * 4 + 5)}
                    y={ly - 10}
                    width={Math.max(24, edge.label.length * 8 + 10)}
                    height={19}
                    rx={4}
                    className="fill-white/95 dark:fill-[#151821]/95"
                  />
                  <text
                    x={lx}
                    y={ly + 3.5}
                    textAnchor="middle"
                    className={`font-mono text-[12px] font-medium ${
                      isActive
                        ? 'fill-vermilion font-semibold dark:fill-orange-300'
                        : 'fill-zinc-700 dark:fill-zinc-200'
                    }`}
                  >
                    {edge.label}
                  </text>
                </g>
              )
            }

            const dx = to.x - from.x
            const dy = to.y - from.y
            const dist = Math.hypot(dx, dy) || 1
            const ux = dx / dist
            const uy = dy / dist
            const nx = -uy
            const ny = ux

            const hasReverse = reverseEdgeSet.has(`${edge.to}->${edge.from}`)
            const curve = edge.curve !== undefined ? edge.curve : hasReverse ? 24 : 0

            const startR = from.isAccept ? NODE_R + 2 : NODE_R
            const endR = to.isAccept ? NODE_R + 4 : NODE_R + 2

            const mx = (from.x + to.x) / 2 + nx * curve
            const my = (from.y + to.y) / 2 + ny * curve

            const d1x = mx - from.x
            const d1y = my - from.y
            const len1 = Math.hypot(d1x, d1y) || 1
            const sx = from.x + (d1x / len1) * startR
            const sy = from.y + (d1y / len1) * startR

            const d2x = to.x - mx
            const d2y = to.y - my
            const len2 = Math.hypot(d2x, d2y) || 1
            const ex = to.x - (d2x / len2) * endR
            const ey = to.y - (d2y / len2) * endR

            // Label point at t=0.5 of quadratic Bezier + slight perpendicular offset
            const qx = 0.25 * sx + 0.5 * mx + 0.25 * ex
            const qy = 0.25 * sy + 0.5 * my + 0.25 * ey
            const labelOffset = curve === 0 ? -11 : curve > 0 ? 12 : -12
            const lx = qx + nx * labelOffset
            const ly = qy + ny * labelOffset

            const pathD =
              curve === 0
                ? `M ${sx} ${sy} L ${ex} ${ey}`
                : `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`

            return (
              <g key={idx}>
                <path
                  d={pathD}
                  fill="none"
                  strokeWidth={isActive ? 2.5 : 1.7}
                  markerEnd={markerUrl}
                  className={`automaton-edge ${strokeClass}`}
                />
                <rect
                  x={lx - Math.max(12, edge.label.length * 4 + 5)}
                  y={ly - 10}
                  width={Math.max(24, edge.label.length * 8 + 10)}
                  height={19}
                  rx={4}
                  className="fill-white/95 dark:fill-[#151821]/95"
                />
                <text
                  x={lx}
                  y={ly + 3.5}
                  textAnchor="middle"
                  className={`font-mono text-[12px] font-medium ${
                    isActive
                      ? 'fill-vermilion font-semibold dark:fill-orange-300'
                      : 'fill-zinc-700 dark:fill-zinc-200'
                  }`}
                >
                  {edge.label}
                </text>
              </g>
            )
          })}

          {/* Nodes */}
          {spec.nodes.map((node) => {
            const isActive = activeSet.has(node.id)
            const fillClass = isActive
              ? node.isAccept && isFinished
                ? 'fill-jade-soft stroke-jade dark:fill-emerald-950 dark:stroke-emerald-400'
                : 'fill-cobalt-soft stroke-cobalt dark:fill-sky-950 dark:stroke-sky-400'
              : 'fill-white stroke-zinc-700 dark:fill-zinc-900 dark:stroke-zinc-300'

            return (
              <g key={node.id}>
                {node.isStart && (
                  <path
                    d={`M ${node.x - NODE_R - 26} ${node.y} L ${node.x - NODE_R - 4} ${node.y}`}
                    strokeWidth="2"
                    markerEnd={`url(#${markerId}-default)`}
                    className="stroke-zinc-600 dark:stroke-zinc-300"
                  />
                )}
                {node.isAccept && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={NODE_R + 4}
                    fill="none"
                    strokeWidth={isActive ? 2.2 : 1.5}
                    className={
                      isActive
                        ? 'stroke-jade dark:stroke-emerald-400'
                        : 'stroke-zinc-700 dark:stroke-zinc-300'
                    }
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={NODE_R}
                  strokeWidth={isActive ? 2.6 : 1.8}
                  className={`automaton-node ${fillClass}`}
                />
                <text
                  x={node.x}
                  y={node.output !== undefined ? node.y - 1 : node.y + 4.5}
                  textAnchor="middle"
                  className={`font-mono text-[13px] font-semibold ${
                    isActive
                      ? 'fill-cobalt dark:fill-sky-200'
                      : 'fill-zinc-900 dark:fill-zinc-100'
                  }`}
                >
                  {prettyLabel(node.label)}
                </text>
                {node.output !== undefined && (
                  <text
                    x={node.x}
                    y={node.y + 13}
                    textAnchor="middle"
                    className="font-mono text-[10.5px] font-medium fill-jade dark:fill-emerald-300"
                  >
                    /{node.output}
                  </text>
                )}
                {node.caption && (
                  <text
                    x={node.x}
                    y={node.y + NODE_R + 18}
                    textAnchor="middle"
                    className="fill-zinc-500 text-[11px] dark:fill-zinc-400"
                  >
                    {node.caption}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {canSimulate && (
        <div className="border-t border-zinc-100 bg-paper-subtle/60 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-ink-muted dark:text-zinc-400">输入串</span>
              <input
                type="text"
                value={inputStr}
                onChange={(e) => setInputStr(e.target.value)}
                placeholder="ε (空串)"
                className="w-32 rounded-md border border-zinc-300 bg-white px-2.5 py-1 font-mono text-xs text-ink focus:border-cobalt focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            {spec.presets && spec.presets.length > 0 && (
              <div className="flex flex-wrap items-center gap-1">
                {spec.presets.map((p, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setInputStr(p.input)}
                    className={`rounded-md border px-2 py-0.5 font-mono text-xs transition ${
                      inputStr === p.input
                        ? 'border-cobalt bg-cobalt text-white dark:border-sky-500 dark:bg-sky-600'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:border-cobalt/50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200'
                    }`}
                    title={p.note}
                  >
                    {p.input === '' ? 'ε' : p.input}
                  </button>
                ))}
              </div>
            )}

            <div className="ml-auto flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStepIdx((s) => Math.max(0, s - 1))
                }}
                disabled={stepIdx === 0}
                className="rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                title="上一步"
              >
                <StepBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  if (stepIdx >= snapshots.length - 1) setStepIdx(0)
                  setPlaying((p) => !p)
                }}
                className="flex items-center gap-1 rounded-md bg-cobalt px-2.5 py-1.5 text-xs font-medium text-white hover:bg-cobalt-light dark:bg-sky-600 dark:hover:bg-sky-500"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? '暂停' : '演示'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStepIdx((s) => Math.min(snapshots.length - 1, s + 1))
                }}
                disabled={stepIdx >= snapshots.length - 1}
                className="rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-700 hover:bg-zinc-50 disabled:opacity-40 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                title="下一步"
              >
                <StepForward className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false)
                  setStepIdx(0)
                }}
                className="rounded-md border border-zinc-200 bg-white p-1.5 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
                title="重置"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Tape & Active State Bar */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-ink-muted dark:text-zinc-400">进度：</span>
              <div className="flex items-center gap-0.5 font-mono">
                {cleanedInput.length === 0 ? (
                  <span className="rounded bg-cobalt-soft px-2 py-0.5 text-cobalt dark:bg-sky-900/40 dark:text-sky-300">
                    ε
                  </span>
                ) : (
                  cleanedInput.split('').map((ch, idx) => (
                    <span
                      key={idx}
                      className={`inline-flex h-6 w-6 items-center justify-center rounded border text-xs font-semibold ${
                        idx < stepIdx
                          ? 'border-cobalt/30 bg-cobalt-soft text-cobalt dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                          : idx === stepIdx
                          ? 'border-vermilion bg-vermilion-soft text-vermilion dark:border-orange-500 dark:bg-orange-950/60 dark:text-orange-300'
                          : 'border-zinc-200 bg-white text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400'
                      }`}
                    >
                      {ch}
                    </span>
                  ))
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono">
              <span className="text-zinc-600 dark:text-zinc-300">
                当前状态：
                <strong className="text-cobalt dark:text-sky-300">
                  {currentSnap && currentSnap.states.length > 0
                    ? `{${currentSnap.states
                        .map((id) => nodeMap.get(id)?.label ?? id)
                        .join(', ')}}`
                    : '∅ (死状态)'}
                </strong>
              </span>
              {(spec.kind === 'moore' || spec.kind === 'mealy') && currentSnap && (
                <span className="text-zinc-600 dark:text-zinc-300">
                  输出：
                  <strong className="text-jade dark:text-emerald-300">
                    {currentSnap.outputs.join('') || 'ε'}
                  </strong>
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
