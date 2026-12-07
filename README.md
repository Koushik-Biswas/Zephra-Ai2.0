# Zephra AI · Landing page

Next.js 16 (App Router) + React 19 + TypeScript + plain CSS. Premium dark & light themes.
All copy comes from `zephra-homepage-final-v9.html` and lives in **`lib/content.ts`** (copy-first: components never hold copy).

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # always judge speed & fold on the production build
npm run typecheck
```

See **`docs/CRO-PLAYBOOK.md`** for how every CRO / A/B / SEO plan item is implemented, and **`docs/COPY.md`** for the copy deck.

## Routes

| Route | What it is |
|-------|------------|
| `/` | Homepage. `proxy.ts` rewrites it to one of 48 pre-rendered variants. Canonical stays `/`. |
| `/v/<segment>--h<a-d>-c<a-c>` | The static variants (blocked in robots.txt, canonical `/`). Not linked anywhere. |
| `/platform` | Capability hub (the 6-step engine). |
| `/platform/<slug>` | 6 service pages, each with a keyword H1, teardown table, guardrails, FAQ & JSON-LD. |
| `/demo` | 2-step demo form (email first, then details). `?email=` jumps to step 2. |
| `/ab` | A/B dashboard (noindex, needs the admin token). |
| `/api/events` | First-party analytics (POST, sendBeacon). |
| `/api/ab-report` | Experiment report (admin token). |
| `/api/demo-requests` | Demo form submit (POST) & export (GET, admin token). |

## Page anatomy (high-converting order)

1. **Hero**: SEO kicker inside the H1, A/B headline, segment pain line + mechanism, 3 value bullets, primary CTA + low-risk secondary, risk reducers, client proof & +60% stat, animated product visual that highlights whatever the headline promises, 30-second product tour.
2. **Results**: 3 qualified metrics (count-up), client names, testimonial slot (hidden until a quote is approved).
3. **Pain → proof**: 4 pain cards with path-specific CTAs, interactive scenario tabs.
4. **Why Zephra**: 8 benefit-driven value props.
5. **How it works**: scroll-driven 6-step engine. Your effort vs Zephra's effort, step rail with progress, live workspace panel, mobile sticky progress.
6. **Mid-page CTA** with proof.
7. **Trust & control**: Act / Ask / Investigate / Wait router, guardrails, FUD killers.
8. **FAQ** (FAQPage schema).
9. **Closure**: honest urgency, full-page recap, 2-offer commitment ladder, doubt killers.
10. Footer, mobile sticky CTA.

## A/B testing

- **Bucketing.** `proxy.ts` assigns each new visitor a variant (cookie `zx_ab`, 90 days) and rewrites `/` to a **pre-rendered static page**. No flicker, no client-side swap, no server render cost.
- **Experiments** live in `lib/experiments.ts`:
  - Headline: A rotating (source) · B dream outcome · C pain-led · D three-part formula (result + timeframe + emotional payoff). 25% each.
  - Primary CTA: A "Book a demo" · B "Book my 30-minute demo" · C inline work-email field. 34/33/33.
  - Change weights or add arms there. 4 × 3 × 4 segments = 48 static routes.
- **Traffic-source decision tree** (`lib/traffic.ts`, cookie `zx_seg` per session):
  - `utm_medium` email / retargeting → **warm**
  - `gclid` / `utm_medium=cpc` → **search** (paid)
  - `fbclid` / paid social UTM → **social** (paid)
  - social referrer → **social**
  - returning visitor (`zx_seen`) → **warm**
  - everything else → **direct**
  - The promise stays the same. The pain line, secondary CTA and nav adapt. Paid segments get a focused nav (logo + CTA only, no exits).
- **QA overrides**: `/?ab=hd-cc` forces a variant, `/?seg=search` forces a segment.
- **Bots** always get the control (`direct--ha-ca`), no cookies, and their events are dropped, so they never pollute the test.
- **Events** (all carry variant + segment): `page_view` (with `fold`: was the CTA visible without scrolling, plus viewport size), `cta_click` (with `data-cta` id), `scroll_depth`, `demo_step1`, `demo_submit`, `tour_open`, `tour_complete`. Mirrored to `window.dataLayer` as `zx_<event>`, so GA4 / GTM / PostHog pick them up with no code change.
- **Report**: `/ab` dashboard or `GET /api/ab-report` with `Authorization: Bearer $ZEPHRA_ADMIN_TOKEN`.
  - Per arm: visitors, CTA rate, demo start rate, demo conversion rate, lift vs control, p-value (two-proportion z-test), required sample size (20% relative MDE, 80% power) & progress.
  - A winner is only called when p < 0.05 **and** the sample size is reached (no peeking wins).
  - SRM check (chi-square) per experiment flags broken bucketing.
  - Also by combination, by segment, and fold CTA visibility rate.

## Environment

| Variable | Purpose |
|----------|---------|
| `ZEPHRA_ADMIN_TOKEN` | Enables `/ab`, `/api/ab-report` and `GET /api/demo-requests` |
| `ZEPHRA_DATA_DIR` | Where JSONL events & demo requests are stored (default `.data/`) |

## Scaling from 10k to 10M visitors

- Every landing variant, service page and the hub are static HTML: serve from a CDN (e.g. Vercel). The proxy only reads cookies and rewrites.
- JSONL storage is for launch and single-server use. At high traffic, read the `dataLayer` events in GA4 / PostHog and post demo requests to your CRM in `app/api/demo-requests/route.ts`.
- Visitor growth comes from SEO (keyword H1s, 6 indexable service pages, sitemap, JSON-LD, OG images) plus paid traffic, which the decision tree routes to the matching message.

## Performance

- Static HTML per variant, ~273 KB total on the homepage (156 KB JS), 13 requests. CLS 0.
- **Fonts**: Inter + JetBrains Mono, latin only, self-hosted by `next/font`. The "₹" glyph is drawn from a device font (`'Zx Rupee'` in `globals.css`), which avoids an 84 KB latin-ext download & a full re-layout.
- **content-visibility** on below-the-fold landing sections skips their layout until they near the viewport and pauses off-screen animations. The `contain-intrinsic-size` values are measured content heights per breakpoint. **If you add or remove a lot of content in a section, re-measure** (see the comment in `globals.css`). `PageEffects` re-aligns in-page anchor jumps, so links always land exactly.
- Animations use `transform` / `opacity` where possible (no per-frame layout).
- Judge real scores with PageSpeed Insights on the deployed URL. Lab numbers from `scripts/vitals.mjs` on a slow dev machine are only useful for before/after comparisons.

## Before publishing

- Add the **approved** Klüber Lubrication testimonial in `lib/content.ts` → `testimonials`. Empty quotes are hidden in production (shown as a dev-only slot).
- Verify the three result figures, baselines and permissions (same note as the source file).
- Replace client text wordmarks with approved logos if available.
- Set `ZEPHRA_ADMIN_TOKEN` in production.

## QA scripts (need Chrome + `next start -p 3100`)

| Script | What it checks |
|--------|----------------|
| `node scripts/fold.mjs` | Above-the-fold audit: 7 viewports × 4 headlines × 2 CTA arms (H1, CTA & proof visible without scrolling) |
| `node scripts/v2shots.mjs` | Hero, tour, closure, demo, hub, service & /ab screenshots + email-arm E2E |
| `node scripts/e2e-demo.mjs` | Demo form end to end |
| `node scripts/vitals.mjs mobile 3` | FCP, LCP, CLS, TBT & bytes per page (Slow 4G + 4x CPU, median of 3). `desktop` for no throttling |
| `node scripts/cv-check.mjs` | content-visibility regressions: first-time anchor jumps, reveals, How it works progress, scroll depth, fonts |
| `node scripts/shoot.mjs`, `node scripts/sections.mjs dark 1440 900 d` | Full page & per-section screenshots |

Screenshots go to `.data/shots/`.
