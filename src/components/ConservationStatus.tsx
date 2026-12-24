import {conservationStatuses} from '@/lib/labels'
import type {Organism} from '@/payload-types'

export function ConservationStatus({status}: {status: Organism['conservationStatus']}) {
  const {label, dot} = conservationStatuses[status]
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className={`size-3 rounded-full ${dot}`} />
      {label}
    </span>
  )
}
