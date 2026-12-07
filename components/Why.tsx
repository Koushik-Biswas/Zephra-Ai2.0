'use client'

import { useState } from 'react'
import { scenarios, why } from '@/lib/content'
import { ScenarioTable } from './ScenarioTable'
import { Accent } from './Accent'

/** Why Zephra: three points on the left, one sample decision on the right. */
export function Why() {
  const [i, setI] = useState(0)
  const s = scenarios.items[i]
  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="wrap split">
        <div className="split-copy reveal">
          <p className="eyebrow">{why.eyebrow}</p>
          <h2 id="why-title"><Accent text={why.title} /></h2>
          <p className="lead">{why.sub}</p>
          <ol className="points">
            {why.points.map((p, n) => (
              <li key={p.label}>
                <span className="points-n">0{n + 1}</span>
                <div>
                  <h3>{p.label}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="panel scenario reveal">
          <div className="tabs" role="tablist" aria-label="Sample scenarios">
            {scenarios.items.map((item, n) => (
              <button
                key={item.tab}
                type="button"
                role="tab"
                id={`sc-tab-${n}`}
                aria-selected={n === i}
                aria-controls="sc-panel"
                onClick={() => setI(n)}
              >
                {item.tab}
              </button>
            ))}
          </div>
          <div className="scenario-body" id="sc-panel" role="tabpanel" aria-labelledby={`sc-tab-${i}`} key={i}>
            <p className="panel-label">{s.tag}</p>
            <h3>{s.title}</h3>
            <p className="scenario-desc">{s.desc}</p>
            <ScenarioTable cols={s.cols} rows={s.rows} />
            <p className="next-move">
              <span>Next move</span> {s.action}
            </p>
          </div>
          <p className="panel-foot">{scenarios.footnote}</p>
        </div>
      </div>
    </section>
  )
}
