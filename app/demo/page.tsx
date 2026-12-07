import type { Metadata } from 'next'
import { DemoForm } from '@/components/DemoForm'
import { Footer } from '@/components/Footer'
import { Icon } from '@/components/Icon'
import { Navbar } from '@/components/Navbar'
import { PageEffects } from '@/components/PageEffects'
import { ctaLabels, demoPage, results } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Book a demo',
  description: 'Book a 30-minute Zephra AI demo. See how AI could plan, run and optimise your Google, Meta and LinkedIn campaigns. No ad-account access needed.',
  alternates: { canonical: '/demo' },
}

export default function DemoPage() {
  return (
    <>
      <Navbar base="/" ctaLabel={ctaLabels.a} />
      <main className="demo-page" id="main">
        <div className="hero-bg" aria-hidden="true">
          <div className="hero-grid-lines" />
          <div className="hero-glow hero-glow-1" />
        </div>
        <div className="wrap demo-layout">
          <div className="demo-copy">
            <p className="eyebrow">{demoPage.eyebrow}</p>
            <h1>{demoPage.title}</h1>
            <p className="lead">{demoPage.sub}</p>
            <h2 className="demo-h">In 30 minutes, you’ll see:</h2>
            <ul className="checks checks-lg">
              {demoPage.bullets.map((b) => (
                <li key={b}>
                  <Icon name="check" size={18} />
                  {b}
                </li>
              ))}
            </ul>
            <div className="demo-proof">
              <span className="mono">{results.clientsLabel}</span>
              <div>
                {results.clients.map((c) => (
                  <strong key={c}>{c}</strong>
                ))}
              </div>
            </div>
          </div>
          <DemoForm />
        </div>
      </main>
      <Footer />
      <PageEffects page="demo" />
    </>
  )
}
