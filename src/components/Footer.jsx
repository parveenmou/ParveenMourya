import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, Check, Copy } from 'lucide-react'
import ContactButtons from './ContactButtons.jsx'
import { EMAIL } from '../data/contact.js'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Work' },
]

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked — the mailto link above still works */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="btn btn-ghost btn-sm"
      aria-label={copied ? 'Email copied' : 'Copy email address'}
    >
      {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]"
      />

      <div className="wrap relative py-14 sm:py-20 lg:py-28">
        <div data-reveal>
          <span className="eyebrow">Let's talk</span>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6.5vw,5.5rem)] font-semibold leading-[1] tracking-tight text-fg">
            Have a project in mind?{' '}
            <span className="serif-accent text-[1.08em]">Let's make it sell.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2">
            Websites, ad campaigns or AI automation — tell me what you're building and I'll take it from there.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href={`mailto:${EMAIL}`}
              className="break-all font-display text-2xl font-medium text-fg underline decoration-accent decoration-2 underline-offset-[10px] transition-colors hover:text-accent sm:text-4xl"
            >
              {EMAIL}
            </a>
            <CopyEmail />
          </div>
        </div>

        <div data-reveal className="mt-14" style={{ '--d': '100ms' }}>
          <ContactButtons exclude={['email']} />
        </div>
      </div>

      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-6 py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-fg">Mr. Parveen Kumar</p>
            <p className="mt-1 text-fg-3">
              © {new Date().getFullYear()} · Designed &amp; built by Parveen Kumar
            </p>
          </div>

          <nav aria-label="Footer" className="flex items-center gap-6 text-fg-2">
            {LINKS.map((l) => (
              <Link key={l.to} to={l.to} className="transition-colors hover:text-accent">
                {l.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="btn btn-ghost btn-sm self-start sm:self-auto"
          >
            Back to top
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
