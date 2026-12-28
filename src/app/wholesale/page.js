import { GuideLinks } from '@/components/LanternGuide'
import { buyers } from '@/lib/buyer-pages'
import Image from 'next/image'
import Link from 'next/link'
import lanterns from '../products/lanterns/catalog.json'
import { LANTERN_MINIMUM_QUANTITY, LANTERN_LEAD_TIME, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'
import { lanternSourceLink } from '@/lib/lantern-inquiry-source'
import { newCollections } from '@/lib/new-collections'

export const metadata = {
  title: 'Wholesale Lanterns & Buddhist Supplies',
  description: 'Source lanterns, incense holders, beads and singing bowls. Compare standard lanterns from 10 pieces with LN designs from 200 and request a wholesale quote.',
  alternates: { canonical: '/wholesale' },
  openGraph: { images: [lanterns[0].image] },
}

export default function Wholesale() {
  return <div className="timing-page">
    <div className="timing-shell py-12">
      <h1 className="timing-heading">Wholesale lanterns and Buddhist supplies</h1>
      <p className="mb-5 max-w-3xl leading-7">For a quote, include the design code, quantities by size and delivery country. Check the <Link href="/blog" className="timing-link">buying guides and sizing tools</Link> before choosing a model.</p>
      <div className="timing-card mb-6 flex flex-wrap items-center justify-between gap-4 p-5">
        <Link className="timing-button" href="/wholesale/incense-holders">Wholesale incense holders &amp; ash catchers</Link>
        <Link className="timing-link" href="/samples">Request incense holder samples</Link>
        <Link className="timing-link" href="/ordering">How ordering works</Link>
      </div>
      <nav aria-label="Incense wholesale by language" className="mb-7 flex flex-wrap gap-x-6 gap-y-3">
        <Link className="timing-link" lang="de" hrefLang="de" href="/de/grosshandel/raeucherstaebchenhalter">Räucherstäbchenhalter im Großhandel</Link>
        <Link className="timing-link" lang="fr" hrefLang="fr" href="/fr/grossiste/porte-encens">Porte-encens en gros pour les boutiques</Link>
      </nav>
      <nav aria-label="Wholesale by setting" className="mb-9 grid gap-3 sm:grid-cols-2">
        {Object.entries(buyers).map(([key,b])=><Link key={key} className="timing-card p-4 hover:underline" href={'/wholesale/'+key}>{b.title} →</Link>)}
      </nav>
      <section className="mb-8 rounded-xl bg-[#e9eadf] p-6">
        <h2 className="text-2xl">Standard lanterns from 10 pieces</h2>
        <p className="my-3 leading-7">Allow 20–25 days before dispatch for 10–200 standard lanterns, plus transit time. For larger quantities or custom artwork, ask us to confirm the schedule.</p>
        <Link className="timing-link" href="/products/lanterns/standard">Browse sizes, colours and printed designs →</Link>
        <GuideLinks lang="en"/>
      </section>
      <section className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <p className="timing-kicker">Wholesale · Restaurants and retailers</p>
          <h2 className="my-5 text-3xl">LN series for restaurants and shops</h2>
          <p className="text-lg">{LANTERN_MINIMUM_QUANTITY} pieces minimum · {LANTERN_LEAD_TIME} days lead time</p>
          <p className="my-5 leading-7">Choose a design below, then enter your quantity and destination. Include any artwork or packaging requirements for review. We’ll confirm availability, shipping options and pricing by email.</p>
          <a className="timing-button" href="#design">Request an LN series quote</a>
          <Link className="timing-link mt-5 block" href="/wholesale/practice-supplies">Buying beads, incense holders or singing bowls?</Link>
          <Link className="timing-link mt-4 block" href="/products/lanterns/bulk-order-sheet">Share the order sheet with your team</Link>
        </div>
        <div className="relative aspect-[5/4] rounded-xl bg-white">
          <Image priority src={lanterns[0].image} fill sizes="(max-width: 767px) 100vw, 50vw" alt="Long white lantern with green bamboo" className="object-contain" />
        </div>
      </section>
      <section className="my-12 grid gap-6 border-y border-stone-300 py-10 md:grid-cols-2">
        <div>
          <h2 className="timing-heading">Check the hanging space</h2>
          <p className="leading-7">Use the table for long lanterns. Ask for round dimensions by design code. For illuminated displays, include your destination’s voltage and plug type so we can check suitable accessories.</p>
          <p className="mt-4">Confirm the delivery area and transit time separately before setting an opening date.</p>
        </div>
        <table className="w-full text-left">
          <caption className="mb-3 text-left font-medium">Long lantern dimensions</caption>
          <thead><tr><th>Model</th><th>Diameter</th><th>Height</th></tr></thead>
          <tbody>{LONG_LANTERN_SIZES.map(s => <tr className="border-t border-stone-200" key={s.model}><th className="py-2">{s.model}</th><td>{s.diameter} cm</td><td>{s.height} cm</td></tr>)}</tbody>
        </table>
      </section>
      <h2 id="design" className="timing-heading scroll-mt-24">Choose a design for your quote</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {lanterns.map(item => <a className="timing-card p-3" key={item.slug} href={lanternSourceLink('/products/lanterns/' + item.slug, '/wholesale') + '#bulk-inquiry'}>
          <div className="relative aspect-square"><Image src={item.image} fill sizes="(max-width: 767px) 45vw, 25vw" className="object-contain" alt={item.name.en} /></div>
          <p className="my-2 text-sm">{item.code} · {item.shape}</p>
          <span className="timing-link">{item.name.en} →</span>
        </a>)}
      </div>
      <Link className="timing-link mt-6 inline-block" href="/product-reference#questions">Ordering and delivery FAQ</Link>
      <h2 className="mb-3 mt-12 text-3xl">Stocking a shop or practice space?</h2>
      <p>Ask about quantities and lead times for each style. The 200-piece minimum applies to lanterns only.</p>
      <div className="mt-5 flex flex-wrap gap-5">
        <Link href="/en/collections/timing?from=%2Fwholesale" className="timing-link">Bracelets and strands</Link>
        {newCollections.map(c => <Link key={c.id} className="timing-link" href={'/en'+c.href+'?from=%2Fwholesale'}>{c.name.en}</Link>)}
      </div>
    </div>
  </div>
}
