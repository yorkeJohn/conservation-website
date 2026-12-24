'use client'

import {useSearchParams} from 'next/navigation'
import {Suspense} from 'react'

import {difficultyLabels, trailDots} from '@/lib/labels'
import type {MapTrail} from '@/lib/map'
import type {Trail} from '@/payload-types'

import {type MapView, ParkMap} from './ParkMap'

export type ExplorerTrail = MapTrail & Pick<Trail, 'difficulty' | 'elevationGain'> & {length: string}

interface ExplorerProps {
  trails: ExplorerTrail[]
  view: MapView
}

/* the selected trail lives in the address, so a view can be shared and other links can open it */
export function TrailExplorer(props: ExplorerProps) {
  return (
    <Suspense fallback={<Explorer {...props} selected={null} />}>
      <LinkedExplorer {...props} />
    </Suspense>
  )
}

function LinkedExplorer(props: ExplorerProps) {
  const slug = useSearchParams().get('trail')
  return <Explorer {...props} selected={props.trails.some(trail => trail.slug === slug) ? slug : null} />
}

const select = (slug: string | null) => {
  const url = new URL(window.location.href)
  if (slug) {
    url.searchParams.set('trail', slug)
  } else {
    url.searchParams.delete('trail')
  }
  url.hash = ''
  window.history.replaceState(null, '', url)
}

function Explorer({trails, view, selected}: ExplorerProps & {selected: string | null}) {
  return (
    <section
      id="map"
      aria-label="Trail map"
      className="grid scroll-mt-4 bg-paper-deep lg:h-[min(82svh,52rem)] lg:grid-cols-[minmax(20rem,26rem)_minmax(0,1fr)]"
    >
      <div className="h-[62svh] lg:order-2 lg:h-full">
        <ParkMap trails={trails} view={view} selected={selected} onSelect={select} />
      </div>
      <div className="flex flex-col lg:overflow-y-auto">
        <ul className="flex flex-col">
          {trails.map(({slug, name, color, difficulty, elevationGain, length}) => (
            <li key={slug}>
              <button
                type="button"
                aria-pressed={slug === selected}
                onClick={() => select(slug === selected ? null : slug)}
                className="grid w-full cursor-pointer grid-cols-[auto_1fr] items-center gap-x-4 px-gutter py-4 text-left transition-colors hover:bg-paper focus-visible:-outline-offset-4 aria-pressed:bg-moss aria-pressed:text-paper"
              >
                <span
                  aria-hidden
                  className={`row-span-2 h-12 w-2.5 rounded-full outline-2 outline-paper ${trailDots[color]}`}
                />
                <span className="font-sign text-lead font-semibold">{name}</span>
                <span className="text-small">
                  {difficultyLabels[difficulty]}, {length}, {elevationGain} m climb
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          disabled={!selected}
          onClick={() => select(null)}
          className="mt-auto min-h-12 cursor-pointer px-gutter py-4 text-left font-sign font-semibold underline decoration-2 underline-offset-8 disabled:invisible"
        >
          Show the whole park
        </button>
      </div>
    </section>
  )
}
