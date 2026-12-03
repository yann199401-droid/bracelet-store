import { storefrontAlternates, storefrontPath } from '@/lib/storefront-paths'
import { traditional } from '@/lib/traditional'
import Image from 'next/image'
import Link from 'next/link'
import { getPageLanguage } from '@/lib/i18n-server'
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
    title: en ? 'Time in Detail · Bracelets and Lanterns' : traditional('时间有迹 · 珠串与日韩灯笼', language),
    description: en
      ? 'Explore bead bracelets and Japanese and Korean style lanterns.'
      : traditional('探索时间有迹珠串与日韩灯笼，按日常佩戴、赠礼或空间陈列选款。', language),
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
            {en ? 'Objects for daily practice, quiet sitting and thoughtful gifts.' : traditional('为日常修习、静坐与赠礼，挑选用得上的器物。', language)}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={practice} className="timing-button">{en ? 'Explore daily practice' : traditional('浏览日常修习用品', language)}</Link>
            <Link href="/products/lanterns" className="inline-flex items-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              {en ? 'Bulk lantern inquiries' : traditional('灯笼批量询价', language)}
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

      <section className="timing-shell pb-12" aria-labelledby="buying-guides">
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

      <section className="border-y border-stone-200 bg-white/60">
        <div className="timing-shell grid items-center gap-6 py-12 md:grid-cols-2">
          <div>
            <h2 className="timing-heading">{en ? 'Japanese & Korean Lanterns' : traditional('日韩灯笼', language)}</h2>
            <p className="mb-5 text-stone-700">{en
              ? 'Lanterns for shopfronts and interiors, from bamboo prints to restaurant lettering.'
              : traditional('从竹影、梅枝到餐饮字样，为门店悬挂与室内陈列挑一盏灯。', language)}</p>
            <p className="mb-5 text-sm font-medium text-stone-700">
              {en ? `MOQ ${LANTERN_MINIMUM_QUANTITY} pcs · Lead time ${LANTERN_LEAD_TIME} days` : (language === 'zh-Hant' ? `${LANTERN_MINIMUM_QUANTITY} 個起訂 · 交期 ${LANTERN_LEAD_TIME} 天` : `${LANTERN_MINIMUM_QUANTITY} 个起订 · 交期 ${LANTERN_LEAD_TIME} 天`)}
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
