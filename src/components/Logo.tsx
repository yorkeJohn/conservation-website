import Link from 'next/link'

import mark from '@/assets/logo.svg'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 font-sign leading-tight font-semibold">
      <span
        aria-hidden
        className="size-11 shrink-0 bg-current"
        style={{mask: `url(${mark.src}) center / contain no-repeat`}}
      />
      <span>
        French Village
        <br />
        Woodland Conservation
      </span>
    </Link>
  )
}
