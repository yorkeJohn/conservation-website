import type {Metadata} from 'next'

import {ButtonLink} from '@/components/ButtonLink'
import {PageIntro} from '@/components/PageIntro'

export const metadata: Metadata = {title: 'Page not found'}

export default function NotFound() {
  return (
    <div className="pb-section">
      <PageIntro title="This path goes nowhere">
        <p>We couldn&apos;t find that page. It may have moved, or the address may be mistyped.</p>
      </PageIntro>
      <div className="wrap">
        <ButtonLink href="/">Back to the home page</ButtonLink>
      </div>
    </div>
  )
}
