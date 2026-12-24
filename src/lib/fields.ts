import type {Field} from 'payload'

export const slugField: Field = {
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  index: true,
  admin: {position: 'sidebar', description: 'Used in the page address, e.g. "white-pine"'},
  validate: (value: unknown) =>
    (typeof value === 'string' && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value)) ||
    'Use lowercase letters, numbers and single hyphens'
}

export const imageField = (required = true): Field => ({
  name: 'image',
  type: 'upload',
  relationTo: 'media',
  required
})
