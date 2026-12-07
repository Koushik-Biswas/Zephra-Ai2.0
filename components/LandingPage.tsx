import { ctaLabels, segmentCopy } from '@/lib/content'
import { encodeVariant, type Route } from '@/lib/experiments'
import { ClosingCta } from './ClosingCta'
import { Control } from './Control'
import { Faq } from './Faq'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { HowItWorks } from './HowItWorks'
import { JsonLd } from './JsonLd'
import { Navbar } from './Navbar'
import { PageEffects } from './PageEffects'
import { Results } from './Results'
import { Why } from './Why'

/**
 * Lean page, one question per section:
 *  Hero: what is it, why care, act now · Results: is it real? · Why: why this, not ad-platform AI?
 *  How it works: how much effort? · Control: what's the risk? · FAQ: anything left? · Closing ask.
 */
export function LandingPage({ route }: { route: Route }) {
  const variant = encodeVariant(route)
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar ctaLabel={ctaLabels[route.cta]} focused={segmentCopy[route.segment].focusedNav} />
      <main id="main" data-variant={variant} data-segment={route.segment}>
        <Hero route={route} />
        <Results />
        <Why />
        <HowItWorks />
        <Control />
        <Faq />
        <ClosingCta />
      </main>
      <Footer />
      <PageEffects variantKey={variant} segment={route.segment} />
      <JsonLd />
    </>
  )
}
