import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getPageLanguage } from '@/lib/i18n-server'
import { regionalItems, sections } from '@/lib/regional-catalog'
import { storefrontAlternates, storefrontLanguageLinks } from '@/lib/storefront-paths'
import { LANTERN_MINIMUM_QUANTITY, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'
import { catalogDetails } from '@/lib/catalog-details'
import { siteUrl } from '@/lib/seo'
import StructuredData from '@/components/ui/StructuredData'
import RegionalInquiry from '@/components/inquiry/RegionalInquiry'

function pageInfo(params) {
  const lang = getPageLanguage()
  const ja = lang === 'ja'
  const root = '/' + lang
  const path = '/' + (params.parts || []).join('/')
  const categories = sections.map(([group, url, jp, kr, jText, kText]) => ({
    group, url, name: ja ? jp : kr, text: ja ? jText : kText,
  }))
  const category = categories.find(c => c.url === path)
  const contact = path === '/about'
  if (!category && !contact && path !== '/') notFound()
  const quote = ja ? 'お問い合わせ' : '문의하기'
  const title = category?.name || (contact ? quote : ja ? 'ブレスレット・お香の道具・シンギングボウル・提灯' : '구슬 팔찌와 향꽂이, 싱잉볼, 매장용 장식등')
  const description = category?.text || (contact
    ? (ja ? '価格や在庫、配送についてのご質問は、こちらからお寄せください。' : '가격과 재고, 배송에 관해 궁금한 점을 남겨 주세요.')
    : (ja ? '静かに座る時間に、日々の装いに。手首に合うブレスレットや、お香を楽しむための道具をお選びください。' : '가만히 앉아 마음을 가다듬는 시간, 손목에 팔찌를 두르는 아침. 일상에 어울리는 물건을 골라 보세요.'))
  const items = regionalItems(lang)
  const list = items.filter(i => i.group === category?.group)
  return { lang, ja, root, path, category, categories, contact, title, quote, description, items, list }
}

export function generateMetadata({ params }) {
  const { path, lang, title, description, list } = pageInfo(params)
  const languages = storefrontAlternates(path)
  return {
    title, description, alternates: { canonical: languages[lang], languages },
    openGraph: { title, description, url: languages[lang], locale: lang === 'ja' ? 'ja_JP' : 'ko_KR',
      images: [list[0]?.images[0] || '/images/banners/hero-bracelet.jpg'] },
  }
}

function SizeTable({ ja, lantern }) {
  const rows = lantern ? LONG_LANTERN_SIZES.map(s => [s.model,s.diameter,s.height])
    : catalogDetails.find(d => d.item.id === 'buddha-tone-bowl').item.sizes.map(([d,h],i) => [i+1,d,h])
  return <table className="my-4 w-full max-w-lg text-left text-sm">
    <caption className="mb-2 text-left font-medium">{lantern ? (ja ? '長提灯の寸法' : '긴 장식등 규격') : (ja ? '「仏音」のサイズ（目安）' : '불음 싱잉볼 크기(약)')}</caption>
    <thead><tr><th>{ja ? '番号' : '호수'}</th><th>{lantern ? (ja ? '直径' : '지름') : (ja ? '口径' : '입구 지름')} (cm)</th><th>{ja ? '高さ' : '높이'} (cm)</th></tr></thead>
    <tbody>{rows.map(([n,d,h]) => <tr className="border-t border-stone-200" key={n}><th className="py-2">{n}</th><td>{d}</td><td>{h}</td></tr>)}</tbody>
  </table>
}

export default function RegionalStore({ params, searchParams }) {
  const { lang, ja, root, path, category, categories, contact, title, quote, description, items, list } = pageInfo(params)
  const selected = contact && items.find(i => i.key === searchParams?.item)
  if (contact && searchParams?.item && !selected) notFound()
  const links = storefrontLanguageLinks(root + path)
  const hero = '/images/banners/hero-bracelet.jpg'
  const go = ja ? 'この商品の見積もりを依頼する' : '이 상품 견적 문의하기'
  return <div className={'timing-page leading-7 ' + (ja ? '' : 'break-keep')}>
    <header className="bg-[#292d28] text-white">
      <div className="timing-shell flex flex-wrap items-center justify-between gap-2 py-3">
        <Link href={root} className="font-serif text-2xl">MyZenBeads</Link>
        <nav aria-label={ja ? '言語' : '언어'} className="flex flex-wrap gap-3 text-sm">
          {Object.entries({en:'EN','zh-Hant':'繁中',th:'ไทย',ja:'日本語',ko:'한국어'}).map(([code,label]) =>
            <a key={code} lang={code} hrefLang={code} href={links[code] + (selected && ['ja','ko'].includes(code) ? '?item='+selected.key : '')}
              aria-current={lang === code ? 'page' : undefined} className="inline-flex min-h-11 items-center aria-[current=page]:underline">{label}</a>)}
        </nav>
      </div>
    </header>
    <nav className="timing-shell flex flex-wrap items-center gap-x-5 py-3 text-sm" aria-label={ja ? 'メニュー' : '메뉴'}>
      {[...categories,{url:'/about',name:quote}].map(c => <Link key={c.url} href={root+c.url} aria-current={c.url===path?'page':undefined}
        className="inline-flex min-h-11 items-center underline-offset-4 hover:underline aria-[current=page]:underline">{c.name}</Link>)}
    </nav>
    {path === '/' ? <>
      <section className="relative bg-stone-950 text-white">
        <Image alt="" src={hero} fill priority sizes="100vw" className="object-cover opacity-50" />
        <div className="timing-shell relative py-24 md:py-36">
          <h1 className="text-3xl leading-snug md:text-5xl">{ja ? '日々の暮らしに、静かなひとときを。' : '하루에 잠시, 고요한 시간을.'}</h1>
          <p className="mt-5 max-w-lg">{description}</p>
        </div>
      </section>
      <div className="timing-shell grid gap-5 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(c => <Link className="timing-card" href={root+c.url} key={c.group}>
          <div className="relative aspect-square"><Image fill alt="" sizes="(max-width:639px) 90vw, (max-width:1023px) 45vw, 24vw" className="object-contain" src={items.find(i=>i.group===c.group).images[0]}/></div>
          <h2 className="p-5 text-xl">{c.name} →</h2>
        </Link>)}
      </div>
    </> : <div className="timing-shell py-10">
      <h1 className="timing-heading">{title}</h1>
      <p className="mb-6 max-w-2xl">{description}</p>
      {contact ? <div className="timing-card max-w-3xl p-5">
        {selected && <Link href={root+categories.find(c=>c.group===selected.group).url+'#'+selected.key} className="timing-link mb-5 block">{selected.sku} {selected.name}</Link>}
        <RegionalInquiry key={selected?.key || 'general'} language={lang} item={selected?.key} minimum={selected?.sku ? LANTERN_MINIMUM_QUANTITY : 1}/>
      </div> : <>
        <StructuredData data={{ '@context':'https://schema.org', '@type':'CollectionPage', name:title, inLanguage:lang, url:siteUrl(root+path),
          mainEntity:{ '@type':'ItemList', itemListElement:list.map((item,i)=>({
            '@type':'ListItem', position:i+1, name:item.name, url:siteUrl(root+path+'#'+item.key),
          })) } }}/>
        {category.group==='restaurant-lanterns' && <>
          <SizeTable ja={ja} lantern/>
          <p className="mb-6 max-w-2xl">{ja ? '丸提灯の寸法、素材の種類、配送可能な地域については、品番を添えてお問い合わせください。' : '원형 장식등의 치수와 소재 종류, 배송 가능 지역은 품번과 함께 문의해 주세요.'}</p>
        </>}
        <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item,i)=><article className="timing-card scroll-mt-5" key={item.key} id={item.key}>
            <a href={item.images[0]} className="relative block aspect-[4/3]"><Image src={item.images[0]} fill priority={i===0} sizes="(max-width:639px) 94vw, (max-width:1023px) 46vw, 33vw" alt={item.name} className="object-contain"/></a>
            <div className="p-5">
              {item.sku && <p className="timing-kicker">{item.sku}</p>}
              <h2 className="mb-3 text-xl">{item.name}</h2>
              {item.note && <p>{item.note}</p>}
              {item.key==='buddha-tone-bowl' && <SizeTable ja={ja}/>}
              <Link className="timing-button mt-5" href={root+'/about?item='+item.key}>{go}</Link>
            </div>
          </article>)}
        </div>
      </>}
    </div>}
    <footer className="bg-[#ede9df]"><div className="timing-shell flex flex-wrap gap-6 py-8">
      <Link href={root}>MyZenBeads</Link><Link href={root+'/about'} className="timing-link">{quote}</Link>
      <a href="mailto:info@myzenbeads.com">info@myzenbeads.com</a>
    </div></footer>
  </div>
}
