export const LANTERN_MINIMUM_QUANTITY = 200
export const LANTERN_LEAD_TIME = '15–20'
export const LONG_LANTERN_SIZES = [
  { model: 6, diameter: 15, height: 26 },
  { model: 8, diameter: 20, height: 35 },
  { model: 10, diameter: 25, height: 45 },
  { model: 12, diameter: 30, height: 55 },
  { model: 14, diameter: 35, height: 65 },
  { model: 16, diameter: 40, height: 80 },
]

export function lanternSizeLabel({ model, diameter, height }, english) {
  return `${english ? `Model ${model}` : `${model} 寸`} · Ø${diameter} × ${height} cm`
}

export const LANTERN_MATERIALS = {
  zh: ['轻盈坊', 'PVC 防水布', '油脂'],
  en: ['Qingyingfang (轻盈坊)', 'waterproof PVC fabric', 'Youzhi (油脂)'],
}
