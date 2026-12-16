import { NextResponse } from 'next/server'

export function middleware(request) {
  const { pathname } = request.nextUrl
  const segment = pathname.split('/')[1]
  if (!['en', 'th', 'zh-hant', 'ja', 'ko'].includes(segment)) {
    const destination = request.nextUrl.clone()
    destination.pathname = pathname === '/' ? '/en' : '/en' + pathname
    return NextResponse.redirect(destination, 308)
  }

  const headers = new Headers(request.headers)
  headers.set('x-storefront-language', segment === 'zh-hant' ? 'zh-Hant' : segment)
  return NextResponse.next({ request: { headers } })
}

export const config = {
  matcher: ['/', '/practice', '/collections/timing', '/collections/incense-holders', '/collections/singing-bowls', '/guides/incense-holders', '/en/:path*', '/zh-hant/:path*', '/th/:path*', '/ja/:path*', '/ko/:path*'],
}
