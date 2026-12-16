'use client'

import { Monitor, Moon, Sun, ChevronDown } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useRef, useSyncExternalStore } from 'react'

// A native select can change before React attaches the preference handler.
const subscribe = () => () => {}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false)
  const select = useRef<HTMLSelectElement>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => {
    window.clearTimeout(timer.current)
    delete document.documentElement.dataset.switching
  }, [])
  useEffect(() => {
    if (select.current) select.current.value = theme ?? 'system'
  }, [theme])
  return (
    <label className="theme-toggle" title="Color theme">
      <Sun className="light-icon" size={18} aria-hidden="true" />
      <Moon className="dark-icon" size={18} aria-hidden="true" />
      <Monitor className="system-icon" size={18} aria-hidden="true" />
      <ChevronDown size={13} aria-hidden="true" />
      <select ref={select} aria-label="Color theme" defaultValue="system" disabled={!hydrated}
        onChange={event => {
          document.documentElement.dataset.switching = ''
          setTheme(event.target.value)
          window.clearTimeout(timer.current)
          timer.current = window.setTimeout(() => { delete document.documentElement.dataset.switching }, 260)
        }}>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
        <option value="system">System</option>
      </select>
    </label>
  )
}
