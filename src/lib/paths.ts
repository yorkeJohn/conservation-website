import path from 'path'

/* the database and uploads live together, so deleting this folder resets the site */
export const dataDir = path.resolve(process.env.DATA_DIR || 'data')
export const mediaDir = path.join(dataDir, 'media')
export const databaseUrl = `file:${path.join(dataDir, 'site.db')}`
