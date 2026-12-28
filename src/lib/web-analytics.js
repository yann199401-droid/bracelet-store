import { searchChannel } from './search-visit'

// Only use the dedicated storefront stream. Never inherit a tag from another project.
import { measurementId } from './analytics-config.mjs'
export const consentKey='mzb-ga-consent-v1'
const submitted=new Set()
let enabled=false
let configured=false
let granted=false
let previous=''
let previousTitle=''
const productionHost='myzenbeads.com'
const allowedForms=['contact','regional','standard-lantern','lantern','bracelet','catalog','shipping','incense_sample','incense_wholesale','practice']

export function storefrontPathname(path) {
  return /^\/(?:en|th|ja|ko|fr|de|zh-hant|about|archive|blog|collections|guide|guides|ordering|practice|product-reference|products|samples|shipping-quote|wholesale)(?:\/[a-z0-9-]+)*\/?$/.test(path)
}

export function analyticsAvailable() {
  return location.hostname===productionHost && /^G-[A-Z0-9]+$/.test(measurementId)
}
export function consentChoice(){
  try {return localStorage.getItem(consentKey)} catch {return null}
}

function tag(){
  window.dataLayer=window.dataLayer||[]
  window.dataLayer.push(arguments)
}

export function setAnalyticsPermission(allow,save=false){
  if(save)try {localStorage.setItem(consentKey,allow?'yes':'no')} catch {}
  enabled=allow && analyticsAvailable() && storefrontPathname(location.pathname)
  window['ga-disable-'+measurementId]=!enabled
  if(!enabled) {
    previous=''
    previousTitle=''
    if(granted)tag('consent','update',{analytics_storage:'denied'})
    granted=false
    if(save && !allow){
      for(const name of ['_ga','_ga_'+measurementId.slice(2)]){
        for(const suffix of ['', '; Domain='+productionHost])
          document.cookie=name+'=; Max-Age=0; Path=/; SameSite=Lax'+suffix
      }
    }
  }
}

function language(){
  return location.pathname.match(/^\/(ja|ko|th|de|fr|zh-hant)\b/)?.[1]||'en'
}

function pageInfo(){
  const page=new URL(location.pathname,location.origin)
  const params=new URLSearchParams(location.search)
  // No free-form URL parameters, hashes, search terms, click IDs or referral paths.
  const source=searchChannel()
  const sources={'google-referral':'google', 'google-ads':'google', 'meta-ads':'meta',
    facebook:'facebook',instagram:'instagram','chatgpt.com':'chatgpt.com',bing:'bing',
    naver:'naver',yahoo:'yahoo',whatsapp:'whatsapp',email:'email',outreach:'outreach',linkedin:'linkedin',
    pinterest:'pinterest','ai-other':'ai','other-referral':'other'}
  const tagged=params.has('utm_source')||params.has('utm_medium')||source==='google-ads'
  if(tagged&&sources[source]) {
    const medium=(params.get('utm_medium')||'').toLowerCase()
    const fallback=({'google-ads':'cpc','meta-ads':'paid_social',email:'email',outreach:'email','google-referral':'organic'})[source]||'referral'
    page.searchParams.set('utm_source',sources[source])
    page.searchParams.set('utm_medium',['cpc','ppc','organic','social','paid_social','email','referral','display'].includes(medium)?medium:fallback)
    const campaign=params.get('utm_campaign')||''
    if(/^mzb-[a-z][a-z0-9-]{1,48}$/.test(campaign)&&!/[0-9]{7}/.test(campaign))page.searchParams.set('utm_campaign',campaign)
  }
  let referrer=''
  try {
    const origin=new URL(document.referrer).origin
    if(origin!==location.origin&&origin.startsWith('https://'))referrer=origin+'/'
  }catch{}
  return {page_location:page.href,page_referrer:previous||referrer,page_title:document.title,
    lead_channel:source||'unknown',site_language:language()}
}

// The App Router can commit the new pathname before it replaces <title>.
// Wait only when a different page would inherit the previous title.
export function trackWhenReady(){
  if(!enabled)return
  const path=location.pathname
  if(!previous||new URL(previous).pathname===path||document.title!==previousTitle){
    trackPage()
    return
  }
  const observer=new MutationObserver(()=>{
    if(document.title && document.title!==previousTitle)finish()
  })
  function cancel(){
    clearTimeout(timer)
    observer.disconnect()
  }
  function finish(){
    cancel()
    if(path===location.pathname)trackPage()
  }
  const timer=setTimeout(finish,1800)
  observer.observe(document.head,{childList:true,subtree:true,characterData:true})
  return cancel
}

export function trackPage(){
  if(!enabled||!storefrontPathname(location.pathname))return
  try {
    const info=pageInfo()
    if(previous===info.page_location)return
    // Initialize once per document. A client-side navigation only changes
    // the event context and must never initialize another page measurement.
    if(!configured){
      tag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'})
      tag('js',new Date())
      tag('set',info)
      // The Google tag owns the initial view. Do not also enqueue a manual
      // page_view on first load. Context above includes only the cleaned URL.
      tag('config',measurementId,{send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false})
      const script=document.createElement('script')
      script.async=true
      script.referrerPolicy='origin'
      script.src='https://www.googletagmanager.com/gtag/js?id='+measurementId
      document.head.appendChild(script)
      configured=true
    }else{
      if(!granted)tag('consent','update',{analytics_storage:'granted'})
      tag('set',info)
      tag('event','page_view',{...info,send_to:measurementId})
    }
    granted=true
    previous=info.page_location
    previousTitle=info.page_title
  }catch{ /* Analytics must never interfere with navigation or form submission. */ }
}

export function trackSavedLead(result,kind){
  try {
    if(!enabled||!configured||!storefrontPathname(location.pathname)||result?.success!==true||
      !Number.isSafeInteger(result.reference)||result.reference<1||submitted.has(result.reference))return
    submitted.add(result.reference)
    tag('event','generate_lead',{send_to:measurementId,site_language:language(),lead_channel:searchChannel()||'unknown',
      inquiry_type:allowedForms.includes(kind)?kind:'contact'})
  }catch{}
}

export function trackContact(event){
  if(!enabled||!configured||!storefrontPathname(location.pathname)||!event.isTrusted)return
  try{
    const anchor=event.target.closest('a[href]')
    if(!anchor)return
    const method=anchor.protocol==='mailto:'?'email':anchor.hostname==='wa.me'?'whatsapp':''
    if(method)tag('event','contact_click',{send_to:measurementId,site_language:language(),contact_method:method,lead_channel:searchChannel()||'unknown'})
  }catch{}
}
