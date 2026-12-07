import { control, links } from '@/lib/content'
import { Icon } from './Icon'
import { Accent } from './Accent'

/** Trust: the four boundaries you set. */
export function Control() {
  return (
    <section className="section" id="control" aria-labelledby="control-title">
      <div className="wrap split split-top">
        <div className="split-copy reveal">
          <p className="eyebrow">{control.eyebrow}</p>
          <h2 id="control-title">
            <Accent text={control.title} />
          </h2>
          <p className="lead">{control.sub}</p>
          <a className="text-link" href={links.security}>
            {control.securityLink} <Icon name="arrow" size={15} />
          </a>
        </div>
        <div className="reveal">
          <ul className="rules">
            {control.rules.map((r) => (
              <li key={r.title}>
                <span className="rule-icon" aria-hidden="true">
                  <Icon name={r.icon} size={19} />
                </span>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
              </li>
            ))}
          </ul>
          <p className="rules-note">
            <Icon name="check" size={15} /> {control.rulesSub}
          </p>
        </div>
      </div>
    </section>
  )
}
