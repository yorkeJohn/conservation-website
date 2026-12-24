import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'
import Link from 'next/link'

import {ConservationStatus} from '@/components/ConservationStatus'
import {FilteredWall} from '@/components/FilteredWall'
import {PageIntro} from '@/components/PageIntro'
import {Photo} from '@/components/Photo'
import {getGlobal, getOrganisms} from '@/lib/content'
import {organismTypeLabels} from '@/lib/labels'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('ecosystem-page')).title})

export default async function EcosystemPage() {
  const [page, organisms] = await Promise.all([getGlobal('ecosystem-page'), getOrganisms()])

  return (
    <>
      <PageIntro title={page.title}>
        <RichText data={page.content} disableContainer />
      </PageIntro>
      <FilteredWall
        label="Filter species"
        filters={Object.values(organismTypeLabels)}
        items={organisms.map(organism => ({
          id: organism.id,
          tags: [organismTypeLabels[organism.type]],
          content: (
            <Link href={`/ecosystem/${organism.slug}`} className="group block">
              <Photo
                image={organism.image}
                sizes="(min-width: 80rem) 30vw, (min-width: 40rem) 50vw, 100vw"
                className="w-full"
              />
              <h2 className="mt-4 text-lead group-hover:underline">{organism.name}</h2>
              <p className="italic">{organism.scientificName}</p>
              <p className="mt-1">
                <ConservationStatus status={organism.conservationStatus} />
              </p>
            </Link>
          )
        }))}
      />
    </>
  )
}
