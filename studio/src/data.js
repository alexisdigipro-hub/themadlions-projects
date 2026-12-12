/* RoarSet's data: one place that every screen asks.
   Two backends with the same calls:
   - cloud: RoarSet's own Supabase project (studio/supabase/schema.sql), when config.js has its address and key;
   - local: everything in this browser (a preview until the database exists; also what the tests drive).
   The shape: a studio (the subscription: plan, seats, its members) holds projects. A member is an email the payer
   invited; the seats of the plan are the most members a studio can have. */
import { createClient } from '@supabase/supabase-js'
import { SUPABASE_URL, SUPABASE_KEY } from './config.js'

export const PLANS = [
  { id: 'crew', name: 'Crew', seats: 3, month: 39, year: 390, line: 'A director, a DP and a producer' },
  { id: 'team', name: 'Team', seats: 6, month: 69, year: 690, line: 'The heads of department' },
  { id: 'studio', name: 'Studio', seats: 9, month: 95, year: 950, line: 'A production company' },
  { id: 'unlimited', name: 'Unlimited', seats: null, month: 149, year: 1490, line: 'Everyone, every project' },
]
export const planOf = (id) => PLANS.find((p) => p.id === id) || PLANS[0]
export const seatsOf = (studio) => (studio?.plan === 'unlimited' ? Infinity : planOf(studio?.plan).seats)

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`)
const now = () => new Date().toISOString()
const cleanEmail = (e) => String(e || '').trim().toLowerCase()

export const CATEGORIES = ['Film', 'Series', 'Music Video', 'Ad', 'Documentary', 'Short', 'Event', 'Other']
export const emptyProject = (over = {}) => ({ id: uid(), title: '', artist: '', shortTitle: '', category: 'Film', client: '', notes: '', startDate: '', status: 'Active', coverThumb: '', createdAt: now(), updatedAt: now(), ...over })

/* ---------------- local (this browser) ---------------- */
const KEY = 'roarset_local_v1'
const SESSION = 'roarset_session_v1'
const readDb = () => { try { return { users: [], studios: [], members: [], projects: [], ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return { users: [], studios: [], members: [], projects: [] } } }
const writeDb = (db) => localStorage.setItem(KEY, JSON.stringify(db))
const myStudioLocal = (db, user) => {
  const m = db.members.find((x) => x.email === user.email && x.status !== 'removed')
  return m ? db.studios.find((s) => s.id === m.studioId) : null
}

const local = {
  kind: 'local',
  async session() {
    const id = localStorage.getItem(SESSION)
    const u = id && readDb().users.find((x) => x.id === id)
    return u ? { id: u.id, email: u.email, name: u.name } : null
  },
  async signUp({ name, email, password, studioName, plan }) {
    const db = readDb()
    const em = cleanEmail(email)
    if (db.users.some((u) => u.email === em)) throw new Error('There is already an account with this email. Sign in instead.')
    const user = { id: uid(), name: name.trim(), email: em, password, createdAt: now() }
    db.users.push(user)
    // invited by someone: they join that studio; otherwise they start their own, on the plan they picked
    const invite = db.members.find((m) => m.email === em && m.status === 'invited')
    if (invite) { invite.status = 'active'; invite.userId = user.id; invite.name = user.name }
    else {
      const studio = { id: uid(), name: (studioName || `${user.name.split(' ')[0]}'s studio`).trim(), ownerId: user.id, plan: plan || 'crew', status: 'trialing', trialEnds: new Date(Date.now() + 14 * 864e5).toISOString(), createdAt: now() }
      db.studios.push(studio)
      db.members.push({ id: uid(), studioId: studio.id, email: em, userId: user.id, name: user.name, role: 'owner', status: 'active', at: now() })
    }
    writeDb(db)
    localStorage.setItem(SESSION, user.id)
    return { id: user.id, email: user.email, name: user.name }
  },
  async signIn({ email, password }) {
    const u = readDb().users.find((x) => x.email === cleanEmail(email) && x.password === password)
    if (!u) throw new Error('Wrong email or password.')
    localStorage.setItem(SESSION, u.id)
    return { id: u.id, email: u.email, name: u.name }
  },
  async signOut() { localStorage.removeItem(SESSION) },
  async load(user) {
    const db = readDb()
    const studio = myStudioLocal(db, user)
    if (!studio) return { studio: null, members: [], projects: [] }
    return {
      studio,
      members: db.members.filter((m) => m.studioId === studio.id && m.status !== 'removed'),
      projects: db.projects.filter((p) => p.studioId === studio.id).map((p) => p.data),
    }
  },
  async saveProject(studio, p) {
    const db = readDb()
    const i = db.projects.findIndex((x) => x.id === p.id)
    const row = { id: p.id, studioId: studio.id, data: p }
    if (i >= 0) db.projects[i] = row
    else db.projects.push(row)
    writeDb(db)
  },
  async deleteProject(studio, id) {
    const db = readDb()
    db.projects = db.projects.filter((x) => x.id !== id)
    writeDb(db)
  },
  async invite(studio, email) {
    const db = readDb()
    const em = cleanEmail(email)
    const list = db.members.filter((m) => m.studioId === studio.id && m.status !== 'removed')
    if (list.some((m) => m.email === em)) throw new Error('This email is already in the studio.')
    if (db.members.some((m) => m.email === em && m.status !== 'removed')) throw new Error('This email already belongs to another studio.')
    if (list.length >= seatsOf(studio)) throw new Error(`All ${seatsOf(studio)} seats are taken. Move to a bigger plan to invite more.`)
    const known = db.users.find((u) => u.email === em)
    db.members.push({ id: uid(), studioId: studio.id, email: em, userId: known?.id || null, name: known?.name || '', role: 'member', status: known ? 'active' : 'invited', at: now() })
    writeDb(db)
  },
  async removeMember(studio, id) {
    const db = readDb()
    const m = db.members.find((x) => x.id === id && x.studioId === studio.id)
    if (m && m.role !== 'owner') m.status = 'removed'
    writeDb(db)
  },
  async setPlan(studio, plan) {
    const db = readDb()
    const s = db.studios.find((x) => x.id === studio.id)
    const used = db.members.filter((m) => m.studioId === studio.id && m.status !== 'removed').length
    if (plan !== 'unlimited' && used > planOf(plan).seats) throw new Error(`The studio has ${used} members; ${planOf(plan).name} has ${planOf(plan).seats} seats.`)
    s.plan = plan
    writeDb(db)
  },
  async renameStudio(studio, name) {
    const db = readDb()
    db.studios.find((x) => x.id === studio.id).name = name
    writeDb(db)
  },
}

/* ---------------- cloud (RoarSet's own Supabase project) ---------------- */
const sb = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, storageKey: 'roarset-auth' } }) : null
const fail = (error) => { if (error) throw new Error(error.message || String(error)) }
const meOf = (u) => (u ? { id: u.id, email: u.email, name: u.user_metadata?.name || u.email.split('@')[0] } : null)

const cloud = sb && {
  kind: 'cloud',
  async session() {
    const { data } = await sb.auth.getSession()
    return meOf(data.session?.user)
  },
  async signUp({ name, email, password, studioName, plan }) {
    const { data, error } = await sb.auth.signUp({ email: cleanEmail(email), password, options: { data: { name: name.trim() } } })
    fail(error)
    if (!data.session) throw new Error('Check your email: we sent a link to confirm the account, then sign in here.')
    // joins the studio that invited this email, or starts one on the chosen plan (schema.sql: join_or_start)
    const r = await sb.rpc('join_or_start', { studio_name: studioName || null, want_plan: plan || 'crew' })
    fail(r.error)
    return meOf(data.user)
  },
  async signIn({ email, password }) {
    const { data, error } = await sb.auth.signInWithPassword({ email: cleanEmail(email), password })
    fail(error)
    await sb.rpc('join_or_start', { studio_name: null, want_plan: 'crew' })
    return meOf(data.user)
  },
  async signOut() { await sb.auth.signOut() },
  async load() {
    const s = await sb.from('studios').select('*').limit(1).maybeSingle()
    fail(s.error)
    if (!s.data) return { studio: null, members: [], projects: [] }
    const studio = { id: s.data.id, name: s.data.name, ownerId: s.data.owner, plan: s.data.plan, status: s.data.status, trialEnds: s.data.trial_ends }
    const [m, p] = await Promise.all([
      sb.from('members').select('*').eq('studio_id', studio.id).neq('status', 'removed'),
      sb.from('projects').select('id,data').eq('studio_id', studio.id),
    ])
    fail(m.error); fail(p.error)
    return {
      studio,
      members: m.data.map((x) => ({ id: x.id, email: x.email, userId: x.user_id, name: x.name || '', role: x.role, status: x.status, at: x.created_at })),
      projects: p.data.map((x) => ({ ...x.data, id: x.id })),
    }
  },
  async saveProject(studio, p) {
    const { error } = await sb.from('projects').upsert({ id: p.id, studio_id: studio.id, data: p, updated_at: now() })
    fail(error)
  },
  async deleteProject(studio, id) { fail((await sb.from('projects').delete().eq('id', id)).error) },
  async invite(studio, email) { fail((await sb.rpc('invite_member', { target: studio.id, member_email: cleanEmail(email) })).error) },
  async removeMember(studio, id) { fail((await sb.from('members').update({ status: 'removed' }).eq('id', id)).error) },
  // the plan is changed by the payment (Stripe webhook, server side); until payments are wired this is refused by the database
  async setPlan() { throw new Error('Plans change through checkout, which comes in the next step.') },
  async renameStudio(studio, name) { fail((await sb.from('studios').update({ name }).eq('id', studio.id)).error) },
}

export const api = cloud || local
