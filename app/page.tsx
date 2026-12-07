import { LandingPage } from '@/components/LandingPage'
import { DEFAULT_ROUTE } from '@/lib/experiments'

/** Fallback for "/" when proxy.ts is not running. proxy.ts normally rewrites to /v/<route>. */
export default function Home() {
  return <LandingPage route={DEFAULT_ROUTE} />
}
