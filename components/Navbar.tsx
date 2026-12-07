'use client'

import { useEffect, useState } from 'react'
import { links, nav } from '@/lib/content'
import { Icon } from './Icon'
import { Wordmark } from './Wordmark'

/**
 * Nav rules: 4 anchors in page order, one primary CTA, scrollspy.
 * Focused mode (paid traffic): logo + CTA only, no exits.
 */
export function Navbar({ base = '', ctaLabel, focused = false }: { base?: string; ctaLabel: string; focused?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    let io: IntersectionObserver | null = null
    if (!base) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setCurrent(`#${e.target.id}`)
        },
        { rootMargin: '-45% 0px -50% 0px' },
      )
      nav.forEach((n) => {
        const el = document.querySelector(n.href)
        if (el) io!.observe(el)
      })
    }
    return () => {
      window.removeEventListener('scroll', onScroll)
      io?.disconnect()
    }
  }, [base])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="wrap nav-inner">
        <Wordmark href={base || '#top'} />
        {focused ? null : (
          <nav aria-label="Main navigation" id="nav-links" className="nav-links">
            {nav.map((item) => (
              <a key={item.href} href={base + item.href} aria-current={current === item.href ? 'location' : undefined} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            ))}
            <a className="nav-login-mobile" href={links.login}>
              Log in
            </a>
          </nav>
        )}
        <div className="nav-right">
          {focused ? <span className="nav-note">No ad-account access needed</span> : (
            <a className="nav-login" href={links.login}>
              Log in
            </a>
          )}
          <a className="btn btn-primary btn-sm" href={links.demo} data-cta="nav_demo">
            {ctaLabel}
          </a>
          {focused ? null : (
            <button
              type="button"
              className="nav-menu"
              aria-controls="nav-links"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'x' : 'menu'} size={20} />
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
