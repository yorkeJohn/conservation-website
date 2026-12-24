'use client'

import {type ReactNode, useState} from 'react'

interface FilteredWallProps {
  label: string
  filters: string[]
  items: {id: number; tags: string[]; content: ReactNode}[]
}

/* a wall of photos at their natural shapes, with buttons that narrow it down */
export function FilteredWall({label, filters, items}: FilteredWallProps) {
  const [filter, setFilter] = useState<string | null>(null)
  const shown = items.filter(({tags}) => filter === null || tags.includes(filter))

  return (
    <div className="wrap pb-section">
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {[null, ...filters].map(option => (
          <button
            key={option ?? 'all'}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className="min-h-11 cursor-pointer bg-paper-deep px-4 font-sign font-medium transition-colors hover:bg-bark hover:text-paper aria-pressed:bg-moss aria-pressed:text-paper"
          >
            {option ?? 'All'}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        Showing {shown.length} of {items.length}
      </p>
      <ul className="mt-10 gap-8 sm:columns-2 xl:columns-3">
        {shown.map(({id, content}) => (
          <li key={id} className="mb-12 break-inside-avoid">
            {content}
          </li>
        ))}
      </ul>
    </div>
  )
}
