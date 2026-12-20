// Run against a production build with node scripts/check-reference.mjs http://localhost:3000
import assert from 'node:assert/strict'

const base = process.argv[2] || 'http://localhost:3000'
const origin = 'https://myzenbeads.com'
async function read(path) {
  const res = await fetch(new URL(path, base), { signal: AbortSignal.timeout(30000) })
  assert.equal(res.status, 200, path)
  return res.text()
}
async function graph(path) {
  const html = await read(path)
  return parseGraph(html)
}
function parseGraph(html) {
  const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  return blocks.map(match => JSON.parse(match[1]))
}
const sitemap = await read('/sitemap.xml')
assert(sitemap.includes(origin + '/product-reference'))
assert.match(await read('/robots.txt'), /User-Agent: OAI-SearchBot\s+Allow: \//i)
const data = await graph('/product-reference')
const list = data.find(x => x['@type'] === 'ItemList').itemListElement
const questions = data.find(x => x['@type'] === 'FAQPage').mainEntity
assert(questions.length && questions.every(q => q.acceptedAnswer.text))
assert.equal(new Set(list.map(x => x.url)).size, list.length)
const published = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])
const products = published.filter(url => /\/archive\?code=|\/en\/collections\/[^/]+\/[^/]+$|\/products\/lanterns\/(?!bulk-order-sheet)[^/]+$/.test(url))
assert.deepEqual(list.map(x => x.url).sort(), products.sort())
for (let i = 0; i < list.length; i += 3) {
  await Promise.all(list.slice(i,i+3).map(async ({name,url}) => {
    assert.equal(new URL(url).origin, origin)
    const html = await read(url.slice(origin.length))
    const blocks = parseGraph(html)
    const compare = html.split('id="compare-styles"')[1]?.split('</section>')[0] || ''
    const related = [...compare.matchAll(/href="([^"]+)"/g)].map(m=>origin+m[1]).filter(u=>products.includes(u))
    assert(related.length===2 && new Set(related).size===2 && !related.includes(url),url)
    assert(!blocks.some(x => x['@type'] === 'Product'), url)
    const product = blocks.find(x => x['@type'] === 'WebPage')
    assert.equal(product?.url, url)
    assert.equal(product.name, name)
    assert(product.description && product.image.length && product.image.every(img => img.startsWith(origin+'/')))
    assert(!product.offers && !product.aggregateRating)
  }))
}
let notes = 0
for (const url of published.filter(u => u.includes('/blog/topics/'))) {
  const collection = (await graph(url.slice(origin.length))).find(x => x['@type'] === 'CollectionPage')
  assert(collection.hasPart.every(n => n.articleBody && n.url.startsWith(url+'#')))
  notes += collection.hasPart.length
}
const guides = published.filter(u => u.includes('/guides/buying/'))
for (const url of guides) assert((await graph(url.slice(origin.length))).some(x => x['@type'] === 'Article' && x.mainEntityOfPage === url))
console.log({products:list.length, questions:questions.length, notes, guides:guides.length})

const tradePath = '/wholesale/practice-supplies'
assert(published.includes(origin+tradePath))
const trade = await read(tradePath)
assert(parseGraph(trade).some(x=>x['@type']==='Article' && x.mainEntityOfPage===origin+tradePath))
const quotes = [...trade.matchAll(/href="([^"]+)"[^>]*>Request a quote for this style/g)].map(m=>new URL(m[1].replaceAll('&amp;', '&'),origin))
assert.equal(quotes.length,3)
for(const [i,u] of quotes.entries()){
  assert.equal(u.origin,origin)
  assert.equal(u.searchParams.get('item') || u.hash.slice(1),['red-sandalwood-bracelet-10mm','brass-holder','buddha-tone-bowl'][i])
  const page = await read(u.pathname+u.search)
  assert(page.includes('id="'+u.hash.slice(1)+'"'),u.href)
}
console.log('Checked 30 comparisons and 3 wholesale inquiry links')
