import {type NextRequest, NextResponse} from 'next/server'

import {isEditingEnabled} from '@/lib/admin'

const isImage = (pathname: string) => pathname.startsWith('/api/media/file/')

/* while editing is off, visitors can only read pages and images: no admin, no API, no writes of any kind */
export function proxy({method, nextUrl: {pathname}}: NextRequest) {
  if (isEditingEnabled()) {
    return NextResponse.next()
  }
  const isRead = method === 'GET' || method === 'HEAD'
  const isPayload = /^\/(admin|api)(\/|$)/.test(pathname) && !isImage(pathname)
  return isRead && !isPayload ? NextResponse.next() : new NextResponse(null, {status: 404})
}
