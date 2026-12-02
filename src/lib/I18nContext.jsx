'use client'

import { createContext, useContext, useCallback } from 'react'
import zh from '@/i18n/zh.json'
import en from '@/i18n/en.json'

const messages = { zh, en }
const I18nContext = createContext(null)

export function I18nProvider({ children, initialLocale: locale = 'en' }) {
  const t = useCallback((key, params = {}) => {
    const msg = messages[locale]?.[key]
    if (!msg) {
      // Fallback to zh
      const fallback = messages.zh?.[key]
      if (!fallback) return key
      return interpolate(fallback, params)
    }
    return interpolate(msg, params)
  }, [locale])

  return (
    <I18nContext.Provider value={{ locale, t }}>
      {children}
    </I18nContext.Provider>
  )
}

function interpolate(msg, params) {
  if (!params || Object.keys(params).length === 0) return msg
  let result = msg
  for (const [key, value] of Object.entries(params)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), value)
  }
  return result
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
