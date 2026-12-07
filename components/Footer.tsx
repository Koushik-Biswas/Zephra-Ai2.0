import { footer, site } from '@/lib/content'
import { Wordmark } from './Wordmark'

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Wordmark href="/" />
            <p>
              <strong>{site.tagline}</strong> {site.footerBlurb}
            </p>
          </div>
          {footer.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="footer-h">{col.title}</h2>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href}>{l.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-legal">
          <span>{footer.legal}</span>
          <span>{footer.disclaimer}</span>
        </div>
      </div>
      <p className="footer-giant" aria-hidden="true">
        zephra
      </p>
    </footer>
  )
}
