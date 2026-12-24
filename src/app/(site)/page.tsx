import {RichText} from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'

import {ButtonLink} from '@/components/ButtonLink'
import {Photo} from '@/components/Photo'
import {TrailSign} from '@/components/TrailSign'
import {getGlobal, getOrganisms, getTrails} from '@/lib/content'
import {lengthKm, toSvgPaths} from '@/lib/geo'
import {difficultyLabels} from '@/lib/labels'
import type {Organism} from '@/payload-types'

export default async function HomePage() {
  const home = await getGlobal('home')

  return (
    <>
      <section className="relative isolate flex min-h-[min(86svh,60rem)] flex-col justify-end overflow-hidden bg-moss-deep text-paper">
        <Photo
          image={home.heroImage}
          sizes="100vw"
          preload
          className="settle absolute inset-0 -z-20 size-full object-cover"
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-black/75 via-black/40 to-transparent" />
        <div className="wrap pt-40 pb-12 lg:pb-16">
          <h1 className="max-w-[24ch] text-display">{home.title}</h1>
          <p className="mt-6 max-w-[44ch] text-lead">{home.intro}</p>
          <div className="mt-8">
            <ButtonLink href="/trails" tone="paper">
              Explore the trails
            </ButtonLink>
          </div>
        </div>
      </section>

      <section id="about" className="wrap grid gap-x-16 gap-y-12 py-section lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h2 className="rise text-head">{home.aboutTitle}</h2>
          <div className="prose rise mt-8 [&>p:first-child]:text-lead">
            <RichText data={home.content} disableContainer />
          </div>
        </div>
        <Photo
          image={home.image!}
          sizes="(min-width: 64rem) 40vw, 100vw"
          className="rise aspect-4/5 size-full object-cover"
        />
      </section>

      <TrailsPreview />
      <EcosystemPreview />
      <BurialPreview />
    </>
  )
}

async function TrailsPreview() {
  const trails = await getTrails()
  const width = 800
  const {height, paths, starts} = toSvgPaths(
    trails.map(trail => trail.path.coordinates),
    width,
    20
  )

  return (
    <section className="bg-bark py-section text-paper">
      <div className="wrap">
        <h2 className="rise text-lead">Pick a trail</h2>
        <div className="mt-4">
          <TrailSign
            width={width}
            height={height}
            trails={trails.map((trail, i) => ({
              slug: trail.slug,
              name: trail.name,
              detail: `${difficultyLabels[trail.difficulty]}, ${lengthKm(trail.path.coordinates).toFixed(1)} km`,
              line: paths[i],
              start: starts[i]
            }))}
          />
        </div>
      </div>
    </section>
  )
}

async function EcosystemPreview() {
  const organisms = await getOrganisms()
  const firstOf = (type: Organism['type']) => organisms.find(organism => organism.type === type)
  const [fauna, flora, fungi] = [firstOf('fauna'), firstOf('flora'), firstOf('fungi')]

  return (
    <section className="wrap py-section">
      <div className="grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="rise text-head">Who lives here</h2>
          <p className="rise mt-5 mb-10 max-w-[46ch] text-lead">
            Plants, animals and fungi share these woods. Get to know them before you visit.
          </p>
          {fauna && <OrganismPhoto organism={fauna} shape="aspect-4/3" />}
        </div>
        <div className="grid gap-14 sm:grid-cols-2 sm:gap-8 lg:col-span-5 lg:row-span-2 lg:grid-cols-1 lg:content-between lg:gap-14">
          {flora && <OrganismPhoto organism={flora} shape="aspect-4/5 lg:aspect-4/3" />}
          {fungi && <OrganismPhoto organism={fungi} shape="aspect-4/5 lg:aspect-4/3" />}
        </div>
        <div className="self-end lg:col-span-7">
          <ButtonLink href="/ecosystem">See every species</ButtonLink>
        </div>
      </div>
    </section>
  )
}

function OrganismPhoto({organism, shape}: {organism: Organism; shape: string}) {
  return (
    <Link href={`/ecosystem/${organism.slug}`} className="group rise block">
      <div className="overflow-hidden">
        <Photo
          image={organism.image}
          sizes="(min-width: 64rem) 58vw, 100vw"
          className={`${shape} w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.03]`}
        />
      </div>
      <h3 className="mt-4 text-lead group-hover:underline">{organism.name}</h3>
      <p className="italic">{organism.scientificName}</p>
    </Link>
  )
}

function BurialPreview() {
  return (
    <section className="bg-moss py-section text-paper">
      <div className="wrap grid items-end gap-x-16 gap-y-8 lg:grid-cols-2">
        <h2 className="rise max-w-[16ch] text-display">A resting place in the woods</h2>
        <div className="rise">
          <p className="max-w-[46ch] text-lead">
            Green burial uses natural materials and no embalming, and every one helps pay for the care of the
            surrounding habitat.
          </p>
          <div className="mt-8">
            <ButtonLink href="/green-burial" tone="paper">
              Learn about green burial
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
