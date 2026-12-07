# Zephra AI · CRO, A/B & SEO playbook

How every target and plan item is implemented, and where to change it.
Copy rules everywhere: short sentences, no em dashes or en dashes, checkmark bullets, CAPS for emphasis.

## Design direction

Light only, premium and editorial. Warm paper & white sections, one teal accent, pill buttons with soft depth, a pill nav, layered shadows. Instrument Serif italic marks the one phrase per title that matters (and the result figures). The hero product sits in a glass bezel over a faint drafting grid, with the spend cap lifted out as a floating card. Product panels (decision log, funnel, stage view, scenario tables) carry the story, not stock art. Motion runs once and respects reduced motion. Inspired by the restraint of B2B product sites, not copied from any.

The page was cut from ~10,800px to ~5,000px on desktop. Removed: rotating headline, product tour, pain cards, 8-card value props grid, mid-page CTA, recap list, sticky mobile CTA, theme toggle.

## Targets

| Target | How the page serves it |
|--------|------------------------|
| More visitors | 9 indexable pages (home, hub, 6 service pages, demo), keyword H1s, JSON-LD, sitemap, OG images. Paid traffic gets message match via the decision tree. |
| CRO (most important) | Above-the-fold CTA + proof on 28/28 tested viewport × variant combinations, 2-step demo form, low-risk secondary offer, closing CTA with doubt killers. |
| Above the fold | H1, pain + mechanism, CTA, risk reducer & proof fit the first screen (see item 14). |
| Dream outcome | Headline D "More qualified leads in 30 days". |
| 80/20 hero image | One product panel showing the 20% that matters: qualified leads in the funnel, and spend changes waiting for YOUR approval with the cap unchanged. |
| Social proof & reviews | Client names + "+60%" stat in the hero, Results band with 3 qualified metrics, testimonial slot ready for an approved quote. |
| Reduce risk | Micro line under every CTA, free assessment, Control section, closing doubt killers, FAQ. |
| Powerful headline | 2 live headline arms, including the three-part formula (item 15). 2 more in the copy bank. |
| A/B testing (most important) | Server-side bucketing, 16 static routes, significance + sample size + SRM, `/ab` dashboard (item 17 & A/B section below). |
| 10k → 10M visitors | Every variant is static HTML on a CDN. The proxy only sets cookies & rewrites. Analytics mirrored to `dataLayer` for GA4 / PostHog at scale. |

## Plan items

Numbering follows the brief (it has no item 7 and two item 20s).

| # | Plan item | Implementation | Where |
|---|-----------|----------------|-------|
| 1 | Crystal clear value proposition | One promise per headline, then the mechanism in one line: "Zephra connects lead quality & sales feedback to your campaigns. Then it decides what to change next, 24/7." | `lib/content.ts` → `hero` |
| 2 | Social proof above the fold | "+60% qualified high-value leads, measured over 30 days*" + "Trusted by Klüber Lubrication & OKS" directly under the CTA. | `components/Hero.tsx` |
| 3 | Visual workflow with animation | Hero panel: funnel bars fill and decision-log rows appear once. How it works: 6 tabs auto-advance while visible, with a timing underline. | `HeroPanel.tsx`, `HowItWorks.tsx` |
| 4 | Reduce FUDs | Fear: spend cap & approval rules. Uncertainty: Act / Ask / Investigate / Wait in the hero log. Doubt: FAQ, "No ad-account access needed to book", "Revoke access anytime". | `HeroPanel.tsx`, `Control.tsx`, `Faq.tsx`, `ClosingCta.tsx` |
| 5 | Image or video reinforcing the value prop | The hero panel shows the promise working: qualified leads, and a budget shift that asks before it acts. | `HeroPanel.tsx` |
| 6 | Easy conversion | One primary action everywhere ("Book a demo"). CTA arm C asks only for a work email. /demo is 2 steps: email, then name & company. | `DemoForm.tsx` |
| 8 | Progressive disclosure | Hero shows the promise only. Then results → why → how → control → FAQ → closing. Scenario tabs, step tabs, FAQ accordions, 2-step form. | `LandingPage.tsx` |
| 9 | Trust building section | "Autonomy with accountability": 4 control rules + security link. Service pages show the effort split and sample data. | `Control.tsx`, `ServicePage.tsx` |
| 10 | High conversion rate | CTAs in the nav, hero and closing section, plus inline links. All tracked with a `data-cta` id. | `PageEffects.tsx` |
| 11 | High-converting anatomy | Hero → proof → why → mechanism → control → FAQ → closing. | `components/LandingPage.tsx` |
| 12 | How it works: mechanism, effort & progression | 6 steps. Each shows a sample stage, "Zephra does", "Your part" & the output. Loop line under the tabs. Mobile: horizontal step pills. | `HowItWorks.tsx`, `StageView.tsx` |
| 13 | Copy-first architecture | Every word lives in `lib/content.ts`. Components only render. Copy deck in `docs/COPY.md`. | `lib/content.ts` |
| 14 | Above-the-fold engineering (60% never scroll) | Fold audit across 7 viewports (360 to 1920 wide) × 2 headlines × 2 CTA formats. A short-laptop media query (≤820px tall) compresses the hero. `page_view` records whether the CTA was visible without scrolling (`fold`), reported per arm. | `app/globals.css`, `scripts/fold.mjs`, `PageEffects.tsx` |
| 15 | Three-part headline (result, timeframe, emotional payoff) | Headline D: "More qualified leads (result) in 30 days (timeframe), without losing control of your ad spend (payoff).*" Tested against A. | `hero.headlines.d` |
| 16 | Fold design as copy reinforcement | The panel proves the headline: funnel for "qualified leads", the Ask row + "Spend cap ₹60k · Unchanged" for "without losing control". Service pages include a sample-data table showing the decision Zephra makes. | `HeroPanel.tsx`, `ServicePage.tsx` |
| 17 | Traffic source decision tree | `proxy.ts` + `lib/traffic.ts`: email / retargeting → warm, Google Ads → search, Meta / LinkedIn → social, returning → warm, else direct. Each segment gets its own pain line & secondary CTA. Paid segments get a focused nav. Results reported per segment. | `proxy.ts`, `lib/traffic.ts`, `segmentCopy` |
| 18 | Value proposition layers | 4 layers in the hero: headline (promise), sub-headline (pain + mechanism), CTA + micro line (action + risk), proof row (evidence). | `docs/COPY.md` §6 |
| 19 | Closure: urgency at peak doubt | Placed after the FAQ, where doubt peaks. Honest urgency: "Every week your campaigns optimise for clicks, budget goes to leads that never become customers. Let’s fix that." No fake timers. | `ClosingCta.tsx` |
| 20 | CRO escalation | Closing offers 2 steps: demo or free assessment, then 4 doubt killers. | `ClosingCta.tsx` |
| 20b | Navigation menu rules | 4 items, in page order (Why Zephra, How it works, Control, FAQ). One CTA in the nav. Scrollspy highlights the current section. Paid traffic gets logo + CTA + risk reducer only (no exits). | `Navbar.tsx` |
| 21 | Structuring service pages | `/platform` hub + 6 pages, one per engine step. Each: breadcrumb, keyword H1, CTAs, sample stage panel, effort split, scenario table (where relevant), FAQ subset, "where it fits" internal links, closing CTA, Service + Breadcrumb + FAQ schema, own OG image. | `app/platform/`, `ServicePage.tsx` |
| 22 | SEO H1 keywords | Homepage H1 always contains "AI marketing platform" + "Google, Meta & LinkedIn Ads" (kicker inside the H1, both variants). Service H1s target "AI campaign optimisation", "AI landing pages", etc. | `hero.headlines`, `services[].h1` |
| 23 | Benefit-driven value prop section | Why Zephra: 3 points, each a differentiator + benefit, backed by a sample scenario. | `Why.tsx` |
| 24 | Progressive disclosure | See item 8. Also the demo form asks for 1 field first. | |
| 25 | SEO friendly | Server-rendered static HTML, fast LCP & zero CLS, canonical `/` for all variants, sitemap, robots (blocks `/api/`, `/v/`, `/ab`), Organization + WebSite + SoftwareApplication + FAQPage + Service + BreadcrumbList JSON-LD, OG & Twitter cards, semantic headings, fonts via `next/font`. | `app/layout.tsx`, `app/sitemap.ts`, `JsonLd.tsx` |

## A/B testing rules

1. **Test one thing per experiment.** Headline and CTA are separate experiments, analysed separately (and as combinations).
2. **Wait for the sample.** The report shows the required visitors per arm (20% relative lift, 80% power). Do not call a winner before progress hits 100%.
3. **Significance.** p < 0.05 on demo requests (primary metric). CTA rate & demo starts are secondary.
4. **Check SRM.** If the SRM pill turns red, bucketing is broken. Fix before reading results.
5. **Segments.** A winner overall can lose in one segment. Check the by-segment table before rolling out.
6. **Roll out.** Set the winning arm's weight to 100 in `lib/experiments.ts`, then start the next test.

Suggested test order: headline A vs D → CTA format → headline winner vs B or C → secondary offer per segment → proof format (stat vs testimonial, once a quote is approved).

## Verified

- Fold audit (prod build): primary CTA **and** proof row visible without scrolling on **28/28** viewport × variant combinations (7 viewports from 360×740 to 1920×1080). No horizontal overflow at 360px.
- Decision tree: each source lands in the right segment. Bots get the control with no cookies & no events.
- Email-arm funnel: hero email → /demo step 2 prefilled → submit, attributed to variant & segment in the report.
- Every H1 variant contains "AI marketing platform".
- Reveal animations fire on a real scroll (9/9 on the homepage).
- Performance (lab, `scripts/vitals.mjs`, median of 3): LCP 1.1 to 1.8s on every page with Slow 4G + 4x CPU, CLS 0, homepage 253 KB (149 KB JS).

## Not done / needs you

- No approved testimonial yet (slot hidden until added).
- Result figures need verification before launch (same note as the source file).
- JSONL storage is single-server. Use GA4 / PostHog + CRM at scale.
- Lighthouse not run (blocked on this machine). Run PageSpeed Insights on the deployed URL. Total Blocking Time is the metric to watch: 0.5 to 0.8s in the throttled lab, mostly React & Next.js hydration (near-static pages measure about the same).
