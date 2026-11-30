import { useEffect, useState } from 'react'

export interface Theme {
  dark: boolean
  bg: string
  fg: string
  muted: string
  panel: string
  border: string
  accent: string
}

const LIGHT: Theme = { dark: false, bg: '#f8fafc', fg: '#0f172a', muted: '#64748b', panel: '#ffffff', border: '#e2e8f0', accent: '#16a34a' }
const DARK: Theme = { dark: true, bg: '#0b1020', fg: '#e2e8f0', muted: '#94a3b8', panel: '#111827', border: '#1f2937', accent: '#22c55e' }

/**
 * The dashboard's theme, read from the page: a `dark` class or
 * `data-theme="dark"` on <html>, else the OS preference. Read from the DOM
 * rather than an SDK hook so the app works on every host version.
 */
function isDark(): boolean {
  const el = document.documentElement
  const attr = (el.getAttribute('data-theme') ?? el.getAttribute('data-mode') ?? '').toLowerCase()
  if (el.classList.contains('dark') || attr.includes('dark')) return true
  if (el.classList.contains('light') || attr.includes('light')) return false
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
}

export function useHostTheme(): Theme {
  const [dark, setDark] = useState(isDark)
  useEffect(() => {
    const update = () => setDark(isDark())
    const mo = new MutationObserver(update)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-mode', 'style'] })
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)')
    mq?.addEventListener('change', update)
    return () => {
      mo.disconnect()
      mq?.removeEventListener('change', update)
    }
  }, [])
  return dark ? DARK : LIGHT
}
