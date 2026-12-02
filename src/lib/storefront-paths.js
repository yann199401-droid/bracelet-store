export const homePaths = { 'zh-CN': '/', en: '/en', 'zh-Hant': '/zh-hant' }

export function storefrontPath(path, language) {
  const prefix = language === 'en' ? '/en' : language === 'zh-Hant' ? '/zh-hant' : ''
  return path === '/' && prefix ? prefix : prefix + path
}

export function storefrontAlternates(path) {
  return Object.fromEntries(Object.keys(homePaths).map((language) => [language, storefrontPath(path, language)]))
}
