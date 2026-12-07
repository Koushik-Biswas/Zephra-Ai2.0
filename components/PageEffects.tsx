'use client'

import { useEffect } from 'react'
import { setExperiment, track } from '@/lib/analytics'

/**
 * One client island for page-wide behaviour:
 *  - reveal-on-scroll for `.reveal` elements
 *  - A/B variant + page view, CTA click & scroll-depth tracking
 *  - exact anchor landing with content-visibility sections
 */
export function PageEffects({ variantKey, segment, page = 'landing' }: { variantKey?: string; segment?: string; page?: string }) {
  useEffect(() => {
    if (variantKey && segment) setExperiment(variantKey, segment)
    // Above-the-fold metric: did the primary CTA render fully visible without scrolling?
    const cta = document.getElementById('hero-cta')?.getBoundingClientRect()
    const fold = cta ? (cta.bottom <= window.innerHeight && window.scrollY < 50 ? 1 : 0) : undefined
    track('page_view', { page, fold, vh: window.innerHeight, vw: window.innerWidth })

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll<HTMLElement>('.reveal')
    let io: IntersectionObserver | null = null
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting || e.boundingClientRect.top < 0) {
              e.target.classList.add('is-in')
              io?.unobserve(e.target)
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
      els.forEach((el) => io!.observe(el))
    }

    // Anchor jumps: below-the-fold sections use content-visibility, so a section passed
    // during a smooth scroll can render at a slightly different height than its estimate.
    // Once the scroll settles, nudge the target to its exact spot. Any user input cancels.
    let settleRaf = 0
    const cancelSettle = () => cancelAnimationFrame(settleRaf)
    const alignAnchor = (a: HTMLAnchorElement) => {
      if (a.pathname !== location.pathname || a.hash.length < 2) return
      const target = document.getElementById(decodeURIComponent(a.hash.slice(1)))
      if (!target) return
      cancelSettle()
      let last = window.scrollY
      let still = 0
      let frames = 0
      let moved = false
      let fixes = 0
      const settle = () => {
        frames++
        const y = window.scrollY
        if (y !== last) {
          moved = true
          still = 0
          last = y
        } else still++
        if ((moved && still >= 8) || frames > 120) {
          const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
          const off = Math.round(target.getBoundingClientRect().top - pad)
          if (Math.abs(off) > 4 && fixes < 2) {
            fixes++
            window.scrollBy({ top: off, behavior: 'instant' })
            last = window.scrollY
            still = 0
            frames = 0
            settleRaf = requestAnimationFrame(settle)
          }
          return
        }
        settleRaf = requestAnimationFrame(settle)
      }
      settleRaf = requestAnimationFrame(settle)
    }
    const inputOpts = { passive: true } as const
    window.addEventListener('wheel', cancelSettle, inputOpts)
    window.addEventListener('touchstart', cancelSettle, inputOpts)
    window.addEventListener('keydown', cancelSettle)

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      const el = t.closest<HTMLElement>('[data-cta]')
      if (el) track('cta_click', { cta: el.dataset.cta })
      const a = t.closest<HTMLAnchorElement>('a[href*="#"]')
      if (a) alignAnchor(a)
    }
    document.addEventListener('click', onClick)

    const marks = [25, 50, 75, 90]
    const seen = new Set<number>()
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight
        const pct = h > 0 ? (window.scrollY / h) * 100 : 100
        for (const m of marks) {
          if (pct >= m && !seen.has(m)) {
            seen.add(m)
            track('scroll_depth', { depth: m })
          }
        }
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      io?.disconnect()
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('wheel', cancelSettle)
      window.removeEventListener('touchstart', cancelSettle)
      window.removeEventListener('keydown', cancelSettle)
      cancelAnimationFrame(raf)
      cancelSettle()
    }
  }, [variantKey, segment, page])

  return null
}
