import {RichText} from '@payloadcms/richtext-lexical/react'

import type {PrivacyPage} from '@/payload-types'

export function LegalPage({title, content}: Pick<PrivacyPage, 'title' | 'content'>) {
  return (
    <article className="wrap grid gap-x-16 gap-y-8 pt-14 pb-section lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-24">
      <h1 className="self-start text-head lg:sticky lg:top-8">{title}</h1>
      <div className="prose">
        <RichText data={content} disableContainer />
      </div>
    </article>
  )
}
