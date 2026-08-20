/** 臺灣繁體中文替換式 locale 瀏覽器外掛。 */

import { LanguageRow, type LanguageRowInjected } from './LanguageRow.tsx'
import { BASE_TRANSLATIONS } from './base-translations.ts'
import {
  LocaleRuntime, syncDocumentLanguage, type LocaleRuntimeContext, type LocaleSnapshot,
} from './locale-runtime.ts'
import { ZH_TW_TRANSLATIONS } from './translations.ts'

interface SlotsFace {
  installLocale(locale: LocaleRuntime): void
  inject(name: string, install: () => unknown): unknown
  register(options: Record<string, unknown>, component: typeof LanguageRow): () => void
}

interface ClientContext extends LocaleRuntimeContext {
  slots: SlotsFace
  provide(name: 'locale', value: LocaleRuntime): () => void
  on(event: 'locale/change', listener: (snapshot: LocaleSnapshot) => void): () => void
}

export const inject = ['slots']

export function apply(ctx: ClientContext): void {
  const locale = new LocaleRuntime(ctx)
  for (const [namespace, dictionaries] of Object.entries(BASE_TRANSLATIONS)) {
    locale.register(namespace, dictionaries)
  }
  for (const [namespace, dictionary] of Object.entries(ZH_TW_TRANSLATIONS)) {
    locale.register(namespace, 'zh-TW', dictionary)
  }

  ctx.provide('locale', locale)
  ctx.slots.installLocale(locale)
  ctx.on('locale/change', syncDocumentLanguage)
  syncDocumentLanguage(locale.getSnapshot())

  const injected: LanguageRowInjected = {
    getSnapshot: locale.getSnapshot,
    subscribe: locale.subscribe,
    setLocale: id => { locale.setLocale(id) },
  }
  ctx.slots.inject('settings.general.item', () => ctx.slots.register({
    name: 'settings.general.item',
    id: 'language',
    order: 0,
    locale: 'settings.locale',
    inject: () => injected,
  }, LanguageRow))
}

export { LocaleRuntime } from './locale-runtime.ts'
