import type {Trail} from '@/payload-types'

export const difficultyLabels: Record<Trail['difficulty'], string> = {
  easy: 'Easy',
  moderate: 'Moderate',
  difficult: 'Difficult'
}
