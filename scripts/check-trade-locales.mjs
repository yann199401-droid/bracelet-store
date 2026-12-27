import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const base=process.argv[2] || 'http://127.0.0.1:3184'
const {tradePaths,tradeCopy}=await import('data:text/javascript,'+encodeURIComponent(readFileSync('src/lib/trade-locales.js','utf8')))
const site='https://myzenbeads.com'
async function read(path){
  const r=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(20000)})
  assert.equal(r.status,200,path)
  return r.text()
}
const sitemap=await read('/sitemap.xml')
for (const [lang,path] of Object.entries(tradePaths)) {
  assert(sitemap.includes('<loc>'+site+path+'</loc>'))
  const html=(await read(path)).split('<script>self.__next_f.push')[0]
  assert(html.includes('<html lang="'+lang+'"'),path)
  assert(html.includes('rel="canonical" href="'+site+path+'"'),path)
  for(const [code,target] of Object.entries(tradePaths)) {
    assert(html.toLowerCase().includes('hreflang="'+code+'" href="'+site+target+'"'),code)
    assert(html.includes('href="'+target+'"'),target)
  }
  assert.equal(html.match(/<h1\b/g)?.length,1)
  const list=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m=>JSON.parse(m[1])).find(d=>d['@type']==='ItemList')
  assert.equal(list.itemListElement.length,3)
  if(lang==='en') continue
  const c=tradeCopy[lang]
  for(const text of [c.heading,c.cta,c.send,c.country,c.sample,c.zip,...c.models.map(m=>m[0])])assert(html.includes(text),text)
  for(const name of ['postalCode','country','email','name','intent','message'])assert(html.includes('name="'+name+'"'))
  assert.equal(html.match(/type="number"/g)?.length,3)
  assert(!html.includes('Request wholesale pricing'))
  for(const row of list.itemListElement)assert(html.includes('id="'+row.url.split('#')[1]+'"'))
}
console.log('Passed EN/DE/FR links, metadata, catalog, form and sitemap checks')
