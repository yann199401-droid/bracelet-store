export const siteOrigin = 'https://myzenbeads.com'
export const lanternCatalogPath = '/products/lanterns'
export const lanternGuidePath = '/guides/restaurant-lanterns'

export function siteUrl(path) {
  return new URL(path, siteOrigin).href
}
