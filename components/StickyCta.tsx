'use client'

import { useEffect, useState } from 'react'
import { links } from '@/lib/content'

/** Mobile-only bottom bar. Shows once the hero CTA scrolls away, hides near the final CTA. */
export function StickyCta({ ctaLabel }: { ctaLabel: string }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const heroCta = document.getElementById('hero-cta')
    const final = document.getElementById('get-started')
    if (!heroCta) return
    let pastHero = false
    let atFinal = false
    const update = () => setShow(pastHero && !atFinal)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === heroCta) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0
        if (e.target === final) atFinal = e.isIntersecting
      }
      update()
    })
    io.observe(heroCta)
    if (final) io.observe(final)
    return () => io.disconnect()
  }, [])

  return (
    <div className={`sticky-cta${show ? ' is-shown' : ''}`} aria-hidden={!show}>
      <div>
        <strong>30-minute demo</strong>
        <span>No ad-account access needed</span>
      </div>
      <a className="btn btn-primary" href={links.demo} data-cta="sticky_demo" tabIndex={show ? 0 : -1}>
        {ctaLabel}
      </a>
    </div>
  )
}
