'use client'

import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Wordmark } from './Wordmark'

type Row = {
  group: string
  visitors: number
  ctaClickers: number
  demoStarts: number
  demoRequests: number
  ctaRate: number
  conversionRate: number
  liftVsControl: number | null
  pValue: number | null
  significant: boolean | null
  requiredPerArm: number | null
  progress: number | null
}
type Srm = { observed: number[]; pValue: number | null; mismatch: boolean }
type Report = {
  generatedAt: string
  overall: Row | null
  foldCtaVisibleRate: number
  experiments: Record<string, { label: string; rows: Row[]; srm: Srm }>
  byCombination: Row[]
  bySegment: Row[]
  ctaClicks: Record<string, number>
  notes: string[]
}

const NAMES: Record<string, string> = {
  'headline:a': 'A · Rotating benefit (control)',
  'headline:b': 'B · Dream outcome',
  'headline:c': 'C · Pain-led',
  'headline:d': 'D · Result + 30 days + control',
  'cta:a': 'A · “Book a demo” (control)',
  'cta:b': 'B · “Book my 30-minute demo”',
  'cta:c': 'C · Inline work-email capture',
}

function Table({ rows, title, srm }: { rows: Row[]; title: string; srm?: Srm }) {
  const max = Math.max(0.01, ...rows.map((r) => r.conversionRate))
  return (
    <section className="ab-card">
      <header className="ab-card-head">
        <h2>{title}</h2>
        {srm ? (
          <span className={`ab-pill ${srm.pValue === null ? '' : srm.mismatch ? 'bad' : 'ok'}`}>
            SRM {srm.pValue === null ? 'n/a' : srm.mismatch ? `mismatch p=${srm.pValue}` : `ok p=${srm.pValue}`}
          </span>
        ) : null}
      </header>
      {rows.length === 0 ? (
        <p className="ab-empty">No data yet.</p>
      ) : (
        <div className="ab-table-wrap">
          <table className="ab-table">
            <thead>
              <tr>
                <th>Arm</th>
                <th>Visitors</th>
                <th>CTA rate</th>
                <th>Form starts</th>
                <th>Demos</th>
                <th>Conversion</th>
                <th>Lift</th>
                <th>p-value</th>
                <th>Sample</th>
                <th>Verdict</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.group}>
                  <th scope="row">{NAMES[r.group] ?? r.group}</th>
                  <td>{r.visitors.toLocaleString()}</td>
                  <td>{r.ctaRate}%</td>
                  <td>{r.demoStarts}</td>
                  <td>{r.demoRequests}</td>
                  <td>
                    <div className="ab-bar">
                      <i style={{ width: `${(r.conversionRate / max) * 100}%` }} />
                      <span>{r.conversionRate}%</span>
                    </div>
                  </td>
                  <td className={r.liftVsControl === null ? '' : r.liftVsControl >= 0 ? 'up' : 'down'}>
                    {i === 0 ? 'control' : r.liftVsControl === null ? 'n/a' : `${r.liftVsControl > 0 ? '+' : ''}${r.liftVsControl}%`}
                  </td>
                  <td>{r.pValue ?? 'n/a'}</td>
                  <td>
                    {r.progress === null ? 'n/a' : (
                      <div className="ab-progress" title={`${r.visitors} of ${r.requiredPerArm} needed`}>
                        <i style={{ width: `${r.progress}%` }} />
                        <span>{r.progress}%</span>
                      </div>
                    )}
                  </td>
                  <td>
                    {i === 0 ? (
                      <span className="ab-pill">baseline</span>
                    ) : r.significant ? (
                      <span className={`ab-pill ${(r.liftVsControl ?? 0) >= 0 ? 'ok' : 'bad'}`}>{(r.liftVsControl ?? 0) >= 0 ? 'Winner' : 'Loser'}</span>
                    ) : (
                      <span className="ab-pill">Keep running</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export function AbDashboard() {
  const [token, setToken] = useState('')
  const [report, setReport] = useState<Report | null>(null)
  const [error, setError] = useState('')

  const load = useCallback(async (t: string) => {
    setError('')
    const res = await fetch('/api/ab-report', { headers: { authorization: `Bearer ${t}` }, cache: 'no-store' })
    const json = await res.json().catch(() => ({}))
    if (!res.ok) {
      setError(json.error ?? 'Could not load the report.')
      setReport(null)
      return
    }
    sessionStorage.setItem('zx_admin', t)
    setReport(json)
  }, [])

  useEffect(() => {
    const t = sessionStorage.getItem('zx_admin')
    if (t) {
      setToken(t)
      load(t)
    }
  }, [load])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    load(token)
  }

  return (
    <main className="ab">
      <div className="wrap">
        <header className="ab-top">
          <Wordmark href="/" />
          <h1>A/B testing dashboard</h1>
          {report ? (
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => load(token)}>
              Refresh
            </button>
          ) : null}
        </header>

        {!report ? (
          <form className="ab-login" onSubmit={onSubmit}>
            <label htmlFor="ab-token">Admin token</label>
            <input id="ab-token" type="password" value={token} onChange={(e) => setToken(e.target.value)} autoComplete="off" />
            <button type="submit" className="btn btn-primary">
              View results
            </button>
            {error ? <p className="field-error">{error}</p> : null}
          </form>
        ) : (
          <>
            <div className="ab-kpis">
              <div>
                <span className="mono">Visitors</span>
                <strong>{report.overall?.visitors.toLocaleString() ?? 0}</strong>
              </div>
              <div>
                <span className="mono">CTA click rate</span>
                <strong>{report.overall?.ctaRate ?? 0}%</strong>
              </div>
              <div>
                <span className="mono">Demo conversion</span>
                <strong>{report.overall?.conversionRate ?? 0}%</strong>
              </div>
              <div>
                <span className="mono">CTA seen without scrolling</span>
                <strong>{report.foldCtaVisibleRate}%</strong>
              </div>
            </div>
            {Object.entries(report.experiments).map(([k, ex]) => (
              <Table key={k} title={ex.label} rows={ex.rows} srm={ex.srm} />
            ))}
            <Table title="Traffic segments (decision tree)" rows={report.bySegment} />
            <Table title="All combinations" rows={report.byCombination} />
            <section className="ab-card">
              <h2>CTA clicks by placement</h2>
              <ul className="ab-clicks">
                {Object.entries(report.ctaClicks)
                  .sort((a, b) => b[1] - a[1])
                  .map(([k, n]) => (
                    <li key={k}>
                      <span>{k}</span>
                      <b>{n}</b>
                    </li>
                  ))}
              </ul>
            </section>
            <ul className="ab-notes">
              {report.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="ab-gen mono">Generated {new Date(report.generatedAt).toLocaleString()}</p>
          </>
        )}
      </div>
    </main>
  )
}
