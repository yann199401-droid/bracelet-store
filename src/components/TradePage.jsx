import Image from 'next/image'
import { tradeCopy, tradePaths } from '@/lib/trade-locales'
import { styles } from '@/lib/sample-styles'
import { catalogDetails } from '@/lib/catalog-details'
import { siteUrl } from '@/lib/seo'
import StructuredData from '@/components/ui/StructuredData'
import TradeRequest from './TradeRequest'

const images = styles.map(([key]) => catalogDetails.find(d => d.item.id === key).item.images[0])
export function tradeMetadata(lang) {
  const {title, description} = tradeCopy[lang]
  const canonical = tradePaths[lang]
  return {
    title, description, alternates: { canonical, languages: tradePaths },
    openGraph: {title, description, locale:lang === 'fr' ? 'fr_FR' : 'de_DE', url:canonical, images:[images[1]]},
    twitter: {card:'summary_large_image', title, description, images:[images[1]]},
  }
}

export function TradeNav({lang}) {
  return <nav aria-label={tradeCopy[lang]?.nav || 'Language'} className="flex flex-wrap gap-4 text-sm">
    {Object.entries({en:'English',de:'Deutsch',fr:'Français'}).map(([id,name])=>
      <a key={id} href={tradePaths[id]} lang={id} hrefLang={id} aria-current={id===lang?'page':undefined}
        className="inline-flex min-h-11 items-center underline-offset-4 hover:underline aria-[current=page]:underline">{name}</a>)}
  </nav>
}

export default function TradePage({lang}) {
  const c = tradeCopy[lang]
  return <div id="top" className="timing-page [overflow-wrap:anywhere] [hyphens:auto]">
    <div className="timing-shell">
      <header className="flex flex-wrap items-center justify-between gap-x-5 border-b border-stone-300 py-4">
        <a className="font-serif text-2xl" href={tradePaths[lang]}>MyZenBeads</a>
        <TradeNav lang={lang}/>
      </header>
      <StructuredData data={{'@context':'https://schema.org','@type':'ItemList',name:c.heading,
        itemListElement:c.models.map(([name],i)=>({'@type':'ListItem',position:i+1,name,url:siteUrl(tradePaths[lang]+'#'+styles[i][0])}))}}/>
      <div className="max-w-3xl py-10 md:py-14">
        <p className="timing-kicker">{c.label}</p>
        <h1 className="my-5 font-serif text-4xl leading-tight md:text-5xl">{c.heading}</h1>
        <p className="max-w-2xl leading-7">{c.intro}</p>
        <a href={lang==='fr'?'#devis':'#anfrage'} className="timing-button mt-6">{c.cta}</a>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {c.models.map(([name,text],i)=><article className="timing-card p-5" id={styles[i][0]} key={name}>
          <a href={images[i]}><Image src={images[i]} alt={name} width={420} height={420} priority={i===0}
            sizes="(max-width:767px) 88vw, 31vw" className="aspect-square w-full object-contain"/></a>
          <h2 className="my-4 font-serif text-2xl">{name}</h2>
          <p className="leading-7">{text}</p>
          <a className="timing-link mt-3 inline-flex min-h-11 items-center" href={'#qty-'+styles[i][0]}>
            {c.quoteModel}<span className="sr-only"> · {name}</span> ↓
          </a>
        </article>)}
      </div>
      <section className="mt-8 max-w-3xl">
        <h2 className="mb-3 font-serif text-2xl">{c.choice}</h2>
        <p className="leading-7">{c.answer}</p>
      </section>
      <div id={lang==='fr'?'devis':'anfrage'} className="grid items-start gap-8 py-12 md:grid-cols-[2fr_3fr]">
        <div className="space-y-6">{c.info.map(([q,a])=><section key={q}>
          <h2 className="mb-2 font-serif text-2xl">{q}</h2><p className="leading-7">{a}</p>
        </section>)}</div>
        <TradeRequest lang={lang} c={c} path={tradePaths[lang]}/>
      </div>
      <footer className="flex flex-wrap justify-between gap-4 border-t border-stone-300 py-8">
        <a className="timing-link" href="/en/collections/incense-holders" hrefLang="en">{c.catalog}</a>
        <a className="timing-link" href="#top">{c.top} ↑</a>
      </footer>
    </div>
  </div>
}
