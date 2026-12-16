import Link from 'next/link'
import Image from 'next/image'
import { thaiProducts, thaiTopics } from '@/lib/th-products'
import { storefrontAlternates } from '@/lib/storefront-paths'

export function thaiMetadata(group) {
  const g = thaiTopics[group]
  return { title:g.title, description:g.tips[0][1], alternates:{canonical:g.path,languages:storefrontAlternates(g.path.slice(3))} }
}
export default function ThaiCatalog({group}) {
  const g=thaiTopics[group]
  return <div className="timing-page"><div className="timing-shell py-12">
    <h1 className="timing-heading">{g.title}</h1><p className="max-w-2xl leading-8">{g.tips[0][1]}</p>
    <Link href={'/th/guides/'+group} className="timing-link my-6 inline-block">{g.guide}</Link>
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{thaiProducts.filter(i=>i.group===group).map(i=>
      <Link id={i.key} key={i.key} href={'/th/items/'+i.key} className="timing-card scroll-mt-24">
        <div className="relative aspect-[4/3]"><Image src={i.images[0]} fill alt="" className="object-contain" sizes="(max-width:639px) 92vw, 33vw"/></div>
        <h2 className="p-5 text-xl">{i.sku} {i.name} →</h2>
      </Link>)}</div>
  </div></div>
}
