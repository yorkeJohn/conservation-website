import type {CollectionConfig} from 'payload'

import {publicContent} from '@/lib/access'
import {mediaDir} from '@/lib/paths'
import {refreshCollection} from '@/lib/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {singular: 'Image', plural: 'Images'},
  access: publicContent,
  hooks: refreshCollection,
  admin: {group: 'Content'},
  upload: {staticDir: mediaDir, mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif']},
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {description: 'Describe the image for people who cannot see it'}
    }
  ]
}
