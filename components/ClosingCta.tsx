import { closure } from '@/lib/content'
import { Icon } from './Icon'
import { Accent } from './Accent'

/** One closing ask, two ways in, the last doubts answered. */
export function ClosingCta({ title = closure.title, text = closure.urgency, idPrefix = '' }: { title?: string; text?: string; idPrefix?: string }) {
  return (
    <section className="closing" id="get-started" aria-labelledby={`${idPrefix}closing-title`}>
      <div className="wrap">
        <div className="closing-card reveal">
          <h2 id={`${idPrefix}closing-title`}><Accent text={title} /></h2>
          <p className="lead">{text}</p>
          <div className="closing-actions">
            <a className="btn btn-primary btn-lg" href={closure.demo.href} data-cta={idPrefix + closure.demo.id}>
              {closure.demo.label} <Icon name="arrow" size={17} />
            </a>
            <a className="btn btn-secondary btn-lg" href={closure.assessment.href} data-cta={idPrefix + closure.assessment.id}>
              {closure.assessment.label}
            </a>
          </div>
          <ul className="doubts">
            {closure.doubts.map((d) => (
              <li key={d}>
                <Icon name="check" size={15} />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
