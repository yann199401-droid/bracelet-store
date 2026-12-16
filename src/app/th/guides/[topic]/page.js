import { notFound } from 'next/navigation'
import Link from 'next/link'
import { thaiTopics, thaiProducts } from '@/lib/th-products'
import { guideLanguages } from '@/lib/storefront-paths'
import { siteUrl } from '@/lib/seo'
import StructuredData from '@/components/ui/StructuredData'

function lookup(key) { return Object.hasOwn(thaiTopics,key) ? thaiTopics[key] : notFound() }
export function generateMetadata({params}) {
  const g = lookup(params.topic)
  const languages = guideLanguages(params.topic)
  return { title:g.guide, description:g.tips[1][1], alternates:{canonical:languages.th,languages} }
}
export default function Guide({params}) {
  const g = lookup(params.topic)
  return <div className="timing-page"><article className="mx-auto max-w-3xl px-5 py-12">
    <StructuredData data={{'@context':'https://schema.org','@type':'Article',headline:g.guide,articleBody:g.tips.flat().join(' '),inLanguage:'th',mainEntityOfPage:siteUrl('/th/guides/'+params.topic)}}/>
    <Link className="timing-link" href={g.path}>← {g.title}</Link>
    <h1 className="timing-heading mt-6">{g.guide}</h1>
    {g.tips.map(([title,text])=><section className="border-t py-6" key={title}><h2 className="mb-3 text-xl">{title}</h2><p className="leading-8">{text}</p></section>)}
    <h2 className="mt-5 text-2xl">ดูรายละเอียดสินค้า</h2>
    {thaiProducts.filter(i=>i.group===params.topic).map(i=><Link key={i.key} className="timing-link block py-3" href={'/th/items/'+i.key}>{i.name}</Link>)}
  </article></div>
}
