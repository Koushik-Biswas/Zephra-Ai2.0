// node scripts/sections.mjs <theme> <width> <height> [prefix]
import puppeteer from 'puppeteer-core'
const [theme = 'dark', w = '1440', h = '900', prefix = 'sec'] = process.argv.slice(2)
const out = 'C:/Users/Lenovo/Desktop/Zephra.Ai/.data/shots'
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const page = await browser.newPage()
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
const mobile = +w < 600
await page.setViewport({ width: +w, height: +h, isMobile: mobile, hasTouch: mobile })
await page.evaluateOnNewDocument((t) => localStorage.setItem('zx-theme', t), theme)
await page.goto('http://localhost:3100/?ab=ha-ca', { waitUntil: 'networkidle0' })
const targets = (process.argv[6] || 'results,pain,beyond-the-click,why,how-it-works,hiw3,trust,risk,faq,get-started').split(',')
for (const t of targets) {
  await page.evaluate(async (t) => {
    const el = t === 'hiw3' ? document.querySelectorAll('.hiw-step')[2] : t === 'risk' ? document.querySelector('.risk') : document.getElementById(t)
    const y = el.getBoundingClientRect().top + scrollY - (t === 'hiw3' ? innerHeight * 0.35 : 70)
    for (let s = scrollY; Math.abs(s - y) > 10; s += Math.sign(y - s) * Math.min(300, Math.abs(y - s))) { window.scrollTo(0, s); await new Promise(r => setTimeout(r, 40)) }
    window.scrollTo(0, y)
  }, t)
  await new Promise((r) => setTimeout(r, 1300))
  await page.screenshot({ path: `${out}/${prefix}-${t}.png` })
}
console.log('errors', errors.length ? errors : 'none')
await browser.close()
