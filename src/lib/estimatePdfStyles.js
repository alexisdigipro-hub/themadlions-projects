/* The estimate's PDF in three more looks beside the classic one (Alex, 24 Dec, from the sample page: "put them all in,
   with the ones I have, so I can choose"): Poster (the photo a whole cover, the costs on light paper after it),
   Magazine (one white page, photo on top, the costs in columns) and Cards (dark, everything in tiles).
   The photo is one and the same in all three, the yellow corridor of the sample, with its yellow (Alex: "keep the one you
   put, do not put another"): neither the project's photo nor the Look tab's cover takes its place.
   Drawn on canvases as estimatePdf.js does, which wraps the pages in the PDF. Any amount of text: what does not fit
   goes on to a new page. */
import { lineAmount, showGroupSum, showLineAmount } from './estimate.js'
import { lookOf, mix } from './estimateLook.js'
import PHOTO from '../assets/estimate-pdf.webp'
export { PHOTO }

export const PDF_STYLES = [['classic', 'Classic'], ['poster', 'Poster'], ['magazine', 'Magazine'], ['cards', 'Cards']]

const W = 595.28, H = 841.89, SCALE = 2
const COND = '"Sofia Sans Extra Condensed", "Arial Narrow", sans-serif', SOFIA = '"Sofia Sans", system-ui, sans-serif'
const MAN = 'Manrope, system-ui, sans-serif', TIGHT = '"Inter Tight", Inter, system-ui, sans-serif'
const FONTS_OF = {
  poster: ['Sofia+Sans+Extra+Condensed:wght@800&family=Sofia+Sans:wght@400;600;700', [`800 40px ${COND}`, `400 14px ${SOFIA}`, `600 14px ${SOFIA}`, `700 14px ${SOFIA}`]],
  magazine: ['Manrope:wght@300;400;600;700', [`300 40px ${MAN}`, `400 12px ${MAN}`, `600 12px ${MAN}`, `700 12px ${MAN}`]],
  cards: ['Inter+Tight:wght@400;500;600', [`400 12px ${TIGHT}`, `500 40px ${TIGHT}`, `600 14px ${TIGHT}`]],
}
const late = (ms) => new Promise((r) => { setTimeout(r, ms) })
export async function loadStyleFonts(style, text = 'A') {
  const [q, faces] = FONTS_OF[style], id = `pdf-font-${style}`
  if (!document.getElementById(id)) {
    const l = document.createElement('link')
    l.id = id; l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${q}&display=swap`
    const done = new Promise((r) => { l.onload = r; l.onerror = r })
    document.head.appendChild(l)
    await Promise.race([done, late(5000)])
  }
  await Promise.race([Promise.all(faces.map((f) => document.fonts.load(f, text).catch(() => null))), late(6000)])
}
const loadPhoto = (src) => new Promise((ok) => {
  if (!src) return ok(null)
  const i = new Image()
  i.onload = () => ok(i.naturalWidth ? i : null)
  i.onerror = () => ok(null)
  i.src = src
})
/* a set of pages with the few things all three draw */
function book(bg) {
  const pages = []
  const b = {
    pages, y: 0, c: null,
    page() {
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(W * SCALE); canvas.height = Math.round(H * SCALE)
      b.c = canvas.getContext('2d')
      b.c.scale(SCALE, SCALE)
      b.c.fillStyle = bg; b.c.fillRect(0, 0, W, H)
      pages.push({ canvas, width: canvas.width, height: canvas.height })
    },
    font(f, ls = 0) { b.c.font = f; if ('letterSpacing' in b.c) b.c.letterSpacing = `${ls}px` },
    lines(text, w) {
      const out = []
      for (const para of String(text || '').split(/\r?\n/)) {
        let line = ''
        for (let word of para.split(/\s+/).filter(Boolean)) {
          // one word wider than its place (a link) is cut into pieces rather than running off the page
          while (b.c.measureText(word).width > w && word.length > 3) {
            let n = word.length - 1
            while (n > 1 && b.c.measureText(word.slice(0, n)).width > w) n--
            if (line) { out.push(line); line = '' }
            out.push(word.slice(0, n)); word = word.slice(n)
          }
          if (line && b.c.measureText(`${line} ${word}`).width > w) { out.push(line); line = word } else line = line ? `${line} ${word}` : word
        }
        if (line) out.push(line)
      }
      return out
    },
    text(s, x, y, colour, align = 'left') { b.c.fillStyle = colour; b.c.textAlign = align; b.c.fillText(s, x, y); b.c.textAlign = 'left' },
    rule(x, y, w, colour, h = 1) { b.c.fillStyle = colour; b.c.fillRect(x, y, w, h) },
    box(x, y, w, h, r, colour) { b.c.beginPath(); b.c.roundRect(x, y, w, h, r); b.c.fillStyle = colour; b.c.fill() },
    /* the photo filling a place, or a deep tone of the colour where there is none */
    photo(img, x, y, w, h, colour, r = 0, at = 0.5) {
      const c = b.c
      c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip()
      if (img) {
        const k = Math.max(w / img.naturalWidth, h / img.naturalHeight), iw = img.naturalWidth * k, ih = img.naturalHeight * k
        c.drawImage(img, x + (w - iw) / 2, y + (h - ih) * at, iw, ih)
      } else {
        const g = c.createLinearGradient(x, y, x + w, y + h)
        g.addColorStop(0, mix(colour, '#000000', 0.95)); g.addColorStop(1, mix(colour, '#000000', 0.3))
        c.fillStyle = g; c.fillRect(x, y, w, h)
      }
      c.restore()
    },
    shade(x, y, w, h, stops, r = 0) {
      const g = b.c.createLinearGradient(0, y, 0, y + h)
      stops.forEach(([at, a]) => g.addColorStop(at, `rgba(0,0,0,${a})`))
      b.box(x, y, w, h, r, g)
    },
    /* the biggest size, from `max` down, at which the title fits its place whole */
    fit(text, face, max, min, w, h, lead, ls = 0) {
      let size = max, ls1 = []
      for (;; size -= Math.max(1, size * 0.04)) {
        b.font(face(size), ls * size)
        const longest = Math.max(...String(text || ' ').split(/\s+/).map((x) => b.c.measureText(x).width))
        ls1 = b.lines(text, w)
        if ((longest <= w && ls1.length * size * lead <= h) || size <= min) return { size, lines: ls1.length ? ls1 : [''] }
      }
    },
    /* short texts in two even columns (one, if it is a single text); as many as fit in `room`. Says what is left */
    columns(items, x, y, w, room, gap, lh, after, colour) {
      const n = items.length > 1 ? 2 : 1, cw = (w - gap * (n - 1)) / n
      const all = items.map((it) => { const l = b.lines(it, cw); return { l, h: l.length * lh + after } })
      const sum = (a) => a.reduce((s, q) => s + q.h, 0)
      const split = (a) => { if (n === 1) return a.length; let best = a.length, low = Infinity; for (let i = 1; i <= a.length; i++) { const m = Math.max(sum(a.slice(0, i)), sum(a.slice(i))); if (m < low - 0.01) { low = m; best = i } } return best }
      let k = all.length
      const tall = (a) => { const i = split(a); return Math.max(sum(a.slice(0, i)), sum(a.slice(i))) }
      while (k > 1 && tall(all.slice(0, k)) - after > room + 0.5) k--
      const now = all.slice(0, k), i = split(now)
      return { h: tall(now) - after, rest: items.slice(k), draw() { [now.slice(0, i), now.slice(i)].forEach((col, j) => { let yy = y + lh * 0.75; for (const q of col) { for (const l of q.l) { b.text(l, x + j * (cw + gap), yy, colour); yy += lh } yy += after } }) } }
    },
  }
  return b
}

/* the words and numbers all three say, here and on the client's page (components/EstimateStyled.jsx) */
export function estimateFacts(d, t, groups, cur) {
  const L = lookOf(d)
  const greek = /[\u0370-\u03ff\u1f00-\u1fff]/.test(`${d.intro || ''}${d.terms || ''}`)
  const w = greek
    ? { for: 'Για', offer: 'Προσφορά για', date: 'Ημερομηνία', total: t.vatPct > 0 ? 'Σύνολο με ΦΠΑ' : 'Σύνολο', clean: 'Καθαρό κόστος', discount: 'Έκπτωση', vat: 'ΦΠΑ', advance: 'Προκαταβολή', sub: 'Μερικό σύνολο', terms: 'Όροι πληρωμής', until: 'Ισχύει έως', not: 'Δεν περιλαμβάνονται' }
    : { for: 'For', offer: 'Estimate for', date: 'Date', total: t.vatPct > 0 ? 'Total with VAT' : 'Total', clean: 'Clean cost', discount: 'Discount', vat: 'VAT', advance: 'Advance', sub: 'Subtotal', terms: 'Payment terms', until: 'Valid until', not: 'Not included' }
  const m = (n) => new Intl.NumberFormat(greek ? 'el-GR' : 'en-GB', { minimumFractionDigits: Math.round(n * 100) % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(Number(n) || 0)
  const sign = { EUR: '€', USD: '$', GBP: '£' }[cur || 'EUR']
  const money = (n) => (sign ? `${sign}${m(n)}` : `${m(n)} ${cur}`)
  const day = (x) => { const v = new Date(String(x).length === 10 ? `${x}T12:00` : x); return Number.isNaN(+v) ? '' : v.toLocaleDateString(greek ? 'el-GR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) }
  const list = groups.map((g) => ({
    label: g.label || '',
    rows: g.rows.map((l) => ({ what: l.what, amt: showLineAmount(l, t) ? money(lineAmount(l)) : '', advance: !!l.advance && t.advance > 0 })),
    sub: L.subtotals && showGroupSum(g, t) ? money(g.sum) : '',
  }))
  const sums = [[t.fixed ? 'Total price' : w.clean, money(t.subtotal)]]
  if (t.discount > 0) sums.push([w.discount, `−${money(t.discount)}`])
  if (t.vatPct > 0) sums.push([`${w.vat} ${t.vatPct}%`, money(t.vat)])
  if (t.advance > 0) sums.push([w.advance, money(t.advance)])
  const terms = String(d.terms || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean)
  if (d.validUntil) terms.push(`${w.until} ${day(d.validUntil)}.`)
  return {
    L, w, list, sums, terms, total: money(t.total), intro: d.intro || '', title: L.titleCaps ? String(d.title || '').toUpperCase() : d.title || '',
    client: d.client || d.recipient?.name || '', date: day(d.sentAt || new Date()), excluded: d.excluded || [],
    notTitle: L.excludedTitle && L.excludedTitle !== 'Not included in the price' ? L.excludedTitle : w.not,
    company: d.company?.name || 'THEMADLIONS', kicker: [L.kicker, d.version].filter(Boolean).join(' · '),
    contact: [d.contact?.name, d.contact?.email, d.contact?.phone].filter(Boolean).join('  ·  '),
  }
}

function poster(f, img, colour) {
  const INK = '#17150f', b = book('#f4f1e8'), M = 40, CW = W - M * 2, on = INK
  b.page()
  b.photo(img, 0, 0, W, H, colour)
  b.shade(0, 0, W, H, [[0, 0.45], [0.26, 0], [0.45, 0], [1, 0.82]])
  b.font(`600 13px ${SOFIA}`)
  b.text(f.company, M, 48, '#fff'); b.text(f.kicker, W - M, 48, '#fff', 'right')
  const cells = [[f.client && f.w.for, f.client], [f.w.date, f.date], [f.w.total, f.total]].filter((x) => x[0]), cw = (CW - 16 * (cells.length - 1)) / cells.length
  b.rule(M, H - 91, CW, 'rgba(255,255,255,.45)')
  cells.forEach(([k, v], i) => {
    b.font(`400 12px ${SOFIA}`); b.text(k, M + i * (cw + 16), H - 66, '#fff')
    let l = []
    for (const z of [16, 14, 12, 10.5]) { b.font(`700 ${z}px ${SOFIA}`); l = b.lines(v, cw); if (l.length === 1) break }
    l.slice(0, 2).forEach((q, j) => b.text(q, M + i * (cw + 16), H - 47 + j * 13, '#fff'))
  })
  const ti = b.fit(f.title, (z) => `800 ${z}px ${COND}`, 205, 44, W - 68, 430, 0.84, -0.015)
  ti.lines.forEach((l, i) => b.text(l, 34, H - 124 - (ti.lines.length - 1 - i) * ti.size * 0.84, '#fff'))

  const next = () => { b.page(); b.y = 34 }
  const need = (h) => { if (b.y + h > H - 34) next() }
  next()
  if (f.intro) {
    b.font(`400 15.5px ${SOFIA}`)
    for (const l of b.lines(f.intro, CW)) { need(22); b.text(l, M, b.y + 15, INK); b.y += 22 }
    b.y += 18
  }
  for (const g of f.list) {
    need(58)
    b.rule(M, b.y, CW, INK, 1.5)
    b.y += 11
    const top = b.y, page = b.pages.length
    if (g.label) { b.font(`800 25px ${COND}`); b.lines(g.label, 138).forEach((l, i) => b.text(l, M, top + 21 + i * 24, INK)) }
    const tall = g.label ? (b.lines(g.label, 138).length * 24) : 0, x = M + 150
    for (const r of [...g.rows, ...(g.sub ? [{ what: f.w.sub, amt: g.sub, sub: true }] : [])]) {
      b.font(`${r.sub ? 600 : 400} 14px ${SOFIA}`)
      const l = b.lines(r.what, CW - 150 - (r.amt ? 90 : 0))
      need(l.length * 19 + 6)
      if (r.advance) b.box(x - 13, b.y + 7, 6, 6, 3, '#c98a12')
      l.forEach((s, i) => b.text(s, x, b.y + 15 + i * 19, INK))
      if (r.amt) { b.font(`700 14px ${SOFIA}`); b.text(r.amt, W - M, b.y + 15, INK, 'right') }
      b.y += l.length * 19 + 6
    }
    if (b.pages.length === page) b.y = Math.max(b.y, top + tall)
    b.y += 7
  }
  const bh = Math.max(98, f.sums.length * 20 + 38)
  need(bh + 24)
  b.y += 10
  b.rule(0, b.y, W, colour, bh)
  const n = b.fit(f.total, (z) => `800 ${z}px ${COND}`, 88, 40, 310, 80, 0.8); b.text(n.lines[0], M, b.y + bh / 2 + n.size * 0.33, on)
  b.font(`400 13px ${SOFIA}`)
  f.sums.forEach(([k, v], i) => { const yy = b.y + bh - 20 - (f.sums.length - 1 - i) * 20; b.text(v, W - M, yy, on, 'right'); b.text(k, W - M - 78, yy, on, 'right') })
  b.y += bh + 18
  const cols = (items, title) => {
    let rest = items
    if (title && items.length) { need(60); b.font(`800 22px ${COND}`); b.text(title, M, b.y + 16, INK); b.y += 28 }
    while (rest.length) { b.font(`400 11.5px ${SOFIA}`); need(40); const c = b.columns(rest, M, b.y, CW, H - 34 - b.y, 24, 16.5, 6, INK); c.draw(); b.y += c.h + 14; rest = c.rest; if (rest.length) next() }
  }
  cols(f.excluded, f.notTitle)
  cols(f.terms)
  if (f.contact) { need(20); b.font(`600 11.5px ${SOFIA}`); b.text(f.contact, M, b.y + 12, INK) }
  return b.pages
}

/* groups side by side, three to a row; four are two and two, not three and one alone */
const rowsOf = (list) => {
  if (list.length === 4) return [list.slice(0, 2), list.slice(2)]
  const out = []
  for (let i = 0; i < list.length; i += 3) out.push(list.slice(i, i + 3))
  return out
}
/* One row of groups, going on to the next page when it is taller than what is left. `o`: gap between groups, side
   padding, the letters, and how a group's ground and name are drawn */
function groupRow(b, row, f, o) {
  const n = row.length, gw = (o.w - o.gap * (n - 1)) / n, iw = gw - o.pad * 2
  const names = row.map((g) => { b.font(o.name); return g.label ? b.lines(g.label, iw).slice(0, 2) : [] })
  const hh = Math.max(...names.map((l) => l.length)) ? o.head + (Math.max(...names.map((l) => l.length)) - 1) * o.nameLh : 0
  let rest = row.map((g) => [...g.rows, ...(g.sub ? [{ what: f.w.sub, amt: g.sub, strong: true }] : [])])
  const bodies = (rr) => rr.map((rows) => groupBody(b, rows, iw, o.face, o.size, o.lh, o.after))
  while (rest.some((x) => x.length)) {
    const room = o.bottom - b.y - hh - o.pad * 2, all = bodies(rest)
    let now = rest
    if (Math.max(...all.map((x) => x.h)) > room) {
      const fits = all.map((x) => x.ends.filter((e) => e <= room).length)
      // a few lines at the foot of a page are not worth a cut, unless the page is a fresh one
      if (!b.fresh && (room < 130 || fits.some((k, i) => k < Math.min(3, rest[i].length)))) { o.next(); continue }
      now = rest.map((x, i) => x.slice(0, Math.max(1, fits[i])))
    }
    const body = bodies(now), h = Math.max(...body.map((x) => x.h)) + hh + o.pad * 2
    row.forEach((g, i) => {
      if (!now[i].length) return
      const x = o.x + i * (gw + o.gap)
      o.ground(x, b.y, gw, h, hh)
      b.font(o.name); names[i].forEach((l, k) => b.text(l, x + o.pad, b.y + o.pad + 12 + k * o.nameLh, o.nameInk))
      body[i].draw(x + o.pad, b.y + o.pad + hh, o.ink, o.amber)
    })
    b.y += h + o.below; b.fresh = false
    rest = rest.map((x, i) => x.slice(now[i].length))
    if (rest.some((x) => x.length)) o.next()
  }
}
function groupBody(b, list, w, face, size, lh, after) {
  const rows = list.map((r) => {
    b.font(`600 ${size}px ${face}`); const aw = r.amt ? b.c.measureText(r.amt).width + 8 : 0
    b.font(`${r.strong ? 600 : 400} ${size}px ${face}`)
    return { ...r, l: b.lines(r.what, w - aw) }
  })
  let sum = 0
  const ends = rows.map((r) => { sum += r.l.length * lh + after; return sum - after })
  return {
    h: ends[ends.length - 1] || 0, ends,
    draw(x, y, ink, amber) {
      let yy = y + lh * 0.75
      for (const r of rows) {
        b.font(`${r.strong ? 600 : 400} ${size}px ${face}`)
        r.l.forEach((s, i) => b.text(s, x, yy + i * lh, r.advance ? amber : ink))
        if (r.amt) { b.font(`600 ${size}px ${face}`); b.text(r.amt, x + w, yy, r.advance ? amber : ink, 'right') }
        yy += r.l.length * lh + after
      }
    },
  }
}

function magazine(f, img, colour, PH) {
  const INK = '#111111', GREY = '#6a6a6a', LINE = '#d9d9d9', b = book('#ffffff'), M = 36, CW = W - M * 2
  const next = () => { b.page(); b.y = 40; b.fresh = true }
  const need = (h) => { if (b.y + h > H - 32 + 0.5) next() }
  b.page()
  if (img) { b.photo(img, 0, 0, W, PH, colour, 0, 0.5); b.shade(0, 0, W, 80, [[0, 0.45], [1, 0]]) } else b.rule(0, 0, W, colour, 10)
  b.font(`600 11.5px ${MAN}`)
  b.text(f.company, M, img ? 37 : 44, img ? '#fff' : INK); b.text(f.date, W - M, img ? 37 : 44, img ? '#fff' : INK, 'right')
  b.y = img ? PH + 22 : 74
  const lw = f.intro ? 266 : CW, top = b.y
  const ti = b.fit(f.title, (z) => `300 ${z}px ${MAN}`, 66, 26, lw, 150, 0.98, -0.055)
  ti.lines.forEach((l, i) => b.text(l, M - 3, top + ti.size * 0.82 + i * ti.size * 0.98, INK))
  let left = ti.lines.length * ti.size * 0.98 + 8
  b.font(`400 13px ${MAN}`)
  if (f.client) { b.lines(`${f.w.offer} ${f.client}`, lw).forEach((l) => { b.text(l, M, top + left + 11, GREY); left += 18 }) }
  let right = 0
  if (f.intro) {
    b.font(`400 10.8px ${MAN}`)
    const x = M + lw + 26, l = b.lines(f.intro, W - M - x), fits = l.length * 16.6 < 420
    if (fits) { l.forEach((s, i) => b.text(s, x, top + 16 + i * 16.6, INK)); right = l.length * 16.6 + 8 } else {
      b.y = top + left + 10
      for (const s of b.lines(f.intro, CW)) { need(17); b.font(`400 10.8px ${MAN}`); b.text(s, M, b.y + 10, INK); b.y += 16.6 }
      left = 0
    }
  }
  b.y = (left ? top + Math.max(left, right) : b.y) + 22
  for (const row of rowsOf(f.list)) {
    groupRow(b, row, f, {
      x: M, w: CW, gap: 22, pad: 0, face: MAN, size: 11, lh: 15, after: 5.5, name: `700 13px ${MAN}`, nameLh: 16, head: 32, nameInk: INK, ink: INK, amber: '#a87008',
      below: 18, bottom: H - 32, next, ground: (x, y, w, h, hh) => { if (hh) b.rule(x, y + hh - 10, w, INK, 2) },
    })
  }
  const th = Math.max(74, f.sums.length * 18 + 24)
  need(th)
  b.rule(M, b.y, CW, LINE)
  const n = b.fit(f.total, (z) => `300 ${z}px ${MAN}`, 60, 28, 300, 70, 1, -0.055)
  b.text(n.lines[0], M - 2, b.y + th - 16, INK)
  b.font(`400 11.5px ${MAN}`)
  f.sums.forEach(([k, v], i) => { const yy = b.y + th - 18 - (f.sums.length - 1 - i) * 18; b.text(`${k}  ${v}`, W - M, yy, INK, 'right') })
  b.y += th + 6
  const cols = (items, title, foot) => {
    let rest = items
    if (title && items.length) { need(56); b.font(`700 12px ${MAN}`); b.text(title, M, b.y + 14, INK); b.y += 22 }
    while (rest.length) {
      b.font(`400 9.8px ${MAN}`); need(40)
      let c = b.columns(rest, M, b.y, CW, H - 32 - b.y, 26, 14.2, 5, '#444444')
      // the terms stand at the foot of the page when they fit whole
      if (foot && !c.rest.length && b.pages.length === 1) { b.y = Math.max(b.y, H - 32 - c.h); c = b.columns(rest, M, b.y, CW, H - 32 - b.y, 26, 14.2, 5, '#444444') }
      c.draw(); b.y += c.h + 12; rest = c.rest; if (rest.length) next()
    }
  }
  cols(f.excluded, f.notTitle)
  cols(f.contact ? [...f.terms, f.contact] : f.terms, '', true)
  return b.pages
}

function cards(f, img, colour, PH) {
  const INK = '#f4f2ec', SOFT = '#c4c1b9', TILE = '#1b1b1d', b = book('#0e0e0f'), M = 18, G = 9, P = 16, R = 20, CW = W - M * 2
  const on = '#161204'
  const next = () => { b.page(); b.y = M; b.fresh = true }
  const need = (h) => { if (b.y + h > H - M + 0.5) next() }
  next()
  b.fresh = false
  b.photo(img, M, b.y, CW, PH, colour, R, 0.55)
  b.shade(M, b.y, CW, PH, [[0, 0.5], [0.3, 0], [0.42, 0], [1, 0.8]], R)
  b.font(`500 12px ${TIGHT}`)
  b.text(f.company, M + P, b.y + 27, INK); b.text(f.date, W - M - P, b.y + 27, INK, 'right')
  const ti = b.fit(f.title, (z) => `500 ${z}px ${TIGHT}`, 82, 28, CW - P * 2, PH - 97, 0.92, -0.045), base = b.y + PH - (f.client ? 52 : 26)
  ti.lines.forEach((l, i) => b.text(l, M + P - 3, base - (ti.lines.length - 1 - i) * ti.size * 0.92, INK))
  b.font(`400 15px ${TIGHT}`)
  if (f.client) b.text(b.lines(`${f.w.offer} ${f.client}`, CW - P * 2)[0], M + P, b.y + PH - 20, INK)
  b.y += PH + G
  // the note and the total side by side; a long note takes the whole width under the total
  const half = (CW - G) / 2
  b.font(`400 11.3px ${TIGHT}`)
  const il = f.intro ? b.lines(f.intro, half - P * 2) : [], long = il.length > 16, th = 100 + f.sums.length * 17
  const rh = Math.max(th, il.length && !long ? il.length * 16.6 + P * 2 : 0), tx = il.length && !long ? M + half + G : M, tw = il.length && !long ? half : CW
  if (il.length && !long) { b.box(M, b.y, half, rh, R, TILE); il.forEach((s, i) => b.text(s, M + P, b.y + P + 11 + i * 16.6, INK)) }
  b.box(tx, b.y, tw, rh, R, colour)
  b.font(`500 12px ${TIGHT}`); b.text(f.w.total, tx + P, b.y + 26, on)
  const n = b.fit(f.total, (z) => `500 ${z}px ${TIGHT}`, 57, 26, tw - P * 2, 60, 1, -0.045); b.text(n.lines[0], tx + P - 2, b.y + 34 + n.size * 0.8, on)
  b.font(`400 12px ${TIGHT}`)
  f.sums.forEach(([k, v], i) => { const yy = b.y + rh - 16 - (f.sums.length - 1 - i) * 17; b.text(k, tx + P, yy, on); b.text(v, tx + tw - P, yy, on, 'right') })
  b.y += rh + G
  if (long) {
    let l = b.lines(f.intro, CW - P * 2)
    while (l.length) { need(80); const k = Math.max(1, Math.floor((H - M - b.y - P * 2) / 16.6)), now = l.slice(0, k); b.box(M, b.y, CW, now.length * 16.6 + P * 2, R, TILE); b.font(`400 11.3px ${TIGHT}`); now.forEach((s, i) => b.text(s, M + P, b.y + P + 11 + i * 16.6, INK)); b.y += now.length * 16.6 + P * 2 + G; l = l.slice(k); if (l.length) next() }
  }
  for (const row of rowsOf(f.list)) {
    groupRow(b, row, f, {
      x: M, w: CW, gap: G, pad: P, face: TIGHT, size: 11, lh: 15, after: 4, name: `600 15px ${TIGHT}`, nameLh: 17, head: 25, nameInk: INK, ink: '#d5d2ca', amber: '#e8b34a',
      below: G, bottom: H - M, next, ground: (x, y, w, h) => b.box(x, y, w, h, R, TILE),
    })
  }
  const card = (items, title, last) => {
    let rest = items, head = title
    while (rest.length) {
      need(90)
      const hh = head ? 26 : 0
      b.font(`400 10.6px ${TIGHT}`)
      const c = b.columns(rest, M + P, b.y + P + hh, CW - P * 2, H - M - b.y - P * 2 - hh, 24, 14.8, 5, SOFT)
      const h = last && !c.rest.length && b.pages.length === 1 ? H - M - b.y : c.h + hh + P * 2
      b.box(M, b.y, CW, h, R, TILE)
      if (head) { b.font(`600 15px ${TIGHT}`); b.text(head, M + P, b.y + P + 11, INK) }
      b.font(`400 10.6px ${TIGHT}`); c.draw()
      b.y += h + G; rest = c.rest; head = ''
      if (rest.length) next()
    }
  }
  card(f.excluded, f.notTitle)
  card(f.contact ? [...f.terms, f.contact] : f.terms, f.terms.length ? f.w.terms : '', true)
  return b.pages
}

/* The pages of one of the three looks: [{ canvas, width, height }] */
export async function renderStyle(style, d, t, groups, cur) {
  const f = estimateFacts(d, t, groups, cur)
  const [img] = await Promise.all([loadPhoto(PHOTO), loadStyleFonts(style, `${JSON.stringify(f.list)}${f.title}${f.intro}${f.terms.join('')}${f.client}${f.excluded.join('')}ΑΩαωάώ€0123456789`)])
  const colour = '#e2aa06'
  if (style === 'poster') return poster(f, img, colour)
  // the photo gives up some of its height when that keeps everything on one page
  const draw = style === 'cards' ? cards : magazine, tall = style === 'cards' ? [262, 235, 210, 185, 160] : [236, 210, 185, 160, 135]
  const first = draw(f, img, colour, tall[0])
  if (first.length < 2 || first.length > 3) return first
  for (const h of tall.slice(1)) { const p = draw(f, img, colour, h); if (p.length === 1) return p }
  return first
}
