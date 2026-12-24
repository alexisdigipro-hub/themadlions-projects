import { addDays, fromISODate, toISODate } from './dates.js'

/* When an invoice is to be paid (Alex, 24 Dec: "3 months, 5, 6: from the date I issued it, work it out and tell me"). */
export const DUE_MONTHS = [1, 2, 3, 4, 5, 6, 9, 12]

/* the same day n months later; a month without that day gives its last one (30 Nov + 3 = 28 Feb) */
export function monthsAfter(iso, n) {
  if (!iso) return ''
  const d = fromISODate(iso), last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate()
  return toISODate(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last)))
}
/* how many months the invoice gives, when its date is exactly that; 0 for a date picked by hand or none */
export const dueMonths = (inv) => (inv?.dueDate && inv.date ? DUE_MONTHS.find((n) => monthsAfter(inv.date, n) === inv.dueDate) || 0 : 0)
/* the payment date moves with the invoice's own date, when it was given in months */
export const withDate = (inv, date) => { const n = dueMonths(inv); return { ...inv, date, ...(n && date ? { dueDate: monthsAfter(date, n) } : {}) } }

/* unpaid invoices to be paid within a week, or already late, the oldest first */
export function dueInvoices(invoices, today = toISODate(new Date())) {
  return (invoices || []).filter((v) => v.dueDate && v.status !== 'paid' && v.dueDate <= addDays(today, 7)).sort((a, b) => a.dueDate.localeCompare(b.dueDate))
}
export function dueText(inv, today = toISODate(new Date())) {
  const n = Math.round((fromISODate(inv.dueDate) - fromISODate(today)) / 864e5)
  if (n === 0) return 'to be paid today'
  if (n === 1) return 'to be paid tomorrow'
  return n > 0 ? `to be paid in ${n} days` : `${-n} day${n === -1 ? '' : 's'} late`
}
