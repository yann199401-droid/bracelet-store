import { thaiProducts } from './th-products'
import { records } from './product-reference'
import { LANTERN_MINIMUM_QUANTITY, LANTERN_LEAD_TIME } from './lantern-specs'

export const sections = [
  ['beads', '/collections/timing', 'ブレスレット・ロングビーズ', '구슬 팔찌와 긴 구슬줄',
    'ブレスレットは手首の実寸に合わせてお作りします。数珠としてお使いの場合は、珠の数や並びを事前にお問い合わせください。素材の表記は仕入れ先の資料に基づきます。',
    '팔찌는 손목 둘레에 맞춰 제작합니다. 기도할 때 쓰실 분은 구슬 수와 배열을 먼저 문의해 주세요. 소재는 공급업체 자료를 기준으로 안내합니다.'],
  ['incense', '/collections/incense-holders', '香立て・香皿', '향꽂이와 향받침',
    'お線香は差し込む部分の太さと全長を、渦巻き香は外径と厚みをお知らせください。斜めに挿す場合は、灰が香皿に収まるかもご確認ください。',
    '선향은 꽂는 부분의 굵기와 전체 길이를, 코일향은 바깥지름과 두께를 알려 주세요. 향을 비스듬히 꽂을 때는 재가 떨어질 자리까지 고려해 받침을 고르세요.'],
  ['singing-bowls', '/collections/singing-bowls', 'シンギングボウル', '명상용 싱잉볼',
    '置き場所に合わせて口径と高さをお選びください。重さや音色、マレットと台座の有無は、ご希望の品ごとに確認いたします。',
    '놓을 자리에 맞춰 입구 지름과 높이를 골라 보세요. 무게와 소리의 특징, 말렛과 받침의 포함 여부는 제품별로 확인해 드립니다.'],
  ['restaurant-lanterns', '/products/lanterns', '店舗用提灯・まとめ注文', '매장용 장식등 대량 주문',
    `${LANTERN_MINIMUM_QUANTITY}個から承ります。納期の目安は${LANTERN_LEAD_TIME}日です。配送日数と送料は別途ご案内します。照明器具はお届け先の電源仕様に合わせてご用意します。`,
    `최소 주문 수량은 ${LANTERN_MINIMUM_QUANTITY}개이며 납기는 약 ${LANTERN_LEAD_TIME}일입니다. 배송 기간과 운임은 별도로 안내합니다. 조명 부속품은 배송 국가의 전기 규격에 맞춰 준비합니다.`],
]

const names = {
  'light-brown-wood-mala': ['木目のロングビーズ・淡い茶色', '밝은 갈색 나뭇결 긴 구슬줄'],
  'dark-brown-wood-mala': ['木目のロングビーズ・こげ茶', '짙은 갈색 나뭇결 긴 구슬줄'],
  'black-bead-mala': ['黒い丸珠のロングタイプ', '윤기 나는 검은색 긴 구슬줄'],
  'multicolor-bead-bracelet': ['彩り珠のブレスレット', '여러 색을 섞은 구슬 팔찌'],
  'multicolor-bead-mala': ['彩り珠の多連ブレスレット', '여러 번 감는 구슬 팔찌'],
  'red-sandalwood-bracelet-10mm': ['紫檀のブレスレット・金星入り', '금빛 무늬 자단 팔찌'],
  'red-sandalwood-tassel-10mm': ['紫檀のブレスレット・房付き', '술 장식 자단 팔찌'],
  'orange-wood-mala': ['木目のロングビーズ・赤茶色', '적갈색 나뭇결 긴 구슬줄'],
  'green-bead-pendant-bracelet': ['緑檀のブレスレット・ひょうたん飾り', '박 장식 녹단 팔찌'],
  'green-bead-mala': ['緑の木目調の珠・ロングタイプ', '녹색 나뭇결 긴 구슬줄'],
  'lotus-tray': ['蓮柄の香皿', '연꽃무늬 향받침', '金色のステンレス製。直径12・14・17cm、高さ約1cm。香立ての付属についてはお問い合わせください。', '금색 스테인리스 소재로 지름은 12·14·17cm, 높이는 약 1cm입니다. 향꽂이 포함 여부는 문의해 주세요.'],
  'brass-holder': ['真鍮の香立て', '황동 향꽂이', 'しずく形は高さ約2.2cm、底面の直径約1.7cm、穴径約2.2mmです。', '물방울 모양 제품은 높이 약 2.2cm, 밑면 지름 약 1.7cm, 구멍 지름 약 2.2mm입니다.'],
  'coil-box': ['透かし蓋付きの渦巻き香用香炉', '투각 뚜껑이 있는 코일향 향로', 'クルミ材の角形は約9×9×3cm、菊柄の丸形は約11×11×3.5cm。いずれも外寸です。', '호두나무 사각형은 약 9×9×3cm, 국화무늬 원형은 약 11×11×3.5cm입니다. 모두 외부 치수입니다.'],
  'walnut-holder': ['クルミ材の香立て・灰受け付き', '재받이가 있는 호두나무 향꽂이', 'お線香の下に灰受けの溝があります。ギフト箱入りのタイプは約22.5×4.5×0.9cmです。', '선향 아래로 재를 받는 홈이 있습니다. 선물 상자에 담긴 제품의 크기는 약 22.5×4.5×0.9cm입니다.'],
  'buddha-tone-bowl': ['シンギングボウル「仏音」', '불음 싱잉볼', '仕入れ先の資料では銅製で、全8サイズです。1番は資料によって寸法が異なるため、ご注文前に実寸をご確認ください。', '공급업체 자료에 따르면 구리 소재로 크기는 8가지입니다. 1호는 자료마다 치수가 달라 주문 전에 실측값을 확인해 주세요.'],
  'full-moon-bowl': ['フルムーン・シンギングボウル', '풀문 싱잉볼', '表面に槌目のあるタイプです。材質や口径はお問い合わせください。', '표면에 망치로 두드린 자국이 남아 있는 제품입니다. 소재와 입구 지름은 문의해 주세요.'],
  'black-gold-bowl': ['黒地に金色の模様のシンギングボウル', '금빛 문양의 검은 싱잉볼', '黒地に金色の模様をあしらった一品。写真のマレットは組み合わせの一例です。', '검은 바탕에 금빛 문양을 더했습니다. 사진 속 말렛은 연출 예시입니다.'],
  bamboo: ['竹柄の長提灯', '대나무 무늬 장식등'],
  'plum-blossom': ['梅柄の長提灯', '매화 무늬 장식등'],
  'ivory-round': ['生成りの丸提灯・無地', '아이보리색 원형 장식등'],
  'red-floral-round': ['赤い花紋の丸提灯', '붉은 꽃무늬 원형 장식등'],
  'red-swirl': ['赤い渦巻き柄の長提灯', '붉은 소용돌이 무늬 장식등'],
  'pink-kimono': ['着物姿の絵提灯・桃色', '기모노 인물화 장식등 · 분홍색'],
  'green-kimono': ['着物姿の絵提灯・緑', '기모노 인물화 장식등 · 녹색'],
  'yellow-kimono': ['着物姿の絵提灯・黄色', '기모노 인물화 장식등 · 노란색'],
  'red-plum-crest': ['赤い梅紋の長提灯', '붉은 매화 문양 장식등'],
  'ramen-round': ['ラーメンの丸提灯', '라멘 그림 원형 장식등'],
  sushi: ['寿司の絵提灯', '초밥 그림 장식등'],
  daruma: ['赤だるまの絵提灯', '붉은 달마 그림 장식등'],
  'korean-lettering': ['ハングル入りの提灯・赤白青', '한글이 들어간 삼색 장식등'],
}

export function regionalItems(language) {
  if (language === 'th') return thaiProducts
  const ja = language === 'ja'
  return records.map(record => {
    const { key, group, sku, images, href, shape } = record
    const copy = names[key]
    let note = copy?.[ja ? 2 : 3]
    if (group === 'beads') {
      const size = record.specs[0]?.[1]
      note = size ? (ja ? '珠径' + size.replace('19 beads','19珠') : '구슬 지름 ' + size.replace('19 beads','19알'))
        : (ja ? '素材や珠径はお問い合わせください。' : '소재와 구슬 지름은 문의해 주세요.')
    }
    return { key, group, sku, images, href, shape, name: copy?.[ja ? 0 : 1], note }
  }).filter(item => item.name)
}

export function regionalInquiry(body) {
  if (!['th', 'ja', 'ko'].includes(body.locale)) return null
  const note = typeof body.message === 'string' ? body.message.trim().slice(0,2000) : ''
  if (!body.item) return note ? { subject: 'Inquiry · ' + body.locale, message: note } : null
  const item = regionalItems(body.locale).find(i => i.key === body.item)
  if (!item) return null
  const count = Number(body.quantity)
  const destination = typeof body.country === 'string' ? body.country.replace(/[\r\n]/g, ' ').trim().slice(0,100) : ''
  const minimum = item.group === 'restaurant-lanterns' ? LANTERN_MINIMUM_QUANTITY : 1
  if (!destination || !Number.isInteger(count) || count < minimum || count > 100000) return null
  const line = (v, limit) => typeof v === 'string' ? v.replace(/[\r\n]/g, ' ').trim().slice(0,limit) : ''
  const diameter = line(body.diameter,60)
  const postal = line(body.postalCode,20)
  const preferences = body.locale === 'ko' && item.key === 'full-moon-bowl' ? [
    diameter && 'Requested diameter: ' + diameter,
    postal && 'Postal code: ' + postal,
    body.recording === 'yes' && 'Audio recording requested',
  ] : []
  const source = '/' + body.locale + '/items/' + item.key
  return {
    subject: ['Product inquiry', body.locale, item.sku || item.key, item.name].join(' · '),
    message: ['Source: ' + source, 'Quantity: ' + count, 'Delivery: ' + destination, ...preferences, note].filter(Boolean).join('\n'),
    receipt: { items: [{ name: item.name, count }], destination },
  }
}
