import { today, uid } from './store.jsx'

/* Who a line pays (Alex, 26 Nov: Vendor / payee left the budget line; an outside payee is written in the description
   after " | "): a teammate's, a contact's or a place's own name kept in vendor, else what follows the bar. */
export const payeeOf = (l) => (l?.vendor || '').trim() || (String(l?.description || '').includes(' | ') ? String(l.description).split(' | ').slice(1).join(' | ').trim() : '')
export const lineEstimate = (l) => (l.estimate !== '' && l.estimate != null ? Number(l.estimate) : Number(l.qty || 0) * Number(l.rate || 0))
// VAT is optional per line (vatPct, e.g. 24). lineEstimate stays the net amount everything else
// already keys off (My work fees, payments, Finance); lineTotal is net + VAT, used only where the
// budget's own totals must show what the line really costs including VAT.
export const lineVat = (l) => (lineEstimate(l) * Number(l.vatPct || 0)) / 100
export const lineTotal = (l) => lineEstimate(l) + lineVat(l)
export const linePaid = (l) => (l.payments || []).reduce((a, p) => a + Number(p.amount || 0), 0)
export const lineBalance = (l) => Math.max(0, lineEstimate(l) - linePaid(l))

/* What a teammate says about their own fee (Alex, 23 Dec): marked paid in their My Finance while the budget holds no
   payment yet. The line then asks an administrator to Confirm, not to Pay, and has no green tick until a payment is
   really recorded. Returns their job ({ paidDate, method }) or null. */
export const claimOf = (worklog, l) => (l?.memberId && !l.payments?.length && (worklog || []).find((e) => e.budgetLineId === l.id && e.status === 'paid')) || null

// Finance pays with 'Bank' / 'Cash' / 'Card' / 'Other'; My work says 'Bank transfer' / 'Cash' / 'Invoice' / 'Other'.
const WL_METHOD = { Bank: 'Bank transfer', Cash: 'Cash', Card: 'Other', Other: 'Other' }

/*
 * A budget line paid to a team member is mirrored as one job in that member's My work, so they
 * see what they are owed without typing it, and see it turn to paid when Finance pays it.
 * The job carries budgetLineId; that is the link. Call this after any change to the line or
 * its payments. Pass a line with no memberId (or a deleted line) and the mirrored job goes.
 *
 * Status: while the budget holds no payment on the line, whatever the member set stays (they
 * may mark themselves paid by hand). Once a payment exists, the line decides: settled = paid.
 */
// A receipt someone paid out of their own pocket (line.reimburse) is owed back in full, VAT
// included, so their My work shows what they actually paid, marked as a refund.
export function syncLineWorklog(s, project, line) {
  s.worklog = s.worklog || []
  const i = s.worklog.findIndex((e) => e.budgetLineId === line?.id)
  if (!line || !line.memberId || lineEstimate(line) <= 0) {
    if (i >= 0) s.worklog.splice(i, 1)
    return
  }
  const prev = i >= 0 ? s.worklog[i] : null
  const pays = line.payments || []
  const last = pays[pays.length - 1]
  const settled = pays.length > 0 && lineBalance(line) === 0
  const next = {
    id: prev?.id || uid(),
    createdAt: prev?.createdAt || new Date().toISOString(),
    userId: line.memberId,
    budgetLineId: line.id,
    projectId: project.id,
    date: line.date || prev?.date || today(),
    client: project.client || project.title,
    description: `${line.reimburse ? 'Refund · ' : ''}${project.client ? `${project.title} · ${line.description}` : line.description}`,
    amount: line.reimburse ? Math.round(lineTotal(line) * 100) / 100 : lineEstimate(line),
    notes: prev?.notes || '',
    method: pays.length ? WL_METHOD[last.method] || prev?.method || 'Bank transfer' : prev?.method || 'Bank transfer',
    status: pays.length ? (settled ? 'paid' : 'pending') : prev?.status || 'pending',
    paidDate: pays.length ? (settled ? last.date : '') : prev?.paidDate || '',
  }
  if (i >= 0) s.worklog[i] = next
  else s.worklog.push(next)
}

/* The budget line that already pays this person on this project, if the production entered one. */
export function findMemberLine(project, userId) {
  return (project?.budget?.lines || []).find((l) => l.memberId && l.memberId === userId) || null
}

/* The role a person most likely had, as a budget category, for a job from their My work. Never
   simply the first category (Alex, 28 Oct: a camera operator's jobs went in as "Film Director", the
   list's first, and the credits made him the director). In order: the role picked in the job form;
   their department when it is a category; the category the production filed them under most on
   other budgets; the category sharing most words with their department or position ("Camera
   Department" -> Camera Operator); Production staff. '' when none fits: the form then asks. */
export function guessJobCategory(user, categories = [], projects = [], picked = '') {
  if (picked && categories.includes(picked)) return picked
  const dept = user?.profile?.dept || ''
  if (categories.includes(dept)) return dept
  const count = {}
  for (const p of projects) for (const l of p.budget?.lines || []) {
    if (user?.id && l.memberId === user.id && !l.reimburse && l.notes !== 'From My work' && categories.includes(l.category)) count[l.category] = (count[l.category] || 0) + 1
  }
  const most = Object.entries(count).sort((a, b) => b[1] - a[1])[0]
  if (most) return most[0]
  const words = (s) => String(s || '').toLowerCase().split(/[^a-zͰ-Ͽ]+/).filter((w) => w.length > 2 && !/^(department|dept|crew|the|and)$/.test(w))
  // a category word matches the person's word, or completes it ("assist." -> Assistant), never the other way
  // round: "Filmmaker" is not "Film Director". The department counts twice the position; "production" alone
  // says too little ("Production Crew" is not Production Manager), so a guess needs more than that.
  const hit = (w, m) => w === m || (m.length >= 5 && w.startsWith(m))
  const dw = words(dept), pw = words(user?.profile?.position)
  const score = (cat) => words(cat).reduce((a, w) => a + (dw.some((m) => hit(w, m)) ? 2 : pw.some((m) => hit(w, m)) ? 1 : 0) / (/^(production|team|staff)$/.test(w) ? 2 : 1), 0)
  const best = categories.map((c) => [c, score(c)]).filter((x) => x[1] >= 2).sort((a, b) => b[1] - a[1])[0]
  if (best) return best[0]
  return categories.includes('Production staff') ? 'Production staff' : ''
}

/* The other direction: a job someone entered in their own My work becomes a budget line on the
   project, paid to them, under the category guessJobCategory gives (the form's role first). */
export function budgetLineFromJob(job, user, categories = [], projects = []) {
  const category = guessJobCategory(user, categories, projects, job.role) || 'Production staff'
  return {
    id: uid(), category,
    description: job.description || (user?.profile?.position || user?.name || 'Fee'),
    qty: 1, unit: 'flat', rate: 0,
    estimate: Number(job.amount) || 0, actual: '',
    vendor: user?.name || '', memberId: job.userId, date: job.date || '',
    notes: 'From My work',
  }
}

export function dropLineWorklog(s, lineId) {
  if (!s.worklog) return
  s.worklog = s.worklog.filter((e) => e.budgetLineId !== lineId)
}

/* A budget line that goes takes its payments out of Finance too (Alex, 8 Dec: "whatever I delete from the budget
   leaves the finance"): every Finance entry made for the line (budgetLineId) or recorded on it (its payments' txId). */
export function dropLineMoney(s, line) {
  if (!line) return
  const tx = new Set((line.payments || []).map((x) => x.txId).filter(Boolean))
  if (s.finance?.transactions) s.finance.transactions = s.finance.transactions.filter((t) => t.budgetLineId !== line.id && !tx.has(t.id))
  dropLineWorklog(s, line.id)
}
/* A deleted project takes its budget's payments and its team's jobs from it out of Finance and My Finance. */
export function dropProjectMoney(s, p) {
  for (const l of p?.budget?.lines || []) dropLineMoney(s, l)
  if (s.worklog) s.worklog = s.worklog.filter((e) => !(e.projectId === p.id && e.budgetLineId))
}

/* What a budget may be forgetting (Alex, 24 Dec 2026): a line with no amount, and, on a music video, no food, transport
   or location. A teammate in `free` (the administrators) works for nothing. budget.skip keeps what he said is not needed. */
const USUAL = [
  ['food', 'Food & coffee', /διατροφ|φαγητ|καφε|catering|food|coffee/],
  ['transport', 'Transport', /μεταφορ|βενζιν|ταξι|transport|fuel|taxi|parking/],
  ['location', 'Location', /locat|studio|στουντιο|airbnb|villa/],
]
const plain = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export const usualExpense = (key, types) => { const [, label, re] = USUAL.find(([k]) => k === key); return types.find((t) => re.test(plain(t))) || label }
export function budgetMissing(project, free = []) {
  const lines = project.budget?.lines || [], skip = project.budget?.skip || []
  if (!lines.length || project.status === 'Delivered') return []
  const text = lines.map((l) => plain(`${l.category} ${l.description} ${l.kind === 'location' || l.locationId ? 'location' : ''}`)).join('\n')
  return [
    ...lines.filter((l) => !l.txId && !lineEstimate(l) && !Number(l.actual) && !free.includes(l.memberId)).map((l) => ({ key: l.id, label: payeeOf(l) || l.description || l.category, line: l })),
    ...(project.category === 'Music Video' ? USUAL.filter(([, , re]) => !re.test(text)).map(([key, label]) => ({ key, label })) : []),
  ].filter((m) => !skip.includes(m.key))
}

/* The profit a project usually leaves (Alex, 24 Dec 2026): his other projects of the same kind, shot already, whose
   budget is within a quarter of this one's. mid is the middle one, lo to hi the middle half; under five say nothing. */
export function usualProfit(project, projects, day = today()) {
  const cap = Number(project.budget?.cap) || 0
  if (!cap) return null
  const kept = (projects || []).flatMap((p) => {
    const c = Number(p.budget?.cap) || 0
    if (p.id === project.id || p.category !== project.category || !p.startDate || p.startDate > day || Math.abs(c - cap) > cap / 4) return []
    const cost = (p.budget.lines || []).reduce((a, l) => a + lineTotal(l), 0)
    return cost > 0 ? [((c - cost) / c) * 100] : []
  }).sort((a, b) => a - b)
  if (kept.length < 5) return null
  const at = (q) => { const i = (kept.length - 1) * q, k = Math.floor(i); return Math.round(kept[k] + ((kept[k + 1] ?? kept[k]) - kept[k]) * (i - k)) }
  return { n: kept.length, lo: at(0.25), mid: at(0.5), hi: at(0.75) }
}

/* The people he works with most (Alex, 24 Dec 2026), from the last 20 budgets of the same kind of project: whoever was
   paid on three or more, with the job and the amount they had most often (the newest on a tie). Ticked from six up.
   A teammate must be active and not an administrator, anyone else must be in the project or in the library. */
export function usualTeam(project, state, day = today()) {
  const last = (state.projects || []).filter((p) => p.id !== project.id && p.category === project.category && p.startDate && p.startDate <= day && p.budget?.lines?.some((l) => lineEstimate(l) > 0))
    .sort((a, b) => b.startDate.localeCompare(a.startDate)).slice(0, 20)
  const users = (state.users || []).filter((u) => u.active !== false)
  const same = (x) => plain(x).replace(/\s+/g, ' ').trim()
  const seen = new Map()
  for (const p of last) for (const l of p.budget.lines) {
    if (!(lineEstimate(l) > 0) || l.reimburse || l.locationId) continue
    const name = payeeOf(l), key = l.memberId || same(name)
    if (!key) continue
    const e = seen.get(key) || { key, name, memberId: l.memberId || '', on: new Set(), lines: [] }
    e.on.add(p.id); e.lines.push(l); seen.set(key, e)
  }
  const most = (list, of) => { const n = new Map(); list.forEach((x) => n.set(of(x), (n.get(of(x)) || 0) + 1)); const top = Math.max(...n.values()); return list.filter((x) => n.get(of(x)) === top)[0] }
  const here = new Set((project.budget?.lines || []).flatMap((l) => [l.memberId, same(payeeOf(l))]).filter(Boolean))
  const people = [...seen.values()].filter((e) => e.on.size >= 3).flatMap((e) => {
    const user = e.memberId ? users.find((u) => u.id === e.memberId && u.role !== 'admin') : null
    const contact = e.memberId ? null : (project.contacts || []).find((c) => same(c.name) === e.key)
    const lib = e.memberId || contact ? null : (state.library?.contacts || []).find((c) => ['crew', 'cast'].includes(c.kind) && same(c.name) === e.key)
    const name = (user || contact || lib)?.name
    if (!name || here.has(e.key) || here.has(same(name))) return []
    const job = most(e.lines, (l) => same(l.category))
    const usual = most(e.lines.filter((l) => same(l.category) === same(job.category)), (l) => lineEstimate(l))
    return [{ key: e.key, name, user, contact, lib, category: String(job.category || '').replace(/\s+/g, ' ').trim(), amount: lineEstimate(usual), vatPct: usual.vatPct ?? '', n: e.on.size, usual: e.on.size >= 6 }]
  }).sort((a, b) => b.n - a.n)
  return { of: last.length, people }
}
