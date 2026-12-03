import Link from 'next/link'
import BreadcrumbData from '@/components/ui/BreadcrumbData'
import { lanternSourceLink } from '@/lib/lantern-inquiry-source'
import { lanternCatalogPath, lanternOrderSheetPath } from '@/lib/seo'
import { LANTERN_LEAD_TIME, LANTERN_MINIMUM_QUANTITY, LANTERN_MATERIALS, LONG_LANTERN_SIZES } from '@/lib/lantern-specs'
import lanterns from '../catalog.json'

const title = 'Restaurant Lantern Bulk Order Sheet'

export const metadata = {
  title,
  description: 'Share MyZenBeads lantern design codes, six standard long sizes, material options and bulk quote links with your buyer or project team.',
  alternates: { canonical: lanternOrderSheetPath },
}

export default function LanternOrderSheet() {
  return (
    <div className="timing-page">
      <BreadcrumbData trail={[[ 'Japanese & Korean Lanterns', lanternCatalogPath ], [title, lanternOrderSheetPath]]} />
      <article className="timing-shell max-w-4xl py-10 print:py-0">
        <Link href={lanternCatalogPath} className="timing-link text-sm print:hidden">Lantern catalog</Link>
        <h1 className="mt-4 text-4xl leading-tight">{title}</h1>
        <p className="mt-4"><strong>Minimum order:</strong> {LANTERN_MINIMUM_QUANTITY} pieces <span aria-hidden="true">·</span> <strong>Indicative lead time:</strong> {LANTERN_LEAD_TIME} days</p>
        <p className="mt-2 text-stone-700">Confirm the schedule, shipping cost and delivery destination in your quote. For a round design, ask us to confirm the dimensions by code.</p>

        <section className="mt-7">
          <h2 className="text-2xl">Standard long lantern sizes</h2>
          <table className="mt-3 w-full text-left text-sm">
            <thead><tr className="border-b border-stone-300">
              <th scope="col" className="py-2">Model</th><th scope="col">Diameter (cm)</th><th scope="col">Height (cm)</th>
            </tr></thead>
            <tbody>
              {LONG_LANTERN_SIZES.map(({ model, diameter, height }) => (
                <tr key={model} className="border-b border-stone-200">
                  <th scope="row" className="py-1.5 font-normal">{model}</th><td>{diameter}</td><td>{height}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mt-7">
          <h2 className="text-2xl">Choose a design and request a quote</h2>
          <ul className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            {lanterns.map(({ code, name, slug, shape }) => (
              <li key={code}>
                <Link href={lanternSourceLink(`${lanternCatalogPath}/${slug}`, lanternOrderSheetPath) + '#bulk-inquiry'} className="timing-link">
                  {code} · {name.en}
                </Link>
                <span className="ml-2 text-stone-600">({shape})</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-7">
          <h2 className="text-2xl">What to confirm before ordering</h2>
          <ul className="ml-5 mt-3 list-disc space-y-2 text-sm leading-relaxed">
            <li>Design code, shape, size and quantity for each style.</li>
            <li>Preferred material: {LANTERN_MATERIALS.en.join(', ')}. Ask which options are available for your design.</li>
            <li>For lit installations, tell us the destination country and electrical requirements so we can confirm suitable accessories.</li>
            <li>Delivery country or region, postal code and the date you need the lanterns. We’ll confirm the shipping options and actual freight cost.</li>
          </ul>
        </section>
      </article>
    </div>
  )
}
