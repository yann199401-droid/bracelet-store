import SearchVisit from '@/components/layout/SearchVisit'
import './globals.css'
import StructuredData from '@/components/ui/StructuredData'
import { siteUrl, siteOrigin } from '@/lib/seo'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContentShell from '@/components/layout/ContentShell'
import BackToTop from '@/components/layout/BackToTop'
import ContactWidget from '@/components/layout/ContactWidget'
import SiteGuard from '@/components/layout/SiteGuard'
import { CartProvider } from '@/lib/CartContext'
import { AuthProvider } from '@/lib/AuthContext'
import { ToastProvider } from '@/lib/ToastContext'
import { I18nProvider } from '@/lib/I18nContext'
import { SidebarProvider } from '@/lib/SidebarContext'
import { getLocale, getPageLanguage } from '@/lib/i18n-server'

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: 'MyZenBeads | Objects for Daily Practice',
    template: '%s | MyZenBeads',
  },
  description: 'Browse bead bracelets, incense holders, singing bowls and decorative lanterns. Compare specifications and request a quote.',
  authors: [{ name: 'MyZenBeads' }],
  openGraph: {
    siteName: 'MyZenBeads',
    type: 'website',
    images: [{ url: '/images/banners/hero-bracelet.jpg', width: 1920, height: 1280 }],
  },
  twitter: { card: 'summary_large_image', images: ['/images/banners/hero-bracelet.jpg'] },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
}

export default function RootLayout({ children }) {
  const locale = getLocale()
  const regional = ['ja', 'ko', 'de', 'fr'].includes(getPageLanguage())

  return (
    <html lang={getPageLanguage() || 'en'}>
      <body className="min-h-screen bg-chinese-ink text-gray-200">
        <StructuredData data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          '@id': siteUrl('/#organization'),
          name: 'MyZenBeads',
          url: siteUrl('/en'),
        }} />
        <I18nProvider initialLocale={locale}>
          <ToastProvider>
            <AuthProvider>
              <CartProvider>
                <SidebarProvider>
                  <SiteGuard>
                    {regional ? <main>{children}</main> : <>
                    <Navbar language={getPageLanguage()} />
                    <ContentShell>
                      <main className="flex-1 motion-safe:animate-fadeIn">
                        {children}
                      </main>
                      <Footer language={getPageLanguage()} />
                    </ContentShell>
                    </>}
                    <SearchVisit />
                  </SiteGuard>
                  {!regional && <BackToTop />}
                  {!regional && <ContactWidget language={getPageLanguage()} />}
                </SidebarProvider>
              </CartProvider>
            </AuthProvider>
          </ToastProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
