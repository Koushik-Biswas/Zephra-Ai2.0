import type { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Icon } from '@/components/Icon'
import { Navbar } from '@/components/Navbar'
import { PageEffects } from '@/components/PageEffects'
import { Engine } from '@/components/Workspace'
import { closure, howItWorks, links, platformHub, results, services } from '@/lib/content'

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
      <main id="main" className="svc">
        <section className="svc-hero" aria-labelledby="hub-title">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-grid-lines" />
            <div className="hero-glow hero-glow-1" />
          </div>
          <div className="wrap svc-hero-grid">
            <div>
              <nav aria-label="Breadcrumb" className="crumbs">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li aria-current="page">Platform</li>
                </ol>
              </nav>
              <p className="eyebrow">{platformHub.eyebrow}</p>
              <h1 id="hub-title">{platformHub.h1}</h1>
              <p className="lead">{platformHub.sub}</p>
              <div className="svc-actions">
                <a className="btn btn-primary btn-lg" href={links.demo} data-cta="hub_demo">
                  Book a demo <Icon name="arrow" size={18} />
                </a>
                <a className="btn btn-ghost btn-lg" href="/#how-it-works">
                  See how it works
                </a>
              </div>
              <div className="hero-proof">
                <div className="hero-proof-clients">
                  <span className="mono">Trusted by</span>
                  {results.clients.map((c) => (
                    <strong key={c}>{c}</strong>
                  ))}
                </div>
              </div>
            </div>
            <div className="hub-engine force-dark">
              <Engine active={5} idPrefix="hub" />
              <p className="mono">{howItWorks.inputs}</p>
            </div>
          </div>
        </section>
        <section className="section" aria-label="Capabilities">
          <div className="wrap">
            <ol className="hub-grid">
              {services.map((s) => {
                const step = howItWorks.steps[s.step]
                return (
                  <li key={s.slug} className="reveal">
                    <a className="hub-card" href={`/platform/${s.slug}`}>
                      <span className="mono">
                        {step.n} · {step.tagline}
                      </span>
                      <h2>{step.name}</h2>
                      <p>{s.h1}.</p>
                      <small>
                        <b>Output</b> {step.output}
                      </small>
                      <span className="link-arrow">
                        Explore {step.name.toLowerCase()} <Icon name="arrow" size={16} />
                      </span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>
        <section className="final band-dark" aria-labelledby="hub-close">
          <div className="final-glow" aria-hidden="true" />
          <div className="wrap final-inner reveal">
            <p className="eyebrow">{closure.eyebrow}</p>
            <h2 id="hub-close">{closure.title}</h2>
            <div className="final-actions">
              <a className="btn btn-primary btn-lg" href={links.demo} data-cta="hub_close_demo">
                Book a demo <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn-ghost btn-lg" href={links.assessment}>
                Run a free assessment
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PageEffects page="service" />
    </>
  )
}
