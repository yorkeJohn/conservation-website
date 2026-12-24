import '@fontsource-variable/national-park/wght.css'
import '@fontsource-variable/source-serif-4/wght.css'
import './styles.css'

import type {Metadata} from 'next'
import type {ReactNode} from 'react'

import {Announcements} from '@/components/Announcements'
import {Footer} from '@/components/Footer'
import {Header} from '@/components/Header'

const name = 'French Village Woodland Conservation'

export const metadata: Metadata = {
  title: {default: name, template: `%s | ${name}`},
  description: "Preserving Nova Scotia's nature and heritage",
  manifest: '/site.webmanifest',
  icons: {icon: '/favicon.ico', apple: '/apple-touch-icon.png'}
}

export default function SiteLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-paper focus:px-4 focus:py-3"
        >
          Skip to content
        </a>
        <Announcements />
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
