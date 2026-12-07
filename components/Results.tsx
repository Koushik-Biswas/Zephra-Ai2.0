import { hero, results, testimonials } from '@/lib/content'

/** Proof band directly under the hero: clients, three reported figures, the qualifier. */
export function Results() {
  const quotes = testimonials.filter((t) => t.quote.trim())
  return (
    <section className="results" id="results" aria-label="Results">
      <div className="wrap">
        <div className="results-clients">
          <span className="label">{results.clientsLabel}</span>
          {results.clients.map((c) => (
            <strong key={c}>{c}</strong>
          ))}
        </div>
        <dl className="results-grid">
          {results.metrics.map((m) => (
            <div key={m.label} className="metric">
              <dt>{m.label}</dt>
              <dd>
                <b>{m.value}</b>
                <span>{m.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
        {quotes.map((t) => (
          <figure key={t.company} className="quote">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              {t.name}, {t.role} · {t.company}
            </figcaption>
          </figure>
        ))}
        <p className="fine">
          {results.note} {hero.footnote}
        </p>
      </div>
    </section>
  )
}
