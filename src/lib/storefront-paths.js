export const homePaths = { en: '/en', 'zh-Hant': '/zh-hant' }

const thaiPaths = ['/practice', '/collections/incense-holders', '/collections/singing-bowls',
  '/guides/incense-holders', '/about']

export function storefrontPath(path, language) {
  if (language === 'th') {
    if (path === '/') return '/th/practice'
    return thaiPaths.includes(path.split(/[?#]/)[0]) ? '/th' + path : path
  }
  const prefix = language === 'en' ? '/en' : language === 'zh-Hant' ? '/zh-hant' : ''
  return path === '/' && prefix ? prefix : prefix + path
}

export function storefrontAlternates(path) {
  const languages = thaiPaths.includes(path) ? [...Object.keys(homePaths), 'th'] : Object.keys(homePaths)
  return Object.fromEntries(languages.map((language) => [language, storefrontPath(path, language)]))
}

const localizedNavigationPaths = [
  '/', '/practice', '/collections/timing', '/collections/incense-holders', '/collections/singing-bowls',
  '/guides/incense-holders', '/about',
]

export function storefrontLanguageLinks(pathname) {
  const basePath = pathname.replace(/^\/(en|zh-hant|th)(?=\/|$)/, '') || '/'
  const style = basePath.match(/^\/collections\/(incense-holders|singing-bowls)\/([a-z0-9-]+)$/)
  if (style) {
    const [, category, item] = style
    const collection = `/collections/${category}`
    return {
      en: storefrontPath(basePath, 'en'),
      'zh-Hant': storefrontPath(`${collection}#${item}`, 'zh-Hant'),
      th: storefrontPath(`${collection}#${item}`, 'th'),
    }
  }
  const path = localizedNavigationPaths.includes(basePath) ? basePath : '/'
  return { th: '/th/practice', ...storefrontAlternates(path) }
}
