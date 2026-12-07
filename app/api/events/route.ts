import { appendRecord, clip } from '@/lib/store'
import { decodeVariant, isSegment } from '@/lib/experiments'
import { isBot } from '@/lib/traffic'

const ALLOWED = new Set(['page_view', 'cta_click', 'scroll_depth', 'demo_step1', 'demo_submit', 'tour_open', 'tour_complete'])

export async function POST(request: Request) {
  // Bots never enter experiment data.
  if (isBot(request.headers.get('user-agent'))) return new Response(null, { status: 204 })

  const text = await request.text()
  if (text.length > 2000) return new Response(null, { status: 413 })
  let data: Record<string, unknown>
  try {
    data = JSON.parse(text)
  } catch {
    return new Response(null, { status: 400 })
  }
  const event = clip(data.event, 32)
  if (!ALLOWED.has(event)) return new Response(null, { status: 400 })

  const variant = clip(data.variant, 12)
  const segment = clip(data.segment, 12)
  const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : undefined)
  await appendRecord('events.jsonl', {
    ts: new Date().toISOString(),
    event,
    variant: decodeVariant(variant) ? variant : '',
    segment: isSegment(segment) ? segment : '',
    vid: clip(data.vid, 64),
    path: clip(data.path, 120),
    page: clip(data.page, 24) || undefined,
    cta: clip(data.cta, 48) || undefined,
    depth: num(data.depth),
    fold: num(data.fold),
    vh: num(data.vh),
    vw: num(data.vw),
  })
  return new Response(null, { status: 204 })
}
