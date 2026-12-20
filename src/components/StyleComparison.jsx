import Link from 'next/link'
import Image from 'next/image'
import { records } from '@/lib/product-reference'

function features(item) {
  if (item.sku) return [item.sku, item.shape === 'long' ? 'Long · 15–40 cm diameter' : 'Round · confirm dimensions', item.description]
  if (item.group === 'beads') return [item.specs[0]?.[1] || 'Ask about bead size', item.description]
  return item.specs.slice(0,2).map(([label,value]) => label + ' · ' + value)
}

export default function StyleComparison({ group, code }) {
  const items = records.filter(r => r.group === group)
  const current = items.find(r => r.key === code)
  if (!current) return null
  const rank = item => item.shape !== current.shape ? 2 : item.specs[0]?.[1] === current.specs[0]?.[1] ? 0 : 1
  const others = items.filter(r => r !== current).sort((a,b) => rank(a)-rank(b)).slice(0,2)
  return <section id="compare-styles" className="my-10 border-t border-stone-300 pt-7">
    <h2 className="mb-5 text-2xl">Compare styles</h2>
    <div className="grid gap-4 md:grid-cols-3">
      {[current,...others].map(item => <div key={item.key} className="timing-card p-4">
        <div className="flex items-center gap-3">
          <Image src={item.images[0]} alt="" width={76} height={76} className="h-20 w-20 shrink-0 object-contain"/>
          <h3 className="font-medium">{item === current ? <><span className="block text-xs text-stone-600">Viewing now</span>{item.name}</> :
            <Link className="underline underline-offset-4" href={item.href}>{item.name}</Link>}</h3>
        </div>
        {features(item).map(line => <p key={line} className="mt-3 text-sm leading-6">{line}</p>)}
      </div>)}
    </div>
    <Link className="timing-link mt-5 inline-block" href={current.sku ? '/products/lanterns/bulk-order-sheet' : '/wholesale/practice-supplies#'+group}>
      {current.sku ? 'Check sizes and plan a bulk order' : 'What to include in a wholesale inquiry'}
    </Link>
  </section>
}
