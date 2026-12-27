import { whatsapp } from '@/lib/sample-styles'
import StyleComparison from '@/components/StyleComparison'
import { itemLanguages } from '@/lib/storefront-paths'
import { productData } from '@/lib/product-reference'
import { lanternInquirySource, lanternSourceLink } from '@/lib/lantern-inquiry-source'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getLocale } from '@/lib/i18n-server'
import lanterns from '../catalog.json'
import ProductInquiry from '@/components/inquiry/ProductInquiry'
import StructuredData from '@/components/ui/StructuredData'
import { lanternCatalogPath, siteUrl } from '@/lib/seo'
import { LANTERN_LEAD_TIME, LANTERN_MINIMUM_QUANTITY, LANTERN_MATERIALS, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'

export function generateMetadata({ params }) {
  const item = lanterns.find(({ slug }) => slug === params.slug)
  if (!item) notFound()
  const locale = getLocale()
  return {
    title: item.name[locale],
    description: locale === 'en'
      ? `${item.description.en} Design ${item.code}. Minimum order ${LANTERN_MINIMUM_QUANTITY} pcs; lead time ${LANTERN_LEAD_TIME} days. Request a quote.`
      : `${item.description.zh} 款号 ${item.code}，${LANTERN_MINIMUM_QUANTITY} 个起订，交期 ${LANTERN_LEAD_TIME} 天，支持按款询价。`,
    alternates: { canonical: `/products/lanterns/${item.slug}`, languages: itemLanguages(`/products/lanterns/${item.slug}`, item.slug) },
    openGraph: { images: [{ url: item.image, width: item.width, height: item.height }] },
  }
}

export default function LanternPage({ params, searchParams }) {
  const item = lanterns.find(({ slug }) => slug === params.slug)
  if (!item) notFound()
  const locale = getLocale()
  const en = locale === 'en'
  const source = lanternInquirySource(searchParams?.from)

  return (
    <div className="timing-page">
      <StructuredData data={productData('restaurant-lanterns', item.slug)} />
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: en ? 'Home' : '首页', item: siteUrl('/') },
          { '@type': 'ListItem', position: 2, name: en ? 'Lanterns' : '日韩灯笼', item: siteUrl(lanternCatalogPath) },
          { '@type': 'ListItem', position: 3, name: item.name[locale], item: siteUrl(`${lanternCatalogPath}/${item.slug}`) },
        ],
      }} />
      <div className="timing-shell py-10">
        <Link href={lanternSourceLink(lanternCatalogPath, source)} className="timing-link text-sm">{en ? 'Japanese & Korean Lanterns' : '返回日韩灯笼'}</Link>
        <div className="mt-6 grid items-start gap-7 md:grid-cols-2">
          <a href={item.image} className="timing-card bg-stone-100">
            <Image src={item.image} alt={item.name[locale]} width={item.width} height={item.height} priority
              sizes="(max-width: 767px) 100vw, 50vw" className="mx-auto h-auto max-h-[70vh] w-full object-contain" />
          </a>
          <div className="timing-card p-6 md:p-8">
            <p className="timing-kicker">{item.code}</p>
            <h1 className="mt-2 text-3xl">{item.name[locale]}</h1>
            <p className="mt-4 leading-relaxed text-stone-700">{item.description[locale]}</p>
            {en && ['plum-blossom','red-plum-crest','red-floral-round'].includes(item.slug) &&
              <Link className="timing-link mt-4 inline-block" href="/guides/japanese-flower-lanterns">Compare Japanese flower lanterns by shape and motif</Link>}
            <dl className="mt-5 grid grid-cols-2 gap-4 rounded bg-stone-100 p-4 text-sm">
              <div><dt>{en ? 'Minimum order' : '起订量'}</dt><dd className="font-medium">{LANTERN_MINIMUM_QUANTITY} {en ? 'pcs' : '个'}</dd></div>
              <div><dt>{en ? 'Lead time' : '交期'}</dt><dd className="font-medium">{LANTERN_LEAD_TIME} {en ? 'days' : '天'}</dd></div>
            </dl>
            {item.shape === 'long' && (
              <table className="mt-5 w-full text-left text-sm">
                <caption className="mb-2 text-left font-medium">{en ? 'Standard long lantern sizes' : '长形灯笼常规尺寸'}</caption>
                <thead><tr className="border-b border-stone-200">
                  <th scope="col" className="py-1.5">{en ? 'Model' : '型号'}</th>
                  <th scope="col">{en ? 'Diameter' : '直径'}</th>
                  <th scope="col">{en ? 'Height' : '高度'}</th>
                </tr></thead>
                <tbody>
                  {LONG_LANTERN_SIZES.map(({ model, diameter, height }) => (
                    <tr key={model} className="border-b border-stone-100">
                      <th scope="row" className="py-1.5 font-normal">{model}{en ? '' : ' 寸'}</th>
                      <td>{diameter} cm</td><td>{height} cm</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <dl className="mt-5 space-y-3 text-sm leading-relaxed">
              <div>
                <dt className="font-medium">{en ? 'Lantern materials' : '灯笼材质'}</dt>
                <dd className="text-stone-700">{LANTERN_MATERIALS[locale].join(en ? ', ' : '、')}</dd>
              </div>
              <div>
                <dt className="font-medium">{en ? 'Lighting accessories' : '灯具配件'}</dt>
                <dd className="text-stone-700">{en
                  ? 'Lighting accessories are supplied according to the electrical specifications of the destination country.'
                  : '灯具配件根据目的国的电力参数提供。'}</dd>
              </div>
              {item.shape === 'round' && (
                <div>
                  <dt className="font-medium">{en ? 'Round lantern dimensions' : '圆款尺寸'}</dt>
                  <dd className="text-stone-700">{en ? 'Dimensions are pending. Ask us about this design.' : '尺寸待补充，请按款号咨询。'}</dd>
                </div>
              )}
              <div>
                <dt className="font-medium">{en ? 'Shipping destinations' : '可配送地区'}</dt>
                <dd className="text-stone-700">{en ? 'Contact customer service to confirm delivery to your destination.' : '请咨询客服确认目的地是否可配送。'}</dd>
              </div>
            </dl>
            <Link className="timing-link mt-4 block" href="/guides/buying/restaurant-lanterns">Compare shapes and prepare your order</Link>
            {en && <a className="timing-link my-3 block text-sm" href={whatsapp('Hello MyZenBeads, could you confirm pricing and lead time for '+item.name.en+' ('+item.code+')'+'?')} target="_blank" rel="noopener noreferrer">Ask on WhatsApp ↗</a>}
            <a className="timing-button mobile-quote" href="#bulk-inquiry">Wholesale quote</a>
            <div id="bulk-inquiry" className="mt-6 scroll-mt-24">
              <ProductInquiry kind="lantern" code={item.code} shape={item.shape} english={en} source={source} />
            </div>
          </div>
        </div>
        {en && <StyleComparison group="restaurant-lanterns" code={item.slug}/>}
      </div>
    </div>
  )
}
