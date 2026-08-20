/** 外掛自行提供的三語 locale 服務，不修改或匯入官方 locale 實作。 */

export type LocaleDict = Record<string, string>

export const LOCALE_IDS = ['zh', 'zh-TW', 'en'] as const
export type LocaleId = typeof LOCALE_IDS[number]

export interface LocaleDefinition {
  id: LocaleId
  label: string
  documentLanguage: string
  browserLanguages: readonly string[]
}

export interface LocaleSnapshot {
  active: LocaleId
  locales: readonly LocaleDefinition[]
  revision: number
}

export interface LocaleRuntimeContext {
  emit(event: 'locale/change', snapshot: LocaleSnapshot): unknown
}

const FALLBACK_LOCALE: LocaleId = 'en'
const STORAGE_KEY = 'dsh-client-locale-zh-tw.preference.v1'

export const LOCALES: readonly LocaleDefinition[] = Object.freeze([
  Object.freeze({
    id: 'zh',
    label: '简体中文',
    documentLanguage: 'zh-CN',
    browserLanguages: Object.freeze(['zh-Hans', 'zh-CN', 'zh-SG', 'zh']),
  }),
  Object.freeze({
    id: 'zh-TW',
    label: '繁體中文（臺灣）',
    documentLanguage: 'zh-TW',
    browserLanguages: Object.freeze(['zh-TW', 'zh-Hant', 'zh-HK', 'zh-MO']),
  }),
  Object.freeze({
    id: 'en',
    label: 'English',
    documentLanguage: 'en',
    browserLanguages: Object.freeze(['en']),
  }),
])

function isLocaleId(value: unknown): value is LocaleId {
  return typeof value === 'string' && (LOCALE_IDS as readonly string[]).includes(value)
}

function readStoredLocale(): LocaleId | undefined {
  if (typeof window === 'undefined') return undefined
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return isLocaleId(value) ? value : undefined
  } catch {
    return undefined
  }
}
function writeStoredLocale(locale: LocaleId): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, locale)
  } catch {
    // 停用儲存空間的瀏覽器仍可在本次頁面生命週期切換語言。
  }
}

function browserLanguageTags(): readonly string[] {
  if (typeof window === 'undefined') return []
  const listed = navigator.languages ?? []
  return [...listed, navigator.language].filter(Boolean)
}

export function detectBrowserLocale(tags: readonly string[] = browserLanguageTags()): LocaleId | undefined {
  const candidates = LOCALES.flatMap(locale => locale.browserLanguages.map(range => ({ locale, range })))
    .sort((left, right) => right.range.length - left.range.length)
  for (const rawTag of tags) {
    const tag = rawTag.toLowerCase()
    const match = candidates.find(({ range }) => {
      const normalized = range.toLowerCase()
      return tag === normalized || tag.startsWith(`${normalized}-`)
    })
    if (match !== undefined) return match.locale.id
  }
  return undefined
}

export function syncDocumentLanguage(snapshot: LocaleSnapshot): void {
  if (typeof document === 'undefined') return
  const definition = snapshot.locales.find(locale => locale.id === snapshot.active)
  if (definition !== undefined) document.documentElement.lang = definition.documentLanguage
}

export class LocaleRuntime {
  private readonly dicts = new Map<string, Map<string, LocaleDict>>()
  private readonly bound = new Map<string, (key: string, params?: Record<string, unknown>) => string>()
  private readonly listeners = new Set<() => void>()
  private snapshot: LocaleSnapshot

  constructor(private readonly ctx: LocaleRuntimeContext) {
    const active = readStoredLocale() ?? detectBrowserLocale() ?? FALLBACK_LOCALE
    this.snapshot = Object.freeze({ active, locales: LOCALES, revision: 0 })
  }

  getLocale(): LocaleSnapshot {
    return this.snapshot
  }

  getSnapshot = (): LocaleSnapshot => this.snapshot

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }

  setLocale(id: string): void {
    if (!isLocaleId(id)) throw new Error(`locale "${id}" is not registered`)
    writeStoredLocale(id)
    if (this.snapshot.active !== id) this.publish(id, true)
  }

  register(ns: string, dicts: Record<string, LocaleDict>): () => void
  register(ns: string, locale: string, dict: LocaleDict): () => void
  register(ns: string, localeOrDicts: string | Record<string, LocaleDict>, dict?: LocaleDict): () => void {
    const pairs: [string, LocaleDict][] = typeof localeOrDicts === 'string'
      ? [[localeOrDicts, dict as LocaleDict]]
      : Object.entries(localeOrDicts)
    let locales = this.dicts.get(ns)
    if (locales === undefined) {
      locales = new Map()
      this.dicts.set(ns, locales)
    }
    for (const [locale] of pairs) {
      if (locales.has(locale)) throw new Error(`locale namespace "${ns}" already has locale "${locale}"`)
    }
    for (const [locale, entries] of pairs) locales.set(locale, entries)
    this.publish(this.snapshot.active, false)
    return () => {
      const owner = this.dicts.get(ns)
      if (owner === undefined) return
      let removed = false
      for (const [locale, entries] of pairs) {
        if (owner.get(locale) === entries) {
          owner.delete(locale)
          removed = true
        }
      }
      if (removed) this.publish(this.snapshot.active, false)
    }
  }

  bind(ns: string): (key: string, params?: Record<string, unknown>) => string {
    const current = this.bound.get(ns)
    if (current !== undefined) return current
    const translate = (key: string, params?: Record<string, unknown>): string => {
      const template = this.lookup(ns, key)
        ?? (ns === 'common' ? undefined : this.lookup('common', key))
        ?? key
      if (params === undefined) return template
      return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in params ? String(params[name]) : match)
    }
    this.bound.set(ns, translate)
    return translate
  }

  private lookup(ns: string, key: string): string | undefined {
    const locales = this.dicts.get(ns)
    return locales?.get(this.snapshot.active)?.[key] ?? locales?.get(FALLBACK_LOCALE)?.[key]
  }

  private publish(active: LocaleId, localeChanged: boolean): void {
    this.snapshot = Object.freeze({
      active,
      locales: LOCALES,
      revision: this.snapshot.revision + 1,
    })
    if (localeChanged) this.ctx.emit('locale/change', this.snapshot)
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch (error) {
        console.error('locale subscriber crashed:', error)
      }
    }
  }
}
