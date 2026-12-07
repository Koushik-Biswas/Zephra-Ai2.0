import puppeteer from 'puppeteer-core'
const out = 'C:/Users/Lenovo/Desktop/Zephra.Ai/.data/shots'
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 ZephraQA'
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const errors = []
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
async function open(url, w, h, theme = 'dark') {
  const page = await browser.newPage()
  await page.setUserAgent(UA)
  page.on('pageerror', (e) => errors.push(url + ' ' + e.message))
  page.on('console', (m) => m.type() === 'error' && errors.push(url + ' ' + m.text()))
  await page.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 })
  await page.evaluateOnNewDocument((t) => localStorage.setItem('zx-theme', t), theme)
  await page.goto('http://localhost:3100' + url, { waitUntil: 'networkidle0' })
  return page
}
async function scrollTo(page, sel) {
  await page.evaluate(async (sel) => {
    const y = document.querySelector(sel).getBoundingClientRect().top + scrollY - 70
    for (let s = scrollY; Math.abs(s - y) > 10; s += Math.sign(y - s) * Math.min(300, Math.abs(y - s))) { scrollTo(0, s); await new Promise((r) => setTimeout(r, 40)) }
    scrollTo(0, y)
  }, sel)
  await wait(1300)
}
let p = await open('/?ab=hd-cc&seg=search', 1366, 768); await wait(2500); await p.screenshot({ path: `${out}/v2-hero-hdcc-1366.png` }); await p.close()
p = await open('/?ab=ha-ca&seg=direct', 1440, 900, 'light'); await wait(2500); await p.screenshot({ path: `${out}/v2-hero-haca-light.png` }); await p.close()
p = await open('/?ab=hd-cc&seg=social', 390, 844); await wait(2000); await p.screenshot({ path: `${out}/v2-hero-mobile.png` }); await p.close()
p = await open('/?ab=hb-ca', 1440, 900); await p.click('.see-it'); await wait(2200); await p.screenshot({ path: `${out}/v2-tour.png` }); await p.close()
p = await open('/?ab=hb-ca', 1440, 900); await scrollTo(p, '#get-started'); await p.screenshot({ path: `${out}/v2-closure.png` }); await scrollTo(p, '.offers'); await p.screenshot({ path: `${out}/v2-closure2.png` }); await p.close()
p = await open('/platform/landing-pages', 1440, 900); await wait(1500); await p.screenshot({ path: `${out}/v2-svc.png` }); await scrollTo(p, '.svc-effort'); await p.screenshot({ path: `${out}/v2-svc2.png` }); await scrollTo(p, '.svc-flow'); await p.screenshot({ path: `${out}/v2-svc3.png` }); await p.close()
p = await open('/platform', 1440, 900, 'light'); await wait(1500); await p.screenshot({ path: `${out}/v2-hub.png` }); await p.close()
// hero email arm → demo step 2 prefilled → submit
p = await open('/?ab=hd-cc&seg=search', 1366, 768)
await p.type('#hero-email', 'qa@example.com')
await Promise.all([p.waitForNavigation({ waitUntil: 'networkidle0' }), p.click('.hero-email button')])
console.log('landed', p.url())
await wait(600); await p.screenshot({ path: `${out}/v2-demo-step2.png` })
await p.type('#f-name', 'QA Tester'); await p.type('#f-company', 'QA Co'); await p.click('button[type=submit]')
await p.waitForSelector('.demo-done', { timeout: 5000 }); console.log('submitted ok'); await wait(800); await p.close()
p = await open('/ab', 1440, 900); await p.type('#ab-token', 'local-test-token'); await p.click('.ab-login button'); await p.waitForSelector('.ab-kpis'); await wait(500); await p.screenshot({ path: `${out}/v2-ab.png`, fullPage: true }); await p.close()
console.log('errors', errors.length ? errors : 'none')
await browser.close()
