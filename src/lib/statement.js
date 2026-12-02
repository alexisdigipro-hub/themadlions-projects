/* A client's statement ("Καρτέλα πελάτη", Alex, 2 Dec 2026): every invoice issued to a client and every payment
   the client sent (Finance receipts, read from the bank), in date order with the balance after each one; the
   invoices still open (from each invoice's paid tick, less any part already paid) with the days since issue,
   and how old the open balance is. Receipts are kept apart from Finance > Transactions, so nothing counts twice. */
import { invoiceTotals } from './invoice.js'

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9α-ω]+/gi, '')
const DAY = 86400000
export const daysBetween = (a, b) => Math.max(0, Math.round((new Date(`${b}T00:00`) - new Date(`${a}T00:00`)) / DAY))
export const shortNo = (n) => { const s = String(n || ''); return s.length > 6 && /^10+/.test(s) ? String(Number(s.slice(-4))) : s }

// Which invoices belong to the client: its id, or (for an invoice made before clients were saved) the same name.
export function invoicesOf(fin, client) {
  const key = norm(client?.name)
  return (fin.invoices || []).filter((inv) => (inv.clientId ? inv.clientId === client.id : key && norm(inv.recipient?.name) === key))
}
export const receiptsOf = (fin, client) => (fin.receipts || []).filter((r) => r.clientId === client.id)

export function clientStatement(fin, client, asOf = new Date().toISOString().slice(0, 10)) {
  const invoices = invoicesOf(fin, client).filter((inv) => (inv.date || '') <= asOf)
    .map((inv) => ({ inv, total: invoiceTotals(inv).total }))
  const receipts = receiptsOf(fin, client).filter((r) => (r.date || '') <= asOf)
  const rows = [
    ...invoices.map(({ inv, total }) => ({ kind: 'invoice', date: inv.date || '', no: shortNo(inv.number), text: invoiceText(inv), debit: total, id: inv.id })),
    ...receipts.map((r) => ({ kind: r.type === 'payment' || !r.type ? 'payment' : r.type, date: r.date || '', no: '', text: r.note || '', credit: Number(r.amount) || 0, id: r.id })),
  ].sort((a, b) => a.date.localeCompare(b.date) || (a.kind === 'invoice' ? -1 : 1) - (b.kind === 'invoice' ? -1 : 1) || String(a.no).localeCompare(String(b.no), undefined, { numeric: true }))
  let bal = 0
  for (const r of rows) { bal += (r.debit || 0) - (r.credit || 0); r.balance = round(bal) }
  const invoiced = round(invoices.reduce((s, x) => s + x.total, 0))
  const paid = receipts.filter((r) => (r.type || 'payment') === 'payment')
  const received = round(paid.reduce((s, r) => s + (Number(r.amount) || 0), 0))
  const adjusted = round(receipts.filter((r) => r.type && r.type !== 'payment').reduce((s, r) => s + (Number(r.amount) || 0), 0))
  const balance = round(invoiced - received - adjusted)
  const open = invoices.filter(({ inv }) => inv.status !== 'paid' && inv.status !== 'draft')
    .map(({ inv, total }) => ({ id: inv.id, no: shortNo(inv.number), date: inv.date, text: invoiceText(inv), total, open: round(total - (Number(inv.paidPart) || 0)), days: daysBetween(inv.date, asOf), dueDate: inv.dueDate || '' }))
    .filter((o) => o.open > 0.004)
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
  const openSum = round(open.reduce((s, o) => s + o.open, 0))
  const BUCKETS = [[0, 30], [31, 60], [61, 90], [91, 180], [181, Infinity]]
  const ageing = BUCKETS.map(([a, b]) => ({ from: a, to: b, sum: round(open.filter((o) => o.days >= a && o.days <= b).reduce((s, o) => s + o.open, 0)) }))
  const nos = invoices.map((x) => shortNo(x.inv.number)).filter(Boolean).sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }))
  return {
    client, asOf, rows, open, ageing, invoiced, received, adjusted, balance, openSum,
    // the open list comes from the paid ticks, the balance from the payments: when they disagree, say so in the app
    mismatch: Math.abs(openSum - balance) > 0.5,
    count: invoices.length, payments: paid.length, firstNo: nos[0] || '', lastNo: nos[nos.length - 1] || '',
    from: rows[0]?.date || '', lastPayment: paid.map((r) => r.date).sort().pop() || '',
    currency: invoices[0]?.inv.currency || 'EUR',
  }
}

// One line for an invoice, as on Alex's sample: the artist and song. A line's project when it has one, else its
// description without the service words in front ("VIDEO EDIT & COLOR CORECTION ..."); several lines joined.
const SERVICE = /^(VIDEO\s+)?EDIT(ING)?(\s+VIDEO)?\s*(&|AND)\s*COLOU?R?\s*(GRADE|GRADING|CORR?ECTION)?\s*-?\s*/i
export function invoiceText(inv) {
  const lines = (inv.lines || []).filter((x) => (x.description || '').trim() || (x.project || '').trim())
  const parts = lines.map((l) => (l.project || '').trim() || (l.description || '').trim().replace(SERVICE, '') || (l.description || '').trim())
  const uniq = [...new Set(parts.filter(Boolean))]
  return (uniq.join(', ') || inv.projectTitle || '').trim()
}

const round = (n) => Math.round((Number(n) || 0) * 100) / 100
