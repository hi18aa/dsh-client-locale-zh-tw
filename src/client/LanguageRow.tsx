/** 設定頁面的語言選擇列。 */

import { useSyncExternalStore, type CSSProperties } from 'react'
import type { LocaleId, LocaleSnapshot } from './locale-runtime.ts'

export interface LanguageRowInjected {
  getSnapshot: () => LocaleSnapshot
  subscribe: (listener: () => void) => () => void
  setLocale: (id: LocaleId) => void
}

export interface LanguageRowProps extends LanguageRowInjected {
  t: (key: string) => string
}

const rowStyle: CSSProperties = {
  alignItems: 'center',
  display: 'flex',
  justifyContent: 'space-between',
  minHeight: 40,
  width: '100%',
}

const selectStyle: CSSProperties = {
  background: 'var(--dsh-color-bg-secondary, transparent)',
  border: '1px solid var(--dsh-color-border, #d6d6d6)',
  borderRadius: 8,
  color: 'inherit',
  cursor: 'pointer',
  font: 'inherit',
  padding: '6px 10px',
}

export function LanguageRow({ t, getSnapshot, subscribe, setLocale }: LanguageRowProps) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
  return (
    <div style={rowStyle}>
      <span>{t('language.title')}</span>
      <select
        aria-label={t('language.title')}
        style={selectStyle}
        value={snapshot.active}
        onChange={(event) => { setLocale(event.currentTarget.value as LocaleId) }}
      >
        {snapshot.locales.map(locale => (
          <option key={locale.id} value={locale.id}>{locale.label}</option>
        ))}
      </select>
    </div>
  )
}
