import type {Organism, Trail} from '@/payload-types'

export const difficultyLabels: Record<Trail['difficulty'], string> = {
  easy: 'Easy',
  moderate: 'Moderate',
  difficult: 'Difficult'
}

export const organismTypeLabels: Record<Organism['type'], string> = {
  flora: 'Flora',
  fauna: 'Fauna',
  fungi: 'Fungi'
}

export const conservationStatuses: Record<Organism['conservationStatus'], {label: string; dot: string}> = {
  NC: {label: 'Not classified', dot: 'bg-bark'},
  LC: {label: 'Least concern', dot: 'bg-trail-pine'},
  NT: {label: 'Near threatened', dot: 'bg-trail-lake'},
  VU: {label: 'Vulnerable', dot: 'bg-trail-ochre'},
  EN: {label: 'Endangered', dot: 'bg-trail-rust'},
  CE: {label: 'Critically endangered', dot: 'bg-trail-plum'},
  EW: {label: 'Extinct in the wild', dot: 'bg-ink'},
  EX: {label: 'Extinct', dot: 'bg-ink'}
}

export const phoneLink = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export const trailDots: Record<Trail['color'], string> = {
  pine: 'bg-trail-pine',
  rust: 'bg-trail-rust',
  ochre: 'bg-trail-ochre',
  lake: 'bg-trail-lake',
  plum: 'bg-trail-plum'
}
