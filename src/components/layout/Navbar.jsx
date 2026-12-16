'use client'

import { traditional } from '@/lib/traditional'

import { storefrontLanguageLinks, storefrontPath } from '@/lib/storefront-paths'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useCart } from '@/lib/CartContext'
import { useAuth } from '@/lib/AuthContext'
import { useToast } from '@/lib/ToastContext'
import { useI18n } from '@/lib/I18nContext'
import { useSidebar } from '@/lib/SidebarContext'
import CartDrawer from '@/components/cart/CartDrawer'
import { lanternOrderSheetPath } from '@/lib/seo'
import { databaseProductsPublished } from '@/lib/catalog-visibility'

const navIcons = {
  home: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  catalog: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  practice: (
    <svg aria-hidden="true" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8" strokeWidth={2} />
      <path d="M12 8v4l3 2" strokeWidth={2} strokeLinecap="round" />
    </svg>
  ),
  promotions: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  ),
  contact: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  guides: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
    </svg>
  ),
  forum: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  ),
  incense: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M3 18h18M6 18l2 3h8l2-3M10 18l6-9M17 6c0-2 3-2 3-4" />
    </svg>
  ),
  bowl: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M3 10h18a9 9 0 0 1-18 0Zm4 11h10M16 7l4-4" />
    </svg>
  ),
  lantern: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M12 2v2m-3 0h6m-3 15v3m-3-3h6" />
      <ellipse cx="12" cy="11.5" rx="7" ry="7.5" strokeWidth={2} />
      <ellipse cx="12" cy="11.5" rx="3" ry="7.5" strokeWidth={1.5} />
    </svg>
  ),
}

export default function Navbar({ language }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { totalItems } = useCart()
  const { user, loading, logout } = useAuth()
  const toast = useToast()
  const pathname = usePathname()
  const { t: translate, locale } = useI18n()
  const t = (key) => traditional(translate(key), language)
  const { isOpen, toggle, setOpen } = useSidebar()

  const home = storefrontPath('/', language || 'en')
  const languagePaths = storefrontLanguageLinks(pathname)

  const menuButton = useRef(null)
  const menuLabel = { 'zh-Hant': '選單', th: 'เมนู' }[language] || 'Menu'
  const menuName = { 'zh-Hant': '主選單', th: 'เมนูหลัก' }[language] || 'Main menu'

  const navItems = language === 'th' ? [
    { icon: 'practice', href: home, label: 'การปฏิบัติประจำวัน', exact: true },
    { icon: 'catalog', href: '/th/collections/timing', label: 'ลูกประคำและสร้อยข้อมือ' },
    { icon: 'lantern', href: '/th/products/lanterns', label: 'โคมไฟตกแต่งร้าน' },
    { icon: 'incense', href: '/th/collections/incense-holders', label: 'ที่วางธูป' },
    { icon: 'bowl', href: '/th/collections/singing-bowls', label: 'ชามเสียง' },
    { icon: 'guides', href: '/th/guides/incense-holders', label: 'คู่มือเลือกที่ปักธูป' },
    { icon: 'lantern', href: lanternOrderSheetPath, label: 'ข้อมูลสั่งซื้อโคมไฟ (English)' },
    { icon: 'lantern', href: '/wholesale', label: 'สั่งซื้อจำนวนมาก (ภาษาอังกฤษ)' },
    { icon: 'contact', href: '/th/about', label: 'ติดต่อเรา' },
  ] : language === 'zh-Hant' ? [
    { icon: 'home', href: home, label: '首頁', exact: true },
    { icon: 'practice', href: '/zh-hant/practice', label: '日常修習' },
    { icon: 'catalog', href: '/zh-hant/collections/timing', label: '念珠與手串' },
    { icon: 'incense', href: '/zh-hant/collections/incense-holders', label: '香座與香爐' },
    { icon: 'bowl', href: '/zh-hant/collections/singing-bowls', label: '冥想頌缽' },
    { icon: 'guides', href: '/zh-hant/guides/incense-holders', label: '香座選購指南' },
    { icon: 'lantern', href: lanternOrderSheetPath, label: '燈籠採購單 (English)' },
    { icon: 'catalog', href: '/products', label: '商品總覽 (English)', exact: true },
    { icon: 'promotions', href: '/promotions', label: '優惠與運費 (English)' },
    { icon: 'guides', href: '/blog', label: '選購指南總覽 (English)' },
    { icon: 'contact', href: '/zh-hant/about', label: '聯絡我們' },
    { icon: 'lantern', href: '/wholesale', label: '批量採購（英文）' },
    { icon: 'forum', href: '/forum', label: '討論區 (English)' },
  ] : [
    { icon: 'home', href: home, label: t('nav.home'), exact: true },
    { icon: 'catalog', href: '/products', label: t('nav.products') },
    { icon: 'practice', href: '/en/practice', label: 'Practice' },
    { icon: 'promotions', href: '/promotions', label: t('nav.promotions') },
    { icon: 'guides', href: '/blog', label: 'Buying guides' },
    { icon: 'contact', href: '/en/about', label: 'Request a quote' },
    { icon: 'lantern', href: '/wholesale', label: 'Wholesale' },
    { icon: 'forum', href: '/forum', label: t('nav.forum') },
  ]

  const isActive = ({ href, exact }) => pathname === href || (!exact && pathname.startsWith(href + '/'))

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  const handleLogout = () => {
    logout()
    setUserMenuOpen(false)
    toast.success(t('auth.logoutSuccess'))
  }

  return (
    <>
      {/* ─── Top Bar (fixed) ─── */}
      <header
        className={`fixed top-0 z-50 bg-chinese-ink shadow-chinese transition-all duration-300 ease-out
          left-0
          ${isOpen ? 'lg:left-56' : 'lg:left-16'}
          right-0`}
      >
        {/* Free shipping banner */}
        <div className="bg-[#45594a] text-white text-center py-1 text-xs tracking-wider">
          {t('nav.freeShipping')}
        </div>

        {/* Main top bar */}
        <div className="flex items-center justify-between h-12 lg:h-14 px-3">
          {/* Left: hamburger + logo */}
          <div className="flex items-center gap-2">
            <button
              ref={menuButton}
              onClick={toggle}
              className="flex min-h-11 items-center gap-1 px-1.5 text-gray-300 hover:text-chinese-gold transition-colors cursor-pointer"
              aria-label={menuName}
              aria-controls="storefront-navigation"
              aria-expanded={isOpen}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-xs lg:hidden">{menuLabel}</span>
            </button>
            <Link href={home} className="flex items-center gap-2 group">
              <div className="flex h-7 w-7 items-center justify-center rounded border border-stone-400/60">
                <span className="text-chinese-gold font-serif text-xs font-bold">M</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-serif text-sm leading-tight text-stone-100">{t('nav.brandName')}</span>
                <p className="text-chinese-slate-light text-xs tracking-widest uppercase">{t('nav.brandSub')}</p>
              </div>
            </Link>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-1">
            {/* Language Switcher */}
            <select aria-label={{ th: 'ภาษา', 'zh-Hant': '語言' }[language] || 'Language'}
              value={language || 'en'} onChange={event => window.location.assign(languagePaths[event.target.value])}
              className="h-11 rounded bg-transparent px-1 text-sm text-white lg:hidden">
              <option value="en">EN</option><option value="zh-Hant">繁中</option><option value="th">ไทย</option><option value="ja">日本語</option><option value="ko">한국어</option>
            </select>
            <div className="hidden items-center gap-1 text-sm text-stone-100 lg:flex" aria-label="Languages">
              {Object.entries({ en: 'EN', 'zh-Hant': '繁中', th: 'ไทย', ja: '日本語', ko: '한국어' }).map(([code, label]) => (
                <a key={code} href={languagePaths[code]} hrefLang={code}
                  aria-current={pathname === languagePaths[code] ? 'page' : undefined}
                  aria-label={{ en: 'English', 'zh-Hant': '繁體中文', th: 'ภาษาไทย', ja: '日本語', ko: '한국어' }[code]}
                  className="rounded border border-stone-400/60 px-1.5 py-1 aria-[current=page]:bg-white/20">{label}</a>
              ))}
            </div>

            {/* Search */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="grid h-11 w-11 place-items-center text-gray-300 hover:text-chinese-gold transition-colors cursor-pointer"
              aria-label={t('nav.search')}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Cart */}
            {databaseProductsPublished ? (
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-1.5 text-gray-300 hover:text-chinese-gold transition-colors cursor-pointer"
              aria-label={t('checkout.title')}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-chinese-red text-white text-[9px]
                               font-medium flex items-center justify-center rounded-full min-w-[16px] h-4">
                  {totalItems > 99 ? '99+' : totalItems}
                </span>
              )}
            </button>
            ) : (
              <Link href={storefrontPath("/about#contact", language || "en")} className="inline-flex min-h-11 items-center px-1 text-sm text-chinese-gold-light hover:underline">
                {language === 'th' ? 'ขอใบเสนอราคา' : locale === 'en' ? 'Inquire' : traditional('询价', language)}
              </Link>
            )}

            {/* Auth */}
            {!loading &&
              (user ? (
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex items-center gap-1 p-1.5 text-gray-300 hover:text-chinese-gold transition-colors cursor-pointer"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="text-[11px] text-chinese-gold max-w-[60px] truncate">{user.name}</span>
                  </button>
                  {userMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setUserMenuOpen(false)} />
                      <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-chinese-gold/20 shadow-lg z-20">
                        <div className="px-3 py-1.5 border-b border-gray-100">
                          <p className="text-[11px] text-gray-500 truncate">{user.email}</p>
                        </div>
                        {user.role === 'ADMIN' && (
                          <Link
                            href="/admin"
                            className="block px-3 py-1.5 text-xs text-chinese-red hover:bg-chinese-ivory transition-colors"
                            onClick={() => setUserMenuOpen(false)}
                          >
                            ⚙ 管理后台
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-3 py-1.5 text-xs text-gray-600 hover:bg-chinese-ivory transition-colors cursor-pointer"
                        >
                          {t('nav.logout')}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <Link
                  href="/auth/login"
                  className="hidden sm:block p-1.5 text-gray-300 hover:text-chinese-gold transition-colors"
                  aria-label={t('auth.login')}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </Link>
              ))}
          </div>
        </div>

        {/* Search bar (expandable) */}
        {searchOpen && (
          <div className="px-3 pb-3 animate-fadeIn">
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('nav.search')}
                className="chinese-input flex-1 bg-chinese-ink-light border-chinese-gold/30 text-white
                          placeholder:text-gray-500 text-sm"
              />
              <button type="submit" className="chinese-btn-primary whitespace-nowrap text-sm px-3 cursor-pointer">
                {t('nav.searchBtn')}
              </button>
            </form>
          </div>
        )}
      </header>

      {/* ─── Sidebar (fixed left) ─── */}
      <>
        {/* Mobile overlay backdrop */}
        {isOpen && (
          <div
            className="lg:hidden fixed inset-0 z-30 bg-black/50"
            onClick={() => setOpen(false)}
          />
        )}

        <aside
          id="storefront-navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && isOpen) {
              setOpen(false)
              menuButton.current?.focus()
            }
          }}
          className={`fixed left-0 top-0 h-full z-40 bg-chinese-ink border-r border-chinese-gold/10
            flex flex-col
            transition-all duration-300 ease-out
            ${isOpen ? 'w-56' : 'w-16'}
            ${isOpen ? 'translate-x-0' : 'invisible -translate-x-full lg:visible lg:translate-x-0'}`}
        >
          {/* Logo area */}
          <div className={`h-[72px] lg:h-20 flex items-center justify-center border-b border-chinese-gold/10 flex-shrink-0
            ${isOpen ? 'px-4' : 'px-0'}`}
          >
            {isOpen ? (
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 border-2 border-chinese-gold flex items-center justify-center flex-shrink-0">
                  <span className="text-chinese-gold font-serif text-xs font-bold">M</span>
                </div>
                <div className="overflow-hidden">
                  <p className="text-chinese-gold font-serif text-sm leading-tight">{t('nav.brandName')}</p>
                  <p className="text-chinese-slate text-xs tracking-widest uppercase">{t('nav.brandSub')}</p>
                </div>
              </div>
            ) : (
              <div className="w-8 h-8 border-2 border-chinese-gold flex items-center justify-center">
                <span className="text-chinese-gold font-serif text-xs font-bold">M</span>
              </div>
            )}
          </div>

          {/* Navigation items */}
          <nav aria-label={menuName} className="flex-1 py-4 overflow-y-auto">
            <ul className="space-y-1 px-2">
              {navItems.map((item) => {
                const active = isActive(item)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 rounded-md transition-all duration-200
                        ${active
                          ? 'bg-chinese-gold/10 text-chinese-gold'
                          : 'text-gray-400 hover:text-chinese-gold-light hover:bg-white/5'
                        }
                        ${isOpen ? 'px-3 py-2.5' : 'justify-center py-2.5'}`}
                      aria-label={item.label}
                      aria-current={active ? (pathname === item.href ? 'page' : 'location') : undefined}
                      title={!isOpen ? item.label : undefined}
                    >
                      <span aria-hidden="true" className="flex-shrink-0">{navIcons[item.icon]}</span>
                      {isOpen && (
                        <span className="text-sm leading-snug">{item.label}</span>
                      )}
                      {isOpen && active && (
                        <span className="ml-auto w-1 h-4 rounded-full bg-chinese-gold" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Bottom decoration */}
          <div className="flex-shrink-0 py-3 flex justify-center border-t border-chinese-gold/10">
            {isOpen ? (
              <p className="text-stone-300 text-xs tracking-[0.25em] font-serif">{language === 'th' ? 'ของใช้ในชีวิตประจำวัน' : language === 'zh-Hant' ? '時間有跡' : 'Time in Detail'}</p>
            ) : (
              <span
                className="text-chinese-gold/25 text-xs font-serif select-none"
                style={{ writingMode: 'vertical-rl' }}
              >
                M
              </span>
            )}
          </div>
        </aside>
      </>

      {/* Cart Drawer */}
      {databaseProductsPublished && <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />}
    </>
  )
}
