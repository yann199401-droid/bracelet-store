import { traditional } from './traditional'
import { thaiCollections } from './th-collections'
import { catalogDetails } from './catalog-details'
import { buyingGuidePath, buyingGuides } from './buying-guides'
import { newCollections } from './new-collections'
import { storefrontAlternates, storefrontPath } from './storefront-paths'

const languages = ['en', 'zh-Hant', 'th']

export function getInquirySource(value) {
  if (typeof value !== 'string') return ''
  const knownPaths = [
    '/wholesale', '/wholesale/temples', '/wholesale/meditation-centers', '/wholesale/yoga-studios', '/wholesale/restaurants', '/wholesale/practice-supplies', '/blog/topics/incense', '/blog/topics/singing-bowls',
    ...catalogDetails.map(({ href }) => href),
    ...buyingGuides.map(({ slug }) => buyingGuidePath(slug)),
    ...newCollections.flatMap(({ href }) => Object.values(storefrontAlternates(href))),
    '/en/guides/incense-holders', '/zh-hant/guides/incense-holders', '/th/guides/incense-holders',
  ]
  return knownPaths.includes(value) ? value : ''
}

export function catalogQuotePath({ language, collection, item, source }) {
  const params = new URLSearchParams({ collection })
  if (item) params.set('item', item)
  if (getInquirySource(source)) params.set('from', source)
  return storefrontPath(`/about?${params}#contact`, language)
}

export function catalogInquiryFields(body) {
  const collection = newCollections.find(({ id }) => id === body.collection)
  const item = collection?.items.find(({ id }) => id === body.item)
  const quantity = Number(body.quantity)
  const delivery = cleanField(body.country, 100)
  const language = languages.includes(body.locale) ? body.locale : ''
  if (!collection || (body.item && !item) || !Number.isInteger(quantity) || quantity < 1 || quantity > 100000 || !delivery || !language) return null
  const dimensions = cleanField(body.dimensions, 150)
  const source = getInquirySource(body.source)
  return {
    receipt: {
      items: [{
        name: language === 'th'
          ? (item ? thaiCollections[collection.id].items[item.id].name : thaiCollections[collection.id].name)
          : traditional((item || collection).name[language === 'en' ? 'en' : 'zh'], language),
        count: quantity,
      }],
      destination: delivery,
    },
    subject: ['Product inquiry', collection.name.en, item?.name.en].filter(Boolean).join(' · '),
    message: [
      `Collection: ${collection.id}`,
      item && `Style: ${item.id}`,
      `Quantity: ${quantity}`,
      `Delivery country or region: ${delivery}`,
      dimensions && `Preferred size: ${dimensions}`,
      `Page language: ${language}`,
      source && `Source page: ${source}`,
      typeof body.message === 'string' && body.message.trim().slice(0, 2400),
    ].filter(Boolean).join('\n'),
  }
}

function cleanField(value, limit) {
  return typeof value === 'string' ? value.replace(/[\r\n]+/g, ' ').trim().slice(0, limit) : ''
}
