// Core Web Vitals lab check (Lighthouse-like mobile profile) using puppeteer-core only.
// Usage: node scripts/vitals.mjs [mobile|desktop] [runs=3]   (needs `next start -p 3100`)
// Reports the median of N cold loads per page (single runs are noisy on a busy machine).
import puppeteer from 'puppeteer-core'

const mode = process.argv[2] ?? 'mobile'
const mobile = mode === 'mobile'
const RUNS = Number(process.argv[3] ?? 3)
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)]
const PAGES = ['/?ab=ha-ca&seg=direct', '/?ab=hd-cc&seg=search', '/platform', '/platform/optimisation', '/demo']
const UA = mobile
  ? 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Mobile Safari/537.36 ZephraQA'
  : 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 ZephraQA'

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const rows = []

async function measure(path) {
  const page = await browser.newPage()
  await page.setUserAgent(UA)
  await page.setViewport(mobile ? { width: 412, height: 823, deviceScaleFactor: 1.75, isMobile: true, hasTouch: true } : { width: 1350, height: 940 })
  const cdp = await page.createCDPSession()
  await cdp.send('Network.enable')
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
  if (mobile) {
    // Lighthouse "Slow 4G" + 4x CPU slowdown.
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  }
  let bytes = 0
  let jsBytes = 0
  let requests = 0
  const types = new Map()
  cdp.on('Network.responseReceived', (e) => types.set(e.requestId, e.type))
  cdp.on('Network.loadingFinished', (e) => {
    requests++
    bytes += e.encodedDataLength
    if (types.get(e.requestId) === 'Script') jsBytes += e.encodedDataLength
  })

  await page.evaluateOnNewDocument(() => {
    window.__v = { lcp: 0, cls: 0, tbt: 0, fcp: 0, lcpEl: '' }
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        window.__v.lcp = e.startTime
        const el = e.element
        window.__v.lcpEl = el ? `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''}` : ''
      }
    }).observe({ type: 'largest-contentful-paint', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__v.cls += e.value
    }).observe({ type: 'layout-shift', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__v.fcp = e.startTime
    }).observe({ type: 'paint', buffered: true })
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (e.duration > 50) window.__v.tbt += e.duration - 50
    }).observe({ type: 'longtask', buffered: true })
  })

  const t0 = Date.now()
  await page.goto(`http://localhost:3100${path}`, { waitUntil: 'networkidle0', timeout: 120000 })
  const load = Date.now() - t0
  await new Promise((r) => setTimeout(r, 3000))
  const v = await page.evaluate(() => window.__v)
  const nav = await page.evaluate(() => {
    const n = performance.getEntriesByType('navigation')[0]
    return { ttfb: Math.round(n.responseStart), dcl: Math.round(n.domContentLoadedEventEnd) }
  })
  await page.close()
  return { ttfb: nav.ttfb, fcp: v.fcp, lcp: v.lcp, lcpEl: v.lcpEl, cls: v.cls, tbt: v.tbt, bytes, jsBytes, requests, load }
}

for (const path of PAGES) {
  const runs = []
  for (let i = 0; i < RUNS; i++) runs.push(await measure(path))
  const m = (k) => Math.round(median(runs.map((r) => r[k])))
  rows.push({
    page: path,
    TTFB: `${m('ttfb')}ms`,
    FCP: `${m('fcp')}ms`,
    LCP: `${m('lcp')}ms`,
    'LCP el': runs[0].lcpEl,
    CLS: Math.max(...runs.map((r) => r.cls)).toFixed(3),
    TBT: `${m('tbt')}ms`,
    'TBT runs': runs.map((r) => Math.round(r.tbt)).join('/'),
    'KB total': Math.round(m('bytes') / 1024),
    'KB JS': Math.round(m('jsBytes') / 1024),
    req: m('requests'),
  })
}

console.log(`\n${mode.toUpperCase()}${mobile ? ' (Slow 4G, 4x CPU)' : ' (no throttling)'} · median of ${RUNS} runs · worst CLS`)
console.table(rows)
console.log('Good thresholds: LCP < 2500ms, CLS < 0.1, TBT < 200ms, FCP < 1800ms')
await browser.close()
