import { storefrontAlternates, storefrontPath } from '@/lib/storefront-paths'
import { traditional } from '@/lib/traditional'
import Image from 'next/image'
import Link from 'next/link'
import { getPageLanguage } from '@/lib/i18n-server'
import { catalogDetails } from '@/lib/catalog-details'
import { timingPath } from '@/lib/timing'
import catalog from './collections/timing/catalog.json'
import lanterns from './products/lanterns/catalog.json'
import { newCollections } from '@/lib/new-collections'
import { practicePaths } from '@/lib/practice'
import { incenseGuidePaths } from '@/components/practice/IncenseGuide'
import { LANTERN_MINIMUM_QUANTITY, LANTERN_LEAD_TIME } from '@/lib/lantern-specs'

export const dynamic = 'force-dynamic'

export function generateMetadata() {
  const language = getPageLanguage() || 'en'
  const en = language === 'en'
  return {
    title: en ? 'Time in Detail · Bracelets and Lanterns' : '時間有跡 · 手串、香座、頌缽與日韓燈籠',
    description: en
      ? 'Explore bead bracelets and Japanese and Korean style lanterns.'
      : '探索時間有跡的手串、香座、頌缽與日韓燈籠，依日常修習、贈禮或空間陳列需求挑選。',
    alternates: { canonical: storefrontPath('/', language), languages: storefrontAlternates('/') },
  }
}

export default async function HomePage() {
  const language = getPageLanguage() || 'en'
  const locale = language === 'en' ? 'en' : 'zh'
  const en = locale === 'en'
  const practice = language === 'zh-Hant' ? practicePaths['zh-Hant'] : practicePaths[locale]
  const categories = [
    { href: storefrontPath(timingPath, language), title: en ? 'Beaded bracelets' : traditional('念珠与手串', language), image: catalog[0].image },
    ...newCollections.map((item) => ({ href: storefrontPath(item.href, language), title: traditional(item.name[locale], language), image: item.image })),
  ]

  return (
    <div className="timing-page">
      <section className="relative overflow-hidden bg-chinese-ink">
        <Image src="/images/banners/hero-bracelet.jpg" alt="" fill priority sizes="100vw"
          className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <p className="text-sm font-medium text-chinese-gold-light">{en ? 'Time in Detail' : traditional('时间有迹', language)}</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-white md:text-6xl lg:text-7xl">
            {en ? 'Make time for a quiet moment.' : traditional('把一段安静，留给日常。', language)}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-100">
            {en ? 'Explore incense holders for your shop or daily practice, alongside bracelets and singing bowls.' : traditional('为日常修习、静坐与赠礼，挑选用得上的器物。', language)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
             {en && <Link href="/samples" className="timing-button">Incense samples &amp; wholesale</Link>}
            <Link href={practice} className={en?'inline-flex items-center rounded-md border border-white/60 px-5 py-3 text-sm text-white':'timing-button'}>{en ? 'Explore daily practice' : traditional('浏览日常修习用品', language)}</Link>
            <Link href="/wholesale" className="inline-flex items-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              {en ? 'Bulk lantern inquiries' : '燈籠批量詢價（英文）'}
            </Link>
          </div>
        </div>
      </section>

      <section className="timing-shell py-12 md:py-16">
        <h2 className="timing-heading">{en ? 'Objects for daily practice' : traditional('日常修习用品', language)}</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {categories.map(({ href, title, image }) => (
            <Link key={href} href={href} className="timing-card">
              <div className="relative aspect-[4/3] bg-stone-100">
                <Image src={image} alt="" fill sizes="(max-width: 639px) 100vw, 33vw" className="object-contain" />
              </div>
              <h3 className="p-5 text-xl">{title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="timing-shell pb-12">
        <h2 className="timing-heading">{en ? 'Selected pieces' : '精選器物'}</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {[{ href: en ? '/archive?code='+catalog[1].id : '/zh-hant/collections/timing#'+catalog[1].id,
              title: traditional(catalog[1].name[locale], language), image: catalog[1].image },
            ...catalogDetails.filter(d => ['walnut-holder','black-gold-bowl'].includes(d.item.id)).map(d => ({
              href: en ? d.href : '/zh-hant'+d.collection.href+'#'+d.item.id,
              title: traditional(d.item.name[locale], language), image: d.item.images[0]
            }))].map(d => <Link key={d.href} href={d.href} className="timing-card">
              <div className="relative aspect-[5/4]"><Image src={d.image} alt="" fill sizes="(max-width: 639px) 94vw, 33vw" className="object-contain" /></div>
              <h3 className="p-5 text-xl">{d.title} →</h3>
            </Link>)}
        </div>
      </section>
      <section className="bg-[#ede9df]">
        <div className="timing-shell grid gap-10 py-14 md:grid-cols-2">
          <div><h2 className="timing-heading">{en ? 'Choose by occasion' : '依使用情境挑選'}</h2>
            {[[practice,'Daily practice','日常修習'],[categories[2].href,'Meditation','靜坐冥想'],
              [categories[1].href,'Home altar','居家佛堂'],[categories[0].href,'Thoughtful gifts','挑選贈禮'],
              ['/wholesale','Temple and shop displays','寺院與店面陳列（英文）']].map(([url,label,zh]) =>
              <Link key={url} href={url} className="flex min-h-12 items-center justify-between border-b border-stone-400/50 hover:underline">{en ? label : zh}<span aria-hidden="true">→</span></Link>)}
          </div>
          <div className="self-center md:px-10">
            <h2 className="timing-heading">{en ? 'Time in Detail' : '時間有跡'}</h2>
            <p className="mb-5 leading-8">{en ? 'A strand that travels with you. A bowl that stays beside your cushion. We record the details you can check before choosing a piece, from bead diameter to the space it takes on a shelf.' : '一串隨身的木珠，一只放在坐墊旁的頌缽。從珠徑到擺放所需的空間，我們把選物時用得上的細節，一一記下。'}</p>
            <Link className="timing-link" href={en ? '/about' : categories[0].href}>{en ? 'Our story and materials' : '探索時間有跡系列'}</Link>
          </div>
        </div>
      </section>
      <section className="border-y border-stone-200 bg-white/60">
        <div className="timing-shell grid items-center gap-6 py-12 md:grid-cols-2">
          <div>
            <h2 className="timing-heading">{en ? 'Japanese & Korean Lanterns' : traditional('日韩灯笼', language)}</h2>
            <p className="mb-5 text-stone-700">{en
              ? 'Lanterns for shopfronts and interiors, from bamboo prints to restaurant lettering.'
              : traditional('从竹影、梅枝到餐饮字样，为门店悬挂与室内陈列挑一盏灯。', language)}</p>
            <p className="mb-5 text-sm font-medium text-stone-700">
              {en ? `Standard designs from 10 pcs · LN series from ${LANTERN_MINIMUM_QUANTITY} pcs` : (language === 'zh-Hant' ? `${LANTERN_MINIMUM_QUANTITY} 個起訂 · 交期 ${LANTERN_LEAD_TIME} 天` : `${LANTERN_MINIMUM_QUANTITY} 个起订 · 交期 ${LANTERN_LEAD_TIME} 天`)}
            </p>
            <Link href="/products/lanterns" className="timing-button">{en ? 'Choose a lantern and request a quote' : traditional('选款并询价', language)}</Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[lanterns[0], lanterns[3]].map((item) => (
              <Link key={item.slug} href={`/products/lanterns/${item.slug}`}
                className="timing-card relative aspect-square bg-stone-100" aria-label={traditional(item.name[locale], language)}>
                <Image src={item.image} alt={traditional(item.name[locale], language)} fill sizes="(max-width: 767px) 50vw, 25vw" className="object-contain" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="timing-shell py-12" aria-labelledby="buying-guides">
        <h2 id="buying-guides" className="timing-heading">{en ? 'Buying guides and product records' : traditional('选购指南与档案', language)}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href={practice} className="timing-card p-5">
            <h3 className="text-xl">{en ? 'How to choose prayer beads or a bracelet' : traditional('念珠珠数与尺寸怎么看', language)}</h3>
          </Link>
          <Link href={incenseGuidePaths[language]} className="timing-card p-5">
            <h3 className="text-xl">{en ? 'Find the right holder for your incense' : traditional('香座怎么按线香尺寸选', language)}</h3>
          </Link>
          <Link href="/archive" className="timing-card p-5">
            <h3 className="text-xl">{en ? 'Product archive' : traditional('产品档案', language)}</h3>
          </Link>
        </div>
      </section>

      <section className="timing-shell">
        <h2 className="timing-heading">{en ? 'Before you inquire' : '詢價前常見問題'}</h2>
        {[
          ['Can I request a bracelet size?', 'Send your wrist circumference and your preferred fit with the design code.', '手圍可以訂製嗎？','可以。請提供款號、手圍及喜歡的鬆緊度。'],
          ['How do I get a price?', 'Choose a design and send the quantity and destination. We’ll check availability and reply by email.', '如何取得報價？','選好款式後，請提供數量和收貨地區。我們會確認供貨情況，再以電子郵件回覆。'],
          ['Where do you ship?', 'Please contact us with your country or region so we can confirm delivery options and freight.', '可以寄到哪些地區？','請告訴我們收貨國家或地區，以便確認配送方式與運費。']
        ].map(([q,a,z,r]) => <details key={q} className="border-b border-stone-300"><summary className="cursor-pointer py-4 font-medium">{en?q:z}</summary><p className="pb-5 leading-7">{en?a:r}</p></details>)}
      </section>
      {en && <nav className="timing-shell flex flex-wrap gap-5 pt-10" aria-label="Collection guides">
        <Link href="/guides/buying/beads" className="timing-link">Bead size and wrist fit</Link>
        <Link href="/guides/buying/restaurant-lanterns" className="timing-link">Restaurant lantern checklist</Link>
        <Link href="/wholesale/restaurants" className="timing-link">Japanese restaurant lanterns in bulk</Link>
        <Link href="/products/lanterns" className="timing-link">All lantern designs</Link>
      </nav>}
      <section className="timing-shell grid gap-4 py-12 sm:grid-cols-3">
        <Link href={storefrontPath("/about#contact", language)} className="timing-card p-6">
          <h2 className="text-2xl">{en ? 'Contact us' : traditional('联系我们', language)}</h2>
          <p className="mt-2 text-sm text-stone-700">{en ? 'Share the design, quantity and destination for a quote.' : traditional('提供款式、数量和收货地区，我们会按款报价。', language)}</p>
        </Link>
        <Link href="/guide" className="timing-card p-6">
          <h2 className="text-2xl">{en ? 'Fit and care' : traditional('手围和保养', language)}</h2>
          <p className="mt-2 text-sm text-stone-700">{en ? 'Measure your wrist, choose a gift, or ask about caring for your bracelet.' : traditional('量手围、选礼物、了解日常保养和联系售后。', language)}</p>
        </Link>
        <Link href="/blog" className="timing-card p-6">
          <h2 className="text-2xl">{en ? 'Buying guides' : traditional('时间有迹手记', language)}</h2>
          <p className="mt-2 text-sm text-stone-700">{en ? 'Compare styles, specifications and uses across all four collections.' : traditional('看一串的来历，找佩戴灵感与赠礼建议。', language)}</p>
        </Link>
      </section>
    </div>
  )
}
