import { howItWorks, type Step } from '@/lib/content'

/* Shared product-UI pieces: used by How it works, the product tour and service pages. */

const R = 92
const C = 2 * Math.PI * R
const nodePos = (i: number) => {
  const a = ((-90 + i * 60) * Math.PI) / 180
  return { x: 120 + R * Math.cos(a), y: 120 + R * Math.sin(a) }
}

export function Engine({ active, idPrefix = 'e' }: { active: number; idPrefix?: string }) {
  const p = nodePos(active)
  return (
    <svg className="engine" viewBox="0 0 240 240" aria-hidden="true">
      <defs>
        <radialGradient id={`${idPrefix}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".35" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <path id={`${idPrefix}-orbit`} d={`M120 ${120 - R} a${R} ${R} 0 1 1 0 ${2 * R} a${R} ${R} 0 1 1 0 ${-2 * R}`} />
      </defs>
      <circle cx="120" cy="120" r="70" fill={`url(#${idPrefix}-glow)`} className="engine-glow" />
      <circle cx="120" cy="120" r={R} className="engine-ring" />
      <circle
        cx="120"
        cy="120"
        r={R}
        className="engine-progress"
        strokeDasharray={C}
        strokeDashoffset={C * (1 - (active + 1) / 6)}
        transform="rotate(-90 120 120)"
      />
      <line x1={p.x} y1={p.y} x2="120" y2="120" className="engine-link" />
      <circle r="3.2" className="engine-orbiter">
        <animateMotion dur="9s" repeatCount="indefinite">
          <mpath href={`#${idPrefix}-orbit`} />
        </animateMotion>
      </circle>
      <circle cx="120" cy="120" r="44" className="engine-core" />
      <text x="120" y="114" className="engine-core-title">
        Zephra AI
      </text>
      <g>
        {howItWorks.coreLoop.map((w, i) => (
          <text key={w} x="120" y="132" className="engine-word" style={{ animationDelay: `${i * 1.5}s` }}>
            {w}
          </text>
        ))}
      </g>
      {howItWorks.steps.map((s, i) => {
        const n = nodePos(i)
        const state = i === active ? 'is-active' : i < active ? 'is-done' : ''
        return (
          <g key={s.n} className={`engine-node ${state}`}>
            {i === active ? <circle cx={n.x} cy={n.y} r="22" className="engine-node-pulse" /> : null}
            <circle cx={n.x} cy={n.y} r="15" />
            <text x={n.x} y={n.y + 4}>
              {s.n}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export function Bars({ stage }: { stage: Step['stage'] }) {
  return (
    <div className="bars">
      {stage.bars.map(([label, w], j) => (
        <div key={label} className="bar-row">
          <span>{label}</span>
          <div className="bar-track">
            <div className={`bar-fill bar-${j}`} style={{ width: `${w}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Metrics + chart + Zephra's next move for one stage. `swapKey` re-triggers the entrance animation. */
export function StagePanel({ stage, swapKey }: { stage: Step['stage']; swapKey?: string | number }) {
  return (
    <>
      <div className="panel-metrics swap" key={`m${swapKey}`}>
        {stage.metrics.map(([k, v, note]) => (
          <div key={k} className="metric">
            <span>{k}</span>
            <strong>{v}</strong>
            <small>{note}</small>
          </div>
        ))}
      </div>
      <div className="panel-viz">
        <header>
          <span>{stage.vizTitle}</span>
          <span className="mono">{stage.vizTag}</span>
        </header>
        <Bars stage={stage} />
      </div>
      <div className="panel-decision swap" key={`d${swapKey}`}>
        <span className="mono">Zephra’s next move</span>
        <strong>{stage.decision}</strong>
        <div className="panel-rules">
          <span>
            <b>✓</b> {stage.rule}
          </span>
          <span>
            <b>↳</b> {stage.next}
          </span>
        </div>
      </div>
    </>
  )
}

export function PanelBar({ label = 'Interactive concept · sample data' }: { label?: string }) {
  return (
    <div className="panel-bar">
      <strong>zephra / Growth workspace</strong>
      <span className="mono">{label}</span>
    </div>
  )
}
