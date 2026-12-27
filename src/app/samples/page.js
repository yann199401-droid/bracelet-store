import Link from 'next/link'
import Image from 'next/image'
import Request from './Request'
import { styles } from '@/lib/sample-styles'
import { catalogDetails } from '@/lib/catalog-details'

export const metadata={
  title:'Incense Holder Samples for Retailers',
  description:'Compare a brass insert, walnut stick holder and lotus ash tray. Ask about sample costs, quantities and delivery for your shop in one request.',
  alternates:{canonical:'/samples'},
  openGraph:{images:[catalogDetails.find(d=>d.item.id==='walnut-holder').item.images[0]]}
}
export default function Samples({searchParams}) {
  const initial=styles.find(([key])=>key===searchParams?.style)?.[0] || styles[0][0]
  const wholesale=searchParams?.intent==='wholesale'
  return <div className="timing-page"><div className="timing-shell py-12">
    <Link href="/en/collections/incense-holders" className="timing-link">Incense holders &amp; trays</Link>
    <h1 className="my-5 max-w-3xl text-4xl leading-tight md:text-5xl">Incense holder samples for your shop</h1>
    <p className="max-w-2xl leading-7">Check the fit with the sticks you sell. Choose one or more styles below. We’ll confirm availability, sample costs or wholesale pricing, minimums, freight and lead time before you decide.</p>
    <Link className="timing-link mt-5 block" href="/wholesale/incense-holders">Buying in bulk? Compare wholesale incense holders</Link>
    <a href="#request" className="timing-button mt-5">Choose styles and quantities</a>
    <div className="my-9 grid gap-5 sm:grid-cols-3">
      {styles.map(([key,name,detail])=>{
        const d=catalogDetails.find(x=>x.item.id===key)
        return <Link key={key} className="timing-card p-4" href={d.href}>
          <Image src={d.item.images[0]} width={400} height={400} alt="" className="aspect-square w-full rounded-lg bg-white object-contain"/>
          <h2 className="my-3 text-xl underline underline-offset-4">{name}</h2>
          <p className="text-sm leading-6">{detail}</p>
        </Link>
      })}
    </div>
    <div id="request" className="grid scroll-mt-24 items-start gap-6 md:grid-cols-[2fr_3fr]">
      <div><h2 className="text-3xl">Start with a fit check</h2>
        <p className="my-4 leading-7">For upright incense, tell us the diameter at the base. For an angled stick, measure how far the tip extends horizontally from the hole. Include these measurements in your notes.</p>
        <Link className="timing-link block" href="/blog/topics/incense#planner">Check your tray size</Link>
        <Link className="timing-link mt-4 block" href="/ordering">How quotes and ordering work</Link>
        <p className="mt-6 text-sm">This request does not place an order or take payment.</p>
      </div>
      <Request key={initial+wholesale} initial={initial} wholesale={wholesale}/>
    </div>
  </div></div>
}
