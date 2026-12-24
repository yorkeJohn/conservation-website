import type {CollectionConfig} from 'payload'

import {publicContent} from '@/lib/access'
import {imageField, slugField} from '@/lib/fields'
import {refreshCollection} from '@/lib/revalidate'

export const Organisms: CollectionConfig = {
  slug: 'organisms',
  access: publicContent,
  hooks: refreshCollection,
  defaultSort: 'name',
  admin: {useAsTitle: 'name', defaultColumns: ['name', 'type', 'conservationStatus'], group: 'Content'},
  fields: [
    {name: 'name', type: 'text', required: true},
    {name: 'scientificName', type: 'text', required: true},
    slugField,
    imageField(),
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        {label: 'Flora', value: 'flora'},
        {label: 'Fauna', value: 'fauna'},
        {label: 'Fungi', value: 'fungi'}
      ]
    },
    {
      name: 'conservationStatus',
      type: 'select',
      required: true,
      defaultValue: 'NC',
      options: [
        {label: 'Not Classified', value: 'NC'},
        {label: 'Least Concern', value: 'LC'},
        {label: 'Near Threatened', value: 'NT'},
        {label: 'Vulnerable', value: 'VU'},
        {label: 'Endangered', value: 'EN'},
        {label: 'Critically Endangered', value: 'CE'},
        {label: 'Extinct in the Wild', value: 'EW'},
        {label: 'Extinct', value: 'EX'}
      ]
    },
    {name: 'description', type: 'richText', required: true}
  ]
}
