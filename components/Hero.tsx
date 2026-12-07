import { ctaLabels, hero, links, results, segmentCopy } from '@/lib/content'
import type { Route } from '@/lib/experiments'
import { HeroPanel } from './HeroPanel'
import { Icon } from './Icon'

/**
 * Above the fold, in priority order: H1 (keyword kicker + promise) → pain + mechanism
 * → CTA → risk reducer → proof. The product panel shows the promise working.
 */
export function Hero({ route }: { route: Route }) {
  const seg = segmentCopy[route.segment]
  const h = hero.headlines[route.headline]
  const label = ctaLabels[route.cta]
  const top = results.metrics[0]

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title" id="hero-title">
            <span className="kicker">{h.kicker}</span>
            <span className="h1-main">
              {h.lead} <span className="h1-soft">{h.accent}</span>
              {h.footnote ? (
                <a href="#results" className="h1-note" aria-label="See result details">
                  *
                </a>
              ) : null}
            </span>
          </h1>

          <p className="hero-sub">
            <strong>{seg.pain}</strong> {hero.sub}
          </p>

          <div className="hero-cta" id="hero-cta">
            {route.cta === 'c' ? (
              <form className="hero-email" action={links.demo} method="get" data-cta-form="hero_email">
                <label htmlFor="hero-email" className="sr-only">
                  Work email
                </label>
                <input id="hero-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder={hero.emailPlaceholder} />
                <button type="submit" className="btn btn-primary" data-cta="hero_primary">
                  {label}
                  <Icon name="arrow" size={17} />
                </button>
              </form>
            ) : (
              <a className="btn btn-primary btn-lg" href={links.demo} data-cta="hero_primary">
                {label}
                <Icon name="arrow" size={17} />
              </a>
            )}
            <a className={route.cta === 'c' ? 'text-link' : 'btn btn-secondary btn-lg'} href={seg.secondary.href} data-cta={seg.secondary.id}>
              {route.cta === 'c' ? <>or {seg.secondary.label.charAt(0).toLowerCase() + seg.secondary.label.slice(1)}</> : seg.secondary.label}
            </a>
          </div>

          <p className="hero-micro">{hero.ctaMicro}</p>

          <div className="hero-proof">
            <a className="hero-stat" href="#results" data-cta="hero_proof">
              <b>{top.value}</b>
              <span>
                {top.label.toLowerCase()}, {top.detail.toLowerCase()}*
              </span>
            </a>
            <p className="hero-clients">
              <span>{hero.proofLabel}</span>
              {results.clients.map((c, i) => (
                <strong key={c}>
                  {i ? <i aria-hidden="true">&</i> : null}
                  {c}
                </strong>
              ))}
            </p>
          </div>
        </div>

        <HeroPanel />
      </div>
    </section>
  )
}
