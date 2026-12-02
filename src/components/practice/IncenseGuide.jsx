import { storefrontPath } from '@/lib/storefront-paths'
import Link from 'next/link'

export const incenseGuidePaths = {
  'zh-CN': '/guides/incense-holders',
  en: '/en/guides/incense-holders',
  th: '/th/guides/incense-holders',
}

const copy = {
  'zh-CN': {
    title: '香座怎么按线香尺寸选',
    description: '用线香的直径、长度和实际落灰位置，比较长条香盘、圆形多孔香座和带盖香炉。',
    sections: [
      ['先量插入香座的一端', '有竹芯的线香，量实际插入香座的竹芯；无竹芯的线香，量香体直径。询价时提供这个尺寸，便于核对孔径和插入深度。'],
      ['再看香灰落在哪里', '线香斜插时，拿未点燃的线香比对朝向和长度，检查燃烧段是否在香盘范围内。圆形多孔香座可逐孔试放，再判断是否需要另外配接灰盘。'],
      ['带盖香炉先核对适用香型', '选带盖香炉时，询问内部尺寸、通风结构和适用的香型。使用时放在稳固耐热的表面，远离易燃物，点燃后有人看管。'],
    ],
  },
  en: {
    title: 'How to choose an incense holder by stick size',
    description: 'Compare trays, round holders and lidded burners by stick diameter, length and where ash will fall.',
    sections: [
      ['Measure the end that goes into the holder', 'For bamboo-core incense, measure the exposed core. For coreless incense, measure the stick itself. Include this measurement in your inquiry so the hole diameter and depth can be checked.'],
      ['Check where the ash will fall', 'Set an unlit stick in the intended position and check whether the burning section sits above the tray. With a round multi-hole holder, check fit in each hole and whether a separate ash tray is needed.'],
      ['Check what a lidded burner can hold', 'Ask for internal dimensions, ventilation and compatible incense types. Place it on a stable, heat-resistant surface away from flammable items, and stay nearby while incense is burning.'],
    ],
  },
  th: {
    title: 'วิธีเลือกที่วางธูปให้พอดีกับก้านธูป',
    description: 'เปรียบเทียบถาด ที่ปักธูปแบบกลม และเตาเผาธูปแบบมีฝา โดยดูเส้นผ่านศูนย์กลาง ความยาว และตำแหน่งที่เถ้าจะตก',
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
    'zh-CN': ['指南导航', '香座与香炉', '咨询适配尺寸与报价'],
    en: ['Guide navigation', 'Incense holders', 'Ask about fit and pricing'],
    th: ['เมนูคู่มือ', 'ที่วางธูปและเตาเผาธูป', 'สอบถามขนาดที่เหมาะสมและราคา'],
  }
  const [navigation, category, inquiry] = labels[lang]
  return (
    <div lang={lang} className="timing-page">
      <div className="timing-shell max-w-4xl py-12 md:py-16">
        <nav className="mb-6 flex flex-wrap gap-5 text-sm" aria-label={navigation}>
          <Link href={storefrontPath('/collections/incense-holders', lang)} className="timing-link">{category}</Link>
          {Object.entries({ 'zh-CN': '简体中文', en: 'English', th: 'ภาษาไทย' }).map(([locale, name]) => (
            <Link key={locale} href={incenseGuidePaths[locale]} hrefLang={locale}
              aria-current={locale === lang ? 'page' : undefined} className="timing-link">{name}</Link>
          ))}
        </nav>
        <h1 className="text-4xl leading-tight sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl leading-loose text-stone-700">{description}</p>
        <div className="mt-8 space-y-4">
          {sections.map(([heading, body]) => (
            <section key={heading} className="timing-card p-5 sm:p-6">
              <h2 className="text-2xl">{heading}</h2>
              <p className="mt-3 leading-loose text-stone-700">{body}</p>
            </section>
          ))}
        </div>
        <Link href={storefrontPath('/about?collection=incense-holders#contact', lang)} className="timing-button mt-7">
          {inquiry}
        </Link>
      </div>
    </div>
  )
}
