// The LN design collection has a separate minimum and lead time.
export const standardMinimum = 10
export const standardDispatchLimit = 200
export const standardDispatchDays = '20–25'
export function standardDispatch(quantity) {
  if (!Number.isSafeInteger(quantity) || quantity < standardMinimum) return 'belowMinimum'
  return quantity <= standardDispatchLimit ? 'standard' : 'contact'
}
export function verifyStandardLine(products, line, customCrest=false) {
  const product = products.find(p=>p.code===line.code)
  if (!product) throw Error('Unknown series')
  const variant = product.variants.find(v=>v.sku===line.sku)
  if (!variant || line.quantity < variant.minimumQuantity || standardDispatch(line.quantity)==='belowMinimum') throw Error('Invalid quantity or SKU')
  if (customCrest) {
    if (product.code!=='LPC' || line.pattern) throw Error('Invalid custom artwork request')
  } else if (product.patternOptions?.length ? !product.patternOptions.some(o=>o.code===line.pattern) : !!line.pattern) throw Error('Invalid pattern')
  if (product.stockColors?.length ? !product.stockColors.includes(line.color) : !!line.color) throw Error('Invalid colour')
  return {code:product.code,sku:variant.sku,size:variant.size,pattern:line.pattern||'',color:line.color||'',quantity:line.quantity}
}
