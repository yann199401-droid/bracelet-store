import messages from '@/i18n/traditional.json'

export function traditional(text, language) {
  return language === 'zh-Hant' ? messages[text] ?? text : text
}
