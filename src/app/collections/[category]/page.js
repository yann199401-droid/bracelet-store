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
  const { id, name, description, items, quote, image, imageAlt } = getCollection(params.category)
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
                sizes="(max-width: 767px) 100vw, 50vw" className="object-contain bg-white" />
            </div>
          </figure>
        </div>
      </div>
      <div className="timing-shell py-10">
        <h2 className="timing-heading">{en ? 'Styles and specifications' : '款式与规格'}</h2>
        <ul className="grid items-start gap-5 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} id={item.id} className="timing-card scroll-mt-24">
              <div className="relative aspect-[4/3] bg-white">
                <Image src={item.images[0]} alt={item.name[locale]} fill
                  sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
              </div>
              <div className="space-y-3 p-5">
                <h3 className="text-2xl">{item.name[locale]}</h3>
                {item.details[locale].map((detail) => (
                  <p key={detail} className="leading-relaxed text-stone-700">{detail}</p>
                ))}
                {item.sizes && (
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="pb-2 text-left font-semibold">{en ? 'Approximate dimensions' : '参考尺寸'}</caption>
                    <thead>
                      <tr className="border-b border-stone-300">
                        <th scope="col" className="py-2">{en ? 'Size' : '型号'}</th>
                        <th scope="col">{en ? 'Rim diameter (cm)' : '口径（cm）'}</th>
                        <th scope="col">{en ? 'Height (cm)' : '高度（cm）'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.sizes.map(([diameter, height], index) => (
                        <tr key={diameter} className="border-b border-stone-200">
                          <th scope="row" className="py-1 font-normal">{en ? index + 1 : `${index + 1} 号`}</th>
                          <td>{diameter}</td>
                          <td>{height}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                <details>
                  <summary className="timing-link cursor-pointer">
                    {en ? 'View more photos' : '查看更多图片'} ({item.images.length - 1})
                  </summary>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {item.images.slice(1).map((src, index) => {
                      const label = en ? `${item.name.en}, image ${index + 2}` : `${item.name.zh}，图片 ${index + 2}`
                      return (
                        <li key={src}>
                          <a href={src} aria-label={label} className="relative block aspect-square bg-white">
                            <Image src={src} alt={label} fill sizes="(max-width: 767px) 50vw, 25vw" className="object-contain" />
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </details>
                <Link href={`/about?collection=${id}&item=${item.id}#contact`} className="timing-button">
                  {en ? 'Inquire about this style' : '按款询价'}
                </Link>
              </div>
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
            ? 'Pricing, availability and lead time are confirmed by inquiry.'
            : '报价、供货情况和交期请通过询价确认。'}</p>
        </section>
      </div>
    </div>
  )
}
