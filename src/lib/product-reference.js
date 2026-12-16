import bracelets from '@/app/collections/timing/catalog.json'
import lanterns from '@/app/products/lanterns/catalog.json'
import { catalogDetails } from './catalog-details'
import { LANTERN_MINIMUM_QUANTITY, LANTERN_LEAD_TIME, LONG_LANTERN_SIZES, LANTERN_MATERIALS } from './lantern-specs'
import { siteUrl } from './seo'

export const records = [
  ...bracelets.map(item => ({
    group: 'beads', key: item.id, name: item.name.en, images: [item.image],
    href: '/archive?code=' + encodeURIComponent(item.id),
    description: item.material.en,
    specs: item.spec ? [['Listed size', item.spec.replace('、', ' · ').replace(' 颗', ' beads')]] : [],
  })),
  ...catalogDetails.map(({ guide, item, href, title, intro, specs, note }) => ({
    group: guide, key: item.id, name: title, images: item.images, href,
    description: intro, note,
    specs: [...specs, ...(item.sizes || []).map(([diameter, height], i) =>
      ['Size ' + (i + 1) + ' · rim diameter × height', diameter + ' × ' + height + ' cm' + (i === 0 ? ' (conflicting references, confirm before ordering)' : '')])],
  })),
  ...lanterns.map(item => ({
    group: 'restaurant-lanterns', key: item.slug, name: item.name.en,
    href: '/products/lanterns/' + item.slug, images: [item.image], sku: item.code, shape: item.shape,
    description: item.description.en,
    specs: [
      ['Minimum order', LANTERN_MINIMUM_QUANTITY + ' pieces'],
      ['Lead time', LANTERN_LEAD_TIME + ' days'],
      ['Material options', LANTERN_MATERIALS.en.join(', ')],
      ...(item.shape === 'round' ? [['Round dimensions', 'Confirm by design code']] :
        LONG_LANTERN_SIZES.map(s => ['Model ' + s.model + ' · diameter × height', s.diameter + ' × ' + s.height + ' cm'])),
    ],
  })),
]

export function productData(group, key) {
  const record = records.find(r => r.group === group && r.key === key)
  if (!record) return null
  const url = siteUrl(record.href)
  return {
    '@context': 'https://schema.org', '@type': 'Product', '@id': url + '#product',
    url, name: record.name, sku: record.sku,
    description: [record.description, record.note].filter(Boolean).join(' '),
    image: record.images.map(siteUrl),
    additionalProperty: record.specs.length ? record.specs.map(([name, value]) =>
      ({ '@type': 'PropertyValue', name, value })) : undefined,
  }
}
