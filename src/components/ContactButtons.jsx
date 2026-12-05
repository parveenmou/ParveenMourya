import { ArrowUpRight, Instagram, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react'
import {
  EMAIL,
  INSTAGRAM,
  LINKEDIN,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP,
} from '../data/contact.js'

const CHANNELS = [
  { key: 'email', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail, primary: true },
  { key: 'whatsapp', label: 'WhatsApp', value: 'Chat instantly', href: WHATSAPP, Icon: MessageCircle, external: true },
  { key: 'phone', label: 'Phone', value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}`, Icon: Phone },
  { key: 'linkedin', label: 'LinkedIn', value: "Let's connect", href: LINKEDIN, Icon: Linkedin, external: true },
  { key: 'instagram', label: 'Instagram', value: '@mr.mourya_webntech', href: INSTAGRAM, Icon: Instagram, external: true },
]

/**
 * One consistent set of contact channels, used in the footer and the modal.
 * `exclude` hides channels by key (the footer already shows the email prominently).
 */
export default function ContactButtons({ exclude = [] }) {
  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {CHANNELS.filter((c) => !exclude.includes(c.key)).map(({ key, label, value, href, Icon, primary, external }) => (
          <li key={key} className={primary ? 'sm:col-span-2' : ''}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group spotlight flex items-center gap-4 rounded-2xl border p-4 transition-colors sm:p-5 ${
                primary
                  ? 'border-accent/40 bg-accent/[0.06] hover:border-accent'
                  : 'border-line bg-ink-3 hover:border-line-2'
              }`}
            >
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-full ${
                  primary ? 'bg-accent text-ink' : 'bg-white/[0.06] text-fg'
                }`}
              >
                <Icon className="size-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs font-medium uppercase tracking-[0.14em] text-fg-3">{label}</span>
                <span className="block break-words text-base font-medium text-fg">{value}</span>
              </span>
              <ArrowUpRight className="size-5 shrink-0 text-fg-3 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-fg-3 sm:justify-start">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60"></span>
          <span className="relative inline-flex size-2 rounded-full bg-accent"></span>
        </span>
        Typically responds within 24 hours
      </p>
    </div>
  )
}
