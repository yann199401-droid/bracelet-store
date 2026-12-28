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
const nowUtc=new Date('2026-12-28T01:15:00Z')
globalThis.prisma = {
 siteSetting:{findMany:async q=>{
   if(q.where.value)return [{key:'qualified:2'},{key:'qualified:4'}]
   assert.deepEqual(q.where.key,{gte:'visit:2026-12-22:',lt:'visit:2026-12-29:'})
   return [{key:'visit:2026-12-24:chatgpt.com',value:'5'}]
 }},
 contactMessage:{findMany:async q=>{
   assert.deepEqual(q.where,{id:{notIn:[5]},createdAt:{gte:new Date('2026-12-22T00:00:00Z'),lte:nowUtc}})
   return [
     {id:1,message:'Tagged visit: chatgpt.com\nVisit counted\nExample'},
     {id:2,message:'Tagged visit: chatgpt.com\nVisit counted\nExample',isRead:true},
     {id:3,message:'Example',isRead:true,repliedAt:nowUtc},
     {id:4,message:'Tagged visit: google-referral\nExample',isRead:true},
   ]
 }}
}
const stats=await moduleFrom(readFileSync('src/lib/lead-stats.js','utf8').split('\n').slice(1).join('\n'))
const result=await stats.leadStats(7,[5],nowUtc)
assert.deepEqual(result.inquiries,{total:4,unread:1,replied:1,valid:2,chatgpt:2,google:1})
assert.deepEqual(result.funnel[0],{channel:'google-referral',visits:0,inquiries:1,valid:1,matchedValid:0})
assert.deepEqual(result.funnel[1],{channel:'chatgpt.com',visits:5,inquiries:2,valid:1,matchedValid:1})
assert.deepEqual(result.period,{from:'2026-12-22',through:'2026-12-28'})
prisma.siteSetting.findMany=async()=>{throw Error('Unavailable')}
const missing=await stats.leadStats(7,[5],nowUtc)
assert.equal(missing.inquiries.valid,null)
assert.equal(missing.funnel[0].visits,null)
assert.equal(missing.funnel[0].inquiries,1)
console.log('Passed attribution, expiry, UTC boundaries, missing counts and confirmed lead totals')
