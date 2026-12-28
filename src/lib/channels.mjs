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
  email:'邮件',
  'other-referral':'其他引荐',
  direct:'直接访问或来源未知',
}
export const channels = Object.keys(channelLabels)

export function channelFrom(params,referrer,origin) {
  const tag=(params.get('utm_source')||'').trim().toLowerCase()
  const medium=(params.get('utm_medium')||'').trim().toLowerCase()
  if(['gclid','gbraid','wbraid'].some(k=>params.has(k)))return 'google-ads'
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
  if(matches('facebook','fb','facebook.com','fb.com','messenger.com','meta'))return paid?'meta-ads':'facebook'
  if(matches('ig','instagram','instagram.com'))return paid?'meta-ads':'instagram'
  if(matches('google')||/^(?:(?:www|m)\.)?google\.(?:com|co\.[a-z]{2}|com\.[a-z]{2}|[a-z]{2})$/.test(source))return paid?'google-ads':'google-referral'
  if(matches('bing','bing.com'))return 'bing'
  if(matches('naver','naver.com'))return 'naver'
  if(matches('yahoo','yahoo.com','yahoo.co.jp'))return 'yahoo'
  if(matches('perplexity','perplexity.ai','gemini','gemini.google.com','claude.ai','copilot.microsoft.com'))return 'ai-other'
  if(matches('linkedin','linkedin.com','lnkd.in'))return 'linkedin'
  if(matches('pinterest','pinterest.com','pin.it'))return 'pinterest'
  if(matches('whatsapp','whatsapp.com','wa.me'))return 'whatsapp'
  if(matches('mail.google.com','outlook.live.com'))return 'email'
  return source||medium?'other-referral':''
}
