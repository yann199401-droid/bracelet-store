'use client'

import { traditional } from '@/lib/traditional'

import { storefrontPath } from '@/lib/storefront-paths'
import Link from 'next/link'
import { useI18n } from '@/lib/I18nContext'

export default function Footer({ language }) {
  const { t: translate, locale } = useI18n()
  const t = (key) => traditional(translate(key), language)
  const en = locale === 'en'
  const thai = language === 'th'
  const shopping = thai ? [
    ['/th/collections/timing', 'ลูกประคำและสร้อยข้อมือ'],
    ['/th/products/lanterns', 'โคมไฟตกแต่งร้าน'],
    ['/th/collections/incense-holders', 'ที่วางธูปและกระถางธูป'],
    ['/th/collections/singing-bowls', 'ชามเสียงสำหรับการทำสมาธิ'],
  ] : [
    ['/products', t('nav.products')],
    [storefrontPath('/collections/timing', language || 'en'), en ? 'Time in Detail collection' : traditional('时间有迹系列', language)],
    [storefrontPath('/collections/incense-holders', language || 'en'), en ? 'Incense holders and trays' : '香座與香盤'],
    [storefrontPath('/collections/singing-bowls', language || 'en'), en ? 'Meditation singing bowls' : '冥想頌缽'],
    ['/products/lanterns', en ? 'Japanese & Korean Lanterns' : traditional('日韩灯笼', language)],
    ['/promotions', t('nav.promotions')],
  ]
  const support = thai ? [
    ['/th/guides/incense-holders', 'วิธีเลือกที่ปักธูป'],
    ['/th/about#contact', 'ติดต่อเรา'],
  ] : [
    ...(en ? [['/blog', 'Buying guides'], ['/wholesale/incense-holders', 'Wholesale incense holders'], ['/samples', 'Request incense holder samples']] : []),
    ['/archive', en ? 'Product archive' : traditional('产品档案', language)],
    ['/guide', en ? 'Fit and care' : traditional('手围与保养', language)],
    [storefrontPath('/about#contact', language), en ? 'Contact us' : traditional('联系客服', language)],
  ]

  return (
    <footer className="bg-[#282820] text-stone-100">
      <div className="timing-shell grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <Link href={storefrontPath('/', language || 'en')} className="font-serif text-xl">{t('nav.brandName')}</Link>
          <p className="mt-3 text-sm text-stone-300">{thai ? 'ของใช้สำหรับการปฏิบัติในชีวิตประจำวัน' : en ? 'Wear the moments that matter.' : traditional('把重要的时光，留在腕间。', language)}</p>
        </div>
        {[[thai ? 'เลือกสินค้า' : en ? 'Shop' : traditional('选购', language), shopping], [thai ? 'คู่มือและการติดต่อ' : en ? 'Product support' : traditional('商品与售后', language), support]].map(([title, links]) => (
          <div key={title}>
            <h2 className="text-base">{title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-stone-300">
              {links.map(([href, label]) => (
                <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-stone-700">
        <p className="timing-shell py-4 text-xs text-stone-300">© {new Date().getUTCFullYear()} {t('nav.brandName')}</p>
      </div>
    </footer>
  )
}
