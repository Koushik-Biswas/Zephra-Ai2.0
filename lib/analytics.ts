/**
 * Tiny first-party tracker. Sends events to /api/events with sendBeacon
 * and mirrors them to window.dataLayer (GA4 / GTM / PostHog ready).
 */

type Props = Record<string, string | number | undefined>

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

const VID_KEY = 'zx_vid'
const VARIANT_KEY = 'zx_variant'
const SEGMENT_KEY = 'zx_segment'

function store(): Storage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

export function getVisitorId(): string {
  const s = store()
  let id = s?.getItem(VID_KEY) ?? ''
  if (!id) {
    id = typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : String(Math.random()).slice(2)
    s?.setItem(VID_KEY, id)
  }
  return id
}

export function setExperiment(variant: string, segment: string) {
  store()?.setItem(VARIANT_KEY, variant)
  store()?.setItem(SEGMENT_KEY, segment)
}

export function getVariantKey(): string {
  return store()?.getItem(VARIANT_KEY) ?? ''
}

export function getSegment(): string {
  return store()?.getItem(SEGMENT_KEY) ?? ''
}

export function track(event: string, props: Props = {}) {
  if (typeof window === 'undefined') return
  const payload = { event, variant: getVariantKey(), segment: getSegment(), vid: getVisitorId(), path: location.pathname, ...props }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ ...payload, event: `zx_${event}` })
  const body = JSON.stringify(payload)
  try {
    if (navigator.sendBeacon?.('/api/events', new Blob([body], { type: 'application/json' }))) return
  } catch {
    /* fall through */
  }
  fetch('/api/events', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {})
}
