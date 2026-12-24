import {withPayload} from '@payloadcms/next/withPayload'
import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  /* room for the photos people can attach to their feedback */
  experimental: {serverActions: {bodySizeLimit: '26mb'}},
  images: {
    localPatterns: [{pathname: '/api/media/file/**'}, {pathname: '/_next/static/media/**'}]
  },
  turbopack: {root: import.meta.dirname}
}

export default withPayload(nextConfig, {devBundleServerPackages: false})
