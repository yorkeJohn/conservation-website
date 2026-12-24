'use client'

import Link from 'next/link'
import {useState} from 'react'

export interface TrailSignItem {
  slug: string
  name: string
  detail: string
  line: string
  start: number[]
}

/* the park's trails drawn from their real coordinates; pointing at a name lights up its line */
export function TrailSign({trails, width, height}: {trails: TrailSignItem[]; width: number; height: number}) {
  const [active, setActive] = useState(trails[0]?.slug)

  return (
    <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <ul>
        {trails.map(({slug, name, detail}) => (
          <li key={slug}>
            <Link
              href={`/trails?trail=${slug}`}
              className="group block py-4"
              onPointerEnter={() => setActive(slug)}
              onFocus={() => setActive(slug)}
            >
              <span
                className={`block font-sign text-head font-semibold transition-colors ${slug === active ? 'text-ochre' : ''}`}
              >
                {name}
              </span>
              <span className="group-hover:underline">{detail}</span>
            </Link>
          </li>
        ))}
      </ul>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" role="img" aria-label="Outline of the park's trails">
        {[...trails]
          .sort((a, b) => Number(a.slug === active) - Number(b.slug === active))
          .map(({slug, line, start}) => (
            <g
              key={slug}
              className={`fill-none transition-colors duration-300 ${slug === active ? 'stroke-ochre' : 'stroke-paper/45'}`}
            >
              <path d={line} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />
              {slug === active && <circle cx={start[0]} cy={start[1]} r={13} strokeWidth={7} className="fill-bark" />}
            </g>
          ))}
      </svg>
    </div>
  )
}
