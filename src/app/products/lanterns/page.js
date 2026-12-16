import { storefrontAlternates } from '@/lib/storefront-paths'
import { lanternInquirySource, lanternSourceLink } from '@/lib/lantern-inquiry-source'
import Link from 'next/link'
import { getLocale } from '@/lib/i18n-server'
import LanternCard from './LanternCard'
import StructuredData from '@/components/ui/StructuredData'
import { lanternCatalogPath as path, lanternGuidePath, lanternOrderSheetPath, siteUrl } from '@/lib/seo'
import lanterns from './catalog.json'
import { LANTERN_LEAD_TIME, LANTERN_MINIMUM_QUANTITY } from '@/lib/lantern-specs'

const shapes = [
  { id: '', zh: '全部', en: 'All designs' },
  { id: 'round', zh: '圆形', en: 'Round' },
  { id: 'long', zh: '长形', en: 'Long' },
]

export function generateMetadata() {
  const en = getLocale() === 'en'
  return {
    openGraph: { images: [lanterns[0].image] },
    title: en ? 'Wholesale Japanese & Korean Lanterns' : '日韩灯笼',
    description: en ? 'Compare round and long lanterns for restaurants and shops. Minimum order 200 pieces. Lead time 15–20 days.' : '浏览适合餐饮门店和室内陈列的日韩风格灯笼，包含圆形、长形和文字印花款。',
    alternates: { canonical: path, languages: storefrontAlternates(path) },
  }
}

export default function LanternsPage({ searchParams }) {
  const locale = getLocale()
  const en = locale === 'en'
  const shape = shapes.find(({ id }) => id === searchParams?.shape)?.id || ''
  const source = lanternInquirySource(searchParams?.from) || path
  const items = shape ? lanterns.filter((item) => item.shape === shape) : lanterns

  return (
    <div className="timing-page">
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: en ? 'Japanese & Korean Lanterns' : '日韩灯笼',
        url: siteUrl(path),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: items.map((item, index) => ({
            '@type': 'ListItem', position: index + 1, name: item.name[locale], url: siteUrl(`${path}/${item.slug}`),
          })),
        },
      }} />
      <header className="border-b border-stone-200 bg-[#eee5d7]">
        <div className="timing-shell py-11">
          <Link href="/products" className="timing-link text-sm">{en ? 'All categories' : '全部品类'}</Link>
          <h1 className="mt-4 text-4xl">{en ? 'Japanese & Korean Lanterns' : '日韩灯笼'}</h1>
          <p className="mt-3 max-w-xl text-stone-700">{en
            ? 'Explore lanterns for shopfronts and interiors, from quiet botanical prints to restaurant lettering.'
            : '从竹影、梅枝到日文餐饮和韩文门店字样，选择适合门店悬挂或室内陈列的灯笼。' }</p>
          <p className="mt-3 text-sm font-medium text-stone-700">
            {en ? `MOQ ${LANTERN_MINIMUM_QUANTITY} pcs · Lead time ${LANTERN_LEAD_TIME} days` : `${LANTERN_MINIMUM_QUANTITY} 个起订 · 交期 ${LANTERN_LEAD_TIME} 天`}
          </p>
        </div>
      </header>
      <div className="timing-shell pt-5">
        <Link href="/wholesale" className="timing-button mb-5">Plan a wholesale order</Link>
        <Link href={lanternOrderSheetPath} className="timing-link mb-2 block text-sm font-semibold">View the shareable bulk order sheet</Link>
        <Link href={lanternGuidePath} className="timing-link text-sm">
          {en ? 'Restaurant lantern size and bulk-order guide' : '餐厅灯笼尺寸与批量采购指南（英文）'}
        </Link>
        {en && <Link href="/guides/buying/restaurant-lanterns" className="timing-link mt-2 block">Round vs. long lanterns and bulk-order checklist</Link>}
      </div>
      <div className="timing-shell py-8">
        <nav aria-label={en ? 'Lantern shapes' : '按灯笼形状筛选'} className="mb-6 flex flex-wrap gap-2">
          {shapes.map((item) => (
            <Link key={item.id} href={lanternSourceLink(item.id ? `${path}?shape=${item.id}` : path, source)}
              aria-current={item.id === shape ? 'page' : undefined}
              className={`timing-button ${item.id === shape ? '' : 'timing-button-secondary'}`}>
              {item[locale]}
            </Link>
          ))}
        </nav>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => <LanternCard key={item.slug} item={item} locale={locale} source={source} />)}
        </div>
      </div>
    </div>
  )
}
