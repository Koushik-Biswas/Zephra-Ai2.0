'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { howItWorks } from '@/lib/content'
import { track } from '@/lib/analytics'
import { Icon } from './Icon'
import { Engine, PanelBar, StagePanel } from './Workspace'

const STEP_MS = 4500

/** "Video" that reinforces the value prop: an auto-playing 6-step product tour in a modal. */
export function TourButton({ label, ctaHref, ctaLabel }: { label: string; ctaHref: string; ctaLabel: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className="see-it"
        onClick={() => {
          setOpen(true)
          track('tour_open')
        }}
        data-cta="hero_tour"
      >
        <span className="see-it-icon">
          <Icon name="play" size={12} />
        </span>
        {label}
      </button>
      {open ? <ProductTour onClose={() => setOpen(false)} ctaHref={ctaHref} ctaLabel={ctaLabel} /> : null}
    </>
  )
}

function ProductTour({ onClose, ctaHref, ctaLabel }: { onClose: () => void; ctaHref: string; ctaLabel: string }) {
  const steps = howItWorks.steps
  const ref = useRef<HTMLDialogElement>(null)
  const [i, setI] = useState(0)
  const [playing, setPlaying] = useState(true)
  const done = i >= steps.length

  useEffect(() => {
    const d = ref.current
    d?.showModal()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    if (!playing || done) return
    const t = window.setTimeout(() => setI((n) => n + 1), STEP_MS)
    return () => window.clearTimeout(t)
  }, [i, playing, done])

  useEffect(() => {
    if (done) track('tour_complete')
  }, [done])

  // Closing the dialog fires its native "close" event, which calls onClose once.
  const close = useCallback(() => ref.current?.close(), [])

  const s = steps[Math.min(i, steps.length - 1)]

  return (
    <dialog ref={ref} className="tour force-dark" aria-label="Zephra product tour" onClose={onClose}>
      <div className="tour-progress" aria-hidden="true">
        {steps.map((st, n) => (
          <span key={st.n} className={n < i ? 'is-done' : n === i ? 'is-now' : ''}>
            {n === i && !done ? <i key={`${i}-${playing}`} style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: playing ? 'running' : 'paused' }} /> : null}
          </span>
        ))}
      </div>
      <div className="tour-head">
        <span className="mono">{done ? 'Tour complete' : `Step ${s.n} of 06 · ${s.tagline}`}</span>
        <div className="tour-controls">
          {!done ? (
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause tour' : 'Play tour'}>
              {playing ? 'Ⅱ' : '▶'}
            </button>
          ) : null}
          <button type="button" onClick={close} aria-label="Close tour">
            <Icon name="x" size={16} />
          </button>
        </div>
      </div>

      {done ? (
        <div className="tour-end">
          <Engine active={5} idPrefix="tour-end" />
          <h2>{howItWorks.loopTitle}</h2>
          <p>{howItWorks.loopText}</p>
          <div className="tour-end-actions">
            <a className="btn btn-primary btn-lg" href={ctaHref} data-cta="tour_demo">
              {ctaLabel} <Icon name="arrow" size={18} />
            </a>
            <button type="button" className="btn btn-ghost btn-lg" onClick={() => setI(0)}>
              Replay tour
            </button>
          </div>
          <p className="tour-note">30-minute demo · No ad-account access needed to book</p>
        </div>
      ) : (
        <div className="tour-body">
          <div className="tour-story">
            <Engine active={i} idPrefix="tour" />
            <h2 key={`h${i}`} className="swap">
              {s.name}
            </h2>
            <p key={`p${i}`} className="swap">
              {s.stage.title} {s.stage.desc}
            </p>
            <div className="tour-split">
              <div>
                <span className="mono">Zephra does</span>
                <strong>{s.zephra[0]}</strong>
              </div>
              <div>
                <span className="mono">Your part</span>
                <strong>{s.you}</strong>
              </div>
            </div>
          </div>
          <div className="tour-panel hiw-panel">
            <PanelBar />
            <StagePanel stage={s.stage} swapKey={i} />
            <div style={{ height: 16 }} />
          </div>
        </div>
      )}

      {!done ? (
        <div className="tour-nav">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setI((n) => Math.max(0, n - 1))} disabled={i === 0}>
            Back
          </button>
          <span className="mono">Illustrative campaign · sample data</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setI((n) => n + 1)}>
            {i === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      ) : null}
    </dialog>
  )
}
