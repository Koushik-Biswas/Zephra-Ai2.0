import { heroPanel, platforms } from '@/lib/content'
import { Icon } from './Icon'

/**
 * A quiet, believable product screen: channels, this month's funnel and the decision log.
 * Static HTML. Rows enter once with CSS; the "Ask" row is the one waiting on you.
 */
export function HeroPanel() {
  const max = Number(heroPanel.funnel[0][1])
  const [capLabel, capState] = heroPanel.foot.split(' · ')
  return (
    <figure className="hero-visual" aria-label="Zephra product preview with sample data">
      <div className="panel-frame">
        <div className="panel hero-panel">
          <div className="panel-bar">
            <span className="panel-title">
              <i className="panel-mark" aria-hidden="true" />
              {heroPanel.title}
            </span>
            <span className="panel-tag">{heroPanel.tag}</span>
          </div>

          <div className="panel-channels">
            {platforms.map((p) => (
              <span key={p.key} className="chan">
                <i className={`chan-dot chan-${p.key}`} aria-hidden="true" />
                {p.name}
                <em>Live</em>
              </span>
            ))}
          </div>

          <div className="panel-section">
            <p className="panel-label">{heroPanel.funnelTitle}</p>
            <dl className="funnel">
              {heroPanel.funnel.map(([k, v], i) => (
                <div
                  key={k}
                  className="funnel-row"
                  style={{
                    ['--w' as string]: `${(Number(v) / max) * 100}%`,
                    ['--d' as string]: `${0.15 + i * 0.12}s`,
                  }}
                >
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="panel-section">
            <p className="panel-label">{heroPanel.logTitle}</p>
            <ol className="log">
              {heroPanel.log.map((row, i) => (
                <li key={row.key} className={`log-row log-${row.key}`} style={{ ['--d' as string]: `${0.5 + i * 0.14}s` }}>
                  <span className="log-tag">{row.label}</span>
                  <span className="log-text">
                    <strong>{row.title}</strong>
                    <small>{row.meta}</small>
                  </span>
                  {row.key === 'ask' ? (
                    <span className="log-actions" aria-hidden="true">
                      <span>Review</span>
                      <span className="is-primary">Approve</span>
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <figcaption className="float-card">
        <span className="float-icon" aria-hidden="true">
          <Icon name="wallet" size={16} />
        </span>
        <span>
          <strong>{capLabel}</strong>
          <small>
            <i aria-hidden="true" /> {capState}
          </small>
        </span>
      </figcaption>
    </figure>
  )
}
