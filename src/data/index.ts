import { Lecture, Problem } from '../types'
import { LECTURES_01_03 } from './lectures/lec01_03'
import { LECTURES_04_06 } from './lectures/lec04_06'
import { LECTURES_07_09 } from './lectures/lec07_09'
import { LECTURES_10_11 } from './lectures/lec10_11'
import { LECTURES_12_14 } from './lectures/lec12_14'
import { PROBLEMS_HW01 } from './problems/hw01'
import { PROBLEMS_HW02 } from './problems/hw02'
import { PROBLEMS_HW03 } from './problems/hw03'
import { PROBLEMS_HW04 } from './problems/hw04'
import { PROBLEMS_HW05 } from './problems/hw05'
import { PROBLEMS_HW06 } from './problems/hw06'
import { PROBLEMS_HW07 } from './problems/hw07'
import { PROBLEMS_HW08 } from './problems/hw08'
import { PROBLEMS_HW09 } from './problems/hw09'
import { PROBLEMS_HW10 } from './problems/hw10'
import { PROBLEMS_HW11 } from './problems/hw11'
import { PROBLEMS_HW13 } from './problems/hw13'
import { PROBLEMS_HW14 } from './problems/hw14'
import { BONUS_PROBLEMS_UNIT1 } from './problems/bonus_unit1'
import { BONUS_PROBLEMS_UNIT2_3 } from './problems/bonus_unit2_3'

export const ALL_LECTURES: Lecture[] = [
  ...LECTURES_01_03,
  ...LECTURES_04_06,
  ...LECTURES_07_09,
  ...LECTURES_10_11,
  ...LECTURES_12_14,
].sort((a, b) => a.number - b.number)

const RAW_PROBLEMS: Problem[] = [
  ...PROBLEMS_HW01,
  ...PROBLEMS_HW02,
  ...PROBLEMS_HW03,
  ...PROBLEMS_HW04,
  ...PROBLEMS_HW05,
  ...PROBLEMS_HW06,
  ...PROBLEMS_HW07,
  ...PROBLEMS_HW08,
  ...PROBLEMS_HW09,
  ...PROBLEMS_HW10,
  ...PROBLEMS_HW11,
  ...PROBLEMS_HW13,
  ...PROBLEMS_HW14,
  ...BONUS_PROBLEMS_UNIT1,
  ...BONUS_PROBLEMS_UNIT2_3,
]

// Sort by hwNumber asc, required before bonus, then by problem id order
export const ALL_PROBLEMS: Problem[] = RAW_PROBLEMS.sort((a, b) => {
  if (a.hwNumber !== b.hwNumber) return a.hwNumber - b.hwNumber
  const aBonus = a.isBonus ? 1 : 0
  const bBonus = b.isBonus ? 1 : 0
  if (aBonus !== bBonus) return aBonus - bBonus
  return a.id.localeCompare(b.id, undefined, { numeric: true })
})
