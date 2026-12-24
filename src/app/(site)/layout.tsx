import type {Metadata} from 'next'
import type {ReactNode} from 'react'

export const metadata: Metadata = {
  title: 'French Village Woodland Conservation',
  description: "Preserving Nova Scotia's Nature and Heritage"
}

export default function SiteLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
