import { homePaths } from '@/lib/storefront-paths'
import HomePage from '../page'

export const metadata = {
  title: 'Buddhist Beads, Incense Holders & Singing Bowls',
  description: 'Explore bead bracelets, incense holders and singing bowls for daily practice, plus lanterns for shops and interiors.',
  openGraph: {
    url: '/en', type: 'website', siteName: 'MyZenBeads',
    title: 'Buddhist Beads, Incense Holders & Singing Bowls',
    images: ['/images/banners/hero-bracelet.jpg'],
  },
  alternates: { canonical: '/en', languages: homePaths },
}

export default HomePage
