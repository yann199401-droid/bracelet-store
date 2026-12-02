import { storefrontAlternates, storefrontPath } from '@/lib/storefront-paths'
import { traditional } from '@/lib/traditional'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getLocale, getPageLanguage } from '@/lib/i18n-server'
import { incenseGuidePaths } from '@/components/practice/IncenseGuide'
import { newCollections } from '@/lib/new-collections'

function getCollection(category) {
  const collection = newCollections.find(({ id }) => id === category)
  if (!collection) notFound()
  return collection
}

export function generateMetadata({ params }) {
  const collection = getCollection(params.category)
  const language = getPageLanguage()
  const locale = getLocale()
  return {
    title: traditional(collection.name[locale], language),
    description: traditional(collection.description[locale], language),
    alternates: { canonical: storefrontPath(collection.href, language), languages: storefrontAlternates(collection.href) },
  }
}

export default function NewCollectionPage({ params }) {
  const { id, name, description, items, quote, image, imageAlt } = getCollection(params.category)
  const language = getPageLanguage()
  const locale = getLocale()
  const en = locale === 'en'

  return (
    <div className="timing-page">
      <div className="border-b border-stone-200 bg-[#eee5d7]">
        <div className="timing-shell grid items-center gap-7 py-12 sm:py-16 md:grid-cols-2">
          <div>
            <Link href={language === 'en' || language === 'zh-Hant' ? storefrontPath('/', language) : '/products'} className="timing-link text-sm">{en ? 'All categories' : traditional('全部品类', language)}</Link>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{traditional(name[locale], language)}</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-stone-700">{traditional(description[locale], language)}</p>
            <Link href={storefrontPath(`/about?collection=${id}#contact`, language)} className="timing-button mt-6">
              {en ? 'Inquire about this category' : traditional('咨询此品类', language)}
            </Link>
          </div>
          <figure className="timing-card">
            <div className="relative aspect-[4/3]">
              <Image src={image} alt={traditional(imageAlt[locale], language)} fill priority
                sizes="(max-width: 767px) 100vw, 50vw" className="object-contain bg-white" />
            </div>
          </figure>
        </div>
      </div>
      <div className="timing-shell py-10">
        <h2 className="timing-heading">{en ? 'Styles and specifications' : traditional('款式与规格', language)}</h2>
        <ul className="grid items-start gap-5 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} id={item.id} className="timing-card scroll-mt-24">
              <div className="relative aspect-[4/3] bg-white">
                <Image src={item.images[0]} alt={traditional(item.name[locale], language)} fill
                  sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
              </div>
              <div className="space-y-3 p-5">
                <h3 className="text-2xl">{traditional(item.name[locale], language)}</h3>
                {item.details[locale].map((detail) => (
                  <p key={detail} className="leading-relaxed text-stone-700">{traditional(detail, language)}</p>
                ))}
                {item.sizes && (
                  <table className="w-full border-collapse text-left text-sm">
                    <caption className="pb-2 text-left font-semibold">{en ? 'Approximate dimensions' : traditional('参考尺寸', language)}</caption>
                    <thead>
                      <tr className="border-b border-stone-300">
                        <th scope="col" className="py-2">{en ? 'Size' : traditional('型号', language)}</th>
                        <th scope="col">{en ? 'Rim diameter (cm)' : traditional('口径（cm）', language)}</th>
                        <th scope="col">{en ? 'Height (cm)' : '高度（cm）'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {item.sizes.map(([diameter, height], index) => (
                        <tr key={diameter} className="border-b border-stone-200">
                          <th scope="row" className="py-1 font-normal">{en ? index + 1 : (language === 'zh-Hant' ? `${index + 1} 號` : `${index + 1} 号`)}</th>
                          <td>{diameter}</td>
                          <td>{height}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                <details>
                  <summary className="timing-link cursor-pointer">
                    {en ? 'View more photos' : traditional('查看更多图片', language)} ({item.images.length - 1})
                  </summary>
                  <ul className="mt-3 grid grid-cols-2 gap-2">
                    {item.images.slice(1).map((src, index) => {
                      const label = en ? `${item.name.en}, image ${index + 2}` : (language === 'zh-Hant' ? `${traditional(item.name.zh, language)}，圖片 ${index + 2}` : `${traditional(item.name.zh, language)}，图片 ${index + 2}`)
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
                <Link href={storefrontPath(`/about?collection=${id}&item=${item.id}#contact`, language)} className="timing-button">
                  {en ? 'Inquire about this style' : traditional('按款询价', language)}
                </Link>
              </div>
            </li>
          ))}
        </ul>
        <section className="mt-8 max-w-2xl space-y-2">
          <h2 className="text-2xl">{en ? 'What to include in your inquiry' : traditional('询价时请提供', language)}</h2>
          <p className="leading-relaxed text-stone-700">{traditional(quote[locale], language)}</p>
          {id === 'incense-holders' && <Link href={incenseGuidePaths[en ? 'en' : 'zh-CN']} className="timing-link inline-block">
            {en ? 'Read the incense holder sizing guide' : traditional('查看香座尺寸选购指南', language)}
          </Link>}
          <p className="text-sm text-stone-700">{en
            ? 'Pricing, availability and lead time are confirmed by inquiry.'
            : traditional('报价、供货情况和交期请通过询价确认。', language)}</p>
        </section>
      </div>
    </div>
  )
}
