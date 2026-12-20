import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { studies, buyers } from '@/lib/buyer-pages'
import { records } from '@/lib/product-reference'
import { siteUrl } from '@/lib/seo'
import StructuredData from '@/components/ui/StructuredData'
import BreadcrumbData from '@/components/ui/BreadcrumbData'

function get(key) {
  if (!Object.hasOwn(studies,key)) notFound()
  return studies[key]
}
export function generateMetadata({params}) {
  const study = get(params.topic)
  return { title:study.title, description:study.intro, alternates:{canonical:'/blog/measurements/'+params.topic} }
}
export default function Study({params}) {
  const {title,intro,key,source,columns,rows,steps,audience} = get(params.topic)
  const item = records.find(r=>r.key===key)
  const path = '/blog/measurements/'+params.topic
  return <div className="timing-page"><article className="timing-shell max-w-3xl py-12">
    <BreadcrumbData trail={[[ 'Journal','/blog'],[title,path]]}/>
    <StructuredData data={{'@context':'https://schema.org','@type':'Article',headline:title,description:intro,
      mainEntityOfPage:siteUrl(path),image:siteUrl(item.images[0]),inLanguage:'en',author:{'@type':'Organization',name:'MyZenBeads'},
      articleBody:[source,...rows.flat(),...steps.flat()].join(' ')}}/>
    <Link href="/blog" className="timing-link">Journal</Link>
    <h1 className="my-6 text-4xl leading-tight">{title}</h1>
    <p className="text-lg leading-8">{intro}</p>
    <figure className="my-7 grid items-center gap-5 sm:grid-cols-[10rem_1fr]">
      <Image src={item.images[0]} width={160} height={160} alt={item.name} className="aspect-square rounded-lg object-contain"/>
      <figcaption className="leading-7">{source} <Link className="underline" href={item.href}>View product specifications</Link></figcaption>
    </figure>
    <table className="w-full text-left text-sm"><caption className="pb-4 text-left">Worked example using supplier dimensions. No independent fit test.</caption>
      <thead><tr>{columns.map(c=><th className="p-2" key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{rows.map(([a,b,c])=><tr className="border-t border-stone-300" key={a}><th scope="row" className="p-2">{a}</th><td className="p-2">{b}</td><td className="p-2">{c}</td></tr>)}</tbody>
    </table>
    {steps.map(([h,p])=><section key={h} className="my-7"><h2 className="text-2xl">{h}</h2><p className="mt-3 leading-8">{p}</p></section>)}
    <Link className="timing-link" href={'/wholesale/'+audience}>{buyers[audience].title} →</Link>
  </article></div>
}
