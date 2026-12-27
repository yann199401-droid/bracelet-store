import assert from 'node:assert/strict'
import fs from 'node:fs'
import {topics, topicPath} from '../src/lib/lantern-topics.mjs'
import {copy} from '../src/lib/lantern-topic-copy.mjs'
import {langs, standardPath} from '../src/lib/standard-copy.mjs'
import {standardInquiry} from '../src/lib/standard-inquiry.mjs'

const products=JSON.parse(fs.readFileSync('src/lib/standard-catalog.json'))
const base=process.argv[2]
const origin='https://myzenbeads.com'
async function read(path){
  const res=await fetch(base+path,{redirect:'manual',signal:AbortSignal.timeout(30000)})
  assert.equal(res.status,200,path)
  return res.text()
}
const map=base&&await read('/sitemap.xml')
for(const lang of langs){
  const catalog=base&&await read(standardPath(lang))
  for(const t of topics){
    const path=standardPath(lang,topicPath(t))
    const items=t.codes.map(code=>products.find(p=>p.code===code))
    for(const p of items){
      const check=extra=>standardInquiry(products,{locale:lang,country:'Japan',lighting:'ask',code:p.code,topic:t.slug,
        sku:p.variants[0].sku,color:p.stockColors[0],pattern:p.patternOptions[0]?.code,quantity:10,project:'test project',...extra})
      const valid=check({quantity:200})
      assert(valid.message.includes(path)&&valid.message.includes('20–25')&&valid.message.includes('test project'))
      assert(check({quantity:201}).message.includes('customer service'))
      assert.equal(check({topic:'other'}),null)
      assert.equal(check({topic:topics.find(u=>u!==t).slug}),null)
      assert.equal(check({custom:true,pattern:'',project:' '}),null)
      assert.equal(check({custom:true,pattern:'JPC-001'}),null)
      const own=check({custom:true,pattern:''})
      if(t.id!=='crest')assert.equal(own,null)
      else {
        assert(own.message.includes('artwork review')&&!own.message.includes('20–25'))
        assert(!own.receipt.items[0].name.includes('JPC-'))
        assert.equal(check({custom:true,pattern:'',topic:undefined}),null)
      }
    }
    if(!base)continue
    const page=await read(path)
    const html=page.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'')
    assert(map.includes(origin+path+'</loc>')&&catalog.includes('href="'+path+'"'),path)
    assert(html.includes('<html lang="'+lang+'"')&&html.includes('rel="canonical" href="'+origin+path+'"'),path)
    for(const l of langs)assert(html.includes('hrefLang="'+l+'" href="'+origin+standardPath(l,topicPath(t))+'"'),path)
    const text=copy[t.id][lang]
    assert(html.includes(text.title)&&html.includes(text.example)&&html.includes('<form')&&html.includes('name="project"'),path)
    const data=Array.from(page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g),m=>JSON.parse(m[1]))
    assert(data.some(d=>d['@type']==='Article'&&d.url===origin+path&&d.inLanguage===lang),path)
    assert(data.some(d=>d['@type']==='BreadcrumbList'&&d.itemListElement.at(-1).item===origin+path),path)
    for(const p of items){
      const url=standardPath(lang,p.slug)
      assert(html.includes('href="'+url+'"')&&(await read(url)).includes('href="'+path+'"'),path)
    }
    console.log('OK',path)
  }
}
console.log('Topic inquiry checks passed')
