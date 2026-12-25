import React, { useMemo, useState } from 'react'
import { FlaskConical } from 'lucide-react'
import { Lecture, Problem, VisualizerBlock } from '../types'
import { VisualizerRenderer } from '../components/visualizers/VisualizerRenderer'
import { MathText } from '../components/MathText'

interface Props {
  lectures: Lecture[]
  problems: Problem[]
}

interface LabItem {
  id: string
  category: string
  title: string
  source: string
  viz: VisualizerBlock
}

const CATEGORIES = [
  '全部',
  '谱系与规约全景',
  '有限自动机模拟',
  '子集构造 & 状态消去',
  '最小化 & 泵引理',
  '语法树 & CYK',
  'PDA & 图灵机',
]

function classifyViz(viz: VisualizerBlock): { category: string; label: string } {
  switch (viz.type) {
    case 'hierarchy':
      return { category: '谱系与规约全景', label: 'Chomsky 谱系与等价模型' }
    case 'closure-matrix':
      return { category: '谱系与规约全景', label: '封闭性与判定性全对比矩阵' }
    case 'reduction-chain':
      return { category: '谱系与规约全景', label: '不可判定性规约主链' }
    case 'automaton':
      return { category: '有限自动机模拟', label: viz.data.title ?? '有限自动机模拟' }
    case 'subset':
      return { category: '子集构造 & 状态消去', label: viz.data.title }
    case 'elimination':
      return { category: '子集构造 & 状态消去', label: viz.data.title }
    case 'minimization':
      return { category: '最小化 & 泵引理', label: viz.data.title }
    case 'pumping':
      return { category: '最小化 & 泵引理', label: viz.data.title }
    case 'parse-tree':
      return { category: '语法树 & CYK', label: viz.data.title }
    case 'cyk':
      return { category: '语法树 & CYK', label: viz.data.title }
    case 'pda':
      return { category: 'PDA & 图灵机', label: viz.data.title }
    case 'turing':
      return { category: 'PDA & 图灵机', label: viz.data.title }
  }
}

export const LabView: React.FC<Props> = ({ lectures, problems }) => {
  const [activeCat, setActiveCat] = useState('全部')

  const items = useMemo<LabItem[]>(() => {
    const list: LabItem[] = [
      {
        id: 'global-hierarchy',
        category: '谱系与规约全景',
        title: 'Chomsky 谱系与计算模型全景图',
        source: '全局核心架构',
        viz: { type: 'hierarchy' },
      },
      {
        id: 'global-closure',
        category: '谱系与规约全景',
        title: '语言类封闭性与可判定性交互矩阵',
        source: '全局核心架构',
        viz: { type: 'closure-matrix' },
      },
      {
        id: 'global-reduction',
        category: '谱系与规约全景',
        title: '不可判定性规约主链',
        source: '第 13 讲核心脉络',
        viz: { type: 'reduction-chain' },
      },
    ]

    lectures.forEach((lec) => {
      lec.sections.forEach((sec) => {
        sec.blocks.forEach((b, idx) => {
          if (
            b.type === 'visualizer' &&
            b.viz.type !== 'hierarchy' &&
            b.viz.type !== 'closure-matrix' &&
            b.viz.type !== 'reduction-chain'
          ) {
            const meta = classifyViz(b.viz)
            list.push({
              id: `lec-${lec.id}-${sec.id}-${idx}`,
              category: meta.category,
              title: meta.label,
              source: `第 ${lec.number} 讲 · ${lec.title}`,
              viz: b.viz,
            })
          }
        })
      })
    })

    problems.forEach((p) => {
      p.solution.forEach((part, pIdx) => {
        part.blocks.forEach((b, bIdx) => {
          if (b.type === 'visualizer') {
            const meta = classifyViz(b.viz)
            list.push({
              id: `prob-${p.id}-${pIdx}-${bIdx}`,
              category: meta.category,
              title: meta.label,
              source: `HW ${p.hwNumber} · ${p.numberLabel} · ${p.title}`,
              viz: b.viz,
            })
          }
        })
      })
    })

    return list
  }, [lectures, problems])

  const filtered = activeCat === '全部' ? items : items.filter((i) => i.category === activeCat)

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-20">
      <div className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
        <div className="flex items-center gap-2 text-cobalt dark:text-sky-400">
          <FlaskConical className="h-5 w-5" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            Interactive Automata Studio
          </span>
        </div>
        <h1 className="mt-1 font-serif text-2xl font-bold text-ink dark:text-white">
          交互式自动机与算法可视化实验室
        </h1>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
          汇集全课 {items.length} 个交互式可视化组件，支持自定义输入串单步演示、子集构造追踪、状态消去、填表最小化、泵引理博弈、语法树推导、PDA 栈演化、CYK 金字塔与图灵机多带运行。
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const cnt = cat === '全部' ? items.length : items.filter((i) => i.category === cat).length
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  activeCat === cat
                    ? 'bg-cobalt text-white dark:bg-sky-600'
                    : 'bg-paper-subtle text-zinc-700 hover:bg-zinc-200/70 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {cat} <span className="opacity-70">({cnt})</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-6">
        {filtered.map((item) => (
          <div key={item.id}>
            <div className="mb-1 flex items-center justify-between px-1 text-xs text-ink-muted dark:text-zinc-400">
              <span className="font-semibold text-cobalt dark:text-sky-400">
                <MathText text={item.source} />
              </span>
              <span>{item.category}</span>
            </div>
            <VisualizerRenderer viz={item.viz} />
          </div>
        ))}
      </div>
    </div>
  )
}
