import StructuredData from './StructuredData'
import { siteUrl } from '@/lib/seo'

export default function BreadcrumbData({ trail }) {
  return <StructuredData data={{
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(([name, href], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: siteUrl(href),
    })),
  }} />
}
