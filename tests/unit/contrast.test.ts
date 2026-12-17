import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

function luminance(hex: string) {
  expect(hex).toMatch(/^#[0-9a-f]{6}$/i)
  const [r, g, b] = [1, 3, 5].map(i => {
    const channel = parseInt(hex.slice(i, i + 2), 16) / 255
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const css = readFileSync('src/styles/tokens.css', 'utf8')
for (const selector of ['.light', '.dark']) {
  test(selector + ' text, controls and focus contrast', () => {
    const block = css.split(selector + ' {')[1].split('}')[0]
    const colors = Object.fromEntries(
      Array.from(block.matchAll(/--([\w-]+):\s*(#[a-f\d]{6});/ig), match => [match[1], match[2]]),
    )
    function check(ink: string, ground: string, minimum = 4.5) {
      const a = luminance(colors[ink])
      const b = luminance(colors[ground])
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
      expect(ratio, ink + ' on ' + ground).toBeGreaterThanOrEqual(minimum)
    }
    for (const ground of ['background', 'surface', 'elevated']) {
      for (const ink of ['foreground', 'muted', 'accent-ink', 'success', 'warning', 'error', 'disabled']) {
        check(ink, ground)
      }
      check('interactive', ground, 3)
      check('focus', ground, 3)
    }
    for (const ground of ['accent', 'hover', 'active']) check('on-accent', ground)
    check('foreground', 'selection')
    check('code-ink', 'code')
    check('focus', 'code', 3)
  })
}
