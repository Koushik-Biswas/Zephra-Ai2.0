import { links, midCta } from '@/lib/content'
import { Icon } from './Icon'

export function MidCta({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section className="mid-cta" aria-label="Book a demo">
      <div className="wrap">
        <div className="mid-cta-box reveal">
          <div>
            <h2>{midCta.title}</h2>
            <p>{midCta.sub}</p>
            <p className="mid-proof">
              <Icon name="check" size={14} /> {midCta.proof}
            </p>
          </div>
          <div className="mid-cta-actions">
            <a className="btn btn-primary btn-lg" href={links.demo} data-cta="mid_demo">
              {ctaLabel} <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn-ghost btn-lg" href={links.assessment} data-cta="mid_assessment">
              Get a free ad assessment
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
