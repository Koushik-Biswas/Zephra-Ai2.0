'use client'

import { useEffect, useRef, useState } from 'react'
import { results, testimonials } from '@/lib/content'

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [value, setValue] = useState(to)
  const started = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!started.current) setValue(0)
  }, [])

  useEffect(() => {
    if (!run || started.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    started.current = true
    const start = performance.now()
    const dur = 1400
    let raf = 0
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur)
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, to])

  return <>{value}</>
}

export function Results() {
  const ref = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)
  const showDraft = process.env.NODE_ENV !== 'production'
  const quotes = testimonials.filter((t) => t.quote || showDraft)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="results section-tight" id="results" ref={ref} aria-labelledby="results-title">
      <div className="wrap">
        <div className="results-head">
          <p className="eyebrow">{results.eyebrow}</p>
          <h2 id="results-title">{results.title}</h2>
        </div>

        <div className="result-metrics">
          {results.metrics.map((m) => (
            <article key={m.label} className="result-card">
              <strong>
                {m.prefix.trim() === 'Up to' ? <small>Up to </small> : m.prefix}
                <CountUp to={m.value} run={inView} />
                {m.suffix}
              </strong>
              <h3>{m.label}</h3>
              <p>{m.detail}</p>
            </article>
          ))}
        </div>

        <p className="results-note">* {results.note}</p>

        <div className="clients">
          <span className="mono">{results.clientsLabel}</span>
          <div className="client-names">
            {results.clients.map((c, i) => (
              <span key={c} className="client-name">
                {i > 0 ? <i className="client-divider" aria-hidden="true" /> : null}
                {c}
              </span>
            ))}
          </div>
        </div>

        {quotes.length > 0 ? (
          <div className="quotes">
            {quotes.map((t) =>
              t.quote ? (
                <figure key={t.company} className="quote">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <blockquote>{t.quote}</blockquote>
                  <figcaption>
                    <span className="quote-avatar" aria-hidden="true">
                      {t.name
                        .split(' ')
                        .map((p) => p[0])
                        .join('')
                        .slice(0, 2)}
                    </span>
                    <span>
                      <strong>{t.name}</strong>
                      <small>
                        {t.role}, {t.company}
                      </small>
                    </span>
                  </figcaption>
                </figure>
              ) : (
                <figure key={t.company} className="quote quote-draft">
                  <span className="quote-mark" aria-hidden="true">“</span>
                  <blockquote>[Approved {t.company} testimonial goes here]</blockquote>
                  <figcaption>
                    <small>Dev-only slot. Add the approved quote in lib/content.ts. Hidden in production until filled.</small>
                  </figcaption>
                </figure>
              ),
            )}
          </div>
        ) : null}
      </div>
    </section>
  )
}
