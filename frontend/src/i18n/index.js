import { createI18n } from 'vue-i18n'
import zhTW from './locales/zh-TW.json'
import en from './locales/en.json'
import zhCN from './locales/zh-CN.json'
import de from './locales/de.json'
import { setFormatLocale } from '../utils/format'

const STORAGE_KEY = 'kam-locale'

function initialLocale() {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'zh-TW'
  } catch (e) {
    return 'zh-TW'
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: initialLocale(),
  fallbackLocale: { de: ['en', 'zh-TW'], default: ['zh-TW'] },
  missingWarn: import.meta.env.DEV,
  fallbackWarn: import.meta.env.DEV,
  messages: {
    'zh-TW': zhTW,
    'zh-CN': zhCN,
    en,
    de,
  },
})

setFormatLocale(i18n.global.locale.value)

export function setLocale(locale) {
  i18n.global.locale.value = locale
  setFormatLocale(locale)
  try {
    localStorage.setItem(STORAGE_KEY, locale)
  } catch (e) {
  }
}

export default i18n
