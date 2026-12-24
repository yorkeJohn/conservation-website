import {revalidatePath} from 'next/cache'
import type {CollectionConfig, GlobalConfig} from 'payload'

/* scripts such as the seed run outside Next.js, where there are no pages to refresh */
export const revalidation = {enabled: true}

const refreshSite = () => {
  if (revalidation.enabled) {
    revalidatePath('/', 'layout')
  }
}

/* the site is small and content is shared between pages, so any edit refreshes all of it */
export const refreshCollection: CollectionConfig['hooks'] = {
  afterChange: [refreshSite],
  afterDelete: [refreshSite]
}

export const refreshGlobal: GlobalConfig['hooks'] = {
  afterChange: [refreshSite]
}
