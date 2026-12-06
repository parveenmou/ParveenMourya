import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { EMAIL, PHONE_TEL, WHATSAPP } from '../data/contact.js'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Work' },
]

export default function Navbar({ onOpenContact }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const { pathname } = useLocation()

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname])

  // Scrolled state + reading-progress hairline (rAF-throttled).
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      setScrolled(y > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      progressRef.current?.style.setProperty('--p', max > 0 ? Math.min(1, y / max) : 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [pathname])

  // Mobile menu: lock scroll + Esc to close.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const desktopLink = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive ? 'bg-white/10 text-fg' : 'text-fg-2 hover:text-fg'
    }`

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-5 sm:pt-4">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border p-1.5 backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
            scrolled || open
              ? 'border-line-2 bg-ink/80 shadow-[0_10px_40px_rgb(0_0_0/0.55)]'
              : 'border-line bg-ink/40'
          }`}
        >
          <Link to="/" aria-label="Parveen Kumar — home" className="flex items-center gap-2.5 rounded-full pr-3">
            <span className="grid size-10 place-items-center rounded-full bg-accent font-display text-sm font-bold tracking-tight text-ink">
              PK
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-fg min-[370px]:block">Parveen Kumar</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === '/'} className={desktopLink}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            {/* Always-visible primary action; steps aside while the full-screen menu (which has its own) is open. */}
            <button
              onClick={onOpenContact}
              className={`btn btn-primary btn-sm ${open ? 'max-md:invisible' : ''}`}
            >
              Let's talk
              <ArrowUpRight className="size-4" />
            </button>
            <button
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full border border-line-2 text-fg md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu — full-screen overlay */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-ink/95 px-6 pb-10 pt-28 backdrop-blur-2xl transition-opacity duration-300 md:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="flex flex-1 flex-col justify-center gap-2">
          {LINKS.map((l, i) => (
            <li
              key={l.to}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }}
              className={`transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
            >
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `flex items-baseline gap-4 border-b border-line py-4 font-display text-5xl font-semibold tracking-tight ${
                    isActive ? 'text-accent' : 'text-fg'
                  }`
                }
              >
                <span className="text-sm font-medium tabular-nums text-fg-3">0{i + 1}</span>
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-4 text-sm font-semibold text-[#062b12] transition-transform active:scale-[0.97]"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center justify-center gap-2 rounded-2xl border border-line-2 bg-white/[0.05] py-4 text-sm font-semibold text-fg transition-transform active:scale-[0.97]"
            >
              <Phone className="size-4" />
              Call me
            </a>
          </div>
          <button
            onClick={() => {
              setOpen(false)
              onOpenContact()
            }}
            className="btn btn-primary w-full py-4"
          >
            Let's talk
            <ArrowUpRight className="size-4" />
          </button>
          <a href={`mailto:${EMAIL}`} className="block py-1 text-center text-sm text-fg-3">
            {EMAIL}
          </a>
        </div>
      </div>
    </>
  )
}
