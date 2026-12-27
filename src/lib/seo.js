export const siteOrigin = 'https://myzenbeads.com'
export const lanternCatalogPath = '/products/lanterns'
export const lanternOrderSheetPath = '/products/lanterns/bulk-order-sheet'
export const flowerGuidePath = '/guides/japanese-flower-lanterns'
export const lanternGuidePath = '/guides/restaurant-lanterns'

export function siteUrl(path) {
  return new URL(path, siteOrigin).href
}
