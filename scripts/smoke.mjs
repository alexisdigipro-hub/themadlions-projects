/* The check before every change goes live (22 Dec 2026, as RoarMe's): the built hub is opened in Chromium, signed in as
   a made-up person over a made-up database (every Supabase call is answered here, nothing reaches the real one), and
     1. every page is opened on a phone and on a computer: an error, an empty page or something wider than the screen stops it;
     2. saving is tried where it once lost work: a colleague changed the same project while this device slept, no signal,
        the page closed at once after a change, two changes in a row, a row the person may not change.
   node scripts/smoke.mjs [dir=dist] */
import http from 'http'
import fs from 'fs'
import path from 'path'
import { createRequire } from 'module'
const req = createRequire(import.meta.url)
let pw
try { pw = req('playwright') } catch { pw = createRequire('/opt/node22/lib/node_modules/')('playwright') }

const DIR = path.resolve(process.argv[2] || 'dist')
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' }
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(new URL(q.url, 'http://x').pathname)
  if (p.endsWith('/')) p += 'index.html'
  const f = path.join(DIR, p)
  if (!f.startsWith(DIR) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end('') }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' })
  fs.createReadStream(f).pipe(r)
})
await new Promise((ok) => server.listen(0, '127.0.0.1', ok))
const BASE = `http://127.0.0.1:${server.address().port}/`

const ME = '11111111-1111-4111-8111-111111111111', WS = '22222222-2222-4222-8222-222222222222'
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url')
const user = { id: ME, aud: 'authenticated', role: 'authenticated', email: 'nina@example.com', user_metadata: { name: 'Nina Rossi' }, app_metadata: {} }
const session = { access_token: `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: ME, exp: 4102444800, role: 'authenticated' })}.x`, refresh_token: 'r', token_type: 'bearer', expires_in: 999999, expires_at: 4102444800, user }
const member = { workspace_id: WS, user_id: ME, name: 'Nina Rossi', email: user.email, role: 'admin', permissions: {}, project_access: 'all', active: true, profile: { lastSeen: new Date().toISOString() } }
const line = (id, name, more = {}) => ({ id, category: 'Camera Operator', description: name, qty: 1, unit: 'flat', rate: 0, estimate: 100, vatPct: '', actual: '', vendor: '', memberId: '', contactId: '', locationId: '', date: '', notes: '', kind: 'other', ...more })
const project = () => ({ id: 'p1', title: 'Night Drive', artist: 'Mira Vale', category: 'Music Video', status: 'Production', color: '#C8503F', startDate: '2026-12-26', contacts: [], locations: [], scenes: [], shootingDays: [], shots: [], tasks: [], gear: [], vendors: [], script: { text: '' }, music: { tracks: [], sections: [] }, post: { cuts: [], deliverables: [] }, scriptVersions: [], hiddenTabs: [], notes: '', budget: { ordered: true, contingencyPct: 10, currency: 'EUR', cap: '', lines: ['Anna', 'Bill', 'Cleo', 'Dora'].map((n, i) => line(`l${i}`, n)) }, updatedAt: '2026-12-01T00:00:00Z' })

const fails = []
const ok = (name, good, more = '') => { console.log(`${good ? '  ok  ' : ' FAIL '} ${name}${good ? '' : `  ${more}`}`); if (!good) fails.push(name) }
const browser = await pw.chromium.launch()

// a small Postgres that knows only what the hub asks for
let clock = Date.parse('2026-12-20T10:00:00Z')
const stamp = () => new Date((clock += 1000)).toISOString().replace('Z', '000+00:00')
// what supabase/budget_privacy.sql and project_trash.sql do, as far as the app can tell
const bare = (d) => ({ ...d, budget: { currency: 'EUR', lines: (d.budget?.lines || []).map(({ id, vendor, kind, description, category }) => ({ id, vendor, kind, description, category, priced: true })) } })
function dbFunctions(db) {
  const { t, put } = db, bin = db.bin = []
  return {
    project_docs: (b) => [...t.projects.values()].filter((r) => !b.p_ids || b.p_ids.includes(r.id)).map((r) => ({ ...r, data: bare(r.data) })),
    project_save: (b) => { const old = t.projects.get(b.p_id); if (old && old.updated_at !== b.p_ver) return null; put('projects', { id: b.p_id, data: { ...b.p_data, budget: old?.data.budget } }); db.writes++; return t.projects.get(b.p_id).updated_at },
    project_trash_put: (b) => { const r = t.projects.get(b.p_id); bin.push({ id: 'b1', title: r.data.title, deleted_at: new Date().toISOString(), deleted_name: 'Nina Rossi', r, ev: b.p_events.map((id) => t.events.get(id)) }); t.projects.delete(r.id); b.p_events.forEach((id) => t.events.delete(id)); return 'b1' },
    project_trash_back: () => { const x = bin.pop(); put('projects', x.r); x.ev.forEach((e) => put('events', e)); return x.r.id },
  }
}
async function world({ phone = false, who = {}, sql = false } = {}) {
  const t = { address_book: new Map(), projects: new Map(), events: new Map(), library: new Map(), finance: new Map(), notices: new Map(), worklog: new Map(), workspaces: new Map([[WS, { id: WS, name: 'THEMADLIONS', subtitle: 'Projects', settings: { look: {} }, created_at: '2026-01-01' }]]) }
  const put = (table, r) => t[table].set(r.id, { workspace_id: WS, ...r, updated_at: stamp() })
  put('projects', { id: 'p1', data: project() })
  put('events', { id: 'e1', data: { type: 'shoot', title: 'Shoot', date: '2026-12-26', projectId: 'p1' } })
  put('library', { id: 'c1', kind: 'contact', data: { kind: 'crew', name: 'Leo Martin', role: 'Gaffer', dept: 'Lighting' } })
  // the team is in the library already: the app adds whoever is missing by itself, a write the saving tests must not meet
  put('library', { id: 'c0', kind: 'contact', data: { kind: 'crew', name: 'Nina Rossi', email: 'nina@example.com', phone: '', dept: 'Production', role: '', memberId: ME, tags: [] } })
  put('finance', { id: 'f1', kind: 'tx', data: { type: 'income', amount: 1200, date: '2026-12-02', category: 'Other' } })
  const db = { t, put, net: true, deny: false, writes: 0, race: null, errors: [], p: () => t.projects.get('p1').data }
  const fns = sql ? dbFunctions(db) : {}
  const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: phone, hasTouch: phone, colorScheme: 'dark' })
  await ctx.addInitScript((s) => { try { localStorage.setItem('sb-naibamqexcqnqhbbqafa-auth-token', s) } catch { /* the blank page */ } }, JSON.stringify(session))
  await ctx.route((u) => !u.href.startsWith(BASE), async (route) => {
    const q = route.request(), u = new URL(q.url()), m = q.method()
    const head = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
    const json = (o, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: head, body: JSON.stringify(o) })
    if (!u.hostname.endsWith('supabase.co') || !db.net) return route.abort()
    if (m === 'OPTIONS') return json({})
    if (u.pathname.startsWith('/auth/v1/user')) return json(user)
    if (u.pathname.startsWith('/auth/')) return json(session)
    if (u.pathname.endsWith('/rpc/bootstrap')) return json({ ...member, ...who })
    if (u.pathname.endsWith('/rpc/team_members')) return json([{ ...member, ...who }, ...(db.team || [])])
    const fn = u.pathname.split('/rpc/')[1]
    if (fns[fn]) return json(Number(u.searchParams.get('offset') || 0) > 0 ? [] : fns[fn](q.postDataJSON() || {}))
    if (u.pathname.endsWith('/address_book') && m === 'GET') { const off = Number(u.searchParams.get('offset') || 0); return json([...t.address_book.values()].slice(off, off + 1000)) }
    if (u.pathname.endsWith('/address_book') && m === 'POST') { [q.postDataJSON()].flat().forEach((r) => put('address_book', r)); return json([], 201) }
    if (fn?.startsWith('project_')) return json({ code: 'PGRST202', message: 'Could not find the function' }, 404)
    if (sql && u.pathname.endsWith('/project_trash')) return json(db.bin.map(({ r, ev, ...x }) => x)) // eslint-disable-line no-unused-vars
    if (sql && u.pathname.endsWith('/project_pulse')) return json([...t.projects.values()].map((r) => ({ id: r.id, updated_at: r.updated_at })))
    // with the file run, the table is shut to someone without Budget
    if (sql && who.role === 'member' && u.pathname.endsWith('/projects')) return json([])
    if (u.pathname.includes('/rpc/') || u.pathname.includes('/functions/')) return json(null)
    const name = u.pathname.split('/').pop(), table = t[name]
    if (!table) { if (name === 'activity' && m === 'POST' && q.postDataJSON()?.action === 'error') db.errors.push(q.postDataJSON()); return json([]) }
    const eq = (k) => (u.searchParams.get(k) || '').replace(/^eq\./, '')
    const wanted = u.searchParams.get('id')
    const one = (q.headers().accept || '').includes('vnd.pgrst.object')
    let rows = [...table.values()]
    if (wanted?.startsWith('eq.')) rows = rows.filter((r) => r.id === eq('id'))
    else if (wanted?.startsWith('in.')) rows = rows.filter((r) => wanted.slice(4, -1).replace(/"/g, '').split(',').includes(r.id))
    if (m === 'GET') { if (Number(u.searchParams.get('offset') || 0) > 0) rows = []; return json(one ? rows[0] || null : rows) }
    if (m === 'DELETE') { rows.forEach((r) => table.delete(r.id)); db.writes++; return json([]) }
    const body = q.postDataJSON()
    if (m === 'POST') { if (table.has(body.id)) return json({ code: '23505', message: 'duplicate' }, 409); if (db.deny) return json({ code: '42501', message: 'row-level security' }, 403); put(name, body); db.writes++; return json([{ updated_at: table.get(body.id).updated_at }], 201) }
    if (db.race) { const f = db.race; db.race = null; f() } // someone saves between the read and the write
    if (db.deny) return json([])
    const v = eq('updated_at')
    const hit = [...table.values()].filter((r) => r.id === eq('id') && (!v || r.updated_at === v))
    hit.forEach((r) => put(name, { ...r, ...body }))
    if (hit.length) db.writes++
    return json(hit.map((r) => ({ id: r.id, updated_at: table.get(r.id).updated_at })))
  })
  const pg = await ctx.newPage()
  db.page = []
  pg.on('pageerror', (e) => db.page.push(e.message))
  pg.on('console', (m) => { if (process.env.SHOW && m.type() !== 'log') console.log('      ', m.text().slice(0, 200)) })
  return { db, pg, ctx }
}
// eight tests at a time: all of them at once were too much for GitHub's machine, and one or another ran out of time (24 Dec 2026)
let free = 8
const queue = []
const turn = async (fn) => { if (free > 0) free--; else await new Promise((go) => queue.push(go)); try { return await fn() } finally { if (queue.length) queue.shift()(); else free++ } }
const until = async (fn, ms = 9000) => { const end = Date.now() + ms; for (;;) { if (await fn()) return true; if (Date.now() > end) return false; await new Promise((r) => setTimeout(r, 100)) } }
const edit = (s) => [s.budget.lines.map((l) => l.description).join()]

async function saving() {
  const start = async () => { const w = await world(); await w.pg.goto(`${BASE}#/p/p1/budget`); await w.pg.waitForSelector('.budget-table tbody tr .b-name', { timeout: 20000 }); await w.pg.waitForTimeout(1500)
    w.names = () => w.pg.$$eval('.budget-table tbody tr .b-name', (e) => e.map((x) => (x.textContent.match(/Anna|Bill|Cleo|Dora|Nina|Leo/) || ['?'])[0]).join())
    // the first line dragged down one place: a change to the project
    w.drag = async () => { const r = await w.pg.$$('.budget-table tbody tr'); const a = await (await r[0].$('.b-name')).boundingBox(), h = (await r[0].boundingBox()).height; await w.pg.mouse.move(a.x + 20, a.y + 8); await w.pg.mouse.down(); await w.pg.mouse.move(a.x + 20, a.y + 8 + h * 1.7, { steps: 8 }); await w.pg.mouse.up() }
    w.order = () => edit(w.db.p())[0]
    return w }
  const tests = {
    // 24 Dec 2026: an iPhone closed the page here, every tile moving at once and the list held twice
    async 'Active, Delivered, All on a phone'() {
      const w = await world({ phone: true })
      for (let i = 0; i < 120; i++) w.db.put('projects', { id: `d${i}`, data: { ...project(), id: `d${i}`, title: `Old ${i}`, status: 'Delivered' } })
      await w.pg.goto(BASE); await w.pg.waitForSelector('.ptile', { timeout: 20000 }); await w.pg.waitForTimeout(800)
      const tiles = () => w.pg.locator('.ptile').count()
      let moving = 0
      for (const n of ['All', 'Delivered', 'Active', 'All']) {
        await w.pg.locator('.home-status button', { hasText: n }).click()
        for (let i = 0; i < 6; i++) { moving = Math.max(moving, await w.pg.evaluate(() => document.getAnimations().length)); await w.pg.waitForTimeout(60) }
      }
      const first = await tiles()
      const all = await until(async () => { await w.pg.evaluate(() => window.scrollBy(0, 3000)); return await tiles() === 121 })
      ok('the project list on a phone comes a little at a time, all of it', first <= 48 && moving < 80 && all, `${first} at first, ${moving} moving, whole: ${all}`); return w },
    async 'a change is saved'() {
      const w = await start(); await w.drag()
      ok('a change reaches the server', await until(() => w.order() === 'Bill,Anna,Cleo,Dora'), w.order()); return w },
    async 'colleague while asleep'() {
      const w = await start()
      const d = w.db.p(); w.db.put('projects', { id: 'p1', data: { ...d, notes: 'Nina wrote this', budget: { ...d.budget, lines: [...d.budget.lines, line('l9', 'Nina')] } } })
      await w.drag()
      ok('what a colleague saved meanwhile stays', await until(() => w.order() === 'Bill,Anna,Cleo,Dora,Nina' && w.db.p().notes === 'Nina wrote this'), `${w.order()} | ${w.db.p().notes}`)
      ok('and shows here', await until(async () => (await w.names()) === 'Bill,Anna,Cleo,Dora,Nina'), await w.names()); return w },
    async 'waking up'() {
      const w = await start()
      const d = w.db.p(); w.db.put('projects', { id: 'p1', data: { ...d, budget: { ...d.budget, lines: [...d.budget.lines, line('l9', 'Nina')] } } })
      await w.pg.evaluate(() => window.dispatchEvent(new Event('online')))
      ok('coming back shows what changed, with no reload', await until(async () => (await w.names()) === 'Anna,Bill,Cleo,Dora,Nina'), await w.names())
      ok('and writes nothing', w.db.writes === 0, String(w.db.writes)); return w },
    async 'no signal'() {
      const w = await start(); w.db.net = false; await w.drag()
      ok('no signal: it says so', await until(() => w.pg.$('.save-pill'), 12000))
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/pill.png` })
      w.db.net = true
      ok('the signal is back: saved by itself', await until(() => w.order() === 'Bill,Anna,Cleo,Dora', 16000), w.order())
      ok('and the notice goes', await until(async () => !(await w.pg.$('.save-pill')))); return w },
    async 'no signal, then closed'() {
      const w = await start(); w.db.net = false; await w.drag(); await w.pg.waitForTimeout(2500)
      await w.pg.goto('about:blank'); w.db.net = true
      const d = w.db.p(); w.db.put('projects', { id: 'p1', data: { ...d, notes: 'later' } })
      await w.pg.goto(`${BASE}#/p/p1/budget`)
      ok('closed with no signal: saved at the next opening', await until(() => w.order() === 'Bill,Anna,Cleo,Dora' && w.db.p().notes === 'later', 15000), w.order()); return w },
    async 'closed at once'() {
      const w = await start(); await w.drag(); await w.pg.waitForTimeout(120); await w.pg.reload()
      ok('refreshed right after a change: not lost', await until(() => w.order() === 'Bill,Anna,Cleo,Dora', 15000), w.order())
      ok('and it shows', await until(async () => (await w.names()) === 'Bill,Anna,Cleo,Dora'), await w.names()); return w },
    async 'same second'() {
      const w = await start()
      w.db.race = () => { const d = w.db.p(); w.db.put('projects', { id: 'p1', data: { ...d, notes: 'same second' } }) }
      await w.drag()
      ok('two people in the same second: both stay', await until(() => w.order() === 'Bill,Anna,Cleo,Dora' && w.db.p().notes === 'same second'), `${w.order()} | ${w.db.p().notes}`); return w },
    async 'two in a row'() {
      const w = await start(); await w.drag(); await w.pg.waitForTimeout(720); await w.drag(); 
      const end = await w.names()
      ok('two changes in a row: the last order holds', await until(() => w.order() === end) && await until(async () => (await w.names()) === end), `${w.order()} / ${end}`); return w },
    async 'not allowed'() {
      const w = await start(); w.db.deny = true; await w.drag()
      ok('no right to change it: it goes back as it was', await until(async () => (await w.names()) === 'Anna,Bill,Cleo,Dora' && !(await w.pg.$('.save-pill'))), await w.names()); return w },
    async 'a page that falls over'() {
      const w = await start(); const d = w.db.p()
      w.db.put('projects', { id: 'p1', data: { ...d, contacts: { broken: true } } })
      await w.pg.goto(BASE + '#/'); await w.pg.waitForTimeout(400); await w.pg.goto(BASE + '#/p/p1'); await w.pg.reload()
      ok('a page that falls over says so, the menu stays', await until(async () => !!(await w.pg.$('.page-fail')) && !!(await w.pg.$('.sidenav'))))
      ok('and the error is written down', await until(() => w.db.errors.length > 0), JSON.stringify(w.db.errors[0] || ''))
      if (process.env.SHOTS) { await w.pg.screenshot({ path: `${process.env.SHOTS}/fail.png` }); console.log(w.db.errors[0]?.detail) }
      w.db.page.length = 0; return w },
    async 'deleted elsewhere'() {
      const w = await start(); w.db.t.projects.delete('p1'); await w.drag(); await w.pg.waitForTimeout(2500)
      ok('a project deleted by a colleague does not come back', !w.db.t.projects.has('p1')); return w },
  }
  await Promise.all(Object.entries(tests).filter(([n]) => !process.env.ONLY || n.includes(process.env.ONLY)).map(async ([name, fn]) => { try { const w = await turn(fn); if (w.db.page.length) ok(`${name}: no error on the page`, false, w.db.page[0]); await w.ctx.close() } catch (e) { ok(name, false, String(e.message).split('\n')[0]) } }))
}

/* the budget's amounts for someone without Budget, and the trash; each with its database file run and without it */
async function guarded() {
  const who = { role: 'member', permissions: { projects: 'edit', tasks: 'edit', budget: 'none' } }
  const open = async (o, hash = '#/p/p1') => { const w = await world(o); await w.pg.goto(BASE + hash); await w.pg.waitForSelector('.content', { timeout: 20000 }); await w.pg.waitForTimeout(1500); return w }
  const tick = async (w) => { // a change of the project by its own page: a task ticked
    await w.pg.evaluate(() => { window.location.hash = '#/tasks' }); await w.pg.waitForTimeout(900)
    await w.pg.locator('.rem-check').first().click()
  }
  const task = { id: 'k1', title: 'Call the venue', status: 'todo', assigneeId: ME, assignee: 'Nina Rossi' }
  const tests = {
    // + Add > Roardino in a project (24 Dec): made from the project, saved as the window closes, shown there and in the Outbox
    // (the phone after the computer, not beside it: each holds two frames of the ordino maker, and the check's machine is small)
    async 'roardino from a project'() { for (const phone of [false, true]) {
      const on = phone ? 'phone' : 'computer', w = await world({ phone }), rows = new Map(), shot = async (n) => { if (process.env.SHOTS) { await w.pg.waitForTimeout(700); await w.pg.screenshot({ path: `${process.env.SHOTS}/roardino-${n}-${on}.png` }) } }
      let down = false
      const head = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
      await w.ctx.route((u) => /\/rest\/v1\/(roardino_ordinos|members)$/.test(u.pathname), async (route) => {
        const q = route.request(), u = new URL(q.url()), m = q.method(), json = (o, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: head, body: JSON.stringify(o) })
        if (m === 'OPTIONS') return json({})
        if (u.pathname.endsWith('/members')) return json([member])
        const id = (u.searchParams.get('id') || '').replace('eq.', '')
        if (m === 'POST') { const r = { id: `o${rows.size + 1}`, token: null, opens: 0, published_at: null, updated_at: new Date().toISOString(), ...q.postDataJSON() }; rows.set(r.id, r); return json(r, 201) }
        if (m === 'PATCH') { await new Promise((r) => setTimeout(r, 300)); if (down) return json({ message: 'no' }, 500); rows.set(id, { ...rows.get(id), ...q.postDataJSON() }); return json([]) }
        const p = (u.searchParams.get('project_id') || '').replace('eq.', '')
        return json([...rows.values()].filter((r) => (!id || r.id === id) && (!p || r.project_id === p)).map((r) => ({ ...r, day: r.data.day, project: r.data.project, place: r.data.loc?.name })))
      })
      // the Outbox's own Roardino opened first, so it holds a list from before
      await w.pg.goto(BASE + '#/share?tab=roardino'); await w.pg.waitForSelector('.roardino-frame.on', { timeout: 20000 })
      await w.pg.evaluate(() => { window.location.hash = '#/p/p1' }); await w.pg.waitForSelector('.ov-add', { timeout: 20000 }); await w.pg.waitForTimeout(800)
      const add = async (name) => { await w.pg.locator('.ov-add').click(); await shot(name.replace(' ', '-').toLowerCase()); await w.pg.locator('.ov-menu-add').getByRole('button', { name, exact: true }).click() }
      const frame = w.pg.frameLocator('.roardino-win iframe'), title = frame.locator('.editor input.input').first()
      await add('Add Roardino'); await title.waitFor({ timeout: 15000 })
      const o = rows.get('o1')
      ok(`roardino, ${on}: made from the project`, rows.size === 1 && o.project_id === 'p1' && o.data.project.title === 'Night Drive' && o.data.day.date === '2026-12-26', JSON.stringify(o?.data?.project))
      await shot('editor')
      const field = frame.locator('.editor input[type=time]').first(), close = () => w.pg.locator('.roardino-win .modal-head button').last().click()
      down = true; await field.fill('07:30'); await close(); await w.pg.waitForTimeout(1200)
      ok(`roardino, ${on}: not saved, so it stays open`, await w.pg.locator('.roardino-win').count() === 1)
      down = false; await field.fill('08:15'); await close()
      ok(`roardino, ${on}: closed at once, what was typed is saved`, await until(async () => !(await w.pg.locator('.roardino-win').count())) && JSON.stringify(rows.get('o1').data).includes('08:15'))
      ok(`roardino, ${on}: it shows in the project`, await until(async () => (await w.pg.locator('.ordino-btn').count()) === 1)); await shot('project')
      await add('Roardino'); await frame.locator('.otile').first().waitFor({ timeout: 15000 })
      ok(`roardino, ${on}: the second time opens it, no copy`, rows.size === 1); await shot('again'); await close()
      await until(async () => !(await w.pg.locator('.roardino-win').count()))
      await w.pg.evaluate(() => { window.location.hash = '#/share' })
      ok(`roardino, ${on}: it is in the Outbox's Everything`, await until(async () => (await w.pg.locator('.deliv-row', { hasText: 'Night Drive' }).count()) === 1)); await shot('outbox')
      await w.pg.locator('.deliv-row').getByRole('button', { name: 'Edit' }).click(); await title.waitFor({ timeout: 15000 }); await close()
      await until(async () => !(await w.pg.locator('.roardino-win').count()))
      await w.pg.evaluate(() => { window.location.hash = '#/share?tab=roardino' })
      await w.pg.waitForSelector('.roardino-page:not(.in-modal) iframe', { timeout: 15000 })
      ok(`roardino, ${on}: and in its Roardino tab, with no reload`, await until(async () => (await w.pg.frameLocator('.roardino-page:not(.in-modal) iframe').locator('.otile, .orow').count()) === 1)); await shot('tab')
      if (phone) return w
      if (w.db.page.length) ok(`roardino, ${on}: no error`, false, w.db.page[0])
      await w.ctx.close()
    } },
    async 'no Budget, file run'() {
      const w = await world({ who, sql: true }); const d = w.db.p(); w.db.put('projects', { id: 'p1', data: { ...d, tasks: [task] } })
      const sent = []; w.pg.on('response', async (r) => { if (r.url().includes('project')) sent.push(await r.text().catch(() => '')) })
      await w.pg.goto(BASE + '#/p/p1'); await w.pg.waitForSelector('.content', { timeout: 20000 }); await w.pg.waitForTimeout(1500)
      ok('no Budget: the project opens', (await w.pg.innerText('.content')).includes('Night Drive'))
      const had = JSON.stringify(w.db.p().budget)
      await tick(w)
      ok('no Budget: a change is saved', await until(() => w.db.p().tasks[0].status === 'done'), JSON.stringify(w.db.p().tasks))
      ok('no Budget: the budget stays as it was', JSON.stringify(w.db.p().budget) === had)
      ok('no Budget: no amount was sent', sent.length > 0 && !/"estimate"|"cap"/.test(sent.join('')))
      return w },
    async 'no Budget, file not run'() {
      const w = await world({ who }); const d = w.db.p(); w.db.put('projects', { id: 'p1', data: { ...d, tasks: [task] } })
      await w.pg.goto(BASE + '#/p/p1'); await w.pg.waitForSelector('.content', { timeout: 20000 }); await w.pg.waitForTimeout(1500)
      await tick(w)
      ok('no Budget, before the file: opens and saves as before', await until(() => w.db.p().tasks[0].status === 'done')); return w },
    async 'trash'() {
      const w = await open({ sql: true }, '#/')
      const del = async () => { await w.pg.locator('.ptile').first().hover(); const b = w.pg.locator('.ptile .pt-del').first(); await b.click(); await b.click() }
      await del()
      ok('a deleted project is in the trash', await until(() => w.db.bin.length === 1 && !w.db.t.projects.size && !w.db.t.events.has('e1')))
      await w.pg.evaluate(() => { window.location.hash = '#/settings' }); await w.pg.waitForTimeout(500)
      await w.pg.getByRole('button', { name: 'Data', exact: true }).first().click()
      await w.pg.getByRole('button', { name: 'Restore', exact: true }).click({ timeout: 8000 })
      ok('and comes back with its day in the calendar', await until(() => w.db.t.projects.has('p1') && w.db.t.events.has('e1')))
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/trash.png` })
      return w },
    async 'a fee they say is paid'() {
      const w = await world(); const d = w.db.p()
      const L = [line('l1', 'Said', { memberId: ME, vendor: 'Nina Rossi' }), line('l2', 'Owed', { memberId: ME, vendor: 'Nina Rossi' }), line('l3', 'Done', { payments: [{ txId: 'x3', date: '2026-12-20', amount: 100, method: 'Bank' }], actual: 100 })]
      w.db.put('projects', { id: 'p1', data: { ...d, budget: { ...d.budget, lines: L } } })
      const job = (id, l, more) => w.db.put('worklog', { id, user_id: ME, data: { budgetLineId: l, projectId: 'p1', date: '2026-12-19', client: 'Mira Vale', description: l, amount: 100, method: 'Cash', notes: '', ...more } })
      job('w1', 'l1', { status: 'paid', paidDate: '2026-12-19' }); job('w2', 'l2', { status: 'pending', paidDate: '' })
      // a payment of the second line that came loose from it
      w.db.put('finance', { id: 'f2', kind: 'tx', data: { type: 'expense', status: 'paid', net: 100, vatPct: 0, date: '2026-12-10', paidOn: '2026-12-10', method: 'Cash', category: 'Other', description: 'Owed', party: 'Nina Rossi', projectId: 'p1', budgetLineId: 'l2' } })
      await w.pg.goto(BASE + '#/p/p1/budget'); await w.pg.waitForSelector('.budget-table tbody tr .b-name', { timeout: 20000 }); await w.pg.waitForTimeout(1500)
      const rows = () => w.pg.$$eval('.budget-table tbody tr', (r) => r.map((x) => `${x.querySelector('.b-pay')?.textContent || '-'}/${x.querySelector('.b-wait') ? 'wait' : x.querySelector('.b-ok') ? 'tick' : 'none'}`).join())
      ok('says paid: Confirm. Owed: Pay. Paid: the green tick', await rows() === 'Confirm/wait,Pay/none,-/tick', await rows())
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/claim.png` })
      await w.pg.locator('.b-pay').first().click(); await w.pg.waitForTimeout(400)
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/confirm.png` })
      await w.pg.getByRole('button', { name: 'Confirm', exact: true }).last().evaluate((b) => { b.click(); b.click() }) // a double tap
      const tx = () => [...w.db.t.finance.values()].filter((r) => r.data?.budgetLineId === 'l1')
      ok('confirmed: in Finance with their day and way', await until(() => tx().length > 0 && tx()[0].data.paidOn === '2026-12-19' && tx()[0].data.method === 'Cash'), JSON.stringify(tx()[0]?.data || ''))
      await w.pg.waitForTimeout(1500)
      ok('and only once, even with a double tap', tx().length === 1 && w.db.p().budget.lines[0].payments.length === 1, `${tx().length}`)
      ok('then it has the green tick', await rows() === '-/tick,Pay/none,-/tick', await rows())
      await w.pg.locator('.b-pay').first().click(); await w.pg.getByRole('button', { name: 'Record payment', exact: true }).click()
      ok('a payment already in Finance is tied to its line, not written twice', await until(() => w.db.p().budget.lines[1].payments?.[0]?.txId === 'f2') && [...w.db.t.finance.values()].filter((r) => r.data?.budgetLineId === 'l2').length === 1, JSON.stringify(w.db.p().budget.lines[1].payments || '')); return w },
    async 'an invoice to many'() {
      const w = await world(); let sent = null
      w.db.put('finance', { id: 'i1', kind: 'invoice', data: { number: '100', date: '2026-12-01', status: 'sent', currency: 'EUR', vatPct: 24, recipient: { name: 'North Records' }, lines: [{ id: 'a', description: 'Video', qty: 1, price: 1000 }] } })
      w.pg.on('request', (r) => { if (r.method() === 'POST' && r.url().endsWith('/send-email')) sent = r.postDataJSON() })
      await w.pg.goto(BASE + '#/invoices'); await w.pg.getByRole('button', { name: 'Email', exact: true }).first().click({ timeout: 20000 })
      await w.pg.getByLabel('To 1', { exact: true }).click()
      await w.pg.keyboard.type('one@north.gr, two@north.gr '); await w.pg.waitForTimeout(150); await w.pg.keyboard.insertText('Vas Three <three@north.gr>; four@north.gr'); await w.pg.waitForTimeout(150)
      if (process.env.SHOTS) { await w.pg.screenshot({ path: `${process.env.SHOTS}/mail.png` }); await w.pg.setViewportSize({ width: 390, height: 844 }); await w.pg.waitForTimeout(500); await w.pg.screenshot({ path: `${process.env.SHOTS}/mail-phone.png` }); await w.pg.setViewportSize({ width: 1440, height: 900 }); await w.pg.waitForTimeout(400) }
      ok('each address taken has its tick', await w.pg.locator('.mf-cc').first().locator('.mf-addr.ok').count() === 4)
      ok('and each is seen whole', await w.pg.$$eval('.mf-cc', (b) => b.every((x) => { const r = x.getBoundingClientRect(); return [...x.querySelectorAll('input, button')].every((i) => { const q = i.getBoundingClientRect(), a = i.closest('.mf-addr')?.getBoundingClientRect() || r; return q.top >= r.top - 1 && q.bottom <= r.bottom + 1 && q.right <= a.right + 1 }) })))
      const n = await w.pg.locator('.mf-box:not(:first-child) .mf-in').count(), shown = () => w.pg.frameLocator('.deliv-email-frame').locator('body').textContent()
      for (let k = 0; k < n; k++) await w.pg.locator('.mf-box:not(:first-child) .mf-in').nth(k).fill(`Word${k}x`)
      await w.pg.waitForTimeout(250)
      const seen = `${await shown()} ${await w.pg.innerText('.mail-subj')}`.toLowerCase(), lost = [...Array(n).keys()].filter((k) => !seen.includes(`word${k}x`))
      ok(`each of the ${n} fields changes the email`, n === 13 && !lost.length, `lost: ${lost}`)
      await w.pg.getByRole('button', { name: 'Send', exact: true }).click()
      ok('an email goes to every address written in To', await until(() => sent?.to?.join() === 'one@north.gr,two@north.gr,three@north.gr,four@north.gr'), JSON.stringify(sent?.to || '')); return w },
    async 'invoices to be paid on Home'() {
      const w = await world({ phone: false }); const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10)
      const inv = (id, dueDate, status, who) => w.db.put('finance', { id, kind: 'invoice', data: { number: `10${id}`, date: '2026-10-01', dueDate, status, currency: 'EUR', vatPct: 0, recipient: { name: who }, lines: [{ description: 'Video', unitPrice: 1000 }] } })
      inv('i1', day(-5), 'sent', 'Late Records'); inv('i2', day(4), 'sent', 'Soon Records'); inv('i3', day(-9), 'paid', 'Paid Records'); inv('i4', day(60), 'sent', 'Far Records')
      await w.pg.goto(BASE); await w.pg.locator('.due-inv-b').first().waitFor({ timeout: 20000 })
      const said = (await w.pg.locator('.due-inv').innerText()).replace(/\s+/g, ' ')
      if (process.env.SHOTS) { await w.pg.waitForTimeout(900); await w.pg.screenshot({ path: `${process.env.SHOTS}/home-d.png` }) }
      ok('invoices to be paid on Home: the late and the near one, not the paid or the far', /Late.*5 days late.*Soon.*in 4 days/.test(said) && !/Paid|Far/.test(said), said); return w },
    async 'invoices to be paid on a phone'() {
      const w = await world({ phone: true }); const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10)
      const inv = (id, dueDate, status, who) => w.db.put('finance', { id, kind: 'invoice', data: { number: `10${id}`, date: '2026-10-01', dueDate, status, currency: 'EUR', vatPct: 0, recipient: { name: who }, lines: [{ description: 'Video', unitPrice: 1000 }] } })
      inv('i1', day(-5), 'sent', 'Late Records'); inv('i2', day(4), 'sent', 'Soon Records'); inv('i3', day(-9), 'paid', 'Paid Records'); inv('i4', day(60), 'sent', 'Far Records')
      await w.pg.goto(BASE); await w.pg.locator('.due-inv-b').first().waitFor({ timeout: 20000 })
      const said = (await w.pg.locator('.due-inv').innerText()).replace(/\s+/g, ' ')
      if (process.env.SHOTS) { await w.pg.waitForTimeout(900); await w.pg.screenshot({ path: `${process.env.SHOTS}/home-m.png` }) }
      ok('invoices to be paid on a phone: the late and the near one, not the paid or the far', /Late.*5 days late.*Soon.*in 4 days/.test(said) && !/Paid|Far/.test(said), said); return w },
    async 'Cairn light'() {
      const w = await world(); await w.pg.goto(BASE + '#/settings?tab=display')
      await w.pg.getByRole('button', { name: 'Cairn light', exact: true }).click({ timeout: 20000 })
      const lum = (sel, k) => w.pg.$eval(sel, (e, p) => { const m = getComputedStyle(e)[p].match(/[\d.]+/g).map(Number); return (m[0] + m[1] + m[2]) / 3 }, k)
      await w.pg.waitForTimeout(500)
      const [ground, panel, word] = [await lum('body', 'backgroundColor'), await lum('.sidebar', 'backgroundColor'), await lum('.content h2', 'color')]
      ok('Cairn light: a light ground, white panels, dark words', ground > 220 && panel > 250 && word < 60, [ground, panel, word].join())
      await w.pg.locator('[data-k=display] button', { hasText: /^Cairn$/ }).click(); await w.pg.waitForTimeout(500)
      ok('and Cairn is dark as before', await lum('body', 'backgroundColor') < 30 && await lum('.content h2', 'color') > 200); return w },
    async 'a client who pays in months'() {
      const w = await open({}, '#/invoices')
      await w.pg.getByRole('button', { name: 'Clients, services, company' }).click({ timeout: 20000 }); await w.pg.getByRole('menuitem', { name: 'Clients' }).click()
      await w.pg.getByRole('button', { name: 'Add a client' }).click()
      await w.pg.getByLabel('Client name').fill('Panic Tapes')
      await w.pg.getByRole('button', { name: '5 months', exact: true }).click()
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/client.png` })
      await w.pg.getByRole('button', { name: 'Save client' }).click()
      const listed = await until(async () => /pays in 5 months/.test(await w.pg.innerText('.modal')), 4000)
      await w.pg.keyboard.press('Escape'); await w.pg.getByRole('button', { name: /New invoice/i }).first().click()
      await w.pg.getByLabel('Pick a saved client').selectOption({ label: 'Panic Tapes' })
      ok('a new invoice takes the months its client pays in', listed && await until(async () => await w.pg.getByRole('button', { name: '5 months', exact: true }).getAttribute('aria-pressed') === 'true', 4000), `listed ${listed}`); return w },
    // the reminder that leaves by itself (24 Dec): off until it is turned on, one email a client and day, nothing for a draft or a paid one
    async 'payment reminders'() { for (const phone of [false, true]) {
      const w = await world({ phone }), day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10), on = phone ? 'on a phone' : 'on a computer'
      const inv = (id, dueDate, status, clientId, name) => w.db.put('finance', { id, kind: 'invoice', data: { id, number: `10000004${id}`, date: '2026-10-01', dueDate, status, clientId, currency: 'EUR', vatPct: 0, recipient: { name }, projectTitle: `Song ${id}`, lines: [{ description: 'Video', unitPrice: 1000 }] } })
      w.db.put('finance', { id: `settings:${WS}`, kind: 'settings', data: { currency: 'EUR', invoiceClients: [{ id: 'c1', name: 'North Records', address: '', vatNo: '', email: '', phone: '', notes: '' }, { id: 'c2', name: 'South Records', email: 'bills@south.gr' }] } })
      inv('04', day(3), 'sent', 'c1', 'North Records'); inv('05', day(3), 'sent', 'c1', 'North Records'); inv('06', day(3), 'draft', 'c1', 'North Records'); inv('07', day(4), 'paid', 'c1', 'North Records'); inv('08', day(5), 'sent', 'c2', 'South Records')
      const kept = () => w.db.t.finance.get(`settings:${WS}`).data
      const menu = async (n) => { await w.pg.getByRole('button', { name: 'Clients, services, company' }).click({ timeout: 20000 }); await w.pg.getByRole('menuitem', { name: n }).click() }
      const shot = async (n) => { if (process.env.SHOTS) { await w.pg.waitForTimeout(700); await w.pg.screenshot({ path: `${process.env.SHOTS}/reminders-${n}-${phone ? 'm' : 'd'}.png` }) } }
      await w.pg.goto(`${BASE}#/invoices`); await menu('Payment reminders')
      const list = async () => (await w.pg.locator('.rmd-list').first().innerText()).replace(/\s+/g, ' ')
      const said = await list(), body = await w.pg.frameLocator('.deliv-email-frame').locator('body').textContent()
      ok(`payment reminders ${on}: one email for a client's two invoices, no draft, no paid one`, await w.pg.locator('.rmd-list li').count() === 2 && /#404, #405/.test(said) && !/#406|#407/.test(said) && /#1000000404/.test(body) && /#1000000405/.test(body), said)
      ok(`and it says who has no address ${on}`, /North Records.*No finance email.*South Records.*bills@south\.gr/.test(said), said)
      ok(`off to start ${on}`, await w.pg.getByRole('button', { name: 'Off', exact: true }).getAttribute('aria-pressed') === 'true' && !kept().invoiceReminders)
      await shot('window')
      await w.pg.getByRole('button', { name: 'Add email' }).click(); await w.pg.getByRole('button', { name: 'Edit', exact: true }).first().click()
      await w.pg.locator('.inv-pay-mails').getByLabel('To 1', { exact: true }).click(); await w.pg.keyboard.type('pay@north.gr, boss@north.gr '); await shot('client')
      await w.pg.getByRole('button', { name: 'Save client' }).click()
      ok(`a client keeps more than one finance email ${on}`, await until(() => kept().invoiceClients[0].payEmails?.join() === 'pay@north.gr,boss@north.gr'), JSON.stringify(kept().invoiceClients[0]))
      await w.pg.keyboard.press('Escape'); await menu('Payment reminders')
      ok(`and the reminder goes to both ${on}`, /pay@north\.gr, boss@north\.gr/.test(await list()), await list())
      await w.pg.getByRole('button', { name: 'On', exact: true }).click(); await w.pg.getByRole('button', { name: 'Save', exact: true }).click()
      ok(`turned on by hand, with my own address in Cc ${on}`, await until(() => kept().invoiceReminders?.on === true && kept().invoiceReminders.cc.join() === 'nina@example.com'), JSON.stringify(kept().invoiceReminders || ''))
      if (!phone) { ok('no page error in the reminders', !w.db.page.length, w.db.page.join()); await w.ctx.close() } else return w } },
    // still unpaid two days later (25 Dec): the hub asks, shows the email, and sends only on Send; never twice
    async 'an unpaid invoice asks'() { for (const phone of [false, true]) {
      const w = await world({ phone }), day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10), on = phone ? 'on a phone' : 'on a computer', calls = [], mails = []
      const rows = [{ invoice_id: 'i4', kind: 'client', n: 1, status: 'sent', at: `${day(-3)}T09:00:00Z`, sent_to: ['pay@north.gr'] }]
      const head = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
      await w.ctx.route((u) => /\/(invoice_reminders|reminder_\w+|send-email)$/.test(u.pathname), async (route) => {
        const q = route.request(), name = new URL(q.url()).pathname.split('/').pop(), json = (o) => route.fulfill({ status: 200, contentType: 'application/json', headers: head, body: JSON.stringify(o) })
        if (q.method() === 'OPTIONS') return json({})
        if (name === 'invoice_reminders') return json(rows)
        const b = q.postDataJSON()
        if (name === 'send-email') { mails.push(b); return json({ ok: true }) }
        calls.push(name)
        if (name === 'reminder_again') { rows.unshift(...b.p_ids.map((id) => ({ invoice_id: id, kind: 'again', n: 2, status: 'sent', at: new Date().toISOString(), sent_to: b.p_to }))); return json(b.p_ids) }
        if (name === 'reminder_later') rows.unshift(...b.p_ids.map((id) => ({ invoice_id: id, kind: 'later', n: 1, status: 'sent', at: new Date().toISOString(), sent_to: [] })))
        return json(null)
      })
      const inv = (id, dueDate, status, clientId, name) => w.db.put('finance', { id, kind: 'invoice', data: { id, number: `100000040${id[1]}`, date: '2026-10-01', dueDate, status, clientId, currency: 'EUR', vatPct: 0, recipient: { name }, projectTitle: `Song ${id}`, lines: [{ description: 'Video', unitPrice: 1000 }] } })
      w.db.put('finance', { id: `settings:${WS}`, kind: 'settings', data: { currency: 'EUR', invoiceReminders: { on: true, cc: ['me@tml.gr'] }, invoiceClients: [{ id: 'c1', name: 'North Records', payEmails: ['pay@north.gr', 'boss@north.gr'] }, { id: 'c2', name: 'South Records', payEmails: ['a@south.gr'] }] } })
      inv('i4', day(-3), 'sent', 'c1', 'North Records'); inv('i5', day(-1), 'sent', 'c1', 'North Records'); inv('i6', day(-9), 'paid', 'c1', 'North Records'); inv('i7', day(-4), 'sent', 'c2', 'South Records')
      await w.pg.goto(BASE); const asks = w.pg.locator('.rmd-ask'); await asks.first().waitFor({ timeout: 20000 })
      const north = asks.filter({ hasText: 'North' }), said = await north.innerText()
      ok(`an unpaid invoice asks ${on}: the one two days late, not yesterday's or the paid one`, await asks.count() === 2 && /#404,/.test(said) && !/#405|#406/.test(said), said)
      const shot = async (n) => { if (process.env.SHOTS) { await w.pg.waitForTimeout(700); await w.pg.screenshot({ path: `${process.env.SHOTS}/ask-${n}-${phone ? 'm' : 'd'}.png` }) } }
      await shot('card')
      await asks.filter({ hasText: 'South' }).getByRole('button', { name: 'Not now' }).click()
      ok(`Not now takes the question away ${on}`, await until(async () => await asks.count() === 1) && calls.join() === 'reminder_later', calls.join())
      await north.getByRole('button', { name: 'See and send' }).click()
      const body = await w.pg.frameLocator('.deliv-email-frame').locator('body').textContent(); await shot('mail')
      ok(`the email is seen first, the second one's words ${on}`, /Επανέρχομαι/.test(body) && !mails.length, body.slice(0, 200))
      await w.pg.getByRole('button', { name: 'Send', exact: true }).click()
      ok(`and it leaves once, to the client's finance people with me in Cc ${on}`, await until(async () => await asks.count() === 0) && mails.length === 1 && mails[0].to.join() === 'pay@north.gr,boss@north.gr' && mails[0].cc.join() === 'me@tml.gr' && mails[0].copyMe === false && calls.slice(1).join() === 'reminder_again,reminder_again_done', JSON.stringify([calls, mails.map((m) => [m.to, m.cc, m.copyMe])]))
      if (!phone) { ok('no page error in the question', !w.db.page.length, w.db.page.join()); await w.ctx.close() } else return w } },
    async 'the lines of an invoice'() {
      const w = await open({}, '#/invoices')
      await w.pg.getByRole('button', { name: /New invoice/i }).first().click({ timeout: 20000 })
      await w.pg.getByRole('button', { name: 'Add a line' }).click()
      const out = await w.pg.evaluate(() => { const b = document.querySelector('.inv-edit').getBoundingClientRect(); return [...document.querySelectorAll('.inv-edit-row > *')].filter((x) => x.getBoundingClientRect().right > b.right - 8 || (x.tagName === 'BUTTON' && x.scrollWidth > x.clientWidth + 1)).length })
      // the payment date, in months from the invoice's own date, and the reminder on Home
      const field = (n) => w.pg.locator('.inv-due').getByRole('button', { name: n, exact: true })
      await field('5 months').click(); const five = await field('5 months').getAttribute('aria-pressed')
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/due.png` })
      ok('an invoice is due in months from its date', five === 'true' && !/Pick a date/.test(await w.pg.locator('.inv-due').innerText()), five)
      if (process.env.SHOTS) { await w.pg.locator('.inv-edit').scrollIntoViewIfNeeded(); await w.pg.screenshot({ path: `${process.env.SHOTS}/inv.png` }) }
      await w.pg.getByRole('button', { name: 'Remove this line' }).last().click()
      ok('an invoice line has its bin inside the box, and it works', out === 0 && await w.pg.locator('.inv-edit-row').count() === 1, `${out} outside`); return w },
    async 'amounts beside a total price'() {
      const w = await open({}, '#/share')
      await w.pg.getByRole('button', { name: 'New cost estimation' }).first().click()
      const row = w.pg.locator('.est-edit-row').first()
      if (!(await row.count())) await w.pg.getByRole('button', { name: 'Add a cost' }).click()
      await row.locator('input').nth(1).fill('Editing, per episode'); await row.locator('input').nth(2).fill('300')
      await w.pg.getByLabel('Total price').fill('3600')
      const lines = () => w.pg.innerText('.est-preview .est-table')
      await w.pg.waitForTimeout(200); const off = !/300/.test(await lines()); await w.pg.getByLabel('Show amounts').check()
      const on = await until(async () => /300\.00/.test(await lines()), 3000), total = await w.pg.innerText('.est-preview .est-totals')
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/est.png` })
      // the PDF beside the page, in each of its four looks
      const pdf = {}
      await w.pg.locator('.est-preview').getByRole('button', { name: 'PDF', exact: true }).click()
      for (const k of ['Classic', 'Poster', 'Magazine', 'Cards']) {
        const was = await w.pg.locator('.est-pdf-pages img').first().getAttribute('src', { timeout: 500 }).catch(() => '')
        await w.pg.locator('.est-preview').getByRole('button', { name: k, exact: true }).click()
        await until(async () => { pdf[k] = await w.pg.locator('.est-pdf-pages img').first().getAttribute('src', { timeout: 500 }).catch(() => ''); return pdf[k] && pdf[k] !== was }, 14000)
        if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/pdf-${k}.png` })
      }
      ok('the estimate has four PDF looks', new Set(Object.values(pdf).filter(Boolean)).size === 4, Object.entries(pdf).map(([k, v]) => `${k} ${v?.length}`).join())
      await w.pg.locator('.est-preview').getByRole('button', { name: 'Page', exact: true }).click()
      ok('the page wears the look of the PDF', await until(async () => /3,600/.test(await w.pg.innerText('.est-preview .esx-cards', { timeout: 500 }).catch(() => '')), 3000))
      if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/page-Cards.png` })
      await w.pg.locator('.est-preview').getByRole('button', { name: 'Classic', exact: true }).click()
      await w.pg.getByLabel('Show amounts').uncheck()
      ok('an amount shows beside a total price, not added to it, and can be hidden', off && on && /3,600\.00/.test(total) && !/3,900/.test(total) && await until(async () => !/300/.test(await lines()), 3000), `${on} ${total}`); return w },
    async 'a budget slides over Finance'() {
      for (const phone of [false, true]) {
        const on = phone ? 'phone' : 'computer', w = await world({ phone }), d = w.db.p(), shot = async (n) => { if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/slide-${n}-${on}.png` }) }
        w.db.put('projects', { id: 'p1', data: { ...d, budget: { ...d.budget, cap: 3000 } } })
        // enough projects to scroll the list
        for (let k = 2; k < 26; k++) w.db.put('projects', { id: `p${k}`, data: { ...d, id: `p${k}`, title: `Film ${k}`, startDate: `2026-11-${String(k).padStart(2, '0')}` } })
        await w.pg.goto(BASE + '#/finance'); await w.pg.locator('.finance .fin-head, .finance .db-top').first().waitFor({ timeout: 20000 }); await w.pg.locator('.finance').getByText('Projects', { exact: true }).first().click()
        const place = () => w.pg.evaluate(() => `${window.location.hash} ${Math.round(Math.max(window.scrollY, document.querySelector('.shell > .content')?.scrollTop || 0))} ${document.querySelectorAll('.fp-row').length}`)
        const row = w.pg.locator('.fp-row', { hasText: 'Film 12' }); await shot('list'); await row.scrollIntoViewIfNeeded({ timeout: 5000 }); await w.pg.waitForTimeout(500)
        const was = await place()
        await row.click(); await w.pg.locator('.budget-slide .budget-table tbody tr').first().waitFor({ timeout: 15000 }); await w.pg.waitForTimeout(600)
        const vw = phone ? 390 : 1440; let box; await until(async () => { box = await w.pg.locator('.budget-slide').boundingBox(); return box.x + box.width <= vw + 1 }) // the slide has come to rest
        ok(`${on}: a project in Finance slides in its budget, on the screen`, await w.pg.locator('.budget-slide .budget-table tbody tr').count() === 4 && box.x >= 0 && box.x + box.width <= vw + 1 && !(await w.pg.$('.proj-top, .project-head')), JSON.stringify(box))
        await shot('open')
        await w.pg.locator('.budget-slide .b-dots').last().click(); await w.pg.waitForTimeout(300); await shot('menu')
        const cut = await w.pg.evaluate(() => [...document.querySelectorAll('.b-menu .ov-menu-row')].filter((x) => { const r = x.getBoundingClientRect(), at = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !x.contains(at) }).length)
        ok(`${on}: the last line's menu is seen whole`, cut === 0, `${cut} rows cut`)
        await w.pg.locator('.b-menu').getByText('Edit').click(); await w.pg.getByLabel('Notes').fill('from Finance'); await w.pg.waitForTimeout(500); await shot('line')
        await w.pg.getByRole('button', { name: 'Save line' }).click()
        ok(`${on}: a line changed there is saved`, await until(() => w.db.t.projects.get('p12').data.budget.lines.some((l) => l.notes === 'from Finance')))
        await w.pg.locator('.budget-slide > .modal-head').getByRole('button', { name: 'Close' }).click()
        ok(`${on}: its × leaves Finance as it was`, await until(async () => !(await w.pg.$('.budget-slide')), 3000) && await place() === was, `${was} / ${await place()}`)
        await shot('closed')
        if (w.db.page.length) ok(`${on}: no error on the page`, false, w.db.page[0])
        if (phone) return w
        await w.ctx.close()
      } },
    async 'the song player fills its card'() {
      for (const phone of [false, true]) for (const kind of ['song', 'empty', 'ad']) {
        const w = await world({ phone }), on = `${phone ? 'phone' : 'computer'}, ${kind}`
        w.db.put('projects', { id: 'p1', data: { ...w.db.p(), category: kind === 'ad' ? 'Ad' : 'Music Video', music: { tracks: kind === 'song' ? [{ id: 's1', name: 'Night Drive.mp3', url: 'x', duration: 200, peaks: [] }] : [], sections: [] } } })
        await w.pg.goto(`${BASE}#/p/p1`); await w.pg.locator('.proj-top h1, .ph2-tt h1').first().waitFor({ timeout: 20000 })
        const look = () => w.pg.evaluate(() => { const b = (q) => { const e = document.querySelector(q), r = e?.getBoundingClientRect(); return r?.width ? [Math.round(r.left), Math.round(r.right)] : null }; return { card: b('.panel.progress'), play: b('.song-mini .play'), row: b('.song-mini-wrap'), pct: b('.progress-pct'), gap: Math.round((document.querySelector('.overview .fold .panel')?.getBoundingClientRect().top || 0) - (document.querySelector('.proj-top')?.getBoundingClientRect().bottom || 0)) } })
        // looked at until it holds: on a slow machine the page is still drawing, or its boxes still rising
        const [what, good] = phone ? ['the progress stays', (a) => !!a.pct]
          : kind === 'ad' ? ['no empty card and no gap in its place', (a) => !a.card && a.gap > 0 && a.gap < 24]
            : ['the player runs edge to edge, no % bar', (a) => a.card && a.row && !a.pct && a.play[0] - a.card[0] < 30 && a.card[1] - a.row[1] < 30]
        let at; const held = await until(async () => good(at = await look()))
        ok(`${on}: ${what}`, held, JSON.stringify(at))
        if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/player-${phone ? 'm' : 'd'}-${kind}.png` })
        ok(`${on}: no error`, !w.db.page.length, w.db.page.join())
        if (!(phone && kind === 'ad')) await w.ctx.close(); else return w
      } },
    async "a budget's costs and profit"() {
      for (const phone of [false, true]) {
        const on = phone ? 'phone' : 'computer', w = await world({ phone }), d = w.db.p(), shot = async (n) => { if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/money-${n}-${on}.png` }) }
        const paid = (l, n) => ({ ...l, estimate: n, payments: [{ txId: `x${l.id}`, date: '2026-12-16', amount: n, method: 'Cash' }] })
        const L = d.budget.lines, free = line('l4', 'Eva', { estimate: '' })
        w.db.put('projects', { id: 'p1', data: { ...d, budget: { ...d.budget, cap: 2500, lines: [paid(L[0], 200), paid(L[1], 180), paid(L[2], 150), { ...L[3], estimate: 300 }, free] } } })
        await w.pg.goto(`${BASE}#/p/p1/budget`); await w.pg.waitForSelector('.budget-table tbody tr .b-name', { timeout: 20000 }); await w.pg.waitForTimeout(1200)
        const card = async () => (await w.pg.locator('.budget-card').first().innerText()).replace(/\s+/g, ' ')
        const a = await card(); await shot('owed')
        ok(`${on}: costs, what is to pay, the profit; no Committed`, /costs €830/i.test(a) && /to pay €300/i.test(a) && /profit €1,670 ?67%/i.test(a) && !/committed/i.test(a), a)
        const miss = async () => (await w.pg.locator('.b-missing .blw-chip').allInnerTexts()).map((x) => x.trim()).join()
        ok(`${on}: what has no amount yet`, await miss() === 'Eva,Food & coffee,Transport,Location', await miss())
        await w.pg.getByLabel('Transport is not needed here').click()
        ok(`${on}: one not needed stays away`, await until(() => w.db.p().budget.skip?.join() === 'transport') && await miss() === 'Eva,Food & coffee,Location', await miss())
        ok(`${on}: the client's payments are Finance's, not here`, !(await w.pg.getByText('Client payment').count()))
        const wide = await w.pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        ok(`${on}: nothing wider than the screen`, wide <= 1 && !w.db.page.length, `${wide} ${w.db.page[0] || ''}`)
        if (phone) return w
        await w.ctx.close()
      } },
    async 'the usual profit and the usual team'() {
      for (const phone of [false, true]) {
        const on = phone ? 'phone' : 'computer', w = await world({ phone }), d = w.db.p(), shot = async (n) => { if (process.env.SHOTS) await w.pg.screenshot({ path: `${process.env.SHOTS}/usual-${n}-${on}.png` }) }
        w.db.put('library', { id: 'c2', kind: 'contact', data: { kind: 'crew', name: 'Zoe Hart', role: 'Assistant', dept: 'Production' } })
        w.db.put('projects', { id: 'p1', data: { ...d, startDate: '2026-12-20', budget: { ...d.budget, cap: 2500, lines: [line('l0', 'Camera Operator', { vendor: 'Mia Stone', estimate: 830 })] } } })
        w.db.team = [{ ...member, user_id: '33333333-3333-4333-8333-333333333333', name: 'Ivo Reed', email: 'ivo@example.com', role: 'member' }]
        // eight films, Ivo of the team on three: Leo on all (one at another price), Zoe on four, Mia on all but here already, Tom on eight but nowhere in the hub
        for (let k = 1; k < 9; k++) {
          const l = (n, who, job, e) => line(`${k}${n}`, job, { vendor: who, category: job, estimate: e })
          w.db.put('projects', { id: `q${k}`, data: { ...d, id: `q${k}`, title: `Film ${k}`, startDate: `2026-10-0${k}`, budget: { ...d.budget, cap: 2400, lines: [l(1, 'Leo Martin', 'Gaffer', k === 8 ? 300 : 200), l(2, 'Mia Stone', 'Camera Operator', 500), l(3, 'Tom', 'Extras', 260), ...(k < 5 ? [l(4, 'Zoe Hart', 'Assistant', 75)] : []), ...(k < 4 ? [{ ...l(5, 'Ivo Reed', 'Focus Puller', 0), memberId: w.db.team[0].user_id, estimate: 5 }] : [])] } } })
        }
        await w.pg.goto(`${BASE}#/p/p1/budget`); await w.pg.waitForSelector('.budget-table tbody tr .b-name', { timeout: 20000 }); await w.pg.waitForTimeout(1200)
        const u = (await w.pg.locator('.bc-usual').innerText()).replace(/\s+/g, ' ')
        // costs 960 to 1,060 of 2,400: 56.9% in the middle
        ok(`${on}: what stays here against what usually does`, /You keep 67% here, usually 57% 8 videos of about €2,500/.test(u), u); await shot('profit')
        await w.pg.getByLabel('Usual team').click(); const win = w.pg.locator('.modal', { hasText: 'Usual team' }); await win.waitFor(); await w.pg.waitForTimeout(400); await shot('team')
        const rows = (await win.locator('.ut-row').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ').trim()), ticks = await win.locator('.ut-row.on').count()
        ok(`${on}: the usual people with their usual job and amount`, rows.join('|') === 'Leo Martin Gaffer · on 8 of your last 8 videos €200|Zoe Hart Assistant · on 4 of your last 8 videos €75|Ivo Reed Focus Puller · on 3 of your last 8 videos €5' && ticks === 1, `${ticks} ${rows.join('|')}`)
        await win.locator('.ut-row').nth(1).click(); await win.locator('.ut-row').nth(2).click(); await win.getByRole('button', { name: 'Add 3 people · €280' }).click()
        ok(`${on}: added together, in the budget and in the crew, once`, await until(() => { const p = w.db.p(); return p.budget.lines.map((l) => `${l.vendor} ${l.estimate}`).slice(1).join() === 'Leo Martin 200,Zoe Hart 75,Ivo Reed 5' && p.budget.lines.slice(1).every((l) => p.contacts.filter((c) => c.libraryId && (l.memberId ? c.memberId === l.memberId : c.id === l.contactId)).length === 1) }), JSON.stringify(w.db.p().budget.lines))
        ok(`${on}: a teammate gets it in their My Finance`, await until(() => [...w.db.t.worklog.values()].some((r) => { const j = r.data || r; return j.projectId === 'p1' && j.amount === 5 && j.date === '2026-12-20' && j.status === 'pending' })), JSON.stringify([...w.db.t.worklog.values()].filter((r) => (r.data || r).projectId === 'p1')))
        await win.waitFor({ state: 'detached' }); await w.pg.waitForTimeout(400); await shot('added')
        await w.pg.getByLabel('Usual team').click(); ok(`${on}: whoever is in is not offered again`, await until(async () => /Nobody to add/.test(await win.innerText().catch(() => ''))))
        const wide = await w.pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        ok(`${on}: the usual fits the screen`, wide <= 1 && !w.db.page.length, `${wide} ${w.db.page[0] || ''}`)
        if (phone) return w
        await w.ctx.close()
      } },
    async 'documents'() {
      const w = await world()
      const doc = (id, name, type) => ({ id, name, type, path: 'x', size: 9000, createdAt: '2026-12-20T10:00:00Z', updatedAt: '2026-12-20T10:00:00Z', updatedByName: 'Nina Rossi' })
      w.db.put('projects', { id: 'p1', data: { ...w.db.p(), docs: [doc('d1', 'Statement', 'docx'), doc('d2', 'Schedule', 'xlsx')], deck: { slides: [{ id: 's1' }] } } })
      await w.pg.goto(`${BASE}#/office`); await w.pg.locator('.docs-tile').first().waitFor({ timeout: 20000 })
      const n = () => w.pg.locator('.docs-tile').count()
      ok('documents, spreadsheets and presentations on one page', await n() === 3, String(await n()))
      await w.pg.getByRole('button', { name: /^Spreadsheets/ }).click()
      ok('and one kind at a time', await until(async () => await n() === 1 && await w.pg.getByText('Schedule', { exact: true }).isVisible()), String(await n()))
      await w.pg.locator('.docs-tile').hover(); await w.pg.locator('.docs-del').click()
      ok('the bin asks first', w.db.p().docs.length === 2)
      await w.pg.locator('.docs-del').click()
      ok('and then deletes that one', await until(() => w.db.p().docs.map((d) => d.id).join() === 'd1'), w.db.p().docs.map((d) => d.id).join())
      // the picked project's last file goes, then a whole project from somewhere else: neither stays at the left
      const left = () => w.pg.locator('.docs-app .rem-lists .rem-row').allTextContents().then((x) => x.join('|'))
      const other = (docs) => w.db.put('projects', { id: 'p2', data: { ...w.db.p(), id: 'p2', title: 'Harbour', artist: '', deck: null, docs } })
      other([doc('d9', 'Notes', 'docx')]); await w.pg.goto(`${BASE}?a#/office?p=p2`)
      ok('a project picked at the left', await until(async () => /Harbour/.test(await left()) && await n() === 1), await left())
      await w.pg.locator('.docs-tile').hover(); await w.pg.locator('.docs-del').click(); await w.pg.locator('.docs-del').click()
      ok('its last file deleted, it leaves the left and all projects show', await until(async () => !/Harbour/.test(await left()) && await n() === 2 && /All projects/.test(await w.pg.locator('.docs-app .rem-lists .rem-row.on').textContent())), await left())
      await until(() => w.db.t.projects.get('p2').data.docs.length === 0)
      other([doc('d9', 'Notes', 'docx')]); await w.pg.goto(`${BASE}?b#/office?p=p2`); await until(async () => /Harbour/.test(await left()))
      w.db.t.projects.delete('p2'); await w.pg.goto(`${BASE}?c#/office?p=p2`)
      ok('a deleted project is not at the left either', await until(async () => await n() === 2 && !/Harbour/.test(await left())), await left()); return w },
    // pCloud as the function answers it: a file is given only once the project in the database records it (Alex, 24 Dec: a new document opened with "You cannot open this file")
    async 'a new file with pCloud'() {
      const w = await world()
      const files = new Map(), head = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }
      let raws = 0, refused = 0
      w.db.t.workspaces.get(WS).settings.storage = 'pcloud'
      await w.ctx.route('**/functions/v1/pcloud', async (route) => {
        const q = route.request(), json = (o, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: head, body: JSON.stringify(o) })
        if (q.method() === 'OPTIONS') return json({})
        if (/multipart/.test(q.headers()['content-type'] || '')) {
          const raw = q.postDataBuffer(), at = raw.indexOf('name="file"'), from = raw.indexOf('\r\n\r\n', at) + 4
          if (at < 0) return json({ ok: true })
          const id = 900 + files.size
          files.set(id, raw.subarray(from, raw.indexOf(`\r\n--${q.headers()['content-type'].split('boundary=')[1]}`, from)))
          return json({ ok: true, fileid: id })
        }
        const b = q.postDataJSON() || {}
        if (b.action === 'raw') raws++
        if (!(w.db.p().docs || []).some((d) => d.fileid === b.fileid)) { if (b.action === 'raw') refused++; return json({ error: 'You cannot open this file.' }, 403) }
        if (b.action === 'raw') return route.fulfill({ status: 200, contentType: 'application/octet-stream', headers: head, body: files.get(b.fileid) })
        return json({ ok: true })
      })
      const make = async (what, pick) => {
        await w.pg.goto(`${BASE}#/office`); await w.pg.locator('.docs-start').first().waitFor({ timeout: 20000 })
        if (pick) await w.pg.locator('input[type=file]').first().setInputFiles(pick)
        else await w.pg.locator('.docs-start', { hasText: what }).click()
        await w.pg.locator('.modal-foot .btn-primary').click()
        return until(() => w.pg.locator('.xd-page, .xs-grid').first().isVisible())
      }
      const why = async () => (await w.pg.locator('.office-error').textContent().catch(() => '')) || ''
      ok('pCloud: a new document opens at once', await make('New document') && !await w.pg.locator('.office-error').isVisible(), await w.pg.locator('.office-error').isVisible() ? await why() : '')
      const ends = () => w.pg.evaluate(() => Math.round(document.querySelector('.shell > .sidebar').getBoundingClientRect().bottom - document.querySelector('.office-editor').lastElementChild.getBoundingClientRect().bottom))
      ok('a document ends where the side menu ends', await until(async () => await ends() === 0, 3000), `${await ends()} px`)
      await until(() => w.db.p().docs?.length === 1)
      await w.pg.locator('.xd-page').click(); await w.pg.keyboard.type('Harbour'); await w.pg.locator('.act', { hasText: 'Save' }).click()
      ok('pCloud: what is written is saved', await until(() => w.db.p().docs?.[0]?.fileid > 900), JSON.stringify(w.db.p().docs))
      const first = files.get(w.db.p().docs[0].fileid)
      ok('pCloud: a new spreadsheet opens at once', await make('New spreadsheet') && !await w.pg.locator('.office-error').isVisible())
      ok('pCloud: a file from the computer opens at once', await make('', { name: 'Brief.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: first }) && await until(async () => /Harbour/.test(await w.pg.locator('.xd-page').textContent())))
      ok('pCloud: nothing was refused', refused === 0, `${refused}`)
      await until(() => w.db.p().docs?.length === 3)
      // saved from another computer meanwhile: the copy this one kept still points at the version that is gone
      const one = w.db.p().docs[0].id, harbour = async () => /Harbour/.test(await w.pg.locator('.xd-page').textContent({ timeout: 300 }).catch(() => ''))
      await w.pg.evaluate((id) => { window.location.hash = `#/office/p1/${id}` }, one); await until(harbour); await w.pg.waitForTimeout(5600) // the copy is kept 5 s after the last change
      files.set(950, first)
      w.db.put('projects', { id: 'p1', data: { ...w.db.p(), docs: w.db.p().docs.map((d) => (d.id === one ? { ...d, fileid: 950, updatedAt: new Date(Date.now() + 60000).toISOString() } : d)) } })
      await w.ctx.route('**/rpc/bootstrap', async (route) => { await new Promise((r) => setTimeout(r, 1500)); await route.fallback() }) // the server answers after the kept copy shows
      raws = 0; await w.pg.reload()
      ok('pCloud: after a reload the newest version opens, whatever this device had kept', await until(harbour, 20000) && raws > 0, `${raws} read, ${refused} refused, ${await w.pg.locator('.office-error').textContent({ timeout: 300 }).catch(() => 'no error shown')}`); return w },
    async 'contacts'() {
      const w = await world(), book = w.db.t.address_book
      for (let i = 0; i < 2099; i++) { const id = `k${String(i).padStart(4, '0')}`; w.db.put('address_book', { id, data: { id, name: `${['Άγγελος', 'Mira', 'Leo'][i % 3]} ${i}`, phone: `69${10000000 + i}`, company: ['Gaffer', 'Artist', ''][i % 3], ...(i === 7 ? { notes: 'Οδηγεί φορτηγό' } : {}) } }) }
      await w.pg.goto(`${BASE}#/database/contacts`); await w.pg.locator('.ab-group .lrow').first().waitFor({ timeout: 20000 }); await w.pg.waitForTimeout(800)
      const search = w.pg.getByLabel('Search the contacts'), row = (n) => w.pg.locator('.ab-group .lrow', { hasText: n }), count = () => w.pg.innerText('.ab-count')
      const total = book.size
      ok('contacts: everyone is there', total === 2101 && (await w.pg.innerText('.db-stats')).includes('2101'), String(total))
      await search.fill('αγγελοσ'); ok('a search without accents finds them all', await until(async () => await count() === `700 of ${total}`), await count())
      await search.fill('φορτηγο'); ok('and in the notes', await until(async () => await w.pg.locator('.ab-group .lrow').count() === 1 && await row('Mira 7').count() === 1), await count())
      await row('Mira 7').locator('.ab-star').click(); ok('a star is saved', await until(() => book.get('k0007').data.fav === true))
      await row('Mira 7').getByRole('button', { name: '+ Crew' }).click()
      ok('+ Crew ties them to the crew', await until(() => { const id = book.get('k0007').data.lib?.crew; return id && w.db.t.library.get(id)?.data.name === 'Mira 7' }) && await until(async () => await row('In Crew').count() === 1), JSON.stringify(book.get('k0007').data))
      await row('Mira 7').click(); await w.pg.locator('.modal').getByRole('button', { name: 'Edit', exact: true }).click(); await w.pg.getByLabel('Name', { exact: true }).fill('Mira Seven'); await w.pg.getByRole('button', { name: 'Save', exact: true }).click()
      ok('an edit is saved and shows, the rest of the contact stays', await until(async () => { const d = book.get('k0007').data; return d.name === 'Mira Seven' && d.fav && d.notes === 'Οδηγεί φορτηγό' && await row('Mira Seven').count() === 1 }), JSON.stringify(book.get('k0007').data))
      // the card comes back after Save, and hears Escape only a moment after it is seen
      ok('the card comes back after Save, and Escape closes it', await w.pg.locator('.modal.ab-card').waitFor().then(() => true) && await until(async () => { if (!(await w.pg.$('.modal.ab-card'))) return true; await w.pg.keyboard.press('Escape'); return false }))
      await search.fill(''); await w.pg.getByRole('tab', { name: 'Specialty' }).or(w.pg.getByRole('button', { name: 'Specialty', exact: true })).first().click()
      ok('the favourite stands first', await until(async () => (await w.pg.locator('.ab-group .lrow').first().innerText()).includes('Mira Seven')))
      await w.pg.evaluate(() => { window.location.hash = '#/database/crew' }); await w.pg.waitForTimeout(400); await w.pg.evaluate(() => { window.location.hash = '#/database/contacts' })
      ok('coming back shows them at once, nobody lost', await until(() => w.pg.$('.ab-group .lrow'), 400) && book.size === total, String(book.size)); return w },
    async 'budget on a phone'() {
      const w = await open({ phone: true }, '#/p/p1/budget')
      await w.pg.locator('.b-amt').first().waitFor({ timeout: 15000 })
      const out = await w.pg.evaluate(() => [...document.querySelectorAll('.budget-table td')].filter((x) => x.getBoundingClientRect().right > window.innerWidth).length)
      ok('phone: every amount of the budget is on the screen', out === 0 && await w.pg.locator('.b-amt').first().isVisible(), `${out} cells outside`); return w },
  }
  await Promise.all(Object.entries(tests).filter(([n]) => !process.env.ONLY || n.includes(process.env.ONLY)).map(async ([name, fn]) => { try { const w = await turn(fn); if (w.db.page.length) ok(`${name}: no error on the page`, false, w.db.page[0]); await w.ctx.close() } catch (e) { ok(name, false, String(e.message).split('\n')[0]) } }))
}

async function pages(phone) {
  const { db, pg, ctx } = await world({ phone })
  const on = phone ? 'phone' : 'computer'
  const all = ['', 'calendar', 'tasks', 'notes', 'office', 'office/decks', 'share', 'database/contacts', 'database/crew', 'database/cast', 'database/locations', 'database/drives', 'finance', 'invoices', 'mail-archive', 'team', 'settings', 'p/p1', 'p/p1/budget', 'p/p1/whiteboard']
  await pg.goto(BASE); await pg.waitForSelector('.content', { timeout: 20000 }); await pg.waitForTimeout(1500)
  const bad = []
  for (const r of all) {
    db.page.length = 0
    await pg.evaluate((h) => { window.location.hash = `#/${h}` }, r)
    await pg.waitForTimeout(700)
    const s = await pg.evaluate(() => ({ wide: document.documentElement.scrollWidth - window.innerWidth, len: (document.querySelector('.content')?.innerText || '').trim().length, fell: !!document.querySelector('.page-fail') }))
    if (process.env.SHOTS && phone && r === 'finance') await pg.screenshot({ path: `${process.env.SHOTS}/fin.png` })
    if (db.page.length) bad.push(`${r || 'home'}: ${db.page[0]}`)
    if (s.fell) bad.push(`${r || 'home'}: fell over`)
    if (s.len < 3) bad.push(`${r || 'home'}: empty`)
    if (s.wide > 1) bad.push(`${r || 'home'}: ${s.wide}px wider than the screen`)
  }
  // Settings > Data: the activity and the errors read their tables
  db.page.length = 0
  await pg.evaluate(() => { window.location.hash = '#/settings' }); await pg.waitForTimeout(500)
  await pg.getByRole('button', { name: 'Data', exact: true }).first().click(); await pg.waitForTimeout(700)
  if (db.page.length || !(await pg.getByText('App errors').count())) bad.push(`settings, data: ${db.page[0] || 'no App errors'}`)
  ok(`${all.length} pages on a ${on}`, !bad.length, bad.join(' ; '))
  await ctx.close()
}

// ONLY=<part of a test's name> runs just the tests with it
await Promise.all(process.env.ONLY ? [saving(), guarded()] : [saving(), guarded(), turn(() => pages(true)), turn(() => pages(false))])
await browser.close()
server.close()
if (fails.length) { console.error(`\n${fails.length} failed`); process.exit(1) }
console.log('\nall good')
