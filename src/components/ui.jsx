import { Children, useEffect, useMemo, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/** Small uppercase label with a leading rule. */
export function Eyebrow({ children, className = '' }) {
  return <span className={`eyebrow ${className}`}>{children}</span>
}

/**
 * Standard section header: eyebrow + big display title on the left,
 * optional supporting copy / action on the right.
 */
export function SectionHead({ eyebrow, title, children, align = 'split', className = '' }) {
  return (
    <div
      data-reveal
      className={`mb-8 sm:mb-12 lg:mb-16 ${
        align === 'split'
          ? 'grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16'
          : 'mx-auto max-w-3xl text-center'
      } ${className}`}
    >
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-tight text-fg">
          {title}
        </h2>
      </div>
      {children && <div className="text-base leading-relaxed text-fg-2 sm:text-lg">{children}</div>}
    </div>
  )
}

// "₹22L+" → { pre: '₹', num: 22, suf: 'L+' }
function parseStat(value) {
  const m = String(value).match(/^(\D*?)([\d.,]+)(\D*)$/)
  if (!m) return null
  return { pre: m[1], num: parseFloat(m[2].replace(/,/g, '')), suf: m[3] }
}

/** Counts up from 0 the first time it scrolls into view. */
export function CountUp({ value, className = '' }) {
  const parsed = useMemo(() => parseStat(value), [value])
  const reduced = usePrefersReducedMotion()
  const ref = useRef(null)
  const [n, setN] = useState(parsed && !reduced ? 0 : parsed?.num)

  useEffect(() => {
    if (!parsed || reduced) {
      setN(parsed?.num)
      return
    }
    const el = ref.current
    let raf = 0
    const run = () => {
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1500)
        setN(parsed.num * (p === 1 ? 1 : 1 - Math.pow(2, -10 * p)))
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    if (!('IntersectionObserver' in window)) {
      setN(parsed.num)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect()
          run()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [parsed, reduced])

  if (!parsed) return <span className={className}>{value}</span>
  return (
    <span ref={ref} className={className} aria-label={String(value)}>
      <span aria-hidden="true">
        {parsed.pre}
        {Math.round(n)}
        {parsed.suf}
      </span>
    </span>
  )
}

/** Hairline-divided grid of big animated numbers. */
export function StatsGrid({ items, cols = 'lg:grid-cols-4' }) {
  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line ${cols}`}
    >
      {items.map((s, i) => (
        <div
          key={s.label}
          data-reveal
          style={{ '--d': `${i * 70}ms` }}
          className="spotlight bg-ink px-6 py-9 sm:px-8 sm:py-12"
        >
          <CountUp
            value={s.value}
            className="block font-display text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-none tracking-tight text-fg"
          />
          <span className="mt-3 block text-xs font-medium uppercase tracking-[0.14em] text-fg-3 sm:text-sm">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  )
}

/**
 * Swipeable card row on phones/tablets (scroll-snap + dots); on `lg`+ it is just a
 * wrapper, so pass the desktop layout via `className` using `lg:` utilities
 * (e.g. "lg:grid lg:grid-cols-2 lg:gap-6"). Children are the cards.
 */
export function SnapCarousel({ as: Tag = 'div', label, className = '', snapWidth = '86%', children }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const reduced = usePrefersReducedMotion()
  const count = Children.toArray(children).length

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const kids = el.children
      if (!kids.length) return
      const base = kids[0].offsetLeft
      const left = el.scrollLeft
      if (left + el.clientWidth >= el.scrollWidth - 2) return setActive(kids.length - 1)
      let best = 0
      let bestD = Infinity
      for (let i = 0; i < kids.length; i++) {
        const d = Math.abs(kids[i].offsetLeft - base - left)
        if (d < bestD) {
          bestD = d
          best = i
        }
      }
      setActive(best)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  // Native lazy-loading measures distance from the viewport, so cards further along a
  // horizontal row can stay unloaded even when the row is on screen. When a *scrollable*
  // row nears the viewport, load all of its images at once so swiping never waits.
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        if (el.scrollWidth <= el.clientWidth + 4) return // desktop layout: keep normal lazy loading
        el.querySelectorAll('img[loading="lazy"]').forEach((img) => {
          img.loading = 'eager'
        })
      },
      { rootMargin: '700px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const goTo = (i) => {
    const el = ref.current
    const kids = el?.children
    if (!kids?.[i]) return
    el.scrollTo({ left: kids[i].offsetLeft - kids[0].offsetLeft, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <>
      <Tag
        ref={ref}
        role={Tag === 'div' ? 'region' : undefined}
        aria-label={label}
        className={`snap-row ${className}`}
        style={{ '--snap-w': snapWidth }}
      >
        {children}
      </Tag>
      {count > 1 && (
        <div className="mt-4 flex items-center justify-center lg:hidden">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`${label}: show ${i + 1} of ${count}`}
              aria-current={i === active ? 'true' : undefined}
              className="grid h-8 min-w-6 place-items-center px-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? 'w-6 bg-accent' : 'w-1.5 bg-white/25'
                }`}
              />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
