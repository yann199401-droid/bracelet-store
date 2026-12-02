const catalogPath = '/images/collections/catalog-clean'

function item(id, count, zh, en, detailsZh, detailsEn) {
  return {
    id,
    name: { zh, en },
    details: { zh: detailsZh, en: detailsEn },
    images: Array.from({ length: count }, (_, index) =>
      `${catalogPath}/${id}-${String(index + 1).padStart(2, '0')}.webp`),
  }
}

const lotusTray = item('lotus-tray', 5, '莲纹香盘', 'Lotus-pattern incense tray', [
  '金色不锈钢接灰盘，规格表列有直径 12、14、17 cm，盘高约 1 cm。',
  '图示包括莲花、心经和十二星座款。图案、尺寸与香插搭配可按款咨询。',
], [
  'Gold-tone stainless steel ash tray. Listed diameters are 12, 14 and 17 cm, with an approximate height of 1 cm.',
  'Shown in lotus, Heart Sutra and zodiac designs. Ask about pattern, size and insert combinations.',
])

const buddhaTone = {
  ...item('buddha-tone-bowl', 5, '佛音钵', 'Buddha Tone singing bowl', [
    '资料标注为手工铜钵。敲棒与钵垫的套装配置请询价确认。',
    '1 号尺寸在款式图与规格表中有差异，请询价确认。其余尺寸为手工测量的约值。',
  ], [
    'Listed as a handmade copper bowl. Ask which mallet and cushion are included in your set.',
    'Size 1 differs between the variant photo and the spec sheet. Please confirm by inquiry. Other dimensions are approximate.',
  ]),
  sizes: [['8–8.5', '4.5–5'], ['9.5', '5'], ['11', '5.5'], ['12', '6'], ['13', '7'], ['15.5', '8.5'], ['17.5', '9.5'], ['20', '10']],
}

export const newCollections = [
  {
    id: 'incense-holders',
    href: '/collections/incense-holders',
    image: lotusTray.images[0],
    imageAlt: { zh: '金色莲纹香盘与多孔香插', en: 'Gold-tone lotus incense tray with a multi-hole insert' },
    name: { zh: '香座与香炉', en: 'Incense Holders & Burners' },
    description: {
      zh: '浏览莲纹香盘、黄铜香插、盘香盒与胡桃木线香插，按用香方式、插孔和接灰范围选款。',
      en: 'Explore lotus trays, brass inserts, coil boxes and walnut holders by incense type, hole size and ash-catching area.',
    },
    items: [
      lotusTray,
      item('brass-holder', 3, '黄铜香插', 'Brass incense insert', [
        '水滴款高约 2.2 cm，底部直径约 1.7 cm，插孔约 2.2 mm。',
        '另有多孔样式。可按线香直径询问适配款，并搭配接灰香盘。',
      ], [
        'The drop-shaped insert is approximately 2.2 cm tall with a 1.7 cm base and a 2.2 mm hole.',
        'Multi-hole styles are also shown. Ask about fit for your incense stick and pairing with an ash tray.',
      ]),
      item('coil-box', 3, '复古盘香盒', 'Vintage coil incense box', [
        '带镂空盖，适用于盘香。方款为胡桃木盒，约 9 × 9 × 3 cm。',
        '圆形菊韵款约 11 × 11 × 3.5 cm。尺寸按长 × 宽 × 高标注。',
      ], [
        'A pierced-lid box for coil incense. The square walnut box measures about 9 × 9 × 3 cm.',
        'The round chrysanthemum design measures about 11 × 11 × 3.5 cm. Dimensions are length × width × height.',
      ]),
      item('walnut-holder', 3, '胡桃木线香插', 'Walnut incense stick holder', [
        '长条凹槽沿线香下方承接香灰。礼盒款约 22.5 × 4.5 × 0.9 cm（长 × 宽 × 高）。',
        '可咨询插孔适配和礼盒配置。',
      ], [
        'A long recessed tray catches ash beneath the stick. The gift-box variant is approximately 22.5 × 4.5 × 0.9 cm (length × width × height).',
        'Ask about stick fit and gift-box contents.',
      ]),
    ],
    quote: {
      zh: '请注明款式、常用线香直径或盘香尺寸、数量及收货地区。',
      en: 'Include your preferred style, stick or coil diameter, quantity and shipping destination.',
    },
  },
  {
    id: 'singing-bowls',
    href: '/collections/singing-bowls',
    image: buddhaTone.images[0],
    imageAlt: { zh: '佛音钵与红色钵垫', en: 'Buddha Tone singing bowl on a red cushion' },
    name: { zh: '冥想颂钵', en: 'Meditation Singing Bowls' },
    description: {
      zh: '浏览满月颂钵、佛音钵与黑金纹饰颂钵，比较钵身细节、尺寸与配件。',
      en: 'Explore Full Moon, Buddha Tone and black-and-gold singing bowls by finish, dimensions and accessories.',
    },
    items: [
      item('full-moon-bowl', 4, '满月颂钵', 'Full Moon singing bowl', [
        '钵身可见锤纹，图库包含钵口、内壁和侧面。',
        '口径、重量、材质与配件请按款咨询。',
      ], [
        'The bowl has a hammered finish. The gallery shows its rim, interior and side profile.',
        'Ask about diameter, weight, material and accessories for your preferred bowl.',
      ]),
      buddhaTone,
      item('black-gold-bowl', 5, '黑金纹饰颂钵', 'Black-and-gold patterned singing bowl', [
        '深色钵身搭配金色纹饰。图库包含外壁、钵内细节和敲棒搭配。',
        '口径、重量、材质、产地与配件配置请按款咨询。',
      ], [
        'A dark bowl with gold-tone decoration. The gallery shows the exterior, interior and a mallet pairing.',
        'Ask about diameter, weight, material, origin and accessories for your preferred bowl.',
      ]),
    ],
    quote: {
      zh: '请注明款式、偏好的口径和音色、采购数量及收货地区。敲棒和钵垫可一并咨询。',
      en: 'Include your preferred style, diameter and sound, quantity and shipping destination. Ask about mallets and cushions as needed.',
    },
  },
]
