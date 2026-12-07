import { valueProps } from '@/lib/content'
import { Icon } from './Icon'

export function ValueProps() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow">{valueProps.eyebrow}</p>
          <h2 id="why-title">{valueProps.title}</h2>
          <p className="lead">{valueProps.sub}</p>
        </div>
        <div className="vp-grid">
          {valueProps.items.map((v, i) => (
            <article key={v.label} className={`vp-card reveal${v.wide ? ' vp-wide' : ''}`} style={{ transitionDelay: `${(i % 3) * 70}ms` }}>
              <div className="vp-top">
                <span className="vp-icon">
                  <Icon name={v.icon} size={22} />
                </span>
                <span className="mono vp-label">
                  {String(i + 1).padStart(2, '0')} · {v.label}
                </span>
              </div>
              <h3>{v.headline}</h3>
              <p>{v.support}</p>
              {v.wide ? (
                <div className="vp-compare" aria-label="Illustrative comparison: ad platforms optimise for clicks, Zephra also optimises for customers">
                  <div>
                    <span className="mono">Ad platforms see</span>
                    <ul>
                      <li>Clicks</li>
                      <li>Form fills</li>
                    </ul>
                  </div>
                  <div className="vp-compare-z">
                    <span className="mono">Zephra also sees</span>
                    <ul>
                      <li>Lead quality</li>
                      <li>CRM signals</li>
                      <li>Sales outcomes</li>
                    </ul>
                  </div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
