import React from 'react'
import { VisualizerBlock } from '../../types'
import { AutomatonGraph } from './AutomatonGraph'
import { StateEliminationViz, SubsetConstructionViz } from './SubsetAndEliminationViz'
import { MinimizationTableViz, PumpingGameViz } from './MinimizationAndPumpingViz'
import { CykTableViz, ParseTreeViz } from './GrammarAndCykViz'
import { PdaSimulatorViz, TuringMachineViz } from './PdaAndTuringViz'
import {
  ChomskyHierarchyViz,
  ClosureMatrixViz,
  ReductionChainViz,
} from './CourseMapVisualizers'

export const VisualizerRenderer: React.FC<{ viz: VisualizerBlock }> = ({ viz }) => {
  switch (viz.type) {
    case 'automaton':
      return <AutomatonGraph spec={viz.data} />
    case 'subset':
      return <SubsetConstructionViz spec={viz.data} />
    case 'elimination':
      return <StateEliminationViz spec={viz.data} />
    case 'minimization':
      return <MinimizationTableViz spec={viz.data} />
    case 'pumping':
      return <PumpingGameViz spec={viz.data} />
    case 'parse-tree':
      return <ParseTreeViz spec={viz.data} />
    case 'pda':
      return <PdaSimulatorViz spec={viz.data} />
    case 'cyk':
      return <CykTableViz spec={viz.data} />
    case 'turing':
      return <TuringMachineViz spec={viz.data} />
    case 'hierarchy':
      return <ChomskyHierarchyViz />
    case 'closure-matrix':
      return <ClosureMatrixViz />
    case 'reduction-chain':
      return <ReductionChainViz />
    default:
      return null
  }
}
