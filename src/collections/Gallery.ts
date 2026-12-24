import type {CollectionConfig} from 'payload'

import {publicContent} from '@/lib/access'
import {imageField} from '@/lib/fields'
import {refreshCollection} from '@/lib/revalidate'

export const GalleryTags: CollectionConfig = {
  slug: 'gallery-tags',
  access: publicContent,
  hooks: refreshCollection,
  defaultSort: 'name',
  admin: {useAsTitle: 'name', group: 'Content'},
  fields: [{name: 'name', type: 'text', required: true, unique: true}]
}

export const GalleryImages: CollectionConfig = {
  slug: 'gallery-images',
  access: publicContent,
  hooks: refreshCollection,
  defaultSort: '-dateTaken',
  admin: {useAsTitle: 'caption', defaultColumns: ['caption', 'author', 'dateTaken'], group: 'Content'},
  fields: [
    imageField(),
    {name: 'caption', type: 'text', required: true, maxLength: 100},
    {name: 'author', type: 'text', required: true},
    {name: 'dateTaken', type: 'date', required: true, admin: {date: {pickerAppearance: 'dayOnly'}}},
    {name: 'tags', type: 'relationship', relationTo: 'gallery-tags', hasMany: true}
  ]
}
