import { useEffect, useMemo, useRef, useState } from 'react'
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
      className={`mb-12 lg:mb-16 ${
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
