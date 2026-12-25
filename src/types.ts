export type UnitId = 'unit1' | 'unit2' | 'unit3' | 'unit4'

export interface AutomatonNode {
  id: string
  label: string
  x: number
  y: number
  isStart?: boolean
  isAccept?: boolean
  output?: string // For Moore machine
  caption?: string // Semantic meaning of this state (e.g. "余数=1")
}

export interface AutomatonEdge {
  from: string
  to: string
  label: string // e.g. "0", "0,1", "ε", "0/1"
  curve?: number // Offset for curved edges (-60..60)
  loopAngle?: number // Degrees for self-loop (-90 = top, 90 = bottom, 0 = right, 180 = left)
}

export interface AutomatonSpec {
  kind: 'dfa' | 'nfa' | 'enfa' | 'moore' | 'mealy'
  title?: string
  alphabet: string[]
  nodes: AutomatonNode[]
  edges: AutomatonEdge[]
  viewBox?: [number, number] // [width, height], default [640, 260]
  presets?: { input: string; note?: string }[]
  interactive?: boolean
}

export interface SubsetStep {
  title: string
  currentState: string
  transitions: Record<string, string>
  discovered: string[]
  isAccept?: boolean
  note: string
}

export interface SubsetSpec {
  title: string
  alphabet: string[]
  nfaTable: {
    state: string
    isStart?: boolean
    isAccept?: boolean
    epsilonClosure?: string
    moves: Record<string, string>
  }[]
  steps: SubsetStep[]
}

export interface EliminationStep {
  title: string
  eliminated?: string
  formula?: string
  note: string
  graph: AutomatonSpec
}

export interface EliminationSpec {
  title: string
  steps: EliminationStep[]
}

export interface MinimizationCell {
  row: string
  col: string
  round: number // 0 = base (F vs Q-F), 1+ = propagation, -1 = equivalent
  reason: string
}

export interface MinimizationSpec {
  title: string
  states: string[]
  acceptStates: string[]
  alphabet: string[]
  transitions: Record<string, Record<string, string>>
  rounds: {
    round: number
    label: string
    description: string
    marked: MinimizationCell[]
  }[]
  equivalenceClasses: { name: string; members: string[]; isStart?: boolean; isAccept?: boolean }[]
  minimizedGraph?: AutomatonSpec
}

export interface PumpingCase {
  label: string
  splitDesc: string
  segments: { text: string; role: 'x' | 'y' | 'z' | 'u' | 'v' | 'w' }[]
  pumpI: number
  pumpedText: string
  contradiction: string
}

export interface PumpingSpec {
  mode: 'regular' | 'cfl'
  title: string
  languageLatex: string
  chosenStringLatex: string
  chosenStringDesc: string
  cases: PumpingCase[]
}

export interface ParseTreeNode {
  id: string
  label: string
  isTerminal?: boolean
  children?: ParseTreeNode[]
}

export interface ParseTreeSpec {
  title: string
  grammarLatex: string[]
  targetString: string
  trees: {
    label: string
    root: ParseTreeNode
    leftmost?: string[]
    rightmost?: string[]
  }[]
}

export interface PdaTraceStep {
  state: string
  remaining: string
  stack: string[] // index 0 = top of stack
  rule?: string
  note?: string
  isAccept?: boolean
}

export interface PdaSpec {
  title: string
  acceptanceMode: 'final-state' | 'empty-stack'
  traces: {
    label: string
    input: string
    accepted: boolean
    steps: PdaTraceStep[]
  }[]
}

export interface CykCellInfo {
  i: number // 1-indexed start
  j: number // 1-indexed end
  vars: string[]
  derivations: string[] // e.g. "k=1: X_11(A,C) × X_22(A,C) → ∅"
}

export interface CykSpec {
  title: string
  word: string
  productions: { lhs: string; rhs: string[] }[]
  cells: CykCellInfo[]
  accepted: boolean
}

export interface TmStep {
  state: string
  tapes: { cells: string[]; head: number; label?: string }[]
  rule?: string
  note?: string
  status?: 'running' | 'accept' | 'reject' | 'halt'
}

export interface TmSpec {
  title: string
  traces: {
    label: string
    input: string
    steps: TmStep[]
  }[]
}

export type VisualizerBlock =
  | { type: 'automaton'; data: AutomatonSpec }
  | { type: 'subset'; data: SubsetSpec }
  | { type: 'elimination'; data: EliminationSpec }
  | { type: 'minimization'; data: MinimizationSpec }
  | { type: 'pumping'; data: PumpingSpec }
  | { type: 'parse-tree'; data: ParseTreeSpec }
  | { type: 'pda'; data: PdaSpec }
  | { type: 'cyk'; data: CykSpec }
  | { type: 'turing'; data: TmSpec }
  | { type: 'hierarchy' }
  | { type: 'closure-matrix' }
  | { type: 'reduction-chain' }

export interface LectureSection {
  id: string
  title: string
  summary?: string
  blocks: ContentBlock[]
}

export type ContentBlock =
  | { type: 'prose'; text: string }
  | { type: 'math'; latex: string; label?: string }
  | { type: 'theorem'; kind: '定义' | '定理' | '算法' | '引理' | '命题'; title: string; body: string; math?: string }
  | { type: 'pattern'; title: string; steps: string[]; insight?: string }
  | { type: 'table'; caption?: string; headers: string[]; rows: string[][] }
  | { type: 'compare'; leftTitle: string; leftItems: string[]; rightTitle: string; rightItems: string[] }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'visualizer'; viz: VisualizerBlock }

export interface Lecture {
  id: string // 'lec01' .. 'lec14'
  number: number
  unit: UnitId
  title: string
  subtitle: string
  sourceFile: string
  drivingQuestion: string
  keyTakeaways: string[]
  sections: LectureSection[]
  methodSummary: { name: string; trigger: string; template: string }[]
  relatedHomeworkIds: string[]
}

export interface ProblemSolutionPart {
  label?: string
  blocks: ContentBlock[]
}

export interface Problem {
  id: string // e.g. 'hw01-1', 'hw02-b1'
  hwNumber: number // 1..11, 13, 14
  hwTitle: string
  numberLabel: string // e.g. '第 1 题' or '思考题 1'
  isBonus?: boolean
  textbookRef?: string // e.g. 'Ex. 2.2.5 (b)'
  unit: UnitId
  lectureId: string
  title: string
  tags: string[]
  statement: ContentBlock[]
  strategy: string // Concise 2-3 sentence method pattern ("一眼看穿套路")
  solution: ProblemSolutionPart[]
}

export interface HomeworkGroup {
  hwNumber: number
  title: string
  unit: UnitId
  lectureId: string
  summary: string
}
