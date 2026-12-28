export const styles = [
  ['brass-holder','Brass incense insert','Drop-shaped model · approx. 2.2 mm opening. Measure the stick base before ordering.'],
  ['walnut-holder','Walnut stick holder','Gift-box model · approx. 22.5 × 4.5 × 0.9 cm. Check the reach of an angled stick.'],
  ['lotus-tray','Lotus incense tray','Gold-tone stainless steel · 12, 14 or 17 cm across. Ask about a matching insert separately.'],
]
export function whatsapp(message) {
  return 'https://wa.me/8618532168338?text='+encodeURIComponent(message)
}
export function sampleFields(body) {
  const singleLine = (value,max) => typeof value === 'string' ? value.trim().replace(/[\r\n]+/g,' ').slice(0,max) : ''
  const city = singleLine(body.city,100)
  const postal = singleLine(body.postalCode,20)
  const country = singleLine(body.country,100)
  const sample = body.intent==='sample'
  if (!country || (!sample && body.intent!=='wholesale') || !Array.isArray(body.items) ||
      !body.items.length || body.items.length>styles.length || new Set(body.items.map(i=>i?.id)).size!==body.items.length) return null
  const items = []
  for(const line of body.items) {
    const style = styles.find(s=>s[0]===line?.id)
    if(!style || !Number.isInteger(line.count) || line.count<1 || line.count>100000) return null
    items.push({name:style[1],count:line.count})
  }
  return {
    receipt:{items,destination:country},
    subject:sample?'Incense accessories · sample request':'Incense accessories · wholesale quote',
    message:['Source page: '+(body.source==='/wholesale/incense-holders' ? body.source : '/samples'),'Destination: '+country,
      city && 'City / state: '+city, postal && 'Postal code: '+postal, ...items.map(i=>i.name+' × '+i.count),
      typeof body.message==='string' ? body.message.trim().slice(0,1500) : ''].filter(Boolean).join('\n'),
  }
}
