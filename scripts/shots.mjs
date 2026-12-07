// Screenshot suite: hero per variant & width, full landing page, inner pages, plus the
// hero email → /demo funnel end to end. Usage: node scripts/shots.mjs  (needs next start -p 3100)
import puppeteer from 'puppeteer-core'
const base = 'http://localhost:3100'
const out = '.data/shots'
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 ZephraQA'
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const errors = []
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
async function open(url, w, h) {
  const p = await browser.newPage()
  await p.setUserAgent(UA)
  p.on('pageerror', (e) => errors.push(url + ' ' + e.message))
  p.on('console', (m) => m.type() === 'error' && errors.push(url + ' ' + m.text()))
  await p.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 })
  await p.goto(base + url, { waitUntil: 'networkidle0' })
  return p
}
async function revealAll(p) {
  await p.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 150)) }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await wait(800)
}
const fs = await import('node:fs')
fs.mkdirSync(out, { recursive: true })

for (const [name, url, w, h] of [
  ['hero-ha-ca-1440', '/?ab=ha-ca&seg=direct', 1440, 900],
  ['hero-hd-cc-1440', '/?ab=hd-cc&seg=search', 1440, 900],
  ['hero-ha-ca-1280', '/?ab=ha-ca&seg=social', 1280, 720],
  ['hero-hd-ca-390', '/?ab=hd-ca&seg=direct', 390, 844],
  ['hero-ha-cc-360', '/?ab=ha-cc&seg=warm', 360, 740],
]) {
  const p = await open(url, w, h)
  await wait(2200)
  await p.screenshot({ path: `${out}/${name}.png` })
  await p.close()
}
for (const [name, url, w, h] of [
  ['full-1440', '/?ab=ha-ca&seg=direct', 1440, 900],
  ['full-390', '/?ab=hd-ca&seg=direct', 390, 844],
  ['svc-1440', '/platform/optimisation', 1440, 900],
  ['hub-1440', '/platform', 1440, 900],
  ['demo-1440', '/demo', 1440, 900],
]) {
  const p = await open(url, w, h)
  await revealAll(p)
  await p.screenshot({ path: `${out}/${name}.png`, fullPage: true })
  await p.close()
}

// Funnel: hero email arm → /demo step 2 prefilled → submit.
const p = await open('/?ab=hd-cc&seg=direct', 1280, 800)
await p.type('#hero-email', 'qa@example.com')
await Promise.all([p.waitForNavigation({ waitUntil: 'networkidle0' }), p.click('#hero-cta button[type=submit]')])
console.log('landed', p.url())
await p.type('#f-name', 'QA Tester')
await p.type('#f-company', 'Example Co')
await p.click('button[type=submit]')
await p.waitForSelector('.demo-done', { timeout: 10000 })
console.log('submitted ok')
await p.close()
console.log('errors', errors.length ? errors : 'none')
await browser.close()
