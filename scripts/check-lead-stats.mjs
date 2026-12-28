import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {channelFrom,entryPages,entryFor,promotionLink,focusChannels} from '../src/lib/channels.mjs'
import {measurementId} from '../src/lib/analytics-config.mjs'
const asModule = code=>'data:text/javascript,'+encodeURIComponent(code).replaceAll("'",'%27')
const moduleFrom = code=>import(asModule(code))
const chURL=new URL('../src/lib/channels.mjs',import.meta.url).href
const visitURL=asModule(readFileSync('src/lib/search-visit.js','utf8').replace('./channels.mjs',chURL))
const webURL=asModule(readFileSync('src/lib/web-analytics.js','utf8').replace('./search-visit',visitURL)
  .replace('./analytics-config.mjs',new URL('../src/lib/analytics-config.mjs',import.meta.url).href))
const storage = new Map()
globalThis.sessionStorage = {getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}
globalThis.location = new URL('https://myzenbeads.com/en')
globalThis.document = {referrer:'https://www.google.com/search?q=private'}
let sent = 0
let headers
globalThis.fetch = async (url,opts)=>{
  assert.equal(url,'/api/search-visit')
  assert(!JSON.stringify(opts).includes('private'))
  headers=opts.headers
  sent++
  return {ok:true,json:async()=>({receipt:"opaque"})}
}
const v = await import(visitURL)
await v.rememberSearchVisit()
await v.rememberSearchVisit()
assert.equal(sent,1)
assert.equal(headers['X-Visit-Entry'],'home')
assert.equal(v.searchChannel(),'google-referral')
assert(v.visitCounted())
assert.equal(v.visitReceipt(),"opaque")
location.search='?gclid=abc'
await v.rememberSearchVisit()
assert.equal(v.searchChannel(),'google-ads')
location.search='?utm_source=chatgpt.com'
await v.rememberSearchVisit()
assert.equal(v.searchChannel(),'chatgpt.com')
assert.equal(sent,3)
const now=Date.now()
Date.now=()=>now+1800001
assert(!v.visitCounted())
assert.equal(v.visitReceipt(),null)
const nowUtc=new Date('2026-12-28T01:15:00Z')
globalThis.prisma = {
 siteSetting:{findMany:async q=>{
   if(q.where.key.in&&!q.where.value)return [{key:'leadVisit:1',value:'2026-12-24:chatgpt.com:abc'},{key:'leadVisit:2',value:'2026-12-24:chatgpt.com:abc'}]
   if(q.where.key.gte?.startsWith('tracked:'))return [{key:'tracked:2026-12-24:chatgpt.com',value:'4'}]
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
const stats=await moduleFrom(readFileSync('src/lib/lead-stats.js','utf8').replace('./channels.mjs',chURL).split('\n').slice(1).join('\n'))
const result=await stats.leadStats(7,[5],nowUtc)
assert.deepEqual(result.inquiries,{total:4,unread:1,replied:1,valid:2,chatgpt:2,google:1})
assert.deepEqual(result.funnel[0],{channel:'google-referral',visits:0,inquiries:1,valid:1,matchedValid:0,eligible:0,converted:0,qualifiedVisits:0,quality:1,conversion:null,submissionRate:null})
assert.deepEqual(result.funnel[1],{channel:'chatgpt.com',visits:5,inquiries:2,valid:1,matchedValid:1,eligible:4,converted:1,qualifiedVisits:1,quality:0.5,conversion:0.25,submissionRate:0.25})
assert.deepEqual(result.period,{from:'2026-12-22',through:'2026-12-28'})
assert.deepEqual(result.entries,[{channel:'chatgpt.com',entry:'legacy',eligible:4,inquiries:2,valid:1,qualifiedVisits:1,conversion:0.25}])
const originalFind=prisma.siteSetting.findMany
prisma.siteSetting.findMany=async q=>{
  if(q.where.key.gte?.startsWith('tracked:'))return [
    {key:'tracked:2026-12-24:incense-samples:chatgpt.com',value:'3'},
    {key:'tracked:2026-12-24:incense-guide:chatgpt.com',value:'1'}
  ]
  if(q.where.key.in&&!q.where.value)return [1,2].map(id=>({key:'leadVisit:'+id,value:'2026-12-24:chatgpt.com:abc:incense-samples'}))
  return originalFind(q)
}
const split=await stats.leadStats(7,[5],nowUtc)
assert.equal(split.funnel[1].eligible,4)
assert.equal(split.funnel[1].conversion,0.25)
assert.equal(split.entries.length,2)
assert.deepEqual(split.entries.find(e=>e.entry==='incense-samples'),
  {channel:'chatgpt.com',entry:'incense-samples',eligible:3,inquiries:2,valid:1,qualifiedVisits:1,conversion:1/3})
assert.equal(split.entries.find(e=>e.entry==='incense-guide').conversion,0)
prisma.siteSetting.findMany=async()=>{throw Error('Unavailable')}
assert.equal(result.funnel.at(-1).channel,"untagged")
assert.equal(result.funnel.reduce((n,r)=>n+r.inquiries,0),4)
const missing=await stats.leadStats(7,[5],nowUtc)
assert.equal(missing.inquiries.valid,null)
assert.equal(missing.funnel[1].conversion,null)
assert.equal(missing.funnel[0].visits,null)
assert.equal(missing.funnel[0].inquiries,1)
console.log('Passed attribution, expiry, UTC boundaries, missing counts and confirmed lead totals')

Date.now=()=>now
const cases=[
 ['https://l.facebook.com/out?private','', 'facebook'],
 ['https://www.google.co.jp/search?q=private','', 'google-referral'],
 ['https://google.com.example.org/','', 'other-referral'],
 ['https://gemini.google.com/','', 'ai-other'],
 ['https://chatgpt.com/c/private','', 'chatgpt.com'],
 ['https://www.myzenbeads.com/','', ''],
 ['https://m.search.naver.com/','', 'naver'],
 ['https://www.bing.com/','', 'bing'],
 ['https://search.yahoo.co.jp/','', 'yahoo'],
 ['', 'utm_source=ig','instagram'],
 ['', 'utm_source=linkedin','linkedin'],
 ['', 'utm_source=fb&utm_medium=paid_social','meta-ads'],
 ['', 'utm_source=outreach&utm_medium=email','outreach'],
 ['https://mail.google.com/','', 'email'],
 ['https://mail.yahoo.com/','', 'email'],
 ['', 'utm_source=newsletter&utm_medium=email','email'],
 ['https://l.facebook.com/','utm_source=outreach&utm_medium=email','outreach'],
 ['https://www.google.com/','utm_source=chatgpt.com','chatgpt.com'],
 ['https://chatgpt.com.evil.example/','','other-referral'],
 ['', 'utm_source=whatsapp','whatsapp'],
 ['', 'utm_source=pinterest','pinterest'],
]
for(const [ref,q,c] of cases)assert.equal(channelFrom(new URLSearchParams(q),ref,location.origin),c)
for(const [key,,path] of entryPages){
  assert.equal(entryFor(path),key)
  for(const channel of ['outreach','facebook']){
    const url=new URL(promotionLink(key,channel))
    assert.equal(url.pathname,path)
    assert.equal(channelFrom(url.searchParams,'',location.origin),channel)
  }
}
assert.equal(entryFor('/customer/private'),'other')
assert.equal(promotionLink('incense-samples','chatgpt.com'),null)
assert.equal(focusChannels.length,4)
storage.clear()
location.pathname='/samples'
location.search='?utm_source=outreach&utm_medium=email&utm_campaign=mzb-incense-samples'
await v.rememberSearchVisit('')
assert.equal(v.searchChannel(),'outreach')
assert.equal(headers['X-Visit-Entry'],'incense-samples')
const initial=sent
location.pathname='/en'
location.search=''
await v.rememberSearchVisit('')
assert.equal(sent,initial)
assert.equal(v.searchChannel(),'outreach')
storage.clear()
location.search='?email=private&utm_source=fb&utm_medium=social&utm_campaign=mzb-japan'
await v.rememberSearchVisit()
assert.equal(v.searchChannel(),'facebook')
const before=sent
location.search=''
await v.rememberSearchVisit('')
assert.equal(sent,before)
assert.equal(v.searchChannel(),'facebook')
let scripts=[]
globalThis.window={}
globalThis.localStorage=sessionStorage
document.head={appendChild:s=>scripts.push(s)}
document.createElement=()=>({})
document.title='MyZenBeads'
const web=await import(webURL)
web.setAnalyticsPermission(false,true)
web.trackPage()
assert.equal(scripts.length,0)
location.search='?email=private&utm_source=fb&utm_medium=social&utm_campaign=mzb-japan'
web.setAnalyticsPermission(true,true)
web.trackPage()
web.trackPage()
assert.equal(scripts.length,1)
assert(scripts[0].src.endsWith(measurementId))
const events=name=>window.dataLayer.filter(a=>a[0]==='event'&&a[1]===name)
const commands=name=>window.dataLayer.filter(a=>a[0]===name)
assert.equal(commands('config').length,1)
assert.equal(commands('config')[0][2].send_page_view,true)
assert.equal(events('page_view').length,0)
assert(commands('set')[0][1].page_location.includes('utm_source=facebook'))
for(const data of [{success:false,reference:1},{success:true},{success:true,reference:0}])web.trackSavedLead(data,'regional')
assert.equal(events('generate_lead').length,0)
const saved={success:true,reference:123456789,email:'private',message:'private'}
web.trackSavedLead(saved,'regional')
web.trackSavedLead(saved,'regional')
assert.equal(events('generate_lead').length,1)
assert.equal(events('generate_lead')[0][2].inquiry_type,'regional')
web.trackContact({isTrusted:true,target:{closest:()=>({hostname:'wa.me',href:'https://wa.me/private'})}})
assert.equal(events('contact_click').length,1)
let titleChanged
globalThis.MutationObserver=class {
  constructor(callback){titleChanged=callback}
  observe(){}
  disconnect(){}
}
location.pathname='/ja/guides/restaurant-lanterns'
web.trackWhenReady()
assert.equal(events('page_view').length,0)
document.title='Lantern sizes'
titleChanged()
assert.equal(events('page_view')[0][2].page_title,'Lantern sizes')
assert.equal(events('page_view').length,1)
assert.equal(events('page_view')[0][2].site_language,'ja')
assert.equal(commands('config').length,1)
assert.equal(commands('set').at(-1)[1].page_title,'Lantern sizes')
assert.equal(commands('consent').length,1)
assert(!/private|123456789/.test(JSON.stringify(window.dataLayer)))
location.pathname='/admin/inquiries'
web.trackPage()
web.trackSavedLead({success:true,reference:2},'admin')
assert.equal(events('page_view').length,1)
web.setAnalyticsPermission(false,true)
location.pathname='/en'
web.trackSavedLead({success:true,reference:3},'contact')
assert.equal(events('generate_lead').length,1)
assert.equal(web.consentChoice(),'no')
assert.equal(window['ga-disable-'+measurementId],true)
web.setAnalyticsPermission(true,true)
web.trackPage()
assert.equal(commands('config').length,1)
assert.equal(scripts.length,1)
assert.equal(commands('consent').at(-1)[2].analytics_storage,'granted')
assert.equal(events('page_view').length,2)
console.log('Passed consent, no PII, channel attribution, route exclusions, clicks and deduplicated saved leads')
