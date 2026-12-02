import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getLocale } from '@/lib/i18n-server'
import { incenseGuidePaths } from '@/components/practice/IncenseGuide'
import { newCollections } from '@/lib/new-collections'

function getCollection(category) {
  const collection = newCollections.find(({ id }) => id === category)
  if (!collection) notFound()
  return collection
}

export function generateMetadata({ params }) {
  const collection = getCollection(params.category)
  const locale = getLocale()
  return {
    title: collection.name[locale],
    description: collection.description[locale],
    alternates: { canonical: collection.href },
  }
}

export default function NewCollectionPage({ params }) {
  const { id, name, description, directions, quote, image, imageAlt } = getCollection(params.category)
  const locale = getLocale()
  const en = locale === 'en'

  return (
    <div className="timing-page">
      <div className="border-b border-stone-200 bg-[#eee5d7]">
        <div className="timing-shell grid items-center gap-7 py-12 sm:py-16 md:grid-cols-2">
          <div>
            <Link href="/products" className="timing-link text-sm">{en ? 'All categories' : '全部品类'}</Link>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{name[locale]}</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-stone-700">{description[locale]}</p>
            <Link href={`/about?collection=${id}#contact`} className="timing-button mt-6">
              {en ? 'Inquire about this category' : '咨询此品类'}
            </Link>
          </div>
          <figure className="timing-card">
            <div className="relative aspect-[4/3]">
              <Image src={image} alt={imageAlt[locale]} fill priority
                sizes="(max-width: 767px) 100vw, 50vw" className="object-cover" />
            </div>
            <figcaption className="px-4 py-2 text-xs text-stone-700">
              {en ? 'AI illustration of planned styles. Actual samples will be photographed separately.' : 'AI 示意图，展示选款方向。实物以样品照片为准。'}
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="timing-shell py-10">
        <h2 className="timing-heading">{en ? 'Planned styles' : '首批选款方向'}</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {directions.map((style) => (
            <li key={style.en} className="timing-card">
              <figure>
                <div className="relative aspect-square bg-stone-100">
                  <Image src={style.image} alt={style[locale]} fill
                    sizes="(max-width: 639px) 100vw, 33vw" className="object-cover" />
                </div>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 p-4">
                  <span className="text-lg">{style[locale]}</span>
                  <span className="text-xs text-stone-700">{en ? 'AI illustration' : 'AI 示意图'}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <section className="mt-8 max-w-2xl space-y-2">
          <h2 className="text-2xl">{en ? 'What to include in your inquiry' : '询价时请提供'}</h2>
          <p className="leading-relaxed text-stone-700">{quote[locale]}</p>
          {id === 'incense-holders' && <Link href={incenseGuidePaths[en ? 'en' : 'zh-CN']} className="timing-link inline-block">
            {en ? 'Read the incense holder sizing guide' : '查看香座尺寸选购指南'}
          </Link>}
          <p className="text-sm text-stone-700">{en
            ? 'Samples are being selected. Specifications, prices and availability are confirmed by inquiry.'
            : '样品正在筛选。规格、报价和供货情况以询价确认为准。'}</p>
        </section>
      </div>
    </div>
  )
}
