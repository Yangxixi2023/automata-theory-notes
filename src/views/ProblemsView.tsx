import React, { useEffect, useMemo, useState } from 'react'
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  Tag,
} from 'lucide-react'
import { Lecture, Problem, UnitId } from '../types'
import { ContentBlocks } from '../components/ContentBlocks'
import { MathText } from '../components/MathText'

interface Props {
  problems: Problem[]
  lectures: Lecture[]
  initialProblemId?: string | null
  initialTag?: string | null
  initialUnit?: UnitId | null
  onOpenLecture: (lectureId: string) => void
  onClearInitialFilters: () => void
}

const HW_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14]

export const ProblemsView: React.FC<Props> = ({
  problems,
  lectures,
  initialProblemId,
  initialTag,
  initialUnit,
  onOpenLecture,
  onClearInitialFilters,
}) => {
  const [selectedHw, setSelectedHw] = useState<number | 'all'>('all')
  const [selectedTag, setSelectedTag] = useState<string>('all')
  const [selectedUnit, setSelectedUnit] = useState<UnitId | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<'all' | 'required' | 'bonus'>('all')
  const [query, setQuery] = useState('')
  const [quizMode, setQuizMode] = useState(false)
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (initialTag) {
      setSelectedTag(initialTag)
      setSelectedHw('all')
      setSelectedUnit('all')
      onClearInitialFilters()
    }
  }, [initialTag, onClearInitialFilters])

  useEffect(() => {
    if (initialUnit) {
      setSelectedUnit(initialUnit)
      setSelectedHw('all')
      setSelectedTag('all')
      onClearInitialFilters()
    }
  }, [initialUnit, onClearInitialFilters])

  useEffect(() => {
    if (initialProblemId) {
      const target = problems.find((p) => p.id === initialProblemId)
      if (target) {
        setSelectedHw(target.hwNumber)
        setSelectedTag('all')
        setSelectedUnit('all')
        setTypeFilter('all')
        setQuery('')
        setTimeout(() => {
          const el = document.getElementById(`prob-${initialProblemId}`)
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 80)
      }
      onClearInitialFilters()
    }
  }, [initialProblemId, problems, onClearInitialFilters])

  const allTags = useMemo(() => {
    const s = new Set<string>()
    problems.forEach((p) => p.tags.forEach((t) => s.add(t)))
    return Array.from(s)
  }, [problems])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return problems.filter((p) => {
      if (selectedHw !== 'all' && p.hwNumber !== selectedHw) return false
      if (selectedTag !== 'all' && !p.tags.includes(selectedTag)) return false
      if (selectedUnit !== 'all' && p.unit !== selectedUnit) return false
      if (typeFilter === 'required' && p.isBonus) return false
      if (typeFilter === 'bonus' && !p.isBonus) return false
      if (q) {
        const hay = `${p.title} ${p.hwTitle} ${p.numberLabel} ${p.textbookRef ?? ''} ${p.strategy} ${p.tags.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [problems, selectedHw, selectedTag, selectedUnit, typeFilter, query])

  const lectureMap = useMemo(() => {
    const m = new Map<string, Lecture>()
    lectures.forEach((l) => m.set(l.id, l))
    return m
  }, [lectures])

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="mx-auto grid max-w-[1360px] gap-8 pb-20 lg:grid-cols-[248px_minmax(0,1fr)]">
      {/* Left HW & Filter Sidebar */}
      <aside className="lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2">
        <div className="space-y-5">
          {/* Quiz Mode Switch */}
          <div className="rounded-xl border border-zinc-200/90 bg-white p-3.5 shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
            <button
              type="button"
              onClick={() => {
                setQuizMode((q) => !q)
                setRevealedIds({})
              }}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition ${
                quizMode
                  ? 'bg-cobalt text-white dark:bg-sky-600'
                  : 'bg-paper-subtle text-zinc-700 hover:bg-zinc-200/70 dark:bg-zinc-800 dark:text-zinc-200'
              }`}
            >
              <span className="flex items-center gap-1.5">
                {quizMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {quizMode ? '自测模式：已隐藏解答' : '自测模式：默认展开解答'}
              </span>
            </button>
          </div>

          {/* HW Selector */}
          <div>
            <div className="mb-2 px-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
              按作业次序筛选
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelectedHw('all')
                  setSelectedUnit('all')
                }}
                className={`col-span-3 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition ${
                  selectedHw === 'all' && selectedUnit === 'all'
                    ? 'bg-cobalt text-white dark:bg-sky-600'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-[#151821] dark:text-zinc-300'
                }`}
              >
                全部作业（{problems.length} 题）
              </button>
              {HW_NUMBERS.map((num) => {
                const cnt = problems.filter((p) => p.hwNumber === num).length
                const active = selectedHw === num
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setSelectedHw(num)
                      setSelectedUnit('all')
                    }}
                    className={`rounded-lg border px-2 py-1.5 text-center font-mono text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt ${
                      active
                        ? 'border-cobalt bg-cobalt font-semibold !text-white shadow-sm dark:border-sky-500 dark:bg-sky-600'
                        : 'border-zinc-200/90 bg-white !text-zinc-700 hover:border-cobalt/50 hover:bg-cobalt-soft/40 dark:border-zinc-800 dark:bg-[#151821] dark:!text-zinc-300 dark:hover:border-sky-600'
                    }`}
                    title={`第 ${num} 次作业 (${cnt} 题)`}
                  >
                    HW{num}
                    <span className="ml-0.5 text-[10px] opacity-70">({cnt})</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Method Tag Filter */}
          <div>
            <div className="mb-2 flex items-center gap-1 px-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
              <Tag className="h-3 w-3" /> 按方法套路筛选
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTag('all')}
                className={`rounded-md px-2.5 py-1 text-xs transition ${
                  selectedTag === 'all'
                    ? 'bg-cobalt text-white dark:bg-sky-600'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-[#151821] dark:text-zinc-300'
                }`}
              >
                全部套路
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`rounded-md px-2.5 py-1 text-xs transition ${
                    selectedTag === tag
                      ? 'bg-cobalt text-white dark:bg-sky-600'
                      : 'bg-white text-zinc-700 hover:bg-zinc-100 dark:bg-[#151821] dark:text-zinc-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Problem List */}
      <div className="min-w-0 max-w-4xl space-y-5">
        {/* Top Search & Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索题干关键词、题号（如 CYK、Moore、Ex.7.3.6）..."
              className="w-full rounded-lg border border-zinc-200 bg-paper py-2 pl-9 pr-3 text-sm text-ink focus:border-cobalt focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex items-center gap-1 rounded-lg bg-paper-subtle p-1 text-xs dark:bg-zinc-900">
            {[
              { id: 'all', label: '全部' },
              { id: 'required', label: '必做题' },
              { id: 'bonus', label: '思考题' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id as 'all' | 'required' | 'bonus')}
                className={`rounded-md px-3 py-1 font-medium transition ${
                  typeFilter === tab.id
                    ? 'bg-white text-cobalt shadow-sm dark:bg-zinc-800 dark:text-sky-300'
                    : 'text-zinc-600 hover:text-ink dark:text-zinc-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="font-mono text-xs text-ink-muted dark:text-zinc-400">
            显示 {filtered.length} / {problems.length} 题
          </span>
        </div>

        {/* Problems */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 bg-white p-12 text-center text-sm text-ink-muted dark:border-zinc-800 dark:bg-[#151821]">
            当前筛选条件下没有匹配的题目，试试重置筛选或更换关键词。
          </div>
        ) : (
          filtered.map((prob) => {
            const lec = lectureMap.get(prob.lectureId)
            const showSolution = !quizMode || !!revealedIds[prob.id]

            return (
              <article
                key={prob.id}
                id={`prob-${prob.id}`}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white shadow-sm dark:border-zinc-800 dark:bg-[#151821]"
              >
                {/* Header */}
                <div className="border-b border-zinc-100 bg-paper-subtle/50 px-5 py-4 dark:border-zinc-800 dark:bg-zinc-900/40">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-cobalt px-2 py-0.5 font-mono text-xs font-bold text-white dark:bg-sky-600">
                        HW {prob.hwNumber} · {prob.numberLabel}
                      </span>
                      {prob.isBonus && (
                        <span className="rounded bg-amberink-soft px-2 py-0.5 text-xs font-semibold text-amberink dark:bg-amber-950/60 dark:text-amber-300">
                          思考题 {prob.textbookRef ? `· ${prob.textbookRef}` : ''}
                        </span>
                      )}
                      {prob.tags.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setSelectedTag(t)}
                          className="rounded border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-600 hover:border-cobalt hover:text-cobalt dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    {lec && (
                      <button
                        type="button"
                        onClick={() => onOpenLecture(lec.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-cobalt hover:underline dark:text-sky-400"
                      >
                        <BookOpen className="h-3.5 w-3.5" /> 第 {lec.number} 讲：{lec.title}
                      </button>
                    )}
                  </div>

                  <h3 className="mt-2 font-serif text-lg font-bold text-ink dark:text-white">
                    <MathText text={prob.title} />
                  </h3>
                </div>

                {/* Statement */}
                <div className="px-5 py-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
                    原题
                  </div>
                  <ContentBlocks blocks={prob.statement} />

                  {/* Strategy Callout */}
                  <div className="mt-5 rounded-xl border-l-4 border-amberink bg-amberink-soft/45 px-4 py-3 dark:border-amber-400 dark:bg-amber-950/25">
                    <div className="mb-1 flex items-center gap-1.5 text-xs font-bold text-amberink dark:text-amber-300">
                      <Lightbulb className="h-3.5 w-3.5" /> 套路切入点
                    </div>
                    <p className="text-[14px] leading-relaxed text-zinc-800 dark:text-zinc-200">
                      <MathText text={prob.strategy} />
                    </p>
                  </div>

                  {/* Solution Toggle in Quiz Mode */}
                  {quizMode && (
                    <button
                      type="button"
                      onClick={() => toggleReveal(prob.id)}
                      className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border border-cobalt/30 bg-cobalt-soft/50 py-2 text-xs font-semibold text-cobalt transition hover:bg-cobalt-soft dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-300"
                    >
                      {showSolution ? (
                        <>
                          <ChevronUp className="h-4 w-4" /> 收起详细解答
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" /> 展开完整解答与可视化
                        </>
                      )}
                    </button>
                  )}

                  {/* Full Solution */}
                  {showSolution && (
                    <div className="mt-5 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                      <div className="mb-3 text-xs font-bold uppercase tracking-wider text-jade dark:text-emerald-400">
                        详细解答
                      </div>
                      <div className="space-y-5">
                        {prob.solution.map((part, pIdx) => (
                          <div key={pIdx}>
                            {part.label && (
                              <h4 className="mb-2 inline-block rounded bg-jade-soft px-2.5 py-0.5 text-xs font-bold text-jade dark:bg-emerald-950/60 dark:text-emerald-300">
                                <MathText text={part.label} />
                              </h4>
                            )}
                            <ContentBlocks blocks={part.blocks} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            )
          })
        )}
      </div>
    </div>
  )
}
