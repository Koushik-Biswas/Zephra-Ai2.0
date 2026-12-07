import { footer, site } from '@/lib/content'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="footer band-dark">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Wordmark href="/" />
            <p>
              <strong>{site.tagline}</strong>
              <br />
              {site.footerBlurb}
            </p>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="footer-h">{col.title}</h2>
              {col.links.map((l) => (
                <a key={l.label} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <div className="footer-legal">
          <span>{footer.legal}</span>
          <span>{footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  )
}
