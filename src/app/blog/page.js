import { siteUrl } from '@/lib/seo'
import StructuredData from '@/components/ui/StructuredData'
import { GuideLinks } from '@/components/LanternGuide'
import { studies } from '@/lib/buyer-pages'
import { fieldNotes, notePath } from '@/lib/field-notes'
import Link from 'next/link'
import prisma from '@/lib/prisma'
import { getLocale } from '@/lib/i18n-server'
import { buyingGuidePath, buyingGuides } from '@/lib/buying-guides'

export const dynamic = 'force-dynamic'

export function generateMetadata({ searchParams }) {
  const page = Math.max(1, parseInt(searchParams?.page, 10) || 1)
  return {
    title: 'Bead Sizes, Incense Holders & Lantern Buying Guides',
    description: 'Measure beads, check an incense tray, compare singing bowls or plan a row of lanterns. Use two calculators and see worked examples before ordering.',
    alternates: { canonical: page > 1 ? `/blog?page=${page}` : '/blog' },
  }
}

export default async function BlogPage({ searchParams }) {
  const params = await searchParams
  const page = Math.max(1, parseInt(params?.page, 10) || 1)
  const pageSize = 9
  const locale = getLocale()

  let posts = []
  let total = 0
  try {
    [posts, total] = await Promise.all([
      prisma.blogPost.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      prisma.blogPost.count({ where: { published: true } }),
    ])
  } catch (error) {
    console.error('Journal posts could not be loaded', error)
  }

  const totalPages = Math.ceil(total / pageSize)

  return (
    <div className="timing-page">
      <div className="timing-shell py-12">
      <h1 className="timing-heading">Buying guides and sizing tools</h1>
      {page===1 && <>
        <StructuredData data={{'@context':'https://schema.org','@type':'CollectionPage',url:siteUrl('/blog'),
          name:'Buying guides and sizing tools',mainEntity:{'@type':'ItemList',itemListElement:buyingGuides.map((g,i)=>({
            '@type':'ListItem',name:g.title,position:i+1,url:siteUrl(buyingGuidePath(g.slug))
          }))}}}/>
        <p className="max-w-2xl leading-7">Start with the space you have. Check a tray against the reach of your incense stick or work out how many lanterns fit across a window.</p>
        <nav className="my-5 grid gap-4 sm:grid-cols-2" aria-label="Sizing tools">
          <Link href="/blog/topics/incense#planner" className="timing-card p-5">Check incense tray size →</Link>
          <Link href="/blog/topics/restaurant-lanterns#planner" className="timing-card p-5">Calculate lantern spacing →</Link>
        </nav>
        <GuideLinks lang="en"/>
        <Link className="timing-link" href="/wholesale">Compare wholesale minimums and request a quote →</Link>
      </>}
      <section className="my-8"><h2 className="text-2xl">Measurement guides</h2>
        {Object.entries(studies).map(([key,s])=><Link key={key} className="timing-link mt-4 block" href={'/blog/measurements/'+key}>{s.title}</Link>)}
      </section>
      <p className="mb-6 max-w-2xl text-stone-700">Compare sizes, materials and uses before choosing a style or requesting a quote.</p>
      <nav className="mb-8 flex flex-wrap gap-4 text-sm" aria-label="Buying guide topics">
        {buyingGuides.map(({ slug, topic }) => <Link key={slug} href={`/blog/topics/${slug}`} className="timing-link">{topic}</Link>)}
      </nav>
      <div className="mb-10 grid gap-4 sm:grid-cols-2">
        {buyingGuides.map(({ slug, topic, title, summary, existing, collection }) => (
          <section key={slug} id={slug} className="timing-card scroll-mt-24 p-5">
            <h2 className="text-2xl"><Link href={`/blog/topics/${slug}`}>{topic} →</Link></h2>
            <Link href={buyingGuidePath(slug)} className="timing-link mt-3 inline-block font-medium">{title}</Link>
            <p className="mt-2 text-sm leading-relaxed text-stone-700">{summary}</p>
            {slug === 'restaurant-lanterns' && <Link className="timing-link mt-3 block" href="/guides/japanese-flower-lanterns">Japanese flower lanterns · Compare plum blossoms and crests</Link>}
            <Link className="timing-link mt-3 block" href={notePath(slug)}>{fieldNotes.find(n => n.slug === slug)?.title}</Link>
            {existing?.map(([label, href]) => <Link key={href} href={href} className="timing-link mt-3 block text-sm">{label}</Link>)}
            <Link href={collection} className="timing-link mt-4 inline-block text-sm">View products</Link>
          </section>
        ))}
      </div>

      {posts.length > 0 && (
        <>
          <h2 className="timing-heading">Latest journal articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map(post => {
              let tags = []
              try {
                const parsed = JSON.parse(post.tags)
                if (Array.isArray(parsed)) tags = parsed.filter((tag) => typeof tag === 'string')
              } catch {}
              return (
                <Link key={post.id} href={`/blog/${post.slug}`}
                  className="group bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden
                    hover:shadow-md transition-shadow">
                  {post.coverImage ? (
                    <div className="aspect-[16/9] overflow-hidden">
                      <img src={post.coverImage} alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] bg-gradient-to-br from-chinese-red/10 to-chinese-gold/10
                      flex items-center justify-center text-chinese-gold text-4xl font-serif">禅</div>
                  )}
                  <div className="p-5">
                    <h2 className="font-bold text-chinese-ink group-hover:text-chinese-red transition-colors mb-2">
                      {post.title}
                    </h2>
                    {post.excerpt && (
                      <p className="text-sm text-gray-500 line-clamp-2 mb-3">{post.excerpt}</p>
                    )}
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>{post.author}</span>
                      <span>{new Date(post.createdAt).toLocaleDateString(locale === 'en' ? 'en-US' : 'zh-CN')}</span>
                    </div>
                    {tags.length > 0 && (
                      <div className="flex gap-1.5 mt-3 flex-wrap">
                        {tags.map((tag, i) => (
                          <span key={i} className="text-xs bg-chinese-ivory-dark text-gray-500 px-2 py-0.5 rounded">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </Link>
              )
            })}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <Link key={p} href={`/blog?page=${p}`}
                  className={`px-3 py-1.5 text-sm rounded ${
                    p === page
                      ? 'bg-chinese-red text-white'
                      : 'bg-white border text-gray-600 hover:bg-gray-50'
                  }`}>{p}</Link>
              ))}
            </div>
          )}
        </>
      )}
      </div>
    </div>
  )
}
