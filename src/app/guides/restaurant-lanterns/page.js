import { lanternSourceLink } from '@/lib/lantern-inquiry-source'
import Image from 'next/image'
import Link from 'next/link'
import StructuredData from '@/components/ui/StructuredData'
import { lanternCatalogPath, lanternGuidePath, lanternOrderSheetPath, siteUrl } from '@/lib/seo'
import { LANTERN_LEAD_TIME, LANTERN_MINIMUM_QUANTITY, LANTERN_MATERIALS, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'
import lanterns from '../../products/lanterns/catalog.json'

const title = 'Japanese and Korean Restaurant Lanterns: Sizes & Bulk Orders'
const description = `Compare round and long decorative lanterns for restaurants and shops. Standard long sizes run from 15 × 26 to 40 × 80 cm. Minimum order ${LANTERN_MINIMUM_QUANTITY} pieces; lead time ${LANTERN_LEAD_TIME} days.`
const examples = [
  ['bamboo', 'For a botanical theme, choose the bamboo design.'],
  ['ramen-round', 'For Japanese ramen signage, see the round design with lettering and a bowl illustration.'],
  ['korean-lettering', 'For Korean storefront signage, see the red, white and blue lanterns with Korean lettering.'],
]

export const metadata = {
  title,
  description,
  alternates: { canonical: lanternGuidePath },
  openGraph: { title, description, url: lanternGuidePath, images: [lanterns[0].image], locale: 'en_US' },
}

export default function RestaurantLanternGuide() {
  return (
    <div className="timing-page" lang="en">
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description,
        url: siteUrl(lanternGuidePath),
        inLanguage: 'en',
        publisher: { '@id': siteUrl('/#organization') },
      }} />
      <div className="timing-shell max-w-4xl py-12">
        <Link href={lanternSourceLink(lanternCatalogPath, lanternGuidePath)} className="timing-link text-sm">Lantern catalog</Link>
        <Link href={lanternOrderSheetPath} className="timing-link ml-4 text-sm">Bulk order sheet</Link>
        <Link href="/wholesale/restaurants" className="timing-link mt-4 block text-sm">Wholesale Japanese restaurant lanterns</Link>
        <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">Japanese and Korean restaurant lanterns</h1>
        <p className="mt-5 max-w-3xl leading-relaxed text-stone-700">
          MyZenBeads lists round and long decorative lanterns with botanical motifs, Japanese restaurant lettering
          and Korean storefront designs. The minimum order is {LANTERN_MINIMUM_QUANTITY} pieces and the stated lead time
          is {LANTERN_LEAD_TIME} days. Request a quote by design code to confirm availability, pricing and shipping.
        </p>

        <section className="mt-9">
          <h2 className="timing-heading">Choose by design</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {examples.map(([slug, usage]) => {
              const item = lanterns.find((design) => design.slug === slug)
              return (
                <Link key={slug} href={lanternSourceLink(`${lanternCatalogPath}/${slug}`, lanternGuidePath)} className="timing-card">
                  <div className="relative aspect-square bg-stone-100">
                    <Image src={item.image} alt={item.name.en} fill sizes="(max-width: 639px) 100vw, 33vw" className="object-contain" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg">{item.name.en}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">{usage}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        <section className="mt-9 timing-card p-5 sm:p-6">
          <h2 className="text-2xl">Standard sizes for long lanterns</h2>
          <table className="mt-4 w-full text-left text-sm">
            <caption className="sr-only">Long lantern diameter and height by model</caption>
            <thead><tr className="border-b border-stone-300"><th scope="col" className="py-2">Model</th><th scope="col">Diameter</th><th scope="col">Height</th></tr></thead>
            <tbody>
              {LONG_LANTERN_SIZES.map(({ model, diameter, height }) => (
                <tr key={model} className="border-b border-stone-100">
                  <th scope="row" className="py-2 font-normal">{model}</th><td>{diameter} cm</td><td>{height} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-stone-700">Round lantern dimensions are pending. Ask about the design you are considering.</p>
        </section>

        <section className="mt-9 space-y-4">
          <h2 className="text-2xl">Materials, lighting and delivery</h2>
          <dl className="space-y-3 leading-relaxed text-stone-700">
            <div><dt className="font-medium text-stone-900">Lantern materials</dt>
              <dd>{LANTERN_MATERIALS.en.join(', ')}.</dd></div>
            <div><dt className="font-medium text-stone-900">Lighting accessories</dt>
              <dd>Accessories are supplied according to the electrical specifications of the destination country.</dd></div>
            <div><dt className="font-medium text-stone-900">Shipping destinations</dt>
              <dd>Contact customer service to confirm delivery to your destination.</dd></div>
          </dl>
          <h2 className="text-2xl">What to include in a quote request</h2>
          <p className="text-stone-700">Include the design code, quantity, preferred material and size, destination country and postal code.</p>
          <Link href={lanternSourceLink(lanternCatalogPath, lanternGuidePath)} className="timing-button">Find a design and request a quote</Link>
        </section>
      </div>
    </div>
  )
}
