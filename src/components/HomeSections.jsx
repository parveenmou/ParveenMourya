import { ArrowUpRight, CheckCheck, FileText, Mail, Plus } from 'lucide-react'
import LazyImage from './LazyImage.jsx'
import { Eyebrow, SectionHead, SnapCarousel } from './ui.jsx'
import { WhatsAppIcon } from './BrandIcons.jsx'
import { EMAIL, WHATSAPP_AUDIT } from '../data/contact.js'
import { FAQS, MORE_SYSTEMS, OFFER, PROCESS_STEPS, SYSTEMS, TESTIMONIALS } from '../data/home.js'

/* ---------- Illustrative mock UIs (sample data — swap for real screenshots via `image`) ---------- */

function ChatBubble({ text, file, size, time }) {
  return (
    <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-line bg-ink-4 p-3">
      <p className="text-sm text-fg">{text}</p>
      <div className="mt-2 flex items-center gap-3 rounded-xl bg-ink-2 p-2.5">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
          <FileText className="size-5" />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-xs font-medium text-fg">{file}</span>
          <span className="block text-[0.65rem] text-fg-3">{size}</span>
        </span>
      </div>
      <p className="mt-1.5 flex items-center justify-end gap-1 text-[0.65rem] text-fg-3">
        {time}
        <CheckCheck className="size-3.5 text-[#25D366]" />
      </p>
    </div>
  )
}

function WhatsAppMock() {
  return (
    <div className="mx-auto w-full max-w-xs overflow-hidden rounded-2xl border border-line-2 bg-ink-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)]">
      <div className="flex items-center gap-3 border-b border-line bg-ink-4 px-4 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-[#25D366] text-white">
          <WhatsAppIcon className="size-5" />
        </span>
        <span>
          <span className="block text-sm font-semibold text-fg">Your Store</span>
          <span className="block text-xs text-fg-3">Business account</span>
        </span>
      </div>
      <div className="space-y-3 p-4">
        <ChatBubble text="Hi Priya, your bill #1042 is ready." file="Bill_1042.pdf" size="PDF · 84 KB" time="10:42" />
        <ChatBubble text="Your report for October is ready." file="Report_Oct.pdf" size="PDF · 112 KB" time="10:43" />
      </div>
    </div>
  )
}

const STOCK = [
  { name: 'Oversized Tee', variant: 'Black · M', qty: 48, pct: 80, state: 'ok' },
  { name: 'Oversized Tee', variant: 'Black · L', qty: 6, pct: 12, state: 'low' },
  { name: 'Zip Hoodie', variant: 'Grey · L', qty: 24, pct: 42, state: 'ok' },
  { name: 'Cargo Joggers', variant: 'Olive · 32', qty: 0, pct: 0, state: 'out' },
]

function InventoryMock() {
  return (
    <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-line-2 bg-ink-2 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)]">
      <div className="flex items-center justify-between border-b border-line bg-ink-4 px-4 py-3">
        <span className="text-sm font-semibold text-fg">Inventory</span>
        <span className="chip py-1">
          <span className="size-1.5 rounded-full bg-accent" />
          Live
        </span>
      </div>
      <ul className="divide-y divide-line">
        {STOCK.map((r) => (
          <li key={r.name + r.variant} className="grid grid-cols-[1fr_4.5rem_3rem] items-center gap-3 px-4 py-3">
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium text-fg">{r.name}</span>
              <span className="block text-xs text-fg-3">{r.variant}</span>
            </span>
            <span className="h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              <span
                className={`block h-full rounded-full ${r.state === 'low' ? 'bg-accent' : 'bg-white/45'}`}
                style={{ width: `${r.pct}%` }}
              />
            </span>
            <span className="text-right">
              <span className="block font-display text-sm font-semibold tabular-nums text-fg">{r.qty}</span>
              {r.state !== 'ok' && (
                <span className={`block text-[0.65rem] uppercase tracking-wide ${r.state === 'low' ? 'text-accent' : 'text-fg-3'}`}>
                  {r.state}
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SystemVisual({ s }) {
  if (s.image) {
    return (
      <div className="relative mx-auto aspect-[4/3] max-h-80 w-full overflow-hidden rounded-xl border border-line-2 bg-ink-4">
        <LazyImage
          src={s.image}
          alt={`${s.title} — screenshot`}
          className="size-full object-cover object-top"
        />
      </div>
    )
  }
  return s.visual === 'whatsapp' ? <WhatsAppMock /> : <InventoryMock />
}

/* ---------- Sections ---------- */

export function SystemsSection() {
  return (
    <section id="systems" className="border-t border-line py-14 sm:py-20 lg:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="Systems I've built"
          title={
            <>
              Beyond websites: tools that run the <span className="serif-accent text-[1.08em]">back office.</span>
            </>
          }
        >
          Real tools built for a working clothing brand. They take the repetitive work off the team, so
          people can focus on selling.
        </SectionHead>

        <SnapCarousel label="Systems I've built" className="lg:grid lg:grid-cols-2 lg:gap-6" snapWidth="90%">
          {SYSTEMS.map((s, i) => (
            <article
              key={s.title}
              data-reveal
              style={{ '--d': `${i * 90}ms` }}
              className="group spotlight flex flex-col rounded-3xl border border-line bg-ink-2/60 p-3 sm:p-4"
            >
              {/* Fixed min-height so both cards' text blocks start at the same level. */}
              <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-line bg-ink-3 px-3 py-6 sm:px-8 sm:py-10 lg:min-h-[32rem]">
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
                <div className="relative">
                  <SystemVisual s={s} />
                  {!s.image && (
                    <p className="mt-5 text-center text-[0.7rem] text-fg-3">Illustrative preview · sample data</p>
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-3">
                  <span className="eyebrow">{s.tag}</span>
                  <span className="hidden h-px w-6 bg-line-2 sm:block" aria-hidden="true" />
                  <span>{s.client}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-3xl">
                  {s.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-line pt-5">
                  {[
                    ['The problem', s.problem, 'text-fg-2'],
                    ['What I built', s.built, 'text-fg-2'],
                    ['The result', s.result, 'text-fg'],
                  ].map(([k, v, tone]) => (
                    <div key={k} className="grid gap-1 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-4">
                      <dt className="pt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-fg-3">{k}</dt>
                      <dd className={`text-sm leading-relaxed ${tone}`}>{v}</dd>
                    </div>
                  ))}
                </dl>

                {s.metrics?.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                    {s.metrics.map((m) => (
                      <li key={m.label}>
                        <span className="block font-display text-2xl font-semibold text-accent">{m.value}</span>
                        <span className="text-xs uppercase tracking-wider text-fg-3">{m.label}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                  {s.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </SnapCarousel>

        <div data-reveal className="mt-10 sm:mt-14">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-fg-3">Also built</p>
          <SnapCarousel
            as="ul"
            label="Also built"
            snapWidth="74%"
            className="mt-4 lg:grid lg:grid-cols-3 lg:gap-px lg:overflow-hidden lg:rounded-2xl lg:border lg:border-line lg:bg-line"
          >
            {MORE_SYSTEMS.map((m) => (
              <li key={m.title} className="bg-ink p-5 max-lg:rounded-2xl max-lg:border max-lg:border-line lg:p-6">
                <span className="chip">{m.status}</span>
                <h4 className="mt-4 font-display text-lg font-semibold text-fg">{m.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{m.desc}</p>
              </li>
            ))}
          </SnapCarousel>
        </div>
      </div>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section id="process" className="border-t border-line py-14 sm:py-20 lg:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="How I work"
          title={
            <>
              From first call to <span className="serif-accent text-[1.08em]">live &amp; growing.</span>
            </>
          }
        >
          One person owns your store, your ads and your automation — so nothing gets lost between agencies.
        </SectionHead>

        <ol className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((p, i) => (
            <li
              key={p.title}
              data-reveal
              style={{ '--d': `${i * 80}ms` }}
              className="spotlight flex items-start gap-4 bg-ink p-5 sm:block sm:p-7 lg:p-9"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-accent/40 font-display text-sm tabular-nums text-accent max-sm:bg-accent/10 sm:size-auto sm:place-items-start sm:border-0">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-fg sm:mt-5 sm:text-xl">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-2 sm:mt-3">{p.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* Renders nothing until real quotes are added to TESTIMONIALS in src/data/home.js. */
export function TestimonialsSection() {
  if (!TESTIMONIALS.length) return null
  return (
    <section id="testimonials" className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
      <div className="wrap">
        <SectionHead
          eyebrow="Kind words"
          title={
            <>
              What clients <span className="serif-accent text-[1.08em]">say.</span>
            </>
          }
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t) => (
            <li key={t.name} data-reveal>
              <figure className="h-full rounded-3xl border border-line bg-ink p-8">
                <blockquote className="font-display text-xl leading-snug text-fg">“{t.quote}”</blockquote>
                <figcaption className="mt-6 text-sm">
                  <span className="font-semibold text-fg">{t.name}</span>
                  <span className="text-fg-3"> · {t.role}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function OfferSection() {
  return (
    <section aria-labelledby="offer-title" className="wrap pb-14 sm:pb-20 lg:pb-28">
      <div
        data-reveal
        className="relative overflow-hidden rounded-[2rem] border border-accent/30 bg-ink-2 px-6 py-12 sm:px-12 sm:py-16 lg:flex lg:items-center lg:justify-between lg:gap-12"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-accent/15 blur-[100px]"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <Eyebrow>{OFFER.eyebrow}</Eyebrow>
          <h2
            id="offer-title"
            className="mt-5 text-balance font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-fg"
          >
            {OFFER.title} <span className="serif-accent text-[1.08em]">{OFFER.accent}</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-fg-2 sm:text-lg">{OFFER.text}</p>
        </div>
        <div className="relative mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0 lg:flex-col">
          <a href={WHATSAPP_AUDIT} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <WhatsAppIcon className="size-5" />
            {OFFER.whatsappLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent('Free 15-minute audit')}`}
            className="btn btn-ghost"
          >
            <Mail className="size-4" />
            {OFFER.emailLabel}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function FaqSection() {
  return (
    <section id="faq" className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal>
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.02] tracking-tight text-fg">
            Questions, <span className="serif-accent text-[1.08em]">answered.</span>
          </h2>
          <p className="mt-5 max-w-sm leading-relaxed text-fg-2">
            Something else on your mind? Message me and I will reply within a day.
          </p>
        </div>

        <div data-reveal className="divide-y divide-line border-y border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-medium text-fg [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-2 text-fg-2 transition-transform duration-300 group-open:rotate-45">
                  <Plus className="size-4" />
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-fg-2">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
