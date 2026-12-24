import {randomBytes} from 'crypto'
import fs from 'fs'
import path from 'path'
import {sqliteAdapter} from '@payloadcms/db-sqlite'
import {lexicalEditor} from '@payloadcms/richtext-lexical'
import {buildConfig} from 'payload'
import sharp from 'sharp'

import {Announcements} from '@/collections/Announcements'
import {GalleryImages, GalleryTags} from '@/collections/Gallery'
import {Media} from '@/collections/Media'
import {Organisms} from '@/collections/Organisms'
import {Products} from '@/collections/Products'
import {SubmissionPhotos, Submissions} from '@/collections/Submissions'
import {Trails} from '@/collections/Trails'
import {Users} from '@/collections/Users'
import {globals} from '@/globals'
import {databaseUrl, dataDir} from '@/lib/paths'

const src = path.resolve('src')
fs.mkdirSync(dataDir, {recursive: true})

/* a fixed secret keeps you signed in across dev reloads; production must never use it */
const fallbackSecret = process.env.NODE_ENV === 'production' ? randomBytes(32).toString('hex') : 'local-development'

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || fallbackSecret,
  admin: {
    user: Users.slug,
    importMap: {baseDir: src},
    meta: {titleSuffix: ' | French Village Conservation'}
  },
  collections: [
    Announcements,
    Trails,
    Organisms,
    Products,
    GalleryImages,
    GalleryTags,
    Media,
    Submissions,
    SubmissionPhotos,
    Users
  ],
  globals,
  editor: lexicalEditor(),
  graphQL: {disable: true},
  /* the schema only ever changes through migrations, so every copy of the database is built the same way */
  db: sqliteAdapter({
    client: {url: databaseUrl},
    push: false,
    migrationDir: path.join(src, 'migrations')
  }),
  typescript: {outputFile: path.join(src, 'payload-types.ts')},
  sharp
})
