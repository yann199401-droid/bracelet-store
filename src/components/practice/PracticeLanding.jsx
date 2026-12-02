import { thaiCollections } from '@/lib/th-collections'
import { traditional } from '@/lib/traditional'
import { storefrontPath } from '@/lib/storefront-paths'
import Image from 'next/image'
import Link from 'next/link'
import PracticeInquiry from './PracticeInquiry'
import { practicePaths, practiceAlternates } from '@/lib/practice'
import catalog from '@/app/collections/timing/catalog.json'

const sample = catalog.find(({ id }) => id === 'red-sandalwood-bracelet-10mm')
const source = 'https://ddmenglish.ddm.org.tw/portal_d8_cnt_page.php?cnt_id=74&folder_id=29&up_page=1'
const copy = {
  zh: {
    title: '日常修习｜念珠与手串怎么选',
    description: '了解念珠计数、珠数与珠径，查看紫檀手串的款式资料并按需询价。',
    intro: '为诵念计数选念珠，先看珠数、主珠和自己的修习习惯。为日常佩戴选手串，先看珠径、手围和绳结。',
    count: '念珠珠数怎么看',
    countText: '念珠可用于念佛或持咒计数。108 颗是常见形式，实际珠数和计数方式随传统与修习方式而不同。若已有师承或共修传统，按自己的修习方式选用。',
    fit: '珠径和手围怎么选',
    fitText: '珠径是单颗珠子的直径，手围是手腕绕一圈的长度。用软尺贴合手腕量一圈，询价时注明实际手围和偏好的佩戴松紧。',
    source: '参考：法鼓山念珠说明',
    example: '款式样板',
    sample: '紫檀普通款',
    specs: '图上标注珠径 10 mm、19 颗。材质依据图片标注为印度紫檀，绳线与实际适配手围可按款咨询。',
    sampleLink: '查看款式档案',
    inquiry: '询问尺寸与报价',
    subject: '日常修习询价 · 紫檀普通款',
  },
  en: {
    title: 'Daily Practice: Choosing Prayer Beads and Bracelets',
    description: 'Compare bead counts, bead diameter and wrist fit. See an illustrated sandalwood bracelet record and request a quote.',
    intro: 'For counting recitations, consider the number of beads, the main bead and your practice tradition. For daily wear, start with bead diameter, wrist fit and the cord.',
    count: 'How many beads should a mala have?',
    countText: 'A mala can be used to count recitations. A strand of 108 beads is common; counts and methods vary with the practice and tradition. If you follow a specific practice, choose a strand that fits it.',
    fit: 'Bead diameter and wrist fit',
    fitText: 'Bead diameter measures one bead. Wrist size measures around the wrist. Wrap a soft tape snugly around your wrist and include the measurement and your preferred fit when you inquire.',
    source: 'Source: Dharma Drum Mountain on prayer beads',
    example: 'Example style',
    sample: 'Gold-fleck sandalwood bracelet',
    specs: 'The source image lists 10 mm beads and 19 beads. It identifies the material as Indian red sandalwood. Ask about the cord and wrist fit.',
    sampleLink: 'View the style record',
    inquiry: 'Ask about size and pricing',
    subject: 'Daily practice inquiry · Gold-fleck sandalwood bracelet',
  },
  th: {
    title: 'ของใช้สำหรับการปฏิบัติประจำวัน: เลือกลูกประคำและสร้อยข้อมือ',
    description: 'ดูวิธีเลือกจำนวนลูกประคำ ขนาดเม็ด และรอบข้อมือ พร้อมตัวอย่างสร้อยข้อมือไม้จันทน์แดงและแบบฟอร์มสอบถาม',
    intro: 'หากใช้ลูกประคำเพื่อนับบทสวด ให้พิจารณาจำนวนเม็ด เม็ดหลัก และแนวทางการปฏิบัติของคุณ สำหรับสร้อยข้อมือที่ใส่ทุกวัน ให้ดูขนาดเม็ด รอบข้อมือ และสายร้อย',
    count: 'ลูกประคำควรมีกี่เม็ด',
    countText: 'ลูกประคำใช้ช่วยนับการสวดหรือภาวนา แบบ 108 เม็ดพบได้ทั่วไป จำนวนเม็ดและวิธีใช้อาจแตกต่างกันตามแนวทางและประเพณีการปฏิบัติ',
    fit: 'วิธีวัดขนาดเม็ดและรอบข้อมือ',
    fitText: 'เส้นผ่านศูนย์กลางเม็ดคือขนาดของลูกประคำหนึ่งเม็ด ใช้สายวัดพันรอบข้อมือให้พอดี แล้วระบุขนาดและความกระชับที่ต้องการเมื่อสอบถาม',
    source: 'แหล่งอ้างอิง: Dharma Drum Mountain (ภาษาอังกฤษ)',
    example: 'ตัวอย่างสินค้า',
    sample: 'สร้อยข้อมือไม้จันทน์แดง',
    specs: 'ภาพต้นฉบับระบุขนาดเม็ด 10 มม. จำนวน 19 เม็ด และระบุวัสดุว่าเป็นไม้จันทน์แดงอินเดีย สอบถามรายละเอียดสายร้อยและขนาดข้อมือที่เหมาะสมได้',
    sampleLink: 'ดูข้อมูลสินค้า (ภาษาอังกฤษ)',
    inquiry: 'สอบถามขนาดและราคา',
    subject: 'สอบถามจากหน้าไทย · สร้อยข้อมือไม้จันทน์แดง',
  },
}

function practiceCopy(locale) {
  if (locale !== 'zh-Hant') return copy[locale]
  return Object.fromEntries(Object.entries(copy.zh).map(([key, value]) => [key, traditional(value, locale)]))
}

export function practiceMetadata(locale) {
  const page = practiceCopy(locale)
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: practicePaths[locale], languages: practiceAlternates },
  }
}

export default function PracticeLanding({ locale }) {
  const page = practiceCopy(locale)
  return (
    <div className="timing-page" lang={locale === 'zh' ? 'zh-CN' : locale}>
      <div className="timing-shell max-w-4xl py-12 md:py-16">
        <nav aria-label="Language" className="mb-7 flex flex-wrap gap-4 text-sm">
          {Object.entries({ zh: '简体中文', en: 'English', th: 'ไทย', 'zh-Hant': '繁體中文' }).map(([lang, label]) => (
            <Link key={lang} href={practicePaths[lang]} hrefLang={lang === 'zh' ? 'zh-CN' : lang}
              aria-current={lang === locale ? 'page' : undefined} className="timing-link">{label}</Link>
          ))}
        </nav>
        <h1 className="max-w-3xl text-4xl leading-tight sm:text-5xl">{page.title}</h1>
        <p className="mt-5 max-w-2xl leading-loose text-stone-700">{page.intro}</p>

        <div className="mt-9 grid gap-4 sm:grid-cols-2">
          <section className="timing-card p-5">
            <h2 className="text-2xl">{page.count}</h2>
            <p className="mt-3 leading-loose text-stone-700">{page.countText}</p>
            <a href={source} className="timing-link mt-3 inline-block text-sm">{page.source}</a>
          </section>
          <section className="timing-card p-5">
            <h2 className="text-2xl">{page.fit}</h2>
            <p className="mt-3 leading-loose text-stone-700">{page.fitText}</p>
          </section>
        </div>
        <section className="timing-card mt-7 grid items-center gap-4 p-5 sm:grid-cols-2">
          <div className="relative aspect-square bg-white">
            <Image src={sample.image} alt={page.sample} fill sizes="(max-width: 639px) 100vw, 360px" className="object-contain" />
          </div>
          <div>
            <h2 className="text-2xl">{page.example}</h2>
            <h3 className="mt-2 text-lg">{page.sample}</h3>
            <p className="mt-2 leading-loose text-stone-700">{page.specs}</p>
            {locale === 'zh' && <Link href={`/archive?code=${sample.id}`} className="timing-link mt-3 inline-block text-sm">{page.sampleLink}</Link>}
            {(locale === 'en' || locale === 'zh-Hant') && <Link href={storefrontPath('/collections/timing', locale) + '#' + sample.id} className="timing-link mt-3 inline-block text-sm">{locale === 'en' ? 'View bracelet collection' : '查看珠串款式'}</Link>}
            {locale === 'th' && <Link href={practicePaths.en} className="timing-link mt-3 inline-block text-sm">{page.sampleLink}</Link>}
          </div>
        </section>

        {locale === 'th' && (
          <section className="mt-7">
            <h2 className="timing-heading">เลือกอุปกรณ์สำหรับการปฏิบัติ</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {Object.entries(thaiCollections).map(([id, collection]) => (
                <Link key={id} href={storefrontPath(`/collections/${id}`, locale)} className="timing-card p-5">
                  <h3 className="text-xl">{collection.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{collection.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <section id="inquiry" className="timing-card mt-7 scroll-mt-24 p-5">
          <h2 className="mb-4 text-2xl">{page.inquiry}</h2>
          <PracticeInquiry locale={locale} subject={page.subject} />
        </section>
      </div>
    </div>
  )
}
