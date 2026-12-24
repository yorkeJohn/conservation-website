import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'

import {MessageForm} from '@/components/MessageForm'
import {PageIntro} from '@/components/PageIntro'
import {Photo} from '@/components/Photo'
import {getGlobal} from '@/lib/content'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('feedback-page')).title})

export default async function FeedbackPage() {
  const page = await getGlobal('feedback-page')

  return (
    <>
      <PageIntro title={page.title}>
        <RichText data={page.content} disableContainer />
      </PageIntro>
      <div className="wrap grid items-start gap-x-16 gap-y-12 pb-section lg:grid-cols-2">
        <MessageForm form="feedback" />
        <Photo image={page.image!} sizes="(min-width: 64rem) 50vw, 100vw" className="aspect-4/5 w-full object-cover" />
      </div>
    </>
  )
}
