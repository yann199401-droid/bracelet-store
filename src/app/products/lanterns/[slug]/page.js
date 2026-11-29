import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getLocale } from '@/lib/i18n-server'
import lanterns from '../catalog.json'
import ProductInquiry from '@/components/inquiry/ProductInquiry'

export function generateMetadata({ params }) {
  const item = lanterns.find(({ slug }) => slug === params.slug)
  if (!item) notFound()
  const locale = getLocale()
  return {
    title: item.name[locale],
    description: item.description[locale],
    alternates: { canonical: `/products/lanterns/${item.slug}` },
    openGraph: { images: [{ url: item.image, width: item.width, height: item.height }] },
  }
}

export default function LanternPage({ params }) {
  const item = lanterns.find(({ slug }) => slug === params.slug)
  if (!item) notFound()
  const locale = getLocale()
  const en = locale === 'en'

  return (
    <div className="timing-page">
      <div className="timing-shell py-10">
        <Link href="/products/lanterns" className="timing-link text-sm">{en ? 'Japanese & Korean Lanterns' : '返回日韩灯笼'}</Link>
        <div className="mt-6 grid items-start gap-7 md:grid-cols-2">
          <a href={item.image} className="timing-card bg-stone-100">
            <Image src={item.image} alt={item.name[locale]} width={item.width} height={item.height} priority
              sizes="(max-width: 767px) 100vw, 50vw" className="mx-auto h-auto max-h-[70vh] w-full object-contain" />
          </a>
          <div className="timing-card p-6 md:p-8">
            <p className="timing-kicker">{item.code}</p>
            <h1 className="mt-2 text-3xl">{item.name[locale]}</h1>
            <p className="mt-4 leading-relaxed text-stone-700">{item.description[locale]}</p>
            <p className="mt-4 text-sm leading-relaxed text-stone-700">{en
              ? 'Ask us to confirm dimensions, material, lighting accessories, availability and pricing for this design.'
              : '尺寸、材质、灯具配件、库存和价格请按此款编号询价确认。'}</p>
            <div className="mt-6"><ProductInquiry kind="lantern" code={item.code} english={en} /></div>
          </div>
        </div>
      </div>
    </div>
  )
}
