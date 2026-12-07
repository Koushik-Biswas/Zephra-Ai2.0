import { faq, links } from '@/lib/content'
import { Icon } from './Icon'
import { Accent } from './Accent'

/** Accordion with native <details>: works without JavaScript, one open at a time. */
export function FaqList({ items, name }: { items: readonly { q: string; a: string }[]; name: string }) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details key={item.q} name={name} open={i === 0}>
          <summary>
            {item.q}
            <Icon name="plus" size={18} className="faq-icon" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Faq() {
  const items = faq.home.map((n) => faq.items[n])
  return (
    <section className="section section-alt" id="faq" aria-labelledby="faq-title">
      <div className="wrap split split-top">
        <div className="split-copy reveal">
          <p className="eyebrow">{faq.eyebrow}</p>
          <h2 id="faq-title"><Accent text={faq.title} /></h2>
          <p className="lead">{faq.sub}</p>
          <p className="faq-pricing">
            {faq.pricing}{' '}
            <a className="text-link" href={links.pricing}>
              {faq.pricingLink} <Icon name="arrow" size={15} />
            </a>
          </p>
        </div>
        <div className="reveal">
          <FaqList items={items} name="faq" />
        </div>
      </div>
    </section>
  )
}
