# Mr. Parveen Kumar — Portfolio

Personal portfolio of **Mr. Parveen Kumar** (web developer, Meta Ads manager, AI
automation). Built with **React + Vite + Tailwind CSS v4**.

## 🚀 Run locally

```bash
npm install     # first time only
npm run dev      # start dev server → http://localhost:5173/ParveenMourya/
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server with hot-reload |
| `npm run build` | Build the production site into `dist/` |
| `npm run preview` | Preview the production build locally |

Stop the dev server with **Ctrl + C**.

## 🧱 Tech stack

- **React 19** + **react-router-dom 7** (routes: `/`, `/about`, `/projects`)
- **Vite 6** (dev server + build)
- **Tailwind CSS v4** via `@tailwindcss/vite` (no CDN)
- **lucide-react** for icons
- **Self-hosted fonts** via `@fontsource` — Bricolage Grotesque (display), Inter
  (body), Instrument Serif (italic accent). No third-party font requests.

## 🎨 Design system

Everything is defined once in [`src/index.css`](src/index.css):

- **Tokens** live in the `@theme` block — surfaces (`ink`, `ink-2…4`), text
  (`fg`, `fg-2`, `fg-3`), the single brand accent (`accent`, `#facc15`), hairlines
  (`line`, `line-2`) and the three font families. Change a token there and the
  whole site follows.
- **Component classes** (`.btn`, `.btn-primary`, `.btn-ghost`, `.chip`, `.eyebrow`,
  `.serif-accent`, `.spotlight`, `.wrap`) sit in `@layer components`, so Tailwind
  utilities can still override them.
- **Motion** is opt-in via attributes/classes: `data-reveal` (scroll reveal; stagger
  with `style={{ '--d': '120ms' }}`), `.marquee`, `.float-y`. All of it is disabled
  under `prefers-reduced-motion`.

## 📁 Structure

```
.
├── index.html               # Vite entry (SEO, Open Graph, JSON-LD)
├── vite.config.js
├── public/                  # static assets served as-is
│   ├── favicon.svg
│   ├── hero-portrait.webp   # hero photo (optimized crop)
│   ├── og-image.jpg         # 1200×630 social-share card
│   └── assets/
│       ├── Logo/            # original (unused) logo files — live logos are inline SVG
│       └── work/            # optimized project screenshots (WebP)
└── src/
    ├── main.jsx             # bootstrap (fonts, BrowserRouter)
    ├── App.jsx              # routes
    ├── index.css            # design tokens + component classes
    ├── components/          # Layout, Navbar, Footer, ContactModal, ContactButtons, ui
    ├── pages/               # Home, About, Projects
    ├── data/                # content as data (services, projects, skills, timeline, contact)
    └── hooks/               # useTypewriter, useScrollReveal, useSpotlight, usePageMeta, …
```

Content lives in `src/data/` — to add a project, skill, or timeline entry, edit the
relevant array there instead of touching JSX.

### Adding a project to the Home page

1. Add a desktop + mobile screenshot to `public/assets/work/` (WebP, ~930 px wide for
   desktop, ~560 px wide for mobile; crop out any phone status bar / URL bar first).
2. Also add two smaller variants next to each: `<name>-desktop-640.webp` (640 px wide) and
   `<name>-mobile-280.webp` (280 px wide). Phones download these instead of the full-size files
   (about 65% fewer bytes); `LazyImage` picks the right one automatically.
3. Add an entry to `FEATURED_PROJECTS` in `src/data/home.js`.

### Images & icons

- **Tool / platform logos are inline SVG** (`src/data/toolIcons.js` + `ToolLogo`), so they cost no
  network requests. To add one, add `{ title, color, path }` to `TOOL_ICONS` (24×24 path, e.g. from
  Simple Icons) and reference its key as `icon:` in `src/data/home.js`.
- **Photos use `LazyImage`**: native lazy loading, a shimmer placeholder, a fade-in, and responsive
  `srcset`. Only the hero photo is eager (and preloaded from `index.html`).

### Editing the Home page sections

All of this lives in [`src/data/home.js`](src/data/home.js):

| Section | Export | Notes |
| --- | --- | --- |
| Systems I've built | `SYSTEMS`, `MORE_SYSTEMS` | Add `image: '/assets/work/….webp'` to show a real screenshot instead of the illustrative mock. Add `metrics: [{ value, label }]` to show real numbers. Never use real customer data in screenshots. |
| How I work | `PROCESS_STEPS` | |
| Kind words | `TESTIMONIALS` | Empty = section hidden. Add `{ quote, name, role }` to show it. |
| Free-audit banner | `OFFER` | The WhatsApp link's pre-typed message is `WHATSAPP_AUDIT` in `src/data/contact.js`. |
| FAQ | `FAQS` | |

### Mobile patterns

- **`SnapCarousel`** (in `src/components/ui.jsx`) turns a stack/grid into a swipeable row with
  dots below `lg`; at `lg`+ it is a plain wrapper, so pass the desktop layout with `lg:` classes.
  Used for Services, Systems, "Also built" and Selected work.
- **`MobileActionBar`** is the phone-only sticky WhatsApp + Call bar. It appears after the hero and
  hides when the footer contact block is on screen.
- When testing overflow on phones, check `document.documentElement.scrollWidth` in a *non-mobile*
  emulation at ~390px — touch emulation silently zooms out to fit overflowing content.

## 🌍 Deploying

This is a single-page app. On static hosts, add a catch-all rewrite to `index.html`
so deep links like `/about` don't 404 on refresh:

- **Vercel / Netlify** — handled automatically.
- **GitHub Pages** — the included workflow (`.github/workflows/deploy.yml`) copies
  `index.html` to `404.html` as the SPA fallback. The site is served from a sub-path,
  so `base` in `vite.config.js` is `/ParveenMourya/`. If you change the repo name or
  move to a custom domain, update `base` **and** the absolute URLs in `index.html`
  (`canonical`, `og:url`, `og:image`, `twitter:image`) — social crawlers require
  absolute image URLs.

## 📧 Contact

**Email:** themr.mourya@gmail.com · **Phone:** +91 9878878535
