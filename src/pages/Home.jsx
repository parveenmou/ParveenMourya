import { Link } from 'react-router-dom'
import { ArrowUpRight, Lock } from 'lucide-react'
import asset from '../utils/asset.js'
import LazyImage from '../components/LazyImage.jsx'
import ToolLogo from '../components/ToolLogo.jsx'
import useTypewriter from '../hooks/useTypewriter.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import usePageMeta from '../hooks/usePageMeta.js'
import { SectionHead, SnapCarousel, StatsGrid } from '../components/ui.jsx'
import {
  FaqSection,
  OfferSection,
  ProcessSection,
  SystemsSection,
  TestimonialsSection,
} from '../components/HomeSections.jsx'
import { WHATSAPP_AUDIT } from '../data/contact.js'
import {
  TYPEWRITER_WORDS,
  HERO_METRICS,
  HERO_BADGES,
  STATS_BAR,
  TOOLS,
  SERVICES,
  FEATURED_PROJECTS,
} from '../data/home.js'

/* ---------- Project visuals ---------- */

function BrowserFrame({ src, domain, title }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line-2 bg-ink-3 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.85)] transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
      <div className="flex items-center gap-3 border-b border-line bg-ink-4 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2.5 rounded-full bg-white/15" />
          <i className="size-2.5 rounded-full bg-white/15" />
          <i className="size-2.5 rounded-full bg-white/15" />
        </span>
        <span className="mx-auto flex min-w-0 max-w-[70%] flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-1 text-xs text-fg-3">
          <Lock className="size-3 shrink-0" />
          <span className="truncate">{domain}</span>
        </span>
        <span className="w-9" aria-hidden="true" />
      </div>
      <div className="relative aspect-[8/5] overflow-hidden bg-ink-3">
        <LazyImage
          src={src}
          variants={[640]}
          fullWidth={960}
          sizes="(min-width: 1024px) 640px, calc(88vw - 24px)"
          width={960}
          height={600}
          alt={`${title} website — desktop view`}
          className="size-full object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
    </div>
  )
}

function PhoneFrame({ src, title, side }) {
  return (
    <div
      className={`absolute -bottom-6 w-[20%] min-w-[72px] overflow-hidden rounded-[1.25rem] border-[4px] border-ink-4 bg-ink-4 shadow-[0_20px_50px_rgb(0_0_0/0.7)] ring-1 ring-line-2 transition-transform duration-700 ease-out group-hover:-translate-y-3 sm:rounded-[1.6rem] sm:border-[5px] ${
        side === 'left' ? 'left-3 sm:left-8' : 'right-3 sm:right-8'
      }`}
    >
      <div className="relative">
        <LazyImage
          src={src}
          variants={[280]}
          fullWidth={560}
          sizes="(min-width: 1024px) 130px, 80px"
          width={560}
          height={1073}
          alt={`${title} website — mobile view`}
          className="block aspect-[560/1073] w-full object-cover object-top"
        />
      </div>
    </div>
  )
}

function ProjectCase({ p, index }) {
  const flip = index % 2 === 1
  return (
    <article
      data-reveal
      className="group grid items-center gap-10 max-lg:content-start max-lg:items-start max-lg:gap-5 max-lg:rounded-3xl max-lg:border max-lg:border-line max-lg:bg-ink max-lg:p-3 max-lg:pb-6 lg:grid-cols-12 lg:gap-14"
    >
      {/* Visual: mouse users can click it; keyboard / screen-reader users get the CTA below. */}
      <a
        href={p.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className={`relative block pb-6 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}
      >
        <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-accent/0 blur-3xl transition-colors duration-700 group-hover:bg-accent/[0.09]" />
        <div className="relative">
          <BrowserFrame src={p.desktop} domain={p.domain} title={p.title} />
          <PhoneFrame src={p.mobile} title={p.title} side={flip ? 'left' : 'right'} />
        </div>
      </a>

      <div className="max-lg:px-3 lg:col-span-5">
        <div className="flex items-center gap-3 text-sm text-fg-3">
          <span className="font-display tabular-nums text-fg-2">0{index + 1}</span>
          <span className="h-px w-8 bg-line-2" aria-hidden="true" />
          <span>{p.domain}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-semibold leading-tight tracking-tight text-fg sm:text-4xl lg:mt-5 lg:text-4xl">
          {p.title}
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-fg-2 sm:text-base lg:mt-4">{p.desc}</p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-6 max-lg:w-full max-lg:py-4 lg:mt-8">
          Visit live site
          <ArrowUpRight className="size-4" />
          <span className="sr-only"> — {p.title} (opens in a new tab)</span>
        </a>
      </div>
    </article>
  )
}

/* Isolated so the per-keystroke state updates re-render only this line, not the whole page. */
function RoleTicker() {
  const reduced = usePrefersReducedMotion()
  const typed = useTypewriter(TYPEWRITER_WORDS)
  return (
    <>
      <span className="font-medium uppercase tracking-[0.16em] text-fg-3">I am a</span>
      {reduced ? (
        <span className="font-display text-lg text-fg">{TYPEWRITER_WORDS.join(' · ')}</span>
      ) : (
        <span className="caret font-display text-xl text-fg" aria-label={TYPEWRITER_WORDS.join(', ')}>
          <span aria-hidden="true">{typed}</span>
        </span>
      )}
    </>
  )
}

/* ---------- Page ---------- */

export default function Home() {
  usePageMeta(
    'Mr. Parveen Kumar | Web Developer & Meta Ads Manager',
    'Parveen Kumar helps clothing and e-commerce brands sell more with Shopify websites and Meta Ads, and run smoother with AI automation like WhatsApp billing and inventory systems.',
  )

  return (
    <>
      {/* ===== HERO ===== */}
      <section id="home" className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-40 lg:pb-24 lg:pt-44">
        <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[720px]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-40 top-8 size-[560px] rounded-full bg-accent/10 blur-[140px]"
          aria-hidden="true"
        />

        <div className="wrap relative grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-8">
          <div>
            <div
              data-reveal
              className="inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-white/[0.03] py-1.5 pl-3 pr-4 text-sm text-fg-2"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/60" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Available for new projects
            </div>

            <h1
              data-reveal
              style={{ '--d': '80ms' }}
              className="mt-7 font-display text-[clamp(2.6rem,6vw,5.25rem)] font-semibold leading-[0.98] tracking-tight text-fg"
            >
              I build websites, run ads &amp;{' '}
              <span className="serif-accent text-[1.1em]">automate the rest.</span>
            </h1>

            <p
              data-reveal
              style={{ '--d': '160ms' }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-fg-2 sm:text-xl"
            >
              I help clothing and e-commerce brands sell more with Shopify and Meta Ads — then run
              smoother with AI automation, from WhatsApp billing to inventory systems.
            </p>

            <div data-reveal style={{ '--d': '230ms' }} className="mt-8 flex items-baseline gap-3 text-sm">
              <RoleTicker />
            </div>

            <div data-reveal style={{ '--d': '300ms' }} className="mt-10 flex flex-wrap gap-3">
              <a
                href={WHATSAPP_AUDIT}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary max-sm:flex-1 max-sm:py-4"
              >
                Get a free audit
                <ArrowUpRight className="size-4" />
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
              <Link to="/projects" className="btn btn-ghost max-sm:flex-1 max-sm:py-4">
                View my work
              </Link>
            </div>

            <ul data-reveal style={{ '--d': '360ms' }} className="mt-10 flex flex-wrap gap-2.5">
              {HERO_BADGES.map(({ icon: Icon, label }) => (
                <li key={label} className="chip py-1.5">
                  <Icon className="size-3.5 text-accent" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          {/* Portrait */}
          <div
            data-reveal
            style={{ '--d': '150ms' }}
            className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none lg:justify-self-end"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-accent/15 blur-3xl" aria-hidden="true" />
            <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line-2 bg-ink-3 sm:aspect-[4/5]">
              <img
                src={asset('/hero-portrait.webp')}
                width="706"
                height="882"
                fetchPriority="high"
                alt="Portrait of Parveen Kumar, web developer and Meta Ads manager"
                className="size-full object-cover object-[50%_22%] sm:object-center"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent" />

              <Link
                to="/about"
                className="group absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink/60 p-4 backdrop-blur-xl transition-colors hover:border-accent/40"
              >
                <span className="min-w-0">
                  <span className="block text-[0.65rem] font-medium uppercase leading-snug tracking-[0.14em] text-fg-3 sm:text-[0.7rem]">
                    Web Developer &amp; Meta Ads Manager
                  </span>
                  <span className="mt-0.5 block font-display text-lg font-semibold text-fg">
                    Mr. Parveen Kumar
                  </span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                  <span className="sr-only">Know more about me</span>
                </span>
              </Link>
            </div>

            {/* Phones: a tidy, static 2-up row under the photo. sm+: floating chips over the photo edges. */}
            <div className="mt-3 grid grid-cols-2 gap-3 sm:contents">
              {HERO_METRICS.map(({ icon: Icon, value, label }, i) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 rounded-2xl border border-line-2 bg-ink-3 p-3 sm:absolute sm:bg-ink/80 sm:py-3 sm:pl-3 sm:pr-5 sm:shadow-2xl sm:backdrop-blur-xl ${
                    i === 0 ? 'float-y sm:-left-10 sm:top-10' : 'float-y-slow sm:-right-8 sm:top-[44%]'
                  }`}
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xl font-semibold leading-none text-fg">{value}</span>
                    <span className="mt-1 block text-[0.65rem] font-medium uppercase tracking-wider text-fg-3 sm:text-[0.7rem]">
                      {label}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== TOOLS MARQUEE ===== */}
      <section aria-label="Tools and platforms I work with" className="border-y border-line bg-ink-2/60 py-8">
        <p className="wrap mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-fg-3">
          Tools &amp; platforms I work with
        </p>
        <div className="marquee">
          <div className="marquee-track">
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <div
                key={`${t.label}-${i}`}
                aria-hidden={i >= TOOLS.length ? 'true' : undefined}
                className="marquee-item flex items-center gap-3"
              >
                <ToolLogo name={t.icon} decorative className="size-9 rounded-lg" />
                <span className="font-display text-lg font-medium text-fg-2">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section aria-label="Results at a glance" className="wrap py-12 sm:py-16 lg:py-24">
        <StatsGrid items={STATS_BAR} />
      </section>

      {/* ===== SERVICES ===== */}
      <section id="services" className="pb-14 sm:pb-20 lg:pb-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Services"
            title={
              <>
                Build. Scale. <span className="serif-accent text-[1.08em]">Automate.</span>
              </>
            }
          >
            I build high-performing websites, scale profitable ads, and automate workflows with AI.
          </SectionHead>

          <SnapCarousel as="ol" label="Services" className="lg:border-t lg:border-line" snapWidth="88%">
            {SERVICES.map((s, i) => (
              <li
                key={s.title}
                data-reveal
                style={{ '--d': `${i * 80}ms` }}
                className="group spotlight grid content-start gap-6 max-lg:rounded-3xl max-lg:border max-lg:border-line max-lg:bg-ink-2/60 max-lg:p-6 lg:grid-cols-[3.5rem_minmax(0,1.2fr)_minmax(0,1fr)_12rem] lg:gap-10 lg:border-b lg:border-line lg:py-14"
              >
                <span className="font-display text-sm tabular-nums text-fg-3">0{i + 1}</span>

                <div>
                  <span className="eyebrow">{s.tag}</span>
                  <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-fg transition-colors duration-300 group-hover:text-accent sm:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-fg-2">{s.desc}</p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-fg-3">{s.listLabel}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <li key={it} className="chip">
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-fg-3">{s.poweredLabel}</p>
                  <ul className="mt-3 flex gap-2">
                    {s.logos.map((logo) => (
                      <li key={logo.label}>
                        <ToolLogo
                          name={logo.icon}
                          label={logo.label}
                          className="size-10 rounded-xl transition-transform duration-300 group-hover:-translate-y-1"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </SnapCarousel>
        </div>
      </section>

      {/* ===== SYSTEMS I'VE BUILT ===== */}
      <SystemsSection />

      {/* ===== SELECTED WORK ===== */}
      <section id="work" className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Selected work"
            title={
              <>
                What I've built &amp; <span className="serif-accent text-[1.08em]">scaled.</span>
              </>
            }
          >
            <p>A showcase of selected projects across development, marketing, and AI automation.</p>
            <Link to="/projects" className="btn btn-ghost mt-6">
              All projects &amp; experience
              <ArrowUpRight className="size-4" />
            </Link>
          </SectionHead>

          <SnapCarousel label="Selected work" className="lg:space-y-32" snapWidth="88%">
            {FEATURED_PROJECTS.map((p, i) => (
              <ProjectCase key={p.title} p={p} index={i} />
            ))}
          </SnapCarousel>
        </div>
      </section>

      {/* ===== HOW I WORK / PROOF / OFFER / FAQ ===== */}
      <ProcessSection />
      <TestimonialsSection />
      <OfferSection />
      <FaqSection />
    </>
  )
}
