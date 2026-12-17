import Link from 'next/link'
import { notFound } from 'next/navigation'
import StructuredData from '@/components/ui/StructuredData'
import { fieldNotes, notePath } from '@/lib/field-notes'
import { buyingGuides, buyingGuidePath } from '@/lib/buying-guides'
import { siteUrl } from '@/lib/seo'

const find = slug => fieldNotes.find(n => n.slug === slug) ?? notFound()
export const generateStaticParams = () => fieldNotes.map(n => ({ topic: n.slug }))
export function generateMetadata({ params }) {
  const n = find(params.topic)
  return { title: n.title, description: n.summary, alternates: { canonical: notePath(n.slug) } }
}

export default function FieldNote({ params }) {
  const n = find(params.topic)
  const guide = buyingGuides.find(g => g.slug === n.slug)
  return <div className="timing-page"><article className="mx-auto max-w-3xl px-5 py-12">
    <StructuredData data={{ '@context':'https://schema.org', '@type':'Article', headline:n.title,
      mainEntityOfPage:siteUrl(notePath(n.slug)), inLanguage:'en', datePublished:'2026-12-17',
      author:{'@type':'Organization', name:'MyZenBeads'}, articleBody:n.sections.flat().join(' ') }}/>
    <Link className="timing-link" href={'/blog/topics/'+n.slug}>← {guide.topic}</Link>
    <h1 className="my-6 text-4xl leading-tight">{n.title}</h1>
    <p className="text-sm text-stone-600">MyZenBeads · 17 December 2026</p>
    <p className="my-6 text-lg leading-8">{n.summary}</p>
    <table className="w-full table-fixed text-left text-sm leading-6">
      <thead className="bg-[#ede9df]"><tr>{n.columns.map(c => <th key={c} className="p-2">{c}</th>)}</tr></thead>
      <tbody>{n.rows.map(([key,...cells]) => <tr className="border-b border-stone-300" key={key}>
        <th scope="row" className="p-2 font-medium">{key}</th>{cells.map(c => <td className="p-2" key={c}>{c}</td>)}
      </tr>)}</tbody>
    </table>
    {n.sections.map(([heading,text]) => <section className="my-8" key={heading}>
      <h2 className="mb-3 text-2xl">{heading}</h2><p className="leading-8">{text}</p>
    </section>)}
    <aside className="timing-card p-6"><h2 className="text-xl">Example inquiry</h2>
      <blockquote className="my-4 leading-7">{n.example}</blockquote>
      <Link className="timing-button" href={guide.collection}>Browse {guide.topic.toLowerCase()}</Link>
    </aside>
    <Link className="timing-link mt-6 block" href={buyingGuidePath(n.slug)}>{guide.title}</Link>
    <Link className="timing-link mt-4 block" href={'/product-reference#'+n.slug}>Check product records and specifications</Link>
  </article></div>
}
