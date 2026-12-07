import { closure, control, howItWorks, links, results, scenarios, services, site } from '@/lib/content'
import type { getService } from '@/lib/services'
import { Footer } from './Footer'
import { Icon } from './Icon'
import { Navbar } from './Navbar'
import { PageEffects } from './PageEffects'
import { Engine, PanelBar, StagePanel } from './Workspace'

type Svc = NonNullable<ReturnType<typeof getService>>

/**
 * Service page anatomy (identical on every capability page):
 * breadcrumb → keyword H1 + CTA + proof → effort split → output → sample workspace
 * → related teardown → where it fits (internal links) → guardrails → FAQs → closing CTA.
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
      <main id="main" className="svc">
        <section className="svc-hero" aria-labelledby="svc-title">
          <div className="hero-bg" aria-hidden="true">
            <div className="hero-grid-lines" />
            <div className="hero-glow hero-glow-1" />
          </div>
          <div className="wrap">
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
            <div className="svc-hero-grid">
              <div>
                <p className="eyebrow">
                  Step {step.n} of 06 · {step.tagline}
                </p>
                <h1 id="svc-title">{svc.h1}</h1>
                <p className="lead">{svc.lead}</p>
                <div className="svc-actions">
                  <a className="btn btn-primary btn-lg" href={links.demo} data-cta="svc_demo">
                    Book a demo <Icon name="arrow" size={18} />
                  </a>
                  <a className="btn btn-ghost btn-lg" href={links.assessment} data-cta="svc_assessment">
                    Get a free ad assessment
                  </a>
                </div>
                <p className="hero-micro">
                  <Icon name="check" size={15} /> 30-minute demo · No ad-account access needed to book
                </p>
                <div className="hero-proof">
                  <div className="hero-proof-clients">
                    <span className="mono">Trusted by</span>
                    {results.clients.map((c) => (
                      <strong key={c}>{c}</strong>
                    ))}
                  </div>
                </div>
              </div>
              <div className="hiw-panel force-dark">
                <PanelBar label="Illustrative campaign · sample data" />
                <div className="panel-top">
                  <Engine active={svc.step} idPrefix={`svc-${svc.slug}`} />
                  <div className="panel-head">
                    <span className="mono panel-step">
                      Step {step.n} of 06 · {step.name}
                    </span>
                    <h2 className="panel-h">{step.stage.title}</h2>
                    <p>{step.stage.desc}</p>
                    <span className="status">
                      <i /> {step.stage.status}
                    </span>
                  </div>
                </div>
                <StagePanel stage={step.stage} />
                <div style={{ height: 18 }} />
              </div>
            </div>
          </div>
        </section>

        <section className="section svc-effort" aria-labelledby="effort-title">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Effort & output</p>
              <h2 id="effort-title">What Zephra does. What you do.</h2>
            </div>
            <div className="svc-effort-grid">
              <article className="svc-box reveal">
                <span className="mono">Zephra does</span>
                <ul className="checks">
                  {step.zephra.map((z) => (
                    <li key={z}>
                      <Icon name="check" size={16} />
                      {z}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="svc-box svc-you reveal">
                <span className="mono">Your part</span>
                <p>{step.you}</p>
              </article>
              <article className="svc-box svc-out reveal">
                <span className="mono">Output</span>
                <p>{step.output}</p>
              </article>
            </div>
          </div>
        </section>

        {svc.scenarioData ? (
          <section className="section svc-teardown" aria-labelledby="teardown-title">
            <div className="wrap svc-teardown-grid">
              <div className="reveal">
                <p className="eyebrow">{scenarios.eyebrow} · teardown</p>
                <h2 id="teardown-title">{svc.scenarioData.title}</h2>
                <p className="lead">{svc.scenarioData.desc}</p>
                <p className="scenario-action">{svc.scenarioData.action}</p>
              </div>
              <div className="scenario-box reveal">
                <div className="scenario-body single">
                  <table className="scenario-table">
                    <thead>
                      <tr>
                        {svc.scenarioData.cols.map((c, i) => (
                          <th key={c} scope="col" className={i === 2 ? 'win' : undefined}>
                            {c}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {svc.scenarioData.rows.map((r) => (
                        <tr key={r[0]}>
                          <th scope="row">{r[0]}</th>
                          <td>{r[1]}</td>
                          <td className="win">{r[2]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="scenario-foot">
                  {svc.scenarioData.tag}. {scenarios.footnote}
                </p>
              </div>
            </div>
          </section>
        ) : null}

        <section className="section svc-flow" aria-labelledby="flow-title">
          <div className="wrap">
            <div className="section-head reveal">
              <p className="eyebrow">Where it fits</p>
              <h2 id="flow-title">One step in a connected engine.</h2>
              <p className="lead">{howItWorks.loopText}</p>
            </div>
            <ol className="svc-steps">
              {howItWorks.steps.map((s, i) => {
                const target = services.find((x) => x.step === i)!
                const here = i === svc.step
                return (
                  <li key={s.n} className={here ? 'is-here' : ''}>
                    <a href={`/platform/${target.slug}`} aria-current={here ? 'page' : undefined}>
                      <span className="mono">{s.n}</span>
                      <strong>{s.name}</strong>
                      <small>{s.tagline}</small>
                    </a>
                  </li>
                )
              })}
            </ol>
          </div>
        </section>

        <section className="section svc-guard band-dark" aria-labelledby="guard-title">
          <div className="wrap svc-guard-grid">
            <div className="reveal">
              <p className="eyebrow">{control.eyebrow}</p>
              <h2 id="guard-title">{control.rulesTitle}</h2>
              <p className="lead">{control.rulesSub}</p>
            </div>
            <ul className="rules reveal">
              {control.rules.map((r) => (
                <li key={r}>
                  <Icon name="shield" size={16} />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section faq" aria-labelledby="svc-faq-title">
          <div className="wrap faq-layout">
            <div className="faq-intro reveal">
              <p className="eyebrow">Questions</p>
              <h2 id="svc-faq-title">Before you get started</h2>
            </div>
            <div className="faq-list reveal">
              {svc.faqItems.map((item, i) => (
                <details key={item.q} name="svc-faq" open={i === 0}>
                  <summary>
                    {item.q}
                    <span className="faq-plus" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final band-dark" aria-labelledby="svc-close">
          <div className="final-glow" aria-hidden="true" />
          <div className="wrap final-inner reveal">
            <p className="eyebrow">{closure.eyebrow}</p>
            <h2 id="svc-close">{closure.title}</h2>
            <p className="lead">See how Zephra could work for your business.</p>
            <div className="final-actions">
              <a className="btn btn-primary btn-lg" href={links.demo} data-cta="svc_close_demo">
                Book a demo <Icon name="arrow" size={18} />
              </a>
              <a className="btn btn-ghost btn-lg" href={links.assessment} data-cta="svc_close_assessment">
                Run a free assessment
              </a>
            </div>
            <ul className="doubts">
              {closure.doubts.map((d) => (
                <li key={d}>
                  <Icon name="shield" size={16} />
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
      <PageEffects page="service" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    </>
  )
}
