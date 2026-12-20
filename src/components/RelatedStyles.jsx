import Image from 'next/image'
import Link from 'next/link'

const titles = {
  ja: '同じカテゴリーのほかの商品',
  ko: '같은 카테고리의 다른 상품',
  th: 'สินค้าอื่นในหมวดเดียวกัน',
}

export default function RelatedStyles({ lang, current, items }) {
  const group = items.filter(item => item.group === current.group)
  const index = group.findIndex(item => item.key === current.key)
  if (index < 0 || group.length < 2) return null
  const related = [...group.slice(index + 1), ...group.slice(0, index)]
    .sort((a,b) => Number(b.shape === current.shape) - Number(a.shape === current.shape))
    .slice(0, 3)
  return <section aria-labelledby="related-styles" className="mt-12 border-t border-stone-300 pt-7">
    <h2 id="related-styles" className="mb-5 text-xl">{titles[lang]}</h2>
    <div className="grid gap-4 md:grid-cols-3">
      {related.map(item => <Link key={item.key} href={'/'+lang+'/items/'+item.key}
        className="timing-card flex items-center gap-4 p-3 hover:underline focus-visible:outline-offset-4">
        <Image src={item.images[0]} width={80} height={80} alt="" className="h-20 w-20 shrink-0 rounded-lg object-contain"/>
        <span className="text-sm leading-6">{item.name}
          {item.sku && <span className="block text-xs text-stone-600">{item.sku}</span>}
        </span>
      </Link>)}
    </div>
  </section>
}
