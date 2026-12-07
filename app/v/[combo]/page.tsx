import type { Metadata } from 'next'
import { LandingPage } from '@/components/LandingPage'
import { allRoutes, decodeRoute, DEFAULT_ROUTE, encodeRoute } from '@/lib/experiments'

/** Every segment x headline x CTA combination is pre-rendered as static HTML at build time. */
export const dynamicParams = false

export function generateStaticParams() {
  return allRoutes().map((r) => ({ combo: encodeRoute(r) }))
}

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default async function VariantPage({ params }: { params: Promise<{ combo: string }> }) {
  const { combo } = await params
  return <LandingPage route={decodeRoute(combo) ?? DEFAULT_ROUTE} />
}
