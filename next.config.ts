import {withPayload} from '@payloadcms/next/withPayload'
import type {NextConfig} from 'next'

const nextConfig: NextConfig = {
  /* the Docker image only needs the files the server actually uses */
  output: process.env.STANDALONE ? 'standalone' : undefined,
  outputFileTracingExcludes: {
    '/**': ['./seed/**', './src/**', './data/**', './node_modules/@img/sharp-*/**', './node_modules/@libsql/linux-*/**']
  },
  images: {
    localPatterns: [{pathname: '/api/media/file/**'}, {pathname: '/_next/static/media/**'}]
  },
  turbopack: {root: import.meta.dirname}
}

export default withPayload(nextConfig, {devBundleServerPackages: false})
