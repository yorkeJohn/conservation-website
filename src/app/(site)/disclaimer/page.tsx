import type {Metadata} from 'next'

import {LegalPage} from '@/components/LegalPage'
import {getGlobal} from '@/lib/content'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('disclaimer-page')).title})

export default async function DisclaimerPage() {
  return <LegalPage {...await getGlobal('disclaimer-page')} />
}
