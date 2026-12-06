import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from './BrandIcons.jsx'
import { EMAIL, INSTAGRAM, LINKEDIN, PHONE_TEL, WHATSAPP } from '../data/contact.js'

// Official Instagram brand gradient.
const INSTAGRAM_GRADIENT = {
  backgroundImage:
    'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)',
}

// `tile` = classes for the round icon badge (brand colours for the social channels);
// `iconClass` sizes the glyph. The phone number is deliberately NOT shown as text —
// the row just says "Call me" and the number lives only in the tel: link.
const CHANNELS = [
  { key: 'email', label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail, primary: true },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    value: 'Chat instantly',
    href: WHATSAPP,
    Icon: WhatsAppIcon,
    tile: 'bg-[#25D366] text-white',
    iconClass: 'size-6',
    external: true,
  },
  { key: 'phone', label: 'Phone', value: 'Call me', href: `tel:${PHONE_TEL}`, Icon: Phone },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    value: "Let's connect",
    href: LINKEDIN,
    Icon: LinkedInIcon,
    tile: 'bg-[#0A66C2] text-white',
    iconClass: 'size-6',
    external: true,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    value: '@mr.mourya_webntech',
    href: INSTAGRAM,
    Icon: InstagramIcon,
    tile: 'text-white',
    tileStyle: INSTAGRAM_GRADIENT,
    iconClass: 'size-6',
    external: true,
  },
]

/**
 * One consistent set of contact channels, used in the footer and the modal.
 * `exclude` hides channels by key (the footer already shows the email prominently).
 */
export default function ContactButtons({ exclude = [] }) {
  return (
    <div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {CHANNELS.filter((c) => !exclude.includes(c.key)).map(({ key, label, value, href, Icon, primary, external, tile, tileStyle, iconClass }) => (
          <li key={key} className={primary ? 'sm:col-span-2' : ''}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`group spotlight flex items-center gap-4 rounded-2xl border p-4 transition-[color,background-color,border-color,transform] active:scale-[0.985] sm:p-5 ${
                primary
                  ? 'border-accent/40 bg-accent/[0.06] hover:border-accent'
                  : 'border-line bg-ink-3 hover:border-line-2'
              }`}
            >
              <span
                style={tileStyle}
                className={`grid size-12 shrink-0 place-items-center rounded-full ${
                  tile ?? (primary ? 'bg-accent text-ink' : 'bg-white/[0.06] text-fg')
                }`}
              >
                <Icon className={iconClass ?? 'size-5'} />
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
