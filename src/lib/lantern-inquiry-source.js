import { flowerGuidePath, lanternCatalogPath, lanternGuidePath, lanternOrderSheetPath } from './seo'

const sourceLabels = {
  [flowerGuidePath]: 'Japanese flower lantern guide',
  '/wholesale/restaurants': 'Restaurant buyer page',
  '/blog/topics/restaurant-lanterns': 'Restaurant lantern topic',
  '/wholesale': 'Wholesale landing page',
  [lanternOrderSheetPath]: 'Lantern bulk order sheet',
  outreach: 'Customer outreach',
  [lanternCatalogPath]: 'Lantern catalog',
  [lanternGuidePath]: 'Restaurant lantern guide',
  '/guides/buying/restaurant-lanterns': 'Bulk-order checklist',
}

export function lanternInquirySource(value) {
  return typeof value === 'string' && Object.hasOwn(sourceLabels, value) ? value : ''
}

export function lanternInquirySourceLabel(value) {
  return sourceLabels[lanternInquirySource(value)] || 'Direct product page or untagged link'
}

export function lanternSourceLink(path, source) {
  const known = lanternInquirySource(source)
  if (!known) return path
  const params = new URLSearchParams({ from: known })
  return `${path}${path.includes('?') ? '&' : '?'}${params}`
}
