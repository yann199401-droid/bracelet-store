import { topics, topicPath } from '@/lib/lantern-topics.mjs'
import standard from '@/lib/standard-catalog.json'
import { langs, standardPath } from '@/lib/standard-copy.mjs'
import { tradePaths } from '@/lib/trade-locales'
import { buyers, studies } from '@/lib/buyer-pages'
import { fieldNotes, notePath } from '@/lib/field-notes'
import { regionalItems, sections } from '@/lib/regional-catalog'
import { catalogDetails } from '@/lib/catalog-details'
import { buyingGuidePath, buyingGuides } from '@/lib/buying-guides'
import { homePaths, storefrontAlternates } from '@/lib/storefront-paths'
import prisma from '@/lib/prisma'
import { incenseGuidePaths } from '@/components/practice/IncenseGuide'
import { practicePaths } from '@/lib/practice'
import { newCollections } from '@/lib/new-collections'
import { flowerGuidePath, lanternGuidePath, lanternOrderSheetPath, siteOrigin as baseUrl } from '@/lib/seo'
import { timingPath } from '@/lib/timing'
import lanterns from './products/lanterns/catalog.json'
import bracelets from './collections/timing/catalog.json'
import { databaseProductsPublished } from '@/lib/catalog-visibility'

export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const paths = [...langs.flatMap(lang=>[standardPath(lang), ...topics.map(t=>standardPath(lang,topicPath(t))), ...standard.map(p=>standardPath(lang,p.slug))]), flowerGuidePath,...Object.values(tradePaths),'/samples','/ordering',...Object.keys(buyers).map(k=>'/wholesale/'+k), ...Object.keys(studies).map(k=>'/blog/measurements/'+k), ...fieldNotes.map(n => notePath(n.slug)), ...Object.values(homePaths), ...Object.values(storefrontAlternates('/about')), ...Object.values(practicePaths), ...Object.values(incenseGuidePaths), '/products', '/product-reference', '/wholesale', '/wholesale/practice-supplies', '/blog', '/forum', '/about', ...Object.values(storefrontAlternates(timingPath)), '/archive', '/guide', ...Object.values(storefrontAlternates('/products/lanterns')), lanternGuidePath, lanternOrderSheetPath,
    ...['th','ja','ko'].flatMap(lang => [
      ...regionalItems(lang).map(i => '/' + lang + '/items/' + i.key),
      ...sections.map(([group]) => '/' + lang + '/guides/' + group),
    ]),
    ...catalogDetails.map(({ href }) => href),
    ...buyingGuides.map(({ slug }) => `/blog/topics/${slug}`),
    ...buyingGuides.map(({ slug }) => buyingGuidePath(slug)),
    ...newCollections.flatMap(({ href }) => Object.values(storefrontAlternates(href))),
    ...bracelets.map(({ id }) => `/archive?code=${encodeURIComponent(id)}`),
    ...lanterns.map(({ slug }) => `/products/lanterns/${slug}`)]
  const [products, posts] = await Promise.allSettled([
    databaseProductsPublished ? prisma.product.findMany({ where: { active: true }, select: { id: true, updatedAt: true } }) : [],
    prisma.blogPost.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
  ])

  return [
    ...paths.map((path) => ({ url: new URL(path, baseUrl).href })),
    ...(products.status === 'fulfilled' ? products.value.map(({ id, updatedAt }) => ({
      url: `${baseUrl}/products/${id}`, lastModified: updatedAt,
    })) : []),
    ...(posts.status === 'fulfilled' ? posts.value.map(({ slug, updatedAt }) => ({
      url: `${baseUrl}/blog/${encodeURIComponent(slug)}`, lastModified: updatedAt,
    })) : []),
  ]
}
