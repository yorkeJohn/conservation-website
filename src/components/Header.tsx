'use client'

import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useState} from 'react'

import {Logo} from './Logo'

const links = [
  ['/trails', 'Trails'],
  ['/ecosystem', 'Ecosystem'],
  ['/products', 'Products & services'],
  ['/green-burial', 'Green burial'],
  ['/gallery', 'Gallery']
]

export function Header() {
  const pathname = usePathname()
  /* remembering where the menu was opened closes it as soon as the page changes */
  const [openOn, setOpenOn] = useState<string | null>(null)
  const isOpen = openOn === pathname

  return (
    <header className="bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 py-4">
        <Logo />
        <button
          type="button"
          className="-mr-3 min-h-12 cursor-pointer px-3 font-sign font-semibold lg:hidden"
          aria-expanded={isOpen}
          aria-controls="site-menu"
          onClick={() => setOpenOn(isOpen ? null : pathname)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
        <nav
          id="site-menu"
          aria-label="Main"
          className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col pt-4 pb-2 lg:flex lg:w-auto lg:flex-row lg:gap-8 lg:p-0`}
        >
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname.startsWith(href) ? 'page' : undefined}
              className="py-3 font-sign font-medium decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
