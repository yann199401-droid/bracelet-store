export const homePaths = { en: '/en', 'zh-Hant': '/zh-hant', ja: '/ja', ko: '/ko' }

const thaiPaths = ['/practice', '/collections/incense-holders', '/collections/singing-bowls',
  '/guides/incense-holders', '/about']

export function storefrontPath(path, language) {
  if (language === 'ja' || language === 'ko') return '/' + language + (path === '/' ? '' : path)
  if (language === 'th') {
    if (path === '/') return '/th/practice'
    return thaiPaths.includes(path.split(/[?#]/)[0]) ? '/th' + path : path
  }
  const prefix = language === 'en' ? '/en' : language === 'zh-Hant' ? '/zh-hant' : ''
  return path === '/' && prefix ? prefix : prefix + path
}

export function storefrontAlternates(path) {
  if (path === '/products/lanterns') return { en: path, ja: '/ja' + path, ko: '/ko' + path }
  const languages = ['en', 'zh-Hant']
  if (thaiPaths.includes(path)) languages.push('th')
  if (path === '/' || path === '/about' || path.startsWith('/collections/')) languages.push('ja', 'ko')
  return Object.fromEntries(languages.map((language) => [language, storefrontPath(path, language)]))
}

const localizedNavigationPaths = [
  '/', '/practice', '/collections/timing', '/collections/incense-holders', '/collections/singing-bowls',
  '/guides/incense-holders', '/about',
]

export function storefrontLanguageLinks(pathname) {
  const basePath = pathname.replace(/^\/(en|zh-hant|th|ja|ko)(?=\/|$)/, '') || '/'
  const lantern = basePath.match(/^\/products\/lanterns(?:\/([^/]+))?$/)
  if (lantern) {
    const hash = lantern[1] && lantern[1] !== 'bulk-order-sheet' ? '#' + lantern[1] : ''
    return { en: basePath, 'zh-Hant': '/zh-hant', th: '/th/practice', ja: '/ja/products/lanterns'+hash, ko: '/ko/products/lanterns'+hash }
  }
  const style = basePath.match(/^\/collections\/(incense-holders|singing-bowls)\/([a-z0-9-]+)$/)
  if (style) {
    const [, category, item] = style
    const collection = `/collections/${category}`
    return {
      en: storefrontPath(basePath, 'en'),
      ja: '/ja'+collection+'#'+item, ko: '/ko'+collection+'#'+item,
      'zh-Hant': storefrontPath(`${collection}#${item}`, 'zh-Hant'),
      th: storefrontPath(`${collection}#${item}`, 'th'),
    }
  }
  const path = localizedNavigationPaths.includes(basePath) ? basePath : '/'
  return { ...homePaths, th: '/th/practice', ...storefrontAlternates(path) }
}
