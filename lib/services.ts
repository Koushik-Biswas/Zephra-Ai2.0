import { control, faq, howItWorks, scenarios, services, site } from './content'

export type Service = (typeof services)[number]

const lc = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export function getService(slug: string) {
  const svc = services.find((s) => s.slug === slug)
  if (!svc) return null
  const step = howItWorks.steps[svc.step]
  return {
    ...svc,
    stepData: step,
    lead: `${step.tagline}. Zephra ${lc(step.zephra[0])} and ${lc(step.zephra[1])}.`,
    description: `${step.tagline}. Zephra ${lc(step.zephra[0])}. Your part: ${lc(step.you)} Output: ${lc(step.output)}.`,
    scenarioData: svc.scenario === null ? null : scenarios.items[svc.scenario],
    faqItems: svc.faqs.map((i) => faq.items[i]),
    url: `${site.url}/platform/${svc.slug}`,
  }
}

export const guardrails = control.rules
