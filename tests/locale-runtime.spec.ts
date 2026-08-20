import { afterEach, describe, expect, it, vi } from 'vitest'
import { LocaleRuntime, detectBrowserLocale, syncDocumentLanguage } from '../src/client/locale-runtime.ts'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('LocaleRuntime', () => {
  it('優先辨識臺灣與繁體中文瀏覽器語言', () => {
    expect(detectBrowserLocale(['zh-TW'])).toBe('zh-TW')
    expect(detectBrowserLocale(['zh-Hant-TW'])).toBe('zh-TW')
    expect(detectBrowserLocale(['zh-Hans-CN'])).toBe('zh')
    expect(detectBrowserLocale(['en-US'])).toBe('en')
  })

  it('切換語言、保存選擇並通知訂閱者', () => {
    const values = new Map<string, string>()
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (key: string) => values.get(key) ?? null,
        setItem: (key: string, value: string) => { values.set(key, value) },
      },
    })
    vi.stubGlobal('navigator', { languages: ['en-US'], language: 'en-US' })
    const emit = vi.fn()
    const changed = vi.fn()
    const locale = new LocaleRuntime({ emit })
    locale.subscribe(changed)

    locale.setLocale('zh-TW')

    expect(locale.getSnapshot().active).toBe('zh-TW')
    expect([...values.values()]).toEqual(['zh-TW'])
    expect(emit).toHaveBeenCalledOnce()
    expect(changed).toHaveBeenCalledOnce()
  })

  it('繁體字典缺字時退回英文', () => {
    const locale = new LocaleRuntime({ emit: vi.fn() })
    locale.register('sample', { zh: { hello: '你好' }, en: { hello: 'Hello' } })
    locale.register('sample', 'zh-TW', {})
    locale.setLocale('zh-TW')

    expect(locale.bind('sample')('hello')).toBe('Hello')
  })

  it('同步 HTML 語言標記', () => {
    const documentElement = { lang: '' }
    vi.stubGlobal('document', { documentElement })
    syncDocumentLanguage({ active: 'zh-TW', locales: [{
      id: 'zh-TW', label: '繁體中文（臺灣）', documentLanguage: 'zh-TW', browserLanguages: ['zh-TW'],
    }], revision: 0 })
    expect(documentElement.lang).toBe('zh-TW')
  })
})
