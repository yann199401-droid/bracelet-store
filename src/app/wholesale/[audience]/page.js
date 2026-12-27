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
  const image = params.audience==='restaurants' && records.find(r=>r.key==='plum-blossom')?.images[0]
  return { ...(image ? {openGraph:{title:page.title,description:page.intro,url:'/wholesale/'+params.audience,images:[image]},
    twitter:{card:'summary_large_image',title:page.title,description:page.intro,images:[image]}} : {}), title:page.title, description:page.intro, alternates:{canonical:'/wholesale/'+params.audience} }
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
    {params.audience==='restaurants' && <section className="mt-9 grid items-center gap-6 rounded-xl bg-white p-5 md:grid-cols-2">
      <Image src={records.find(r=>r.key==='plum-blossom').images[0]} width={450} height={450} priority
        sizes="(max-width:767px) 86vw, 430px" alt="Red plum branches on a long Japanese-style lantern" className="mx-auto w-full rounded-lg"/>
      <div className="space-y-4 leading-7">
        <h2 className="font-serif text-3xl">Lettering or a floral design?</h2>
        <p>Use a sushi or ramen motif to show what you serve at the entrance. For a dining room shared by several concepts, a plum blossom design lets you repeat the same pattern across locations.</p>
        <Link href="/guides/japanese-flower-lanterns" className="timing-link block">Compare three Japanese flower lanterns</Link>
        <Link href="/products/lanterns/bulk-order-sheet" className="timing-link block">Open the bulk order sheet</Link>
      </div>
    </section>}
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
            <Image width={340} height={340} src={item.images[0]} alt={item.name} className="mb-4 aspect-square w-full object-contain"/>
            {item.name} {item.sku} →
          </Link>
        })}
      </div>
    </section>
    {params.audience==='restaurants' && <section className="timing-card mb-8 p-6">
      <h2 className="text-2xl">What should a bulk quote include?</h2>
      <p className="my-3 leading-7">For a 200-piece order split evenly across four locations, list 50 pieces per site. Ask for the unit price by model, packing details, any lighting accessories and a separate freight estimate for each delivery address. Confirm whether split delivery is available before setting an opening date.</p>
      <Link className="timing-link" href="/guides/restaurant-lanterns">Check lantern sizes and material options</Link>
    </section>}
    {params.audience==='restaurants' && <Link className="timing-link mb-6 block" href="/products/lanterns/korean-lettering">Also sourcing Korean restaurant lanterns? View the lettering design</Link>}
    <h2 className="text-xl">Example inquiry</h2><p className="mt-3 max-w-2xl leading-8">{brief}</p>
  </article></div>
}
