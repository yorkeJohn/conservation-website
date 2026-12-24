import type {Payload} from 'payload'

/*
 * The public site never accepts input. In production, editing is switched off altogether unless
 * whoever runs the site sets both of these. See src/proxy.ts for what that blocks.
 */
export const adminCredentials = () => {
  const {ADMIN_EMAIL: email, ADMIN_PASSWORD: password} = process.env
  return email && password ? {email, password} : null
}

export const isEditingEnabled = () => process.env.NODE_ENV !== 'production' || adminCredentials() !== null

/* without this, Payload would let the first visitor to /admin create the admin account */
export const createFirstAdmin = async (payload: Payload) => {
  const credentials = adminCredentials()
  /* builds start several copies of Payload at once, which would race to create the same user */
  if (!credentials || process.env.NEXT_PHASE === 'phase-production-build') {
    return
  }
  const {totalDocs} = await payload.count({collection: 'users'})
  if (totalDocs === 0) {
    await payload.create({collection: 'users', data: credentials})
    payload.logger.info(`Created the admin user ${credentials.email}`)
  }
}
