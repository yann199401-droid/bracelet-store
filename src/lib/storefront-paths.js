export const homePaths = { 'zh-CN': '/', en: '/en', 'zh-Hant': '/zh-hant' }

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
