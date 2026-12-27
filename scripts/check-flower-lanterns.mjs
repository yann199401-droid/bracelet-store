import assert from 'node:assert/strict'
const base = process.argv[2] || 'http://127.0.0.1:3184'
const site = 'https://myzenbeads.com'
const flowers = '/guides/japanese-flower-lanterns'
const bulk = '/wholesale/restaurants'
async function read(path) {
  const r = await fetch(base+path, {redirect:'manual',signal:AbortSignal.timeout(25000)})
  assert.equal(r.status,200,path)
  return (await r.text()).split('<script>self.__next_f.push')[0]
}
const sitemap = await read('/sitemap.xml')
for (const path of [flowers,bulk]) {
  const html = await read(path)
  assert(sitemap.includes('<loc>'+site+path+'</loc>'))
  assert(html.includes('rel="canonical" href="'+site+path+'"'))
  assert.equal(html.match(/<h1\b/g)?.length,1)
  assert(html.includes('href="'+(path===flowers?bulk:flowers)+'"'))
  const links = Array.from(html.matchAll(/href="([^"]+#bulk-inquiry)"/g),m=>new URL(m[1],base))
  assert.equal(links.length,3)
  assert.equal(new Set(links.map(u=>u.pathname)).size,3)
  if (path===flowers) {
    for (const code of ['LN-002','LN-004','LN-009']) assert(html.includes(code))
    assert.equal(html.match(/<tr\b/g)?.length,7)
    const article=Array.from(html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs),m=>JSON.parse(m[1])).find(o=>o['@type']==='Article')
    assert.equal(article.mainEntity.itemListElement.length,3)
    assert.equal(article.image.length,3)
  }
  for (const url of links) {
    assert.equal(url.searchParams.get('from'),path)
    const product=await read(url.pathname+url.search)
    const form=product.split('id="bulk-inquiry"')[1]?.split('</form>')[0] || ''
    assert.match(form,/<details[^>]*\bopen\b/,url.href)
    assert.match(form,/<input[^>]*min="200"/,url.href)
    assert(product.includes('rel="canonical" href="'+site+url.pathname+'"'))
  }
}
console.log('Verified two pages, flower guide schema, six size rows and six quote links')
