/**
 * Single source of truth for every word on the site.
 * All facts come from zephra-homepage-final-v9.html. Nothing external.
 * Copy rules: short sentences, no em dashes or en dashes (use &, commas or "and").
 * Keep it lean: one idea per section, fine print under every number.
 */

export const site = {
  name: 'Zephra AI',
  url: 'https://zephraai.com',
  title: 'Zephra AI | The AI marketing platform that drives better marketing ROI',
  shortTitle: 'Zephra AI',
  description:
    'Zephra AI creates, runs and optimises campaigns across Google, Meta and LinkedIn, connecting marketing with lead quality and sales outcomes. Explore the product or book a demo.',
  email: 'hello@zephraai.com',
  tagline: 'Make growth work better.',
  footerBlurb: 'AI marketing for businesses that want better results with less effort.',
  parent: 'A Growthsynth product',
  keywords: [
    'AI marketing platform',
    'AI campaign management',
    'Google Ads optimisation',
    'Meta Ads optimisation',
    'LinkedIn Ads optimisation',
    'lead quality optimisation',
    'sales-informed marketing',
    'marketing ROI',
    'cost per opportunity',
    'B2B lead generation',
  ],
}

export const links = {
  demo: '/demo',
  assessment: 'https://zephraai.com/?signup=1',
  login: 'https://zephraai.com/?signup=1&tab=signin',
  pricing: 'https://zephraai.com/pricing',
  security: 'https://zephraai.com/security',
  industries: 'https://zephraai.com/industries',
  about: 'https://zephraai.com/about',
}

/** Landing nav: 4 anchors in page order, one CTA. Paid traffic gets logo + CTA only. */
export const nav = [
  { label: 'Why Zephra', href: '#why' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Control', href: '#control' },
  { label: 'FAQ', href: '#faq' },
]

export const platforms = [
  { key: 'google', name: 'Google Ads' },
  { key: 'meta', name: 'Meta Ads' },
  { key: 'linkedin', name: 'LinkedIn Ads' },
] as const

/* ---------------------------------------------------------------- HERO */

export const hero = {
  /** A/B headline arms. The kicker sits INSIDE the H1 for SEO. */
  headlines: {
    a: {
      kicker: 'For Google, Meta & LinkedIn Ads',
      lead: 'Zephra, the AI marketing platform',
      accent: 'that drives better marketing ROI.',
      footnote: false,
    },
    /** Three-part formula: RESULT + TIMEFRAME + EMOTIONAL PAYOFF. */
    d: {
      kicker: 'AI marketing platform for Google, Meta & LinkedIn Ads',
      lead: 'More qualified leads in 30 days,',
      accent: 'without losing control of your ad spend.',
      footnote: true,
    },
  },
  sub: 'Zephra connects lead quality & sales feedback to your campaigns. Then it decides what to change next, 24/7.',
  ctaMicro: '30-minute demo · No ad-account access needed to book',
  emailPlaceholder: 'Work email',
  proofLabel: 'Trusted by',
  footnote: '*Selected reported result: +60% qualified high-value leads over 30 days. Individual outcomes vary.',
}

/** The product screen in the hero: what Zephra decides, shown as a real-looking log. */
export const heroPanel = {
  title: 'Growth workspace',
  tag: 'Sample data',
  funnelTitle: 'This month',
  funnel: [
    ['Enquiries', '80'],
    ['Qualified', '22'],
    ['Opportunities', '8'],
  ],
  logTitle: 'Decision log',
  log: [
    { key: 'act', label: 'Act', title: 'Keep the message aligned to buyers', meta: 'Within your permissions' },
    { key: 'ask', label: 'Ask', title: 'Propose a ₹6k test shift to LinkedIn', meta: '₹60k cap unchanged' },
    { key: 'investigate', label: 'Investigate', title: 'Check tracking & sales signals', meta: 'Enquiries up · qualified leads flat' },
    { key: 'wait', label: 'Wait', title: 'Keep monitoring', meta: 'Small sample · not enough evidence yet' },
  ],
  foot: 'Spend cap ₹60k · Unchanged',
}

/**
 * Traffic-source decision tree (see lib/traffic.ts).
 * Same promise for everyone. The pain line, secondary CTA and nav adapt to intent.
 */
export const segmentCopy = {
  direct: {
    pain: 'Tired of leads that never turn into customers?',
    secondary: { label: 'Get a free ad assessment', href: 'https://zephraai.com/?signup=1', id: 'hero_assessment' },
    focusedNav: false,
  },
  search: {
    pain: 'Already running ads but NOT seeing results?',
    secondary: { label: 'Find my wasted ad spend (free)', href: 'https://zephraai.com/?signup=1', id: 'hero_assessment' },
    focusedNav: true,
  },
  social: {
    pain: 'Getting leads, but NOT enough customers?',
    secondary: { label: 'See how it works', href: '#how-it-works', id: 'hero_how' },
    focusedNav: true,
  },
  warm: {
    pain: 'Not ready for a demo? Start with a free ad account assessment.',
    secondary: { label: 'Start with a free assessment', href: 'https://zephraai.com/?signup=1', id: 'hero_assessment' },
    focusedNav: false,
  },
} as const

/** Primary CTA arms: a = button, c = inline work-email field. Same label. */
export const ctaLabels = {
  a: 'Book a demo',
  c: 'Book a demo',
} as const

/* ------------------------------------------------------------- RESULTS */

export const results = {
  clientsLabel: 'Our clients',
  clients: ['Klüber Lubrication', 'OKS'],
  metrics: [
    { value: '+60%', label: 'Qualified high-value leads', detail: 'Measured over 30 days' },
    { value: 'Up to 30%', label: 'Lower cost per opportunity', detail: 'Selected campaign result' },
    { value: '70%', label: 'Relevant leads generated', detail: 'First 100 leads, within 25 days' },
  ],
  note: 'Selected reported campaign results. Individual outcomes vary.',
}

/**
 * Customer reviews. Add ONLY approved, attributable quotes.
 * Entries with an empty quote are never rendered.
 */
export const testimonials: { company: string; quote: string; name: string; role: string }[] = [
  { company: 'Klüber Lubrication', quote: '', name: '', role: '' },
]

/* --------------------------------------------------------- WHY ZEPHRA */

export const why = {
  eyebrow: 'Why Zephra',
  title: 'The cheapest lead is {rarely the best one.}',
  sub: 'Ad platforms see clicks & form fills. Zephra ALSO sees lead quality & sales outcomes.',
  points: [
    { label: 'Sales-informed optimisation', text: 'Ad platforms see clicks. Zephra also sees which leads became business.' },
    { label: 'One AI, three channels', text: 'Budget follows qualified leads, not the cheapest clicks.' },
    { label: 'Evidence before action', text: 'Test a change, not an assumption.' },
  ],
}

export const scenarios = {
  footnote: 'Illustrative data, not a customer case study or a performance guarantee.',
  items: [
    {
      tab: 'Lead quality',
      tag: 'Real estate · sample scenario',
      title: 'Cheap enquiries aren’t always valuable.',
      desc: 'One audience produces more enquiries. Another generates more attended viewings. Zephra checks lead quality before recommending a change.',
      action: 'Propose a capped budget shift & monitor attended viewings.',
      cols: ['Sample metric', 'Audience A', 'Audience B'],
      rows: [
        ['Spend', '₹30,000', '₹30,000'],
        ['Enquiries', '120', '60'],
        ['Attended viewings', '6', '24'],
        ['Cost / viewing', '₹5,000', '₹1,250'],
      ],
    },
    {
      tab: 'Channel budget',
      tag: 'B2B services · sample scenario',
      title: 'The cheapest lead is not the best channel.',
      desc: 'Google generates more enquiries. LinkedIn has more qualified opportunities. A small sample calls for a controlled test, not a sweeping change.',
      action: 'Propose a limited reallocation, subject to approval & learning limits.',
      cols: ['Sample metric', 'Google', 'LinkedIn'],
      rows: [
        ['Spend', '₹40,000', '₹40,000'],
        ['Enquiries', '80', '40'],
        ['Opportunities', '4', '8'],
        ['Cost / opportunity', '₹10,000', '₹5,000'],
      ],
    },
    {
      tab: 'Landing pages',
      tag: 'Professional services · sample scenario',
      title: 'The landing page should keep the promise.',
      desc: 'A specific consultation offer sends visitors to a generic page. Zephra prepares a more relevant variant & tracks qualification after it goes live.',
      action: 'Test an aligned page, with approval before publishing.',
      cols: ['Element', 'Current', 'Proposed'],
      rows: [
        ['Offer', 'Our services', 'Consultation'],
        ['Form', '9 fields', '4 fields'],
        ['CTA', 'Learn more', 'Book a call'],
        ['Evaluation', 'Form fills', 'Qualified leads'],
      ],
    },
  ],
}

/* -------------------------------------------------------- HOW IT WORKS */

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'From your goals to {qualified customers,} in six connected steps.',
  sub: 'Your part: share goals, review & approve. Zephra handles the rest, 24/7.',
  loopText: 'Every result feeds the next decision. Strategy, execution, learning, on repeat.',
  steps: [
    {
      n: '01',
      name: 'Strategy & audiences',
      tagline: 'Know who to reach',
      zephra: ['Uses your business context to choose audiences', 'Proposes the channel mix & messaging', 'Aligns the plan to qualified demand'],
      you: 'Share your goals, customers & budget.',
      output: 'A campaign plan within your budget limit',
      stage: {
        title: 'Start with the business goal.',
        desc: 'Generate relevant enquiries from operations & procurement teams.',
        status: 'Planning',
        metrics: [['Monthly budget', '₹60k'], ['Primary outcome', 'RFQs'], ['Channels', '3']],
        vizTitle: 'Campaign plan',
        bars: [['Google Search', 72], ['LinkedIn', 46], ['Meta', 30]],
      },
    },
    {
      n: '02',
      name: 'Messaging & creative',
      tagline: 'Make every ad relevant',
      zephra: ['Generates concepts tied to buying requirements', 'Avoids generic awareness claims', 'Keeps brand & offer consistent'],
      you: 'Review assets before publishing.',
      output: 'Creative concepts ready for review',
      stage: {
        title: 'Create for the right audience.',
        desc: 'Messaging & creative built around the customer need.',
        status: 'Drafts',
        metrics: [['Concepts', '3'], ['Audience', 'Ops'], ['Offer', 'RFQ']],
        vizTitle: 'Creative concepts',
        bars: [['Reduce downtime', 85], ['Improve reliability', 62], ['Request a quote', 48]],
      },
    },
    {
      n: '03',
      name: 'Landing pages',
      tagline: 'Turn interest into action',
      zephra: ['Builds a page that keeps the ad’s promise', 'Removes unnecessary form friction', 'Asks only for info useful to qualification'],
      you: 'Approve before it goes live.',
      output: 'A matched landing page variant',
      stage: {
        title: 'Connect the ad to the page.',
        desc: 'Create a relevant landing experience for the same offer.',
        status: 'Review',
        metrics: [['Page variant', 'B'], ['Form fields', '4'], ['CTA', 'RFQ']],
        vizTitle: 'Landing-page structure',
        bars: [['Offer & proof', 85], ['Product fit', 65], ['Enquiry form', 48]],
      },
    },
    {
      n: '04',
      name: 'Campaigns & budgets',
      tagline: 'Make investment count',
      zephra: ['Checks settings, assets, pages & measurement', 'Launches only under your permissions', 'Keeps total spend within the cap'],
      you: 'Confirm the launch.',
      output: 'Live campaigns, inside your spend limit',
      stage: {
        title: 'Launch with a defined objective.',
        desc: 'Campaigns, assets & measurement aligned before launch.',
        status: 'Ready',
        metrics: [['Spend limit', '₹60k'], ['Campaigns', '3'], ['Tracking', 'Ready']],
        vizTitle: 'Proposed channel allocation',
        bars: [['Google Ads', 60], ['LinkedIn Ads', 27], ['Meta Ads', 13]],
      },
    },
    {
      n: '05',
      name: 'Tracking & analytics',
      tagline: 'Measure what matters',
      zephra: ['Connects campaign events to qualification feedback', 'Checks event delivery & data quality', 'Looks beyond the form fill'],
      you: 'Share team feedback, or connect CRM signals.',
      output: 'A funnel from enquiry to opportunity',
      stage: {
        title: 'Measure what matters.',
        desc: 'Connect campaign events with available qualification feedback.',
        status: 'Monitoring',
        metrics: [['Enquiries', '80'], ['Qualified', '22'], ['Opportunities', '8']],
        vizTitle: 'Example acquisition funnel',
        bars: [['Enquiries', 100], ['Qualified', 27.5], ['Opportunities', 10]],
      },
    },
    {
      n: '06',
      name: 'Optimisation',
      tagline: 'Improve what works',
      zephra: ['Spots shifts based on cost & lead quality', 'Proposes capped, testable changes', 'Keeps monitoring results 24/7'],
      you: 'Approve significant changes.',
      output: 'A better next decision, every cycle',
      stage: {
        title: 'Improve the next decision.',
        desc: 'Identify a potential shift based on cost & lead quality.',
        status: 'Needs review',
        metrics: [['Spend cap', '₹60k'], ['Test shift', '₹6k'], ['Review', '30d']],
        vizTitle: 'Sample qualified leads by channel',
        bars: [['Google Ads', 80], ['LinkedIn Ads', 65], ['Meta Ads', 25]],
      },
    },
  ],
}

export type Step = (typeof howItWorks.steps)[number]

/* --------------------------------------------------- CONTROL */

export const control = {
  eyebrow: 'Autonomy with accountability',
  title: 'Let AI do the work. {Keep the decisions that matter.}',
  sub: 'Zephra monitors performance, weighs the evidence & decides when to act. Always within the boundaries YOU set.',
  rules: [
    { icon: 'wallet', title: 'Spending limits', desc: 'Total spend stays within the cap.' },
    { icon: 'check-circle', title: 'Approval rules', desc: 'Request approval for significant or sensitive changes.' },
    { icon: 'key', title: 'Account permissions', desc: 'Launches only under your permissions.' },
    { icon: 'sliders', title: 'Change boundaries', desc: 'Make supported changes when evidence & permissions allow.' },
  ],
  rulesSub: 'Review decisions & revoke account access anytime.',
  securityLink: 'Explore trust & security',
} as const

/* ----------------------------------------------------------------- FAQ */

export const faq = {
  eyebrow: 'FAQ',
  title: 'Is Zephra {right for you?}',
  sub: 'Built for businesses where customer acquisition goes beyond the first visit: enquiries, quotes, consultations, appointments & longer sales journeys.',
  pricing: 'Fixed monthly subscription. Ad spend is separate.',
  pricingLink: 'View pricing',
  /** Which items show on the homepage (and in its FAQPage schema). */
  home: [0, 1, 4, 5, 6],
  items: [
    {
      q: 'Can I start without existing campaigns or marketing expertise?',
      a: 'Yes. Start with your goals, customer context & budget. Zephra helps plan & build campaigns. You review & authorise supported actions.',
    },
    {
      q: 'Can I keep my existing agency or team?',
      a: 'Yes. Zephra works alongside your team or agency, with permissions & approvals configured to suit your workflow.',
    },
    {
      q: 'Do I need a CRM?',
      a: 'No CRM is needed for the assessment. For sales-informed optimisation, connect available CRM signals or share feedback from your team.',
    },
    {
      q: 'How is it different from Google or Meta’s AI?',
      a: 'Zephra coordinates campaign elements across channels. It uses available lead-quality & sales feedback alongside ad-platform signals.',
    },
    {
      q: 'Does it guarantee results?',
      a: 'No. It optimises based on available evidence. Results depend on the offer, market, budget & sales process.',
    },
    {
      q: 'Can I explore it before connecting my accounts?',
      a: 'Yes. A demo requires no ad-account access. A free assessment requires an account connection, but does not change campaigns.',
    },
    {
      q: 'How is Zephra priced?',
      a: 'A fixed monthly subscription. Your ad spend is separate & stays in your own ad accounts.',
    },
    {
      q: 'Who is Zephra built for?',
      a: 'Businesses where acquisition goes beyond the first visit: enquiries, quotes, consultations, appointments & longer sales journeys.',
    },
  ],
}

/* ------------------------------------------------------------ CLOSING CTA */

export const closure = {
  title: 'Give your marketing {the attention it deserves.}',
  urgency: 'Every week your campaigns optimise for clicks, budget goes to leads that never become customers. Let’s fix that.',
  demo: { label: 'Book a 30-minute demo', href: '/demo', id: 'close_demo' },
  assessment: { label: 'Get a free ad account assessment', note: '10 to 15 minutes · No campaign changes', href: 'https://zephraai.com/?signup=1', id: 'close_assessment' },
  doubts: ['No ad-account access to book', 'No campaign changes', 'Revoke access anytime', 'Ad spend stays separate'],
}

/* ---------------------------------------------------------------- DEMO */

export const demoPage = {
  eyebrow: 'Book a demo',
  title: 'See how Zephra could work {for your business.}',
  sub: 'Tell us a little about you. We’ll tailor the 30-minute walkthrough to your goals.',
  bullets: [
    'How Zephra could plan & run campaigns for YOUR business',
    'How sales feedback guides what changes next',
    'How spending limits & approvals keep you in control',
    'Where an ad account assessment could find wasted spend',
  ],
  reassurance: ['30 minutes', 'No ad-account access needed', 'No pressure, no obligation'],
  goals: [
    'Already running ads but not seeing results?',
    'No team or marketing expertise?',
    'Too many tools & people to manage?',
    'Getting leads, but not enough customers?',
  ],
  success: {
    title: 'You’re booked in. Thank you.',
    body: 'We’ll be in touch shortly to confirm a time for your 30-minute demo.',
  },
  step1: { title: 'Book your 30-minute demo', cta: 'Continue', note: 'Step 1 of 2 · Takes under a minute' },
  step2: { title: 'Almost done', cta: 'Book my 30-minute demo', note: 'Step 2 of 2' },
}

/* ------------------------------------------------------- SERVICE PAGES */

/**
 * Service page structure (same on every page):
 * breadcrumb → keyword H1 + CTA → sample panel → what Zephra does vs your part
 * → sample scenario (when relevant) → relevant FAQs → other capabilities → closing CTA.
 */
export const services = [
  { slug: 'strategy-audiences', step: 0, h1: 'AI campaign strategy & audiences, aligned to qualified demand', title: 'AI Campaign Strategy & Audiences', scenario: 0, faqs: [0, 2, 3] },
  { slug: 'messaging-creative', step: 1, h1: 'AI ad messaging & creative, built around buying requirements', title: 'AI Ad Messaging & Creative', scenario: null, faqs: [0, 1, 4] },
  { slug: 'landing-pages', step: 2, h1: 'AI landing pages that keep your ad’s promise', title: 'AI Landing Pages', scenario: 2, faqs: [0, 5, 4] },
  { slug: 'campaigns-budgets', step: 3, h1: 'AI campaign & budget management, always within your spend cap', title: 'AI Campaign & Budget Management', scenario: 1, faqs: [3, 6, 1] },
  { slug: 'tracking-analytics', step: 4, h1: 'Marketing tracking & analytics that look beyond the form fill', title: 'Marketing Tracking & Analytics', scenario: 0, faqs: [2, 3, 4] },
  { slug: 'optimisation', step: 5, h1: 'AI campaign optimisation guided by lead quality & sales feedback', title: 'AI Campaign Optimisation', scenario: 1, faqs: [3, 4, 2] },
] as const

export const platformHub = {
  eyebrow: 'The Zephra platform',
  h1: 'One AI marketing platform. {Six connected capabilities.}',
  sub: 'Zephra brings your entire campaign together, powered by your business knowledge, marketing expertise & sales insights.',
}

export const footer = {
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Platform overview', href: '/platform' },
        { label: 'How it works', href: '/#how-it-works' },
        { label: 'Pricing', href: links.pricing },
        { label: 'Free assessment', href: links.assessment },
        { label: 'Book a demo', href: links.demo },
      ],
    },
    {
      title: 'Capabilities',
      links: [
        { label: 'Strategy & audiences', href: '/platform/strategy-audiences' },
        { label: 'Messaging & creative', href: '/platform/messaging-creative' },
        { label: 'Landing pages', href: '/platform/landing-pages' },
        { label: 'Campaigns & budgets', href: '/platform/campaigns-budgets' },
        { label: 'Tracking & analytics', href: '/platform/tracking-analytics' },
        { label: 'Optimisation', href: '/platform/optimisation' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Zephra', href: links.about },
        { label: 'Who it’s for', href: links.industries },
        { label: 'Security', href: links.security },
        { label: site.email, href: `mailto:${site.email}` },
      ],
    },
  ],
  legal: `© 2026 Zephra · ${site.parent}`,
  disclaimer: 'Product previews use illustrative data.',
}
