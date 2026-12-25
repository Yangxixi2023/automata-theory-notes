import React from 'react'
import { ArrowRight, BookOpen, CheckCircle2, Compass, Layers } from 'lucide-react'
import { MASTER_PATTERNS, UNITS } from '../data/overview'
import { Lecture, Problem, UnitId } from '../types'
import { MathText } from '../components/MathText'
import {
  ChomskyHierarchyViz,
  ClosureMatrixViz,
  ReductionChainViz,
} from '../components/visualizers/CourseMapVisualizers'

interface Props {
  lectures: Lecture[]
  problems: Problem[]
  onOpenLecture: (lectureId: string) => void
  onOpenProblemsByTag: (tag: string) => void
  onOpenProblemsByUnit: (unit: UnitId) => void
}

export const OverviewView: React.FC<Props> = ({
  lectures,
  problems,
  onOpenLecture,
  onOpenProblemsByTag,
  onOpenProblemsByUnit,
}) => {
  const requiredCount = problems.filter((p) => !p.isBonus).length
  const bonusCount = problems.filter((p) => p.isBonus).length

  return (
    <div className="mx-auto max-w-5xl space-y-10 pb-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-[#151821]">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-cobalt-soft px-3 py-1 text-xs font-semibold text-cobalt dark:bg-sky-950/70 dark:text-sky-300">
            <Compass className="h-3.5 w-3.5" />
            形式语言与自动机 · 课程期末体系化复习笔记
          </div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl dark:text-white">
            从有限状态到不可判定边界：一以贯之的计算逻辑
          </h1>
          <p className="mt-3 text-[15px] leading-[1.85] text-zinc-600 dark:text-zinc-300">
            整门课围绕同一个核心问题展开：<strong>给机器增加不同形态的存储能力（无存储 → 单栈 → 无限读写纸带），它能识别的语言集合如何扩张，等价模型如何互转，边界在哪里？</strong>
            本笔记完整覆盖全部 14 讲核心脉络与历次作业（含全部必做题与教材思考题），每节配合交互可视化与统一解题套路。
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="课程讲义" value={`${lectures.length} 讲`} sub="4 大逻辑主线" />
          <StatCard label="必做习题" value={`${requiredCount} 题`} sub="第 1–14 次作业全覆盖" />
          <StatCard label="教材思考题" value={`${bonusCount} 题`} sub="原书第二版逐题还原" />
          <StatCard label="交互可视化" value="10 类" sub="自动机/树/栈/CYK/纸带" />
        </div>
      </section>

      {/* 4 Logical Units */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <Layers className="h-5 w-5 text-cobalt dark:text-sky-400" />
          <h2 className="font-serif text-xl font-bold text-ink dark:text-white">
            全课四大逻辑主线
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {UNITS.map((unit) => {
            const unitLectures = lectures.filter((l) => l.unit === unit.id)
            const unitProblems = problems.filter((p) => p.unit === unit.id)
            return (
              <div
                key={unit.id}
                className="flex flex-col justify-between rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm transition hover:border-cobalt/40 dark:border-zinc-800 dark:bg-[#151821] dark:hover:border-sky-700"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-wider text-cobalt dark:text-sky-400">
                      {unit.code} · {unit.lectures}
                    </span>
                    <span className="text-xs text-ink-muted dark:text-zinc-400">
                      {unitLectures.length} 讲 · {unitProblems.length} 题
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-bold text-ink dark:text-white">
                    {unit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    <MathText text={unit.coreQuestion} />
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {unitLectures.map((lec) => (
                      <button
                        key={lec.id}
                        type="button"
                        onClick={() => onOpenLecture(lec.id)}
                        className="rounded-md border border-zinc-200 bg-paper px-2.5 py-1 text-xs font-medium text-zinc-700 transition hover:border-cobalt hover:bg-cobalt-soft hover:text-cobalt dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-sky-500 dark:hover:text-sky-300"
                      >
                        第{lec.number}讲 <MathText text={lec.title} />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-xs dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => unitLectures[0] && onOpenLecture(unitLectures[0].id)}
                    className="inline-flex items-center gap-1 font-semibold text-cobalt hover:underline dark:text-sky-400"
                  >
                    <BookOpen className="h-3.5 w-3.5" /> 进入本单元讲义
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenProblemsByUnit(unit.id)}
                    className="inline-flex items-center gap-1 font-medium text-zinc-600 hover:text-cobalt dark:text-zinc-400 dark:hover:text-sky-300"
                  >
                    刷本单元题目 <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Interactive Chomsky Hierarchy */}
      <section>
        <h2 className="mb-3 font-serif text-xl font-bold text-ink dark:text-white">
          全景图谱：语言层级与等价模型
        </h2>
        <ChomskyHierarchyViz />
      </section>

      {/* Unified Master Method Templates */}
      <section>
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-jade dark:text-emerald-400" />
          <h2 className="font-serif text-xl font-bold text-ink dark:text-white">
            七大统一解题套路（打通全课所有题型）
          </h2>
        </div>

        <div className="space-y-4">
          {MASTER_PATTERNS.map((pat) => (
            <div
              key={pat.id}
              className="rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-[#151821]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif text-base font-bold text-ink dark:text-white">
                    <MathText text={pat.title} />
                  </h3>
                  <span className="font-mono text-xs text-cobalt dark:text-sky-400">
                    <MathText text={pat.scope} />
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProblemsByTag(pat.exampleLinkTag)}
                  className="inline-flex items-center gap-1 rounded-lg bg-cobalt-soft px-3 py-1.5 text-xs font-semibold text-cobalt transition hover:bg-cobalt hover:text-white dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-600 dark:hover:text-white"
                >
                  查看对应习题 <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                <MathText text={pat.coreIdea} />
              </p>
              <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.75] text-zinc-700 dark:text-zinc-300">
                {pat.recipe.map((r, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt dark:bg-sky-400" />
                    <span>
                      <MathText text={r} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Closure & Decidability Matrix */}
      <section>
        <h2 className="mb-3 font-serif text-xl font-bold text-ink dark:text-white">
          性质总表：封闭性与可判定性
        </h2>
        <ClosureMatrixViz />
      </section>

      {/* Interactive Undecidability Chain */}
      <section>
        <h2 className="mb-3 font-serif text-xl font-bold text-ink dark:text-white">
          不可判定性规约主链
        </h2>
        <ReductionChainViz />
      </section>
    </div>
  )
}

const StatCard: React.FC<{ label: string; value: string; sub: string }> = ({
  label,
  value,
  sub,
}) => (
  <div className="rounded-xl border border-zinc-200/80 bg-paper px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/60">
    <div className="text-xs text-ink-muted dark:text-zinc-400">{label}</div>
    <div className="mt-1 font-serif text-xl font-bold text-cobalt dark:text-sky-300">{value}</div>
    <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">{sub}</div>
  </div>
)
