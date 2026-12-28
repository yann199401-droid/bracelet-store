import { guideLanguages } from '@/lib/storefront-paths'
import StructuredData from '@/components/ui/StructuredData'
import { siteUrl } from '@/lib/seo'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import { lanternSourceLink } from '@/lib/lantern-inquiry-source'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { buyingGuidePath, buyingGuides } from '@/lib/buying-guides'

export function generateStaticParams() {
  return buyingGuides.map(({ slug }) => ({ topic: slug }))
}

function guideFor(topic) {
  return buyingGuides.find(({ slug }) => slug === topic) ?? notFound()
}

export function generateMetadata({ params }) {
  const guide = guideFor(params.topic)
  return { title: guide.title, description: guide.summary, alternates: { canonical: buyingGuidePath(guide.slug), languages: guideLanguages(guide.slug) } }
}

export default function BuyingGuidePage({ params }) {
  const guide = guideFor(params.topic)
  const from = encodeURIComponent(buyingGuidePath(guide.slug))
  function visit(href) {
    if (guide.slug === 'restaurant-lanterns' && href.startsWith('/products/lanterns')) {
      return lanternSourceLink(href, buyingGuidePath(guide.slug))
    }
    if (!href.startsWith('/en/collections/') || !['incense', 'singing-bowls'].includes(guide.slug)) return href
    const [path, hash] = href.split('#')
    return `${path}?from=${from}${hash ? '#' + hash : ''}`
  }
  return (
    <div className="timing-page">
      <StructuredData data={{
        '@context': 'https://schema.org', '@type': 'Article',
        headline: guide.title, description: guide.summary, inLanguage: 'en',
        mainEntityOfPage: siteUrl(buyingGuidePath(guide.slug)),
        publisher: { '@id': siteUrl('/#organization') },
        articleBody: guide.sections.flat().join(' '),
      }} />
      <BreadcrumbData trail={[
        ['Buying guides', '/blog'],
        [guide.title, buyingGuidePath(guide.slug)],
      ]} />
      <article className="timing-shell max-w-4xl py-12">
        <Link href={`/blog/topics/${guide.slug}`} className="timing-link text-sm">{guide.topic} guides</Link>
        <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">{guide.title}</h1>
        <p className="mt-4 text-lg text-stone-700">{guide.summary}</p>
        {guide.slug === 'incense' && <section className="timing-card my-6 p-5">
          <h2 className="text-2xl">Incense tray size chart</h2>
          <p className="my-3 leading-7">With an insert in the center of a round tray, only half the width is available on each side. Allow extra room for the rim and for falling ash.</p>
          <table className="w-full text-left">
            <caption className="sr-only">Round tray measurements with approximate inch equivalents</caption>
            <thead><tr><th scope="col">Tray diameter</th><th scope="col">Center to edge</th></tr></thead>
            <tbody>{[12,14,17].map(cm => <tr key={cm} className="border-t border-stone-200">
              <th scope="row" className="py-3 font-normal">{(cm/2.54).toFixed(2)} in ({cm} cm)</th>
              <td>{(cm/2/2.54).toFixed(2)} in ({cm/2} cm)</td>
            </tr>)}</tbody>
          </table>
          <div className="mt-4 flex flex-wrap gap-4">
            <Link className="timing-link" href="/samples?style=lotus-tray#request">Ask about a lotus tray sample</Link>
            <Link className="timing-link" href="/wholesale/incense-holders">Compare wholesale incense stick holders</Link>
          </div>
        </section>}
        {guide.slug==='beads' && <section className="timing-card my-6 p-5">
          <h2 className="text-2xl">Bead size chart for a ruler</h2>
          <p className="my-3 leading-7">Use five evenly sized round beads with no gaps or spacers. A row of beads measures differently from the inside of a finished bracelet.</p>
          <table className="w-full text-left">
            <thead><tr><th>Five beads in a row</th><th>One bead across</th></tr></thead>
            <tbody>{[6,8,10,12].map(mm=><tr key={mm} className="border-t border-stone-200"><td className="py-2">{5*mm} mm</td><td>{mm} mm</td></tr>)}</tbody>
          </table>
          <Link className="timing-link mt-4 block" href="/guide#bead-diameter">See where to place the ruler →</Link>
          <Link className="timing-link mt-3 block" href="/en/collections/timing">Compare bracelet sizes and ask about wrist fit →</Link>
        </section>}
        {['incense', 'restaurant-lanterns'].includes(guide.slug) && (
          <Link className="timing-link mt-4 inline-block" href={`/blog/topics/${guide.slug}#planner`}>
            {guide.slug === 'incense' ? 'Check your stick against three tray sizes' : 'Calculate how many lanterns fit your storefront'} →
          </Link>
        )}
        {guide.sections.map(([heading, body]) => (
          <section key={heading} className="mt-7 border-t border-stone-200 pt-5">
            <h2 className="text-2xl">{heading}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">{body}</p>
          </section>
        ))}
        <section className="timing-card mt-8 p-5">
          <h2 className="text-2xl">Compare styles and specifications</h2>
          <ul className="mt-3 space-y-2">
            {guide.related.map(([label, href]) => <li key={href}><Link href={visit(href)} className="timing-link">{label}</Link></li>)}
          </ul>
          <Link href={visit(guide.collection)} className="timing-button mt-5">Browse {guide.topic.toLowerCase()}</Link>
        </section>
        {guide.existing?.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl">Related guides</h2>
            <ul className="mt-3 space-y-2">
              {guide.existing.map(([label, href]) => <li key={href}><Link href={href} className="timing-link">{label}</Link></li>)}
            </ul>
          </section>
        )}
      </article>
    </div>
  )
}
