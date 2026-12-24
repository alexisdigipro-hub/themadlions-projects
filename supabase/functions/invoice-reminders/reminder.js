// The payment reminder (Alex, 24 Dec 2026: "the day an invoice is due an email leaves from us, reminding them nicely").
// Which invoices, to whom and what it says: plain functions, read by the app (the window with its preview,
// components/InvoiceReminders.jsx) and by the Edge Function beside this file, so what Alex sees is what leaves.
import { HUB, esc } from './frame.js'

export const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9α-ω]+/gi, '')
const round = (n) => Math.round((Number(n) || 0) * 100) / 100

/* {date} the day it is due, {invoices} "τιμολόγιο #404" or "τιμολόγια #404 και #405", {their} "του" or "τους".
   message stands over the invoices and their buttons, closing under them (Alex, 25 Dec); the company speaks, politely */
export const REMINDER_TEXT = {
  subject: 'Υπενθύμιση πληρωμής, {invoices}',
  message: 'Καλημέρα σας,\n\nΣας υπενθυμίζουμε ότι σήμερα, {date}, λήγει το παρακάτω τιμολόγιο. Μπορείτε να το δείτε από το κουμπί που ακολουθεί.',
  messageMany: 'Καλημέρα σας,\n\nΣας υπενθυμίζουμε ότι σήμερα, {date}, λήγουν τα παρακάτω τιμολόγια. Μπορείτε να τα δείτε από τα κουμπιά που ακολουθούν.',
  closing: 'Εάν η πληρωμή έχει ήδη πραγματοποιηθεί, παρακαλούμε αγνοήστε αυτό το μήνυμα. Για οποιαδήποτε διευκρίνιση, είμαστε στη διάθεσή σας.\n\nΣας ευχαριστούμε για τη συνεργασία.\n\nΜε εκτίμηση,\nTHEMADLIONS',
}
/* the second and the third, which leave only when Alex says so (his words, 25 Dec). {on} "στις 5 Μαρτίου 2027" or "την 1η
   Ιανουαρίου 2027", {since} "τις …" or "την 1η …": the day it was due; {Invoices} as {invoices}, with a capital */
export const AGAIN_TEXT = [
  {
    subject: '{Invoices}, δεύτερη υπενθύμιση',
    message: 'Καλημέρα σας,\n\nΣε συνέχεια του προηγούμενου μηνύματός μας, σας ενημερώνουμε ότι το παρακάτω τιμολόγιο έληξε {on} και η πληρωμή του δεν έχει φανεί ακόμη.',
    messageMany: 'Καλημέρα σας,\n\nΣε συνέχεια του προηγούμενου μηνύματός μας, σας ενημερώνουμε ότι τα παρακάτω τιμολόγια έληξαν {on} και η πληρωμή τους δεν έχει φανεί ακόμη.',
    closing: 'Παρακαλούμε να μας ενημερώσετε για την ημερομηνία πληρωμής. Θα εκτιμούσαμε την άμεση διευθέτησή {their}.\n\nΜε εκτίμηση,\nTHEMADLIONS',
  },
  {
    subject: '{Invoices}, εκκρεμεί η πληρωμή',
    message: 'Καλημέρα σας,\n\nΠαρά τις δύο προηγούμενες υπενθυμίσεις μας, το παρακάτω τιμολόγιο, με ημερομηνία λήξης {date}, παραμένει ανεξόφλητο.',
    messageMany: 'Καλημέρα σας,\n\nΠαρά τις δύο προηγούμενες υπενθυμίσεις μας, τα παρακάτω τιμολόγια, με ημερομηνία λήξης {date}, παραμένουν ανεξόφλητα.',
    closing: 'Παρακαλούμε για την τακτοποίησή {their} όσο το δυνατόν πιο άμεσα.\n\nΕάν υπάρχει κάποιο ζήτημα που καθυστερεί την πληρωμή, παρακαλούμε επικοινωνήστε μαζί μας.\n\nΜε εκτίμηση,\nTHEMADLIONS',
  },
]
// n 1: the first never left (no address that day), so nothing speaks of an earlier message
const FIRST = (t) => t.replace('Σε συνέχεια του προηγούμενου μηνύματός μας, σας', 'Σας')
export const againText = (n) => (n > 2 ? AGAIN_TEXT[1] : n === 2 ? AGAIN_TEXT[0] : {
  ...AGAIN_TEXT[0], subject: REMINDER_TEXT.subject, message: FIRST(AGAIN_TEXT[0].message), messageMany: FIRST(AGAIN_TEXT[0].messageMany),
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
  const words = { date: days.map(greekDate).join(' και '), on: say('στις', 'την'), since: say('τις', 'την'), their: many ? 'τους' : 'του', invoices: names, Invoices: `Τ${names.slice(1)}` }
  return String(text ?? '').replace(/\{(date|on|since|their|invoices|Invoices)\}/g, (_, k) => words[k])
}

/* The look (Alex, 25 Dec: "the weight on the text, the invoice and the amounts small", white, with a picture that says
   finance: he chose the film strip drawn as a graph). White from edge to edge, no card; the greeting large, thin and bold
   like the wordmark; the letter, with the invoices and
   their buttons after its first paragraph; the account at the foot, small. Manrope where the mail program loads
   fonts (Apple Mail), Helvetica or Arial elsewhere (Gmail, Outlook). The files are in public/mail. */
const INK = '#111111', GREY = '#7c7c82', LINE = '#e4e4e6', FACE = "'Manrope','Helvetica Neue',Helvetica,Arial,sans-serif"
const FONTS = [['greek', 'U+0370-03FF'], ['latin', 'U+0000-00FF,U+2000-206F,U+20AC']].map(([k, range]) => `@font-face{font-family:'Manrope';font-weight:200 800;src:url(${HUB}mail/manrope-${k}-wght-normal.woff2) format('woff2');unicode-range:${range};}`).join('')
const TEXT = 'font-size:21px;line-height:1.55;letter-spacing:-.012em;color:#3a3a3e;'
const bold = (s) => `<b style="font-weight:700;color:${INK};">${s}</b>`

function page(subject, message, closing, rows, bank, days) {
  const cut = (t) => t.split(/\n{2,}/).map((x) => x.trim()).filter(Boolean)
  const parts = cut(message), after = cut(closing)
  // "Καλημέρα σας," stands as the title; a first paragraph that is more than a greeting stays in the letter
  const hello = parts[0] && parts[0].length <= 32 && !parts[0].includes('\n') ? parts.shift().replace(/[,.]$/, '').split(' ') : null
  const marked = (t) => days.reduce((a, d) => a.replace(new RegExp(`(σήμερα, )?${d}`, 'g'), (m) => bold(m.replace(/ /g, '&nbsp;'))), esc(t))
    .replace(/\+\d\d[\s\u00a0]?\d{10}/g, (n) => `<a href="tel:${n.replace(/[^+\d]/g, '')}" style="color:${INK};text-decoration:none;">${bold(n.replace(/[\s\u00a0]/, '&nbsp;'))}</a>`)
  const para = (t, i, all) => {
    const l = t.split('\n'), last = i === all.length - 1, sign = last && all === after && l.length > 1
    const inner = l.map((x, k) => (sign && k > 0 ? bold(esc(x)) : marked(x))).join('<br>')
    return `<p style="margin:${sign ? '34px 0 0' : `0 0 ${last ? 0 : 20}px`};${sign ? `color:${INK};` : ''}">${inner}</p>`
  }
  const cell = (style, inner, cls = 'px') => `<tr><td align="left" class="${cls}" style="font-family:${FACE};text-align:left;${style}">${inner}</td></tr>`
  const line = (r) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td align="left" valign="middle" style="border-top:1px solid ${LINE};padding:13px 12px 13px 0;font-family:${FACE};font-size:12.5px;line-height:1.5;color:${GREY};">${r.what ? `<span style="font-weight:600;color:${INK};">${esc(r.what)}</span><br>` : ''}${esc(r.no)}${r.sum ? ` · ${esc(r.sum)}` : ''}</td>
<td align="right" valign="middle" width="100" style="border-top:1px solid ${LINE};padding:13px 0;font-family:${FACE};">${r.url ? `<a href="${esc(r.url)}" target="_blank" style="display:inline-block;padding:9px 17px;font-family:${FACE};font-size:12px;line-height:1.4;font-weight:700;color:#ffffff;background-color:${INK};text-decoration:none;border-radius:999px;white-space:nowrap;">Download</a>` : ''}</td></tr></table>`
  const of = (k) => bank.find((r) => r[0] === k)?.[1]
  const names = [of('ACCOUNT NAME'), of('BANK')].filter(Boolean).map(esc).join(' · ')
  const codes = [['IBAN', of('IBAN')], ['BIC', of('BIC / SWIFT')]].filter((r) => r[1]).map(([k, v]) => `${k} <span style="color:${INK};">${esc(v)}</span>`).join(' · ')
  return `<!doctype html>
<html lang="el"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"><meta name="supported-color-schemes" content="light only"><title>${esc(subject)}</title>
<style>${FONTS}</style>
<style>@media (max-width:600px){.px{padding-left:24px !important;padding-right:24px !important;}.top{padding-top:30px !important;}.h{font-size:43px !important;}.t{font-size:18.5px !important;}}</style></head>
<body style="margin:0;padding:0;background-color:#ffffff;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background-color:#ffffff;"><tr><td align="center">
<!--[if mso]><table role="presentation" width="720" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:720px;width:100%;">
${cell('padding:44px 40px 0;', `<img src="${HUB}site/wordmark.png" width="200" alt="THEMADLIONS" style="display:block;width:200px;height:auto;border:0;color:${INK};font-size:20px;font-weight:700;">`, 'px top')}
<tr><td align="center" style="padding:20px 0 16px;"><img src="${HUB}mail/film.jpg" width="720" alt="" style="display:block;width:100%;max-width:720px;height:auto;border:0;"></td></tr>
${hello ? cell(`padding:0 40px 26px;font-size:58px;line-height:1.08;font-weight:300;letter-spacing:-.045em;color:${INK};`, `${hello.length > 1 ? `${esc(hello.slice(0, -1).join(' '))} ` : ''}<b style="font-weight:800;">${esc(hello[hello.length - 1])}</b>`, 'px h') : ''}
${parts.length ? cell(`padding:0 40px 30px;${TEXT}`, parts.map(para).join('\n'), 'px t') : ''}
${cell('padding:0 40px;', rows.map(line).join('\n'))}
${after.length ? cell('padding:0 40px;', `<div style="border-top:1px solid ${LINE};font-size:0;line-height:0;">&nbsp;</div>`) : ''}
${after.length ? cell(`padding:30px 40px 44px;${TEXT}`, after.map(para).join('\n'), 'px t') : ''}
${cell(`padding:0 40px 60px;font-size:12px;line-height:1.75;color:${GREY};`, `<div style="border-top:1px solid ${LINE};padding-top:14px;">${[names, codes].filter(Boolean).join('<br>')}</div>`)}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table>
</body></html>`
}

/* one email for one group; links: { invoice id: its public page } */
export function reminderEmail(group, links = {}, kept = {}, company = 'THEMADLIONS') {
  const v = reminderSettings(kept), many = group.invoices.length > 1
  const fill = (t) => fillWords(group, t)
  const subject = fill(v.subject).replace(/\s+/g, ' ').trim(), message = fill(many ? v.messageMany : v.message), closing = fill(v.closing)
  const co = group.invoices[0]?.company || {}
  const bank = [['ACCOUNT NAME', co.providerName], ['BANK', co.bankName], ['IBAN', co.bankIban], ['BIC / SWIFT', co.bankBic]].filter((r) => r[1])
  const rows = group.invoices.map((inv) => ({ no: `#${inv.number}`, what: what(inv), sum: v.amounts ? amount(owedOn(inv), inv.currency) : '', url: links[inv.id] || '' }))
  const html = page(subject, message, closing, rows, bank, [...new Set(group.invoices.map((x) => greekDate(x.dueDate || group.due)))])
  const text = [message, '', ...rows.map((r) => [r.no, r.what, r.sum].filter(Boolean).join(' · ') + (r.url ? `\n${r.url}` : '')), '', closing, '', '--', ...bank.map(([k, val]) => `${k}: ${val}`)].join('\n').replace(/\n{3,}/g, '\n\n').trim()
  return { subject, html, text }
}
