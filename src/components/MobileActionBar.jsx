import { useEffect, useState } from 'react'
import { Phone } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { PHONE_TEL, WHATSAPP } from '../data/contact.js'

/**
 * Phone-only sticky action bar (WhatsApp + Call) within thumb reach.
 * Appears once the visitor scrolls past the hero, and steps aside when the footer's
 * own contact block is on screen. Sits below the nav (z-50), the full-screen menu
 * (z-40) and the contact modal (z-500), so those always cover it.
 */
export default function MobileActionBar() {
  const [scrolled, setScrolled] = useState(false)
  const [atFooter, setAtFooter] = useState(false)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      setScrolled(window.scrollY > 520)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting), { threshold: 0 })
    io.observe(footer)
    return () => io.disconnect()
  }, [])

  const visible = scrolled && !atFooter

  return (
    <div
      inert={!visible}
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 md:hidden ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <div className="mx-auto flex max-w-md gap-2 rounded-2xl border border-line-2 bg-ink/85 p-2 shadow-[0_-12px_40px_rgb(0_0_0/0.55)] backdrop-blur-xl">
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-[1.7] items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-sm font-semibold text-[#062b12] transition-transform active:scale-[0.97]"
        >
          <WhatsAppIcon className="size-5" />
          Chat on WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href={`tel:${PHONE_TEL}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line-2 bg-white/[0.05] py-3.5 text-sm font-semibold text-fg transition-transform active:scale-[0.97]"
        >
          <Phone className="size-4" />
          Call
        </a>
      </div>
    </div>
  )
}
