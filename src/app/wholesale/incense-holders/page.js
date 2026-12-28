import { TradeNav } from '@/components/TradePage'
import { tradePaths } from '@/lib/trade-locales'
import Image from 'next/image'
import Link from 'next/link'
import Request from '../../samples/Request'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import StructuredData from '@/components/ui/StructuredData'
import { siteUrl } from '@/lib/seo'
import { styles } from '@/lib/sample-styles'
import { catalogDetails } from '@/lib/catalog-details'

const path = '/wholesale/incense-holders'
const title = 'Wholesale Incense Stick Holders & Ash Catchers'
const description = 'Buying incense holders in bulk? Compare brass inserts, walnut ash catchers and lotus trays in inches and metric sizes. Request pricing, minimums and shipping.'
const range = styles.map(([id,name,detail]) => ({
  id,name,detail, ...catalogDetails.find(d => d.item.id === id)
}))
const inchSpecs = {
  'brass-holder': 'Opening ≈ 0.087 in',
  'walnut-holder': 'Overall ≈ 8.86 × 1.77 × 0.35 in',
  'lotus-tray': 'Diameter ≈ 4.72, 5.51 or 6.69 in',
}
const images = [range[1].item.images[0]]
export const metadata = {
  title, description, alternates: { canonical: path, languages: tradePaths },
  openGraph: { title, description, url: path, images },
  twitter: { card: 'summary_large_image', title, description, images }
}

export default function TradePage() {
  return <div className="timing-page"><div className="timing-shell py-12">
    <TradeNav lang="en"/>
    <BreadcrumbData trail={[['Wholesale','/wholesale'],[title,path]]}/>
    <StructuredData data={{ '@context':'https://schema.org', '@type':'ItemList', name:title,
      itemListElement:range.map((d,i)=>({ '@type':'ListItem', position:i+1, name:d.name, url:siteUrl(d.href) })) }}/>
    <Link className="timing-link" href="/wholesale">Wholesale</Link>
    <h1 className="my-5 max-w-3xl text-4xl leading-tight md:text-5xl">Wholesale incense stick holders &amp; ash catchers</h1>
    <p className="max-w-2xl leading-7">Buying for an incense shop, gift store or studio? Pair a brass insert with a separate tray, or choose a walnut holder with a built-in ash catcher.</p>
    <div className="my-6 flex flex-wrap items-center gap-5">
      <a href="#quote" className="timing-button">Request wholesale pricing</a>
      <Link className="timing-link" href="/samples">Check sample availability</Link>
    </div>
    <div className="grid gap-5 md:grid-cols-3">
      {range.map(d=><article className="timing-card p-5" key={d.id}>
        <Image src={d.item.images[0]} width={420} height={420} sizes="(max-width: 767px) 90vw, 30vw"
          priority={d.id==='brass-holder'} alt={d.name} className="aspect-square w-full bg-white object-contain"/>
        <h2 className="mt-5 text-xl"><Link href={d.href} className="timing-link">{d.name}</Link></h2>
        <p className="mt-3 leading-7">{d.detail}</p>
        <p className="my-3 text-sm text-stone-700">{inchSpecs[d.id]}</p>
        <Link className="timing-link" href={`/samples?style=${d.id}#request`}>Check sample availability<span className="sr-only"> for {d.name}</span></Link>
      </article>)}
    </div>
    <section id="quote" className="mt-12 grid scroll-mt-24 items-start gap-8 md:grid-cols-[2fr_3fr]">
      <div className="space-y-4 leading-7">
        <h2 className="text-3xl">Compare wholesale prices by style</h2>
        <p>Select styles and enter your target quantity for each. Ask us to confirm the minimum order quantity (MOQ) per style, whether styles can be combined, and the unit price at each quantity.</p>
        <h3 className="text-xl">Shipping to the US, UK or EU</h3>
        <p>For a US shipping estimate, include your city, state and ZIP code. For other destinations, enter your country, city and postal code if available. You can leave out the street address.</p>
        <h3 className="text-xl">Checking a new stick size?</h3>
        <p>Measure the uncoated end and the horizontal distance from the holder to the tip. Check that the tray extends beyond the tip to catch falling ash.</p>
        <Link href="/guides/buying/incense" className="timing-link block">See the incense tray size chart</Link>
        <Link href="/blog/topics/incense#planner" className="timing-link block">Calculate the tray size</Link>
        <Link href="/ordering" className="timing-link block">How ordering works</Link>
      </div>
      <Request initial="brass-holder" wholesale source={path}/>
    </section>
  </div></div>
}
