import Image from 'next/image'
import Link from 'next/link'
import { siteUrl } from '@/lib/seo'
import { topics, topicPath } from '@/lib/lantern-topics.mjs'
import { copy, ui } from '@/lib/lantern-topic-copy.mjs'
import { standardPath, productCopy, colorNames, sizeText } from '@/lib/standard-copy.mjs'
import StructuredData from './ui/StructuredData'
import StandardQuote from './StandardQuote'

export function GuideLinks({lang,code,exclude}) {
  const list=topics.filter(t=>t.id!==exclude && (!code||t.codes.includes(code)))
  if(!list.length)return null
  return <nav aria-label={ui[lang].guides} className="my-6 flex flex-wrap gap-x-6 gap-y-2 border-y border-stone-300 py-3">
    <span className="timing-kicker self-center">{ui[lang].guides}</span>
    {list.map(t=><Link key={t.id} className="timing-link inline-flex min-h-11 items-center" href={standardPath(lang,topicPath(t))}>{copy[t.id][lang].title} →</Link>)}
  </nav>
}

export function quoteProduct(p) {
  return {...p,variants:p.variants.map(({sku,size})=>({sku,size}))}
}

export default function LanternGuide({topic,items,lang,c,path}) {
  const text=copy[topic.id][lang], labels=ui[lang]
  const hero=topic.image||items[0].image
  return <article className={lang==='ko'?'break-keep':''}>
    <StructuredData data={{
      '@context':'https://schema.org','@type':'Article',headline:text.title,description:text.description,
      image:siteUrl(hero),inLanguage:lang,mainEntityOfPage:siteUrl(path),url:siteUrl(path),
      author:{'@type':'Organization',name:'MyZenBeads',url:siteUrl('/')},
      about:items.map(item=>({'@type':'Thing',name:productCopy(item.code,lang)[0],url:siteUrl(standardPath(lang,item.slug))})),
    }}/>
    <header className="my-7 grid items-center gap-6 md:grid-cols-[1.2fr_1fr] lg:gap-14">
      <div>
        <p className="timing-kicker">{labels.guides} · {topic.codes.join(' / ')}</p>
        <h1 className="my-4 text-balance font-serif text-3xl leading-tight lg:text-5xl lg:leading-tight">{text.title}</h1>
        <p className="max-w-xl leading-7">{text.description}</p>
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <a href="#select" className="timing-button">{c.request} ↓</a>
          <a href="#specs" className="timing-link">{labels.compare}</a>
        </div>
      </div>
      <figure>
        <div className={topic.id==='crest'?'relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-xl':'relative h-56 overflow-hidden rounded-xl bg-white md:h-80 lg:h-96'}>
          <Image src={hero} priority fill sizes="(min-width:768px) 480px, 94vw" alt={text.caption}
            className={topic.id==='temple'?'object-contain':'object-cover'}/>
        </div>
        <figcaption className="mt-2 text-sm text-stone-600">{text.caption}</figcaption>
      </figure>
    </header>
    <section id="specs" className="scroll-mt-24 rounded-xl bg-[#e9eadf] p-5 md:p-8">
      <h2 className="font-serif text-2xl">{labels.compare}</h2>
      {items.map(p=><div key={p.code} className="my-4 flex flex-wrap items-center justify-between gap-3 border-b border-stone-400/50 pb-4">
        <div>
          <h3 className="font-medium">{productCopy(p.code,lang)[0]}</h3>
          <p className="mt-1 leading-7">{p.material} · {p.variants.map(sizeText).join(' / ')}
            {p.patternOptions.length>0?' · '+c.pattern+' × '+p.patternOptions.length:''}</p>
          {p.code==='LPB' && <p className="leading-7">{p.stockColors.map(key=>colorNames(lang)[key]).join(' · ')}</p>}
        </div>
        <Link className="timing-link" href={standardPath(lang,p.slug)}>{labels.details} · {p.code} →</Link>
      </div>)}
      <p className="leading-7"><strong>{labels.terms}</strong> · {c.terms} {c.stock}</p>
      {topic.id==='crest'&&<p className="mt-2 leading-7">{labels.artwork}</p>}
    </section>
    <section className="py-10">
      <h2 className="timing-heading">{labels.plan}</h2>
      <ol className="grid gap-6 md:grid-cols-3">
        {text.steps.map(([heading,detail],i)=><li key={heading} className="border-t border-stone-300 pt-4">
          <h3 className="mb-2 text-lg font-medium"><span className="mr-3 font-serif text-[#876746]">0{i+1}</span>{heading}</h3>
          <p className="leading-7">{detail}</p>
        </li>)}
      </ol>
      <aside className="mt-6 border-l-2 border-[#876746] pl-5 leading-7"><strong>{labels.example}</strong><p>{text.example}</p></aside>
    </section>
    <section id="select" className="scroll-mt-24 border-t border-stone-300 pt-8">
      <h2 className="timing-heading">{labels.select}</h2>
      <StandardQuote key={lang+topic.id} product={quoteProduct(items[0])} second={items[1]&&quoteProduct(items[1])}
        lang={lang} c={c} colors={colorNames(lang)} name={text.title}
        guide={{slug:topic.slug,field:text.field,choose:labels.choose,stock:labels.stock,artwork:labels.artwork}}/>
    </section>
    <section className="max-w-3xl py-5">
      <h2 className="timing-heading">{labels.faq}</h2>
      {text.faq.map(([q,a])=><details key={q} className="border-t border-stone-300 py-4">
        <summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2 leading-7">{a}</p>
      </details>)}
    </section>
    <GuideLinks lang={lang} exclude={topic.id}/>
  </article>
}
