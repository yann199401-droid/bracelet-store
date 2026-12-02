import { NextResponse } from 'next/server'

export function middleware(request) {
  const headers = new Headers(request.headers)
  const segment = request.nextUrl.pathname.split('/')[1]
  const lang = segment === 'zh-hant' ? 'zh-Hant' : ['en', 'th'].includes(segment) ? segment : 'zh'
  headers.set('x-storefront-language', lang)
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ['/', '/practice', '/collections/timing', '/collections/incense-holders', '/collections/singing-bowls', '/guides/incense-holders', '/en/:path*', '/zh-hant/:path*', '/th/:path*'],
}
