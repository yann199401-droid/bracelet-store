import Image from 'next/image'
import Link from 'next/link'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import StructuredData from '@/components/ui/StructuredData'
import { lanternSourceLink } from '@/lib/lantern-inquiry-source'
import { LANTERN_MINIMUM_QUANTITY, LANTERN_LEAD_TIME, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'
import { flowerGuidePath as path, lanternCatalogPath, siteUrl } from '@/lib/seo'
import lanterns from '@/app/products/lanterns/catalog.json'

const title = 'Japanese Flower Lanterns: Plum Blossoms & Crests'
const description = 'Compare three Japanese-style flower lanterns for restaurant windows and entrances. See plum branches, red crests, long lantern sizes and bulk ordering details.'
const designs = [
  ['plum-blossom','Plum blossom branches','A fine branch curves across the lower half of the lantern. The open space above it keeps the pattern light. Try this design beside a menu or in a window where customers can see the smaller blossoms up close.'],
  ['red-plum-crest','Red plum blossom crest','One red flower with a yellow centre fills the face of the tall lantern. The bold outline makes a clear repeating pattern across a row of windows. Ask for the overall drop including the hook if clearance is tight.'],
  ['red-floral-round','Round floral crest','A red floral emblem follows the curve of the ivory body. Compare this wider silhouette with the two long designs before choosing a spot above a counter. Confirm its diameter and hanging height separately.'],
].map(([slug,heading,text])=>({
  ...lanterns.find(item=>item.slug===slug),heading,text,href:lanternCatalogPath+'/'+slug,
}))
const images = designs.map(d=>({url:d.image,width:d.width,height:d.height,alt:d.description.en}))
export const metadata = {
  title,description,alternates:{canonical:path},
  openGraph:{title,description,url:path,images,type:'article'},
  twitter:{card:'summary_large_image',title,description,images:[images[0].url]},
}

export default function FlowerGuide() {
  return <div className="timing-page"><article className="timing-shell py-10">
    <BreadcrumbData trail={[[ 'Buying guides','/blog'],[title,path]]}/>
    <StructuredData data={{
      '@context':'https://schema.org','@type':'Article',headline:title,description,inLanguage:'en',
      mainEntityOfPage:siteUrl(path),image:designs.map(d=>siteUrl(d.image)),
      author:{'@type':'Organization',name:'MyZenBeads'},publisher:{'@id':siteUrl('/#organization')},
      mainEntity:{'@type':'ItemList',itemListElement:designs.map((d,i)=>({
        '@type':'ListItem',position:i+1,name:d.name.en,url:siteUrl(d.href),
      }))},
    }}/>
    <Link className="timing-link text-sm" href={lanternCatalogPath}>All Japanese and Korean lanterns</Link>
    <header className="my-8 grid items-end gap-5 md:grid-cols-[3fr_2fr]">
      <div><p className="timing-kicker">Restaurant design · Three floral motifs</p>
        <h1 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Japanese flower lanterns</h1>
        <p className="mt-4 max-w-xl leading-7">Start with the view from the street. A red crest stands out across a storefront, while a flowering branch rewards a closer look. Compare these three Japanese-style designs before choosing a size.</p>
      </div>
      <div className="md:text-right">
        <p className="mb-3 text-sm">Minimum {LANTERN_MINIMUM_QUANTITY} pieces · Lead time {LANTERN_LEAD_TIME} days</p>
        <a className="timing-button" href="#sizes">Compare dimensions</a>
      </div>
    </header>
    <div className="grid gap-5 md:grid-cols-3">
      {designs.map((d,i)=><section key={d.code} className="timing-card flex flex-col">
        <Link href={d.href} className="relative block aspect-square bg-white">
          <Image fill src={d.image} alt={d.description.en} sizes="(max-width:767px) 92vw, 350px" className="object-contain" priority={i===0}/>
        </Link>
        <div className="flex flex-1 flex-col items-start p-5">
          <p className="timing-kicker">{d.code} · {d.shape==='long'?'Long':'Round'}</p>
          <h2 className="my-3 font-serif text-2xl"><Link href={d.href}>{d.heading}</Link></h2>
          <p className="mb-5 leading-7">{d.text}</p>
          <Link className="timing-link mt-auto" href={lanternSourceLink(d.href,path)+'#bulk-inquiry'}>Request a quote for {d.code} →</Link>
        </div>
      </section>)}
    </div>
    <section className="grid scroll-mt-24 gap-8 border-b border-stone-300 py-12 md:grid-cols-2" id="sizes">
      <div><h2 className="font-serif text-3xl">Which size fits your display?</h2>
        <p className="mt-4 leading-7">For example, a 30 cm opening leaves just 5 cm on either side of a 20 cm diameter lantern when centred. Measure the clear width and the space from the hanging point to the lowest acceptable edge. Allow for hooks and fittings.</p>
        <p className="my-4 leading-7">For the round lantern (LN-004), send both measurements with your inquiry. The long lantern chart does not apply to this shape.</p>
        <Link className="timing-link" href="/blog/topics/restaurant-lanterns#planner">Calculate spacing for a row of lanterns</Link>
      </div>
      <table className="w-full text-left text-sm">
        <caption className="pb-3 text-left font-medium">Long designs only · LN-002 and LN-009</caption>
        <thead><tr>{['Model','Diameter','Height'].map(h=><th key={h} scope="col" className="py-2">{h}</th>)}</tr></thead>
        <tbody>{LONG_LANTERN_SIZES.map(s=><tr className="border-t border-stone-300" key={s.model}>
          <th scope="row" className="py-2 font-normal">{s.model}</th><td>{s.diameter} cm</td><td>{s.height} cm</td>
        </tr>)}</tbody>
      </table>
    </section>
    <section className="max-w-3xl py-10"><h2 className="font-serif text-3xl">Ordering for several restaurants</h2>
      <p className="my-4 leading-7">List each design code, size and quantity by location. Ask whether the styles can be combined to meet the minimum. Delivery coverage, freight and transit time depend on the destination.</p>
      <Link className="timing-button" href="/wholesale/restaurants">Plan a wholesale restaurant order</Link>
    </section>
  </article></div>
}
