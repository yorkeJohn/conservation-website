import {RichText} from '@payloadcms/richtext-lexical/react'
import type {Metadata} from 'next'
import Link from 'next/link'

import {PageIntro} from '@/components/PageIntro'
import {Photo} from '@/components/Photo'
import {type ExplorerTrail, TrailExplorer} from '@/components/TrailExplorer'
import {TrailPreviewMap} from '@/components/TrailPreviewMap'
import {getGlobal, getTrails} from '@/lib/content'
import {lengthKm} from '@/lib/geo'
import {difficultyLabels} from '@/lib/labels'
import type {Trail} from '@/payload-types'

export const generateMetadata = async (): Promise<Metadata> => ({title: (await getGlobal('trails-page')).title})

export default async function TrailsPage() {
  const [page, view, trails] = await Promise.all([getGlobal('trails-page'), getGlobal('map'), getTrails()])

  /* only what the maps need, so that descriptions and photos aren't sent to the browser twice */
  const mapTrails = trails.map(({slug, name, color, path, difficulty, elevationGain}): ExplorerTrail => ({
    slug,
    name,
    color,
    path,
    difficulty,
    elevationGain,
    length: `${lengthKm(path.coordinates).toFixed(1)} km`
  }))

  return (
    <>
      <PageIntro title={page.title}>
        <RichText data={page.content} disableContainer />
      </PageIntro>
      <TrailExplorer trails={mapTrails} view={{latitude: view.latitude, longitude: view.longitude, zoom: view.zoom}} />
      <div className="wrap grid gap-y-24 py-section lg:gap-y-32">
        {trails.map((trail, i) => (
          <TrailStory key={trail.id} trail={trail} mapTrail={mapTrails[i]} />
        ))}
      </div>
    </>
  )
}

function TrailStory({trail, mapTrail}: {trail: Trail; mapTrail: ExplorerTrail}) {
  const facts = [
    ['Length', mapTrail.length],
    ['Climb', `${trail.elevationGain} m`],
    ['Difficulty', difficultyLabels[trail.difficulty]]
  ]

  return (
    <article id={trail.slug} className="grid items-start gap-x-12 gap-y-8 lg:grid-cols-12">
      <Photo
        image={trail.image}
        sizes="(min-width: 64rem) 58vw, 100vw"
        className="aspect-4/3 w-full object-cover lg:col-span-7"
      />
      <div className="lg:col-span-5">
        <h2 className="text-head">{trail.name}</h2>
        <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="font-sign font-semibold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="prose mt-5">
          <RichText data={trail.description} disableContainer />
        </div>
        <Link href={`/trails?trail=${trail.slug}#map`} className="group mt-8 block">
          <div className="aspect-2/1 overflow-hidden bg-paper-deep">
            <TrailPreviewMap trail={mapTrail} />
          </div>
          <span className="mt-3 inline-block font-sign font-semibold underline decoration-2 underline-offset-8 group-hover:text-moss">
            Show {trail.name} on the park map
          </span>
        </Link>
      </div>
    </article>
  )
}
