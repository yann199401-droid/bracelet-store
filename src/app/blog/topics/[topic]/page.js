import { fieldNotes, notePath } from '@/lib/field-notes'
import SizePlanner from '@/components/practice/SizePlanner'
import StructuredData from '@/components/ui/StructuredData'
import { siteUrl } from '@/lib/seo'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buyingGuides, buyingGuidePath } from '@/lib/buying-guides'
import { notes, topicPath } from '@/lib/topic-notes'
import { catalogDetails } from '@/lib/catalog-details'
import lanterns from '@/app/products/lanterns/catalog.json'
import beads from '@/app/collections/timing/catalog.json'

function find(slug) {
  return buyingGuides.find(g => g.slug === slug) ?? notFound()
}

export function generateStaticParams() {
  return buyingGuides.map(g => ({ topic: g.slug }))
}

export function generateMetadata({ params }) {
  const g = find(params.topic)
  const image = catalogDetails.find(d => d.guide === g.slug)?.item.images[0] ||
    (g.slug === 'beads' ? beads[0] : lanterns[0]).image
  return {
    title: ({ incense: 'Incense tray size calculator and holder guide', 'restaurant-lanterns': 'Restaurant lantern spacing calculator and layout guide' })[g.slug] || g.topic + ' | Practical guides',
    description: ({
      'singing-bowls': 'Compare singing bowl diameters, mallets and cushions. Learn what to measure and how to request a recording before choosing a bowl.',
      'restaurant-lanterns': 'Plan lantern spacing for a restaurant entrance. Estimate quantities, compare sizes and prepare a bulk inquiry for 200 or more lanterns.',
    })[g.slug] || 'Eight practical notes on ' + g.topic.toLowerCase() + '. ' + g.summary,
    openGraph: { images: [image] },
    alternates: { canonical: topicPath(g.slug) },
  }
}

export default function Topic({ params }) {
  const g = find(params.topic)
  const articles = notes[g.slug]
  const visit = path => path + (path.includes('?') ? '&' : '?') + 'from=' + encodeURIComponent(topicPath(g.slug))
  return <div className="timing-page">
    <StructuredData data={{
      '@context': 'https://schema.org', '@type': 'CollectionPage',
      name: g.topic, url: siteUrl(topicPath(g.slug)), inLanguage: 'en',
      hasPart: articles.map(([id, headline, first, second]) => ({
        '@type': 'Article', headline, inLanguage: 'en',
        url: siteUrl(topicPath(g.slug) + '#' + id),
        publisher: { '@id': siteUrl('/#organization') },
        articleBody: first + ' ' + second,
      })),
    }} />
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Link href="/blog" className="timing-link">All buying guides</Link>
      <h1 className="mb-4 mt-6 text-4xl md:text-5xl">{g.topic}</h1>
      <p className="text-lg leading-8">{g.summary}</p>
      <Link className="timing-link mt-5 inline-block" href={'/product-reference#'+g.slug}>Compare listed specifications</Link>
      {['incense', 'restaurant-lanterns'].includes(g.slug) && <SizePlanner lantern={g.slug === 'restaurant-lanterns'} />}
      <nav className="my-8 grid gap-4 rounded-xl bg-[#ede9df] p-6" aria-label="In this collection">
        <Link className="timing-link" href={buyingGuidePath(g.slug)}>{g.title}</Link>
        <Link className="timing-link" href={notePath(g.slug)}>{fieldNotes.find(n => n.slug === g.slug)?.title}</Link>
        {articles.map(([id,title]) => <a key={id} className="timing-link" href={'#'+id}>{title}</a>)}
      </nav>
      {articles.map(([id,title,first,second],i) => {
        const [label,href] = g.related[({
          incense: [0,1,3,2,0,1,2,1],
          'singing-bowls': [0,1,2,0,0,2,1,0],
          'restaurant-lanterns': [1,2,1,2,1,0,2,1],
        }[g.slug] || [])[i] ?? 0]
        return <article id={id} key={id} className="scroll-mt-24 border-t border-stone-300 py-8">
          <h2 className="text-3xl">{title}</h2>
          <p className="my-4 leading-8">{first}</p><p className="mb-5 leading-8">{second}</p>
          <Link href={visit(href)} className="timing-link">{label} →</Link>
        </article>
      })}
      <Link href={visit(g.collection)} className="timing-button">Browse {g.topic.toLowerCase()}</Link>
      {g.slug === 'incense' && <Link href="/wholesale/incense-holders" className="timing-link mt-5 block">Compare incense holders for your shop</Link>}
      {g.slug === 'restaurant-lanterns'  && <Link href="/wholesale/restaurants" className="timing-link mt-5 block">Wholesale Japanese restaurant lanterns</Link>}
    </div>
  </div>
}
