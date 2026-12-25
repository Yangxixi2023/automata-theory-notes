import React, { useEffect, useState } from 'react'
import {
  BookOpen,
  Compass,
  FileCheck2,
  FlaskConical,
  Moon,
  Sun,
} from 'lucide-react'
import { ALL_LECTURES, ALL_PROBLEMS } from './data'
import { UnitId } from './types'
import { OverviewView } from './views/OverviewView'
import { LecturesView } from './views/LecturesView'
import { ProblemsView } from './views/ProblemsView'
import { LabView } from './views/LabView'

type Tab = 'overview' | 'lectures' | 'problems' | 'lab'

export default function App() {
  const [tab, setTab] = useState<Tab>('overview')
  const [activeLectureId, setActiveLectureId] = useState<string>('lec01')
  const [targetProblemId, setTargetProblemId] = useState<string | null>(null)
  const [targetTag, setTargetTag] = useState<string | null>(null)
  const [targetUnit, setTargetUnit] = useState<UnitId | null>(null)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const openLecture = (lectureId: string) => {
    setActiveLectureId(lectureId)
    setTab('lectures')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openProblem = (problemId: string) => {
    setTargetProblemId(problemId)
    setTab('problems')
  }

  const openProblemsByTag = (tag: string) => {
    setTargetTag(tag)
    setTab('problems')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openProblemsByUnit = (unit: UnitId) => {
    setTargetUnit(unit)
    setTab('problems')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const clearFilters = () => {
    setTargetProblemId(null)
    setTargetTag(null)
    setTargetUnit(null)
  }

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors dark:bg-[#0f1117] dark:text-[#e6e8ee]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-paper/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-[#0f1117]/90">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => {
              setTab('overview')
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cobalt font-serif text-base font-bold text-white shadow-sm dark:bg-sky-600">
              Σ*
            </div>
            <div className="hidden sm:block">
              <div className="font-serif text-[15px] font-bold leading-tight text-ink dark:text-white">
                形式语言与自动机
              </div>
              <div className="text-[11px] text-ink-muted dark:text-zinc-400">
                期末体系化复习与全题详析
              </div>
            </div>
          </button>

          <nav className="flex items-center gap-1 rounded-xl bg-paper-subtle p-1 dark:bg-zinc-900">
            <NavTab
              active={tab === 'overview'}
              onClick={() => setTab('overview')}
              icon={<Compass className="h-4 w-4" />}
              label="全景脉络"
            />
            <NavTab
              active={tab === 'lectures'}
              onClick={() => setTab('lectures')}
              icon={<BookOpen className="h-4 w-4" />}
              label={`14 讲精讲`}
            />
            <NavTab
              active={tab === 'problems'}
              onClick={() => setTab('problems')}
              icon={<FileCheck2 className="h-4 w-4" />}
              label={`全题详析 (${ALL_PROBLEMS.length})`}
            />
            <NavTab
              active={tab === 'lab'}
              onClick={() => setTab('lab')}
              icon={<FlaskConical className="h-4 w-4" />}
              label="可视化实验室"
            />
          </nav>

          <button
            type="button"
            onClick={() => setDark((d) => !d)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200/90 bg-white text-zinc-700 transition hover:border-cobalt hover:text-cobalt dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            title={dark ? '切换浅色纸张模式' : '切换深色护眼模式'}
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Active View */}
      <main className="px-4 pt-7 sm:px-6">
        {tab === 'overview' && (
          <OverviewView
            lectures={ALL_LECTURES}
            problems={ALL_PROBLEMS}
            onOpenLecture={openLecture}
            onOpenProblemsByTag={openProblemsByTag}
            onOpenProblemsByUnit={openProblemsByUnit}
          />
        )}
        {tab === 'lectures' && (
          <LecturesView
            lectures={ALL_LECTURES}
            problems={ALL_PROBLEMS}
            activeLectureId={activeLectureId}
            onSelectLecture={setActiveLectureId}
            onOpenProblem={openProblem}
          />
        )}
        {tab === 'problems' && (
          <ProblemsView
            problems={ALL_PROBLEMS}
            lectures={ALL_LECTURES}
            initialProblemId={targetProblemId}
            initialTag={targetTag}
            initialUnit={targetUnit}
            onOpenLecture={openLecture}
            onClearInitialFilters={clearFilters}
          />
        )}
        {tab === 'lab' && <LabView lectures={ALL_LECTURES} problems={ALL_PROBLEMS} />}
      </main>
    </div>
  )
}

const NavTab: React.FC<{
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}> = ({ active, onClick, icon, label }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-[13px] ${
      active
        ? 'bg-white text-cobalt shadow-sm dark:bg-zinc-800 dark:text-sky-300'
        : 'text-zinc-600 hover:text-ink dark:text-zinc-400 dark:hover:text-zinc-200'
    }`}
  >
    {icon}
    <span className="whitespace-nowrap">{label}</span>
  </button>
)
