import { NextResponse, type NextRequest } from 'next/server'
import {
  AB_COOKIE,
  CONTROL,
  SEEN_COOKIE,
  SEG_COOKIE,
  decodeVariant,
  encodeRoute,
  isSegment,
  randomVariant,
  type Segment,
} from './lib/experiments'
import { classifySource, isBot } from './lib/traffic'

const YEAR = 60 * 60 * 24 * 365

/**
 * 1. Bots & crawlers always get the control variant (stable SEO, clean data, no cookies).
 * 2. Humans get a sticky A/B bucket + a traffic-source segment (lib/traffic.ts).
 * 3. "/" is rewritten to the matching static page. The URL the visitor sees stays "/".
 */
export function proxy(request: NextRequest) {
  const { searchParams, hostname } = request.nextUrl
  const forced = decodeVariant(searchParams.get('ab'))
  const forcedSeg = searchParams.get('seg')

  const url = request.nextUrl.clone()
  url.searchParams.delete('ab')
  url.searchParams.delete('seg')

  if (isBot(request.headers.get('user-agent'))) {
    url.pathname = `/v/${encodeRoute({ ...(forced ?? CONTROL), segment: isSegment(forcedSeg) ? forcedSeg : 'direct' })}`
    return NextResponse.rewrite(url)
  }

  const stored = decodeVariant(request.cookies.get(AB_COOKIE)?.value)
  const variant = forced ?? stored ?? randomVariant()

  const fromSource = classifySource(searchParams, request.headers.get('referer'), hostname)
  const sessionSeg = request.cookies.get(SEG_COOKIE)?.value
  const returning = request.cookies.has(SEEN_COOKIE)
  const segment: Segment = isSegment(forcedSeg)
    ? forcedSeg
    : (fromSource ?? (isSegment(sessionSeg) ? sessionSeg : returning ? 'warm' : 'direct'))

  url.pathname = `/v/${encodeRoute({ ...variant, segment })}`
  const response = NextResponse.rewrite(url)

  const key = `h${variant.headline}-c${variant.cta}`
  if (!stored || forced) response.cookies.set(AB_COOKIE, key, { path: '/', maxAge: 60 * 60 * 24 * 90, sameSite: 'lax' })
  if (sessionSeg !== segment) response.cookies.set(SEG_COOKIE, segment, { path: '/', sameSite: 'lax' }) // session cookie
  if (!returning) response.cookies.set(SEEN_COOKIE, '1', { path: '/', maxAge: YEAR, sameSite: 'lax' })
  return response
}

export const config = { matcher: '/' }
