import assert from 'node:assert/strict'
const base = process.argv[2] || 'http://127.0.0.1:3184'
const site = 'https://myzenbeads.com'
async function read(path) {
  const response = await fetch(base+path, {signal:AbortSignal.timeout(30000)})
  assert.equal(response.status,200,path)
  return response.text()
}
const xml = await read('/sitemap.xml')
const paths = Array.from(xml.matchAll(/<loc>https:\/\/myzenbeads\.com(\/(?:ja|ko|th)\/(?:items|guides)\/[^<]+)<\/loc>/g),m=>m[1]).filter(p=>p!=='/th/guides/incense-holders')
assert.equal(new Set(paths).size,102)
for(let i=0;i<paths.length;i+=4) {
  await Promise.all(paths.slice(i,i+4).map(async path=>{
    const html = await read(path)
    const lang = path.split('/')[1]
    assert(html.includes('<html lang="'+lang+'"'),path)
    assert(html.includes('rel="canonical" href="'+site+path+'"'),path)
    for(const code of ['ja','ko','th']) assert(html.toLowerCase().includes('hreflang="'+code+'" href="'+site+'/'+code+path.slice(3)+'"'),path)
    const product = path.includes('/items/')
    const blocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1]))
    const data = blocks.find(x=>x['@type']===(product?'WebPage':'Article'))
    assert(data,path)
    if(product){
      assert(!blocks.some(x => x['@type'] === 'Product'),path)
      const trail = blocks.find(x=>x['@type']==='BreadcrumbList')?.itemListElement
      assert(trail?.length===2 && trail[1].item===site+path && trail[1].name===data.name,path)
      assert(xml.includes('<loc>'+trail[0].item+'</loc>') && html.includes('href="'+trail[0].item.slice(site.length)+'"'),path)
      const related = html.split('<section aria-labelledby="related-styles"')[1]?.split('</section>')[0] || ''
      const links = [...related.matchAll(/href="([^"]+)"/g)].map(m=>m[1])
      assert(links.length && new Set(links).size===links.length && links.every(p=>p!==path && p.startsWith('/'+lang+'/items/') && paths.includes(p)),path)
      assert(data.image.length && data.description && data.url===site+path,path)
      assert(lang==='th' ? html.includes('id="quote"') : html.includes('href="/'+lang+'/about?item='+path.split('/').pop()+'"'),path)
    } else assert(data.articleBody && data.mainEntityOfPage===site+path,path)
  }))
}
console.log('Validated',paths.length,'regional product and guide pages')
