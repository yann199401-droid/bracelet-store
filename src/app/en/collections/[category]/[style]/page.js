import { styles, whatsapp } from '@/lib/sample-styles'
import StyleComparison from '@/components/StyleComparison'
import { itemLanguages } from '@/lib/storefront-paths'
import StructuredData from '@/components/ui/StructuredData'
import { productData } from '@/lib/product-reference'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import { catalogQuotePath, getInquirySource } from '@/lib/catalog-inquiry'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { catalogDetails } from '@/lib/catalog-details'

function getDetail({ category, style }) {
  return catalogDetails.find(({ item, collection }) => item.id === style && collection.id === category) ?? notFound()
}

export function generateMetadata({ params }) {
  const { title, intro, href, item } = getDetail(params)
  return {
    title,
    description: intro,
    alternates: { canonical: href, languages: itemLanguages(href, item.id) },
    twitter: { card: 'summary_large_image', title, description: intro, images: [item.images[0]] },
    openGraph: { title, description: intro, url: href, images: [item.images[0]] },
  }
}

export default function CatalogDetailPage({ params, searchParams }) {
  const { title, intro, item, collection, specs, note, guide, href } = getDetail(params)
  const quoteUrl = catalogQuotePath({
    language: 'en', collection: collection.id, item: item.id, source: getInquirySource(searchParams?.from) || href,
  })

  const sample = styles.some(([key])=>key===item.id) ? '/samples?style='+item.id : ''
  const chat = whatsapp('Hello MyZenBeads, could you confirm pricing, sample availability and minimum quantities for '+title+' ('+item.id+')?')
  return (
    <div className="timing-page pb-20 md:pb-0">
      <div className="mobile-quote gap-2">
        <Link href={sample ? sample+'&intent=wholesale#request' : quoteUrl} className="flex-1 rounded-md bg-[#414936] px-2 py-3 text-center text-sm text-white">Get a quote</Link>
        <a href={chat} target="_blank" rel="noopener noreferrer" className="flex-1 rounded-md border border-stone-400 bg-white px-1 py-3 text-center text-sm">WhatsApp</a>
      </div>
      <StructuredData data={productData(guide, item.id)} />
      <BreadcrumbData trail={[
        ['Product catalog', '/products'],
        [collection.name.en, '/en' + collection.href],
        [title, href],
      ]} />
      <div className="timing-shell py-10 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          <Link href="/products" className="timing-link">Product catalog</Link><span aria-hidden="true">/</span>
          <Link href={'/en' + collection.href} className="timing-link">{collection.name.en}</Link>
        </nav>
        <div className="grid items-start gap-8 md:grid-cols-2">
          <div>
            <a href={item.images[0]} className="timing-card relative aspect-[4/3] bg-white">
              <Image src={item.images[0]} fill priority alt={title}
                sizes="(max-width: 767px) 100vw, 50vw" className="object-contain" />
            </a>
            <ul className="photo-strip mt-3 grid grid-cols-2 gap-3" aria-label="Product photos">
              {item.images.slice(1).map((src, index) => (
                <li key={src}>
                  <a href={src} className="timing-card relative block aspect-square bg-white">
                    <Image src={src} fill alt={`${title}, photo ${index + 2}`}
                      sizes="(max-width: 767px) 50vw, 25vw" className="object-contain" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h1 className="text-4xl leading-tight">{title}</h1>
            <p className="mt-4 leading-relaxed text-stone-700">{intro}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <Link href={quoteUrl} className="timing-button">Get a price</Link>
              {sample && <Link href={sample+'#request'} className="timing-link">Request a sample</Link>}
              <a className="timing-link" href={chat} target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>
            </div>
            {sample && <Link className="timing-link mt-4 block text-sm" href={sample+'&intent=wholesale#request'}>Compare wholesale prices for multiple styles</Link>}
            <section className="mt-7">
              <h2 className="text-2xl">Specifications</h2>
              <dl className="mt-2 divide-y divide-stone-200">
                {specs.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-2 gap-3 py-2 text-sm">
                    <dt className="font-semibold">{label}</dt><dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {item.sizes && (
                <table className="mt-4 w-full text-left text-sm">
                  <caption className="mb-2 text-left font-semibold">Approximate dimensions by size</caption>
                  <thead className="border-b border-stone-300"><tr>
                    <th scope="col" className="py-2">Size</th>
                    <th scope="col">Rim diameter (cm)</th>
                    <th scope="col">Height (cm)</th>
                  </tr></thead>
                  <tbody>
                    {item.sizes.map(([diameter, height], index) => (
                      <tr key={diameter} className="border-b border-stone-200">
                        <th scope="row" className="py-1 font-normal">{index + 1}</th><td>{diameter}</td><td>{height}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              <h2 className="mt-6 text-2xl">Before you order</h2>
              <p className="mt-2 leading-relaxed text-stone-700">{note}</p>
              <p className="mt-2 text-sm text-stone-700">Include your preferred size, quantity and delivery destination so we can confirm price, availability and lead time.</p>
            </section>
            {sample && <nav aria-label="Wholesale by language" className="mt-5 flex flex-wrap gap-4 text-sm">
              <Link className="timing-link" lang="de" hrefLang="de" href={'/de/grosshandel/raeucherstaebchenhalter#'+item.id}>Händlerpreise anfragen</Link>
              <Link className="timing-link" lang="fr" hrefLang="fr" href={'/fr/grossiste/porte-encens#'+item.id}>Demander un tarif professionnel</Link>
            </nav>}
            <Link href={`/guides/buying/${guide}`} className="timing-link mt-5 inline-block">Read the {guide === 'incense' ? 'incense holder' : 'singing bowl'} buying guide</Link>
            <Link href={'/blog/topics/'+guide} className="timing-link mt-4 block">
              {guide === 'incense' ? 'Calculate the tray size for your incense sticks' : 'Compare bowl sizes, mallets and cushions'}
            </Link>
          </div>
        </div>
        <StyleComparison group={guide} code={item.id}/>
      </div>
    </div>
  )
}
