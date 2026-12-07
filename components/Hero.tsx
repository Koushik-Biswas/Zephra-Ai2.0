import { ctaLabels, hero, links, platforms, results, segmentCopy } from '@/lib/content'
import type { Route } from '@/lib/experiments'
import { HeroVisual } from './HeroVisual'
import { Icon } from './Icon'
import { RotatingHeadline } from './RotatingHeadline'
import { TourButton } from './ProductTour'

/**
 * Above-the-fold engineering. Everything a non-scroller needs, in priority order:
 * H1 (keyword kicker + promise) → pain + mechanism → 3 proof bullets → CTA → risk reducer → social proof.
 * The visual mirrors the headline (data-focus) so the fold design reinforces the copy.
 */
export function Hero({ route }: { route: Route }) {
  const seg = segmentCopy[route.segment]
  const top = results.metrics[0]
  const label = ctaLabels[route.cta]
  const isRotating = route.headline === 'a'
  const fixed = route.headline === 'a' ? null : hero.headlines[route.headline]
  const focus = fixed ? fixed.focus : hero.rotatingFocus[0]

  return (
    <section className="hero" id="top" data-focus={focus} aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid-lines" />
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>

      <div className="wrap hero-layout">
        <div className="hero-copy">
          {isRotating ? (
            <RotatingHeadline kicker={hero.kickerRotating} />
          ) : (
            <h1 className="hero-title" id="hero-title">
              <span className="h1-kicker">
                <span className="pill-dot" aria-hidden="true" />
                <span>
                  {hero.kicker.split(' for ')[0]}
                  <span className="k-ext"> for {hero.kicker.split(' for ')[1]}</span>
                </span>
              </span>
              <span className="h1-main">
                {fixed!.lead} <span className="grad-text">{fixed!.accent}</span>
                {'footnote' in fixed! ? (
                  <a href="#results" className="h1-note" aria-label="See result details">
                    *
                  </a>
                ) : null}
              </span>
            </h1>
          )}

          <p className="hero-sub">
            <strong>{seg.pain}</strong> {hero.sub}
          </p>

          <ul className="hero-bullets">
            {hero.bullets.map((b) => (
              <li key={b}>
                <Icon name="check" size={16} />
                {b}
              </li>
            ))}
          </ul>

          <div className="hero-cta" id="hero-cta">
            {route.cta === 'c' ? (
              <form className="hero-email" action={links.demo} method="get" data-cta-form="hero_email">
                <label htmlFor="hero-email" className="sr-only">
                  Work email
                </label>
                <input id="hero-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder={hero.emailPlaceholder} />
                <button type="submit" className="btn btn-primary btn-lg" data-cta="hero_primary">
                  {label}
                  <Icon name="arrow" size={18} />
                </button>
              </form>
            ) : (
              <a className="btn btn-primary btn-lg" href={links.demo} data-cta="hero_primary">
                {label}
                <Icon name="arrow" size={18} />
              </a>
            )}
            <a className={route.cta === 'c' ? 'hero-secondary-link' : 'btn btn-ghost btn-lg'} href={seg.secondary.href} data-cta={seg.secondary.id}>
              {route.cta === 'c' ? <>or {seg.secondary.label.charAt(0).toLowerCase() + seg.secondary.label.slice(1)}</> : seg.secondary.label}
              {route.cta === 'c' ? <Icon name="arrow" size={14} /> : null}
            </a>
          </div>

          <p className="hero-micro">
            <Icon name="check" size={15} /> {hero.ctaMicro}
          </p>

          <div className="hero-proof">
            <div className="hero-proof-clients">
              <span className="mono">{hero.proofLabel}</span>
              {results.clients.map((c) => (
                <strong key={c}>{c}</strong>
              ))}
            </div>
            <a className="hero-proof-stat" href="#results" data-cta="hero_proof">
              <b>
                {top.prefix}
                {top.value}
                {top.suffix}
              </b>
              <span>
                {top.label.toLowerCase()}
                <small>{top.detail.toLowerCase()}*</small>
              </span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroVisual />
        </div>
      </div>

      <div className="wrap hero-foot">
        <div className="platforms">
          <span className="mono">Works across</span>
          {platforms.map((p) => (
            <span key={p.key} className="platform">
              <b className={`glyph glyph-${p.key}`}>{p.glyph}</b>
              {p.name}
            </span>
          ))}
        </div>
        <TourButton label={hero.tourLink} ctaHref={links.demo} ctaLabel={label} />
      </div>
    </section>
  )
}
