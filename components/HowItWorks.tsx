'use client'

import { useEffect, useRef, useState } from 'react'
import { howItWorks } from '@/lib/content'
import { Icon } from './Icon'
import { Bars, Engine, PanelBar, StagePanel } from './Workspace'

export function HowItWorks() {
  const steps = howItWorks.steps
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-42% 0px -52% 0px' },
    )
    stepRefs.current.forEach((el) => el && io.observe(el))

    // Only measure while the section is near the viewport. Measuring it while it is
    // off-screen would force layout of a section the browser is skipping (content-visibility).
    let raf = 0
    let near = false
    const onScroll = () => {
      if (!near) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const el = listRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const mid = window.innerHeight * 0.5
        setProgress(Math.max(0, Math.min(1, (mid - r.top) / r.height)))
      })
    }
    const nearIo = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting
        onScroll()
      },
      { rootMargin: '50% 0px' },
    )
    if (listRef.current) nearIo.observe(listRef.current)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      io.disconnect()
      nearIo.disconnect()
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const go = (i: number) => {
    const el = stepRefs.current[i]
    if (!el) return
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35
    window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  const s = steps[active]

  return (
    <section className="section hiw" id="how-it-works" aria-labelledby="hiw-title">
      <div className="wrap">
        <div className="section-head center reveal">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2 id="hiw-title">{howItWorks.title}</h2>
          <p className="lead">{howItWorks.sub}</p>
        </div>

        <div className="effort reveal" aria-label="Who does what">
          <div className="effort-you">
            <span className="mono">Your effort</span>
            <strong>{howItWorks.yourEffort}</strong>
          </div>
          <div className="effort-z">
            <span className="mono">Zephra’s effort · 24/7</span>
            <strong>{howItWorks.zephraEffort}</strong>
          </div>
        </div>

        <div className="hiw-layout">
          <div className="hiw-steps-col">
            <div className="hiw-mobile-bar" aria-hidden="true">
              <span className="mono">
                Step {s.n} / 06 · {s.name}
              </span>
              <div className="hiw-mobile-track">
                <div style={{ width: `${((active + 1) / steps.length) * 100}%` }} />
              </div>
            </div>

            <div className="hiw-steps-wrap">
            <div className="hiw-rail" aria-hidden="true">
              <div className="hiw-rail-fill" style={{ transform: `scaleY(${progress})` }} />
            </div>
            <ol className="hiw-steps" ref={listRef}>
              {steps.map((step, i) => (
                <li
                  key={step.n}
                  ref={(el) => {
                    stepRefs.current[i] = el
                  }}
                  data-index={i}
                  className={`hiw-step${i === active ? ' is-active' : ''}${i < active ? ' is-done' : ''}`}
                >
                  <span className="hiw-num" aria-hidden="true">
                    {i < active ? <Icon name="check" size={16} /> : step.n}
                  </span>
                  <div className="hiw-card">
                    <span className="mono hiw-tagline">{step.tagline}</span>
                    <h3>
                      <span className="sr-only">Step {i + 1}: </span>
                      {step.name}
                    </h3>
                    <div className="hiw-cols">
                      <div>
                        <span className="mono hiw-who">Zephra does</span>
                        <ul className="checks">
                          {step.zephra.map((z) => (
                            <li key={z}>
                              <Icon name="check" size={15} />
                              {z}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="hiw-you">
                        <span className="mono hiw-who">Your part</span>
                        <p>{step.you}</p>
                      </div>
                    </div>
                    <p className="hiw-output">
                      <b>Output</b> {step.output}
                    </p>
                    <div className="hiw-mobile-viz">
                      <div className="mini-metrics">
                        {step.stage.metrics.map(([k, v]) => (
                          <div key={k}>
                            <span>{k}</span>
                            <strong>{v}</strong>
                          </div>
                        ))}
                      </div>
                      <Bars stage={step.stage} />
                    </div>
                  </div>
                </li>
              ))}
              <li className="hiw-loop">
                <span className="hiw-num hiw-num-loop" aria-hidden="true">
                  ↺
                </span>
                <div>
                  <h3>{howItWorks.loopTitle}</h3>
                  <p>{howItWorks.loopText}</p>
                </div>
              </li>
            </ol>
            </div>
          </div>

          <div className="hiw-panel-col">
            <div className="hiw-panel force-dark">
              <PanelBar />
              <div className="panel-top">
                <Engine active={active} idPrefix="hiw" />
                <div className="panel-head" aria-live="polite">
                  <span className="mono panel-step">
                    Step {s.n} of 06 · {s.name}
                  </span>
                  <h3 key={`t${active}`} className="swap">
                    {s.stage.title}
                  </h3>
                  <p>{s.stage.desc}</p>
                  <span className="status">
                    <i /> {s.stage.status}
                  </span>
                </div>
              </div>
              <StagePanel stage={s.stage} swapKey={active} />
              <div className="panel-steps" role="group" aria-label="Jump to step">
                {steps.map((st, i) => (
                  <button
                    key={st.n}
                    type="button"
                    className={i <= active ? 'is-on' : ''}
                    aria-label={`Go to step ${i + 1}: ${st.name}`}
                    aria-current={i === active ? 'step' : undefined}
                    onClick={() => go(i)}
                  >
                    <span>{st.n}</span>
                  </button>
                ))}
              </div>
              <p className="panel-input mono">
                <span aria-hidden="true">↑</span> {howItWorks.inputs}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
