// The flying copy lives in the top layer, outside the clipped panel surface.
export function animatePanel(dialog: HTMLDialogElement, reverse: boolean, finish?: () => void) {
  const surface = dialog.querySelector<HTMLElement>('.spread')!
  const source = dialog.closest('.mechanical')?.querySelector<HTMLImageElement>('.key.' + surface.dataset.kind + ' img')
  const target = dialog.querySelector<HTMLImageElement>('.object img')
  const a = source?.getBoundingClientRect()
  const box = dialog.getBoundingClientRect()
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const animations: Animation[] = []
  let ghost: HTMLImageElement | undefined
  let cancelled = false

  function cleanup() {
    cancelled = true
    motion.removeEventListener('change', complete)
    animations.forEach(animation => animation.cancel())
    ghost?.remove()
    if (target) target.style.visibility = ''
  }
  function complete() {
    if (cancelled) return
    cleanup()
    finish?.()
  }
  if (motion.matches) {
    complete()
    return cleanup
  }
  const options: KeyframeAnimationOptions = {
    direction: reverse ? 'reverse' : 'normal', duration: reverse ? 330 : 570,
    easing: 'cubic-bezier(.2,.78,.18,1)', fill: 'both',
  }
  if (!source || !a || !target || a.top < 0 || a.bottom > innerHeight || dialog.scrollTop) {
    animations.push(surface.animate([{ opacity: 0 }, { opacity: 1 }], { ...options, duration: 150 }))
  } else {
    const b = target.getBoundingClientRect()
    const x = a.left + a.width / 2
    const y = a.top + a.height / 2
    const dx = x - b.left - b.width / 2
    const dy = y - b.top - b.height / 2
    const scale = a.width / Math.min(b.width, b.height * source.width / source.height)
    ghost = new Image()
    ghost.src = source.currentSrc || source.src
    ghost.alt = ''
    ghost.inert = true
    Object.assign(ghost.style, {
      position: 'fixed', pointerEvents: 'none', objectFit: 'contain', maxWidth: 'none',
      left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px',
    })
    dialog.append(ghost)
    target.style.visibility = 'hidden'
    const inset = [y - box.top, box.right - x, box.bottom - y, x - box.left]
      .map(value => Math.max(0, value * .88) + 'px').join(' ')
    animations.push(ghost.animate([
      { transform: `translate(${dx}px,${dy}px) scale(${scale})` }, { transform: 'none' },
    ], options), surface.animate([
      { clipPath: `inset(${inset} round 20px)`, opacity: 0 },
      { clipPath: 'inset(0px round 20px)', opacity: 1 },
    ], options))
    for (const element of surface.querySelectorAll('.copy > *, .diagram, .outcome')) {
      animations.push(element.animate([{opacity: 0, transform: 'translateY(9px)'}, {opacity: 1, transform: 'none'}],
        { ...options, delay: reverse ? 0 : 225, duration: reverse ? 130 : 340 }))
    }
  }
  motion.addEventListener('change', complete)
  void Promise.allSettled(animations.map(animation => animation.finished)).then(complete)
  return cleanup
}
