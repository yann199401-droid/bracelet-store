import { GuideLinks } from '@/components/LanternGuide'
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
    title: en ? 'Wholesale Japanese Lanterns & Korean Designs' : '日韩灯笼',
    description: en ? 'Compare round and long Japanese lanterns, restaurant lettering and Korean designs. Standard designs from 10 pieces. LN series from 200 pieces.' : '浏览适合餐饮门店和室内陈列的日韩风格灯笼，包含圆形、长形和文字印花款。',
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
          <Link className="timing-link" href="/products/lanterns/standard">Standard lanterns from 10 pieces · Buddha’s Birthday, vintage prints and family crests →</Link>
          <h1 className="mt-4 text-4xl">{en ? 'Japanese & Korean Lanterns' : '日韩灯笼'}</h1>
          <p className="mt-3 max-w-xl text-stone-700">{en
            ? 'Choose Japanese lanterns for a restaurant entrance or shop window, from plum blossom prints to ramen designs. The collection also includes Korean lettering.'
            : '从竹影、梅枝到日文餐饮和韩文门店字样，选择适合门店悬挂或室内陈列的灯笼。' }</p>
          <p className="mt-3 text-sm font-medium text-stone-700">
            {en ? `LN series · MOQ ${LANTERN_MINIMUM_QUANTITY} pcs · Lead time ${LANTERN_LEAD_TIME} days` : `${LANTERN_MINIMUM_QUANTITY} 个起订 · 交期 ${LANTERN_LEAD_TIME} 天`}
          </p>
        </div>
      </header>
      <div className="timing-shell pt-5">
        <Link href="/wholesale/restaurants" className="timing-button mb-5">Wholesale Japanese restaurant lanterns</Link>
        <Link href={lanternOrderSheetPath} className="timing-link mb-2 block text-sm font-semibold">View the shareable bulk order sheet</Link>
        <Link href={lanternGuidePath} className="timing-link text-sm">
          {en ? 'Restaurant lantern size and bulk-order guide' : '餐厅灯笼尺寸与批量采购指南（英文）'}
        </Link>
        {en && <Link href="/guides/buying/restaurant-lanterns" className="timing-link mt-2 block">Round vs. long lanterns and bulk-order checklist</Link>}
      </div>
      {en && !shape && <section id="flowers" className="timing-shell scroll-mt-24 pt-8">
        <h2 className="text-2xl">Floral designs for windows and entrances</h2>
        <Link className="timing-link mt-3 inline-block" href="/guides/japanese-flower-lanterns">Compare Japanese flower lanterns and sizes →</Link>
        <p className="mt-3 max-w-3xl leading-7">For a tall window, compare the branching pattern on the <Link className="timing-link" href={lanternSourceLink(path+'/plum-blossom',source)}>plum blossom lantern</Link> with the single emblem on the <Link className="timing-link" href={lanternSourceLink(path+'/red-plum-crest',source)}>red plum crest lantern</Link>. Both long designs come in six listed sizes, from 26 to 80 cm high.</p>
        <p className="mt-2 max-w-3xl leading-7">Prefer a round silhouette? Ask for the diameter and hanging height of the <Link className="timing-link" href={lanternSourceLink(path+'/red-floral-round',source)}>round floral crest lantern</Link> before planning the spacing. Round models have their own dimensions.</p>
      </section>}
      <div className="timing-shell py-8">
        {en && <GuideLinks lang="en"/>}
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
