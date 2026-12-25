import React from 'react'
import { ContentBlock } from '../types'
import { MathFormula, MathText } from './MathText'
import { VisualizerRenderer } from './visualizers/VisualizerRenderer'

const THEOREM_STYLES: Record<string, { border: string; badge: string; bg: string }> = {
  定义: {
    border: 'border-l-cobalt dark:border-l-sky-400',
    badge: 'bg-cobalt text-white dark:bg-sky-600',
    bg: 'bg-cobalt-soft/35 dark:bg-sky-950/25',
  },
  定理: {
    border: 'border-l-vermilion dark:border-l-rose-400',
    badge: 'bg-vermilion text-white dark:bg-rose-600',
    bg: 'bg-vermilion-soft/35 dark:bg-rose-950/20',
  },
  引理: {
    border: 'border-l-amberink dark:border-l-amber-400',
    badge: 'bg-amberink text-white dark:bg-amber-600',
    bg: 'bg-amberink-soft/40 dark:bg-amber-950/20',
  },
  算法: {
    border: 'border-l-jade dark:border-l-emerald-400',
    badge: 'bg-jade text-white dark:bg-emerald-600',
    bg: 'bg-jade-soft/40 dark:bg-emerald-950/20',
  },
  命题: {
    border: 'border-l-indigo-600 dark:border-l-indigo-400',
    badge: 'bg-indigo-600 text-white dark:bg-indigo-500',
    bg: 'bg-indigo-50/50 dark:bg-indigo-950/20',
  },
}

export const ContentBlocks: React.FC<{ blocks: ContentBlock[] }> = ({ blocks }) => {
  return (
    <div className="space-y-4">
      {blocks.map((block, idx) => (
        <BlockItem key={idx} block={block} />
      ))}
    </div>
  )
}

const BlockItem: React.FC<{ block: ContentBlock }> = ({ block }) => {
  switch (block.type) {
    case 'prose':
      return (
        <div className="text-[15px] leading-[1.9] text-zinc-800 dark:text-zinc-200">
          <MathText text={block.text} />
        </div>
      )

    case 'math':
      return (
        <div className="my-3.5 rounded-xl border border-zinc-200/80 bg-white px-4 py-3 shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
          {block.label && (
            <div className="mb-1.5 text-xs font-semibold text-cobalt dark:text-sky-400">
              <MathText text={block.label} />
            </div>
          )}
          <MathFormula latex={block.latex} display />
        </div>
      )

    case 'theorem': {
      const style = THEOREM_STYLES[block.kind] ?? THEOREM_STYLES['定理']
      return (
        <div
          className={`my-4 rounded-r-xl border border-l-4 border-zinc-200/80 p-4 dark:border-zinc-800 ${style.border} ${style.bg}`}
        >
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={`rounded px-2 py-0.5 text-xs font-semibold ${style.badge}`}>
              {block.kind}
            </span>
            <span className="font-serif text-[15px] font-bold text-ink dark:text-white">
              <MathText text={block.title} />
            </span>
          </div>
          <div className="text-[14.5px] leading-[1.85] text-zinc-800 dark:text-zinc-200">
            <MathText text={block.body} />
          </div>
          {block.math && (
            <div className="mt-2.5 rounded-lg bg-white/85 px-3 py-2 dark:bg-zinc-950/60">
              <MathFormula latex={block.math} display />
            </div>
          )}
        </div>
      )
    }

    case 'pattern':
      return (
        <div className="my-4 rounded-xl border border-cobalt/25 bg-white p-4 shadow-sm dark:border-sky-900/70 dark:bg-[#151821]">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-cobalt text-xs font-bold text-white dark:bg-sky-600">
              法
            </span>
            <h4 className="text-[15px] font-bold text-cobalt dark:text-sky-300">
              <MathText text={block.title} />
            </h4>
          </div>
          <ol className="space-y-1.5 pl-1 text-[14.5px] leading-[1.75] text-zinc-800 dark:text-zinc-200">
            {block.steps.map((s, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt-soft font-mono text-xs font-semibold text-cobalt dark:bg-sky-950 dark:text-sky-300">
                  {i + 1}
                </span>
                <span>
                  <MathText text={s} />
                </span>
              </li>
            ))}
          </ol>
          {block.insight && (
            <div className="mt-3 rounded-lg bg-paper-subtle px-3 py-2 text-[13.5px] text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
              <strong className="text-ink dark:text-white">直觉要点：</strong>
              <MathText text={block.insight} />
            </div>
          )}
        </div>
      )

    case 'table':
      return (
        <div className="my-4 overflow-hidden rounded-xl border border-zinc-200/90 bg-white dark:border-zinc-800 dark:bg-[#151821]">
          {block.caption && (
            <div className="border-b border-zinc-100 bg-paper-subtle/70 px-4 py-2 text-xs font-semibold text-ink-muted dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-300">
              <MathText text={block.caption} />
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-zinc-200 bg-paper-subtle/60 text-xs font-semibold text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <tr>
                  {block.headers.map((h, i) => (
                    <th key={i} className="px-4 py-2.5">
                      <MathText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-paper/60 dark:hover:bg-zinc-900/40">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-4 py-2.5 text-[13.5px] text-zinc-800 dark:text-zinc-200"
                      >
                        <MathText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )

    case 'compare':
      return (
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-[#151821]">
            <div className="mb-2 text-sm font-bold text-cobalt dark:text-sky-300">
              <MathText text={block.leftTitle} />
            </div>
            <ul className="space-y-1.5 text-[14px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {block.leftItems.map((it, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-cobalt dark:text-sky-400">•</span>
                  <span>
                    <MathText text={it} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-zinc-200/90 bg-white p-4 dark:border-zinc-800 dark:bg-[#151821]">
            <div className="mb-2 text-sm font-bold text-vermilion dark:text-rose-300">
              <MathText text={block.rightTitle} />
            </div>
            <ul className="space-y-1.5 text-[14px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              {block.rightItems.map((it, i) => (
                <li key={i} className="flex gap-2">
                  <span className="text-vermilion dark:text-rose-400">•</span>
                  <span>
                    <MathText text={it} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )

    case 'list':
      return block.ordered ? (
        <ol className="my-2 list-decimal space-y-1.5 pl-5 text-[15px] leading-[1.8] text-zinc-800 dark:text-zinc-200">
          {block.items.map((it, i) => (
            <li key={i}>
              <MathText text={it} />
            </li>
          ))}
        </ol>
      ) : (
        <ul className="my-2 space-y-1.5 text-[15px] leading-[1.8] text-zinc-800 dark:text-zinc-200">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt/70 dark:bg-sky-400/70" />
              <span>
                <MathText text={it} />
              </span>
            </li>
          ))}
        </ul>
      )

    case 'visualizer':
      return <VisualizerRenderer viz={block.viz} />

    default:
      return null
  }
}
