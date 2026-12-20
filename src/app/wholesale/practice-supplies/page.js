import Link from 'next/link'
import Image from 'next/image'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import StructuredData from '@/components/ui/StructuredData'
import { records } from '@/lib/product-reference'
import { catalogQuotePath } from '@/lib/catalog-inquiry'
import { siteUrl } from '@/lib/seo'

const path = '/wholesale/practice-supplies'
const title = 'Wholesale beads, incense holders and singing bowls'
const description = 'Plan an order for a shop or meditation studio. Compare bead sizes, incense holder fit and bowl accessories, then request a quote by style.'
export const metadata = { title, description, alternates: { canonical: path } }

const groups = [
  ['beads', 'Bracelets and prayer beads', 'red-sandalwood-bracelet-10mm',
    'For a gift counter, list wrist measurements separately from bead diameter. The pictured bracelet is listed with 19 beads of 10 mm each. Its supplier identifies the wood as Indian red sandalwood. Ask for material confirmation before printing a retail label.',
    'For recitation, specify the counting pattern you need. Ask how many beads are counted and whether a marker or main bead is included in that number.'],
  ['incense', 'Incense holders for sticks', 'brass-holder',
    'A shop selling several stick sizes can pair a removable brass insert with a separate tray. The drop-shaped insert has a hole of about 2.2 mm. Measure the end of each stick before choosing an insert.',
    'If you want to sell a kit, request separate quantities for inserts and trays. Ask whether they arrive packed together.'],
  ['singing-bowls', 'Singing bowls for a meditation studio', 'buddha-tone-bowl',
    'For a class of twelve, compare twelve bowls with twelve complete sets. A set for each seat might include a bowl, a mallet and a cushion. Ask for each component to be listed separately.',
    'Specify rim diameter and weight. For the Buddha Tone bowl, two supplier references disagree on size 1. Request actual measurements and ask whether a recording of the selected bowl is available.'],
]

export default function TradeGuide() {
  return <div className="timing-page"><article className="timing-shell max-w-5xl py-12">
    <BreadcrumbData trail={[[ 'Wholesale','/wholesale'],[title,path]]}/>
    <StructuredData data={{'@context':'https://schema.org','@type':'Article',headline:title,
      description, inLanguage:'en', mainEntityOfPage:siteUrl(path), articleBody:groups.map(g=>g.slice(3).join(' ')).join(' ')}}/>
    <Link className="timing-link" href="/wholesale">Wholesale orders</Link>
    <h1 className="my-6 max-w-3xl text-4xl leading-tight">{title}</h1>
    <p className="max-w-2xl leading-8">We quote each style separately. Send your quantity and destination to confirm the minimum order, unit price, delivery options and lead time. The 200-piece minimum applies only to <Link className="underline" href="/products/lanterns/bulk-order-sheet">lanterns</Link>.</p>
    <nav aria-label="Shop by product" className="my-7 flex flex-wrap gap-5">
      {groups.map(([id,name])=><a key={id} href={'#'+id} className="timing-link">{name}</a>)}
    </nav>
    {groups.map(([id,name,key,body,check])=>{
      const item = records.find(r=>r.key===key && r.group===id)
      const quote = id==='beads' ? '/en/collections/timing?from=%2Fwholesale#'+key :
        catalogQuotePath({language:'en',collection:id==='incense'?'incense-holders':id,item:key,source:path})
      return <section key={id} id={id} className="grid scroll-mt-24 gap-6 border-t border-stone-300 py-9 md:grid-cols-[1fr_2fr]">
        <Link href={item.href} className="timing-link">
          <Image src={item.images[0]} width={420} height={420} alt="" className="mb-3 aspect-square w-full max-w-xs rounded-xl bg-white object-contain"/>
          {item.name}
        </Link>
        <div><h2 className="text-2xl">{name}</h2>
          <p className="mt-4 leading-7">{body}</p><p className="my-4 leading-7">{check}</p>
          <Link className="timing-button" href={quote}>Request a quote for this style</Link>
          <Link className="timing-link mt-5 block" href={'/guides/buying/'+id}>Read the buying guide</Link>
        </div>
      </section>
    })}
    <section className="timing-card p-6">
      <h2 className="text-2xl">Sample inquiry for a shop</h2>
      <p className="mt-4 leading-7">Could you quote 24 drop-shaped brass inserts and 24 matching 17 cm trays for delivery to Bristol, UK? Our sticks measure 2 mm at the base. Please confirm fit, minimum quantities, packing, shipping cost and the earliest dispatch date.</p>
      <p className="mt-3 text-sm">This example shows a requested quantity. Availability and minimums depend on the selected style.</p>
    </section>
  </article></div>
}
