import type {CollectionConfig} from 'payload'

import {publicContent} from '@/lib/access'

export const Announcements: CollectionConfig = {
  slug: 'announcements',
  access: publicContent,
  admin: {useAsTitle: 'text', defaultColumns: ['text', 'tone', 'active'], group: 'Content'},
  fields: [
    {name: 'text', type: 'text', required: true},
    {
      name: 'tone',
      type: 'select',
      required: true,
      defaultValue: 'news',
      options: [
        {label: 'News', value: 'news'},
        {label: 'Caution', value: 'caution'}
      ]
    },
    {name: 'active', type: 'checkbox', defaultValue: true}
  ]
}
