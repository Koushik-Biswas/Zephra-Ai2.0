'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { demoPage } from '@/lib/content'
import { getVariantKey, track } from '@/lib/analytics'
import { Icon } from './Icon'

type Field = 'name' | 'email' | 'company' | 'goal' | 'form'
type Errors = Partial<Record<Field, string>>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Progressive-disclosure form: step 1 asks only for a work email (small "yes"),
 * step 2 asks for the rest. If the hero inline-email variant sent ?email=, we start at step 2.
 */
export function DemoForm() {
  const [step, setStep] = useState<1 | 2>(1)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const firstField = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('email')?.trim() ?? ''
    if (q && EMAIL.test(q)) {
      setEmail(q)
      setStep(2)
      track('demo_step1', { cta: 'prefilled' })
    } else if (q) setEmail(q)
  }, [])

  useEffect(() => {
    if (step === 2) firstField.current?.focus({ preventScroll: true })
  }, [step])

  function next(e: FormEvent) {
    e.preventDefault()
    if (!EMAIL.test(email.trim())) {
      setErrors({ email: 'Please enter a valid work email.' })
      return
    }
    setErrors({})
    setStep(2)
    track('demo_step1')
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const nextErrors: Errors = {}
    if ((data.name ?? '').trim().length < 2) nextErrors.name = 'Please enter your name.'
    if (!(data.company ?? '').trim()) nextErrors.company = 'Please enter your company.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
      return
    }
    setState('sending')
    try {
      const res = await fetch('/api/demo-requests', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ...data, email, variant: getVariantKey(), source: document.referrer.slice(0, 120) }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.ok) {
        const errs: Errors = json.errors ?? { form: 'Something went wrong. Please try again.' }
        if (errs.email) setStep(1)
        setErrors(errs)
        setState('idle')
        return
      }
      track('demo_submit')
      setState('done')
    } catch {
      setErrors({ form: 'Network error. Please try again.' })
      setState('idle')
    }
  }

  if (state === 'done') {
    return (
      <div className="demo-card demo-done" role="status">
        <span className="done-icon">
          <Icon name="check" size={28} />
        </span>
        <h2>{demoPage.success.title}</h2>
        <p>{demoPage.success.body}</p>
        <a className="link-arrow" href="/#how-it-works">
          Explore how Zephra works <Icon name="arrow" size={16} />
        </a>
      </div>
    )
  }

  const meta = step === 1 ? demoPage.step1 : demoPage.step2

  return (
    <div className="demo-card">
      <div className="form-steps" aria-hidden="true">
        <span className="is-on" />
        <span className={step === 2 ? 'is-on' : ''} />
      </div>
      <p className="mono form-step-note">{meta.note}</p>
      <h2 className="demo-form-title">{meta.title}</h2>

      {step === 1 ? (
        <form onSubmit={next} noValidate className="form-grid" key="s1">
          <div className={`field${errors.email ? ' has-error' : ''}`}>
            <label htmlFor="f-email">Work email</label>
            <input
              id="f-email"
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'e-email' : undefined}
            />
            {errors.email ? (
              <span className="field-error" id="e-email">
                {errors.email}
              </span>
            ) : null}
          </div>
          <button type="submit" className="btn btn-primary btn-lg btn-block" data-cta="demo_step1">
            {demoPage.step1.cta} <Icon name="arrow" size={18} />
          </button>
        </form>
      ) : (
        <form onSubmit={submit} noValidate className="form-grid swap" key="s2">
          <p className="form-email-chip">
            <Icon name="check" size={14} /> {email}
            <button type="button" onClick={() => setStep(1)}>
              Change
            </button>
          </p>
          <div className={`field${errors.name ? ' has-error' : ''}`}>
            <label htmlFor="f-name">Full name</label>
            <input
              ref={firstField}
              id="f-name"
              name="name"
              autoComplete="name"
              required
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'e-name' : undefined}
            />
            {errors.name ? (
              <span className="field-error" id="e-name">
                {errors.name}
              </span>
            ) : null}
          </div>
          <div className={`field${errors.company ? ' has-error' : ''}`}>
            <label htmlFor="f-company">Company</label>
            <input
              id="f-company"
              name="company"
              autoComplete="organization"
              required
              aria-invalid={!!errors.company}
              aria-describedby={errors.company ? 'e-company' : undefined}
            />
            {errors.company ? (
              <span className="field-error" id="e-company">
                {errors.company}
              </span>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="f-goal">
              What do you need help with? <span className="optional">Optional</span>
            </label>
            <select id="f-goal" name="goal" defaultValue="">
              <option value="">Choose one</option>
              {demoPage.goals.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div className="hp" aria-hidden="true">
            <label htmlFor="f-website">Website</label>
            <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          {errors.form ? (
            <p className="field-error" role="alert">
              {errors.form}
            </p>
          ) : null}
          <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={state === 'sending'} data-cta="demo_form_submit">
            {state === 'sending' ? 'Booking…' : demoPage.step2.cta}
            {state === 'sending' ? null : <Icon name="arrow" size={18} />}
          </button>
        </form>
      )}

      <ul className="demo-reassure">
        {demoPage.reassurance.map((r) => (
          <li key={r}>
            <Icon name="check" size={14} />
            {r}
          </li>
        ))}
      </ul>
    </div>
  )
}
