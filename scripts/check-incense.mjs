import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const {sampleFields,styles}=await import('data:text/javascript,'+encodeURIComponent(readFileSync('src/lib/sample-styles.js','utf8')))
const order={intent:'sample',country:'UK',items:styles.map(([id],i)=>({id,count:i+1}))}
assert.deepEqual(sampleFields(order).receipt.items.map(i=>i.count),[1,2,3])
assert(sampleFields({...order,intent:'wholesale'}).subject.includes('wholesale'))
for(const change of [{intent:'x'},{country:' '},{items:[]},{items:[null]},{items:[{id:'no',count:2}]},{items:[order.items[0],order.items[0]]},{items:[{id:'brass-holder',count:-1}]}]) assert.equal(sampleFields({...order,...change}),null)
const base=process.argv[2]||'https://myzenbeads.com'
async function get(path){
 const r=await fetch(base+path)
 assert.equal(r.status,200,path)
 return r.text()
}
for(const p of ['/en','/wholesale','/en/collections/incense-holders','/ordering']) assert((await get(p)).includes('href="/samples'),p)
for(const [id] of styles){
 const page=await get('/en/collections/incense-holders/'+id)
 assert(page.includes('/samples?style='+id+'#request') && page.includes('wa.me/8618532168338'),id)
 const sample=await get('/samples?style='+id+'&intent=wholesale')
 assert(sample.includes('id="request"') && sample.includes('Request wholesale pricing') && sample.includes('https://myzenbeads.com/samples'))
 const wa=decodeURIComponent(sample.match(/href="(https:\/\/wa.me\/8618532168338\?text=Hello[^"]+)/)[1])
 assert(wa.includes(styles.find(r=>r[0]===id)[1]),wa)
}
console.log('Passed sample validation, entry links, WhatsApp selection and wholesale mode')
