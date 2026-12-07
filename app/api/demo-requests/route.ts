import { EPHEMERAL, appendRecord, clip, isAdmin, readRecords } from '@/lib/store'
import { decodeVariant } from '@/lib/experiments'
import { demoPage } from '@/lib/content'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(request: Request) {
  let data: Record<string, unknown>
  try {
    data = await request.json()
  } catch {
    return Response.json({ ok: false, error: 'Invalid request.' }, { status: 400 })
  }
  // Honeypot: real people never fill this hidden field.
  if (clip(data.website, 200)) return Response.json({ ok: true })

  const name = clip(data.name, 100)
  const email = clip(data.email, 200).toLowerCase()
  const company = clip(data.company, 120)
  const goal = clip(data.goal, 120)
  const errors: Record<string, string> = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL.test(email)) errors.email = 'Please enter a valid work email.'
  if (company.length < 1) errors.company = 'Please enter your company.'
  if (goal && !demoPage.goals.includes(goal)) errors.goal = 'Please choose an option.'
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 })

  const variant = clip(data.variant, 12)
  const record = {
    ts: new Date().toISOString(),
    name,
    email,
    company,
    goal,
    variant: decodeVariant(variant) ? variant : '',
    source: clip(data.source, 120),
  }
  const saved = await appendRecord('demo-requests.jsonl', record)
  // Temp storage does not survive between serverless instances: keep every lead in the runtime
  // logs until the form is connected to a CRM.
  if (EPHEMERAL || !saved) console.info('[demo-request]', JSON.stringify(record))
  return Response.json({ ok: true })
}

export async function GET(request: Request) {
  if (!isAdmin(request)) return Response.json({ error: 'Unauthorised' }, { status: 401 })
  return Response.json(await readRecords('demo-requests.jsonl'))
}
