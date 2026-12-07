import { platforms } from '@/lib/content'

/** Pure CSS-animated product scene: the dream outcome at a glance. Sample data only. */
const moves = [
  { tag: 'Ask', title: 'Propose a ₹6k test shift to LinkedIn', sub: 'Approval needed · spend cap unchanged', tone: 'gold' },
  { tag: 'Investigate', title: 'Check tracking & sales signals', sub: 'Enquiries up · qualified leads flat', tone: 'blue' },
  { tag: 'Act', title: 'Keep the message aligned to buyers', sub: 'Within your permissions', tone: 'teal' },
]

const funnel = [
  ['Enquiries', 80, 100],
  ['Qualified', 22, 27.5],
  ['Opportunities', 8, 10],
] as const

export function HeroVisual() {
  return (
    <div
      className="hv"
      role="img"
      aria-label="Illustrative Zephra workspace: qualified leads rise across Google, Meta and LinkedIn Ads while spend stays within the cap."
    >
      <div className="hv-card force-dark">
        <div className="hv-bar">
          <span className="hv-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <strong>zephra / Growth workspace</strong>
          <span className="hv-live">
            <i /> Sample data
          </span>
        </div>

        <div className="hv-body">
          <div className="hv-channels hv-focus" data-f="channels">
            {platforms.map((p, i) => (
              <span key={p.key} className="hv-chip" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
                <b className={`glyph glyph-${p.key}`}>{p.glyph}</b>
                {p.name}
                <i className="hv-ok" />
              </span>
            ))}
          </div>

          <div className="hv-chart hv-focus" data-f="chart">
            <header>
              <span>Qualified leads</span>
              <span className="hv-up">▲ Improving</span>
            </header>
            <svg viewBox="0 0 320 110" preserveAspectRatio="none">
              <defs>
                <linearGradient id="hvArea" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="var(--accent)" stopOpacity=".35" />
                  <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[22, 50, 78].map((y) => (
                <line key={y} x1="0" x2="320" y1={y} y2={y} className="hv-gridline" />
              ))}
              <path className="hv-line-muted" d="M0 70 L40 66 L80 72 L120 64 L160 68 L200 63 L240 66 L280 61 L320 64" />
              <path className="hv-area" d="M0 96 L40 92 L80 86 L120 82 L160 68 L200 58 L240 44 L280 34 L320 20 L320 110 L0 110 Z" fill="url(#hvArea)" />
              <path className="hv-line" pathLength={1} d="M0 96 L40 92 L80 86 L120 82 L160 68 L200 58 L240 44 L280 34 L320 20" />
              <line className="hv-marker-line" x1="160" x2="160" y1="8" y2="110" />
              <circle className="hv-pulse" cx="320" cy="20" r="5" />
            </svg>
            <div className="hv-legend">
              <span>
                <i className="lg-a" /> Qualified leads
              </span>
              <span>
                <i className="lg-b" /> Enquiries
              </span>
              <span className="hv-tagline">Sales feedback connected</span>
            </div>
            <div className="hv-axis" aria-hidden="true">
              <span>Day 1</span>
              <span>Zephra starts optimising</span>
              <span>Day 30</span>
            </div>
          </div>

          <div className="hv-funnel hv-focus" data-f="funnel">
            {funnel.map(([label, n, w], i) => (
              <div key={label} className="hv-frow">
                <span>{label}</span>
                <div className="hv-track">
                  <div className="hv-fill" style={{ width: `${w}%`, animationDelay: `${0.6 + i * 0.2}s` }} />
                </div>
                <b>{n}</b>
              </div>
            ))}
          </div>

          <div className="hv-move hv-focus" data-f="move">
            <span className="mono">Zephra’s next move</span>
            <div className="hv-ticker">
              {moves.map((m, i) => (
                <div key={m.tag} className={`hv-tick tone-${m.tone}`} style={{ animationDelay: `${i * 4}s` }}>
                  <b>{m.tag}</b>
                  <div>
                    <strong>{m.title}</strong>
                    <small>{m.sub}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hv-float hv-float-1 hv-focus" data-f="spend" aria-hidden="true">
        <span className="hv-float-icon">✓</span>
        <div>
          <strong>Spend cap ₹60k</strong>
          <small>Unchanged</small>
        </div>
      </div>
      <div className="hv-float hv-float-2 hv-focus" data-f="always" aria-hidden="true">
        <span className="hv-float-dot" />
        <div>
          <strong>Optimising 24/7</strong>
          <small>Understand · Decide · Act · Learn</small>
        </div>
      </div>
    </div>
  )
}
