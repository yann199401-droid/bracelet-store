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
const title = 'Wholesale Incense Holders & Ash Catchers'
const description = 'Compare brass incense stick holders, walnut ash catchers and lotus trays for your shop. Request unit prices, minimum quantities and freight by style.'
const range = styles.map(([id,name,detail]) => ({
  id,name,detail, ...catalogDetails.find(d => d.item.id === id)
}))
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
    <h1 className="my-5 max-w-3xl text-4xl leading-tight md:text-5xl">Wholesale incense holders &amp; ash catchers</h1>
    <p className="max-w-2xl leading-7">For incense shops, gift stores and studio buyers. Start with the sticks you sell. A brass insert needs a separate tray, while a walnut holder catches ash along its length.</p>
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
      </article>)}
    </div>
    <section id="quote" className="mt-12 grid scroll-mt-24 items-start gap-8 md:grid-cols-[2fr_3fr]">
      <div className="space-y-4 leading-7">
        <h2 className="text-3xl">Compare wholesale prices by style</h2>
        <p>Select styles and enter your target quantity for each. Ask us to confirm the minimum order quantity (MOQ) per style, whether styles can be combined, and the unit price at each quantity.</p>
        <h3 className="text-xl">Shipping to the US, UK or EU</h3>
        <p>Include your city and ZIP or postal code in the notes. For EU orders, specify the destination country. We’ll check delivery options, shipping costs and lead time for your address before you order.</p>
        <h3 className="text-xl">Checking a new stick size?</h3>
        <p>Measure the uncoated end and the horizontal distance from the holder to the tip. Check that the tray extends beyond the tip to catch falling ash.</p>
        <Link href="/blog/topics/incense#planner" className="timing-link block">Calculate the tray size</Link>
        <Link href="/ordering" className="timing-link block">How ordering works</Link>
      </div>
      <Request initial="brass-holder" wholesale source={path}/>
    </section>
  </div></div>
}
