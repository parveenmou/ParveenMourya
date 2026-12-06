import usePageMeta from '../hooks/usePageMeta.js'
import { Eyebrow, SectionHead, StatsGrid } from '../components/ui.jsx'
import {
  STORY_PARAGRAPHS,
  STORY_COLOR,
  STORY_BOXES,
  CORE_VALUES,
  ACADEMICS,
  SKILL_GROUPS,
  SKILLS,
  QUICK_STATS,
  WHY_PARTNER,
} from '../data/about.js'

export default function About() {
  usePageMeta(
    'About Mr. Parveen Kumar | Web Developer & Meta Ads Expert',
    'Meet Parveen Kumar, a website designer, Meta Ads manager, and AI automation specialist helping D2C brands grow with high-converting design and profitable ads.',
  )

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44 lg:pb-24">
        <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -left-40 top-10 size-[480px] rounded-full bg-accent/10 blur-[140px]"
          aria-hidden="true"
        />
        <div className="wrap relative">
          <div data-reveal>
            <Eyebrow>Know me</Eyebrow>
          </div>
          <h1
            data-reveal
            style={{ '--d': '80ms' }}
            className="mt-6 font-display text-[clamp(2.75rem,7vw,5.75rem)] font-semibold leading-[0.98] tracking-tight text-fg"
          >
            About <span className="serif-accent text-[1.1em]">Mr. Parveen Kumar</span>
          </h1>
          <p
            data-reveal
            style={{ '--d': '160ms' }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-fg-2 sm:text-xl"
          >
            I’m Parveen Kumar, a website designer and Meta Ads manager helping brands grow with
            powerful design and profitable ads.
          </p>
        </div>
      </section>

      {/* ===== MY STORY ===== */}
      <section className="border-t border-line py-14 sm:py-20 lg:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <div data-reveal>
              <Eyebrow>My story</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.02] tracking-tight text-fg">
                From eCommerce manager to <span className="serif-accent text-[1.08em]">growth partner.</span>
              </h2>
            </div>
            <div className="mt-10 space-y-6 text-base leading-[1.85] sm:text-lg">
              {STORY_PARAGRAPHS.map((segments, i) => (
                <p key={i} data-reveal>
                  {segments.map((seg, j) =>
                    typeof seg === 'string' ? (
                      seg
                    ) : (
                      <span key={j} className={STORY_COLOR[seg[1]]}>
                        {seg[0]}
                      </span>
                    ),
                  )}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div
              data-reveal
              className="rounded-3xl border border-line bg-ink-3 p-2"
              style={{ '--d': '100ms' }}
            >
              <ul className="divide-y divide-line">
                {STORY_BOXES.map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex items-start gap-4 p-5 sm:p-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-fg">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-fg-2">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* ===== CORE VALUES ===== */}
      <section className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Principles"
            title={
              <>
                Core <span className="serif-accent text-[1.08em]">values.</span>
              </>
            }
          >
            The principles that guide every decision and project.
          </SectionHead>

          <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map(({ icon: Icon, title, desc }, i) => (
              <li
                key={title}
                data-reveal
                style={{ '--d': `${i * 70}ms` }}
                className="spotlight bg-ink p-8 lg:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-display text-sm tabular-nums text-fg-3">0{i + 1}</span>
                </div>
                <h3 className="mt-8 font-display text-2xl font-semibold tracking-tight text-fg">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-2 sm:text-base">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== ACADEMIC ===== */}
      <section className="border-t border-line py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Education"
            title={
              <>
                Academic <span className="serif-accent text-[1.08em]">background.</span>
              </>
            }
          >
            A strong technical foundation supporting real-world digital growth experience.
          </SectionHead>

          <div className="grid gap-5 md:grid-cols-2">
            {ACADEMICS.map((a, i) => (
              <article
                key={a.title}
                data-reveal
                style={{ '--d': `${i * 90}ms` }}
                className="spotlight flex flex-col rounded-3xl border border-line bg-ink-3 p-7 sm:p-9"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="eyebrow">{a.kicker}</span>
                  <span className="chip">{a.period}</span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-fg sm:text-[1.7rem]">
                  {a.title}
                </h3>
                <p className="mt-4 leading-relaxed text-fg-2">{a.desc}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                  {a.tags.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS ===== */}
      <section id="skills" className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Toolkit"
            title={
              <>
                Skills &amp; <span className="serif-accent text-[1.08em]">expertise.</span>
              </>
            }
          >
            <p>A comprehensive toolkit built over 5+ years of hands-on experience.</p>
            <p className="mt-2 text-sm font-semibold text-accent">Master 12+ technologies</p>
          </SectionHead>

          <div className="grid gap-5 lg:grid-cols-3">
            {SKILL_GROUPS.map((g, gi) => (
              <div
                key={g.key}
                data-reveal
                style={{ '--d': `${gi * 90}ms` }}
                className="rounded-3xl border border-line bg-ink p-7 sm:p-8"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-fg">{g.title}</h3>
                <p className="mt-1 text-sm text-fg-3">{g.blurb}</p>
                <ul className="mt-6 divide-y divide-line">
                  {SKILLS.filter((s) => s.category === g.key).map(({ icon: Icon, name, desc }) => (
                    <li key={name} className="group flex items-start gap-4 py-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/[0.05] text-fg-2 transition-colors duration-300 group-hover:bg-accent group-hover:text-ink">
                        <Icon className="size-5" />
                      </span>
                      <div>
                        <p className="font-medium text-fg">{name}</p>
                        <p className="mt-0.5 text-sm leading-snug text-fg-3">{desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESULTS ===== */}
      <section className="border-t border-line py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="By the numbers"
            title={
              <>
                Results that <span className="serif-accent text-[1.08em]">speak.</span>
              </>
            }
          />
          <StatsGrid items={QUICK_STATS} />
        </div>
      </section>

      {/* ===== WHY PARTNER ===== */}
      <section className="border-t border-line bg-ink-2/60 py-14 sm:py-20 lg:py-28">
        <div className="wrap">
          <SectionHead
            eyebrow="Working together"
            title={
              <>
                Why partner <span className="serif-accent text-[1.08em]">with me?</span>
              </>
            }
          >
            Benefits that set this collaboration apart from typical agencies.
          </SectionHead>

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_PARTNER.map(({ icon: Icon, title, desc }, i) => (
              <li
                key={title}
                data-reveal
                style={{ '--d': `${(i % 3) * 80}ms` }}
                className="spotlight rounded-3xl border border-line bg-ink-3 p-7 transition-colors hover:border-line-2 sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-fg">{title}</h3>
                <p className="mt-2 leading-relaxed text-fg-2">{desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
