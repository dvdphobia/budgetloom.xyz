'use client'

import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'

type ThemePref = 'system' | 'light' | 'dark'

const NEXT: Record<ThemePref, ThemePref> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
}

const LABELS: Record<ThemePref, string> = {
  system: 'Theme: system (click for light)',
  light: 'Theme: light (click for dark)',
  dark: 'Theme: dark (click for system)',
}

export function ThemeToggle() {
  const [pref, setPref] = useState<ThemePref>('system')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('bl-theme')
      if (saved === 'light' || saved === 'dark') setPref(saved)
    } catch {
      // ignore storage errors
    }
  }, [])

  const cycle = () => {
    const next = NEXT[pref]
    setPref(next)
    try {
      if (next === 'system') {
        localStorage.removeItem('bl-theme')
        delete document.documentElement.dataset.theme
      } else {
        localStorage.setItem('bl-theme', next)
        document.documentElement.dataset.theme = next
      }
    } catch {
      // ignore
    }
  }

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={cycle}
      aria-label={LABELS[pref]}
      title={LABELS[pref]}
    >
      {pref === 'light' ? (
        <Sun size={16} aria-hidden="true" />
      ) : pref === 'dark' ? (
        <Moon size={16} aria-hidden="true" />
      ) : (
        <Monitor size={16} aria-hidden="true" />
      )}
    </button>
  )
}
