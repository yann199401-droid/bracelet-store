import { NextResponse } from 'next/server'

export function middleware(request) {
  const headers = new Headers(request.headers)
  const segment = request.nextUrl.pathname.split('/')[1]
  const lang = segment === 'en' || segment === 'th' ? segment : 'zh'
  headers.set('x-storefront-language', lang)
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ['/', '/practice', '/guides/incense-holders', '/en/:path*', '/th/:path*'],
}
