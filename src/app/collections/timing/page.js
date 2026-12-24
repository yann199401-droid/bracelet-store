import { whatsapp } from '@/lib/sample-styles'
import { storefrontAlternates, storefrontPath } from '@/lib/storefront-paths'
import { traditional } from '@/lib/traditional'
import { beadUses } from '@/lib/practice'
import Image from 'next/image'
import Link from 'next/link'
import { getLocale, getPageLanguage } from '@/lib/i18n-server'
import catalog from './catalog.json'
import ProductInquiry from '@/components/inquiry/ProductInquiry'
import { series } from '@/lib/timing'

const path = '/collections/timing'

export function generateMetadata() {
  const language = getPageLanguage()
  const english = getLocale() === 'en'
  return {
    title: english ? 'Bead Bracelets & Long Bead Strands' : '時間有跡 · 手串與長珠串',
    openGraph: { images: [catalog[0].image] },
    description: english
      ? 'Explore ten new bead designs and compare materials, details, and wrist sizes.'
      : traditional('浏览禅意手作首批十款新品，查看珠串图片、材质说明与可定制手围。', language),
    alternates: { canonical: storefrontPath(path, language), languages: storefrontAlternates(path) },
  }
}

export default function TimingCollectionPage({ searchParams }) {
  const language = getPageLanguage()
  const locale = getLocale()
  const english = locale === 'en'
  const collectionPath = storefrontPath(path, language)
  const source = ['/wholesale', '/wholesale/temples', '/wholesale/meditation-centers', '/wholesale/yoga-studios', '/wholesale/restaurants', '/blog/topics/beads'].includes(searchParams?.from) ? searchParams.from : undefined
  const from = source ? 'from=' + encodeURIComponent(source) : ''
  const selected = series.find(({ id }) => id === searchParams?.series)
  const items = selected ? catalog.filter(({ id }) => selected.designs.includes(id)) : catalog

  return (
    <div className="timing-page">
      <header className="border-b border-stone-200 bg-[#eee5d7]">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
          <Link href={language === 'en' || language === 'zh-Hant' ? storefrontPath('/', language) : '/products'} className="text-sm text-stone-700 underline underline-offset-4">
            {english ? 'All products' : '所有商品'}
          </Link>
          <h1 className="mt-5 text-4xl sm:text-5xl">{english ? 'Time in Detail' : traditional('时间有迹', language)}</h1>
          <p className="mt-4 text-lg">{english ? 'Keep a moment close.' : traditional('把重要的时光，留在腕间。', language)}</p>
          <p className="mt-2 text-sm text-stone-700">
            {english ? 'Explore ten designs. Choose a style to ask about pricing, wrist sizing and availability.' : traditional('浏览十款新品，选款后可咨询价格、手围和供货情况。', language)}
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:py-12">
        <nav aria-label={english ? 'Filter by occasion' : traditional('按系列选款', language)} className="mb-6 flex flex-wrap gap-2">
          <Link href={from ? collectionPath + '?' + from : collectionPath} aria-current={!selected ? 'page' : undefined}
            className={`timing-button ${selected ? 'timing-button-secondary' : ''}`}>
            {english ? 'All designs' : '全部款式'}
          </Link>
          {series.map((item) => (
            <Link key={item.id} href={`${collectionPath}?series=${item.id}${from ? '&'+from : ''}`}
              aria-current={selected?.id === item.id ? 'page' : undefined}
              className={`timing-button ${selected?.id === item.id ? '' : 'timing-button-secondary'}`}>
              {traditional(item.name[locale], language)}
            </Link>
          ))}
        </nav>
        {selected && <p className="mb-6 text-stone-700">{traditional(selected.story[locale], language)}</p>}
        <section aria-label={english ? 'New designs' : '新品款式'}
          className="grid grid-cols-1 gap-5 min-[390px]:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} id={item.id} className="scroll-mt-24 overflow-hidden rounded-xl border border-stone-200 bg-white">
              <a href={item.image} aria-label={english ? `View ${item.name.en} image` : (language === 'zh-Hant' ? `檢視${traditional(item.name.zh, language)}大圖` : `查看${item.name.zh}大图`)}>
                <div className="relative aspect-square">
                  <Image src={item.image} alt={traditional(item.name[locale], language)} fill
                    sizes="(max-width: 389px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-contain" />
                </div>
              </a>
              <div className="space-y-3 p-4">
                <h2 className="text-lg">{traditional(item.name[locale], language)}</h2>
                <p className="timing-kicker">{traditional(beadUses[item.use][locale], language)}</p>
                <p className="text-sm leading-relaxed text-stone-700">{traditional(item.material[locale], language)}</p>
                {item.spec && (
                  <p className="text-sm text-stone-700">
                    {english ? item.spec.replace('、', ' · ').replace(' 颗', ' beads') : traditional(item.spec, language)}
                  </p>
                )}
                <p className="text-sm text-stone-700">{english ? `Stock: ${item.stock} pcs` : (language === 'zh-Hant' ? `庫存 ${item.stock} 件` : `库存 ${item.stock} 件`)}</p>
            {english && <a className="timing-link my-3 block text-sm" href={whatsapp('Hello MyZenBeads, could you confirm pricing and lead time for '+item.name.en+' ('+item.id+')'+'?')} target="_blank" rel="noopener noreferrer">Ask on WhatsApp ↗</a>}
                <ProductInquiry source={source} kind="bracelet" code={item.id} english={english} language={language} />
                <Link href={`/archive?code=${encodeURIComponent(item.id)}${from ? '&'+from : ''}`} className="timing-link inline-block text-sm">
                  {english ? 'View style record' : traditional('查阅款式档案', language)}
                </Link>
              </div>
            </article>
          ))}
        </section>
        {english && <Link href="/guides/buying/beads" className="timing-link mt-8 inline-block">Compare bead size, count and wrist fit</Link>}
        <section className="mt-10 border-t border-stone-200 pt-6 text-sm leading-relaxed text-stone-700">
          <h2 className="mb-2 text-xl text-stone-900">{english ? 'How to measure' : traditional('怎么量手围', language)}</h2>
          <p>{english
            ? 'Wrap a soft tape around your wrist where you normally wear a bracelet. Keep it snug and record the circumference in centimetres.'
            : traditional('用软尺贴合手腕平时戴手串的位置绕一圈，读取厘米数。软尺贴合皮肤即可。', language)}</p>
        </section>
      </div>
    </div>
  )
}
