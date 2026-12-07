'use client'

import { useCallback, useEffect, useState } from 'react'
import { hero } from '@/lib/content'

const INTERVAL = 3800

/** Rotating benefit headline. Each phrase also points the hero visual at its proof (data-focus). */
export function RotatingHeadline({ kicker }: { kicker: string }) {
  const words = hero.rotating
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
    const onVis = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    if (!playing || hidden) return
    const t = window.setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL)
    return () => window.clearInterval(t)
  }, [playing, hidden, words.length])

  useEffect(() => {
    document.getElementById('top')?.setAttribute('data-focus', hero.rotatingFocus[index])
  }, [index])

  const choose = useCallback((i: number) => {
    setIndex(i)
    setPlaying(false)
  }, [])

  return (
    <>
      <h1 className="hero-title rotating" id="hero-title">
        <span className="h1-kicker">
          <span className="pill-dot" aria-hidden="true" />
          {kicker}
        </span>
        <span className="h1-main">
          <span className="rotate-prefix">{hero.rotatingPrefix}</span>{' '}
          <span className="rotate-slot">
            {words.map((w, i) => (
              <span key={w} aria-hidden={i === 0 ? undefined : true} className={`rotate-word grad-text${i === index ? ' is-active' : ''}`}>
                {w}{' '}
              </span>
            ))}
          </span>
        </span>
      </h1>
      <div className="rotation-controls" role="group" aria-label="Headline benefits">
        {words.map((w, i) => (
          <button
            key={w}
            type="button"
            className="rotation-dot"
            aria-label={w.replace(/\.$/, '')}
            aria-pressed={i === index}
            onClick={() => choose(i)}
          >
            {i === index && playing && !hidden ? <span className="rotation-fill" key={index} /> : null}
          </button>
        ))}
        <button
          type="button"
          className="rotation-toggle"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause headline rotation' : 'Play headline rotation'}
        >
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
        </button>
      </div>
    </>
  )
}
