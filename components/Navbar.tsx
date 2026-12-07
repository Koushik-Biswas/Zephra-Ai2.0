'use client'

import { useEffect, useRef, useState } from 'react'
import { links, nav } from '@/lib/content'
import { Icon } from './Icon'
import { Wordmark } from './Wordmark'

/**
 * Navigation rules: anchors only, in page order, max 5 · persistent CTA · scrollspy ·
 * reading-progress bar · focused mode (logo + CTA only) for paid traffic.
 */
export function Navbar({ base = '', ctaLabel, focused = false }: { base?: string; ctaLabel: string; focused?: boolean }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [current, setCurrent] = useState('')
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8)
        const h = document.documentElement.scrollHeight - window.innerHeight
        if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`
      })
    }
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
      cancelAnimationFrame(raf)
      io?.disconnect()
    }
  }, [base])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('zx-theme', next)
    } catch {}
  }

  return (
    <header className={`nav${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}${focused ? ' is-focused' : ''}`}>
      <div className="wrap nav-inner">
        <Wordmark href={base || '#top'} />
        {focused ? (
          <p className="nav-focus-note">
            <Icon name="check" size={14} /> 30-minute demo · No ad-account access needed
          </p>
        ) : (
          <nav aria-label="Main navigation" id="nav-links" className="nav-links">
            {nav.map((item) => (
              <a
                key={item.href}
                href={base + item.href}
                aria-current={current === item.href ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a className="nav-login-mobile" href={links.login}>
              Log in
            </a>
          </nav>
        )}
        <div className="nav-right">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>
          {focused ? null : (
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
              className="icon-btn nav-menu"
              aria-controls="nav-links"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="burger" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <div className="nav-progress" ref={progress} aria-hidden="true" />
    </header>
  )
}
