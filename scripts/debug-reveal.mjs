import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900 })
await page.goto('http://localhost:3100/?ab=ha-ca', { waitUntil: 'networkidle0' })
const count = () => page.evaluate(() => ({ html: document.documentElement.className, reveal: document.querySelectorAll('.reveal').length, inn: document.querySelectorAll('.reveal.is-in').length }))
console.log('load', await count())
for (let y = 0; y < 11000; y += 400) { await page.evaluate((y) => window.scrollTo(0, y), y); await new Promise(r => setTimeout(r, 120)) }
console.log('after scroll', await count())
await browser.close()
