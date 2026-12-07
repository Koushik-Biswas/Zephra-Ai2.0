import { pain } from '@/lib/content'
import { Icon } from './Icon'
import { Scenarios } from './Scenarios'

export function Pain() {
  return (
    <section className="section pain" id="pain" aria-labelledby="pain-title">
      <div className="wrap">
        <div className="section-head center reveal">
          <p className="eyebrow">{pain.eyebrow}</p>
          <h2 id="pain-title">{pain.title}</h2>
          <p className="lead">{pain.sub}</p>
        </div>

        <div className="pain-grid">
          {pain.cards.map((c, i) => (
            <article key={c.id} className="pain-card reveal" style={{ transitionDelay: `${i * 70}ms` }}>
              <span className="pain-x" aria-hidden="true">
                <Icon name="x" size={14} />
              </span>
              <h3>{c.pain}</h3>
              <p>
                <span className="fix-label">The fix:</span> {c.fix}
              </p>
              <a className="link-arrow" href={c.href} data-cta={c.id}>
                {c.cta} <Icon name="arrow" size={16} />
              </a>
              {c.note ? <small className="pain-note">{c.note}</small> : null}
            </article>
          ))}
        </div>

        <Scenarios />
      </div>
    </section>
  )
}
