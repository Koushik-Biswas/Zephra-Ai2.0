'use client'

import { useEffect, useRef, useState } from 'react'
import { howItWorks } from '@/lib/content'
import { Icon } from './Icon'
import { StageView } from './StageView'
import { Accent } from './Accent'

const STEP_MS = 6500

/**
 * Six steps as tabs. While the section is on screen it advances on its own;
 * the first click hands control to the visitor. Reduced motion: no auto-advance.
 */
export function HowItWorks() {
  const steps = howItWorks.steps
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!auto || !visible) return
    const t = window.setTimeout(() => setI((n) => (n + 1) % steps.length), STEP_MS)
    return () => window.clearTimeout(t)
  }, [i, auto, visible, steps.length])

  const choose = (n: number) => {
    setAuto(false)
    setI(n)
  }
  const s = steps[i]

  return (
    <section className="section section-alt" id="how-it-works" aria-labelledby="hiw-title" ref={ref}>
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2 id="hiw-title"><Accent text={howItWorks.title} /></h2>
          <p className="lead">{howItWorks.sub}</p>
        </div>

        <div className="hiw reveal">
          <div className="hiw-tabs" role="tablist" aria-label="Six steps" aria-orientation="vertical">
            {steps.map((st, n) => (
              <button
                key={st.n}
                type="button"
                role="tab"
                id={`hiw-tab-${n}`}
                aria-selected={n === i}
                aria-controls="hiw-panel"
                className={n === i && auto && visible ? 'is-timing' : undefined}
                style={{ ['--t' as string]: `${STEP_MS}ms` }}
                onClick={() => choose(n)}
              >
                <span className="hiw-n">{st.n}</span>
                <span className="hiw-name">
                  {st.name}
                  <small>{st.tagline}</small>
                </span>
              </button>
            ))}
            <p className="hiw-loop">{howItWorks.loopText}</p>
          </div>

          <div className="panel hiw-panel" id="hiw-panel" role="tabpanel" aria-labelledby={`hiw-tab-${i}`} aria-live="polite">
            <div className="hiw-panel-grid" key={i}>
              <StageView step={s} />
              <div className="hiw-detail">
                <p className="panel-label">Zephra does</p>
                <ul className="checks">
                  {s.zephra.map((z) => (
                    <li key={z}>
                      <Icon name="check" size={16} />
                      {z}
                    </li>
                  ))}
                </ul>
                <div className="hiw-you">
                  <p className="panel-label">Your part</p>
                  <p>{s.you}</p>
                </div>
                <div className="hiw-out">
                  <p className="panel-label">Output</p>
                  <p>{s.output}</p>
                </div>
              </div>
            </div>
            <p className="panel-foot">Illustrative campaign · sample data</p>
          </div>
        </div>
      </div>
    </section>
  )
}
