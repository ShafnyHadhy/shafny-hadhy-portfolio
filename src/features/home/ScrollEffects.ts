// Batch reads before writes. Only visible stories participate, never the React render loop.
export function trackStories(root: Element) {
  const visible = new Set<HTMLElement>()
  const stories = root.querySelectorAll<HTMLElement>('.flagship, .companion, #experience')
  let frame = 0
  function paint() {
    frame = 0
    const viewport = innerHeight
    const values = Array.from(visible, element => {
      const { top, height } = element.getBoundingClientRect()
      // Begin below centre. The final state is reached while the story is still readable.
      const progress = Math.min(1, Math.max(0, (viewport * .75 - top) / (height + viewport * .28)))
      return { element, progress }
    })
    for (const { element, progress } of values) {
      element.style.setProperty('--travel', progress.toFixed(4))
      const phase = String(Math.min(3, Math.floor(progress * 4)))
      if (element.dataset.phase !== phase) element.dataset.phase = phase
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint)
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!(target instanceof HTMLElement)) continue
      if (isIntersecting) visible.add(target)
      else visible.delete(target)
    }
    if (visible.size) {
      window.addEventListener('scroll', schedule, { passive: true })
      schedule()
    } else window.removeEventListener('scroll', schedule)
  })
  stories.forEach(story => observer.observe(story))
  window.addEventListener('resize', schedule)
  return () => {
    observer.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', schedule)
    window.removeEventListener('scroll', schedule)
    stories.forEach(element => {
      element.style.removeProperty('--travel')
      delete element.dataset.phase
    })
  }
}
