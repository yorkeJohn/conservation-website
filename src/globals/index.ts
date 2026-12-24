import type {Field, GlobalConfig} from 'payload'

import {publicGlobal} from '@/lib/access'
import {imageField} from '@/lib/fields'
import {refreshGlobal} from '@/lib/revalidate'

const page = (slug: string, label: string, extra: Field[] = []): GlobalConfig => ({
  slug,
  label,
  access: publicGlobal,
  hooks: refreshGlobal,
  admin: {group: 'Pages'},
  fields: [{name: 'title', type: 'text', required: true}, ...extra, {name: 'content', type: 'richText', required: true}]
})

const MapView: GlobalConfig = {
  slug: 'map',
  label: 'Trail map',
  access: publicGlobal,
  hooks: refreshGlobal,
  admin: {group: 'Settings'},
  fields: [
    {
      type: 'row',
      fields: [
        {name: 'latitude', type: 'number', required: true, min: -90, max: 90},
        {name: 'longitude', type: 'number', required: true, min: -180, max: 180}
      ]
    },
    {
      name: 'zoom',
      type: 'number',
      required: true,
      min: 8,
      max: 18,
      admin: {description: 'How close the park-wide view starts. Higher is closer.'}
    }
  ]
}

const Footer: GlobalConfig = {
  slug: 'footer',
  access: publicGlobal,
  hooks: refreshGlobal,
  admin: {group: 'Settings'},
  fields: [
    {name: 'address', type: 'textarea', required: true},
    {name: 'phone', type: 'text', required: true},
    {name: 'instagram', type: 'text', admin: {description: 'Handle, without the @'}},
    {name: 'facebook', type: 'text', admin: {description: 'Handle, without the @'}}
  ]
}

export const globals: GlobalConfig[] = [
  page('home', 'Home', [
    {name: 'intro', type: 'text', required: true, admin: {description: 'One sentence under the title'}},
    {name: 'heroImage', type: 'upload', relationTo: 'media', required: true},
    {name: 'aboutTitle', type: 'text', required: true},
    imageField()
  ]),
  page('trails-page', 'Trails'),
  page('ecosystem-page', 'Ecosystem'),
  page('products-page', 'Products and services'),
  page('burial-page', 'Green burial', [imageField()]),
  page('gallery-page', 'Gallery'),
  page('feedback-page', 'Feedback', [imageField()]),
  page('privacy-page', 'Privacy policy'),
  page('disclaimer-page', 'Disclaimer'),
  MapView,
  Footer
]
