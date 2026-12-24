import { catalogQuotePath, getInquirySource } from '@/lib/catalog-inquiry'
import { detailPath } from '@/lib/catalog-details'
import { thaiCollections } from '@/lib/th-collections'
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
  const thai = language === 'th' ? thaiCollections[params.category] : null
  return {
    title: language === 'en'
      ? (collection.id === 'incense-holders' ? 'Incense Holders & Burners for Daily Practice' : 'Singing Bowls for Meditation')
      : thai?.name ?? traditional(collection.name[locale], language),
    openGraph: { images: [collection.image] },
    description: thai?.description ?? traditional(collection.description[locale], language),
    alternates: { canonical: storefrontPath(collection.href, language), languages: storefrontAlternates(collection.href) },
  }
}

export default function NewCollectionPage({ params, searchParams }) {
  const { id, name, description, items, quote, image, imageAlt } = getCollection(params.category)
  const language = getPageLanguage()
  const locale = getLocale()
  const thai = language === 'th' ? thaiCollections[params.category] : null
  const en = locale === 'en'
  const source = getInquirySource(searchParams?.from) || storefrontPath(`/collections/${id}`, language)
  const label = (zh, english, th) => thai ? th : en ? english : traditional(zh, language)

  return (
    <div className="timing-page">
      <div className="border-b border-stone-200 bg-[#eee5d7]">
        <div className="timing-shell grid items-center gap-7 py-12 sm:py-16 md:grid-cols-2">
          <div>
            <Link href={thai || language === 'en' || language === 'zh-Hant' ? storefrontPath('/', language) : '/products'} className="timing-link text-sm">{label('全部品类', 'All categories', 'การปฏิบัติประจำวัน')}</Link>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{thai?.name ?? traditional(name[locale], language)}</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-stone-700">{thai?.description ?? traditional(description[locale], language)}</p>
            {language==='en' && id==='incense-holders' && <div><Link href="/samples" className="timing-button mt-5">Samples &amp; wholesale quotes</Link></div>}
            <Link href={catalogQuotePath({ language, collection: id, source })} className="timing-button mt-6">
              {label('咨询此品类', 'Inquire about this category', 'สอบถามสินค้ากลุ่มนี้')}
            </Link>
          </div>
          <figure className="timing-card">
            <div className="relative aspect-[4/3]">
              <Image src={image} alt={thai?.imageAlt ?? traditional(imageAlt[locale], language)} fill priority
                sizes="(max-width: 767px) 100vw, 50vw" className="object-contain bg-white" />
            </div>
          </figure>
        </div>
      </div>
      <div className="timing-shell py-10">
        <h2 className="timing-heading">{label('款式与规格', 'Styles and specifications', 'แบบสินค้าและข้อมูลจำเพาะ')}</h2>
        {thai && <Link className="timing-link mb-6 inline-block" href={'/th/guides/'+(id==='incense-holders'?'incense':'singing-bowls')}>อ่านคู่มือเลือกสินค้า</Link>}
        <ul className="grid items-start gap-5 md:grid-cols-2">
          {items.map((item) => {
            const thaiItem = thai?.items[item.id]
            const itemName = thaiItem?.name ?? traditional(item.name[locale], language)
            const detail = thai ? '/th/items/'+item.id : language === 'en' ? detailPath(id, item.id) : null
            const detailUrl = detail && getInquirySource(searchParams?.from) ? `${detail}?from=${encodeURIComponent(source)}` : detail
            return (
              <li key={item.id} id={item.id} className="timing-card scroll-mt-24">
                <div className="relative aspect-[4/3] bg-white">
                  <Image src={item.images[0]} alt={itemName} fill
                    sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="text-2xl">{detailUrl ? <Link href={detailUrl} className="timing-link">{itemName}</Link> : itemName}</h3>
                  {(thaiItem?.details ?? item.details[locale]).map((detail) => (
                    <p key={detail} className="leading-relaxed text-stone-700">{traditional(detail, language)}</p>
                  ))}
                  {item.sizes && (
                    <table className="w-full border-collapse text-left text-sm">
                      <caption className="pb-2 text-left font-semibold">{label('参考尺寸', 'Approximate dimensions', 'ขนาดโดยประมาณ')}</caption>
                      <thead>
                        <tr className="border-b border-stone-300">
                          <th scope="col" className="py-2">{label('型号', 'Size', 'เบอร์')}</th>
                          <th scope="col">{label('口径（cm）', 'Rim diameter (cm)', 'เส้นผ่านศูนย์กลางปากชาม (ซม.)')}</th>
                          <th scope="col">{label('高度（cm）', 'Height (cm)', 'ความสูง (ซม.)')}</th>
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
                      {label('查看更多图片', 'View more photos', 'ดูภาพเพิ่มเติม')} ({item.images.length - 1})
                    </summary>
                    <ul className="mt-3 grid grid-cols-2 gap-2">
                      {item.images.slice(1).map((src, index) => {
                        const photoLabel = thai ? `${itemName} ภาพที่ ${index + 2}` : en ? `${item.name.en}, image ${index + 2}` : (language === 'zh-Hant' ? `${traditional(item.name.zh, language)}，圖片 ${index + 2}` : `${traditional(item.name.zh, language)}，图片 ${index + 2}`)
                        return (
                          <li key={src}>
                            <a href={src} aria-label={photoLabel} className="relative block aspect-square bg-white">
                              <Image src={src} alt={photoLabel} fill sizes="(max-width: 767px) 50vw, 25vw" className="object-contain" />
                            </a>
                          </li>
                      )
                    })}
                  </ul>
                </details>
                  {detailUrl && <Link href={detailUrl} className="timing-link mr-4 inline-block">{thai ? 'ดูรายละเอียดสินค้า' : 'View product details'}</Link>}
                  <Link href={catalogQuotePath({ language, collection: id, item: item.id, source })} className="timing-button">
                    {label('按款询价', 'Inquire about this style', 'ขอใบเสนอราคาสำหรับรุ่นนี้')}
                  </Link>
                </div>
              </li>
            )
          })}
        </ul>
        <section className="mt-8 max-w-2xl space-y-2">
          <h2 className="text-2xl">{label('询价时请提供', 'What to include in your inquiry', 'ข้อมูลสำหรับขอใบเสนอราคา')}</h2>
          <p className="leading-relaxed text-stone-700">{thai?.quote ?? traditional(quote[locale], language)}</p>
          {id === 'incense-holders' && <Link href={incenseGuidePaths[language || 'en']} className="timing-link inline-block">
            {label('查看香座尺寸选购指南', 'Read the incense holder sizing guide', 'อ่านวิธีเลือกขนาดที่วางธูป')}
          </Link>}
          {language === 'en' && <Link href={`/guides/buying/${id === 'incense-holders' ? 'incense' : 'singing-bowls'}`} className="timing-link block">
            {id === 'incense-holders' ? 'Compare holders for sticks and coils' : 'How to choose a singing bowl'}
          </Link>}
          <p className="text-sm text-stone-700">{label('报价、供货情况和交期请通过询价确认。', 'Contact us to confirm pricing, availability, and lead times.', 'สอบถามราคา สินค้าพร้อมจำหน่ายหรือไม่ และระยะเวลาเตรียมสินค้าได้ก่อนสั่งซื้อ')}</p>
        </section>
      </div>
    </div>
  )
}
