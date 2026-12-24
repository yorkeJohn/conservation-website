import {cache} from 'react'
import config from '@payload-config'
import {getPayload, type GlobalSlug} from 'payload'

import type {Media} from '@/payload-types'

const payload = () => getPayload({config})

export const getGlobal = cache(async <S extends GlobalSlug>(slug: S) => (await payload()).findGlobal({slug, depth: 1}))

export const getAnnouncements = cache(async () => {
  const {docs} = await (
    await payload()
  ).find({collection: 'announcements', where: {active: {equals: true}}, pagination: false})
  return docs
})

export const getTrails = cache(async () => {
  const {docs} = await (await payload()).find({collection: 'trails', depth: 1, pagination: false})
  return docs
})

export const getOrganisms = cache(async () => {
  const {docs} = await (await payload()).find({collection: 'organisms', depth: 1, pagination: false})
  return docs
})

export const getProducts = cache(async () => {
  const {docs} = await (await payload()).find({collection: 'products', depth: 1, pagination: false})
  return docs
})

export const getGallery = cache(async () => {
  const {docs} = await (await payload()).find({collection: 'gallery-images', depth: 1, pagination: false})
  return docs
})

export const getGalleryTags = cache(async () => {
  const {docs} = await (await payload()).find({collection: 'gallery-tags', pagination: false})
  return docs
})

/* relationships come back as ids unless they were populated, which every query above does */
export const asMedia = (value: number | Media | null | undefined): Media => {
  if (!value || typeof value === 'number') {
    throw new Error('Expected a populated image')
  }
  return value
}
