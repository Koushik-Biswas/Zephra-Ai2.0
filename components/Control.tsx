'use client'

import { useEffect, useRef, useState } from 'react'
import { control, links } from '@/lib/content'
import { Icon } from './Icon'

export function Control() {
  const [active, setActive] = useState(1)
  const [auto, setAuto] = useState(true)
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const d = control.decisions

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || !visible || hover) return
    const t = window.setInterval(() => setActive((i) => (i + 1) % d.length), 3200)
    return () => window.clearInterval(t)
  }, [auto, visible, hover, d.length])

  return (
    <section className="section control band-dark" id="trust" aria-labelledby="control-title">
      <div className="wrap">
        <div className="control-layout">
          <div className="control-intro reveal">
            <p className="eyebrow">{control.eyebrow}</p>
            <h2 id="control-title">{control.title}</h2>
            <p className="lead">{control.sub}</p>
            <ul className="rules">
              {control.rules.map((r) => (
                <li key={r}>
                  <Icon name="shield" size={16} />
                  {r}
                </li>
              ))}
            </ul>
            <p className="rules-sub">
              <strong>{control.rulesTitle}</strong> {control.rulesSub}
            </p>
          </div>

          <div
            className="router reveal"
            ref={ref}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onFocus={() => setHover(true)}
            onBlur={() => setHover(false)}
          >
            <div className="router-head">
              <span className="mono">{control.routerLabel}</span>
              <button type="button" className="router-toggle" onClick={() => setAuto((a) => !a)} aria-label={auto ? 'Pause decision demo' : 'Play decision demo'}>
                {auto ? 'Ⅱ' : '▶'}
              </button>
            </div>
            <div className="router-signal" aria-live="polite">
              <span className="mono">Incoming signal</span>
              <strong key={active} className="swap">
                {d[active].signal}
              </strong>
              <span className="router-arrow" aria-hidden="true">
                <i key={active} />
              </span>
            </div>
            <div className="router-grid">
              {d.map((item, i) => (
                <button
                  key={item.key}
                  type="button"
                  className={`decision decision-${item.key}${i === active ? ' is-active' : ''}`}
                  aria-pressed={i === active}
                  onClick={() => {
                    setActive(i)
                    setAuto(false)
                  }}
                >
                  <span className="mono tag">{item.tag}</span>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="risk reveal">
          <div className="risk-head">
            <h3>{control.riskTitle}</h3>
            <a className="link-arrow" href={links.security}>
              {control.securityLink} <Icon name="arrow" size={16} />
            </a>
          </div>
          <ul className="risk-grid">
            {control.risk.map((r) => (
              <li key={r.title}>
                <span className="risk-check">
                  <Icon name="check" size={16} />
                </span>
                <div>
                  <strong>{r.title}</strong>
                  <span>{r.desc}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
