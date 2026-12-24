import type {CollectionConfig} from 'payload'

import {signedIn} from '@/lib/access'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {useAsTitle: 'email', group: 'Admin'},
  access: {read: signedIn, create: signedIn, update: signedIn, delete: signedIn},
  fields: [{name: 'name', type: 'text'}]
}
