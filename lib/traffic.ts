import type { Segment } from './experiments'

/**
 * Traffic-source decision tree. Runs in proxy.ts on every landing request.
 *
 *   utm_medium/campaign says retargeting, remarketing, email, newsletter → warm
 *   gclid / msclkid / paid-search medium / google|bing + medium          → search  (paid, high intent)
 *   fbclid / li_fat_id / social medium / social source                   → social  (paid or cold)
 *   external social referrer (no UTMs)                                    → social
 *   nothing new + returning visitor (zx_seen)                             → warm
 *   everything else (organic, direct, referral)                           → direct
 */

const BOT_UA =
  /bot|crawl|spider|slurp|bingpreview|mediapartners|facebookexternalhit|embedly|quora link|whatsapp|telegram|discord|skypeuripreview|google-inspectiontool|lighthouse|headlesschrome|pingdom|uptime|curl|wget|python-requests|httpclient|axios|node-fetch|go-http/i

export function isBot(userAgent: string | null | undefined): boolean {
  return !userAgent || BOT_UA.test(userAgent)
}

export function classifySource(params: URLSearchParams, referrer: string | null, ownHost: string): Segment | null {
  const get = (k: string) => (params.get(k) ?? '').toLowerCase()
  const source = get('utm_source')
  const medium = get('utm_medium')
  const campaign = get('utm_campaign')

  if (/retarget|remarket|email|newsletter|nurture/.test(`${medium} ${campaign}`)) return 'warm'
  if (params.has('gclid') || params.has('msclkid') || /cpc|ppc|sem|paid[-_ ]?search/.test(medium) || (/google|bing/.test(source) && !!medium))
    return 'search'
  if (
    params.has('fbclid') ||
    params.has('li_fat_id') ||
    /social/.test(medium) ||
    /facebook|instagram|meta|linkedin|twitter|^x$|youtube/.test(source)
  )
    return 'social'
  if (source || medium) return 'direct'

  if (referrer) {
    try {
      const host = new URL(referrer).hostname
      if (host && host !== ownHost && /facebook|instagram|linkedin|lnkd\.in|t\.co|twitter|youtube/.test(host)) return 'social'
    } catch {
      /* ignore malformed referrers */
    }
  }
  return null
}
