import Link from 'next/link'
import type {ReactNode} from 'react'

import type {Media} from '@/payload-types'

import {Photo} from './Photo'

interface DetailProps {
  back: {href: string; label: string}
  title: string
  lead: ReactNode
  image: number | Media
  facts: [label: string, value: ReactNode][]
  children: ReactNode
}

/* one species or product: its photo beside its story */
export function Detail({back, title, lead, image, facts, children}: DetailProps) {
  return (
    <article className="wrap grid items-start gap-x-16 gap-y-10 pt-8 pb-section lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:pt-12">
      <Photo
        image={image}
        sizes="(min-width: 64rem) 50vw, 100vw"
        preload
        className="max-h-[80svh] w-full object-cover lg:sticky lg:top-8"
      />
      <div>
        <Link
          href={back.href}
          className="font-sign font-medium underline decoration-2 underline-offset-8 hover:text-moss"
        >
          {back.label}
        </Link>
        <h1 className="mt-8 text-head">{title}</h1>
        <p className="mt-4 max-w-[46ch] text-lead">{lead}</p>
        {facts.length > 0 && (
          <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="font-sign font-semibold">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="prose mt-8">{children}</div>
      </div>
    </article>
  )
}
