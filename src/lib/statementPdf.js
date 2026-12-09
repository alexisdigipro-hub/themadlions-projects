import { previewInApp, showPages } from './pageViewer.js'
/* The client statement as an A4 PDF in the look of Alex's own sample (2 Dec 2026): dark navy pages, gold for
   what matters, three cards on top (invoiced, received, balance), the open invoices with the days since issue,
   how old the balance is, the bank details, then every invoice and payment in date order with the running
   balance, flowing over as many pages as it needs. Drawn on canvases (Greek renders from the browser's fonts)
   and wrapped in the same hand-made PDF container the invoices use. Greek or English. */
import { buildPdf, canvasToJpegBytes } from './estimatePdf.js'

const W = 595.28
const H = 841.89
const M = 40
const CW = W - M * 2
const SCALE = 2
const BG = '#0b0f17'
const CARD = '#151a24'
const ROW = '#121722'
const LINE = '#232a37'
const INK = '#eef0f4'
const MUTED = '#8b93a3'
const GOLD = '#c9a35b'
const GREEN = '#7cc59a'
const FONT = "'Sofia Sans', 'Inter', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif"

const T = {
  el: {
    title: 'Καρτέλα πελάτη', range: (a, b) => `Τιμολόγια και εισπράξεις από ${a} έως ${b}.`, date: 'Ημερομηνία',
    issuer: 'ΕΚΔΟΤΗΣ', client: 'ΠΕΛΑΤΗΣ', invoiced: 'ΤΙΜΟΛΟΓΗΜΕΝΑ', received: 'ΕΙΣΠΡΑΓΜΕΝΑ', balance: 'ΥΠΟΛΟΙΠΟ ΠΡΟΣ ΕΞΟΦΛΗΣΗ',
    invSub: (n, a, b) => `${n} τιμολόγια${a ? `, #${a} έως #${b}` : ''}`, recSub: (n, d) => `${n} πληρωμές${d ? `, τελευταία ${d}` : ''}`,
    adjSub: (v) => `και ${v} κρατήσεις`, balSub: (d) => `στις ${d}`,
    open: 'Ανεξόφλητα τιμολόγια', openSub: 'Τα τιμολόγια που μένουν ανοιχτά, με τις ημέρες από την έκδοσή τους.',
    no: 'ΑΡ.', dt: 'ΗΜΕΡΟΜΗΝΙΑ', desc: 'ΠΕΡΙΓΡΑΦΗ', days: 'ΗΜΕΡΕΣ ΑΠΟ ΕΚΔΟΣΗ', due: 'ΑΝΕΞΟΦΛΗΤΟ', of: 'από',
    openTotal: 'Σύνολο ανεξόφλητων', none: 'Δεν υπάρχουν ανεξόφλητα τιμολόγια.',
    age: 'Παλαιότητα υπολοίπου', ageSub: 'Ημέρες από την ημερομηνία έκδοσης.',
    buckets: ['0 έως 30 ημέρες', '31 έως 60 ημέρες', '61 έως 90 ημέρες', '91 έως 180 ημέρες', 'Πάνω από 180 ημέρες'],
    pay: 'Στοιχεία πληρωμής', paySub: 'Παρακαλούμε για την εξόφληση στον παρακάτω λογαριασμό.',
    holder: 'Δικαιούχος', bank: 'Τράπεζα',
    ledger: 'Αναλυτική κίνηση λογαριασμού', ledgerSub: 'Όλα τα τιμολόγια και όλες οι εισπράξεις κατά χρονολογική σειρά, με το υπόλοιπο μετά από κάθε κίνηση.',
    move: 'ΚΙΝΗΣΗ', inv: 'ΤΙΜΟΛΟΓΙΟ', rec: 'ΕΙΣΠΡΑΞΗ', bal: 'ΥΠΟΛΟΙΠΟ',
    kInvoice: 'Τιμολόγιο', kPayment: 'Είσπραξη', kWithholding: 'Κράτηση', kFee: 'Έξοδα τράπεζας', totals: 'Σύνολα',
    foot: 'Καρτέλα πελάτη', locale: 'el-GR',
  },
  en: {
    title: 'Client statement', range: (a, b) => `Invoices and payments from ${a} to ${b}.`, date: 'Date',
    issuer: 'ISSUED BY', client: 'CLIENT', invoiced: 'INVOICED', received: 'RECEIVED', balance: 'BALANCE DUE',
    invSub: (n, a, b) => `${n} invoices${a ? `, #${a} to #${b}` : ''}`, recSub: (n, d) => `${n} payments${d ? `, last ${d}` : ''}`,
    adjSub: (v) => `and ${v} withheld`, balSub: (d) => `as of ${d}`,
    open: 'Open invoices', openSub: 'Invoices still open, with the days since each was issued.',
    no: 'NO.', dt: 'DATE', desc: 'DESCRIPTION', days: 'DAYS SINCE ISSUE', due: 'OPEN', of: 'of',
    openTotal: 'Total open', none: 'No open invoices.',
    age: 'Age of the balance', ageSub: 'Days since the date of issue.',
    buckets: ['0 to 30 days', '31 to 60 days', '61 to 90 days', '91 to 180 days', 'Over 180 days'],
    pay: 'Payment details', paySub: 'Please settle to the account below.',
    holder: 'Account holder', bank: 'Bank',
    ledger: 'Account activity', ledgerSub: 'Every invoice and every payment in date order, with the balance after each one.',
    move: 'ENTRY', inv: 'INVOICE', rec: 'PAYMENT', bal: 'BALANCE',
    kInvoice: 'Invoice', kPayment: 'Payment', kWithholding: 'Tax withheld', kFee: 'Bank charges', totals: 'Totals',
    foot: 'Client statement', locale: 'en-GB',
  },
}

function wrap(ctx, text, maxW) {
  const words = String(text || '').split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  for (const w of words) {
    const next = line ? `${line} ${w}` : w
    if (line && ctx.measureText(next).width > maxW) { lines.push(line); line = w } else line = next
  }
  if (line) lines.push(line)
  return lines.length ? lines : ['']
}
function fit(ctx, s, maxW) {
  s = String(s || '')
  if (ctx.measureText(s).width <= maxW) return s
  while (s.length > 1 && ctx.measureText(`${s}…`).width > maxW) s = s.slice(0, -1)
  return `${s.trim()}…`
}
function rr(ctx, x, y, w, h, r) {
  ctx.beginPath()
  if (ctx.roundRect) { ctx.roundRect(x, y, w, h, r); return }
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath()
}

export async function renderStatement(st, profile = {}, lang = 'el') {
  const t = T[lang] || T.el
  const fmt = (n) => `${new Intl.NumberFormat(t.locale, { minimumFractionDigits: Math.round(n * 100) % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(n || 0)} €`
  const dmy = (iso) => (iso ? iso.split('-').reverse().join('/') : '')
  try { if (document.fonts) { await document.fonts.load(`700 15px 'Sofia Sans'`); await document.fonts.load(`400 10px 'Sofia Sans'`); await document.fonts.load(`300 30px 'Sofia Sans'`); await document.fonts.ready } } catch {}
  const pages = []
  let ctx, y
  const right = M + CW
  const clientName = st.client?.name || ''
  const newPage = () => {
    const c = document.createElement('canvas')
    c.width = Math.round(W * SCALE); c.height = Math.round(H * SCALE)
    ctx = c.getContext('2d'); ctx.scale(SCALE, SCALE)
    ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H)
    ctx.textBaseline = 'alphabetic'
    pages.push({ c, ctx })
    y = M
  }
  const text = (s, x, yy, { size = 10, weight = 400, color = INK, align = 'left' } = {}) => { ctx.font = `${weight} ${size}px ${FONT}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(s, x, yy) }
  const rule = (yy, color = LINE, w = 1, x0 = M, x1 = right) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, yy); ctx.lineTo(x1, yy); ctx.stroke() }

  // ---- page 1: header ----
  newPage()
  ctx.strokeStyle = GOLD; ctx.lineWidth = 1.6; rr(ctx, M, y - 1, 16, 9, 4.5); ctx.stroke()
  text((profile.companyName && profile.companyName.length < 22 ? profile.companyName : 'THEMADLIONS').toUpperCase(), M + 24, y + 8, { size: 13, weight: 800 })
  text([profile.providerAddress, profile.web].filter(Boolean).join(' · '), M, y + 24, { size: 8, color: MUTED })
  text(t.date, right, y + 2, { size: 8, color: MUTED, align: 'right' })
  text(dmy(st.asOf), right, y + 18, { size: 12, weight: 800, align: 'right' })
  y += 36; rule(y)
  y += 42
  text(t.title, M, y, { size: 30, weight: 300 })
  y += 18
  text(t.range(dmy(st.from || st.asOf), dmy(st.asOf)), M, y, { size: 9.5, color: MUTED })
  y += 30

  // ---- issuer / client ----
  const colW = (CW - 30) / 2
  const party = (x, label, name, address, vat) => {
    let yy = y
    text(label, x, yy, { size: 7.5, weight: 700, color: GOLD }); yy += 16
    ctx.font = `800 11.5px ${FONT}`
    for (const l of wrap(ctx, name, colW)) { text(l, x, yy, { size: 11.5, weight: 800 }); yy += 14 }
    ctx.font = `400 9px ${FONT}`
    for (const l of wrap(ctx, address, colW)) { text(l, x, yy, { size: 9, color: MUTED }); yy += 12 }
    if (vat) { text(`VAT No ${vat}`, x, yy, { size: 9, color: MUTED }); yy += 12 }
    return yy
  }
  y = Math.max(party(M, t.issuer, profile.providerName || '', profile.providerAddress || '', profile.providerVatNo || ''), party(M + colW + 30, t.client, clientName, st.client?.address || '', st.client?.vatNo || '')) + 20

  // ---- three cards ----
  const cw = (CW - 24) / 3
  const cards = [
    [t.invoiced, fmt(st.invoiced), t.invSub(st.count, st.firstNo, st.lastNo), false],
    [t.received, fmt(st.received), [t.recSub(st.payments, dmy(st.lastPayment)), st.adjusted ? t.adjSub(fmt(st.adjusted)) : ''].filter(Boolean).join(', '), false],
    [t.balance, fmt(st.balance), t.balSub(dmy(st.asOf)), true],
  ]
  cards.forEach(([label, val, sub, gold], i) => {
    const x = M + i * (cw + 12)
    ctx.fillStyle = gold ? '#1c1912' : CARD; rr(ctx, x, y, cw, 82, 10); ctx.fill()
    ctx.strokeStyle = gold ? GOLD : LINE; ctx.lineWidth = gold ? 1 : 0.8; rr(ctx, x, y, cw, 82, 10); ctx.stroke()
    text(label, x + 14, y + 20, { size: 7.5, weight: 700, color: gold ? GOLD : MUTED })
    text(val, x + 14, y + 46, { size: 20, weight: 800, color: gold ? GOLD : INK })
    ctx.font = `400 8px ${FONT}`
    wrap(ctx, sub, cw - 28).slice(0, 2).forEach((l, k) => text(l, x + 14, y + 62 + k * 10, { size: 8, color: MUTED }))
  })
  y += 82 + 30

  // ---- open invoices ----
  text(t.open, M, y, { size: 13, weight: 800 }); y += 14
  text(t.openSub, M, y, { size: 8.5, color: MUTED }); y += 20
  const cNo = M + 8, cDt = M + 52, cDesc = M + 118, cDays = right - 118, cDue = right - 8
  const head = (cols) => { cols.forEach(([s, x, a]) => text(s, x, y, { size: 7, weight: 700, color: MUTED, align: a })); y += 7; rule(y, GOLD, 1); y += 4 }
  if (st.open.length) {
    head([[t.no, cNo], [t.dt, cDt], [t.desc, cDesc], [t.days, cDays, 'right'], [t.due, cDue, 'right']])
    for (const o of st.open) {
      ctx.font = `400 9.5px ${FONT}`
      const lines = [fit(ctx, o.text, cDays - 60 - cDesc)]
      const h = 23
      text(`#${o.no}`, cNo, y + 15, { size: 9.5, weight: 800 })
      text(dmy(o.date), cDt, y + 15, { size: 9.5 })
      lines.forEach((l, k) => text(l, cDesc, y + 15 + k * 12, { size: 9.5 }))
      text(String(o.days), cDays, y + 15, { size: 9.5, align: 'right' })
      if (o.open < o.total - 0.004) {
        ctx.font = `400 7.5px ${FONT}`; const ofW = ctx.measureText(`${t.of} ${fmt(o.total)}`).width
        text(`${t.of} ${fmt(o.total)}`, cDue, y + 15, { size: 7.5, color: MUTED, align: 'right' })
        text(fmt(o.open), cDue - ofW - 5, y + 15, { size: 9.5, weight: 800, align: 'right' })
      } else text(fmt(o.open), cDue, y + 15, { size: 9.5, weight: 800, align: 'right' })
      y += h; rule(y)
    }
    y += 18
    text(t.openTotal, cNo, y, { size: 11, weight: 800, color: GOLD })
    text(fmt(st.openSum), cDue, y, { size: 11, weight: 800, color: GOLD, align: 'right' })
    y += 30
  } else { text(t.none, M, y + 6, { size: 9.5, color: MUTED }); y += 30 }

  // ---- ageing (left) and payment details (right) ----
  if (y > H - 200) { newPage() }
  const half = (CW - 30) / 2
  const xr = M + half + 30
  let yl = y, yr = y
  text(t.age, M, yl, { size: 13, weight: 800 }); yl += 14
  text(t.ageSub, M, yl, { size: 8.5, color: MUTED }); yl += 18
  const maxA = Math.max(1, ...st.ageing.map((a) => a.sum))
  st.ageing.forEach((a, i) => {
    text(t.buckets[i], M, yl, { size: 8.5, color: MUTED })
    const bx = M + 98, bw = half - 98 - 70
    ctx.fillStyle = '#1d2330'; rr(ctx, bx, yl - 6, bw, 6, 3); ctx.fill()
    if (a.sum > 0) { ctx.fillStyle = GOLD; rr(ctx, bx, yl - 6, Math.max(8, bw * (a.sum / maxA)), 6, 3); ctx.fill() }
    text(fmt(a.sum), M + half, yl, { size: 9, weight: 800, align: 'right' })
    yl += 17
  })
  text(t.pay, xr, yr, { size: 13, weight: 800 }); yr += 14
  ctx.font = `400 8.5px ${FONT}`
  wrap(ctx, t.paySub, half).forEach((l) => { text(l, xr, yr, { size: 8.5, color: MUTED }); yr += 11 })
  yr += 8
  const pay = [[t.holder, profile.providerName], [t.bank, profile.bankName], ['IBAN', profile.bankIban], ['BIC / SWIFT', profile.bankBic]].filter((p) => p[1])
  const boxH = 22 + pay.length * 15
  ctx.fillStyle = CARD; rr(ctx, xr, yr, half, boxH, 10); ctx.fill()
  ctx.strokeStyle = LINE; ctx.lineWidth = 0.8; rr(ctx, xr, yr, half, boxH, 10); ctx.stroke()
  pay.forEach(([k, v], i) => {
    const yy = yr + 20 + i * 15
    ctx.font = `800 9px ${FONT}`; const kw = ctx.measureText(`${k}: `).width
    text(`${k}:`, xr + 14, yy, { size: 9, weight: 800 })
    text(v, xr + 14 + kw, yy, { size: 9 })
  })
  y = Math.max(yl, yr + boxH) + 24
  ctx.fillStyle = GOLD; ctx.fillRect(M, y, CW, 2)

  // ---- the ledger: under the rest when there is room, else from a new page ----
  if (y > H - 220) newPage(); else y += 34
  text(t.ledger, M, y + 6, { size: 13, weight: 800 }); y += 20
  text(t.ledgerSub, M, y, { size: 8.5, color: MUTED }); y += 22
  const lDt = M + 6, lKind = M + 62, lNo = M + 124, lDesc = M + 160, lInv = right - 152, lRec = right - 80, lBal = right - 6
  const ledgerHead = () => {
    ;[[t.dt, lDt], [t.move, lKind], [t.no, lNo], [t.desc, lDesc], [t.inv, lInv, 'right'], [t.rec, lRec, 'right'], [t.bal, lBal, 'right']].forEach(([s, x, a]) => text(s, x, y, { size: 7, weight: 700, color: MUTED, align: a }))
    y += 7; rule(y, GOLD, 1); y += 2
  }
  ledgerHead()
  let year = ''
  const kindName = { invoice: t.kInvoice, payment: t.kPayment, withholding: t.kWithholding, fee: t.kFee }
  for (const r of st.rows) {
    const yr4 = r.date.slice(0, 4)
    ctx.font = `400 8.5px ${FONT}`
    const lines = [fit(ctx, r.text, lInv - 64 - lDesc)]
    const h = 10 + lines.length * 11.5 + (yr4 !== year ? 22 : 0)
    if (y + h > H - 60) { newPage(); ledgerHead(); year = '' }
    if (yr4 !== year) {
      year = yr4
      ctx.fillStyle = '#161c28'; ctx.fillRect(M, y, CW, 20)
      text(yr4, lDt, y + 14, { size: 9.5, weight: 800, color: GOLD })
      y += 20
    }
    if (r.kind !== 'invoice') { ctx.fillStyle = ROW; ctx.fillRect(M, y, CW, 10 + lines.length * 11.5) }
    const by = y + 14
    text(dmy(r.date), lDt, by, { size: 8.5, color: '#c6cbd5' })
    text(kindName[r.kind] || r.kind, lKind, by, { size: 8.5, weight: r.kind === 'invoice' ? 400 : 700, color: r.kind === 'invoice' ? '#c6cbd5' : r.kind === 'payment' ? GREEN : GOLD })
    if (r.no) text(`#${r.no}`, lNo, by, { size: 8.5, weight: 800 })
    lines.forEach((l, k) => text(l, lDesc, by + k * 11.5, { size: 8.5 }))
    if (r.debit) text(fmt(r.debit), lInv, by, { size: 8.5, align: 'right' })
    if (r.credit) text(fmt(r.credit), lRec, by, { size: 8.5, align: 'right' })
    text(fmt(r.balance), lBal, by, { size: 8.5, weight: 800, align: 'right' })
    y += 10 + lines.length * 11.5
    rule(y)
  }
  if (y > H - 80) newPage()
  y += 6; rule(y, GOLD, 1); y += 20
  text(t.totals, lDt, y, { size: 12, weight: 800, color: GOLD })
  text(fmt(st.invoiced), lInv, y, { size: 10, weight: 800, color: GOLD, align: 'right' })
  text(fmt(st.received + st.adjusted), lRec, y, { size: 10, weight: 800, color: GOLD, align: 'right' })
  text(fmt(st.balance), lBal, y, { size: 10, weight: 800, color: GOLD, align: 'right' })

  // ---- the foot of every page ----
  pages.forEach((p, i) => {
    ctx = p.ctx
    text(`${profile.providerName || ''} · ${t.foot} ${clientName} · ${dmy(st.asOf)}`, M, H - 24, { size: 7.5, color: '#5d6574' })
    text(`${i + 1} / ${pages.length}`, right, H - 24, { size: 7.5, color: '#5d6574', align: 'right' })
  })
  return pages.map((p) => p.c)
}

async function toPdf(st, profile, lang) {
  const canvases = await renderStatement(st, profile, lang)
  const pages = []
  for (const c of canvases) pages.push({ bytes: await canvasToJpegBytes(c, 0.9), width: c.width, height: c.height })
  return new Blob([buildPdf(pages)], { type: 'application/pdf' })
}

export const statementFilename = (st, lang = 'el') => `${lang === 'en' ? 'Statement' : 'Kartela'} - ${(st.client?.name || 'Client').replace(/[\\/:*?"<>|]+/g, ' ').trim()} - ${st.asOf}.pdf`

export async function downloadStatementPdf(st, profile, lang = 'el') {
  const url = URL.createObjectURL(await toPdf(st, profile, lang))
  const a = document.createElement('a')
  a.href = url; a.download = statementFilename(st, lang)
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

export async function previewStatementPdf(st, profile, lang = 'el') {
  if (previewInApp()) { showPages(await renderStatement(st, profile, lang), { title: statementFilename(st, lang).replace(/\.pdf$/, ''), onDownload: () => downloadStatementPdf(st, profile, lang) }); return }
  window.open(URL.createObjectURL(await toPdf(st, profile, lang)), '_blank')
}

// For a share sheet / email attachment: the PDF as a File.
export async function statementFile(st, profile, lang = 'el') {
  return new File([await toPdf(st, profile, lang)], statementFilename(st, lang), { type: 'application/pdf' })
}
