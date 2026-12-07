/**
 * A/B testing config. Pure functions only, safe to import from proxy.ts.
 *
 *  1. proxy.ts buckets each new human visitor (cookie `zx_ab`, 90 days) and
 *     classifies the traffic source into a segment (see lib/traffic.ts).
 *  2. "/" is rewritten to the matching pre-rendered page `/v/<segment>--h?-c?`.
 *     Every combination is static HTML: no flicker, no server render cost.
 *  3. Every analytics event carries variant + segment.
 *  4. /ab (dashboard) and /api/ab-report show lift, significance, SRM & sample size.
 *
 * QA: force a variant with `/?ab=hd-cc` (arms: ha|hd × ca|cc) and a segment with `/?seg=search`.
 */

export const EXPERIMENTS = {
  /**
   * Two arms each, so a test can finish on modest traffic.
   * Headline: a = source benefit headline (control) · d = three-part formula (result + 30 days + control).
   * CTA: a = "Book a demo" button (control) · c = inline work-email field.
   * Letters are kept stable so historic data stays comparable. Add arms here; routes regenerate.
   */
  headline: { variants: ['a', 'd'] as const, weights: [50, 50], label: 'Hero headline' },
  cta: { variants: ['a', 'c'] as const, weights: [50, 50], label: 'Hero CTA' },
}

export const SEGMENTS = ['direct', 'search', 'social', 'warm'] as const

export type HeadlineVariant = (typeof EXPERIMENTS.headline.variants)[number]
export type CtaVariant = (typeof EXPERIMENTS.cta.variants)[number]
export type Segment = (typeof SEGMENTS)[number]
export type Variant = { headline: HeadlineVariant; cta: CtaVariant }
export type Route = Variant & { segment: Segment }

export const AB_COOKIE = 'zx_ab'
export const SEG_COOKIE = 'zx_seg'
export const SEEN_COOKIE = 'zx_seen'
export const CONTROL: Variant = { headline: 'a', cta: 'a' }
export const DEFAULT_ROUTE: Route = { ...CONTROL, segment: 'direct' }

export function encodeVariant(v: Variant): string {
  return `h${v.headline}-c${v.cta}`
}

export function decodeVariant(key: string | null | undefined): Variant | null {
  const m = /^h([ad])-c([ac])$/.exec(key ?? '')
  return m ? { headline: m[1] as HeadlineVariant, cta: m[2] as CtaVariant } : null
}

export function isSegment(s: string | null | undefined): s is Segment {
  return (SEGMENTS as readonly string[]).includes(s ?? '')
}

export function encodeRoute(r: Route): string {
  return `${r.segment}--${encodeVariant(r)}`
}

export function decodeRoute(key: string | null | undefined): Route | null {
  const [segment, v] = (key ?? '').split('--')
  const variant = decodeVariant(v)
  return isSegment(segment) && variant ? { ...variant, segment } : null
}

export function allVariants(): Variant[] {
  return EXPERIMENTS.headline.variants.flatMap((headline) => EXPERIMENTS.cta.variants.map((cta) => ({ headline, cta })))
}

export function allRoutes(): Route[] {
  return SEGMENTS.flatMap((segment) => allVariants().map((v) => ({ ...v, segment })))
}

function pick<T>(items: readonly T[], weights: readonly number[]): T {
  const total = weights.reduce((a, b) => a + b, 0)
  let r = Math.random() * total
  for (let i = 0; i < items.length; i++) {
    r -= weights[i]
    if (r < 0) return items[i]
  }
  return items[items.length - 1]
}

export function randomVariant(): Variant {
  return {
    headline: pick(EXPERIMENTS.headline.variants, EXPERIMENTS.headline.weights),
    cta: pick(EXPERIMENTS.cta.variants, EXPERIMENTS.cta.weights),
  }
}
