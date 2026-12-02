// The small stills of RoarLoop's effects, all in one picture: public/site/lab/roarloop/thumbs.jpg, 17 across, in the
// order of SCENES in scenes.js. The page shows them ready-made, so opening a family of effects compiles nothing.
// Run this again whenever an effect is added, removed or moved, then bump thumbs.jpg?v= in app.css:
//   node scripts/roarloop-thumbs.cjs
// It opens the page with ?thumbs=1 (where it still draws its own stills, from the picture it starts with), opens every
// family, and packs the stills. Needs Playwright (present in the cloud sessions); no network.
const { chromium } = require('playwright')
const fs = require('fs'), path = require('path')
const ROOT = path.join(__dirname, '..', 'public', 'site')
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' }
;(async () => {
  const b = await chromium.launch()
  const c = await b.newContext({ viewport: { width: 1400, height: 900 } })
  await c.route('**/*', (route) => {
    const u = new URL(route.request().url()); if (u.hostname !== 'roarloop.test') return route.abort()
    let f = path.join(ROOT, u.pathname); if (f.endsWith('/')) f += 'index.html'
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: '' })
    route.fulfill({ status: 200, contentType: TYPES[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) })
  })
  const p = await c.newPage()
  await p.goto('https://roarloop.test/lab/roarloop/?thumbs=1'); await p.waitForTimeout(1500)
  const stills = {}, n = await p.locator('#cats button').count()
  for (let i = 0; i < n; i++) {
    await p.locator('#cats button').nth(i).click()
    await p.waitForFunction(() => [...document.querySelectorAll('.sc')].every((e) => e.style.backgroundImage.startsWith('url("data:')), null, { timeout: 180000 })
    for (const [id, url] of await p.$$eval('.sc', (els) => els.map((e) => [e.dataset.id, e.style.backgroundImage.slice(5, -2)]))) stills[id] = url
  }
  const sheet = await p.evaluate(async (stills) => {
    const ids = window.RL.SCENES.map((s) => s[0]), cols = 17, cell = 96, rows = Math.ceil(ids.length / cols)
    const cv = document.createElement('canvas'); cv.width = cols * cell; cv.height = rows * cell
    const x = cv.getContext('2d'); x.fillStyle = '#141518'; x.fillRect(0, 0, cv.width, cv.height)
    for (let k = 0; k < ids.length; k++) {
      if (!stills[ids[k]]) throw new Error('no still for ' + ids[k])
      const im = new Image(); await new Promise((ok, no) => { im.onload = ok; im.onerror = no; im.src = stills[ids[k]] })
      x.drawImage(im, (k % cols) * cell, Math.floor(k / cols) * cell, cell, cell)
    }
    return { n: ids.length, url: cv.toDataURL('image/jpeg', 0.8) }
  }, stills)
  const out = path.join(ROOT, 'lab', 'roarloop', 'thumbs.jpg')
  fs.writeFileSync(out, Buffer.from(sheet.url.split(',')[1], 'base64'))
  console.log(sheet.n, 'stills,', fs.statSync(out).size, 'bytes ->', out)
  await b.close()
})().catch((e) => { console.error(e); process.exit(1) })
