import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'

import {Photo} from '@/components/Photo'
import {getGlobal} from '@/lib/content'
import {phoneLink} from '@/lib/labels'

export const generateMetadata = async (): Promise<Metadata> => ({title: 'Green burial'})

export default async function GreenBurialPage() {
  const [page, {phone, address}] = await Promise.all([getGlobal('burial-page'), getGlobal('footer')])

  return (
    <>
      <article className="wrap pt-14 pb-section lg:pt-24">
        <h1 className="max-w-[18ch] text-display">{page.title}</h1>
        <div className="mt-12 grid items-start gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <Photo
            image={page.image!}
            sizes="(min-width: 64rem) 45vw, 100vw"
            preload
            className="w-full lg:sticky lg:top-8"
          />
          <div className="prose [&>p:first-child]:text-lead">
            <RichText data={page.content} disableContainer />
          </div>
        </div>
      </article>
      <section id="contact" className="bg-paper-deep py-section">
        <div className="wrap grid items-end gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <h2 className="text-head">Talk to a volunteer</h2>
          <div>
            <a href={phoneLink(phone)} className="font-sign text-head font-semibold hover:text-moss hover:underline">
              {phone}
            </a>
            <address className="mt-4 whitespace-pre-line not-italic">{address}</address>
          </div>
        </div>
      </section>
    </>
  )
}
