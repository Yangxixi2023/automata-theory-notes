import React, { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CykSpec, ParseTreeNode, ParseTreeSpec } from '../../types'
import { MathFormula, MathText } from '../MathText'

interface LaidOutNode {
  id: string
  label: string
  isTerminal?: boolean
  x: number
  y: number
  children: LaidOutNode[]
}

function layoutTree(root: ParseTreeNode, xSpacing = 54, ySpacing = 58): {
  tree: LaidOutNode
  width: number
  height: number
} {
  let leafIndex = 0
  let maxDepth = 0

  function dfs(node: ParseTreeNode, depth: number): LaidOutNode {
    maxDepth = Math.max(maxDepth, depth)
    if (!node.children || node.children.length === 0) {
      const x = leafIndex * xSpacing + 40
      leafIndex += 1
      return {
        id: node.id,
        label: node.label,
        isTerminal: node.isTerminal ?? true,
        x,
        y: depth * ySpacing + 32,
        children: [],
      }
    }
    const laidChildren = node.children.map((c) => dfs(c, depth + 1))
    const avgX =
      (laidChildren[0].x + laidChildren[laidChildren.length - 1].x) / 2
    return {
      id: node.id,
      label: node.label,
      isTerminal: node.isTerminal ?? false,
      x: avgX,
      y: depth * ySpacing + 32,
      children: laidChildren,
    }
  }

  const tree = dfs(root, 0)
  return {
    tree,
    width: Math.max(320, leafIndex * xSpacing + 40),
    height: (maxDepth + 1) * ySpacing + 28,
  }
}

function flattenTree(node: LaidOutNode): {
  nodes: LaidOutNode[]
  edges: { from: LaidOutNode; to: LaidOutNode }[]
} {
  const nodes: LaidOutNode[] = [node]
  const edges: { from: LaidOutNode; to: LaidOutNode }[] = []
  for (const child of node.children) {
    edges.push({ from: node, to: child })
    const sub = flattenTree(child)
    nodes.push(...sub.nodes)
    edges.push(...sub.edges)
  }
  return { nodes, edges }
}

export const ParseTreeViz: React.FC<{ spec: ParseTreeSpec }> = ({ spec }) => {
  const [treeIdx, setTreeIdx] = useState(0)
  const [derivMode, setDerivMode] = useState<'leftmost' | 'rightmost'>('leftmost')
  const [step, setStep] = useState(0)

  const currentTree = spec.trees[treeIdx]
  const { tree, width, height } = useMemo(
    () => layoutTree(currentTree.root),
    [currentTree]
  )
  const { nodes, edges } = useMemo(() => flattenTree(tree), [tree])

  const steps =
    derivMode === 'leftmost'
      ? currentTree.leftmost ?? []
      : currentTree.rightmost ?? currentTree.leftmost ?? []

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-cobalt/10 px-2 py-0.5 font-mono text-xs font-semibold text-cobalt dark:bg-sky-500/15 dark:text-sky-300">
            语法分析树 & 推导
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>

        {spec.trees.length > 1 && (
          <div className="flex items-center gap-1">
            {spec.trees.map((t, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setTreeIdx(i)
                  setStep(0)
                }}
                className={`rounded-md px-2.5 py-1 text-xs font-medium transition ${
                  i === treeIdx
                    ? 'bg-vermilion text-white'
                    : 'bg-white text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {t.label.includes('$') ? <MathText text={t.label} /> : t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-4 p-4 lg:grid-cols-[1.25fr_1fr]">
        {/* SVG Tree */}
        <div className="overflow-x-auto rounded-lg border border-zinc-100 bg-paper/60 p-3 dark:border-zinc-800 dark:bg-zinc-950/40">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="mx-auto block h-auto max-h-[340px] w-full"
          >
            {edges.map((e, i) => (
              <line
                key={i}
                x1={e.from.x}
                y1={e.from.y + 15}
                x2={e.to.x}
                y2={e.to.y - 15}
                strokeWidth="1.6"
                className="stroke-zinc-400 dark:stroke-zinc-500"
              />
            ))}
            {nodes.map((n) => (
              <g key={n.id}>
                {n.isTerminal ? (
                  <rect
                    x={n.x - 16}
                    y={n.y - 14}
                    width={32}
                    height={28}
                    rx={6}
                    className="fill-jade-soft stroke-jade dark:fill-emerald-950/70 dark:stroke-emerald-400"
                    strokeWidth="1.6"
                  />
                ) : (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={16}
                    className="fill-cobalt-soft stroke-cobalt dark:fill-sky-950/70 dark:stroke-sky-400"
                    strokeWidth="1.6"
                  />
                )}
                <text
                  x={n.x}
                  y={n.y + 4.5}
                  textAnchor="middle"
                  className={`font-mono text-[13px] font-semibold ${
                    n.isTerminal
                      ? 'fill-jade dark:fill-emerald-300'
                      : 'fill-cobalt dark:fill-sky-200'
                  }`}
                >
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Grammar & Derivation Stepper */}
        <div className="flex flex-col justify-between gap-3">
          <div className="rounded-lg bg-paper-subtle/70 p-3 dark:bg-zinc-900/60">
            <div className="mb-1.5 text-xs font-semibold text-ink-muted dark:text-zinc-400">
              文法产生式 · 目标串 <span className="font-mono text-cobalt dark:text-sky-300">{spec.targetString}</span>
            </div>
            <div className="space-y-1 text-sm">
              {spec.grammarLatex.map((g, i) => (
                <div key={i}>
                  <MathFormula latex={g} />
                </div>
              ))}
            </div>
          </div>

          {steps.length > 0 && (
            <div className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1">
                  {currentTree.leftmost && (
                    <button
                      type="button"
                      onClick={() => {
                        setDerivMode('leftmost')
                        setStep(0)
                      }}
                      className={`rounded px-2 py-0.5 text-xs font-medium ${
                        derivMode === 'leftmost'
                          ? 'bg-cobalt text-white dark:bg-sky-600'
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      最左推导
                    </button>
                  )}
                  {currentTree.rightmost && (
                    <button
                      type="button"
                      onClick={() => {
                        setDerivMode('rightmost')
                        setStep(0)
                      }}
                      className={`rounded px-2 py-0.5 text-xs font-medium ${
                        derivMode === 'rightmost'
                          ? 'bg-cobalt text-white dark:bg-sky-600'
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}
                    >
                      最右推导
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 text-xs">
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(0, s - 1))}
                    disabled={step === 0}
                    className="rounded border border-zinc-200 p-1 disabled:opacity-40 dark:border-zinc-700"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-zinc-500">
                    {step + 1}/{steps.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
                    disabled={step >= steps.length - 1}
                    className="rounded border border-zinc-200 p-1 disabled:opacity-40 dark:border-zinc-700"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="max-h-44 space-y-1 overflow-y-auto font-mono text-xs">
                {steps.map((s, idx) => (
                  <div
                    key={idx}
                    onClick={() => setStep(idx)}
                    className={`cursor-pointer rounded px-2 py-1 transition ${
                      idx === step
                        ? 'bg-cobalt-soft font-semibold text-cobalt dark:bg-sky-950/60 dark:text-sky-200'
                        : idx < step
                        ? 'text-zinc-600 dark:text-zinc-400'
                        : 'text-zinc-400 dark:text-zinc-600'
                    }`}
                  >
                    {idx === 0 ? '  ' : '⇒ '}
                    <MathText text={s} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export const CykTableViz: React.FC<{ spec: CykSpec }> = ({ spec }) => {
  const n = spec.word.length
  const [maxLen, setMaxLen] = useState(n)
  const [selected, setSelected] = useState<{ i: number; j: number }>({ i: 1, j: n })

  const cellMap = useMemo(() => {
    const m = new Map<string, (typeof spec.cells)[number]>()
    spec.cells.forEach((c) => m.set(`${c.i}-${c.j}`, c))
    return m
  }, [spec.cells])

  const selectedInfo = cellMap.get(`${selected.i}-${selected.j}`)
  const selLen = selected.j - selected.i + 1

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex items-center gap-2">
          <span className="rounded bg-jade-soft px-2 py-0.5 font-mono text-xs font-semibold text-jade dark:bg-emerald-950/60 dark:text-emerald-300">
            CYK 动态规划金字塔
          </span>
          <span className="text-sm font-semibold text-ink dark:text-zinc-100">
            <MathText text={spec.title} />
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-ink-muted dark:text-zinc-400">显示层数</span>
          {Array.from({ length: n }, (_, k) => k + 1).map((len) => (
            <button
              key={len}
              type="button"
              onClick={() => {
                setMaxLen(len)
                setSelected({ i: 1, j: len })
              }}
              className={`rounded px-2 py-0.5 font-mono font-medium transition ${
                maxLen === len
                  ? 'bg-cobalt text-white dark:bg-sky-600'
                  : 'bg-white text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-300'
              }`}
            >
              L={len}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 p-4 lg:grid-cols-[1.3fr_1fr]">
        {/* Pyramid Table: top row is len=n, bottom row is len=1 */}
        <div className="overflow-x-auto">
          <table className="border-collapse font-mono text-xs">
            <tbody>
              {Array.from({ length: n }, (_, idx) => n - idx).map((len) => (
                <tr key={len}>
                  <td className="pr-2.5 text-right text-[11px] text-zinc-400">len={len}</td>
                  {Array.from({ length: n - len + 1 }, (_, offset) => {
                    const i = offset + 1
                    const j = i + len - 1
                    const visible = len <= maxLen
                    const info = cellMap.get(`${i}-${j}`)
                    const isSel = selected.i === i && selected.j === j
                    const isSubMatch =
                      selLen > 1 &&
                      ((i === selected.i && j < selected.j) ||
                        (j === selected.j && i > selected.i))
                    const hasS = len === n && info?.vars.includes('S')

                    return (
                      <td
                        key={`${i}-${j}`}
                        onClick={() => visible && setSelected({ i, j })}
                        className={`h-14 min-w-[72px] cursor-pointer border border-zinc-200 px-2 py-1 text-center transition dark:border-zinc-700 ${
                          !visible
                            ? 'bg-zinc-50 text-zinc-300 dark:bg-zinc-900/40 dark:text-zinc-700'
                            : isSel
                            ? 'bg-cobalt-soft font-semibold text-cobalt ring-2 ring-inset ring-cobalt dark:bg-sky-950/70 dark:text-sky-200 dark:ring-sky-400'
                            : isSubMatch
                            ? 'bg-amberink-soft/70 text-amberink dark:bg-amber-950/35 dark:text-amber-300'
                            : hasS
                            ? 'bg-jade-soft font-semibold text-jade dark:bg-emerald-950/50 dark:text-emerald-300'
                            : 'bg-white text-zinc-800 hover:bg-zinc-50 dark:bg-[#151821] dark:text-zinc-200'
                        }`}
                      >
                        <div className="text-[10px] opacity-60">
                          X<sub>{i},{j}</sub>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold">
                          {visible
                            ? info && info.vars.length > 0
                              ? `{${info.vars.join(', ')}}`
                              : '∅'
                            : '·'}
                        </div>
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr>
                <td className="pr-2.5 pt-2 text-right text-[11px] text-zinc-400">输入串</td>
                {spec.word.split('').map((ch, idx) => (
                  <td
                    key={idx}
                    className="pt-2 text-center font-mono text-sm font-bold text-ink dark:text-zinc-100"
                  >
                    {ch}
                    <span className="ml-0.5 text-[10px] font-normal text-zinc-400">{idx + 1}</span>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Cell inspection panel */}
        <div className="space-y-3 text-xs">
          <div className="rounded-lg bg-paper-subtle/70 p-3 dark:bg-zinc-900/60">
            <div className="mb-1.5 font-semibold text-ink dark:text-zinc-100">CNF 产生式</div>
            <div className="grid grid-cols-2 gap-1.5 text-zinc-700 dark:text-zinc-300">
              {spec.productions.map((p) => (
                <div key={p.lhs}>
                  <MathFormula latex={`${p.lhs} \\to ${p.rhs.join(' \\mid ')}`} />
                </div>
              ))}
            </div>
          </div>

          {selectedInfo && (
            <div className="rounded-lg border border-cobalt/30 bg-cobalt-soft/30 p-3 dark:border-sky-800 dark:bg-sky-950/30">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono font-semibold text-cobalt dark:text-sky-300">
                  X<sub>{selected.i},{selected.j}</sub> 对应子串 "{spec.word.slice(selected.i - 1, selected.j)}"
                </span>
                <span className="rounded bg-white px-2 py-0.5 font-mono font-semibold text-ink dark:bg-zinc-900 dark:text-zinc-100">
                  {selectedInfo.vars.length > 0 ? `{${selectedInfo.vars.join(', ')}}` : '∅'}
                </span>
              </div>
              <div className="space-y-1 text-zinc-700 dark:text-zinc-300">
                {selectedInfo.derivations.map((d, i) => (
                  <div key={i} className="leading-relaxed">
                    <MathText text={d} />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div
            className={`rounded-lg px-3 py-2 font-medium ${
              spec.accepted
                ? 'bg-jade-soft text-jade dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'bg-vermilion-soft text-vermilion dark:bg-rose-950/50 dark:text-rose-300'
            }`}
          >
            结论：
            <MathText
              text={
                spec.accepted
                  ? `$S \\in X_{1,${n}}$，故 $w = \\texttt{${spec.word}} \\in L(G)$`
                  : `$S \\notin X_{1,${n}}$，故 $w = \\texttt{${spec.word}} \\notin L(G)$`
              }
            />
          </div>
        </div>
      </div>
    </div>
  )
}
