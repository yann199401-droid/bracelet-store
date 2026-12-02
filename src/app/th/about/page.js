import { storefrontAlternates } from '@/lib/storefront-paths'

export { default } from '@/app/about/page'

export const metadata = {
  title: 'ขอใบเสนอราคา',
  description: 'สอบถามราคา ขนาด และการจัดส่งสำหรับที่วางธูปและชามเสียง',
  alternates: { canonical: '/th/about', languages: storefrontAlternates('/about') },
}
