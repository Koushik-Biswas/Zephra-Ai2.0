'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { scenarios } from '@/lib/content'

export function Scenarios() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const s = scenarios.items[active]
  const n = scenarios.items.length

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    let next = i
    if (e.key === 'ArrowRight') next = (i + 1) % n
    else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = n - 1
    else return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="scenario reveal" id="beyond-the-click">
      <div className="scenario-intro">
        <p className="eyebrow">{scenarios.eyebrow}</p>
        <h3>{scenarios.title}</h3>
        <p>{scenarios.sub}</p>
      </div>
      <div className="scenario-box">
        <div className="tabs" role="tablist" aria-label="Illustrative optimisation examples">
          {scenarios.items.map((item, i) => (
            <button
              key={item.tab}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              type="button"
              id={`sc-tab-${i}`}
              aria-selected={i === active}
              aria-controls="sc-panel"
              tabIndex={i === active ? 0 : -1}
              className="tab"
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {item.tab}
            </button>
          ))}
        </div>
        <div className="scenario-body" role="tabpanel" id="sc-panel" aria-labelledby={`sc-tab-${active}`} key={active}>
          <div className="scenario-text">
            <span className="mono tag">{s.tag}</span>
            <h4>{s.title}</h4>
            <p>{s.desc}</p>
            <p className="scenario-action">{s.action}</p>
          </div>
          <table className="scenario-table">
            <thead>
              <tr>
                {s.cols.map((c, i) => (
                  <th key={c} scope="col" className={i === s.winner ? 'win' : undefined}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  <td>{r[1]}</td>
                  <td className="win">{r[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="scenario-foot">{scenarios.footnote}</p>
      </div>
    </div>
  )
}
