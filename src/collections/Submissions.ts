import type {CollectionConfig} from 'payload'

import {signedIn} from '@/lib/access'
import {dataDir} from '@/lib/paths'

/* messages from the feedback and green burial forms, which only signed-in editors can see */
export const Submissions: CollectionConfig = {
  slug: 'submissions',
  access: {read: signedIn, create: signedIn, update: signedIn, delete: signedIn},
  defaultSort: '-createdAt',
  admin: {useAsTitle: 'name', defaultColumns: ['name', 'form', 'createdAt'], group: 'Inbox'},
  fields: [
    {
      name: 'form',
      type: 'select',
      required: true,
      options: [
        {label: 'Feedback', value: 'feedback'},
        {label: 'Green burial', value: 'burial'}
      ]
    },
    {name: 'name', type: 'text', required: true, maxLength: 40},
    {name: 'email', type: 'email', required: true},
    {name: 'phone', type: 'text'},
    {name: 'message', type: 'textarea', required: true, maxLength: 5000},
    {name: 'photos', type: 'upload', relationTo: 'submission-photos', hasMany: true}
  ]
}

/* kept apart from the public images so that visitors' photos stay private */
export const SubmissionPhotos: CollectionConfig = {
  slug: 'submission-photos',
  access: {read: signedIn, create: signedIn, update: signedIn, delete: signedIn},
  admin: {group: 'Inbox'},
  upload: {staticDir: `${dataDir}/submission-photos`, mimeTypes: ['image/jpeg', 'image/png', 'image/webp']},
  fields: []
}
