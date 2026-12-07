import { ctaLabels, segmentCopy } from '@/lib/content'
import { encodeVariant, type Route } from '@/lib/experiments'
import { Closure } from './Closure'
import { Control } from './Control'
import { Faq } from './Faq'
import { Footer } from './Footer'
import { Hero } from './Hero'
import { HowItWorks } from './HowItWorks'
import { JsonLd } from './JsonLd'
import { MidCta } from './MidCta'
import { Navbar } from './Navbar'
import { PageEffects } from './PageEffects'
import { Pain } from './Pain'
import { Results } from './Results'
import { StickyCta } from './StickyCta'
import { ValueProps } from './ValueProps'

/**
 * High-converting anatomy (copy-first, every section answers the next question):
 *  1 Hero: what is it, why care, how, proof, act now (above the fold)
 *  2 Results: is it real?            3 Pain & teardown: is this my problem?
 *  4 Why Zephra: what do I get?      5 How it works: how much effort?
 *  6 Mid CTA: escalation             7 Trust & control: what's the risk?
 *  8 FAQ: remaining doubts           9 Closure: recap, offer stack, urgency
 */
export function LandingPage({ route }: { route: Route }) {
  const ctaLabel = ctaLabels[route.cta]
  const variant = encodeVariant(route)
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar ctaLabel={ctaLabel} focused={segmentCopy[route.segment].focusedNav} />
      <main id="main" data-variant={variant} data-segment={route.segment}>
        <Hero route={route} />
        <Results />
        <Pain />
        <ValueProps />
        <HowItWorks />
        <MidCta ctaLabel={ctaLabel} />
        <Control />
        <Faq ctaLabel={ctaLabel} />
        <Closure cta={route.cta} />
      </main>
      <Footer />
      <StickyCta ctaLabel={ctaLabel} />
      <PageEffects variantKey={variant} segment={route.segment} />
      <JsonLd />
    </>
  )
}
