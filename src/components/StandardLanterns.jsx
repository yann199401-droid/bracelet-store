import LanternGuide, { GuideLinks, quoteProduct } from './LanternGuide'
import { topics, topicPath } from '@/lib/lantern-topics.mjs'
import { copy } from '@/lib/lantern-topic-copy.mjs'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPageLanguage } from '@/lib/i18n-server'
import { siteUrl } from '@/lib/seo'
import products from '@/lib/standard-catalog.json'
import { alternatives, standardPath, productCopy, colorNames, localize, sizeText } from '@/lib/standard-copy.mjs'
import BreadcrumbData from './ui/BreadcrumbData'
import StructuredData from './ui/StructuredData'
import StandardQuote from './StandardQuote'

function page(params) {
  const lang=getPageLanguage()||'en'
  const c=localize(lang)
  const slug=params?.parts?.[0]
  if(slug==='guides' && params.parts.length===2){
    const topic=topics.find(t=>t.slug===params.parts[1])
    if(!topic)notFound()
    const items=topic.codes.map(code=>products.find(p=>p.code===code))
    const links=alternatives(topicPath(topic))
    const {title,description}=copy[topic.id][lang]
    return {topic,items,lang,c,title,description,links,path:links[lang]}
  }
  const p=products.find(o=>o.slug===slug)
  if(params?.parts?.length>1 || (slug&&!p))notFound()
  const [title,description]=p?productCopy(p.code,lang):[c.title,c.intro]
  const links=alternatives(slug)
  const path=links[lang]
  return {p,lang,c,title,description,links,path}
}
export function generateMetadata({params}) {
  const {topic,items,p,lang,title,description,links,path}=page(params)
  const images=[topic?.image||items?.[0].image||(p||products[lang==='ja'?1:0]).image]
  return {title,description,alternates:{canonical:path,languages:links},
    openGraph:{title,description,url:path,images,locale:{en:'en_US',ko:'ko_KR',ja:'ja_JP'}[lang]},
    twitter:{card:'summary_large_image',title,description,images}}
}

export default function StandardLanterns({params}) {
  const {topic,items,p,lang,c,title,description,links,path}=page(params)
  const root=lang==='en'?'':'/'+lang
  const catalog=standardPath(lang)
  const range=lang==='ja'?[...products.slice(1,4),products[0],...products.slice(4)]:products
  const related=p?range.filter(o=>o!==p).sort((a,b)=>Number(b.material===p.material)-Number(a.material===p.material)).slice(0,3):range
  return <div className="timing-page">
    {lang!=='en' && <header className="bg-[#292d28] text-white">
      <div className="timing-shell flex flex-wrap items-center justify-between gap-3 py-3">
        <Link className="font-serif text-2xl" href={root}>MyZenBeads</Link>
        <nav className="flex gap-4">{Object.entries({en:'English',ja:'日本語',ko:'한국어'}).map(([key,label])=>
          <a key={key} href={links[key]} lang={key} hrefLang={key} aria-current={lang===key?'page':undefined} className="inline-flex min-h-11 items-center aria-[current=page]:underline">{label}</a>)}</nav>
      </div>
    </header>}
    <div className="timing-shell py-9">
      <BreadcrumbData trail={[[ 'MyZenBeads',root||'/en'],[c.title,catalog],...(p||topic?[[title,path]]:[])]}/>
      {topic?<><Link className="timing-link text-sm" href={catalog}>← {c.title}</Link>
        <LanternGuide {...{topic,items,lang,c,path}}/>
      </>:<>
      <StructuredData data={{'@context':'https://schema.org','@type':p?'WebPage':'CollectionPage',
        name:title,url:siteUrl(path),inLanguage:lang,description,
        ...(p?{identifier:p.code,image:[siteUrl(p.image)],about:{'@type':'Thing',name:title,description}}:
          {mainEntity:{'@type':'ItemList',itemListElement:range.map((o,i)=>({
            '@type':'ListItem',position:i+1,name:productCopy(o.code,lang)[0],url:siteUrl(standardPath(lang,o.slug)),
          }))}})}}/>
      <Link className="timing-link text-sm" href={p?catalog:root+'/products/lanterns'}>← {p?c.title:c.other}</Link>
      <header className="my-6 max-w-3xl">
        <p className="timing-kicker">{p?p.code+' · '+({Fabric:['Fabric','布','패브릭'],Paper:['Paper','紙','종이']}[p.material]?.[lang==='en'?0:lang==='ja'?1:2]||p.material):'MyZenBeads'}</p>
        <h1 className="my-4 font-serif text-3xl leading-tight sm:text-5xl">{title}</h1>
        <p className="leading-7">{description}</p>
        <p className="mt-4 font-medium text-[#45594a]">{c.terms}</p>
        <p className="mt-1 text-sm">{c.stock}</p>
      </header>
      <GuideLinks lang={lang} code={p?.code}/>
      {p && <>
        <StandardQuote key={p.code+lang} product={quoteProduct(p)} c={c} colors={colorNames(lang)} lang={lang} name={title}/>
        <section className="my-10 max-w-3xl">
          <h2 className="timing-heading">{c.dimensions}</h2>
          <table className="w-full text-left text-sm">
            <thead><tr>{['SKU',c.size,c.units].map(h=><th scope="col" key={h} className="pb-3">{h}</th>)}</tr></thead>
            <tbody>{p.variants.map(v=><tr key={v.sku} className="border-t border-stone-300">
              <th className="py-3 pr-2 font-medium" scope="row">{v.sku}</th><td>{sizeText(v)}</td><td>{v.masterPackQuantity}</td>
            </tr>)}</tbody>
          </table>
        </section>
        <h2 className="timing-heading">{c.related}</h2>
      </>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item,i)=>{
          const [name]=productCopy(item.code,lang)
          return <Link href={standardPath(lang,item.slug)} key={item.code} className="timing-card group p-4">
            <Image src={item.image} width={400} height={400} priority={!p&&i===0} alt={name}
              sizes="(max-width:639px) 90vw, (max-width:1023px) 44vw, 345px" className="aspect-square w-full object-contain"/>
            <p className="timing-kicker mt-4">{item.code} {item.patternOptions.length>0?' · '+c.pattern+' × '+item.patternOptions.length:''}</p>
            <h2 className="my-2 font-serif text-2xl group-hover:underline">{name} →</h2>
            <p className="text-sm">{sizeText(item.variants[0])}{item.variants.length>1?' – '+sizeText(item.variants.at(-1)):''}</p>
          </Link>
        })}
      </div>
      </>}
      <nav className="mt-9 flex flex-wrap gap-6 border-t border-stone-300 py-5">
        <Link className="timing-link" href={root+'/products/lanterns'}>{c.other}</Link>
        <Link className="timing-link" href={root+'/guides/restaurant-lanterns'}>{c.guide}</Link>
      </nav>
    </div>
  </div>
}
