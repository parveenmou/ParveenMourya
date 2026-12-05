import { TrendingUp, LayoutGrid, ShieldCheck, ShoppingBag } from 'lucide-react'

export const TYPEWRITER_WORDS = [
  'Meta Ads Manager',
  'Web Developer',
  'Digital Marketer',
  'Growth Strategist',
  'AI Automation Builder',
]

// Floating proof chips on the hero portrait.
export const HERO_METRICS = [
  { icon: TrendingUp, value: '5.2x', label: 'Ad ROAS' },
  { icon: LayoutGrid, value: '+125%', label: 'Conversion' },
]

// Small credibility badges under the hero CTAs.
export const HERO_BADGES = [
  { icon: ShieldCheck, label: 'Meta Certified' },
  { icon: ShoppingBag, label: 'Shopify Expert' },
]

export const STATS_BAR = [
  { value: '₹22L+', label: 'Sales Generated' },
  { value: '10+', label: 'Websites' },
  { value: '300%', label: 'Avg. ROI' },
  { value: '5+', label: 'Years Exp' },
]

// Logos for the "tools I work with" marquee.
export const TOOLS = [
  { src: '/assets/logos/shopify.webp', label: 'Shopify' },
  { src: '/assets/logos/meta.webp', label: 'Meta Ads' },
  { src: '/assets/logos/react.webp', label: 'React' },
  { src: '/assets/logos/claude.webp', label: 'Claude' },
  { src: '/assets/logos/google-ads.webp', label: 'Google Ads' },
  { src: '/assets/logos/wordpress.webp', label: 'WordPress' },
  { src: '/assets/logos/gpt.webp', label: 'GPT' },
  { src: '/assets/logos/youtube.webp', label: 'YouTube Ads' },
  { src: '/assets/logos/gemini.webp', label: 'Gemini' },
  { src: '/assets/logos/bolt.webp', label: 'Bolt' },
]

export const SERVICES = [
  {
    tag: 'Web Development',
    title: 'Premium Web Experiences',
    desc: 'High-performance, conversion-optimized websites built with modern technologies. SEO-ready, mobile-first, and designed to drive results.',
    listLabel: 'Tech Stack',
    items: ['React', 'Webflow', 'Shopify', 'WordPress'],
    poweredLabel: 'Powered By',
    logos: [
      { src: '/assets/logos/shopify.webp', label: 'Shopify' },
      { src: '/assets/logos/wordpress.webp', label: 'WordPress' },
      { src: '/assets/logos/react.webp', label: 'React' },
      { src: '/assets/logos/claude.webp', label: 'Claude (AI-Assisted Dev)' },
    ],
  },
  {
    tag: 'Performance Marketing',
    title: 'High-ROAS Ad Scaling',
    desc: 'Expert ad management across Meta, Google, and YouTube. Full-funnel strategy, creative optimization, and predictable ROAS growth for ambitious brands.',
    listLabel: 'Ad Platforms',
    items: ['Meta Ads', 'Google Ads', 'YouTube Ads'],
    poweredLabel: 'Expertise In',
    logos: [
      { src: '/assets/logos/meta.webp', label: 'Meta Ads' },
      { src: '/assets/logos/google-ads.webp', label: 'Google Ads' },
      { src: '/assets/logos/youtube.webp', label: 'YouTube Ads' },
    ],
  },
  {
    tag: 'AI Automation',
    title: 'Intelligent AI Agents & Automations',
    desc: 'Custom AI agents, workflow automation, and intelligent chatbots powered by GPT, Claude, and Gemini. Build enterprise-grade AI solutions that drive real business outcomes.',
    listLabel: 'AI Models & Tools',
    items: ['GPT', 'Claude', 'Gemini', 'Bolt'],
    poweredLabel: 'Powered By',
    logos: [
      { src: '/assets/logos/claude.webp', label: 'Claude' },
      { src: '/assets/logos/gpt.webp', label: 'GPT' },
      { src: '/assets/logos/gemini.webp', label: 'Gemini' },
      { src: '/assets/logos/bolt.webp', label: 'Bolt' },
    ],
  },
]

// `desktop` / `mobile` are optimized WebP captures in /public/assets/work
// (mobile shots are pre-cropped to remove the phone status bar + URL bar).
export const FEATURED_PROJECTS = [
  {
    title: 'Burger Bae',
    url: 'https://www.burgerbaeclothing.com/',
    domain: 'burgerbaeclothing.com',
    desktop: '/assets/work/burgerbae-desktop.webp',
    mobile: '/assets/work/burgerbae-mobile.webp',
    desc: 'Managed website development and Meta Ads for Burger Bae, a Gen-Z clothing and lifestyle brand, focusing on UI/UX optimization, creative strategy, and performance-driven campaigns to scale sales and brand reach.',
    tags: ['ECommerce', 'Web Design', 'Marketing'],
  },
  {
    title: 'Confidence Clothing',
    url: 'https://www.confidenceclothing.com/',
    domain: 'confidenceclothing.com',
    desktop: '/assets/work/confidence-desktop.webp',
    mobile: '/assets/work/confidence-mobile.webp',
    desc: 'Created the website for Confidence Clothing and built AI-powered web tools for the business — including WhatsApp billing & reports automation and an inventory management system — to streamline operations and scale the brand.',
    tags: ['Website Building', 'AI Automation', 'WhatsApp Billing', 'Inventory System'],
  },
  {
    title: 'Balance Is The New Green',
    url: 'https://balanceisthenewgreen.com/',
    domain: 'balanceisthenewgreen.com',
    desktop: '/assets/work/balance-desktop.webp',
    mobile: '/assets/work/balance-mobile.webp',
    desc: 'Built a thoughtfully designed website for Balance Is The New Green, prioritizing mental wellness, clean layouts, and a calming, trust-driven user experience.',
    tags: ['Webflow', 'UI/UX Design', 'AI Visualizations'],
  },
  {
    title: 'Urban Needs',
    url: 'https://www.urbanneeds.in/',
    domain: 'urbanneeds.in',
    desktop: '/assets/work/urbanneeds-desktop.webp',
    mobile: '/assets/work/urbanneeds-mobile.webp',
    desc: 'Designed and managed the website for Urban Needs, a men’s clothing brand by San Kalra, and executed Meta Ads campaigns focused on brand visibility, engagement, and online sales growth.',
    tags: ['Shopify', 'Meta Ads', 'UI/UX Design'],
  },
]

/* ------------------------------------------------------------------ */
/* Systems (back-office tools) — shown in the "Systems I've built"     */
/* section on Home.                                                    */
/*                                                                     */
/*  • `visual` picks the illustrative mock UI ('whatsapp' | 'inventory'). */
/*  • `image`  (optional) a real screenshot path, e.g.                 */
/*             '/assets/work/inventory.webp'. When set it replaces the */
/*             mock. Use blurred / sample data — never real customers. */
/*  • `metrics` (optional) [{ value: '120+', label: 'Bills / month' }] */
/*             Only rendered when you add real numbers.                */
/* ------------------------------------------------------------------ */
export const SYSTEMS = [
  {
    visual: 'whatsapp',
    image: null,
    client: 'Confidence Clothing',
    tag: 'WhatsApp Automation',
    title: 'Bills & reports that send themselves',
    problem: 'Sending bills and reports to customers by hand is slow, repetitive and easy to miss.',
    built:
      'A system that creates each bill or report and delivers it to the customer on WhatsApp automatically — no copy-pasting, no manual sending.',
    result:
      'Customers get their documents on the app they already use, and the team gets that time back for real work.',
    tags: ['WhatsApp', 'Automation', 'Billing', 'Reports', 'AI-assisted build'],
    metrics: [],
  },
  {
    visual: 'inventory',
    image: null,
    client: 'Confidence Clothing',
    tag: 'Inventory System',
    title: 'Stock you can trust, in one place',
    problem:
      'When stock lives in spreadsheets and memory, counts drift and nobody is sure what is actually available.',
    built:
      'An inventory management web tool that keeps every product’s stock in one place and updates as items move, so the whole team works from the same numbers.',
    result: 'One reliable view of stock for the team — less guesswork and fewer manual updates.',
    tags: ['Inventory', 'Web tool', 'Operations', 'AI-assisted build'],
    metrics: [],
  },
]

// Smaller "also built" row under the two case studies (facts from the Projects page).
export const MORE_SYSTEMS = [
  {
    title: 'Custom ERP system',
    desc: 'Centralises operations and data in one place, built with AI-assisted coding.',
    status: 'In development',
  },
  {
    title: 'WhatsApp task scheduler',
    desc: 'Real-time task alerts using WhatsApp, Google Sheets and Apps Script.',
    status: 'Internal tool',
  },
  {
    title: 'AI product visuals',
    desc: 'AI-generated product images, videos and banners for the store and campaigns.',
    status: 'Content',
  },
]

export const PROCESS_STEPS = [
  {
    title: 'Discovery call',
    desc: 'A short chat about your brand, your goals and what is slowing you down.',
  },
  {
    title: 'Plan & quote',
    desc: 'A clear scope, timeline and price, so you know exactly what you are getting.',
  },
  {
    title: 'Build',
    desc: 'I design and set up your website, ads or automation, sharing progress along the way.',
  },
  {
    title: 'Launch & improve',
    desc: 'Go live, then keep refining with real data — more sales, fewer manual tasks.',
  },
]

// Add real client quotes here and the "Kind words" section appears automatically.
// Shape: { quote: '…', name: 'Full Name', role: 'Founder, Brand' }
export const TESTIMONIALS = []

export const OFFER = {
  eyebrow: 'Free audit',
  title: 'Start with a free',
  accent: '15-minute audit.',
  text: 'Share your store or ad account and I will tell you what is costing you sales or time — and what I would fix first. No pitch, no obligation.',
  whatsappLabel: 'Book on WhatsApp',
  emailLabel: 'Email me',
}

export const FAQS = [
  {
    q: 'What do you need from me to get started?',
    a: 'Just a short call or WhatsApp message about your brand, your goal and what is slowing you down. I will take it from there.',
  },
  {
    q: 'How does pricing work?',
    a: 'Every project is scoped around what you actually need, so I quote after a short discovery call — you will know the price before any work begins.',
  },
  {
    q: 'Can you automate the tools I already use?',
    a: 'Often, yes. I have connected WhatsApp, Google Sheets, Apps Script and AI models to automate billing, reports, alerts and stock tracking. Tell me what you use and I will tell you what is possible.',
  },
  {
    q: 'Do you handle both the website and the ads?',
    a: 'Yes — that is the point. One person owns the store, the ads and the automation, so nothing gets lost between agencies.',
  },
  {
    q: 'Do you only work with clothing brands?',
    a: 'Mostly D2C and e-commerce brands — clothing, food and local businesses — but the approach works for any business that sells online.',
  },
]
