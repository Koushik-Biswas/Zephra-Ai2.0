import type { Step } from '@/lib/content'

/** Sample product view for one step: three figures and a simple bar breakdown. */
export function StageView({ step }: { step: Step }) {
  const s = step.stage
  return (
    <div className="stage">
      <div className="stage-head">
        <div>
          <p className="panel-label">
            Step {step.n} · {step.name}
          </p>
          <h3>{s.title}</h3>
          <p>{s.desc}</p>
        </div>
        <span className="status">{s.status}</span>
      </div>
      <dl className="stage-metrics">
        {s.metrics.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <div className="stage-viz">
        <p className="panel-label">{s.vizTitle}</p>
        <ul className="bars">
          {s.bars.map(([k, w]) => (
            <li key={k as string}>
              <span>{k}</span>
              <i style={{ ['--w' as string]: `${w}%` }} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
