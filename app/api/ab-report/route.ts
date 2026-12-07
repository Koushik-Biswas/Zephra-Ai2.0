import { isAdmin, readRecords } from '@/lib/store'
import { EXPERIMENTS, SEGMENTS, decodeVariant } from '@/lib/experiments'
import { requiredSampleSize, srmPValue, twoProportionP } from '@/lib/stats'

export const dynamic = 'force-dynamic'

type Ev = { event: string; variant: string; segment: string; vid: string; path: string; cta?: string; fold?: number; page?: string }
type Row = {
  group: string
  visitors: number
  ctaClickers: number
  demoStarts: number
  demoRequests: number
  ctaRate: number
  conversionRate: number
  liftVsControl: number | null
  pValue: number | null
  significant: boolean | null
  requiredPerArm: number | null
  progress: number | null
}

const pct = (a: number, b: number) => (b ? +((a / b) * 100).toFixed(2) : 0)

function summarise(events: Ev[], groupOf: (e: Ev) => string | null, order?: string[]): Row[] {
  const groups = new Map<string, Record<'v' | 'c' | 's' | 'd', Set<string>>>()
  for (const e of events) {
    const g = groupOf(e)
    if (!g || !e.vid) continue
    if (!groups.has(g)) groups.set(g, { v: new Set(), c: new Set(), s: new Set(), d: new Set() })
    const s = groups.get(g)!
    if (e.event === 'page_view' && e.path === '/') s.v.add(e.vid)
    if (e.event === 'cta_click') s.c.add(e.vid)
    if (e.event === 'demo_step1') s.s.add(e.vid)
    if (e.event === 'demo_submit') s.d.add(e.vid)
  }
  const keys = order ? order.filter((k) => groups.has(k)) : [...groups.keys()].sort()
  const rows = keys.map((group) => {
    const s = groups.get(group)!
    return { group, visitors: s.v.size, ctaClickers: s.c.size, demoStarts: s.s.size, demoRequests: s.d.size }
  })
  const control = rows[0]
  const base = control && control.visitors ? control.demoRequests / control.visitors : 0
  const needed = requiredSampleSize(base, 0.2)
  return rows.map((r) => {
    const isControl = r === control
    const rate = r.visitors ? r.demoRequests / r.visitors : 0
    const p = isControl ? null : twoProportionP(r.demoRequests, r.visitors, control.demoRequests, control.visitors)
    return {
      ...r,
      ctaRate: pct(r.ctaClickers, r.visitors),
      conversionRate: pct(r.demoRequests, r.visitors),
      liftVsControl: isControl || !base ? null : +(((rate - base) / base) * 100).toFixed(1),
      pValue: p === null ? null : +p.toFixed(4),
      significant: p === null ? null : p < 0.05 && !!needed && r.visitors >= needed,
      requiredPerArm: needed,
      progress: needed ? Math.min(100, Math.round((r.visitors / needed) * 100)) : null,
    }
  })
}

export async function GET(request: Request) {
  if (!process.env.ZEPHRA_ADMIN_TOKEN) return Response.json({ error: 'Set ZEPHRA_ADMIN_TOKEN to enable reports.' }, { status: 503 })
  if (!isAdmin(request)) return Response.json({ error: 'Unauthorised' }, { status: 401 })

  const events = (await readRecords<Ev>('events.jsonl')).filter((e) => decodeVariant(e.variant))
  const v = (e: Ev) => decodeVariant(e.variant)!
  const headline = summarise(events, (e) => `headline:${v(e).headline}`, EXPERIMENTS.headline.variants.map((x) => `headline:${x}`))
  const cta = summarise(events, (e) => `cta:${v(e).cta}`, EXPERIMENTS.cta.variants.map((x) => `cta:${x}`))

  const srm = (rows: Row[], variants: readonly string[], weights: number[], prefix: string) => {
    const observed = variants.map((x) => rows.find((r) => r.group === `${prefix}:${x}`)?.visitors ?? 0)
    const p = srmPValue(observed, weights)
    return { observed, pValue: p === null ? null : +p.toFixed(4), mismatch: p !== null && p < 0.01 }
  }

  const landingViews = events.filter((e) => e.event === 'page_view' && e.path === '/' && typeof e.fold === 'number')
  const ctaClicks: Record<string, number> = {}
  for (const e of events) if (e.event === 'cta_click' && e.cta) ctaClicks[e.cta] = (ctaClicks[e.cta] ?? 0) + 1

  const all = summarise(events, () => 'all')[0]

  return Response.json({
    generatedAt: new Date().toISOString(),
    totalEvents: events.length,
    overall: all ?? null,
    foldCtaVisibleRate: pct(landingViews.filter((e) => e.fold === 1).length, landingViews.length),
    experiments: {
      headline: { label: EXPERIMENTS.headline.label, rows: headline, srm: srm(headline, EXPERIMENTS.headline.variants, EXPERIMENTS.headline.weights, 'headline') },
      cta: { label: EXPERIMENTS.cta.label, rows: cta, srm: srm(cta, EXPERIMENTS.cta.variants, EXPERIMENTS.cta.weights, 'cta') },
    },
    byCombination: summarise(events, (e) => e.variant),
    bySegment: summarise(events, (e) => e.segment || 'unknown', [...SEGMENTS, 'unknown']),
    ctaClicks,
    notes: [
      'Conversion = unique visitors who submitted the demo form. The first row of each table is the control.',
      'Significant = p < 0.05 AND the arm reached the sample size needed to detect a 20% relative lift (80% power).',
      'SRM mismatch (p < 0.01) means bucketing or tracking is broken. Fix that before trusting any result.',
      'Run tests for at least one full business week, even when significance arrives earlier.',
    ],
  })
}
