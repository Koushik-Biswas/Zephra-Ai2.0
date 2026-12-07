import { closure, howItWorks, links, scenarios, services, site } from '@/lib/content'
import type { getService } from '@/lib/services'
import { ClosingCta } from './ClosingCta'
import { FaqList } from './Faq'
import { Footer } from './Footer'
import { Icon } from './Icon'
import { Navbar } from './Navbar'
import { PageEffects } from './PageEffects'
import { ScenarioTable } from './ScenarioTable'
import { StageView } from './StageView'

type Svc = NonNullable<ReturnType<typeof getService>>

/**
 * Service page (same on every capability):
 * breadcrumb → keyword H1 + CTA → sample panel → what Zephra does vs your part
 * → sample scenario → FAQs → other capabilities (internal links) → closing CTA.
 */
export function ServicePage({ svc }: { svc: Svc }) {
  const step = svc.stepData
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: svc.title,
        serviceType: step.name,
        description: svc.description,
        url: svc.url,
        provider: { '@type': 'Organization', name: site.name, url: site.url },
        areaServed: 'Worldwide',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
          { '@type': 'ListItem', position: 2, name: 'Platform', item: `${site.url}/platform` },
          { '@type': 'ListItem', position: 3, name: step.name, item: svc.url },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: svc.faqItems.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar base="/" ctaLabel="Book a demo" />
      <main id="main">
        <section className="page-hero" aria-labelledby="svc-title">
          <div className="wrap split split-top">
            <div>
              <nav aria-label="Breadcrumb" className="crumbs">
                <ol>
                  <li>
                    <a href="/">Home</a>
                  </li>
                  <li>
                    <a href="/platform">Platform</a>
                  </li>
                  <li aria-current="page">{step.name}</li>
                </ol>
              </nav>
              <p className="eyebrow">
                Step {step.n} of 06 · {step.tagline}
              </p>
              <h1 id="svc-title">{svc.h1}</h1>
              <p className="lead">{svc.lead}</p>
              <div className="actions">
                <a className="btn btn-primary btn-lg" href={links.demo} data-cta="svc_demo">
                  Book a demo <Icon name="arrow" size={17} />
                </a>
                <a className="btn btn-secondary btn-lg" href={links.assessment} data-cta="svc_assessment">
                  Get a free ad assessment
                </a>
              </div>
              <p className="hero-micro">{closure.doubts[0]} · 30-minute demo</p>
            </div>
            <div className="panel">
              <StageView step={step} />
              <p className="panel-foot">Illustrative campaign · sample data</p>
            </div>
          </div>
        </section>

        <section className="section section-alt" aria-labelledby="effort-title">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Effort & output</p>
              <h2 id="effort-title">What Zephra does. What you do.</h2>
            </div>
            <div className="effort reveal">
              <div className="effort-box">
                <p className="panel-label">Zephra does</p>
                <ul className="checks">
                  {step.zephra.map((z) => (
                    <li key={z}>
                      <Icon name="check" size={16} />
                      {z}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="effort-box">
                <p className="panel-label">Your part</p>
                <p className="effort-big">{step.you}</p>
              </div>
              <div className="effort-box">
                <p className="panel-label">Output</p>
                <p className="effort-big">{step.output}</p>
              </div>
            </div>
          </div>
        </section>

        {svc.scenarioData ? (
          <section className="section" aria-labelledby="scenario-title">
            <div className="wrap split">
              <div className="split-copy reveal">
                <p className="eyebrow">Sample scenario</p>
                <h2 id="scenario-title">{svc.scenarioData.title}</h2>
                <p className="lead">{svc.scenarioData.desc}</p>
              </div>
              <div className="panel scenario reveal">
                <div className="scenario-body">
                  <p className="panel-label">{svc.scenarioData.tag}</p>
                  <ScenarioTable cols={svc.scenarioData.cols} rows={svc.scenarioData.rows} />
                  <p className="next-move">
                    <span>Next move</span> {svc.scenarioData.action}
                  </p>
                </div>
                <p className="panel-foot">{scenarios.footnote}</p>
              </div>
            </div>
          </section>
        ) : null}

        <section className={`section${svc.scenarioData ? ' section-alt' : ''}`} aria-labelledby="svc-faq-title">
          <div className="wrap split split-top">
            <div className="split-copy reveal">
              <p className="eyebrow">Questions</p>
              <h2 id="svc-faq-title">Before you get started</h2>
            </div>
            <div className="reveal">
              <FaqList items={svc.faqItems} name="svc-faq" />
            </div>
          </div>
        </section>

        <section className={`section${svc.scenarioData ? '' : ' section-alt'}`} aria-labelledby="flow-title">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Where it fits</p>
              <h2 id="flow-title">One step in a connected engine.</h2>
              <p className="lead">{howItWorks.loopText}</p>
            </div>
            <ol className="step-links reveal">
              {howItWorks.steps.map((s, i) => {
                const target = services.find((x) => x.step === i)!
                const here = i === svc.step
                return (
                  <li key={s.n}>
                    <a href={`/platform/${target.slug}`} aria-current={here ? 'page' : undefined}>
                      <span>{s.n}</span>
                      <strong>{s.name}</strong>
                      <small>{s.tagline}</small>
                    </a>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        <ClosingCta idPrefix="svc_" />
      </main>
      <Footer />
      <PageEffects page="service" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </>
  )
}
