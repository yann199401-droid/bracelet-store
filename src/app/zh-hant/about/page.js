import { storefrontAlternates } from '@/lib/storefront-paths'

export { default } from '@/app/about/page'

export const metadata = { title: '詢問報價', description: '告訴我們想詢問的款式、尺寸、數量與收貨地區，確認商品規格、報價及配送安排。', alternates: { canonical: '/zh-hant/about', languages: storefrontAlternates('/about') } }
