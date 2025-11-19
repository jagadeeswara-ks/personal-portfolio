export type NavItem = {
  label: string
  href: string
}

export type Stat = {
  label: string
  value: string
  detail?: string
}

export type Service = {
  name: string
  description: string
  deliverables: string[]
  icon: string
}

export type SkillCategory = {
  name: string
  skills: string[]
}

export type Experience = {
  role: string
  company: string
  period: string
  summary: string
  achievements: string[]
  tech: string[]
}

export type Project = {
  title: string
  description: string
  result: string
  tags: string[]
  href: string
}

export type CaseStudy = {
  title: string
  context: string
  challenge: string
  approach: string[]
  impact: string
  href: string
}

export type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
}

export type BlogPost = {
  title: string
  description: string
  href: string
  date: string
  topics: string[]
}

export type BlogRecommendation = {
  title: string
  why: string
  angle: string
  prompt: string
}

export type PartnerLogo = {
  name: string
  caption: string
  href: string
}

export type Principle = {
  title: string
  description: string
  proof: string
}

export type AdvisoryPartner = {
  company: string
  description: string
  focus: string[]
  result: string
  href: string
}

export type SpeakingEngagement = {
  event: string
  talk: string
  location: string
  year: string
  link: string
  theme: string
}

export const navItems: NavItem[] = [
  { label: 'About', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const hero = {
  name: 'Kai Jordan Rivera',
  role: 'AI Automation Developer',
  tagline:
    'Since March 2025 I’ve been heads-down on pragmatic automation—shipping GenAI pipelines that remove tedious document work instead of selling hype.',
  intro:
    'Right now I’m building a specification-intelligence workflow: LangChain + Google Gemini extract every product callout in a construction spec, we ground manufacturer search, validate the PDFs we find, and hand teammates an audit-ready report.',
  stats: [
    { label: 'Role started', value: 'Mar 2025', detail: 'AI automation developer' },
    { label: 'Spec pipeline', value: 'Live', detail: 'Extraction + PDF validation' },
    { label: 'Stack', value: 'LangChain', detail: 'Google Gemini + TypeScript' },
  ] satisfies Stat[],
  primaryAction: { label: 'View featured work', href: '/#projects' },
  secondaryAction: { label: 'Download resume', href: '/resume.pdf' },
  social: [
    { label: 'GitHub', href: 'https://github.com/kaijrivera' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kaijrivera' },
    { label: 'Email', href: 'mailto:hello@kaijrivera.dev' },
  ],
}

export const focusAreas: Service[] = [
  {
    name: 'Specification intelligence',
    description:
      'LLM workflow that parses every product mention inside construction specs and hands back structured data people can trust.',
    deliverables: [
      'LangChain + Gemini extraction chains',
      'Cleaned product + division metadata',
      'Audit-ready JSON + CSV packages',
    ],
    icon: '📄',
  },
  {
    name: 'Grounded search + validation',
    description:
      'Find the right manufacturer PDFs, verify relevance, and summarize why the links are trustworthy before anyone acts on them.',
    deliverables: [
      'Search + re-rank experiments',
      'Relevance + hallucination checks',
      'PDF validation reports for review',
    ],
    icon: '🔎',
  },
  {
    name: 'Automation readiness sprints',
    description:
      'Compact engagements where we sit with subject-matter experts, map the manual steps, and decide if AI is actually the right hammer.',
    deliverables: [
      'Current-state walkthroughs',
      'Risk + expectation checklist',
      'Priority backlog with owners',
    ],
    icon: '🛠️',
  },
]

export const skillMatrix: SkillCategory[] = [
  {
    name: 'LLM orchestration',
    skills: [
      'LangChain agents & tools',
      'Google Gemini function calling',
      'Prompt + schema alignment',
      'Inline guardrails + evals',
    ],
  },
  {
    name: 'Retrieval & search',
    skills: [
      'Grounded search prototypes',
      'Metadata normalization',
      'PDF parsing + chunking',
      'Relevance + validation scoring',
    ],
  },
  {
    name: 'Product & ops',
    skills: [
      'Sitting with spec writers',
      'Expectation + risk mapping',
      'Tight feedback loops',
      'Written handoffs & Looms',
    ],
  },
  {
    name: 'Frontend & tooling',
    skills: [
      'TypeScript + React',
      'Vite + Tailwind CSS',
      'Playwright smoke runs',
      'Vercel / lightweight hosting',
    ],
  },
]

export const tools = [
  'TypeScript',
  'React',
  'LangChain',
  'Google Gemini',
  'Python',
  'Node.js',
  'Vite',
  'Tailwind CSS',
  'Playwright',
]

export const experience: Experience[] = [
  {
    role: 'AI Automation Developer',
    company: 'Construction-tech team',
    period: 'Mar 2025 — Present',
    summary:
      'Building GenAI workflows that take messy construction specification documents and return structured, validated data teammates can act on.',
    achievements: [
      'Shipped a LangChain + Gemini extraction flow that flags every product mention inside CSI divisions and turns them into normalized records.',
      'Layered grounded search so we can find likely manufacturers and supporting PDFs, then verify relevance before surfacing results.',
      'Produce PDF validation reports so humans can see exactly why a document was accepted or rejected—no black boxes.',
    ],
    tech: ['LangChain', 'Google Gemini', 'TypeScript', 'React', 'Python'],
  },
]

export const flagshipProjects: Project[] = [
  {
    title: 'Specification intelligence automation',
    description:
      'End-to-end LangChain + Gemini workflow that ingests construction specs, extracts every product, normalizes the data, and produces a shareable brief.',
    result:
      'Manual copy/paste is gone—teammates read one structured package instead of flipping through hundreds of PDF pages.',
    tags: ['LangChain', 'Google Gemini', 'Document parsing'],
    href: '/contact',
  },
  {
    title: 'Grounded search + PDF validation',
    description:
      'A follow-on service that looks up manufacturers, audits the PDFs it finds, and states plainly when the match isn’t good enough.',
    result:
      'Search hits now include citations, confidence explanations, and a validation report so reviewers know when to trust them.',
    tags: ['Grounded search', 'Validation', 'Reporting'],
    href: '/contact',
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Construction spec extraction, end to end',
    context:
      'Internal construction-tech team needed product-level intelligence without retyping every CSI section.',
    challenge:
      'Specs are long, inconsistent, and often reference outdated products—accuracy mattered more than raw speed.',
    approach: [
      'Split specs into logical sections, mapped every product callout, and normalized attributes before storage.',
      'Brought Gemini into LangChain to cross-check fields and reject hallucinations when the PDF lacked proof.',
      'Delivered JSON/CSV plus human-readable briefs so downstream tools and humans use the same facts.',
    ],
    impact:
      'Team now reviews a single bundle per spec instead of juggling dozens of files; feedback cycles dropped from days to hours.',
    href: '/blog',
  },
  {
    title: 'Grounded manufacturer search',
    context:
      'After extraction we still needed to find matching suppliers and the PDFs proving specs—false positives waste everyone’s time.',
    challenge:
      'Public search is noisy and product names collide; we couldn’t claim success without verifiable documents.',
    approach: [
      'Stitched together search APIs with custom re-ranking to pull likely matches.',
      'Used LLM scoring plus strict heuristics to decide if a PDF actually talks about the target product.',
      'Generated a PDF validation report with citations and next steps whenever confidence was low.',
    ],
    impact:
      'Reviewers now see why a PDF was flagged, who makes the product, and whether we should keep digging—no guessing.',
    href: '/blog',
  },
]

export const testimonials: Testimonial[] = []

export const insights: BlogPost[] = [
  {
    title: 'Build log: extracting specs without lying to yourself',
    description:
      'Notes from the first version of my LangChain + Gemini pipeline, including the parts that broke.',
    href: '#projects',
    date: 'Apr 2025',
    topics: ['Build log', 'LangChain'],
  },
  {
    title: 'Grounded search experiments (what worked, what didn’t)',
    description:
      'Testing different search APIs, re-rankers, and validation prompts to keep hallucinations out of procurement.',
    href: '#projects',
    date: 'May 2025',
    topics: ['Search', 'Validation'],
  },
  {
    title: 'Why I default to brutal honesty in AI projects',
    description:
      'Reflections on sharing the messy truth with stakeholders instead of inflating progress.',
    href: '#projects',
    date: 'Jun 2025',
    topics: ['Process', 'Ethics'],
  },
]

export const blogRecommendations: BlogRecommendation[] = [
  {
    title: 'How to parse construction specs without hallucinating',
    why: 'Explains the gnarly edge cases (nested tables, outdated product codes) you wrestle with daily.',
    angle: 'Walk through real snippets, show failures, and include the heuristics that finally stuck.',
    prompt: '“The mistake I kept making when splitting CSI sections…”',
  },
  {
    title: 'Grounded search validation checklist',
    why: 'People ask how you know a PDF is trustworthy—write the checklist so they can adopt it.',
    angle: 'Compare different search APIs, scoring functions, and when you simply say “no result.”',
    prompt: '“Before I trust a manufacturer link, I run these three tests…”',
  },
  {
    title: 'Brutal-honesty build logs',
    why: 'Your brand is transparency; documenting regressions helps others adopt the same habit.',
    angle: 'Share a weekly format (wins, blockers, fixes) and templates readers can clone.',
    prompt: '“A simple build-log template that keeps me accountable.”',
  },
]

export const availability = {
  status: 'Full-time on internal automations, open to thoughtful collaborations after hours.',
  summary:
    'If you are wrestling with document-heavy workflows and need a candid partner, reach out—I will only say yes if the work is real.',
  responseTime: 'I reply within a few days once my nightly build log is done.',
  email: 'hello@kaijrivera.dev',
  calendly: 'https://cal.com/kaijrivera/intro',
  location: 'Remote · ET hours',
}

export const marqueePartners: PartnerLogo[] = [
  {
    name: 'Spec automation pod',
    caption: 'Current employer',
    href: '/',
  },
  {
    name: 'Grounded search lab',
    caption: 'Internal R&D',
    href: '/blog',
  },
  {
    name: 'Automation backlog',
    caption: 'Personal build log',
    href: '/blog',
  },
]

export const operatingPrinciples: Principle[] = [
  {
    title: 'Radical honesty',
    description:
      'I will not exaggerate timelines or impact. If something breaks, I say it out loud and fix it in daylight.',
    proof: 'Documented every regression in the spec pipeline build log so teammates trusted the fixes.',
  },
  {
    title: 'Grounded outputs only',
    description:
      'Everything I ship must point to a source PDF or a clear “I don’t know” response—no fancy prose without proof.',
    proof: 'PDF validation report makes it obvious when a manufacturer link fails the relevance check.',
  },
  {
    title: 'Ship small, daily',
    description:
      'Progress = working slices, Loom updates, and written notes that future-me can understand.',
    proof: 'Most weeks include three or more deploys behind feature flags instead of one big risky drop.',
  },
]

export const advisoryPartners: AdvisoryPartner[] = [
  {
    company: 'Construction spec team',
    description:
      'Home base. We own the full spec automation workflow from ingestion to review packets.',
    focus: ['Document parsing', 'Grounded search', 'Validation reporting'],
    result: 'Live pipeline replacing manual data entry.',
    href: '#projects',
  },
  {
    company: 'Procurement research pod',
    description:
      'A tiny group experimenting with grounded manufacturer search layered onto the spec output.',
    focus: ['Search APIs', 'Ranking + heuristics', 'Reviewer tooling'],
    result: 'Currently piloting with a handful of reviewers; happy to walk through the findings.',
    href: '#projects',
  },
  {
    company: 'After-hours build log',
    description:
      'Personal experiments and smaller automations that may turn into future offerings.',
    focus: ['Defining honest KPIs', 'Lightweight frontends', 'Testing ideas in public'],
    result: 'Shared openly once stable—no secret metrics.',
    href: '#insights',
  },
]

export const speakingEngagements: SpeakingEngagement[] = []
