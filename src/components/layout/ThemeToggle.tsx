'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useRef, useSyncExternalStore } from 'react'

const subscribe = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => {
    window.clearTimeout(timer.current)
    delete document.documentElement.dataset.switching
  }, [])
  const target = hydrated && resolvedTheme === 'dark' ? 'light' : 'dark'

  return (
    <button type="button" className="theme-toggle" disabled={!hydrated}
      aria-label={hydrated ? `Switch to ${target} mode` : 'Change color theme'}
      onClick={() => {
        document.documentElement.dataset.switching = ''
        setTheme(target)
        window.clearTimeout(timer.current)
        timer.current = window.setTimeout(() => { delete document.documentElement.dataset.switching }, 260)
      }}>
      <Sun className="light-icon" size={19} aria-hidden="true" />
      <Moon className="dark-icon" size={19} aria-hidden="true" />
    </button>
  )
}
