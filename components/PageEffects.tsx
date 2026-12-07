'use client'

import { useEffect } from 'react'
import { setExperiment, track } from '@/lib/analytics'

/**
 * One client island for page-wide behaviour:
 *  - subtle reveal-on-scroll for `.reveal` elements
 *  - A/B variant + page view (with fold metric), CTA click & scroll-depth tracking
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
        { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
      )
      els.forEach((el) => io!.observe(el))
    }

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cta]')
      if (el) track('cta_click', { cta: el.dataset.cta })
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
      cancelAnimationFrame(raf)
    }
  }, [variantKey, segment, page])

  return null
}
