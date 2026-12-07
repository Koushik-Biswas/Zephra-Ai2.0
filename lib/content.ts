/**
 * Single source of truth for every word on the landing page.
 * All facts come from zephra-homepage-final-v9.html. Nothing external.
 * Copy rules: short sentences, no em dashes or en dashes (use &, commas or "and").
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
  product: 'https://zephraai.com/product',
}

/**
 * Navigation rules (landing page):
 *  - Max 5 anchor links, in the same order as the page. No external exits.
 *  - Persistent primary CTA. Scrollspy shows where you are.
 *  - Paid traffic (search, social segments) gets a focused nav: logo + CTA only.
 */
export const nav = [
  { label: 'Results', href: '#results' },
  { label: 'Why Zephra', href: '#why' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Trust', href: '#trust' },
  { label: 'FAQ', href: '#faq' },
]

export const platforms = [
  { key: 'google', glyph: 'G', name: 'Google Ads' },
  { key: 'meta', glyph: '∞', name: 'Meta Ads' },
  { key: 'linkedin', glyph: 'in', name: 'LinkedIn Ads' },
] as const

/* ---------------------------------------------------------------- HERO */

export const hero = {
  /** SEO keyword kicker, rendered INSIDE the H1 for every variant. */
  kicker: 'AI marketing platform for Google, Meta & LinkedIn Ads',
  kickerRotating: 'For Google, Meta & LinkedIn Ads',
  rotatingPrefix: 'Zephra, the AI marketing platform that',
  rotating: [
    'drives better marketing ROI.',
    'runs your campaigns end to end.',
    'optimises for leads that convert.',
    'reduces wasted ad spend.',
    'understands your business.',
    'optimises your campaigns 24/7.',
  ],
  /** A/B headline variants. "a" is the rotating headline from the source file. */
  /** Which part of the hero visual each rotating phrase points at (copy reinforcement). */
  rotatingFocus: ['chart', 'channels', 'funnel', 'spend', 'move', 'always'],
  headlines: {
    b: { lead: 'Turn your ad spend into customers,', accent: 'not just more leads.', focus: 'funnel' },
    c: { lead: 'Stop paying for leads', accent: 'that never become customers.', focus: 'funnel' },
    /** Three-part formula: RESULT + TIMEFRAME + EMOTIONAL PAYOFF. */
    d: { lead: 'More qualified leads in 30 days,', accent: 'without losing control of your ad spend.', focus: 'chart spend', footnote: true },
  },
  sub: 'Zephra connects lead quality & sales feedback to your campaigns. Then it decides what to change next, 24/7.',
  /** Value-proposition layer 3: three proof bullets under the mechanism. */
  bullets: ['Optimised for leads that convert, not clicks', 'Google, Meta & LinkedIn Ads in one place', 'Your spending limits & approvals, always'],
  ctaMicro: '30-minute demo · No ad-account access needed to book',
  emailPlaceholder: 'Work email',
  footnote: '*Selected reported result: +60% qualified high-value leads over 30 days. Individual outcomes vary.',
  tourLink: 'Watch the 30-second tour',
  proofLabel: 'Trusted by',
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

/** A/B primary CTA label variants. */
export const ctaLabels = {
  a: 'Book a demo',
  b: 'Book my 30-minute demo',
  c: 'Book a demo',
} as const

/* ------------------------------------------------------------- RESULTS */

export const results = {
  eyebrow: 'Real marketing results',
  title: 'Better marketing. Measurable impact.',
  metrics: [
    { prefix: '+', value: 60, suffix: '%', label: 'Qualified high-value leads', detail: 'Measured over 30 days' },
    { prefix: 'Up to ', value: 30, suffix: '%', label: 'Lower cost per opportunity', detail: 'Selected campaign result' },
    { prefix: '', value: 70, suffix: '%', label: 'Relevant leads generated', detail: 'First 100 leads, within 25 days' },
  ],
  note: 'Selected reported campaign results. +60% measured over 30 days. 70% relevance among the first 100 leads within 25 days. Individual outcomes vary.',
  clientsLabel: 'Our clients',
  clients: ['Klüber Lubrication', 'OKS'],
}

/**
 * Customer reviews. Add ONLY approved, attributable quotes.
 * Entries with an empty quote are hidden in production and shown as a
 * reserved slot in development so the team remembers to fill them.
 */
export const testimonials: { company: string; quote: string; name: string; role: string }[] = [
  { company: 'Klüber Lubrication', quote: '', name: '', role: '' },
]

/* ---------------------------------------------------------------- PAIN */

export const pain = {
  eyebrow: 'Sound familiar?',
  title: 'More leads won’t grow your business. Better leads, guided by your sales feedback, will.',
  sub: 'Ad platforms see clicks & form fills. Zephra ALSO sees lead quality & sales outcomes.',
  cards: [
    {
      pain: 'Already running ads but NOT seeing results?',
      fix: 'Find wasted spend & what could improve, before committing more budget.',
      cta: 'Get a free ad account assessment',
      href: links.assessment,
      note: '10 to 15 min · Account connection required · No campaign changes',
      id: 'pain_assessment',
    },
    {
      pain: 'No team or marketing expertise?',
      fix: 'Share your goals. Let AI help create, launch & manage your campaigns.',
      cta: 'See how Zephra could work for you',
      href: links.demo,
      id: 'pain_demo',
    },
    {
      pain: 'Too many tools & people to manage?',
      fix: 'Coordinate creative, targeting, landing pages & campaign decisions in ONE place.',
      cta: 'Explore how it works',
      href: '#how-it-works',
      id: 'pain_how',
    },
    {
      pain: 'Getting leads, but NOT enough customers?',
      fix: 'Use sales feedback to focus acquisition on enquiries worth pursuing.',
      cta: 'See sales-informed optimisation',
      href: '#beyond-the-click',
      id: 'pain_scenarios',
    },
  ],
}

export const scenarios = {
  eyebrow: 'Beyond the click',
  title: 'The cheapest lead is rarely the best one.',
  sub: 'Zephra connects campaign performance with lead quality & sales outcomes. Then it decides what to improve next, even before a sale closes.',
  footnote: 'Illustrative data, not a customer case study or a performance guarantee.',
  items: [
    {
      tab: 'Lead quality',
      tag: 'Real estate · sample scenario',
      title: 'Cheap enquiries aren’t always valuable.',
      desc: 'One audience produces more enquiries. Another generates more attended viewings. Zephra checks lead quality before recommending a change.',
      action: 'Next move: propose a capped budget shift & monitor attended viewings.',
      cols: ['Sample metric', 'Audience A', 'Audience B'],
      rows: [
        ['Spend', '₹30,000', '₹30,000'],
        ['Enquiries', '120', '60'],
        ['Attended viewings', '6', '24'],
        ['Cost / viewing', '₹5,000', '₹1,250'],
      ],
      winner: 2,
    },
    {
      tab: 'Channel budget',
      tag: 'B2B services · sample scenario',
      title: 'The cheapest lead is not the best channel.',
      desc: 'Google generates more enquiries. LinkedIn has more qualified opportunities. A small sample calls for a controlled test, not a sweeping change.',
      action: 'Next move: propose a limited reallocation, subject to approval & learning limits.',
      cols: ['Sample metric', 'Google', 'LinkedIn'],
      rows: [
        ['Spend', '₹40,000', '₹40,000'],
        ['Enquiries', '80', '40'],
        ['Opportunities', '4', '8'],
        ['Cost / opportunity', '₹10,000', '₹5,000'],
      ],
      winner: 2,
    },
    {
      tab: 'Landing pages',
      tag: 'Professional services · sample scenario',
      title: 'The landing page should keep the promise.',
      desc: 'A specific consultation offer sends visitors to a generic page. Zephra prepares a more relevant variant & tracks qualification after it goes live.',
      action: 'Next move: test an aligned page, with approval before publishing.',
      cols: ['Element', 'Current', 'Proposed'],
      rows: [
        ['Offer', 'Our services', 'Consultation'],
        ['Form', '9 fields', '4 fields'],
        ['CTA', 'Learn more', 'Book a call'],
        ['Evaluation', 'Form fills', 'Qualified leads'],
      ],
      winner: 2,
    },
  ],
}

/* --------------------------------------------------------- VALUE PROPS */

export type IconName =
  | 'target'
  | 'channels'
  | 'flow'
  | 'decide'
  | 'shield'
  | 'context'
  | 'team'
  | 'search'

export const valueProps = {
  eyebrow: 'Why Zephra',
  title: 'Make every part of your marketing work better, together.',
  sub: 'Powered by your business knowledge, marketing expertise & sales insights.',
  items: [
    {
      icon: 'target' as IconName,
      label: 'Sales-informed optimisation',
      headline: 'Optimise every campaign on real lead quality & sales outcomes, so your budget buys customers, not clicks.',
      support: 'Ad platforms see clicks. Zephra also sees which leads became business.',
      wide: true,
    },
    {
      icon: 'channels' as IconName,
      label: 'One AI, three channels',
      headline: 'Run Google, Meta & LinkedIn Ads through one coordinated AI & see the whole picture with confidence.',
      support: 'Budget follows qualified leads, not the cheapest clicks.',
    },
    {
      icon: 'flow' as IconName,
      label: 'End-to-end execution',
      headline: 'Get strategy, creative, landing pages, launch & tracking handled end to end, without hiring a bigger team.',
      support: 'Six capabilities. One connected system.',
    },
    {
      icon: 'decide' as IconName,
      label: 'Evidence before action',
      headline: 'Trust an AI that knows when to act, ask, investigate or wait, so nothing changes on a hunch.',
      support: 'Test a change, not an assumption.',
    },
    {
      icon: 'shield' as IconName,
      label: 'Your rules, your accounts',
      headline: 'Set your own spending limits, approval rules & permissions, and relax knowing you stay in control.',
      support: 'Review decisions & revoke account access anytime.',
    },
    {
      icon: 'context' as IconName,
      label: 'Built on your business',
      headline: 'Share your goals, customers & budget and launch campaigns built around your business, even without expertise.',
      support: 'No marketing team required to get started.',
    },
    {
      icon: 'team' as IconName,
      label: 'Works with your team',
      headline: 'Keep your agency or in-house team and give them an AI partner that works 24/7 within your approvals.',
      support: 'Permissions & approvals configured to suit your workflow.',
    },
    {
      icon: 'search' as IconName,
      label: 'Risk-free first step',
      headline: 'Find wasted ad spend in a free 10 to 15 minute assessment, with zero changes to your campaigns.',
      support: 'Account connection required. Campaigns untouched.',
    },
  ],
}

/* -------------------------------------------------------- HOW IT WORKS */

export const howItWorks = {
  eyebrow: 'How it works',
  title: 'From your goals to qualified customers, in six connected steps.',
  sub: 'Your part: share goals, review & approve. Zephra handles the rest, 24/7.',
  yourEffort: 'Goals, reviews & approvals',
  zephraEffort: 'Planning, building, launching, tracking & optimising',
  coreLabel: 'Zephra AI',
  coreLoop: ['Understand', 'Decide', 'Act', 'Learn'],
  coreSub: 'Business context + Marketing expertise',
  inputs: 'Lead quality · CRM signals · Sales outcomes',
  loopTitle: 'Then it learns & goes again.',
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
        metrics: [['Monthly budget', '₹60k', 'Defined limit'], ['Primary outcome', 'RFQs', 'Qualified enquiries'], ['Channels', '3', 'Evaluate fit']],
        vizTitle: 'Campaign plan',
        vizTag: 'Proposed',
        bars: [['Google Search', 72], ['LinkedIn', 46], ['Meta', 30]],
        decision: 'Align the campaign to qualified demand.',
        rule: 'Budget limit stays unchanged.',
        next: 'Review the plan before launch.',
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
        metrics: [['Concepts', '3', 'For review'], ['Audience', 'Ops', 'Decision makers'], ['Offer', 'RFQ', 'Consistent CTA']],
        vizTitle: 'Creative concepts',
        vizTag: 'Draft',
        bars: [['Reduce downtime', 85], ['Improve reliability', 62], ['Request a quote', 48]],
        decision: 'Keep the message aligned.',
        rule: 'Brand & offer stay consistent.',
        next: 'Review assets before publishing.',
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
        metrics: [['Page variant', 'B', 'Draft'], ['Form fields', '4', 'Proposed'], ['CTA', 'RFQ', 'Matches ad']],
        vizTitle: 'Landing-page structure',
        vizTag: 'Draft',
        bars: [['Offer & proof', 85], ['Product fit', 65], ['Enquiry form', 48]],
        decision: 'Remove unnecessary friction.',
        rule: 'Publishing needs approval in this example.',
        next: 'Track qualified enquiries after launch.',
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
        metrics: [['Spend limit', '₹60k', 'No increase'], ['Campaigns', '3', 'Proposed'], ['Tracking', 'Ready', 'Verify setup']],
        vizTitle: 'Proposed channel allocation',
        vizTag: 'Review',
        bars: [['Google Ads', 60], ['LinkedIn Ads', 27], ['Meta Ads', 13]],
        decision: 'Check readiness before launch.',
        rule: 'Total spend stays within the cap.',
        next: 'Confirm launch & monitor delivery.',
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
        metrics: [['Enquiries', '80', 'Sample'], ['Qualified', '22', 'Sample'], ['Opportunities', '8', 'Sample']],
        vizTitle: 'Example acquisition funnel',
        vizTag: 'Sample counts',
        bars: [['Enquiries', 100], ['Qualified', 27.5], ['Opportunities', 10]],
        decision: 'Look beyond the form fill.',
        rule: 'Check event delivery & data quality.',
        next: 'Gather more feedback before drawing conclusions.',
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
        metrics: [['Spend cap', '₹60k', 'Unchanged'], ['Test shift', '₹6k', 'Proposed'], ['Review', '30d', 'Example window']],
        vizTitle: 'Sample qualified leads by channel',
        vizTag: 'Illustrative',
        bars: [['Google Ads', 80], ['LinkedIn Ads', 65], ['Meta Ads', 25]],
        decision: 'Test a change, not an assumption.',
        rule: 'Approval needed for this example.',
        next: 'Review qualification & cost per opportunity.',
      },
    },
  ],
}

export type Step = (typeof howItWorks.steps)[number]

export const midCta = {
  title: 'See how Zephra could work for YOUR business.',
  sub: 'A 30-minute walkthrough, built around your goals. No ad-account access needed to book.',
  proof: 'Trusted by Klüber Lubrication & OKS',
}

/* --------------------------------------------------- TRUST & CONTROL */

export const control = {
  eyebrow: 'Autonomy with accountability',
  title: 'Let AI do the work. Keep the decisions that matter.',
  sub: 'Zephra monitors performance, weighs the evidence & decides when to act. Always within the boundaries YOU set.',
  routerLabel: 'How Zephra decides · illustrative signals',
  decisions: [
    {
      key: 'act',
      tag: '01 / Authorised',
      title: 'Act.',
      desc: 'Make supported changes when evidence & permissions allow.',
      signal: 'Supported change · strong evidence · within permissions',
    },
    {
      key: 'ask',
      tag: '02 / Approval',
      title: 'Ask.',
      desc: 'Request approval for significant or sensitive changes.',
      signal: 'Proposed ₹6k test shift · ₹60k cap unchanged',
    },
    {
      key: 'investigate',
      tag: '03 / Diagnosis',
      title: 'Investigate.',
      desc: 'Check campaign, tracking & sales signals when the cause is unclear.',
      signal: 'Enquiries up · qualified leads flat · cause unclear',
    },
    {
      key: 'wait',
      tag: '04 / Monitor',
      title: 'Wait.',
      desc: 'Keep monitoring when there isn’t enough evidence to act.',
      signal: 'Small sample · not enough evidence yet',
    },
  ],
  rulesTitle: 'Your marketing. Your rules. Your accounts.',
  rulesSub: 'Review decisions & revoke account access anytime.',
  rules: ['Spending limits', 'Approval rules', 'Account permissions', 'Change boundaries'],
  securityLink: 'Explore trust & security',
  riskTitle: 'Zero-pressure ways to start',
  risk: [
    { title: 'Book without access', desc: 'A demo needs NO ad-account access.' },
    { title: 'Assess without changes', desc: 'The free assessment makes NO campaign changes.' },
    { title: 'Leave anytime', desc: 'Revoke account access whenever you want.' },
    { title: 'Simple pricing', desc: 'Fixed monthly subscription. Ad spend is separate.' },
    { title: 'Keep your people', desc: 'Works alongside your agency or team.' },
    { title: 'Honest promises', desc: 'No guarantees. Decisions based on evidence.' },
  ],
}

/* ----------------------------------------------------------------- FAQ */

export const faq = {
  eyebrow: 'Before you get started',
  title: 'Is Zephra right for you?',
  sub: 'Built for businesses where customer acquisition goes beyond the first visit: enquiries, quotes, consultations, appointments & longer sales journeys.',
  industriesLink: 'Explore industry use cases',
  pricingTitle: 'Fixed monthly subscription.',
  pricingSub: 'Ad spend is separate.',
  pricingLink: 'View pricing',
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

/* ------------------------------------------------------------- CLOSURE */

/** Closure: full-page recap, offer stack (commitment ladder) & honest urgency at peak doubt. */
export const closure = {
  eyebrow: 'Make growth work better',
  title: 'Give your marketing the attention it deserves.',
  urgency: 'Every week your campaigns optimise for clicks, budget goes to leads that never become customers.',
  urgencyFix: 'Let’s fix that.',
  recapTitle: 'Here’s everything you get',
  recap: [
    'Strategy & audiences built on your business',
    'Messaging & creative made for the right buyers',
    'Landing pages that keep the ad’s promise',
    'Campaigns & budgets across Google, Meta & LinkedIn',
    'Tracking that looks beyond the form fill',
    'Optimisation guided by lead quality & sales feedback',
    'Spending limits, approvals & permissions you control',
    'A 24/7 engine that knows when to act, ask, investigate or wait',
  ],
  offers: [
    {
      key: 'demo',
      badge: 'Recommended',
      title: 'Book a 30-minute demo',
      desc: 'See how Zephra could work for your business.',
      points: ['30 minutes', 'No ad-account access needed', 'Built around your goals'],
      href: '/demo',
      id: 'close_demo',
    },
    {
      key: 'assessment',
      badge: 'Free',
      title: 'Get a free ad account assessment',
      desc: 'Find wasted spend & what could improve, before committing more budget.',
      points: ['10 to 15 minutes', 'Account connection required', 'No campaign changes'],
      cta: 'Run a free assessment',
      href: 'https://zephraai.com/?signup=1',
      id: 'close_assessment',
    },
  ],
  doubts: ['No ad-account access to book', 'No campaign changes', 'Revoke access anytime', 'Ad spend stays separate'],
}

/* ---------------------------------------------------------------- DEMO */

export const demoPage = {
  eyebrow: 'Book a demo',
  title: 'See how Zephra could work for your business.',
  sub: 'Tell us a little about you. We’ll tailor the 30-minute walkthrough to your goals.',
  bullets: [
    'How Zephra could plan & run campaigns for YOUR business',
    'How sales feedback guides what changes next',
    'How spending limits & approvals keep you in control',
    'Where an ad account assessment could find wasted spend',
  ],
  reassurance: ['30 minutes', 'No ad-account access needed', 'No pressure, no obligation'],
  goals: pain.cards.map((c) => c.pain.replace(/\b(NOT|ONE)\b/g, (m) => m.toLowerCase())),
  success: {
    title: 'You’re booked in. Thank you.',
    body: 'We’ll be in touch shortly to confirm a time for your 30-minute demo.',
  },
  step1: { title: 'Book your 30-minute demo', cta: 'Continue', note: 'Step 1 of 2 · Takes under a minute' },
  step2: { title: 'Almost done', cta: 'Book my 30-minute demo', note: 'Step 2 of 2' },
}

/* ------------------------------------------------------- SERVICE PAGES */

/**
 * Service page structure (same anatomy on every page):
 * breadcrumb → keyword H1 + CTA + proof → what Zephra does vs your part → output
 * → sample workspace → related teardown → where it fits (internal links)
 * → guardrails → relevant FAQs → closing CTA.
 */
export const services = [
  {
    slug: 'strategy-audiences',
    step: 0,
    h1: 'AI campaign strategy & audiences, aligned to qualified demand',
    title: 'AI Campaign Strategy & Audiences',
    scenario: 0,
    faqs: [0, 2, 3],
  },
  {
    slug: 'messaging-creative',
    step: 1,
    h1: 'AI ad messaging & creative, built around buying requirements',
    title: 'AI Ad Messaging & Creative',
    scenario: null,
    faqs: [0, 1, 4],
  },
  {
    slug: 'landing-pages',
    step: 2,
    h1: 'AI landing pages that keep your ad’s promise',
    title: 'AI Landing Pages',
    scenario: 2,
    faqs: [0, 5, 4],
  },
  {
    slug: 'campaigns-budgets',
    step: 3,
    h1: 'AI campaign & budget management, always within your spend cap',
    title: 'AI Campaign & Budget Management',
    scenario: 1,
    faqs: [3, 6, 1],
  },
  {
    slug: 'tracking-analytics',
    step: 4,
    h1: 'Marketing tracking & analytics that look beyond the form fill',
    title: 'Marketing Tracking & Analytics',
    scenario: 0,
    faqs: [2, 3, 4],
  },
  {
    slug: 'optimisation',
    step: 5,
    h1: 'AI campaign optimisation guided by lead quality & sales feedback',
    title: 'AI Campaign Optimisation',
    scenario: 1,
    faqs: [3, 4, 2],
  },
] as const

export const platformHub = {
  eyebrow: 'The Zephra platform',
  h1: 'One AI marketing platform. Six connected capabilities.',
  sub: 'Zephra brings your entire campaign together, powered by your business knowledge, marketing expertise & sales insights.',
}

export const footer = {
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Platform overview', href: '/platform' },
        { label: 'How it works', href: '/#how-it-works' },
        { label: 'Trust & control', href: '/#trust' },
        { label: 'Pricing', href: links.pricing },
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
      title: 'Explore',
      links: [
        { label: 'Who it’s for', href: links.industries },
        { label: 'Results', href: '/#results' },
        { label: 'Free assessment', href: links.assessment },
        { label: 'Book a demo', href: links.demo },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Zephra', href: links.about },
        { label: site.email, href: `mailto:${site.email}` },
        { label: 'Security', href: links.security },
      ],
    },
  ],
  legal: `© 2026 Zephra · ${site.parent}`,
  disclaimer: 'Product previews use illustrative data.',
}
