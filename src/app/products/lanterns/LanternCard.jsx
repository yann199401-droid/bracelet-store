import { lanternSourceLink } from '@/lib/lantern-inquiry-source'
import Image from 'next/image'
import Link from 'next/link'

export default function LanternCard({ item, locale, source }) {
  return (
    <Link href={lanternSourceLink(`/products/lanterns/${item.slug}`, source === '/products/lanterns' ? '' : source)} className="timing-card group">
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <Image src={item.image} alt={item.name[locale]} fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-[1.025]" />
      </div>
      <div className="p-4">
        <h2 className="text-lg">{item.name[locale]}</h2>
        <p className="mt-1 text-sm text-stone-700">{item.description[locale]}</p>
      </div>
    </Link>
  )
}
