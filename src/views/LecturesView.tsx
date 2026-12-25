import React, { useMemo } from 'react'
import { ArrowLeft, ArrowRight, BookmarkCheck, FileText, Sparkles } from 'lucide-react'
import { UNITS } from '../data/overview'
import { Lecture, Problem } from '../types'
import { ContentBlocks } from '../components/ContentBlocks'
import { MathText } from '../components/MathText'

interface Props {
  lectures: Lecture[]
  problems: Problem[]
  activeLectureId: string
  onSelectLecture: (id: string) => void
  onOpenProblem: (problemId: string) => void
}

export const LecturesView: React.FC<Props> = ({
  lectures,
  problems,
  activeLectureId,
  onSelectLecture,
  onOpenProblem,
}) => {
  const activeIdx = Math.max(
    0,
    lectures.findIndex((l) => l.id === activeLectureId)
  )
  const lecture = lectures[activeIdx] ?? lectures[0]

  const relatedProblems = useMemo(() => {
    if (!lecture) return []
    return problems.filter(
      (p) => p.lectureId === lecture.id || lecture.relatedHomeworkIds.includes(p.id)
    )
  }, [lecture, problems])

  if (!lecture) return null

  const prevLec = activeIdx > 0 ? lectures[activeIdx - 1] : null
  const nextLec = activeIdx < lectures.length - 1 ? lectures[activeIdx + 1] : null

  return (
    <div className="mx-auto grid max-w-[1360px] gap-8 pb-20 lg:grid-cols-[260px_minmax(0,1fr)]">
      {/* Left Syllabus Sidebar */}
      <aside className="lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pr-2">
        <div className="space-y-5">
          {UNITS.map((unit) => {
            const items = lectures.filter((l) => l.unit === unit.id)
            return (
              <div key={unit.id}>
                <div className="mb-1.5 px-2 font-mono text-[11px] font-bold uppercase tracking-wider text-ink-muted dark:text-zinc-400">
                  {unit.code} · {unit.title}
                </div>
                <div className="space-y-1">
                  {items.map((item) => {
                    const isActive = item.id === lecture.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onSelectLecture(item.id)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13.5px] transition ${
                          isActive
                            ? 'bg-cobalt text-white shadow-sm dark:bg-sky-600'
                            : 'text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-800/80'
                        }`}
                      >
                        <span
                          className={`mt-0.5 shrink-0 font-mono text-xs font-semibold ${
                            isActive ? 'text-sky-100' : 'text-cobalt dark:text-sky-400'
                          }`}
                        >
                          {String(item.number).padStart(2, '0')}
                        </span>
                        <span className="leading-snug font-medium">
                          <MathText text={item.title} />
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </aside>

      {/* Main Lecture Article */}
      <article className="min-w-0 max-w-4xl">
        {/* Header Card */}
        <header className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-[#151821]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="rounded-full bg-cobalt-soft px-3 py-1 font-mono font-semibold text-cobalt dark:bg-sky-950/70 dark:text-sky-300">
              第 {lecture.number} 讲 · {lecture.sourceFile}
            </span>
            <span className="text-ink-muted dark:text-zinc-400">
              {lecture.sections.length} 个核心模块 · {relatedProblems.length} 道对应习题
            </span>
          </div>

          <h1 className="mt-3 font-serif text-2xl font-bold text-ink sm:text-3xl dark:text-white">
            <MathText text={lecture.title} />
          </h1>
          <p className="mt-1 text-sm text-ink-muted dark:text-zinc-400">
            <MathText text={lecture.subtitle} />
          </p>

          {/* Driving Question */}
          <div className="mt-4 rounded-xl border-l-4 border-cobalt bg-paper-subtle/80 px-4 py-3 text-[14.5px] leading-relaxed text-zinc-800 dark:border-sky-400 dark:bg-zinc-900/70 dark:text-zinc-200">
            <strong className="mr-1.5 text-cobalt dark:text-sky-300">主线问题：</strong>
            <MathText text={lecture.drivingQuestion} />
          </div>

          {/* Key Takeaways */}
          <div className="mt-4 flex flex-wrap gap-2">
            {lecture.keyTakeaways.map((kw, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-paper px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <Sparkles className="h-3 w-3 text-amberink dark:text-amber-400" />
                <MathText text={kw} />
              </span>
            ))}
          </div>

          {/* Quick section jump */}
          <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-zinc-100 pt-4 text-xs dark:border-zinc-800">
            <span className="mr-1 text-ink-muted dark:text-zinc-400">本讲目录：</span>
            {lecture.sections.map((sec, idx) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-md bg-paper-subtle px-2.5 py-1 text-zinc-700 transition hover:bg-cobalt-soft hover:text-cobalt dark:bg-zinc-800/80 dark:text-zinc-300 dark:hover:text-sky-300"
              >
                {idx + 1}. <MathText text={sec.title} />
              </a>
            ))}
          </div>
        </header>

        {/* Lecture Sections */}
        <div className="mt-8 space-y-10">
          {lecture.sections.map((sec, idx) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <div className="mb-4 flex items-baseline gap-3 border-b border-zinc-200/80 pb-2.5 dark:border-zinc-800">
                <span className="font-mono text-sm font-bold text-cobalt dark:text-sky-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink dark:text-white">
                    <MathText text={sec.title} />
                  </h2>
                  {sec.summary && (
                    <p className="mt-0.5 text-xs text-ink-muted dark:text-zinc-400">
                      <MathText text={sec.summary} />
                    </p>
                  )}
                </div>
              </div>
              <ContentBlocks blocks={sec.blocks} />
            </section>
          ))}
        </div>

        {/* Method Summary Box */}
        {lecture.methodSummary.length > 0 && (
          <section className="mt-10 rounded-2xl border border-cobalt/25 bg-white p-6 shadow-sm dark:border-sky-900/70 dark:bg-[#151821]">
            <div className="mb-4 flex items-center gap-2">
              <BookmarkCheck className="h-5 w-5 text-cobalt dark:text-sky-400" />
              <h2 className="font-serif text-lg font-bold text-ink dark:text-white">
                本讲高频考法与统一套路速查
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {lecture.methodSummary.map((m, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-zinc-200/80 bg-paper/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <div className="text-sm font-bold text-cobalt dark:text-sky-300">
                    <MathText text={m.name} />
                  </div>
                  <div className="mt-1 text-xs font-medium text-ink-muted dark:text-zinc-400">
                    识别信号：<MathText text={m.trigger} />
                  </div>
                  <div className="mt-2 text-[13.5px] leading-relaxed text-zinc-700 dark:text-zinc-300">
                    <MathText text={m.template} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Related Problems */}
        {relatedProblems.length > 0 && (
          <section className="mt-8 rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#151821]">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-5 w-5 text-jade dark:text-emerald-400" />
              <h2 className="font-serif text-lg font-bold text-ink dark:text-white">
                本讲对应作业题直达（{relatedProblems.length} 题）
              </h2>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {relatedProblems.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => onOpenProblem(p.id)}
                  className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-paper/60 px-3.5 py-2.5 text-left transition hover:border-cobalt hover:bg-cobalt-soft/40 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-sky-600"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-mono font-semibold text-cobalt dark:text-sky-400">
                        HW{p.hwNumber} · {p.numberLabel}
                      </span>
                      {p.isBonus && (
                        <span className="rounded bg-amberink-soft px-1.5 py-0.5 text-[10px] font-semibold text-amberink dark:bg-amber-950/60 dark:text-amber-300">
                          思考题
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 truncate text-sm font-medium text-ink dark:text-zinc-100">
                      <MathText text={p.title} />
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-zinc-400" />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Footer */}
        <nav className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
          {prevLec ? (
            <button
              type="button"
              onClick={() => {
                onSelectLecture(prevLec.id)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-left text-sm transition hover:border-cobalt dark:border-zinc-800 dark:bg-[#151821]"
            >
              <ArrowLeft className="h-4 w-4 text-cobalt dark:text-sky-400" />
              <div>
                <div className="text-[11px] text-ink-muted dark:text-zinc-400">上一讲</div>
                <div className="font-semibold text-ink dark:text-zinc-100">
                  第 {prevLec.number} 讲 · <MathText text={prevLec.title} />
                </div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextLec && (
            <button
              type="button"
              onClick={() => {
                onSelectLecture(nextLec.id)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-right text-sm transition hover:border-cobalt dark:border-zinc-800 dark:bg-[#151821]"
            >
              <div>
                <div className="text-[11px] text-ink-muted dark:text-zinc-400">下一讲</div>
                <div className="font-semibold text-ink dark:text-zinc-100">
                  第 {nextLec.number} 讲 · <MathText text={nextLec.title} />
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-cobalt dark:text-sky-400" />
            </button>
          )}
        </nav>
      </article>
    </div>
  )
}
