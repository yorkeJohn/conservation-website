import Link from 'next/link'

import {getGlobal} from '@/lib/content'

const links = [
  ['/feedback', 'Send feedback'],
  ['/disclaimer', 'Disclaimer'],
  ['/privacy', 'Privacy policy']
]

export async function Footer() {
  const {address, phone, instagram, facebook} = await getGlobal('footer')

  return (
    <footer className="bg-moss-deep pt-20 pb-8 text-paper">
      <div className="wrap">
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-body">Find us</h2>
            <address className="mt-2 whitespace-pre-line not-italic">{address}</address>
          </div>
          <div>
            <h2 className="text-body">Call us</h2>
            <a className="mt-2 block hover:underline" href={`tel:${phone.replace(/[^\d+]/g, '')}`}>
              {phone}
            </a>
          </div>
          <div>
            <h2 className="text-body">Follow along</h2>
            <ul className="mt-2">
              {instagram && (
                <li>
                  <a className="hover:underline" href={`https://instagram.com/${instagram}`}>
                    Instagram
                  </a>
                </li>
              )}
              {facebook && (
                <li>
                  <a className="hover:underline" href={`https://facebook.com/${facebook}`}>
                    Facebook
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div>
            <h2 className="text-body">More</h2>
            <ul className="mt-2">
              {links.map(([href, label]) => (
                <li key={href}>
                  <Link className="hover:underline" href={href}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p
          aria-hidden
          className="mt-20 font-sign text-[14.6vw] lg:text-[15.2vw] leading-[0.85] font-semibold tracking-tight whitespace-nowrap min-[100rem]:text-[15.4rem]"
        >
          French Village
        </p>
        <p className="mt-10 max-w-[75ch] text-small">
          A volunteer project by{' '}
          <a className="underline underline-offset-4" href="https://github.com/larixsw">
            Larix Software
          </a>{' '}
          with{' '}
          <a className="underline underline-offset-4" href="https://www.smu.ca/">
            Saint Mary&apos;s University
          </a>
          , Halifax, Nova Scotia.
        </p>
      </div>
    </footer>
  )
}
