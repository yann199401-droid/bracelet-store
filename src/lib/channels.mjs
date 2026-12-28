// Shared allowlist: never record raw referral URLs, search queries or UTM values.
export const channelLabels = {
  'google-referral':'Google 引荐',
  'chatgpt.com':'ChatGPT',
  facebook:'Facebook',
  instagram:'Instagram',
  'google-ads':'Google 广告',
  'meta-ads':'Meta 广告',
  bing:'Bing',
  naver:'Naver',
  yahoo:'Yahoo',
  'ai-other':'其他 AI 引荐',
  linkedin:'LinkedIn',
  pinterest:'Pinterest',
  whatsapp:'WhatsApp',
  email:'普通及历史邮件',
  outreach:'海外开发邮件',
  'other-referral':'其他引荐',
  direct:'直接访问或来源未知',
}
export const channels = Object.keys(channelLabels)

export function channelFrom(params,referrer,origin) {
  const tag=(params.get('utm_source')||'').trim().toLowerCase()
  const medium=(params.get('utm_medium')||'').trim().toLowerCase()
  if(['gclid','gbraid','wbraid'].some(k=>params.has(k)))return 'google-ads'
  if(tag==='outreach'&&medium==='email')return 'outreach'
  if(medium==='email'||['email','newsletter','mail','outreach'].includes(tag))return 'email'
  let host=''
  try {
    const ref=new URL(referrer)
    if(ref.origin!==origin && !['myzenbeads.com','www.myzenbeads.com'].includes(ref.hostname))host=ref.hostname
  } catch { /* No referrer */ }
  const source=tag||host
  const matches=(...names)=>names.some(s=>source===s||source.endsWith('.'+s))
  const paid=['paid','paid_social','paid-social','cpc','ppc','cpm','paidsocial'].includes(medium)
  if(matches('chatgpt','chatgpt.com','chat.openai.com'))return 'chatgpt.com'
  if(matches('facebook','fb','facebook.com','fb.com','messenger.com','fb.me','meta'))return paid?'meta-ads':'facebook'
  if(matches('ig','instagram','instagram.com'))return paid?'meta-ads':'instagram'
  if(matches('google')||/^(?:(?:www|m)\.)?google\.(?:com|co\.[a-z]{2}|com\.[a-z]{2}|[a-z]{2})$/.test(source))return paid?'google-ads':'google-referral'
  if(matches('bing','bing.com'))return 'bing'
  if(matches('naver','naver.com'))return 'naver'
  if(matches('mail.yahoo.com'))return 'email'
  if(matches('yahoo','yahoo.com','yahoo.co.jp'))return 'yahoo'
  if(matches('perplexity','perplexity.ai','gemini','gemini.google.com','claude.ai','copilot.microsoft.com'))return 'ai-other'
  if(matches('linkedin','linkedin.com','lnkd.in'))return 'linkedin'
  if(matches('pinterest','pinterest.com','pin.it'))return 'pinterest'
  if(matches('whatsapp','whatsapp.com','wa.me'))return 'whatsapp'
  if(matches('mail.google.com','outlook.live.com','outlook.office.com'))return 'email'
  return source||medium?'other-referral':''
}

// Only coarse, fixed entry labels can be sent or persisted. No raw URLs or buyer IDs.
export const focusChannels=['google-referral','chatgpt.com','facebook','outreach']
export const entryPages=[
  ['incense-samples','英文香具样品','/samples'],
  ['incense-wholesale','英文香具批发','/wholesale/incense-holders'],
  ['de-incense','德国香具批发','/de/grosshandel/raeucherstaebchenhalter'],
  ['fr-incense','法国香具批发','/fr/grossiste/porte-encens'],
  ['ko-bowl','韩国满月颂钵','/ko/items/full-moon-bowl'],
  ['ko-temple','韩国寺院灯笼','/ko/products/lanterns/standard/guides/korean-buddha-birthday-temple-lanterns'],
  ['ja-izakaya','日本居酒屋提灯','/ja/products/lanterns/standard/guides/izakaya-vintage-lanterns-wholesale'],
  ['ja-kamon','日本家纹提灯','/ja/products/lanterns/standard/guides/custom-kamon-lanterns'],
  ['beads','英文手串系列','/en/collections/timing'],
  ['incense-buying','英文香具选购与尺寸表','/guides/buying/incense'],
  ['incense-guide','英文香具指南','/en/guides/incense-holders'],
  ['traditional-incense','繁中香具指南','/zh-hant/guides/incense-holders'],
  ['ja-size','日文提灯指南','/ja/guides/restaurant-lanterns'],
  ['ln-sheet','灯笼批量采购单','/products/lanterns/bulk-order-sheet'],
  ['lanterns','灯笼系列','/products/lanterns'],
  ['wholesale','英文批发总页','/wholesale'],
  ['home','英文首页','/en']
]
export const entryLabels={...Object.fromEntries(entryPages.map(([key,label])=>[key,label])),other:'其他页面',legacy:'尚无入口标记'}
export function entryFor(path){
  return entryPages.find(([, ,url])=>url===path.replace(/\/$/,''))?.[0]||'other'
}
export function validEntry(value){
  return entryPages.some(([key])=>key===value)?value:'other'
}
export function promotionLink(key,source){
  const entry=entryPages.find(([code])=>code===key)
  if(!entry||!['facebook','outreach'].includes(source))return null
  const params=new URLSearchParams({utm_source:source,utm_medium:source==='outreach'?'email':'social',utm_campaign:'mzb-'+key})
  return 'https://myzenbeads.com'+entry[2]+'?'+params
}
