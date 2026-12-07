import { closure, ctaLabels, results } from '@/lib/content'
import type { CtaVariant } from '@/lib/experiments'
import { Icon } from './Icon'

/**
 * The closure: placed at peak doubt (after the FAQ).
 * Honest urgency (cost of inaction) → full-page recap → offer stack as a
 * commitment ladder (demo or free assessment) → final doubt-killers + proof.
 */
export function Closure({ cta }: { cta: CtaVariant }) {
  return (
    <section className="closure band-dark" id="get-started" aria-labelledby="closure-title">
      <div className="final-glow" aria-hidden="true" />
      <div className="wrap">
        <div className="closure-head reveal">
          <p className="eyebrow">{closure.eyebrow}</p>
          <h2 id="closure-title">{closure.title}</h2>
          <p className="closure-urgency">
            {closure.urgency} <strong>{closure.urgencyFix}</strong>
          </p>
        </div>

        <div className="closure-grid">
          <div className="recap reveal">
            <h3>{closure.recapTitle}</h3>
            <ul className="checks">
              {closure.recap.map((r) => (
                <li key={r}>
                  <Icon name="check" size={16} />
                  {r}
                </li>
              ))}
            </ul>
            <div className="recap-proof">
              <span className="mono">{results.clientsLabel}</span>
              {results.clients.map((c) => (
                <strong key={c}>{c}</strong>
              ))}
            </div>
          </div>

          <div className="offers">
            {closure.offers.map((o, i) => (
              <article key={o.key} className={`offer reveal${i === 0 ? ' offer-main' : ''}`} style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="offer-badge mono">{o.badge}</span>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
                <ul className="offer-points">
                  {o.points.map((pt) => (
                    <li key={pt}>
                      <Icon name="check" size={14} />
                      {pt}
                    </li>
                  ))}
                </ul>
                <a className={`btn ${i === 0 ? 'btn-primary' : 'btn-ghost'} btn-lg btn-block`} href={o.href} data-cta={o.id}>
                  {'cta' in o ? o.cta : ctaLabels[cta]} <Icon name="arrow" size={18} />
                </a>
              </article>
            ))}
          </div>
        </div>

        <ul className="doubts reveal">
          {closure.doubts.map((d) => (
            <li key={d}>
              <Icon name="shield" size={16} />
              {d}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
