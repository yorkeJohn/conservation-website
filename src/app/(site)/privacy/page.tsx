import type {Metadata} from 'next'

import {LegalPage} from '@/components/LegalPage'
import {getGlobal} from '@/lib/content'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('privacy-page')).title})

export default async function PrivacyPage() {
  return <LegalPage {...await getGlobal('privacy-page')} />
}
