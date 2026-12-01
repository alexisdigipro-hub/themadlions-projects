// Walks every screen of the tool and collects the text a person can see.
// Run against `npx vite preview --port 4173`: LANG2=en node previz/tools/strings.cjs <out dir>
// An audio file <out dir>/click.wav, if there, also opens the music controls.
// LANG=el: prints the Greek strings (numbers as #, a lone A-D as @). LANG=en: prints whatever is still Greek.
const { chromium } = require('playwright'); const fs = require('fs')
const LANG = process.env.LANG2 || 'el', OUT = process.argv[2]
const seen = new Set()
const grab = async (p) => {
  const list = await p.evaluate(() => {
    const gk = /[Ͱ-Ͽἀ-῿]/, out = []
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (w.nextNode()) { const n = w.currentNode; if (n.parentElement && n.parentElement.closest('#promptText, script, style')) continue; const t = n.nodeValue.trim(); if (gk.test(t)) out.push(t) }
    for (const e of document.querySelectorAll('[placeholder],[aria-label],[title]')) for (const a of ['placeholder', 'aria-label', 'title']) { const v = e.getAttribute(a); if (v && gk.test(v)) out.push(v.trim()) }
    if (gk.test(document.title)) out.push(document.title)
    return out
  })
  for (const t of list) seen.add(t)
}
;(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
  const mk = async (w, h, mob, mode) => {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob, serviceWorkers: 'block', permissions: ['clipboard-read', 'clipboard-write'], acceptDownloads: true })
    const p = await ctx.newPage(); p.on('pageerror', (e) => console.error('PAGEERR', e.message))
    await p.addInitScript(([l, m]) => { localStorage.setItem('tml_previz_lang', l); if (m) localStorage.setItem('tml_previz_mode', m) }, [LANG, mode])
    await p.goto('http://localhost:4173/previz/'); await p.waitForTimeout(900); return p
  }
  const ev = (p, fn, a) => p.evaluate(fn, a)
  const sync = async (p) => { await ev(p, () => window.dispatchEvent(new Event('resize'))); await p.waitForTimeout(120); await grab(p) }
  const click = async (p, sel) => { await ev(p, (s) => { const e = document.querySelector(s); if (!e) throw new Error('no ' + s); e.click() }, sel); await p.waitForTimeout(140); await grab(p) }
  const closeM = (p) => ev(p, () => document.querySelector('#modal [data-a="modal-close"]')?.click())

  // ---------- the full interface on a computer ----------
  let p = await mk(1440, 900, false)
  await grab(p); await closeM(p)
  await ev(p, () => { previz.ui.playing = false })
  await ev(p, () => { previz.ui.sel = { kind: 'figure', id: previz.store.p.figures[0].id } }); await sync(p)
  await click(p, '[data-a="path-add"]'); await click(p, '[data-a="gait"][data-v="run"]'); await click(p, '[data-a="hold"][data-v="mic"]')
  await ev(p, () => { previz.ui.sel = { kind: 'prop', id: previz.store.p.props[0].id } }); await sync(p)
  for (const i of [0, 1, 2, 3, 4]) { await ev(p, (i) => { previz.ui.sel = { kind: 'prop', id: previz.store.p.props[i].id } }, i); await sync(p) }
  await ev(p, () => { previz.ui.sel = { kind: 'key', id: previz.store.p.keys[1].id } }); await sync(p)
  await click(p, '[data-a="kcut"][data-v="1"]'); await click(p, '[data-a="kupdate"]'); await click(p, '[data-a="goto"]')
  await ev(p, () => { previz.ui.sel = null }); await sync(p)
  await click(p, '#addKey'); await click(p, '[data-a="close"]')
  await click(p, '#presetsBtn'); for (const t of ['moves', 'cuts', 'scenes']) await click(p, `[data-a="ready-tab"][data-v="${t}"]`)
  await click(p, '[data-a="ready-scene"][data-v="chase"]'); await p.waitForTimeout(300); await grab(p)
  await click(p, '#presetsBtn'); await click(p, '[data-a="ready-tab"][data-v="cuts"]'); await click(p, '[data-a="cuts"][data-v="mv"]'); await p.waitForTimeout(200); await grab(p)
  await click(p, '#presetsBtn'); await click(p, '[data-a="ready-tab"][data-v="moves"]'); await click(p, '[data-a="preset"][data-v="orbit90"]'); await grab(p)
  await ev(p, () => previz.store.undo()); await ev(p, () => { previz.ui.playing = false })
  await click(p, '[data-a="add-prop"]'); await closeM(p)
  await click(p, '#aiBtn'); await click(p, '#aiRun'); await p.fill('#aiText', 'x'); await click(p, '#aiRun'); await closeM(p)
  await click(p, '#helpBtn'); await closeM(p)
  await click(p, '#shotPill')
  if (fs.existsSync(`${OUT}/click.wav`)) { await p.setInputFiles('#audioIn', `${OUT}/click.wav`); await p.waitForTimeout(1500); await grab(p); await click(p, '[data-a="beat-cuts"]'); await p.waitForTimeout(200); await grab(p); await click(p, '#shotPill'); await click(p, '[data-a="music-off"]') }
  await click(p, '[data-a="marks"][data-v="1"]'); await click(p, '[data-a="share"]'); await p.waitForTimeout(200); await grab(p)
  await ev(p, () => previz.store.commit((x) => { x.shot.duration = 20 }))
  await click(p, '#promptBtn'); await click(p, '[data-a="p-short"][data-v="1"]'); await click(p, '[data-a="p-short"][data-v="0"]'); await click(p, '#refs summary'); await click(p, '[data-a="p-shot"][data-v="1"]'); await click(p, '[data-a="p-shot"][data-v="all"]')
  await click(p, '[data-a="copy"]'); await p.waitForTimeout(200); await grab(p)
  await click(p, '[data-a="approve"]'); await click(p, '[data-a="approve-copy"]'); await p.waitForTimeout(200); await grab(p)
  await ev(p, () => previz.store.commit((x) => { x.shot.duration = 4; for (const k of x.keys) k.t = k.t / 5 }))
  await click(p, '#exportBtn'); for (const v of ['depth', 'pose', 'beauty']) await click(p, `[data-a="ex-pass"][data-v="${v}"]`)
  await click(p, '[data-a="ex-target"][data-v="1"]'); await click(p, '[data-a="ex-target"][data-v="all"]')
  await click(p, '[data-a="ex-video"]'); await p.waitForTimeout(400); await grab(p); await p.waitForSelector('#modal video.preview, #modal .big', { timeout: 240000 }); await grab(p)
  await click(p, '#modal [data-a="export"]'); await click(p, '[data-a="ex-each"]'); await p.waitForTimeout(600); await grab(p); await p.waitForSelector('#modal video.preview, #modal .big', { timeout: 240000 }); await grab(p); await closeM(p)
  // a warning-rich prompt: a camera through a wall, fast, with a walker
  await ev(p, () => previz.store.commit((x) => { x.keys = [{ id: 'a', t: 0, pos: [0, 1.5, 6], target: [0, 1.4, 0], roll: 0, lens: 35, ease: 'linear' }, { id: 'b', t: 1, pos: [0, 1.5, -9], target: [3, 1.4, -12], roll: 0, lens: 35, ease: 'linear' }, { id: 'c', t: 1.6, pos: [0, 1.5, -9], target: [3, 1.4, -12], roll: 0, lens: 35, ease: 'linear', cut: true }, { id: 'd', t: 2.2, pos: [0.1, 1.5, -9], target: [3, 1.4, -12], roll: 0, lens: 35, ease: 'linear', cut: true }]; x.shot.duration = 20; x.props.push({ id: 'w', kind: 'wall', x: 0, z: 2, rot: 0 }, { id: 'c2', kind: 'column', x: 0, z: -4, rot: 0 }); x.figures[0].path = { x: 4, z: 4, t0: 0, t1: 1 } }))
  await click(p, '#promptBtn'); await closeM(p)
  // a scene from a link
  await p.goto('http://localhost:4173/previz/#ai=' + Buffer.from(JSON.stringify({ duration: 6, figures: [{ label: 'A', x: 0, z: 0, facing: 0, pose: 'stand' }], camera: [{ t: 0, around: 'A', azimuth: 0, size: 'full', height: 1.5, lens: 35 }], notes: 'x' })).toString('base64url')); await p.waitForTimeout(800); await grab(p)
  await p.goto('http://localhost:4173/previz/#p=broken'); await p.waitForTimeout(600); await grab(p)

  // ---------- the simple interface on a phone ----------
  p = await mk(390, 844, true)
  await grab(p)
  await ev(p, () => { DeviceOrientationEvent.requestPermission = async () => 'granted'; let a = 0; setInterval(() => window.dispatchEvent(new DeviceOrientationEvent('deviceorientation', { alpha: (a -= 0.4), beta: 88, gamma: 0 })), 30) })
  await ev(p, () => { previz.ui.playing = false; previz.ui.sel = { kind: 'figure', id: previz.store.p.figures[0].id } }); await sync(p)
  await click(p, '[data-s="walk"]'); await click(p, '[data-s="gait"][data-v="run"]'); await click(p, '[data-s="nowalk"]')
  await ev(p, () => { previz.ui.sel = { kind: 'prop', id: previz.store.p.props[2].id } }); await sync(p)
  await ev(p, () => { previz.ui.sel = null }); await sync(p)
  await click(p, '#sMenu'); await closeM(p)
  await click(p, '[data-s="step"][data-v="2"]'); await click(p, '[data-s="move"][data-v="punch"]'); await click(p, '[data-s="step"][data-v="3"]')
  await click(p, '[data-s="copy"]'); await p.waitForTimeout(150); await grab(p)
  await click(p, '[data-s="step"][data-v="1"]'); await click(p, '[data-s="scenes"]'); await click(p, '[data-a="ready-scene"][data-v="walktalk"]'); await click(p, '[data-s="step"][data-v="2"]'); await click(p, '[data-s="step"][data-v="3"]')
  await click(p, '[data-s="step"][data-v="2"]'); await click(p, '[data-s="live"]'); await p.waitForTimeout(500); await grab(p); await click(p, '#liveRec'); await p.waitForTimeout(700); await grab(p); await click(p, '#liveRec'); await p.waitForTimeout(300); await grab(p)
  await ev(p, () => previz.store.commit((x) => { x.figures = []; x.keys = [] })); await click(p, '[data-s="step"][data-v="1"]'); await click(p, '[data-s="step"][data-v="2"]'); await click(p, '[data-s="move"][data-v="dollyIn"]')
  // the full interface on a phone
  p = await mk(390, 844, true, 'full'); await grab(p); await closeM(p)
  await click(p, '#lensBtn'); await click(p, '[data-a="live"]'); await p.waitForTimeout(2200); await grab(p)
  await b.close()
  const norm = (t) => t.replace(/\d+(?:[.,]\d+)?/g, '#').replace(/(^|[\s(])([A-D])(?=$|[\s:,.·)])/g, '$1@')
  const keys = [...new Set([...seen].map(norm))].sort()
  fs.writeFileSync(`${OUT}/strings-${LANG}.json`, JSON.stringify(keys, null, 1))
  console.log(LANG, keys.length, 'strings')
})()
