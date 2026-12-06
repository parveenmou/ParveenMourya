import { ArrowUpRight, Lock } from 'lucide-react'
import usePageMeta from '../hooks/usePageMeta.js'
import { Eyebrow, SectionHead, StatsGrid } from '../components/ui.jsx'
import { EXPERIENCED_IN, FEATURED, BY_NUMBERS, TIMELINE } from '../data/projects.js'

export default function Projects() {
  usePageMeta(
    'Projects & Experience | Mr. Parveen Kumar',
    "Explore Parveen Kumar's portfolio of websites, Meta Ads, and AI automation projects for brands like Burger Bae, Urban Needs, Decor Bae, and Confidence Clothing.",
  )

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-40 top-10 size-[480px] rounded-full bg-accent/10 blur-[140px]"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <div data-reveal>
            <Eyebrow>Portfolio</Eyebrow>
          </div>
          <h1
            data-reveal
            style={{ '--d': '80ms' }}
            className="mt-6 font-display text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-tight text-fg"
          >
            Projects <span className="serif-accent text-[1.1em]">&amp; experience.</span>
          </h1>
          <p
            data-reveal
            style={{ '--d': '160ms' }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-2 sm:text-xl"
          >
            A showcase of my work, achievements, and the projects that shaped my career in web
            development, digital marketing, and AI solutions.
          </p>
        </div>
      </section>

      {/* ===== EXPERIENCED IN ===== */}
      <section className="border-t border-line py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Expertise"
            title={
              <>
                Experienced <span className="serif-accent text-[1.08em]">in.</span>
              </>
            }
          >
            Core strengths applied to high-performance digital solutions.
          </SectionHead>

          <div className="grid gap-5 md:grid-cols-2">
            {EXPERIENCED_IN.map((e, i) => (
              <article
                key={e.title}
                data-reveal
                style={{ '--d': `${(i % 2) * 80}ms` }}
                className="spotlight flex flex-col rounded-3xl border border-line bg-ink-3 p-7 transition-colors hover:border-line-2 sm:p-9"
              >
                <h3 className="font-display text-2xl font-semibold tracking-tight text-fg">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-2">{e.desc}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {e.meta.split(' | ').map((m) => (
                    <li key={m} className="chip">
                      {m}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Case studies"
            title={
              <>
                Featured <span className="serif-accent text-[1.08em]">projects.</span>
              </>
            }
          >
            Real brands. Real growth. Real results.
          </SectionHead>

          <ol className="border-t border-line">
            {FEATURED.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                className="group spotlight grid gap-6 border-b border-line py-10 lg:grid-cols-[3.5rem_minmax(0,1.3fr)_minmax(0,1fr)_16rem] lg:gap-10 lg:py-12"
              >
                <span className="font-display text-sm tabular-nums text-fg-3">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-fg transition-colors duration-300 group-hover:text-accent sm:text-3xl">
                    {p.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-fg-2">{p.desc}</p>
                  <p className="mt-4 text-sm leading-relaxed">
                    <span className="font-semibold text-accent">Outcome · </span>
                    <span className="text-fg-2">{p.outcome}</span>
                  </p>
                </div>

                <ul className="flex flex-wrap content-start gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="lg:self-start lg:justify-self-end">
                  {p.link ? (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      {p.cta}
                      <ArrowUpRight className="size-4" />
                      <span className="sr-only"> — {p.title} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-line-2 px-4 py-2.5 text-[0.8125rem] font-medium text-fg-3">
                      <Lock className="size-3.5" />
                      {p.status}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== BY THE NUMBERS ===== */}
      <section className="border-t border-line py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Impact"
            title={
              <>
                By the <span className="serif-accent text-[1.08em]">numbers.</span>
              </>
            }
          />
          <StatsGrid items={BY_NUMBERS} />
        </div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Trajectory"
            title={
              <>
                Professional <span className="serif-accent text-[1.08em]">journey.</span>
              </>
            }
          >
            From hands-on sales operations to building scalable digital growth systems.
          </SectionHead>

          <ol>
            {TIMELINE.map((item, i) => (
              <li
                key={`${item.date}-${item.title}`}
                data-reveal
                className="relative md:grid md:grid-cols-[11rem_1fr] md:gap-12"
              >
                <div className="pb-3 md:pb-0 md:text-right">
                  <p className="font-display text-2xl font-semibold tracking-tight text-fg md:text-3xl">
                    {item.date}
                  </p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-fg-3">{item.track}</p>
                </div>

                {/* Rail + node */}
                <div
                  className={`relative border-l border-line-2 pb-12 pl-7 md:pl-10 ${
                    i === TIMELINE.length - 1 ? 'border-transparent pb-0' : ''
                  }`}
                >
                  <span
                    className="absolute -left-[5px] top-2 size-[9px] rounded-full bg-accent ring-4 ring-ink-2"
                    aria-hidden="true"
                  />
                  <div className="spotlight rounded-2xl border border-line bg-ink-3 p-6 transition-colors hover:border-line-2 sm:p-7">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-fg">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-fg-2">{item.desc}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
