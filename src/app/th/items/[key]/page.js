import RelatedStyles from '@/components/RelatedStyles'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { thaiProducts, thaiTopics } from '@/lib/th-products'
import { catalogDetails } from '@/lib/catalog-details'
import { itemLanguages } from '@/lib/storefront-paths'
import { siteUrl } from '@/lib/seo'
import { LANTERN_MINIMUM_QUANTITY, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'
import StructuredData from '@/components/ui/StructuredData'
import RegionalInquiry from '@/components/inquiry/RegionalInquiry'

function lookup(key) {
  return thaiProducts.find(i=>i.key===key) ?? notFound()
}
export function generateMetadata({params}) {
  const i = lookup(params.key)
  const languages = itemLanguages(i.href,i.key)
  return { title:i.name, description:i.name+' · '+i.note, alternates:{canonical:languages.th,languages}, twitter:{card:'summary_large_image',title:i.name,description:i.note,images:[i.images[0]]}, openGraph:{title:i.name,description:i.note,url:languages.th,images:i.images} }
}
export default function ThaiItem({params}) {
  const i = lookup(params.key)
  const g = thaiTopics[i.group]
  const url = siteUrl('/th/items/'+i.key)
  const sizes = i.shape === 'long' ? LONG_LANTERN_SIZES.map(s=>[s.model,s.diameter,s.height])
    : catalogDetails.find(d=>d.item.id===i.key)?.item.sizes?.map(([d,h],j)=>[j+1,d,h])
  return <div className="timing-page"><div className="timing-shell py-10">
    <BreadcrumbData trail={[[g.title, g.path], [i.name, url]]}/>
    <StructuredData data={{'@context':'https://schema.org','@type':'WebPage','@id':url+'#webpage',url,name:i.name,description:i.note,image:i.images.map(siteUrl),identifier:i.sku}}/>
    <Link className="timing-link" href={g.path}>← {g.title}</Link>
    <div className="mt-6 grid items-start gap-8 md:grid-cols-2">
      <div className="grid grid-cols-2 gap-3">
        {i.images.map((src,n)=><a key={src} className={'timing-card relative aspect-square '+(!n?'col-span-2':'')} href={src}>
          <Image src={src} alt={i.name+' ภาพที่ '+(n+1)} fill priority={!n} sizes={n?'(max-width:767px) 45vw, 24vw':'(max-width:767px) 92vw, 48vw'} className="object-contain"/>
        </a>)}
      </div>
      <div>
        <h1 className="timing-heading">{i.name}</h1>
        {i.sku && <p>รหัสสินค้า {i.sku}</p>}
        <p className="my-4 leading-8">{i.note}</p>
        <a className="timing-button" href="#quote">ขอใบเสนอราคา</a>
        {sizes && <table className="my-6 w-full text-left text-sm"><thead><tr><th>เบอร์</th><th>เส้นผ่านศูนย์กลาง (ซม.)</th><th>สูง (ซม.)</th></tr></thead>
          <tbody>{sizes.map(([n,d,h])=><tr key={n} className="border-t"><th className="py-2">{n}</th><td>{d}</td><td>{h}</td></tr>)}</tbody></table>}
        <p className="my-5 leading-8">{g.tips[i.sku ? 2 : 0][1]}</p>
        <Link href={'/th/guides/'+i.group} className="timing-link">{g.guide}</Link>
      </div>
    </div>
    <section id="quote" className="timing-card mt-10 scroll-mt-24 p-5">
      <h2 className="mb-4 text-xl">สอบถามราคา · {i.name}</h2>
      <RegionalInquiry key={i.key} language="th" item={i.key} minimum={i.sku?LANTERN_MINIMUM_QUANTITY:1}/>
    </section>
    <RelatedStyles lang="th" current={i} items={thaiProducts}/>
  </div></div>
}
