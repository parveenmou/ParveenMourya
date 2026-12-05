import { useEffect } from 'react'

/**
 * One delegated pointer listener that feeds the cursor position (--mx / --my)
 * to whichever `.spotlight` element is under the pointer. Skipped on touch.
 */
export default function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return
    const onMove = (e) => {
      const el = e.target.closest?.('.spotlight')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}
