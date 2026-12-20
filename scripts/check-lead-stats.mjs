import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const moduleFrom = code=>import('data:text/javascript,'+encodeURIComponent(code))
const storage = new Map()
globalThis.sessionStorage = {getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}
globalThis.location = new URL('https://myzenbeads.com/en')
globalThis.document = {referrer:'https://www.google.com/search?q=private'}
let sent = 0
globalThis.fetch = async (url,opts)=>{
  assert.equal(url,'/api/search-visit')
  assert(!JSON.stringify(opts).includes('private'))
  sent++
  return {ok:true}
}
const v = await moduleFrom(readFileSync('src/lib/search-visit.js','utf8'))
await v.rememberSearchVisit()
await v.rememberSearchVisit()
assert.equal(sent,1)
assert.equal(v.searchChannel(),'google-referral')
assert(v.visitCounted())
location.search='?gclid=abc'
await v.rememberSearchVisit()
assert(!v.searchChannel())
location.search='?utm_source=chatgpt.com'
await v.rememberSearchVisit()
assert.equal(v.searchChannel(),'chatgpt.com')
assert.equal(sent,2)
const now=Date.now()
Date.now=()=>now+1800001
assert(!v.visitCounted())
globalThis.prisma = {
 siteSetting:{findMany:async q=>q.where.value ? [{key:'qualified:2'}] : [{key:'visit:2026-12-20:chatgpt.com',value:'5'}]},
 contactMessage:{findMany:async()=>[1,2,3].map(id=>({id,message:'Tagged visit: chatgpt.com\n'+(id===3?'':'Visit counted\n')+'Example'}))}
}
const stats=await moduleFrom(readFileSync('src/lib/lead-stats.js','utf8').split('\n').slice(1).join('\n'))
assert.deepEqual((await stats.leadStats(7))[1],{channel:'chatgpt.com',visits:5,inquiries:2,valid:1})
console.log('Passed attribution, expiry, deduplication and qualified lead totals with fixtures')
