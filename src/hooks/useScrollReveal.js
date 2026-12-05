import { useEffect } from 'react'

/**
 * Adds `is-in` to every `[data-reveal]` element the first time it scrolls into
 * view. Re-runs when `key` changes (e.g. the route), so it also covers content
 * that mounts after navigation. Stagger with style={{ '--d': '120ms' }}.
 */
export default function useScrollReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])
}
