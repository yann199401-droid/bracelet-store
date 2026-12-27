import { standardDispatch, verifyStandardLine } from './standard-lanterns.mjs'
import { langs, productCopy, colorNames, standardPath, sizeText } from './standard-copy.mjs'
const clean=(s,n=120)=>typeof s==='string'?s.replace(/[\r\n]/g,' ').trim().slice(0,n):''
export function standardInquiry(products,body){
  const {locale,lighting}=body
  const country=clean(body.country,100)
  if(!langs.includes(locale)||!country||!['ask','yes','no'].includes(lighting))return null
  let line
  try {line=verifyStandardLine(products,body)} catch {return null}
  const product=products.find(p=>p.code===line.code)
  const size=sizeText(product.variants.find(v=>v.sku===line.sku))
  const name=[productCopy(product.code,locale)[0],line.sku,size,line.pattern,colorNames(locale)[line.color]].filter(Boolean).join(' · ')
  return {
    subject:['Standard lantern',locale,line.sku,line.pattern].filter(Boolean).join(' · '),
    message:['Source: '+standardPath(locale,product.slug),name,'Quantity: '+line.quantity,
      'Dispatch: '+(standardDispatch(line.quantity)==='contact'?'confirm with customer service':'20–25 days, excluding transit'),
      'Delivery: '+country+' '+clean(body.postalCode,24),'Lighting: '+lighting,
      body.arrival && 'Requested arrival: '+clean(body.arrival,20),clean(body.message,1500)].filter(Boolean).join('\n'),
    receipt:{items:[{name,count:line.quantity}],destination:country},
  }
}
