import {
  Target,
  LineChart,
  Sparkles,
  Lightbulb,
  Gem,
  Sprout,
  Eye,
  Atom,
  PenTool,
  ShoppingBag,
  Globe,
  Facebook,
  Megaphone,
  Youtube,
  BarChart3,
  Bot,
  Workflow,
  Users,
  Zap,
  DollarSign,
  ShieldCheck,
  Settings,
  RefreshCw,
} from 'lucide-react'

// Story paragraphs as segment arrays (no raw HTML -> no XSS surface).
// A plain string renders as text; a [text, tone] tuple renders an emphasised span.
export const STORY_COLOR = { gray: 'font-medium text-fg', cyan: 'font-medium text-accent' }

export const STORY_PARAGRAPHS = [
  [
    'My journey began in ',
    ['2021', 'gray'],
    ' as an ',
    ['eCommerce Manager at a cycle company', 'gray'],
    ', where I learned how online businesses truly function—from customer behavior to conversion psychology. While working full-time, I taught myself ',
    ['website development', 'gray'],
    ' and quickly realized one thing: ',
    ['a well-built website directly impacts sales and brand growth.', 'gray'],
  ],
  [
    'The real turning point came at ',
    ['BXB Social', 'gray'],
    '. I built ',
    ['high-converting websites', 'gray'],
    ' for brands like ',
    ['BurgerBae', 'gray'],
    ' and ',
    ['Urban Needs', 'gray'],
    ', while also mastering ',
    ['Meta Ads strategy', 'gray'],
    '. By combining performance-driven UI with data-backed advertising, I helped brands scale to ',
    ['₹35–40 lakhs in monthly sales', 'cyan'],
    '. This phase defined my approach: ',
    ['design and marketing must work together to deliver real results.', 'gray'],
  ],
  [
    "Today, I'm working with ",
    ['Confidence Clothing', 'gray'],
    ', where I built their ',
    ['website from the ground up', 'gray'],
    ', manage their ',
    ['online sales', 'gray'],
    ', and am currently developing a ',
    ['custom ERP system', 'gray'],
    ' to streamline operations and support scale. Alongside this, I launched my own dropshipping brand ',
    ['Decor Bae', 'gray'],
    ', generating ',
    ['₹2 lakhs in just 2 months from zero', 'cyan'],
    ', and built ',
    ['Balance Is the New Green', 'gray'],
    ', a mental-health focused platform for expert ',
    ['Janvi Sikaria', 'gray'],
    '. With ',
    ['10+ successful websites and proven growth outcomes', 'gray'],
    ', I now build ',
    ['performance-driven digital systems', 'gray'],
    " that don't just look good—they ",
    ['convert, scale, and sell.', 'gray'],
  ],
]

export const STORY_BOXES = [
  {
    icon: Target,
    title: 'Mission-Driven',
    desc: 'Every project is about creating measurable impact, not just delivering files.',
  },
  {
    icon: LineChart,
    title: 'Data-Obsessed',
    desc: 'Decisions backed by analytics, A/B testing, and continuous optimization.',
  },
  {
    icon: Sparkles,
    title: 'Future-Ready',
    desc: 'Early adopter of AI, automation, and cutting-edge tech that gives you an edge.',
  },
]

export const CORE_VALUES = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    desc: 'Constantly exploring new technologies and strategies to stay ahead of the curve and deliver cutting-edge solutions.',
  },
  {
    icon: Gem,
    title: 'Quality',
    desc: 'Never compromising on excellence. Every pixel, every line of code, every ad is crafted with meticulous attention to detail.',
  },
  {
    icon: Sprout,
    title: 'Growth',
    desc: 'Committed to continuous learning and improvement. Your success drives my evolution as a professional.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    desc: "Clear communication, honest timelines, and real metrics. You'll always know exactly what's happening with your project.",
  },
]

export const ACADEMICS = [
  {
    kicker: 'Foundation',
    title: 'Bachelor of Computer Applications (BCA)',
    period: 'Graduated — 2023',
    desc: 'Focused on core computing fundamentals—programming, databases, web technologies, and system logic—forming the base for modern web and automation work.',
    tags: ['Core computing', 'Foundation → Application'],
  },
  {
    kicker: 'Application',
    title: 'Master of Computer Applications (MCA)',
    period: 'Masters — 2025',
    desc: 'Advanced studies in software development, system architecture, and applied computing, strengthening problem-solving for scalable digital and AI-driven solutions.',
    tags: ['Scalable systems', 'Growth-ready'],
  },
]

export const SKILL_GROUPS = [
  { key: 'web', title: 'Web Development', blurb: 'Fast, conversion-focused builds.' },
  { key: 'marketing', title: 'Performance Marketing', blurb: 'Paid media tied to revenue.' },
  { key: 'ai', title: 'AI & Automation', blurb: 'Systems that save hours.' },
]

export const SKILLS = [
  { icon: Atom, name: 'React.js', desc: 'Full-stack development, component architecture', category: 'web' },
  { icon: PenTool, name: 'Webflow', desc: 'No-code design, animations, responsive layouts', category: 'web' },
  { icon: ShoppingBag, name: 'Shopify', desc: 'E-commerce platforms, theme customization', category: 'web' },
  { icon: Globe, name: 'WordPress', desc: 'CMS setup, plugin integration, optimization', category: 'web' },
  { icon: Facebook, name: 'Meta Ads', desc: 'Facebook & Instagram campaigns at scale', category: 'marketing' },
  { icon: Megaphone, name: 'Google Ads', desc: 'Search and display advertising', category: 'marketing' },
  { icon: Youtube, name: 'YouTube Ads', desc: 'Video advertising and audience targeting', category: 'marketing' },
  { icon: BarChart3, name: 'Analytics & Tracking', desc: 'Data-driven campaign optimization', category: 'marketing' },
  { icon: Bot, name: 'GPT Integration', desc: 'Custom AI solutions and chatbots', category: 'ai' },
  { icon: Sparkles, name: 'Claude AI', desc: 'Advanced automation and content generation', category: 'ai' },
  { icon: Gem, name: 'Gemini', desc: 'Multi-modal AI and workflow automation', category: 'ai' },
  { icon: Workflow, name: 'Automation Workflows', desc: 'Process automation and integrations', category: 'ai' },
]

export const QUICK_STATS = [
  { value: '₹22L+', label: 'Sales Generated' },
  { value: '10+', label: 'Websites Built' },
  { value: '300%', label: 'Average ROI' },
  { value: '5+', label: 'Years Experience' },
  { value: '100+', label: 'Happy Clients' },
  { value: '5+', label: 'Certifications' },
  { value: '24hr', label: 'Response Time' },
  { value: '24/7', label: 'Support Available' },
]

export const WHY_PARTNER = [
  { icon: Users, title: 'Direct Communication', desc: 'No middlemen, no miscommunication. Work directly with the person building your project.' },
  { icon: Zap, title: 'Fast Turnaround', desc: 'Agile workflow means quicker iterations, faster launches, and rapid optimizations.' },
  { icon: DollarSign, title: 'Cost-Effective', desc: 'Get agency-level quality without the agency markup. Better value, same excellence.' },
  { icon: ShieldCheck, title: 'Proven Track Record', desc: 'Real results, real revenue. Not just promises—documented success stories.' },
  { icon: Settings, title: 'Full-Stack Expertise', desc: 'One person who understands design, development, and marketing—seamless integration.' },
  { icon: RefreshCw, title: 'Continuous Optimization', desc: "Projects don't end at launch. Ongoing tweaks and improvements based on real data." },
]
