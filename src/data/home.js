import { TrendingUp, LayoutGrid, ShieldCheck, ShoppingBag } from 'lucide-react'

export const TYPEWRITER_WORDS = [
  'Meta Ads Manager',
  'Web Developer',
  'Digital Marketer',
  'Growth Strategist',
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
    desc: 'Created the website for Confidence Clothing and built many web apps for AI automation—streamlining operations, content, and internal workflows to scale the brand efficiently.',
    tags: ['Website Building', 'AI Automation', 'Web Apps'],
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
