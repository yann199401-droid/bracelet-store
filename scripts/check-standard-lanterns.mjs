import assert from 'node:assert/strict'
import fs from 'node:fs'
import {standardInquiry} from '../src/lib/standard-inquiry.mjs'
import {langs,standardPath} from '../src/lib/standard-copy.mjs'
const products=JSON.parse(fs.readFileSync('src/lib/standard-catalog.json'))
let variants=0,patterns=0
for(const p of products){
  assert(fs.existsSync('public'+p.image))
  variants+=p.variants.length
  patterns+=p.patternOptions.length
  for(const o of p.patternOptions)assert(fs.existsSync('public'+o.image))
  for(const v of p.variants)for(const pattern of p.patternOptions.length?p.patternOptions:[{}]){
    const check=extra=>standardInquiry(products,{locale:'ja',country:'Japan',lighting:'ask',code:p.code,sku:v.sku,color:p.stockColors?.[0],pattern:pattern.code,quantity:10,...extra})
    assert(check({}).message.includes(v.sku))
    assert(check({quantity:200}).message.includes('20–25'))
    assert(check({quantity:201}).message.includes('customer service'))
    for(const bad of [{quantity:9},{sku:'-'},{color:'-'},{pattern:'-'},{quantity:10.5}])assert.equal(check(bad),null)
  }
}
console.log({variants,patterns})
const base=process.argv[2]
if(base){
  async function get(path){
    const r=await fetch(base+path,{signal:AbortSignal.timeout(30000)})
    assert.equal(r.status,200,path)
    return r.text()
  }
  const map=await get('/sitemap.xml')
  for(const lang of langs){
    assert((await get(standardPath(lang).replace('/standard',''))).includes(standardPath(lang)),lang)
    await Promise.all([{},...products].map(async p=>{
      const path=standardPath(lang,p.slug),html=(await get(path)).split('</body>')[0].replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'')
      assert(map.includes(path+'</loc>'),path)
      assert(html.includes('rel="canonical" href="https://myzenbeads.com'+path+'"'),path)
      for(const l of langs)assert(html.includes('hrefLang="'+l+'" href="https://myzenbeads.com'+standardPath(l,p.slug)+'"'),path+' '+l)
      assert.equal(html.match(/<h1\b/g)?.length,1,path)
      if(p.code){
        assert(html.includes('<form'),path)
        for(const v of p.variants)assert(html.includes(v.sku),v.sku)
      }
    }))
    console.log(lang,'11 pages passed')
  }
}
