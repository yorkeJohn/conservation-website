import type {Access, CollectionConfig, GlobalConfig} from 'payload'

export const anyone: Access = () => true
export const signedIn: Access = ({req}) => Boolean(req.user)

/* anyone can read the site's content, but only signed-in editors can change it */
export const publicContent: CollectionConfig['access'] = {
  read: anyone,
  create: signedIn,
  update: signedIn,
  delete: signedIn
}

export const publicGlobal: GlobalConfig['access'] = {
  read: anyone,
  update: signedIn
}
