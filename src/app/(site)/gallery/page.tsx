import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'

import {FilteredWall} from '@/components/FilteredWall'
import {PageIntro} from '@/components/PageIntro'
import {Photo} from '@/components/Photo'
import {getGallery, getGalleryTags, getGlobal} from '@/lib/content'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('gallery-page')).title})

/* photo dates have no time of day, so they are read as UTC to stop them slipping to the day before */
const dateFormat = new Intl.DateTimeFormat('en-CA', {dateStyle: 'long', timeZone: 'UTC'})

export default async function GalleryPage() {
  const [page, images, tags] = await Promise.all([getGlobal('gallery-page'), getGallery(), getGalleryTags()])

  return (
    <>
      <PageIntro title={page.title}>
        <RichText data={page.content} disableContainer />
      </PageIntro>
      <FilteredWall
        label="Filter photos"
        filters={tags.map(({name}) => name)}
        items={images.map(item => ({
          id: item.id,
          tags: (item.tags ?? []).flatMap(tag => (typeof tag === 'number' ? [] : [tag.name])),
          content: (
            <figure>
              <Photo
                image={item.image}
                sizes="(min-width: 80rem) 30vw, (min-width: 40rem) 50vw, 100vw"
                className="w-full"
              />
              <figcaption className="mt-3">
                <p className="font-sign font-semibold">{item.caption}</p>
                <p className="text-small">
                  {item.author}, {dateFormat.format(new Date(item.dateTaken))}
                </p>
              </figcaption>
            </figure>
          )
        }))}
      />
    </>
  )
}
