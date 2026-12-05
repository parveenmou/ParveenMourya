import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import ContactButtons from './ContactButtons.jsx'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function ContactModal({ open, onClose }) {
  const dialogRef = useRef(null)
  const closeRef = useRef(null)

  // Esc to close, scroll lock, focus trap, and focus restore.
  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    closeRef.current?.focus()

    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      const items = dialogRef.current?.querySelectorAll(FOCUSABLE)
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-[500] flex items-start justify-center overflow-y-auto bg-black/80 px-3 py-6 backdrop-blur-md sm:items-center"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="modal-in relative my-auto w-full max-w-3xl rounded-3xl border border-line-2 bg-ink-2 p-6 shadow-2xl sm:p-10"
      >
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-full border border-line-2 text-fg transition-colors hover:bg-white/10"
        >
          <X className="size-5" />
        </button>

        <div className="mb-8 pr-12">
          <span className="eyebrow">Get in touch</span>
          <h2
            id="contact-title"
            className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-5xl"
          >
            Let's <span className="serif-accent text-[1.1em]">connect.</span>
          </h2>
          <p className="mt-3 text-fg-2">Ready to start your project? Pick whichever channel suits you.</p>
        </div>

        <ContactButtons />
      </div>
    </div>
  )
}
