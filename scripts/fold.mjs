// Above-the-fold audit: is the H1, primary CTA and social proof visible without scrolling?
import puppeteer from 'puppeteer-core'
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 ZephraQA'
const vps = [[1280, 720], [1366, 768], [1440, 900], [1536, 864], [1920, 1080], [390, 844], [360, 740]]
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const page = await browser.newPage()
await page.setUserAgent(UA)
const rows = []
for (const [w, h] of vps) {
  await page.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 })
  for (const hv of ['a', 'b', 'c', 'd']) for (const cv of ['a', 'c']) {
    await page.goto(`http://localhost:3100/?ab=h${hv}-c${cv}&seg=search`, { waitUntil: 'networkidle0' })
    const r = await page.evaluate(() => {
      const b = (s) => Math.round(document.querySelector(s)?.getBoundingClientRect().bottom ?? -1)
      return { h1: b('h1'), cta: b('#hero-cta'), proof: b('.hero-proof'), vh: innerHeight, overflow: document.documentElement.scrollWidth > innerWidth }
    })
    rows.push(`${w}x${h} h${hv}-c${cv}  h1:${r.h1 <= r.vh ? 'Y' : 'N'} cta:${r.cta <= r.vh ? 'Y' : 'N'}(${r.cta}) proof:${r.proof <= r.vh ? 'Y' : 'N'}(${r.proof})${r.overflow ? ' OVERFLOW' : ''}`)
  }
}
console.log(rows.join('\n'))
await browser.close()
