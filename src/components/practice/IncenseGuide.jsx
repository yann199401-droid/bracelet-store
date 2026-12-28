import { catalogQuotePath } from '@/lib/catalog-inquiry'
import { storefrontPath } from '@/lib/storefront-paths'
import Link from 'next/link'

export const incenseGuidePaths = {
  'zh-Hant': '/zh-hant/guides/incense-holders',
  en: '/en/guides/incense-holders',
  th: '/th/guides/incense-holders',
}

const copy = {
  'zh-Hant': {
    title: '線香座怎麼挑？先看香腳粗細與落灰位置',
    description: '量一量線香的粗細與長度，再比較香座的孔徑、香盤的接灰範圍，以及有蓋香爐適用的香型。',
    sections: [
      ['先量要插進香座的那一端', '有竹芯的線香，請量露出的竹芯直徑；無竹芯的線香則量香身。詢價時附上尺寸，方便我們確認孔徑與插入深度。'],
      ['確認香灰會落在哪裡', '用未點燃的線香試放，確認燃燒段位於香盤上方。若使用多孔香座，可以逐一試插，再決定是否另配接灰盤。'],
      ['選有蓋香爐時，先確認適用的香型', '詢問內部尺寸、通風設計與適用的香型。把香爐放在平穩耐熱的表面，遠離易燃物，燃香時請留人在旁。'],
    ],
  },
  en: {
    title: 'Best Incense Holder Material | Brass vs. Wood',
    description: 'Choose a brass insert for upright sticks or a walnut ash catcher for angled sticks. Check the hole diameter and tray length before ordering samples.',
    sections: [
      ['Measure the end that goes into the holder', 'For bamboo-core incense, measure the exposed core. For coreless incense, measure the stick itself. Include this measurement in your inquiry so the hole diameter and depth can be checked.'],
      ['Check where the ash will fall', 'Set an unlit stick in the intended position and check whether the burning section sits above the tray. With a round multi-hole holder, check fit in each hole and whether a separate ash tray is needed.'],
      ['Check what a lidded burner can hold', 'Ask for internal dimensions, ventilation and compatible incense types. Place it on a stable, heat-resistant surface away from flammable items, and stay nearby while incense is burning.'],
    ],
  },
  th: {
    title: 'เลือกที่ปักธูปอย่างไรให้พอดีกับก้าน',
    description: 'เปรียบเทียบถาด ที่ปักธูปแบบกลม และกระถางธูปแบบมีฝา โดยดูเส้นผ่านศูนย์กลาง ความยาว และตำแหน่งที่เถ้าจะตก',
    sections: [
      ['วัดปลายด้านที่จะเสียบลงในที่ปัก', 'ถ้าเป็นธูปที่มีแกนไม้ไผ่ ให้วัดส่วนแกนที่โผล่ออกมา ถ้าเป็นธูปไร้แกน ให้วัดตัวก้าน แจ้งขนาดนี้ตอนสอบถามเพื่อตรวจสอบความกว้างและความลึกของรู'],
      ['ดูตำแหน่งที่เถ้าจะตก', 'ลองวางธูปที่ยังไม่ได้จุดในตำแหน่งที่จะใช้ แล้วดูว่าส่วนที่จะไหม้อยู่เหนือถาดรองหรือไม่ สำหรับที่ปักแบบหลายรู ให้ลองวางทีละรูเพื่อดูว่าควรใช้ถาดรองเถ้าแยกหรือไม่'],
      ['ตรวจสอบว่าเตาแบบมีฝาใช้กับธูปชนิดใด', 'สอบถามขนาดด้านใน ช่องระบายอากาศ และชนิดธูปที่ใช้ได้ วางเตาบนพื้นผิวที่มั่นคงและทนความร้อน ห่างจากวัสดุไวไฟ และคอยดูขณะจุดธูป'],
    ],
  },
}

export function incenseGuideMetadata(lang) {
  return {
    title: copy[lang].title,
    description: copy[lang].description,
    alternates: { canonical: incenseGuidePaths[lang], languages: incenseGuidePaths },
  }
}

export default function IncenseGuide({ lang }) {
  const { title, description, sections } = copy[lang]
  const labels = {
    'zh-Hant': ['指南導覽', '香座與香爐', '詢問適用尺寸與報價'],
    en: ['Guide navigation', 'Incense holders', 'Ask about fit and pricing'],
    th: ['เมนูคู่มือ', 'ที่วางธูปและกระถางธูป', 'สอบถามขนาดที่เหมาะสมและราคา'],
  }
  const [navigation, category, inquiry] = labels[lang]
  return (
    <div lang={lang} className="timing-page">
      <div className="timing-shell max-w-4xl py-12 md:py-16">
        <nav className="mb-6 flex flex-wrap gap-5 text-sm" aria-label={navigation}>
          <Link href={storefrontPath('/collections/incense-holders', lang)} className="timing-link">{category}</Link>
          {Object.entries({ 'zh-Hant': '繁體中文', en: 'English', th: 'ภาษาไทย' }).map(([locale, name]) => (
            <Link key={locale} href={incenseGuidePaths[locale]} hrefLang={locale}
              aria-current={locale === lang ? 'page' : undefined} className="timing-link">{name}</Link>
          ))}
        </nav>
        <h1 className="text-4xl leading-tight sm:text-5xl">{lang==='en'?'What’s the best material for an incense holder?':title}</h1>
        <p className="mt-5 max-w-2xl leading-loose text-stone-700">{description}</p>
        {lang==='en' && <div className="mt-5 flex flex-wrap items-center gap-5">
          <Link href="/samples" className="timing-button">Request samples for your shop</Link>
          <Link href="/wholesale/incense-holders" className="timing-link">Compare wholesale styles →</Link>
        </div>}
        {lang==='en' && <section className="my-6 rounded-xl bg-[#e9eadf] p-5">
          <h2 className="text-xl">Will a 17 cm tray catch the ash?</h2>
          <p className="my-3 leading-7">With the holder in the center, the rim is 8.5 cm away. If the tip of an unlit stick reaches 9 cm horizontally, it extends 0.5 cm past the edge. Try a wider tray or a steeper angle.</p>
          <Link className="timing-link block" href="/blog/topics/incense#planner">Check your stick against 12, 14 and 17 cm trays →</Link>
        </section>}
        {lang !== 'th' && <section className="timing-card mt-6 p-5">
          <h2 className="text-2xl">{lang === 'en' ? 'Brass, walnut and stainless steel compared' : '黃銅、胡桃木和不鏽鋼怎麼選？'}</h2>
          <p className="my-3 leading-8">{lang === 'en'
            ? 'For an upright stick, a brass insert pairs with a separate stainless steel ash tray. Our drop-shaped insert has a hole of about 2.2 mm. For angled sticks, the walnut holder has a long channel for ash. Check the projected length of the stick against the channel before choosing.'
            : '直立插香可以選黃銅香插，另配不鏽鋼香盤接灰。水滴款孔徑約 2.2 毫米，選購前請先量香腳。若習慣斜插，可比較胡桃木長形香座，確認香灰會落在凹槽內。'}</p>
          {lang === 'en' && <dl className="my-5 divide-y divide-stone-200">
            {[
              ['brass-holder','Brass insert','Measure the base of the stick. A 3 mm stem is too wide for the drop-shaped insert’s 2.2 mm opening.'],
              ['walnut-holder','Walnut holder','The gift-box model is about 22.5 cm long overall. Check the usable channel length against the horizontal reach of your unlit stick.'],
              ['lotus-tray','Stainless steel tray','A 17 cm tray gives you 8.5 cm from the centre to the edge. A tip projecting 9 cm from a centred insert extends 5 mm beyond the tray.'],
            ].map(([id,name,tip])=><div key={id} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr]">
              <dt><Link className="timing-link" href={'/en/collections/incense-holders/'+id+'?from=%2Fen%2Fguides%2Fincense-holders'}>{name}</Link></dt>
              <dd className="leading-7">{tip}</dd>
            </div>)}
          </dl>}
          <Link className="timing-link" href={storefrontPath('/collections/incense-holders', lang)+'#brass-holder'}>{lang==='en'?'Compare holder dimensions':'比較香插與香盤尺寸'}</Link>
        </section>}
        <div className="mt-8 space-y-4">
          {sections.map(([heading, body]) => (
            <section key={heading} className="timing-card p-5 sm:p-6">
              <h2 className="text-2xl">{heading}</h2>
              <p className="mt-3 leading-loose text-stone-700">{body}</p>
            </section>
          ))}
        </div>
        <Link href={catalogQuotePath({ language: lang, collection: 'incense-holders', source: incenseGuidePaths[lang] })} className="timing-button mt-7">
          {inquiry}
        </Link>
      </div>
    </div>
  )
}
