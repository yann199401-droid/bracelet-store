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
  const en = getPageLanguage() === 'en'
  return {
    title: en ? 'Time in Detail · Bracelets and Lanterns' : '时间有迹 · 珠串与日韩灯笼',
    description: en
      ? 'Explore bead bracelets and Japanese and Korean style lanterns.'
      : '探索时间有迹珠串与日韩灯笼，按日常佩戴、赠礼或空间陈列选款。',
    alternates: { canonical: '/', languages: { 'zh-CN': '/', en: '/en' } },
  }
}

export default async function HomePage() {
  const locale = getPageLanguage() === 'en' ? 'en' : 'zh'
  const en = locale === 'en'
  const practice = practicePaths[locale]
  const categories = [
    { href: timingPath, title: en ? 'Beaded bracelets' : '念珠与手串', image: catalog[0].image, preview: false },
    ...newCollections.map((item) => ({ href: item.href, title: item.name[locale], image: item.image, preview: true })),
  ]

  return (
    <div className="timing-page">
      <section className="relative overflow-hidden bg-chinese-ink">
        <Image src="/images/banners/hero-bracelet.jpg" alt="" fill priority sizes="100vw"
          className="object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
          <Link href={en ? '/' : '/en'} hrefLang={en ? 'zh-CN' : 'en'} className="mb-4 inline-block text-sm text-white underline underline-offset-4">{en ? '中文' : 'English'}</Link>
          <p className="text-sm font-medium text-chinese-gold-light">{en ? 'Time in Detail' : '时间有迹'}</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-tight text-white md:text-6xl lg:text-7xl">
            {en ? 'Make time for a quiet moment.' : '把一段安静，留给日常。'}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-stone-100">
            {en ? 'Objects for daily practice, quiet sitting and thoughtful gifts.' : '为日常修习、静坐与赠礼，挑选用得上的器物。'}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={practice} className="timing-button">{en ? 'Explore daily practice' : '浏览日常修习用品'}</Link>
            <Link href="/products/lanterns" className="inline-flex items-center rounded-md border border-white/60 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">
              {en ? 'Bulk lantern inquiries' : '灯笼批量询价'}
            </Link>
          </div>
        </div>
      </section>

      <section className="timing-shell py-12 md:py-16">
        <h2 className="timing-heading">{en ? 'Objects for daily practice' : '日常修习用品'}</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {categories.map(({ href, title, image, preview }) => (
            <Link key={href} href={href} className="timing-card">
              <div className="relative aspect-[4/3] bg-stone-100">
                <Image src={image} alt="" fill sizes="(max-width: 639px) 100vw, 33vw" className="object-contain" />
                {preview && <span className="absolute bottom-2 right-2 rounded bg-white px-2 py-1 text-xs text-stone-700">
                  {en ? 'AI illustration' : 'AI 示意图'}
                </span>}
              </div>
              <h3 className="p-5 text-xl">{title}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="timing-shell pb-12" aria-labelledby="buying-guides">
        <h2 id="buying-guides" className="timing-heading">{en ? 'Buying guides and product records' : '选购指南与档案'}</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <Link href={practice} className="timing-card p-5">
            <h3 className="text-xl">{en ? 'Choose prayer beads and bracelets' : '念珠珠数与尺寸怎么看'}</h3>
          </Link>
          <Link href={incenseGuidePaths[en ? 'en' : 'zh-CN']} className="timing-card p-5">
            <h3 className="text-xl">{en ? 'Match a holder to your incense' : '香座怎么按线香尺寸选'}</h3>
          </Link>
          <Link href="/archive" className="timing-card p-5">
            <h3 className="text-xl">{en ? 'Product archive' : '产品档案'}</h3>
          </Link>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white/60">
        <div className="timing-shell grid items-center gap-6 py-12 md:grid-cols-2">
          <div>
            <h2 className="timing-heading">{en ? 'Japanese & Korean Lanterns' : '日韩灯笼'}</h2>
            <p className="mb-5 text-stone-700">{en
              ? 'Lanterns for shopfronts and interiors, from bamboo prints to restaurant lettering.'
              : '从竹影、梅枝到餐饮字样，为门店悬挂与室内陈列挑一盏灯。'}</p>
            <p className="mb-5 text-sm font-medium text-stone-700">
              {en ? `MOQ ${LANTERN_MINIMUM_QUANTITY} pcs · Lead time ${LANTERN_LEAD_TIME} days` : `${LANTERN_MINIMUM_QUANTITY} 个起订 · 交期 ${LANTERN_LEAD_TIME} 天`}
            </p>
            <Link href="/products/lanterns" className="timing-button">{en ? 'Choose a lantern and request a quote' : '选款并询价'}</Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[lanterns[0], lanterns[3]].map((item) => (
              <Link key={item.slug} href={`/products/lanterns/${item.slug}`}
                className="timing-card relative aspect-square" aria-label={item.name[locale]}>
                <Image src={item.image} alt={item.name[locale]} fill sizes="(max-width: 767px) 50vw, 25vw" className="object-cover" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="timing-shell grid gap-4 py-12 sm:grid-cols-3">
        <Link href="/about#contact" className="timing-card p-6">
          <h2 className="text-2xl">{en ? 'Contact us' : '联系我们'}</h2>
          <p className="mt-2 text-sm text-stone-700">{en ? 'Share the design, quantity and destination for a quote.' : '提供款式、数量和收货地区，我们会按款报价。'}</p>
        </Link>
        <Link href="/guide" className="timing-card p-6">
          <h2 className="text-2xl">{en ? 'Fit and care' : '手围和保养'}</h2>
          <p className="mt-2 text-sm text-stone-700">{en ? 'Measure your wrist, choose a gift, or ask about caring for your bracelet.' : '量手围、选礼物、了解日常保养和联系售后。'}</p>
        </Link>
        <Link href="/blog" className="timing-card p-6">
          <h2 className="text-2xl">{en ? 'Journal' : '时间有迹手记'}</h2>
          <p className="mt-2 text-sm text-stone-700">{en ? 'Read about materials, wearing and giving.' : '看一串的来历，找佩戴灵感与赠礼建议。'}</p>
        </Link>
      </section>
    </div>
  )
}
