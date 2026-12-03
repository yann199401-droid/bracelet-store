import { newCollections } from './new-collections'

const copy = {
  'lotus-tray': {
    title: 'Lotus-pattern incense ash tray',
    intro: 'A shallow stainless steel tray for catching ash beneath an incense holder. Choose a motif first, then check whether the tray is wide enough for the incense you burn.',
    specs: [['Material', 'Gold-tone stainless steel'], ['Listed diameters', '12, 14 and 17 cm'], ['Approximate height', '1 cm']],
    note: 'For angled sticks, test where the ash will fall with an unlit stick. Confirm the pattern, tray size and whether the insert is included when you request a quote.',
    guide: 'incense',
  },
  'brass-holder': {
    title: 'Brass incense stick insert',
    intro: 'A compact insert that holds a stick above a separate ash tray. The drop-shaped version has one opening, and multi-hole versions are also shown.',
    specs: [['Material', 'Brass'], ['Drop-shaped insert height', 'About 2.2 cm'], ['Drop-shaped insert base diameter', 'About 1.7 cm'], ['Drop-shaped insert hole', 'About 2.2 mm']],
    note: 'Measure the actual end that goes into the hole. The 2.2 mm measurement applies to the drop-shaped version. Ask about fit and the tray pairing before ordering.',
    guide: 'incense',
  },
  'walnut-holder': {
    title: 'Walnut incense stick holder',
    intro: 'A long walnut holder with a recessed channel under the stick. Consider this style if you prefer a holder and ash-catching surface in one piece.',
    specs: [['Material', 'Walnut'], ['Gift-box variant (L × W × H)', 'About 22.5 × 4.5 × 0.9 cm']],
    note: 'The dimensions refer to the gift-box variant shown in the gallery. Tell us the stick diameter and length so we can confirm fit and what comes in the box.',
    guide: 'incense',
  },
  'buddha-tone-bowl': {
    title: 'Buddha Tone singing bowl',
    intro: 'Supplier specifications describe this as a handmade copper bowl. Compare the eight listed sizes before asking about your preferred bowl, mallet and cushion.',
    specs: [['Material in supplier specifications', 'Copper'], ['Number of listed sizes', '8']],
    note: 'Measurements are approximate. The variant photo and specification sheet disagree on size 1. The ranges in the table show the two reported measurements. Ask us to confirm the actual size before ordering.',
    guide: 'singing-bowls',
  },
}

export const catalogDetails = newCollections.flatMap((collection) =>
  collection.items.filter((item) => copy[item.id]).map((item) => ({
    collection,
    item,
    ...copy[item.id],
    href: '/en' + collection.href + '/' + item.id,
  })),
)

export function detailPath(category, id) {
  return catalogDetails.find((entry) => entry.collection.id === category && entry.item.id === id)?.href
}
