import { GuideLinks } from '@/components/LanternGuide'
import RelatedStyles from '@/components/RelatedStyles'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getPageLanguage } from '@/lib/i18n-server'
import { regionalItems, sections } from '@/lib/regional-catalog'
import { regionalGuides } from '@/lib/regional-guides'
import { itemLanguages, guideLanguages, storefrontAlternates, storefrontLanguageLinks } from '@/lib/storefront-paths'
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
  const items = regionalItems(lang)
  const detail = items.find(i => path === '/items/'+i.key)
  const topic = categories.find(c => path === '/guides/'+c.group)
  const category = topic || categories.find(c => detail ? c.group === detail.group : c.url === path)
  const guide = category && regionalGuides[category.group][lang]
  const contact = path === '/about'
  if (!category && !contact && path !== '/') notFound()
  const quote = ja ? 'お問い合わせ' : '문의하기'
  const title = detail?.name || (topic && guide[0]) || category?.name || (contact ? quote : ja ? 'ブレスレット・お香の道具・シンギングボウル・提灯' : '구슬 팔찌와 향꽂이, 싱잉볼, 매장용 장식등')
  const round = detail?.shape === 'round'
  const detailText = detail && (detail.sku
    ? detail.name + ' (' + detail.sku + ') ' + category.text + (round ? (ja ? ' 丸提灯の寸法はお問い合わせください。' : ' 원형 장식등의 치수는 문의해 주세요.') : '')
    : detail.name + (ja ? '。' : ' · ') + detail.note)
  const description = ja && topic?.group==='restaurant-lanterns'
    ? '店舗用の長提灯を直径15〜40cm、高さ26〜80cmの6サイズで比較。幅160cmの軒先に何個並ぶか、丸提灯との高さの違い、吊り具の採寸方法もご紹介します。'
    : detailText || (topic && guide[1][1]) || category?.text || (contact
    ? (ja ? '価格や在庫、配送についてのご質問は、こちらからお寄せください。' : '가격과 재고, 배송에 관해 궁금한 점을 남겨 주세요.')
    : (ja ? '静かに座る時間に、日々の装いに。手首に合うブレスレットや、お香を楽しむための道具をお選びください。' : '가만히 앉아 마음을 가다듬는 시간, 손목에 팔찌를 두르는 아침. 일상에 어울리는 물건을 골라 보세요.'))
  const list = items.filter(i => i.group === category?.group)
  const languages = detail ? itemLanguages(detail.href,detail.key) : topic ? guideLanguages(topic.group) : storefrontAlternates(path)
  const fullMoon = lang === 'ko' && detail?.key === 'full-moon-bowl'
  return { detail, topic, guide, languages, lang, ja, root, path, category, categories, contact, title, quote, items, list,
    description: fullMoon ? '망치 자국이 돋보이는 풀문 싱잉볼입니다. 원하는 지름과 수량을 알려 주시면 가격과 배송비를 안내해 드립니다. 제품별 무게와 소리, 말렛과 받침 포함 여부도 문의해 주세요.' : description }
}

export function generateMetadata({ params }) {
  const { languages, detail, lang, title: name, description, list } = pageInfo(params)
  const title = lang === 'ko' && detail?.key === 'full-moon-bowl' ? '풀문 싱잉볼 가격 문의 | 크기와 소리 비교' : name
  return {
    title, description,
    twitter: { card: 'summary_large_image', title, description,
      images: [detail?.images[0] || list[0]?.images[0] || '/images/banners/hero-bracelet.jpg'] },
    alternates: { canonical: languages[lang], languages },
    openGraph: { title, description, url: languages[lang], locale: lang === 'ja' ? 'ja_JP' : 'ko_KR',
      images: [detail?.images[0] || list[0]?.images[0] || '/images/banners/hero-bracelet.jpg'] },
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

function RegionalDetail({ list, lang, detail, category, guide, ja, root, go, title, description, path }) {
  const url = siteUrl(root + path)
  const round = detail?.shape === 'round'
  return <>
    <BreadcrumbData trail={[[category.name, root+category.url], [title, url]]}/>
    <Link className="timing-link mb-6 inline-block" href={root+category.url}>← {category.name}</Link>
    {detail ? <div className="grid items-start gap-8 md:grid-cols-2">
      <StructuredData data={{ '@context':'https://schema.org', '@type':'WebPage', '@id':url+'#webpage',
        name:title, url, description, identifier:detail.sku, image:detail.images.map(siteUrl), about:category.name }}/>
      <div className="grid grid-cols-2 gap-3">
        {detail.images.map((src,i) => <a href={src} key={src} className={'timing-card relative aspect-square '+(!i?'col-span-2':'')}>
          <Image fill priority={!i} src={src} alt={title+' '+(i+1)} className="object-contain"
            sizes={i?'(max-width:767px) 44vw, 24vw':'(max-width:767px) 92vw, 48vw'}/>
        </a>)}
      </div>
      <div>
        <p className="timing-kicker">{detail.sku || category.name}</p>
        <h1 className="timing-heading mt-3">{title}</h1>
        <p className="mb-5">{description}</p>
        <Link className="timing-button" href={root+'/about?item='+detail.key}>{!ja && detail.key === 'full-moon-bowl' ? '가격과 배송비 문의하기' : go}</Link>
        {detail.key === 'full-moon-bowl' && <section className="mt-7 border-t border-stone-300 pt-5">
          <h2 className="text-xl">{ja ? '口径と音色の確認方法' : '싱잉볼 크기와 소리 확인하기'}</h2>
          <p className="mt-3 leading-7">{ja
            ? '今お使いのボウルに近いサイズをお探しなら、上から見て中心を通るように、縁の外側から反対側の外側までを測ってください。内径で測った場合は、その旨をお知らせください。'
            : '사용 중인 싱잉볼과 비슷한 크기를 찾으시나요? 위에서 봤을 때 중심을 지나도록 한쪽 테두리 바깥쪽에서 반대쪽 바깥쪽까지 재어 주세요. 안쪽 지름을 재셨다면 문의할 때 알려 주세요.'}</p>
          <p className="mt-3 leading-7">{ja
            ? '同じ口径でも音色には個体差があります。ご希望の寸法と数量、お届け先の国と郵便番号をお知らせください。候補のボウルの録音をご用意できるか、送料とあわせて確認します。'
            : '지름이 같아도 소리는 조금씩 다릅니다. 원하는 크기와 수량, 배송 국가와 우편번호를 알려 주세요. 배송비와 함께 해당 제품의 소리를 녹음해 드릴 수 있는지 확인해 드립니다.'}</p>
          {!ja && <>
            <h3 className="mt-5 text-lg">16~18cm 크기를 찾고 계신가요?</h3>
            <p className="mt-2 leading-7">7인치는 약 17.8cm입니다. 18cm가 넘으면 선반에 놓기 어렵다면 ‘바깥지름 18cm 이하’라고 적어 주세요. 해당 크기의 재고와 무게를 확인해 드립니다.</p>
            <Link className="timing-link mt-4 inline-block" href="/ko/about?item=full-moon-bowl">원하는 크기로 견적 요청하기</Link>
          </>}
        </section>}
        {detail.sku && !round && <SizeTable ja={ja} lantern/>}
        {detail.key==='buddha-tone-bowl' && <SizeTable ja={ja}/>}
        {!detail.sku && <p className="mt-6">{category.text}</p>}
        <Link className="timing-link mt-8 block" href={root+'/guides/'+category.group}>{guide[0]} →</Link>
      </div>
    </div> : <article className="max-w-3xl">
      <StructuredData data={{ '@context':'https://schema.org', '@type':'Article', headline:title, inLanguage:ja?'ja':'ko',
        mainEntityOfPage:url, articleBody:guide.slice(1).flat().join(' '), publisher:{ '@id':siteUrl('/#organization') } }}/>
      <h1 className="timing-heading">{title}</h1>
      {ja && category.group==='restaurant-lanterns' && <>
        <p className="mb-4 leading-8">{description}</p>
        <section id="sizes" className="timing-card mb-6 scroll-mt-24 p-5">
          <h2 className="text-xl">LNシリーズの長提灯｜サイズ早見表</h2>
          <SizeTable ja lantern/>
          <p className="leading-7">表の番号は型番です。設置場所に合うかどうかは、直径と高さをセンチ単位で比べてください。吊り金具や房を含めた全長は品番ごとにご確認ください。</p>
          <Link className="timing-link mt-4 inline-block" href="/ja/products/lanterns">LNシリーズの柄と品番を見る →</Link>
        </section>
        <section className="mb-6">
          <h2 className="mb-3 text-2xl">同じ直径25cmでも、高さはどう違う？</h2>
          <p className="leading-8">LNシリーズの10番は高さ45cmです。定番のレトロ柄は、長提灯が高さ50cm、丸提灯が高さ25cm。窓枠の下など、高さが限られる場所では丸提灯も候補になります。</p>
          <Link className="timing-link my-3 block" href="/ja/products/lanterns/standard/guides/izakaya-vintage-lanterns-wholesale">レトロ柄の長提灯と丸提灯を比較して見積もりを依頼する →</Link>
          <Link className="timing-link block" href="/ja/products/lanterns/standard/guides/custom-kamon-lanterns">家紋入りの長提灯（直径25cm・高さ50cm）の別注相談 →</Link>
        </section>
        <section className="mb-5 rounded-xl bg-[#e9eadf] p-5">
          <h2 className="text-xl">幅160cmの軒先に何個並ぶ？</h2>
          <p className="my-3 leading-7">左右に15cmずつ余白を取り、提灯の間を10cm空けた場合の目安です。</p>
          <table className="w-full text-left"><thead><tr><th>直径</th><th>個数</th><th>左右の余白を含む必要幅</th></tr></thead>
            <tbody>{LONG_LANTERN_SIZES.map(({diameter})=>{
              const count=Math.floor((160-30+10)/(diameter+10))
              return <tr key={diameter} className="border-t border-stone-300"><th scope="row" className="py-2">{diameter}cm</th><td>{count}個</td><td>{count*diameter+(count-1)*10+30}cm</td></tr>
            })}</tbody>
          </table>
          <Link className="timing-link mt-4 inline-block" href="/blog/topics/restaurant-lanterns#planner">別の幅や間隔で計算する（英語）→</Link>
        </section>
      </>}
      {guide.slice(1).map(([heading,body]) => <section className="border-t border-stone-300 py-6" key={heading}>
        <h2 className="mb-3 text-2xl">{heading}</h2><p className="leading-8">{body}</p>
      </section>)}
      {['incense','singing-bowls'].includes(category.group) && <section className="mb-8">
        <h2 className="mb-3 text-2xl">{ja ? '商品ごとの仕様を確認する' : '제품별 사양 비교하기'}</h2>
        <ul>{list.map(item => <li key={item.key} className="border-t border-stone-300 py-3">
          <Link className="timing-link" href={root+'/items/'+item.key}>{item.name}</Link>
          <p className="mt-1 leading-7">{item.note}</p>
        </li>)}</ul>
      </section>}
      <Link className="timing-button" href={root+category.url}>{ja?'商品一覧を見る':'상품 목록 보기'}</Link>
    </article>}
    {detail && <RelatedStyles lang={lang} current={detail} items={list}/>}
  </>
}

export default function RegionalStore({ params, searchParams }) {
  const info = pageInfo(params)
  const { detail, topic, guide, languages, ja, lang, root, path, category, categories, contact, title, quote, description, items, list } = info
  const selected = contact && items.find(i => i.key === searchParams?.item)
  if (contact && searchParams?.item && !selected) notFound()
  const links = { ...storefrontLanguageLinks(detail || topic ? root+category.url : root+path), ...languages }
  if (detail && category.group !== 'restaurant-lanterns') {
    links['zh-Hant'] += '#'+detail.key
  }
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
    </> : detail || topic ? <div className="timing-shell py-10"><RegionalDetail {...info} go={go}/></div> : <div className="timing-shell py-10">
      <h1 className="timing-heading">{title}</h1>
      <p className="mb-6 max-w-2xl">{description}</p>
      {contact ? <div className="timing-card max-w-3xl p-5">
        {selected && <Link href={root+'/items/'+selected.key} className="timing-link mb-5 block">{selected.sku} {selected.name}</Link>}
        <RegionalInquiry key={selected?.key || 'general'} language={lang} item={selected?.key} minimum={selected?.sku ? LANTERN_MINIMUM_QUANTITY : 1}/>
      </div> : <>
        <StructuredData data={{ '@context':'https://schema.org', '@type':'CollectionPage', name:title, inLanguage:lang, url:siteUrl(root+path),
          mainEntity:{ '@type':'ItemList', itemListElement:list.map((item,i)=>({
            '@type':'ListItem', position:i+1, name:item.name, url:siteUrl(root+'/items/'+item.key),
          })) } }}/>
        <Link className="timing-link mb-6 inline-block" href={root+'/guides/'+category.group}>{guide[0]} →</Link>
        {category.group==='restaurant-lanterns' && <>
          <Link className="timing-link mb-6 block" href={root+'/products/lanterns/standard'}>{ja?'定番提灯は10個から｜レトロ柄・家紋柄・韓国の燃灯を見る →':'기본형 등은 10개부터 주문 가능｜부처님오신날 연등과 일본 전통 문양 등 보기 →'}</Link>
          <GuideLinks lang={lang}/>
          <h2 className="text-xl">{ja?'LNシリーズ':'LN 시리즈'}</h2>
          <SizeTable ja={ja} lantern/>
          <p className="mb-6 max-w-2xl">{ja ? '丸提灯の寸法、素材の種類、配送可能な地域については、品番を添えてお問い合わせください。' : '원형 장식등의 치수와 소재 종류, 배송 가능 지역은 품번과 함께 문의해 주세요.'}</p>
        </>}
        <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((item,i)=><article className="timing-card scroll-mt-5" key={item.key} id={item.key}>
            <Link href={root+'/items/'+item.key} className="relative block aspect-[4/3]"><Image src={item.images[0]} fill priority={i===0} sizes="(max-width:639px) 94vw, (max-width:1023px) 46vw, 33vw" alt={item.name} className="object-contain"/></Link>
            <div className="p-5">
              {item.sku && <p className="timing-kicker">{item.sku}</p>}
              <h2 className="mb-3 text-xl"><Link className="timing-link" href={root+'/items/'+item.key}>{item.name}</Link></h2>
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
