import Link from 'next/link'
import { records } from '@/lib/product-reference'
import { buyingGuides } from '@/lib/buying-guides'
import { siteUrl } from '@/lib/seo'
import { LANTERN_MINIMUM_QUANTITY, LANTERN_LEAD_TIME } from '@/lib/lantern-specs'
import StructuredData from '@/components/ui/StructuredData'

const path = '/product-reference'
export const metadata = {
  title: 'Product Specifications & Ordering FAQ',
  description: 'Compare bead sizes, incense holders, singing bowls and lanterns. Check listed dimensions, supplier notes and details to confirm before ordering.',
  alternates: { canonical: path },
}

const questions = [
  ['Can I order a bracelet to fit my wrist?', 'Yes. Send the design code, your wrist circumference and how you like the bracelet to fit. A bead diameter in millimetres tells you the size of a single bead.'],
  ['Do all long strands have 108 beads?', 'The count varies by design. Where a count is missing, ask for the bead count and layout before choosing a strand for recitation.'],
  ['Which measurements should I send for incense?', 'For a stick, measure the end that goes into the holder. For a coil, send its widest diameter and height on its support. The outer dimensions of a box do not establish its internal clearance.'],
  ['Do singing bowls come with a mallet and cushion?', 'Please check the included accessories for your chosen size. A photo showing a pairing does not guarantee that both accessories are included.'],
  ['How many lanterns can I order and how long will it take?', 'The minimum is ' + LANTERN_MINIMUM_QUANTITY + ' pieces. Lead time is ' + LANTERN_LEAD_TIME + ' days. Confirm transit time separately. For lighting accessories, include the electrical specifications for the destination country.'],
  ['Where can you deliver and how do I get a price?', 'Send the design, quantity and destination on the product inquiry form. We will confirm delivery coverage, freight and pricing by email.'],
]

export default function Reference() {
  const groups = buyingGuides.map(g => ({ ...g, items: records.filter(r => r.group === g.slug) }))
  const ordered = groups.flatMap(g => g.items)
  return <div className="timing-page">
    <StructuredData data={{
      '@context': 'https://schema.org', '@type': 'ItemList', name: 'Product specifications',
      numberOfItems: ordered.length,
      itemListElement: ordered.map((item,i) => ({
        '@type': 'ListItem', position: i+1, name: item.name, url: siteUrl(item.href),
      })),
    }} />
    <StructuredData data={{
      '@context': 'https://schema.org', '@type': 'FAQPage', '@id': siteUrl(path + '#questions'),
      mainEntity: questions.map(([name,text]) => ({
        '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
      })),
    }} />
    <div className="timing-shell py-12">
      <Link href="/products" className="timing-link">Product catalog</Link>
      <h1 className="my-6 text-4xl md:text-5xl">Product specifications & ordering FAQ</h1>
      <p className="max-w-2xl leading-7">Compare {ordered.length} designs. Measurements and material notes come from product records and supplier images. Open a design to see its photos and request a quote.</p>
      <nav aria-label="Jump to a collection" className="my-8 flex flex-wrap gap-5">
        {groups.map(g => <a key={g.slug} href={'#'+g.slug} className="timing-link">{g.topic}</a>)}
        <a className="timing-link" href="#questions">Ordering FAQ</a>
      </nav>
      {groups.map(g => <section id={g.slug} className="mb-12 scroll-mt-24" key={g.slug}>
        <h2 className="timing-heading">{g.topic}</h2>
        {g.slug === 'restaurant-lanterns' && <Link className="timing-button mb-5" href="/wholesale">Long lantern size chart & wholesale quotes</Link>}
        <div className="grid gap-4 md:grid-cols-2">
          {g.items.map(item => <article key={item.key} className="timing-card p-5">
            <h3 className="text-xl"><Link className="timing-link" href={item.href}>{item.sku && item.sku + ' · '}{item.name}</Link></h3>
            <p className="my-3 leading-7">{item.description}</p>
            <dl>{item.specs.slice(0, item.sku ? 2 : 3).map(([k,v]) =>
              <div className="border-t border-stone-200 py-2" key={k}><dt className="font-medium">{k}</dt><dd>{v}</dd></div>)}</dl>
            {item.note && <p className="mt-2 text-sm leading-6 text-stone-700">{item.note}</p>}
          </article>)}
        </div>
        <Link className="timing-link mt-5 inline-block" href={'/blog/topics/'+g.slug}>Read the {g.topic.toLowerCase()} guides →</Link>
      </section>)}
      <section id="questions" className="scroll-mt-24 max-w-3xl">
        <h2 className="timing-heading">Ordering FAQ</h2>
        {questions.map(([q,a]) => <div key={q} className="mb-6"><h3 className="text-xl">{q}</h3><p className="mt-2 leading-7">{a}</p></div>)}
        <Link href="/en/about#contact" className="timing-button">Ask about a design</Link>
      </section>
    </div>
  </div>
}
