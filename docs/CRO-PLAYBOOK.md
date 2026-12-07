# Zephra AI · CRO, A/B & SEO playbook

How every target and plan item is implemented, and where to change it.
Copy rules everywhere: short sentences, no em dashes or en dashes, checkmark bullets, CAPS for emphasis.

## Targets

| Target | How the page serves it |
|--------|------------------------|
| More visitors | 9 indexable pages (home, hub, 6 service pages, demo), keyword H1s, JSON-LD, sitemap, OG images. Paid traffic gets message match via the decision tree. |
| CRO (most important) | Above-the-fold CTA + proof on 56/56 tested viewport × variant combinations, 2-step demo form, low-risk secondary offer, closure ladder, sticky mobile CTA. |
| Above the fold | H1, pain + mechanism, 3 bullets, CTA, risk reducer & client proof fit the first screen (see item 14). |
| Dream outcome | Headline B "Turn your ad spend into customers" and D "More qualified leads in 30 days". |
| 80/20 hero image | One product visual showing the 20% that matters: qualified leads rising while the spend cap stays unchanged. |
| Social proof & reviews | Client names + "+60%" stat in the hero, Results section with 3 qualified metrics, testimonial slot ready for an approved quote. |
| Reduce risk | Micro line under every CTA, free assessment, Control section, closure doubt killers, FAQ. |
| Powerful headline | 4 headline arms, including the three-part formula (item 15). |
| A/B testing (most important) | Server-side bucketing, 48 static routes, significance + sample size + SRM, `/ab` dashboard (item 17 & A/B section below). |
| 10k → 10M visitors | Every variant is static HTML on a CDN. The proxy only sets cookies & rewrites. Analytics mirrored to `dataLayer` for GA4 / PostHog at scale. |

## Plan items

Numbering follows the brief (it has no item 7 and two item 20s).

| # | Plan item | Implementation | Where |
|---|-----------|----------------|-------|
| 1 | Crystal clear value proposition | One promise per headline, then the mechanism in one line: "Zephra connects lead quality & sales feedback to your campaigns. Then it decides what to change next, 24/7." | `lib/content.ts` → `hero` |
| 2 | Social proof above the fold | "Trusted by Klüber Lubrication & OKS" + "+60% qualified high-value leads, measured over 30 days*" directly under the CTA. Relevant: B2B lead-gen clients, lead quality metric. | `components/Hero.tsx` |
| 3 | Visual workflow with animation | Hero workspace (chart draws in, funnel bars fill, next move cycles), How it works engine, 30-second product tour. | `HeroVisual.tsx`, `HowItWorks.tsx`, `ProductTour.tsx` |
| 4 | Reduce FUDs | Fear: spend cap & approvals. Uncertainty: Act / Ask / Investigate / Wait router. Doubt: FAQ, "No ad-account access needed to book", "Revoke access anytime". | `Control.tsx`, `Faq.tsx`, `Closure.tsx` |
| 5 | Image or video reinforcing the value prop | Hero visual mirrors the headline (item 16). "Watch the 30-second tour" opens an auto-playing 6-step product tour with progress bars & an end-screen CTA. | `HeroVisual.tsx`, `ProductTour.tsx` |
| 6 | Easy conversion | One primary action everywhere ("Book a demo"). CTA arm C asks only for a work email. /demo is 2 steps: email, then name & company. | `DemoForm.tsx` |
| 8 | Progressive disclosure | Hero shows the promise only. Details unfold in order: results → pain → value props → mechanism → control → FAQ → closure. Scenario tabs, FAQ accordions, tour on demand, 2-step form. | `LandingPage.tsx` |
| 9 | Trust building section | "Trust & control": decision router, guardrails, risk grid. Service pages repeat the guardrails. | `Control.tsx`, `ServicePage.tsx` |
| 10 | High conversion rate | A CTA in every scroll zone (hero, pain cards, mid CTA, How it works end, closure, nav, sticky mobile bar). All tracked with a `data-cta` id. | `PageEffects.tsx` |
| 11 | High-converting anatomy | Hero → proof → pain → benefits → mechanism → CTA → trust → FAQ → closure. | `components/LandingPage.tsx` |
| 12 | How it works: mechanism, effort & progression animation | 6 steps. Each shows "Zephra does", "Your part" & the output. "Your effort vs Zephra's effort" banner. Scroll-driven rail fill, step checkmarks, sticky live panel with metrics that change per step, loop step. Mobile: sticky step progress bar + inline charts. | `HowItWorks.tsx`, `Workspace.tsx` |
| 13 | Copy-first architecture | Every word lives in `lib/content.ts`. Components only render. Copy deck in `docs/COPY.md`. Change copy without touching layout. | `lib/content.ts` |
| 14 | Above-the-fold engineering (60% never scroll) | Fold audit across 7 viewports (360 to 1920 wide) × 4 headlines × 2 CTA formats. Height-based media queries compress spacing on short screens and drop bullets below 700px. Mobile reorders bullets below the CTA. `page_view` records whether the CTA was visible without scrolling (`fold`), reported as "fold CTA visibility" per arm. | `app/globals.css`, `scripts/fold.mjs`, `PageEffects.tsx` |
| 15 | Three-part headline (result, timeframe, emotional payoff) | Headline D: "More qualified leads (result) in 30 days (timeframe), without losing control of your ad spend (payoff).*" Tested against A, B, C. | `hero.headlines.d` |
| 16 | Live client teardown: fold design as copy reinforcement | Each headline points the eye at the matching proof in the visual. A's 6 rotating phrases highlight the chart, channels, funnel, spend cap, next move & 24/7 chip in sync. D highlights the chart + spend cap. Client results sit next to the claim they prove. Service pages include a sample-data teardown table (e.g. Audience A vs B, current vs proposed) showing the decision Zephra makes. | `hero.rotatingFocus`, `HeroVisual.tsx`, `ServicePage.tsx` |
| 17 | Traffic source decision tree | `proxy.ts` + `lib/traffic.ts`: email / retargeting → warm, Google Ads → search, Meta / LinkedIn → social, returning → warm, else direct. Each segment gets its own pain line & secondary CTA. Paid segments get a focused nav. Results reported per segment. | `proxy.ts`, `lib/traffic.ts`, `segmentCopy` |
| 18 | Value proposition layers | 5 layers in the hero: headline (promise), sub-headline (pain + mechanism), 3 bullets (benefits), CTA + micro line (action + risk), proof row (evidence). | `docs/COPY.md` §6 |
| 19 | Closure: urgency at peak doubt | Placed after the FAQ, where doubt peaks. Honest urgency: "Every week your campaigns optimise for clicks, budget goes to leads that never become customers. Let’s fix that." No fake timers. | `Closure.tsx` |
| 20 | Full page recap & CRO escalation | Closure recaps all 8 things you get, then a commitment ladder: demo (Recommended) or free assessment (Free), then 4 doubt killers. | `Closure.tsx` |
| 20b | Navigation menu rules | 5 items max, in page order (Results, Why Zephra, How it works, Trust, FAQ). One CTA in the nav. Scrollspy highlights the current section. Reading progress bar. Paid traffic gets logo + CTA + risk reducer only (no exits). | `Navbar.tsx` |
| 21 | Structuring service pages | `/platform` hub + 6 pages, one per engine step. Each: breadcrumb, keyword H1, CTA, live panel, effort split, scenario teardown, "where it fits" internal links, guardrails, FAQ subset, closing CTA, Service + Breadcrumb + FAQ schema, own OG image. | `app/platform/`, `ServicePage.tsx` |
| 22 | SEO H1 keywords | Homepage H1 always contains "AI marketing platform for Google, Meta & LinkedIn Ads" (kicker inside the H1, every variant). Service H1s target "AI campaign optimisation", "AI landing pages", etc. | `hero.kicker`, `services[].h1` |
| 23 | Benefit-driven value prop section | 8 props, each verb + feature + benefit, 16 to 18 words. | `ValueProps.tsx`, `docs/COPY.md` §2 |
| 24 | Progressive disclosure | See item 8. Also the demo form asks for 1 field first. | |
| 25 | SEO friendly | Server-rendered static HTML, fast LCP & zero CLS (Core Web Vitals are a ranking signal), canonical `/` for all variants, sitemap, robots (blocks `/api/`, `/v/`, `/ab`), Organization + WebSite + SoftwareApplication + FAQPage + Service + BreadcrumbList JSON-LD, OG & Twitter cards, semantic headings, fast fonts via `next/font`, light & dark themes without flash. | `app/layout.tsx`, `app/sitemap.ts`, `JsonLd.tsx` |

## A/B testing rules

1. **Test one thing per experiment.** Headline and CTA are separate experiments, analysed separately (and as combinations).
2. **Wait for the sample.** The report shows the required visitors per arm (20% relative lift, 80% power). Do not call a winner before progress hits 100%.
3. **Significance.** p < 0.05 on demo requests (primary metric). CTA rate & demo starts are secondary.
4. **Check SRM.** If the SRM pill turns red, bucketing is broken. Fix before reading results.
5. **Segments.** A winner overall can lose in one segment. Check the by-segment table before rolling out.
6. **Roll out.** Set the winning arm's weight to 100 in `lib/experiments.ts`, then start the next test.

Suggested test order: headline (4 arms) → CTA format → secondary offer per segment → proof format (stat vs testimonial, once a quote is approved).

## Verified

- Fold audit (prod build): primary CTA **and** proof row visible without scrolling on **56/56** viewport × variant combinations (7 viewports from 360×740 to 1920×1080).
- Decision tree: each source lands in the right segment. Bots get the control with no cookies & no events.
- Email-arm funnel: hero email → /demo step 2 prefilled → submit, attributed to variant & segment in the report.
- Every H1 variant contains "AI marketing platform".
- Performance (lab, slow dev machine): LCP under 2.5s on every page with Slow 4G + 4x CPU, CLS 0, homepage 273 KB. Anchors, reveals, How it works progress & scroll depth verified with `scripts/cv-check.mjs` at 4 widths.

## Not done / needs you

- No approved testimonial yet (slot hidden until added).
- Result figures need verification before launch (same note as the source file).
- JSONL storage is single-server. Use GA4 / PostHog + CRM at scale.
- Lighthouse not run (blocked on this machine). Run PageSpeed Insights on the deployed URL. Total Blocking Time is the metric to watch: mostly React hydration, plus a style pass when the email field arm renders.
