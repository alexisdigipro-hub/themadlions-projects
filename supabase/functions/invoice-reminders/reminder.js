// The payment reminder (Alex, 24 Dec 2026: "the day an invoice is due an email leaves from us, reminding them nicely").
// Which invoices, to whom and what it says: plain functions, read by the app (the window with its preview,
// components/InvoiceReminders.jsx) and by the Edge Function beside this file, so what Alex sees is what leaves.
import { C, FONT, esc, lines, wrap } from './frame.js'

export const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9α-ω]+/gi, '')
const round = (n) => Math.round((Number(n) || 0) * 100) / 100

/* {date} the day it is due, {invoices} "τιμολόγιο #404" or "τιμολόγια #404 και #405" */
export const REMINDER_TEXT = {
  subject: 'Υπενθύμιση πληρωμής, {invoices}',
  message: 'Καλημέρα σας,\n\nΕλπίζω να είστε καλά. Σας γράφω για μια μικρή υπενθύμιση: σήμερα, {date}, λήγει το παρακάτω τιμολόγιο.\n\nΘα το βρείτε στο κουμπί παρακάτω. Αν η πληρωμή έχει ήδη γίνει, αγνοήστε αυτό το μήνυμα.',
  messageMany: 'Καλημέρα σας,\n\nΕλπίζω να είστε καλά. Σας γράφω για μια μικρή υπενθύμιση: σήμερα, {date}, λήγουν τα παρακάτω τιμολόγια.\n\nΘα τα βρείτε στα κουμπιά παρακάτω. Αν η πληρωμή έχει ήδη γίνει, αγνοήστε αυτό το μήνυμα.',
  closing: 'Για οτιδήποτε χρειαστείτε, απαντήστε εδώ και θα σας εξυπηρετήσω αμέσως.\n\nΕυχαριστώ πολύ για τη συνεργασία,\nAlex Konstantinidis\nTHEMADLIONS',
}
/* the second and the third, which leave only when Alex says so (his words, 25 Dec). {on} "στις 5 Μαρτίου 2027" or "την 1η
   Ιανουαρίου 2027", {since} "τις …" or "την 1η …": the day it was due; {Invoices} as {invoices}, with a capital */
export const AGAIN_TEXT = [
  {
    subject: '{Invoices}, δεύτερη υπενθύμιση',
    message: 'Καλημέρα σας,\n\nΕπανέρχομαι για το παρακάτω τιμολόγιο, που έληξε {on} και δεν έχουμε δει ακόμα την πληρωμή του.',
    messageMany: 'Καλημέρα σας,\n\nΕπανέρχομαι για τα παρακάτω τιμολόγια, που έληξαν {on} και δεν έχουμε δει ακόμα την πληρωμή τους.',
    closing: 'Μπορείτε να μου πείτε πότε να την περιμένουμε; Αν λείπει κάτι από τη δική μας πλευρά, πείτε μου να το στείλω αμέσως.\n\nΕυχαριστώ πολύ,\nAlex Konstantinidis\nTHEMADLIONS',
  },
  {
    subject: '{Invoices}, εκκρεμεί η πληρωμή',
    message: 'Καλημέρα σας,\n\nΤο παρακάτω τιμολόγιο παραμένει ανεξόφλητο από {since}.',
    messageMany: 'Καλημέρα σας,\n\nΤα παρακάτω τιμολόγια παραμένουν ανεξόφλητα από {since}.',
    closing: 'Θα ήθελα να μου επιβεβαιώσετε σήμερα την ημερομηνία πληρωμής. Αν υπάρχει κάποιο θέμα, πάρτε με τηλέφωνο στο +30\u00a06936221010 να το λύσουμε.\n\nΕυχαριστώ,\nAlex Konstantinidis\nTHEMADLIONS',
  },
]
// n 1: the first never left (no address that day), so nothing is called a second reminder
export const againText = (n) => (n > 2 ? AGAIN_TEXT[1] : n === 2 ? AGAIN_TEXT[0] : {
  ...AGAIN_TEXT[0], subject: REMINDER_TEXT.subject,
  message: AGAIN_TEXT[0].message.replace('Επανέρχομαι', 'Σας γράφω'), messageMany: AGAIN_TEXT[0].messageMany.replace('Επανέρχομαι', 'Σας γράφω'),
})
/* how many days between one question and the next, and after how many emails the questions stop: then he picks up the phone */
export const ASK_EVERY = 2
export const ASK_MAX = 3

/* what is kept in finance.settings.invoiceReminders, over the text it starts with; off until Alex turns it on */
export const reminderSettings = (kept = {}) => ({ on: false, cc: [], amounts: true, ...REMINDER_TEXT, ...(kept || {}) })

/* what is still owed on an invoice: its total (as lib/invoice.js counts it) less a part already paid */
export function owedOn(inv) {
  const net = (inv.lines || []).reduce((a, l) => a + (l.qty === undefined || l.qty === null || l.qty === '' ? 1 : Number(l.qty) || 0) * (Number(l.unitPrice) || 0), 0)
  return round(net * (1 + Math.max(Number(inv.vatPct) || 0, 0) / 100) - (Number(inv.paidPart) || 0))
}
export const isOpen = (inv) => inv.status === 'sent' && !!inv.dueDate && owedOn(inv) > 0.004

export const clientOf = (inv, clients) => (clients || []).find((c) => (inv.clientId ? c.id === inv.clientId : norm(c.name) && norm(c.name) === norm(inv.recipient?.name))) || null
/* the client's finance addresses; without any, the one its invoices go to */
export function payEmails(client) {
  const list = (client?.payEmails || []).map((x) => String(x || '').trim()).filter((x) => EMAIL.test(x))
  if (list.length) return [...new Set(list)]
  return String(client?.email || '').split(/[,;\s]+/).filter((x) => EMAIL.test(x))
}

const sorted = (list) => [...list].sort((a, b) => String(a.number).localeCompare(String(b.number), undefined, { numeric: true }))
/* open invoices due from one day to another, one group for each client and day: one group is one email */
export function reminderGroups(invoices, clients, from, to = from) {
  const by = new Map()
  for (const inv of invoices || []) {
    if (!isOpen(inv) || inv.dueDate < from || inv.dueDate > to) continue
    const client = clientOf(inv, clients)
    const key = `${inv.dueDate}|${client?.id || norm(inv.recipient?.name) || inv.id}`
    if (!by.has(key)) by.set(key, { key, due: inv.dueDate, name: client?.name || inv.recipient?.name || '', to: payEmails(client), invoices: [] })
    by.get(key).invoices.push(inv)
  }
  return [...by.values()]
    .map((g) => ({ ...g, invoices: sorted(g.invoices) }))
    .sort((a, b) => a.due.localeCompare(b.due) || a.name.localeCompare(b.name))
}

const plus = (iso, n) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10)
/* Unpaid, and two days since it was due, since the last email or since Alex said Not now: one group a client, to ask
   him about. rows: invoice_reminders; dayOf turns their time into a day. n is the number of the email that would leave. */
export function followUps(invoices, clients, rows, today, dayOf, kinds = ['client', 'again', 'later']) {
  const before = plus(today, -ASK_EVERY), by = new Map()
  for (const inv of invoices || []) {
    if (!isOpen(inv) || inv.dueDate > before) continue
    const mine = (rows || []).filter((r) => r.invoice_id === inv.id && r.status !== 'failed')
    if (mine.some((r) => kinds.includes(r.kind) && dayOf(r.at) > before)) continue
    const mails = mine.filter((r) => r.kind === 'client' || r.kind === 'again').length
    if (mails >= ASK_MAX) continue
    const client = clientOf(inv, clients), key = client?.id || norm(inv.recipient?.name) || inv.id
    if (!by.has(key)) by.set(key, { key, due: inv.dueDate, name: client?.name || inv.recipient?.name || '', to: payEmails(client), invoices: [], n: 0 })
    const g = by.get(key)
    g.invoices.push(inv); g.n = Math.max(g.n, mails + 1); if (inv.dueDate < g.due) g.due = inv.dueDate
  }
  return [...by.values()].map((g) => ({ ...g, invoices: sorted(g.invoices) })).sort((a, b) => a.due.localeCompare(b.due))
}

const MONTHS = ['Ιανουαρίου', 'Φεβρουαρίου', 'Μαρτίου', 'Απριλίου', 'Μαΐου', 'Ιουνίου', 'Ιουλίου', 'Αυγούστου', 'Σεπτεμβρίου', 'Οκτωβρίου', 'Νοεμβρίου', 'Δεκεμβρίου']
export const greekDate = (iso) => { const [y, m, d] = String(iso || '').split('-').map(Number); return m ? `${d === 1 ? '1η' : d} ${MONTHS[m - 1]} ${y}` : '' }
const amount = (n, cur) => new Intl.NumberFormat('el-GR', { style: 'currency', currency: cur || 'EUR' }).format(n)
const what = (inv) => inv.projectTitle || [...new Set((inv.lines || []).map((l) => String(l.project || l.description || '').trim()).filter(Boolean))].join(', ')

/* the words in braces, for this group */
export function fillWords(group, text) {
  const many = group.invoices.length > 1
  const nos = group.invoices.map((x) => `#${x.number}`)
  const names = many ? `τιμολόγια ${nos.slice(0, -1).join(', ')} και ${nos[nos.length - 1]}` : `τιμολόγιο ${nos[0] || ''}`
  const days = [...new Set(group.invoices.map((x) => x.dueDate || group.due))].sort(), say = (many, first) => days.map((d) => `${d.endsWith('-01') ? first : many} ${greekDate(d)}`).join(' και ')
  const words = { date: days.map(greekDate).join(' και '), on: say('στις', 'την'), since: say('τις', 'την'), invoices: names, Invoices: `Τ${names.slice(1)}` }
  return String(text ?? '').replace(/\{(date|on|since|invoices|Invoices)\}/g, (_, k) => words[k])
}

/* one email for one group; links: { invoice id: its public page } */
export function reminderEmail(group, links = {}, kept = {}, company = 'THEMADLIONS') {
  const v = reminderSettings(kept), many = group.invoices.length > 1
  const fill = (t) => fillWords(group, t)
  const subject = fill(v.subject).replace(/\s+/g, ' ').trim(), message = fill(many ? v.messageMany : v.message), closing = fill(v.closing)
  const co = group.invoices[0]?.company || {}
  const bank = [['ACCOUNT NAME', co.providerName], ['BANK', co.bankName], ['IBAN', co.bankIban], ['BIC / SWIFT', co.bankBic]].filter((r) => r[1])
  const rows = group.invoices.map((inv) => ({ no: `#${inv.number}`, what: what(inv), sum: v.amounts ? amount(owedOn(inv), inv.currency) : '', url: links[inv.id] || '' }))
  // the letter is the email (Alex, 25 Dec: "the weight on the text, the invoice and the amounts small"): his words large
  // and from the left, like a letter; under a hairline the invoices, a line each, and the account, small and grey
  const left = (style, inner) => `<tr><td align="left" style="font-family:${FONT};text-align:left;${style}">${inner}</td></tr>`
  const letter = [message, closing].filter(Boolean).join('\n\n')
  const line = (r) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="left" valign="middle" style="padding:9px 12px 9px 0;font-family:${FONT};text-align:left;font-size:12.5px;line-height:1.5;color:${C.muted};">${esc(r.no)}${r.sum ? ` · ${esc(r.sum)}` : ''}${r.what ? `<br>${esc(r.what)}` : ''}</td>
${r.url ? `<td align="right" valign="middle" width="96" style="padding:9px 0;"><a href="${esc(r.url)}" target="_blank" style="display:inline-block;padding:8px 16px;font-family:${FONT};font-size:12px;font-weight:600;color:${C.text};text-decoration:none;background-color:${C.tile};border:1px solid ${C.line};border-radius:999px;white-space:nowrap;">Download</a></td>` : ''}</tr></table>`
  const html = wrap(subject, `${left(`color:${C.text};font-size:18px;line-height:1.65;padding:10px 8px 34px;`, lines(letter))}
${left(`border-top:1px solid ${C.line};padding:12px 8px 0;`, rows.map(line).join('\n'))}
${bank.length ? left(`color:${C.muted};font-size:12px;line-height:1.7;padding:12px 8px 0;`, `${esc(bank.filter(([k]) => k === 'ACCOUNT NAME' || k === 'BANK').map((r) => r[1]).join(' · '))}<br>${bank.filter(([k]) => k !== 'ACCOUNT NAME' && k !== 'BANK').map(([k, val]) => `${k === 'IBAN' ? 'IBAN' : 'BIC'} <span style="color:${C.text};">${esc(val)}</span>`).join(' · ')}`) : ''}
`, company)
  const text = [letter, '', '--', ...rows.map((r) => [r.no, r.what, r.sum].filter(Boolean).join(' · ') + (r.url ? `\n${r.url}` : '')), '', ...bank.map(([k, val]) => `${k}: ${val}`)].join('\n').replace(/\n{3,}/g, '\n\n').trim()
  return { subject, html, text }
}
