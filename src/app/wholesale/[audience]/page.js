import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { buyers, studies } from '@/lib/buyer-pages'
import { records } from '@/lib/product-reference'
import BreadcrumbData from '@/components/ui/BreadcrumbData'

function get(key) {
  if (!Object.hasOwn(buyers,key)) notFound()
  return buyers[key]
}
export function generateMetadata({params}) {
  const page = get(params.audience)
  return { title:page.title, description:page.intro, alternates:{canonical:'/wholesale/'+params.audience} }
}
export default function Buyer({params}) {
  const {title,intro,points,items,brief,topic} = get(params.audience)
  const path = '/wholesale/'+params.audience
  const source = encodeURIComponent(path)
  return <div className="timing-page"><article className="timing-shell max-w-5xl py-12">
    <BreadcrumbData trail={[[ 'Wholesale','/wholesale'],[title,path]]}/>
    <Link href="/wholesale" className="timing-link">Wholesale</Link>
    <h1 className="my-6 max-w-3xl text-4xl leading-tight">{title}</h1>
    <p className="max-w-2xl leading-8">{intro}</p>
    <a href="#styles" className="timing-button mt-5">Choose a style for a quote</a>
    <div className="my-9 grid gap-6 border-y border-stone-300 py-8 md:grid-cols-3">
      {points.map(([label,text])=><section key={label}><h2 className="mb-3 text-xl">{label}</h2><p className="leading-7">{text}</p></section>)}
    </div>
    {studies[topic] ? <Link className="timing-link" href={'/blog/measurements/'+topic}>{studies[topic].title}</Link> :
      <Link className="timing-link" href="/blog/topics/restaurant-lanterns#planner">Calculate spacing for your storefront</Link>}
    <section id="styles" className="my-9 scroll-mt-24">
      <h2 className="text-2xl">Request a quote by style</h2>
      <p className="my-4">Include quantity, delivery city and country, and your preferred arrival date. We’ll confirm pricing and availability by email.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(key=>{
          const item = records.find(r=>r.key===key)
          const href = item.group==='beads' ? '/en/collections/timing?from='+source+'#'+key :
            item.href+'?from='+source+(item.sku?'#bulk-inquiry':'')
          return <Link key={key} href={href} className="timing-card p-4 hover:underline">
            <Image width={340} height={340} src={item.images[0]} alt="" className="mb-4 aspect-square w-full object-contain"/>
            {item.name} {item.sku} →
          </Link>
        })}
      </div>
    </section>
    <h2 className="text-xl">Example inquiry</h2><p className="mt-3 max-w-2xl leading-8">{brief}</p>
  </article></div>
}
