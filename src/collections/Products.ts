import type {CollectionConfig} from 'payload'

import {publicContent} from '@/lib/access'
import {imageField, slugField} from '@/lib/fields'
import {refreshCollection} from '@/lib/revalidate'

export const Products: CollectionConfig = {
  slug: 'products',
  labels: {singular: 'Product or service', plural: 'Products and services'},
  access: publicContent,
  hooks: refreshCollection,
  defaultSort: 'title',
  admin: {useAsTitle: 'title', defaultColumns: ['title', 'kind', 'source'], group: 'Content'},
  fields: [
    {name: 'title', type: 'text', required: true},
    slugField,
    imageField(),
    {
      name: 'kind',
      type: 'select',
      required: true,
      defaultValue: 'product',
      options: [
        {label: 'Product', value: 'product'},
        {label: 'Service', value: 'service'}
      ]
    },
    {
      name: 'source',
      type: 'text',
      admin: {description: 'Who makes it', condition: data => data?.kind === 'product'}
    },
    {name: 'summary', type: 'textarea', required: true, admin: {description: 'Shown in the product list'}},
    {name: 'description', type: 'richText', required: true}
  ]
}
