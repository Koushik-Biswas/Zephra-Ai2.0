// Visual QA: node scripts/shoot.mjs [baseUrl]
import puppeteer from 'puppeteer-core'
import { mkdirSync } from 'node:fs'
const base = process.argv[2] || 'http://localhost:3100'
const out = 'C:/Users/Lenovo/Desktop/Zephra.Ai/.data/shots'
mkdirSync(out, { recursive: true })
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--no-sandbox'] })
const errors = []
async function shot(name, url, vp, { theme = 'dark', full = false, scrollTo, wait = 2600 } = {}) {
  const page = await browser.newPage()
  page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`))
  page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`))
  await page.setViewport(vp)
  if (theme) await page.evaluateOnNewDocument((t) => localStorage.setItem('zx-theme', t), theme)
  await page.goto(base + url, { waitUntil: 'networkidle0' })
  if (full) {
    // trigger reveals by scrolling through
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)) } window.scrollTo(0, 0) })
  }
  if (scrollTo) { await page.evaluate((s) => { const el = document.querySelector(s); window.scrollTo(0, el.getBoundingClientRect().top + scrollY - 80) }, scrollTo) }
  await new Promise((r) => setTimeout(r, wait))
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: full })
  const info = await page.evaluate(() => ({ variant: document.querySelector('main')?.dataset.variant, h1: document.querySelector('h1')?.textContent?.slice(0, 90), overflowX: document.documentElement.scrollWidth > window.innerWidth }))
  console.log(name, JSON.stringify(info))
  await page.close()
}
const which = process.argv[3] || 'all'
if (which === 'all' || which === 'hero') {
  await shot('desk-hero-dark', '/?ab=ha-ca', { width: 1440, height: 900 })
  await shot('laptop-hero-light', '/?ab=hb-cb', { width: 1366, height: 768 }, { theme: 'light' })
  await shot('mobile-hero', '/?ab=hc-ca', { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
}
if (which === 'all' || which === 'full') {
  await shot('desk-full-dark', '/?ab=ha-ca', { width: 1440, height: 900 }, { full: true, wait: 1500 })
  await shot('desk-full-light', '/?ab=ha-ca', { width: 1440, height: 900 }, { full: true, wait: 1500, theme: 'light' })
  await shot('mobile-full', '/?ab=ha-ca', { width: 390, height: 844, deviceScaleFactor: 1, isMobile: true, hasTouch: true }, { full: true, wait: 1500 })
}
if (which === 'all' || which === 'hiw') {
  await shot('desk-hiw', '/?ab=ha-ca', { width: 1440, height: 900 }, { scrollTo: '.hiw-step:nth-child(3)', wait: 1500 })
  await shot('desk-demo', '/demo', { width: 1440, height: 900 })
}
console.log('ERRORS', errors.length ? errors : 'none')
await browser.close()
