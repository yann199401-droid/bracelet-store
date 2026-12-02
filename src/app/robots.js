import { siteUrl } from '@/lib/seo'

const privatePaths = ['/api/', '/admin', '/checkout', '/order/', '/payment/']

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: privatePaths },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: privatePaths },
    ],
    sitemap: siteUrl('/sitemap.xml'),
  }
}
