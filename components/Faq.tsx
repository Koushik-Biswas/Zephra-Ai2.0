import { faq, links } from '@/lib/content'
import { Icon } from './Icon'

export function Faq({ ctaLabel }: { ctaLabel: string }) {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="wrap faq-layout">
        <div className="faq-intro reveal">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title">{faq.title}</h2>
          <p className="lead">{faq.sub}</p>
          <a className="link-arrow" href={links.industries}>
            {faq.industriesLink} <Icon name="arrow" size={16} />
          </a>
          <div className="pricing-card">
            <strong>{faq.pricingTitle}</strong>
            <span>{faq.pricingSub}</span>
            <div className="pricing-actions">
              <a className="btn btn-primary" href={links.demo} data-cta="faq_demo">
                {ctaLabel}
              </a>
              <a className="link-arrow" href={links.pricing}>
                {faq.pricingLink} <Icon name="arrow" size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="faq-list reveal">
          {faq.items.map((item, i) => (
            <details key={item.q} name="faq" open={i === 0}>
              <summary>
                {item.q}
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
