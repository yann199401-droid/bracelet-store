import { getInquirySource } from '@/lib/catalog-inquiry'
import { thaiCollections } from '@/lib/th-collections'
import PracticeInquiry from '@/components/practice/PracticeInquiry'
import { traditional } from '@/lib/traditional'
import Link from 'next/link'
import AboutForm from './ContactForm'
import { getLocale, getPageLanguage } from '@/lib/i18n-server'
import { timingPath } from '@/lib/timing'
import lanterns from '../products/lanterns/catalog.json'
import { newCollections } from '@/lib/new-collections'

export const metadata = {
  title: 'Our Story and Materials', description: 'Discover Time in Detail, our bracelet series and how we document the materials behind each design.', alternates: { canonical: '/about' },
}

export default function AboutPage({ searchParams }) {
  const language = getPageLanguage()
  const locale = getLocale()
  const en = locale === 'en'
  const lantern = lanterns.find(({ slug }) => slug === searchParams?.lantern)
  const collection = newCollections.find(({ id }) => id === searchParams?.collection)
  const item = collection?.items.find(({ id }) => id === searchParams?.item)
  const translate = (text) => traditional(text, language)
  const thai = language === 'th'
  const thaiCollection = collection && thaiCollections[collection.id]
  const subject = thai
    ? ['ขอใบเสนอราคา', thaiCollection?.name, item && thaiCollection?.items[item.id]?.name].filter(Boolean).join(' · ')
    : lantern
    ? [en ? 'Lantern inquiry' : translate('灯笼询价'), lantern.code, translate(lantern.name[locale])].join(' · ')
    : [en ? 'Product inquiry' : translate('品类询价'), collection && translate(collection.name[locale]), item && translate(item.name[locale])].filter(Boolean).join(' · ')

  if (thai || language === 'en' || language === 'zh-Hant') {
    return (
      <div className="timing-page">
        <section id="contact" className="timing-shell max-w-3xl py-12">
          <h1 className="timing-heading">{thai ? 'ขอใบเสนอราคา' : en ? 'Request a quote' : '詢問報價'}</h1>
          {(collection || lantern) && <p className="mb-4">{subject}</p>}
          {thai && collection?.id === 'singing-bowls' && (
            <div className="mb-6 space-y-2 leading-7">
              <p>หากต้องการเปรียบเทียบราคา โปรดระบุขนาดที่สนใจและแจ้งว่าต้องการไม้ตีหรือเบาะรองด้วยหรือไม่</p>
              {item && <Link className="timing-link block" href={`/th/items/${item.id}`}>ดูรายละเอียดและขนาดของรุ่นนี้</Link>}
              <Link className="timing-link block" href="/th/guides/singing-bowls">วิธีเลือกขนาดและเปรียบเทียบราคาชามเสียง</Link>
            </div>
          )}
          <PracticeInquiry key={subject} locale={language} subject={subject}
            catalog={collection && { collection: collection.id, item: item?.id, source: getInquirySource(searchParams?.from) }} />
        </section>
      </div>
    )
  }

  return (
    <div className="timing-page">
      <div className="timing-shell max-w-4xl py-12 md:py-16">
        <p className="timing-kicker">{en ? 'Zen Craft Bracelets' : traditional('禅意手作', language)}</p>
        <h1 className="mt-3 text-4xl sm:text-5xl">{en ? 'Time in Detail' : traditional('时间有迹', language)}</h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-stone-700">{en
          ? 'A bracelet can mark a quiet daily ritual, the start of something new, or a moment shared with someone else. Time in Detail is how we bring those occasions together.'
          : traditional('一串手串，可以陪你度过平常的一天，也可以记住一次出发，或送给一个重要的人。「时间有迹」把这些佩戴的理由放在一起。', language)}</p>
        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="timing-card p-5">
            <h2 className="text-xl">{en ? 'Design inspiration' : traditional('设计灵感', language)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">{en
              ? 'Stillness, New Paths and Connections are three ways to choose a bracelet by the occasion you have in mind.'
              : traditional('山序、行迹、相赠，对应日常、出发与赠礼。按你想记下的时刻选一串。', language)}</p>
            <Link href={'/en' + timingPath} className="timing-link mt-3 inline-block text-sm">{en ? 'Explore the collection' : traditional('浏览系列', language)}</Link>
          </div>
          <div className="timing-card p-5">
            <h2 className="text-xl">{en ? 'How we describe materials' : traditional('我们如何介绍材质', language)}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">{en
              ? 'Our archive identifies which details come from product listings and which come from supplier imagery.'
              : traditional('产品档案标明当前资料来自商品记录还是供应商图片。能公开的检测或批次资料会注明适用范围。', language)}</p>
            <Link href="/archive" className="timing-link mt-3 inline-block text-sm">{en ? 'Open the archive' : traditional('查阅产品档案', language)}</Link>
          </div>
        </section>
        <section id="contact" className="mt-12 scroll-mt-24">
          <h2 className="timing-heading">{en ? 'Contact us' : traditional('联系我们', language)}</h2>
          <AboutForm key={subject} initialSubject={lantern || collection ? subject : ''} />
        </section>
      </div>
    </div>
  )
}
