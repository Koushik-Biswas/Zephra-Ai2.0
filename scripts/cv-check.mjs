// Regression check for content-visibility: anchors, reveals, How it works progress, scroll depth, fonts.
// Usage: node scripts/cv-check.mjs   (needs `next start -p 3100`)
import puppeteer from 'puppeteer-core'
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36 ZephraQA'
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true })
const fails = []
const ok = (cond, msg) => (cond ? console.log('  ok  ', msg) : (fails.push(msg), console.log('  FAIL', msg)))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

for (const [w, h] of [[1440, 900], [1280, 720], [1024, 768], [390, 844]]) {
  console.log(`\n${w}x${h}`)
  const p = await b.newPage()
  await p.setUserAgent(UA)
  await p.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 })
  const fonts = []
  p.on('requestfinished', (r) => r.url().endsWith('.woff2') && fonts.push(r.url().split('/').pop()))
  await p.goto('http://localhost:3100/?ab=hd-ca&seg=direct', { waitUntil: 'networkidle0' })

  // 1. Fonts: no latin-ext download, rupee glyph still renders (width > 0, same line).
  ok(!fonts.some((f) => f.startsWith('ba63f6a0e436df8e')), `no Inter latin-ext download (${fonts.length} fonts)`)
  const rupee = await p.evaluate(() => {
    const el = [...document.querySelectorAll('.hv-float strong, .hv-float b, .hv-float span')].find((e) => e.textContent.includes('₹'))
    return el ? { text: el.textContent.trim(), w: el.getBoundingClientRect().width } : null
  })
  ok(rupee && rupee.w > 20, `rupee renders: ${JSON.stringify(rupee)}`)

  // 2. First-time anchor jumps (fresh load, sections still skipped) land exactly under the nav.
  const jumps = w > 960 ? ['why', 'how-it-works', 'trust', 'faq'] : ['how-it-works']
  for (const id of jumps) {
    const q = w > 960 ? '/?ab=hd-ca&seg=direct' : '/?ab=hd-ca&seg=social'
    await p.goto(`http://localhost:3100${q}`, { waitUntil: 'networkidle0' })
    await p.click(w > 960 ? `.nav a[href="#${id}"]` : `#hero-cta a[href="#${id}"]`)
    await sleep(2600)
    const r = await p.evaluate((id) => ({
      top: Math.round(document.getElementById(id).getBoundingClientRect().top),
      pad: Math.round(parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)),
    }), id)
    ok(Math.abs(r.top - r.pad) <= 6, `first jump to #${id} lands at ${r.top}px (target ${r.pad}px)`)
  }
  await p.goto('http://localhost:3100/?ab=hd-ca&seg=direct', { waitUntil: 'networkidle0' })

  // 3. Scroll the whole page like a reader; all reveals must fire.
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  let y = 0
  for (let i = 0; i < 400; i++) {
    const done = await p.evaluate((step) => {
      window.scrollBy({ top: step, behavior: 'instant' })
      return window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
    }, Math.round(h * 0.6))
    await sleep(120)
    if (done) break
  }
  await sleep(800)
  const r = await p.evaluate(() => ({
    total: document.querySelectorAll('.reveal').length,
    hidden: [...document.querySelectorAll('.reveal:not(.is-in)')].map((e) => e.className.split(' ')[0]),
    depths: (window.dataLayer || []).filter((e) => e.event === 'zx_scroll_depth').map((e) => e.depth),
    rail: document.querySelector('.hiw-rail-fill')?.style.transform,
    active: [...document.querySelectorAll('.hiw-step')].findIndex((e) => e.classList.contains('is-active')),
  }))
  ok(r.hidden.length === 0, `reveals fired ${r.total - r.hidden.length}/${r.total} ${r.hidden.slice(0, 5).join(',')}`)
  ok(r.depths.join(',') === '25,50,75,90', `scroll depth events ${r.depths.join(',')}`)

  // 4. How it works: scroll to step 4, check active step & rail.
  await p.evaluate(() => {
    const el = document.querySelectorAll('.hiw-step')[3]
    window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.45, behavior: 'instant' })
  })
  await sleep(900)
  const hiw = await p.evaluate(() => ({
    active: [...document.querySelectorAll('.hiw-step')].findIndex((e) => e.classList.contains('is-active')),
    rail: document.querySelector('.hiw-rail-fill')?.style.transform,
  }))
  ok(hiw.active === 3, `How it works active step ${hiw.active + 1} (expect 4), rail ${hiw.rail}`)
  const s = parseFloat(String(hiw.rail).match(/[\d.]+/)?.[0] ?? '0')
  ok(s > 0.3 && s < 0.85, `rail progress ${s.toFixed(2)} mid-way`)
  await p.close()
}
console.log(fails.length ? `\n${fails.length} FAILED` : '\nALL PASSED')
await b.close()
