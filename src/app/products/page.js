import { detailPath } from '@/lib/catalog-details'
import { storefrontPath } from '@/lib/storefront-paths'
import Image from 'next/image'
import Link from 'next/link'
import { getLocale } from '@/lib/i18n-server'
import bracelets from '../collections/timing/catalog.json'
import lanterns from './lanterns/catalog.json'
import { newCollections } from '@/lib/new-collections'

export function generateMetadata() {
  const en = getLocale() === 'en'
  return {
    title: en ? 'Bracelets, Lanterns & Meditation Accessories' : '商品目录 · 珠串、灯笼与冥想用品',
    description: en ? 'Browse bracelets, Japanese and Korean style lanterns, incense holders and meditation singing bowls.' : '浏览「时间有迹」珠串、日韩灯笼、香座与香炉及冥想颂钵。',
    alternates: { canonical: '/products' },
  }
}

export default function ProductsPage({ searchParams }) {
  const locale = getLocale()
  const en = locale === 'en'
  const search = typeof searchParams?.search === 'string' ? searchParams.search.trim().slice(0, 80) : ''
  const categories = [
    { name: en ? 'Time in Detail bracelets' : '时间有迹珠串', href: '/collections/timing', image: bracelets[5].image, count: bracelets.length },
    { name: en ? 'Japanese & Korean Lanterns' : '日韩灯笼', href: '/products/lanterns', image: lanterns[0].image, count: lanterns.length },
    ...newCollections.map((item) => ({
      name: item.name[locale], href: item.href, summary: item.description[locale],
      image: item.image, imageAlt: item.imageAlt,
    })),
  ]
  const results = [
    ...newCollections,
    ...newCollections.flatMap(({ id, href, items }) => items.map((item) => ({
      ...item,
      description: { en: item.details.en.join(' '), zh: item.details.zh.join(' ') },
      image: item.images[0],
      imageAlt: item.name,
      href: detailPath(id, item.id) || `${href}#${item.id}`,
    }))),
    ...bracelets.map((item) => ({ ...item, description: item.material, href: `/collections/timing#${item.id}` })),
    ...lanterns.map((item) => ({ ...item, href: `/products/lanterns/${item.slug}` })),
  ].filter((item) => [item.code, item.id, ...Object.values(item.name), ...Object.values(item.description)]
    .some((value) => value?.toLowerCase().replace(/-/g, ' ').includes(search.toLowerCase().replace(/-/g, ' '))))

  return (
    <div className="timing-page">
      <div className="timing-shell py-10">
        <h1 className="timing-heading">{en ? 'Product catalog' : '商品目录'}</h1>
        <Link className="timing-link mb-6 inline-block" href="/product-reference">Compare product specifications & ordering FAQ →</Link>
        <form action="/products" className="mb-7 flex max-w-md items-end gap-2">
          <label className="min-w-0 flex-1 text-sm">
            {en ? 'Search designs' : '搜索款式'}
            <input type="search" name="search" defaultValue={search} maxLength={80}
              className="mt-1 block w-full rounded border border-stone-300 bg-white px-3 py-2" />
          </label>
          <button className="timing-button">{en ? 'Search' : '搜索'}</button>
        </form>
        <div className="grid gap-5 sm:grid-cols-2">
          {(search ? results : categories).map((item) => (
            <Link key={item.href} href={item.href.startsWith('/collections/') ? storefrontPath(item.href, locale) : item.href} className="timing-card">
              {item.image && <div className="relative aspect-[4/3] bg-stone-100">
                <Image src={item.image} alt={item.imageAlt?.[locale] || ""} fill sizes="(max-width: 639px) 100vw, 50vw" className="object-contain" />
              </div>}
              <div className="p-5">
                <h2 className="text-xl">{search ? item.name[locale] : item.name}</h2>
                <p className="mt-2 text-sm text-stone-700">{search ? item.description[locale] : (item.summary || (en ? `${item.count} designs` : `${item.count} 款`))}</p>
              </div>
            </Link>
          ))}
        </div>
        {search && results.length === 0 && <p>{en ? 'No matching designs.' : '没有找到对应款式。'}</p>}
      </div>
    </div>
  )
}
