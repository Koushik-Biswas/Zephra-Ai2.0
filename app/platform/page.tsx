import type { Metadata } from 'next'
import { ClosingCta } from '@/components/ClosingCta'
import { Footer } from '@/components/Footer'
import { Icon } from '@/components/Icon'
import { Navbar } from '@/components/Navbar'
import { PageEffects } from '@/components/PageEffects'
import { howItWorks, links, platformHub, results, services } from '@/lib/content'
import { Accent } from '@/components/Accent'

export const metadata: Metadata = {
  title: 'AI Marketing Platform: Six Connected Capabilities',
  description: platformHub.sub,
  alternates: { canonical: '/platform' },
}

export default function PlatformHub() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar base="/" ctaLabel="Book a demo" />
      <main id="main">
        <section className="page-hero" aria-labelledby="hub-title">
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="crumbs">
              <ol>
                <li>
                  <a href="/">Home</a>
                </li>
                <li aria-current="page">Platform</li>
              </ol>
            </nav>
            <div className="page-hero-narrow">
              <p className="eyebrow">{platformHub.eyebrow}</p>
              <h1 id="hub-title"><Accent text={platformHub.h1} /></h1>
              <p className="lead">{platformHub.sub}</p>
              <div className="actions">
                <a className="btn btn-primary btn-lg" href={links.demo} data-cta="hub_demo">
                  Book a demo <Icon name="arrow" size={17} />
                </a>
                <a className="btn btn-secondary btn-lg" href="/#how-it-works">
                  See how it works
                </a>
              </div>
              <p className="hero-micro">
                Trusted by <strong>{results.clients.join(' & ')}</strong>
              </p>
            </div>
          </div>
        </section>
        <section className="section section-alt" aria-label="Capabilities">
          <div className="wrap">
            <ol className="hub-grid">
              {services.map((s) => {
                const step = howItWorks.steps[s.step]
                return (
                  <li key={s.slug} className="reveal">
                    <a className="hub-card" href={`/platform/${s.slug}`}>
                      <span className="hub-n">{step.n}</span>
                      <h2>{step.name}</h2>
                      <p>{s.h1}.</p>
                      <p className="hub-out">
                        <span>Output</span> {step.output}
                      </p>
                      <span className="text-link">
                        Explore <Icon name="arrow" size={15} />
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
        <ClosingCta idPrefix="hub_" />
      </main>
      <Footer />
      <PageEffects page="service" />
    </>
  )
}
