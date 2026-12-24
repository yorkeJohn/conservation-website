import fs from 'fs'
import path from 'path'
import config from '@payload-config'
import {convertMarkdownToLexical, editorConfigFactory} from '@payloadcms/richtext-lexical'
import {getPayload} from 'payload'

import {dataDir} from '@/lib/paths'
import {revalidation} from '@/lib/revalidate'
import type {Announcement, Config, GalleryImage, Organism, Product, Trail} from '@/payload-types'

/*
 * Rebuilds the database and uploads from the files in seed/.
 * Records are JSON, prose is Markdown, and trail paths are GeoJSON.
 */

type WithImage<T, K extends keyof T> = Pick<T, K> & {image: string}
type PageSlug = Extract<keyof Config['globals'], 'home' | `${string}-page`>

const seedDir = path.resolve('seed')
const read = (file: string) => fs.readFileSync(path.join(seedDir, file), 'utf8')
const readJson = <T>(file: string): T => JSON.parse(read(file))

for (const name of ['site.db', 'site.db-shm', 'site.db-wal', 'site.db-journal', 'media', 'submission-photos']) {
  fs.rmSync(path.join(dataDir, name), {recursive: true, force: true})
}

revalidation.enabled = false
const payload = await getPayload({config})
await payload.db.migrate()

const editorConfig = await editorConfigFactory.default({config: payload.config})
const richText = (file: string) => convertMarkdownToLexical({editorConfig, markdown: read(file)})

/* one at a time, so that every run gives each record the same id */
const imageIds = new Map<string, number>()
for (const [file, alt] of Object.entries(readJson<Record<string, string>>('images.json'))) {
  const image = await payload.create({
    collection: 'media',
    data: {alt},
    filePath: path.join(seedDir, 'images', file)
  })
  imageIds.set(file, image.id)
}

const image = (file: string) => {
  const id = imageIds.get(file)
  if (!id) {
    throw new Error(`${file} is not listed in seed/images.json`)
  }
  return id
}

type TrailSeed = WithImage<Trail, 'slug' | 'name' | 'difficulty' | 'elevationGain' | 'color'>
for (const trail of readJson<TrailSeed[]>('trails.json')) {
  await payload.create({
    collection: 'trails',
    data: {
      ...trail,
      image: image(trail.image),
      description: richText(`trails/${trail.slug}.md`),
      path: readJson<Trail['path']>(`trails/${trail.slug}.geojson`)
    }
  })
}

type OrganismSeed = WithImage<Organism, 'slug' | 'name' | 'scientificName' | 'type' | 'conservationStatus'>
for (const organism of readJson<OrganismSeed[]>('organisms.json')) {
  await payload.create({
    collection: 'organisms',
    data: {
      ...organism,
      image: image(organism.image),
      description: richText(`organisms/${organism.slug}.md`)
    }
  })
}

type ProductSeed = WithImage<Product, 'slug' | 'title' | 'kind' | 'source' | 'summary'>
for (const product of readJson<ProductSeed[]>('products.json')) {
  await payload.create({
    collection: 'products',
    data: {
      ...product,
      image: image(product.image),
      description: richText(`products/${product.slug}.md`)
    }
  })
}

type GallerySeed = WithImage<GalleryImage, 'caption' | 'author' | 'dateTaken'> & {tags: string[]}
const gallery = readJson<GallerySeed[]>('gallery.json')
const tagIds = new Map<string, number>()
for (const name of [...new Set(gallery.flatMap(item => item.tags))].sort()) {
  const tag = await payload.create({collection: 'gallery-tags', data: {name}})
  tagIds.set(name, tag.id)
}
for (const item of gallery) {
  await payload.create({
    collection: 'gallery-images',
    data: {...item, image: image(item.image), tags: item.tags.map(name => tagIds.get(name)!)}
  })
}

for (const data of readJson<Pick<Announcement, 'text' | 'tone' | 'active'>[]>('announcements.json')) {
  await payload.create({collection: 'announcements', data})
}

type PageSeed = {title: string; intro?: string; aboutTitle?: string; heroImage?: string; image?: string}
for (const [slug, page] of Object.entries(readJson<Record<string, PageSeed>>('pages.json'))) {
  await payload.updateGlobal({
    slug: slug as PageSlug,
    data: {
      ...page,
      ...(page.heroImage && {heroImage: image(page.heroImage)}),
      ...(page.image && {image: image(page.image)}),
      content: richText(`pages/${slug}.md`)
    }
  })
}

const settings = readJson<Pick<Config['globals'], 'map' | 'footer'>>('settings.json')
await payload.updateGlobal({slug: 'map', data: settings.map})
await payload.updateGlobal({slug: 'footer', data: settings.footer})

const {ADMIN_EMAIL: email, ADMIN_PASSWORD: password} = process.env
if (email && password) {
  await payload.create({collection: 'users', data: {email, password}})
  payload.logger.info(`Created the admin user ${email}`)
} else {
  payload.logger.info('No ADMIN_EMAIL and ADMIN_PASSWORD set, so /admin will ask you to create the first user')
}

payload.logger.info('Seeded the site')
process.exit(0)
