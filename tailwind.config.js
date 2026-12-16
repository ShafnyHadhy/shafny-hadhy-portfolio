const semantic = [
  'background', 'surface', 'elevated', 'foreground', 'muted', 'border', 'accent',
  'accent-ink', 'on-accent', 'hover', 'active', 'focus', 'interactive', 'success',
  'warning', 'error', 'selection', 'disabled', 'code', 'code-ink',
]

/** @type {import('tailwindcss').Config} */
export default {
  future: { hoverOnlyWhenSupported: true },
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(semantic.map(key => [key, 'var(--' + key + ')'])),
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      maxWidth: { site: 'var(--max)', reading: 'var(--reading)' },
      borderRadius: { card: 'var(--radius)', control: 'var(--control-radius)' },
    },
  },
}
