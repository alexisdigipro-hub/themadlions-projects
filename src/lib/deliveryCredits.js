/* The credits of a Final Deliverables page (Alex, 23 Oct): written as plain text, one line each, "Role: Name",
   so they read well and are easy to add to. "Fill from project" writes them from what the project already has: its
   director and producer, the company, the cast, the team members the project's Budget pays (Alex, 23 Oct: "the rest of
   the team who worked on it, you can see them in the budget"), each under the line's category, in the order of the
   categories in Settings > Budget, then the project's crew grouped by role in the order of a film's credits, two
   people in the same role on one line. Placeholders (a name with TBC in it) and the client's own people stay out. */
import { budgetCategories, finCatFor, finCatOfLine } from './budgetCats.js'
import { payeeOf } from './budget.js'

// the order the crew's departments come in, the way credits are usually read
const DEPT_ORDER = ['Direction', 'Production', 'Camera', 'Lighting', 'Grip', 'Art', 'Costume', 'Makeup & hair', 'Sound', 'Post', 'Locations', 'Casting', 'Transport', 'Catering', 'Other']
const real = (name) => !!name && !/\bTBC\b/i.test(name)
// a category as a credit: "Gaffer / Ηλεκτρολόγος" keeps its English half, "Film Director" reads Director
const asRole = (cat) => {
  const parts = String(cat || '').split('/').map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean)
  const role = parts.find((x) => !/[\u0370-\u03ff]/.test(x)) || parts[0] || ''
  return /^film director$/i.test(role) ? 'Director' : role
}

/* Credit names (Alex, 4 Dec: "a field for the credit name on every user and collaborator, the credits take it from
   there"): a teammate's profile.creditName and a library person's creditName stand in for their name; a person is found by
   memberId, libraryId or the same name written the same way. */
const fold = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
export function creditNamer({ users = [], library } = {}) {
  const byUser = new Map(), byLib = new Map(), byName = new Map()
  users.forEach((u) => { const c = (u.profile?.creditName || '').trim(); if (c) { byUser.set(u.id, c); if (u.name) byName.set(fold(u.name), c) } })
  ;(library?.contacts || []).forEach((p) => { const c = (p.creditName || '').trim(); if (c) { byLib.set(p.id, c); if (p.name && !byName.has(fold(p.name))) byName.set(fold(p.name), c) } })
  return (name, { memberId, libraryId, creditName } = {}) => (creditName || '').trim()
    || (memberId && byUser.get(memberId)) || (libraryId && byLib.get(libraryId)) || byName.get(fold(name)) || name
}

/* The person's own title over the budget's category (Alex, 24 Dec: Mariza is a Set Designer, the credits wrote "Art Set
   Design"). Only when both name the same job, written another way: the same words, "design" and "designer" counting as
   one, words that only name the department left out. Someone who did another job on a project (a camera operator paid
   as a gaffer) keeps the job of the line. */
const FORMS = { designer: 'design', photographer: 'photograph', photography: 'photograph', editor: 'edit', editing: 'edit' }
const DEPT_WORDS = ['art', 'film', 'department', 'dept', 'crew', 'the', 'of']
const jobKey = (role) => [...new Set(fold(asRole(role)).replace(/['\u2019]s\b/g, '').split(/[^a-z\u0370-\u03ff.]+/)
  .filter((w) => w && !DEPT_WORDS.includes(w)).map((w) => FORMS[w] || w))].sort().join(' ')
const ownTitle = (role, titles) => {
  const key = jobKey(role)
  return (key && titles.map(asRole).find((t) => t && fold(t) !== fold(role) && jobKey(t) === key)) || role
}

export function creditsFromProject(project, company = '', { users = [], settings, library } = {}) {
  if (!project) return ''
  const credit = creditNamer({ users, library })
  // where a person's title is kept: the project's crew, their profile (Position), the company Database
  const titled = (role, { memberId, libraryId, role: own } = {}) => {
    const lib = library?.contacts || []
    const entry = (libraryId && lib.find((c) => c.id === libraryId)) || (memberId && lib.find((c) => c.memberId === memberId))
    return ownTitle(role, [own, memberId && users.find((u) => u.id === memberId)?.profile?.position, entry?.role])
  }
  const groups = new Map() // role (lower case) -> { role, names, rank }
  const add = (role, name, rank) => {
    role = (role || '').trim()
    name = (name || '').trim()
    if (!role || !real(name)) return
    const key = role.toLowerCase()
    const g = groups.get(key) || { role, names: [], rank }
    if (!g.names.some((n) => n.toLowerCase() === name.toLowerCase())) g.names.push(name)
    g.rank = Math.min(g.rank, rank)
    groups.set(key, g)
  }
  add('Director', credit(project.director), 0)
  add('Producer', credit(project.producer), 2)
  // the company closes the list (Alex, 23 Oct)
  if (company) add('Production Company', company, 1e9)
  const people = project.contacts || []
  people.filter((c) => c.kind === 'cast').forEach((c) => add(project.category === 'Event' ? 'Talent' : 'Cast', credit(c.name, c), 4))
  // the director and the producers lead, wherever they were filed, the director's assistant straight after the director
  const lead = (role) => (/^director$/i.test(role) ? 0 : /^director'?s?\s+assist/i.test(role) ? 0.5
    : /producer/i.test(role) && !/assistant|coordinator/i.test(role) ? 1 : null)
  // the team on the Budget: a line paying a member (a refund of their expenses aside), its category as the role
  const cats = budgetCategories(settings)
  /* and a person typed in by name (Alex, 23 Oct: the director's assistant was missing): a line with no member whose
     category pays crew or post-production in Finance, so rentals, props or a location stay out. A line paying one of
     the project's crew takes that person into the budget's order (their own entry below is then skipped); one paying
     the cast is left to the Cast line; AI or software credits are not people. */
  const linked = new Set()
  const credited = (l) => {
    if (l.reimburse) return false
    if (l.memberId) return true
    if (!payeeOf(l) || /credit|licen|software/i.test(l.category || '')) return false
    if (l.contactId && people.find((c) => c.id === l.contactId)?.kind === 'cast') return false
    return ['crew', 'post-production', 'postproduction'].includes(finCatOfLine(settings, l).toLowerCase().replace(/\s+/g, ''))
  }
  const rankOf = (cat, i) => 10 + (cats.indexOf(cat) < 0 ? cats.length : cats.indexOf(cat)) * 1000 + i
  ;(project.budget?.lines || []).filter(credited).forEach((l, i) => {
    const who = l.contactId ? people.find((c) => c.id === l.contactId) : null
    const role = titled(asRole(l.category || l.description), l.memberId ? { ...people.find((c) => c.memberId === l.memberId), memberId: l.memberId } : who || {})
    const name = l.memberId ? credit(users.find((u) => u.id === l.memberId)?.name || payeeOf(l), { memberId: l.memberId })
      : who ? credit(who.name || payeeOf(l), who) : credit(payeeOf(l))
    if (l.contactId) linked.add(l.contactId)
    add(role, name, lead(role) ?? rankOf(l.category, i))
  })
  // a teammate in the crew who is also paid on the Budget is credited once, from the Budget (Alex, 26 Nov: members now join
  // the crew by themselves)
  const paidMembers = new Set((project.budget?.lines || []).filter(credited).map((l) => l.memberId).filter(Boolean))
  people.filter((c) => c.kind === 'crew' && c.dept !== 'Client' && !linked.has(c.id) && !(c.memberId && paidMembers.has(c.memberId))).forEach((c, i) => {
    const role = titled(c.role || c.dept, c)
    const rank = lead(role) ?? 1e6 + (DEPT_ORDER.indexOf(c.dept) < 0 ? DEPT_ORDER.length : DEPT_ORDER.indexOf(c.dept)) * 1000 + i
    add(role, credit(c.name, c), rank)
  })
  // an Editing line always, left empty to fill in when nobody is down for it (Alex, 23 Oct)
  if (![...groups.keys()].some((k) => /^edit/.test(k))) groups.set('editing', { role: 'Editing', names: [], rank: rankOf('Editing', 999) })
  return [...groups.values()].sort((a, b) => a.rank - b.rank).map((g) => `${g.role}: ${g.names.join(', ')}`.trimEnd()).join('\n')
}

// "Role: Name" lines into the page's rows; a line with no role is shown on its own, a role with no name not at all
// (keepEmpty keeps it, for the window's YouTube copy, where an empty role is a reminder to fill it in)
export const parseCredits = (text, { keepEmpty = false } = {}) => String(text || '').split('\n').map((l) => l.trim()).filter((l) => l && (keepEmpty || !/^[^:]+:$/.test(l))).map((l) => {
  if (/^[^:]+:$/.test(l)) return { role: l.slice(0, -1).trim(), name: '' }
  const m = l.match(/^([^:]{1,60}?)\s*(?::|\s[-–]\s)\s*(.+)$/)
  return m ? { role: m[1].trim(), name: m[2].trim() } : { role: '', name: l }
})

/* The credits as a YouTube description takes them (Alex, 23 Oct, his own example): VIDEO CREDITS, a blank line, then
   one "Role : Name" a line, left-aligned plain text, no arrow in front (Alex, 23 Oct); the director as "Directed by Name". */
export const youtubeCredits = (rows) => ['VIDEO CREDITS', '', ...(rows || []).map((c) => (
  !c.role ? c.name : /^director$/i.test(c.role) && c.name ? `Directed by ${c.name}` : `${c.role} : ${c.name || ''}`.trimEnd()
))].join('\n')

// onto the clipboard, with the old way for a browser that refuses the new one
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true } catch {}
  const t = document.createElement('textarea')
  t.value = text
  t.setAttribute('readonly', '')
  t.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
  document.body.appendChild(t)
  t.select()
  let ok = false
  try { ok = document.execCommand('copy') } catch {}
  t.remove()
  return ok
}
