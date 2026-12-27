export const homePaths = { en: '/en', 'zh-Hant': '/zh-hant', ja: '/ja', ko: '/ko' }

const thaiPaths = ['/collections/timing', '/products/lanterns', '/practice', '/collections/incense-holders', '/collections/singing-bowls',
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
  if (path === '/products/lanterns') return { en: path, th: '/th'+path, ja: '/ja' + path, ko: '/ko' + path }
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
  if (basePath.startsWith('/products/lanterns/standard')) return {...homePaths,en:basePath,ja:'/ja'+basePath,ko:'/ko'+basePath,th:'/th/products/lanterns'}
  const thaiItem = pathname.match(/^\/th\/items\/([a-z0-9-]+)$/)
  if (thaiItem) {
    const key = thaiItem[1]
    const en = key.includes('mala') || key.includes('bracelet') || key.startsWith('red-sandalwood-')
      ? '/archive?code='+key : key.endsWith('-bowl') ? '/en/collections/singing-bowls/'+key
      : ['lotus-tray','brass-holder','coil-box','walnut-holder'].includes(key) ? '/en/collections/incense-holders/'+key : '/products/lanterns/'+key
    return { ...homePaths, ...itemLanguages(en,key) }
  }
  const guide = basePath.match(/^\/guides\/buying\/([a-z-]+)$/)
  if (pathname.startsWith('/th/guides/') && basePath !== '/guides/incense-holders') return { ...homePaths, ...guideLanguages(basePath.split('/').pop()) }
  if (guide) return { ...homePaths, th: '/th/practice', ...guideLanguages(guide[1]) }
  const lantern = basePath.match(/^\/products\/lanterns(?:\/([^/]+))?$/)
  if (lantern) {
    const target = lantern[1] && lantern[1] !== 'bulk-order-sheet' ? '/items/' + lantern[1] : '/products/lanterns'
    return { en: basePath, 'zh-Hant': '/zh-hant', th: '/th'+target, ja: '/ja'+target, ko: '/ko'+target }
  }
  const style = basePath.match(/^\/collections\/(incense-holders|singing-bowls)\/([a-z0-9-]+)$/)
  if (style) {
    const [, category, item] = style
    const collection = `/collections/${category}`
    return {
      en: storefrontPath(basePath, 'en'),
      ja: '/ja/items/'+item, ko: '/ko/items/'+item,
      'zh-Hant': storefrontPath(`${collection}#${item}`, 'zh-Hant'),
      th: '/th/items/'+item,
    }
  }
  const path = localizedNavigationPaths.includes(basePath) ? basePath : '/'
  return { ...homePaths, th: '/th/practice', ...storefrontAlternates(path) }
}

export function itemLanguages(en, key) {
  return { en, th: '/th/items/'+key, ja: '/ja/items/' + key, ko: '/ko/items/' + key }
}

export function guideLanguages(slug) {
  return { th: '/th/guides/'+slug, en: '/guides/buying/' + slug, ja: '/ja/guides/' + slug, ko: '/ko/guides/' + slug }
}
