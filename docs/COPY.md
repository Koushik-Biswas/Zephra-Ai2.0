# Zephra AI · Landing page copy deck

Source: `zephra-homepage-final-v9.html` only. No external claims.
Rules: short sentences, no em dashes or en dashes (only `&`, commas or "and").
Live copy lives in `lib/content.ts`. Edit there, not in components.

Sections 1 to 4 are a **copy bank**: test-ready alternatives, not all on the page. The page was cut back to the essentials so it reads like a product, not a brochure. What is live is marked **(live)**.

## 1. Pain to proof headlines (5 variations)

| # | Headline | Structure |
|---|----------|-----------|
| 1 | Stop paying for leads that never buy. Optimise for the ones that become customers. | Direct warning & guidance |
| 2 | Getting leads but no customers? It’s not a traffic problem, it’s a lead quality problem. | Pain callout with reframe (question) |
| 3 | Tired of juggling ad platforms, tools and people? Here’s one place that runs it all. | Empathy question with fix (question) |
| 4 | More leads won’t grow your business. Better leads, guided by your sales feedback, will. | Bold claim |
| 5 | You’ve worked hard for every enquiry, and now your campaigns can learn which ones become customers. | Single-sentence validation & promise |

2 of 5 are questions. All under 20 words.

## 2. Value propositions

8 genuinely distinct differentiators were found in the source file. The homepage uses 3 of them in **Why Zephra (live)**: sales-informed optimisation, one AI across three channels, evidence before action. Control (#5) has its own section. The rest feed the FAQ, service pages and closing CTA.

| # | Core differentiator | Conversion-focused headline |
|---|---------------------|-----------------------------|
| 1 | Sales-informed optimisation | Optimise every campaign on real lead quality & sales outcomes, so your budget buys customers, not clicks. |
| 2 | One AI, three channels | Run Google, Meta & LinkedIn Ads through one coordinated AI & see the whole picture with confidence. |
| 3 | End-to-end execution | Get strategy, creative, landing pages, launch & tracking handled end to end, without hiring a bigger team. |
| 4 | Evidence before action | Trust an AI that knows when to act, ask, investigate or wait, so nothing changes on a hunch. |
| 5 | Your rules, your accounts | Set your own spending limits, approval rules & permissions, and relax knowing you stay in control. |
| 6 | Built on your business | Share your goals, customers & budget and launch campaigns built around your business, even without expertise. |
| 7 | Works with your team | Keep your agency or in-house team and give them an AI partner that works 24/7 within your approvals. |
| 8 | Risk-free first step | Find wasted ad spend in a free 10 to 15 minute assessment, with zero changes to your campaigns. |

All are 16 to 18 words.

## 3. Primary CTA variations

| # | CTA |
|---|-----|
| 1 | Book my 30-minute demo & see how Zephra could turn your ad spend into customers |
| 2 | Show me where my ad budget could work harder (30 minutes, no account access needed) |
| 3 | Get my free ad account assessment & spot wasted spend in 10 to 15 minutes |
| 4 | Walk me through how sales feedback could improve my lead quality |
| 5 | See how Zephra would run campaigns for a business like mine, no pressure & no account access |

On-page primary CTA is A/B tested:

| Arm | Label | Format |
|-----|-------|--------|
| A (control) | Book a demo | Button |
| C | Book a demo | Inline "Work email" field + button (small first "yes", lands on step 2 of /demo) |

Arm B ("Book my 30-minute demo") was retired to keep 2 arms per test at launch traffic. The closing section uses the similar "Book a 30-minute demo".

Risk reducers always sit under the button: "30-minute demo · No ad-account access needed to book".

## 4. Sub-headline V2 (mechanism)

| # | Sub-headline |
|---|--------------|
| 1 | Tired of leads that never turn into customers? Zephra connects lead quality & sales feedback to your Google, Meta & LinkedIn campaigns, then decides what to change next, so you can see more qualified leads within 30 days.* |

38 words. *Tie to the qualifier: "Selected reported campaign results. +60% measured over 30 days. Individual outcomes vary."

Deliberate deviations from the formula (the source file does not support them):
- No "guarantee". The source FAQ says Zephra does **not** guarantee results.
- No "the only". The source never claims uniqueness.

On the page, the hero splits this into two scannable lines (pain question + mechanism sentence).

## 5. Hero headline A/B variants

Every variant carries the SEO kicker **inside the H1**: "AI marketing platform for Google, Meta & LinkedIn Ads" (A uses "For Google, Meta & LinkedIn Ads" because its headline already says "AI marketing platform").

| Key | Headline | Angle |
|-----|----------|-------|
| A (control, live) | Zephra, the AI marketing platform **that drives better marketing ROI.** | Category + outcome, from source |
| D (live) | More qualified leads in 30 days, **without losing control of your ad spend.*** | Three-part formula |
| B (bank) | Turn your ad spend into customers, **not just more leads.** | Dream outcome |
| C (bank) | Stop paying for leads **that never become customers.** | Pain-led |

A vs D is the live test (50 / 50). The rotating headline was removed to keep the H1 still, readable and easy to attribute in tests. B and C are ready for the next test.

Headline D breakdown:

| Part | Copy | Source |
|------|------|--------|
| Result | More qualified leads | +60% qualified high-value leads |
| Timeframe | in 30 days | "measured over 30 days" |
| Emotional payoff | without losing control of your ad spend | Spending limits, approvals & permissions you set |

*Footnote under the hero: "Selected reported result: +60% qualified high-value leads over 30 days. Individual outcomes vary."

The hero panel reinforces both headlines with the same proof: a sample funnel (enquiries → qualified → opportunities), a decision log where the spend-related change waits for YOUR approval, and the footer line "Spend cap ₹60k · Unchanged".

## 6. Value proposition layers (hero)

The benefit bullets were removed from the hero. The product panel carries that job visually.


| Layer | Job | Copy |
|-------|-----|------|
| 1. Headline | Promise | A/B variant above |
| 2. Sub-headline | Pain + mechanism | **[segment pain line]** Zephra connects lead quality & sales feedback to your campaigns. Then it decides what to change next, 24/7. |
| 3. CTA + micro | Action + risk reducer | Book a demo · "30-minute demo · No ad-account access needed to book" |
| 4. Proof | Social proof above the fold | Trusted by Klüber Lubrication & OKS · +60% qualified high-value leads, measured over 30 days* |

## 7. Segment copy (traffic-source decision tree)

The promise never changes. Only the pain line, secondary CTA and nav adapt to intent.

| Segment | Who | Pain line | Secondary CTA | Nav |
|---------|-----|-----------|---------------|-----|
| direct | Typed URL, organic, unknown | Tired of leads that never turn into customers? | Get a free ad assessment | Full |
| search | Google Ads click (gclid / cpc) | Already running ads but NOT seeing results? | Find my wasted ad spend (free) | Focused |
| social | Meta / LinkedIn click or social referrer | Getting leads, but NOT enough customers? | See how it works | Focused |
| warm | Email, retargeting, returning visitor | Not ready for a demo? Start with a free ad account assessment. | Start with a free assessment | Full |

## 8. Closure (urgency at peak doubt)

- Title: Give your marketing the attention it deserves.
- Urgency: Every week your campaigns optimise for clicks, budget goes to leads that never become customers. **Let’s fix that.**
- Offer ladder: **Book a 30-minute demo** · **Get a free ad account assessment**.
- Doubt killers: No ad-account access to book · No campaign changes · Revoke access anytime · Ad spend stays separate.

No fake countdowns or scarcity. The urgency is the real cost of waiting.

## 9. Service page H1s (SEO keywords)

| URL | H1 |
|-----|----|
| /platform | One AI marketing platform. Six connected capabilities. |
| /platform/strategy-audiences | AI campaign strategy & audiences, aligned to qualified demand |
| /platform/messaging-creative | AI ad messaging & creative, built around buying requirements |
| /platform/landing-pages | AI landing pages that keep your ad’s promise |
| /platform/campaigns-budgets | AI campaign & budget management, always within your spend cap |
| /platform/tracking-analytics | Marketing tracking & analytics that look beyond the form fill |
| /platform/optimisation | AI campaign optimisation guided by lead quality & sales feedback |
