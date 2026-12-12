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
  // the preview has no Roar Account: the button explains that
  async connectStart() { throw new Error('Sign in with Roar Account works once RoarSet is connected to it.') },
  async connectPoll() { return null },
  async verifyCode() { throw new Error('No two-step verification in the preview.') },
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

/* ---------------- cloud: the Roar Account (RoarMe's Supabase project, tables roarset_*) ---------------- */
const sb = SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, storageKey: 'roarset-auth', detectSessionInUrl: false } }) : null
const AUTH_ERRORS = [
  [/invalid login credentials/i, 'Wrong email or password.'],
  [/email not confirmed/i, 'Confirm your email first: open the link we sent you.'],
  [/already registered|already exists/i, 'There is already a Roar Account with this email. Sign in instead.'],
  [/rate limit|too many/i, 'Too many tries. Wait a minute and try again.'],
  [/invalid totp|invalid.*code|mfa_verification_failed/i, 'That code is not right. Type the newest one from your authenticator app.'],
  [/fetch|network/i, 'No connection. Check the internet and try again.'],
]
const fail = (error) => {
  if (!error) return
  const m = error.message || String(error)
  for (const [re, t] of AUTH_ERRORS) if (re.test(m)) throw new Error(t)
  throw new Error(m)
}
const meOf = (u) => (u ? { id: u.id, email: u.email, name: u.user_metadata?.name || u.user_metadata?.full_name || u.email.split('@')[0] } : null)
// the Edge Function that signs any Roar app in with the Roar Account (RoarMe's roar-connect)
const connect = async (body) => {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/roar-connect`, { method: 'POST', headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || `Error ${res.status}`)
  return data
}
// a Roar Account with two-step verification: the 6 digits make the session full (aal2)
async function needsCode() {
  const { data } = await sb.auth.mfa.getAuthenticatorAssuranceLevel()
  return !!data && data.nextLevel === 'aal2' && data.currentLevel !== 'aal2'
}

const cloud = sb && {
  kind: 'cloud',
  async session() {
    const { data } = await sb.auth.getSession()
    if (!data.session || await needsCode()) return null
    return meOf(data.session.user)
  },
  /* Sign in with Roar Account: a code, the account page opens (already signed in there: Allow), and this page is in */
  async connectStart() {
    const c = await connect({ do: 'start', app: 'roarset' })
    return { code: c.code, secret: c.secret, url: c.url }
  },
  async connectPoll({ code, secret }) {
    const r = await connect({ do: 'poll', code, secret })
    if (r.expired) throw new Error('The code expired. Try again.')
    if (!r.token_hash) return null
    const { error } = await sb.auth.verifyOtp({ token_hash: r.token_hash, type: 'magiclink' })
    fail(error)
    return this.afterSignIn()
  },
  async afterSignIn() {
    if (await needsCode()) return { needsCode: true }
    fail((await sb.rpc('roarset_join_or_start', { studio_name: null, want_plan: 'crew' })).error)
    const { data } = await sb.auth.getUser()
    return meOf(data.user)
  },
  async verifyCode(code) {
    const { data } = await sb.auth.mfa.listFactors()
    const f = (data?.totp || []).find((x) => x.status === 'verified')
    if (!f) throw new Error('No authenticator on this account.')
    fail((await sb.auth.mfa.challengeAndVerify({ factorId: f.id, code: String(code).replace(/\D/g, '') })).error)
    return this.afterSignIn()
  },
  async signUp({ name, email, password, studioName, plan }) {
    const { data, error } = await sb.auth.signUp({ email: cleanEmail(email), password, options: { data: { name: name.trim() } } })
    fail(error)
    if (!data.session) throw new Error('Check your email: we sent a link to confirm your Roar Account, then sign in here.')
    fail((await sb.rpc('roarset_join_or_start', { studio_name: studioName || null, want_plan: plan || 'crew' })).error)
    return meOf(data.user)
  },
  async signIn({ email, password }) {
    const { error } = await sb.auth.signInWithPassword({ email: cleanEmail(email), password })
    fail(error)
    return this.afterSignIn()
  },
  async signOut() { await sb.auth.signOut({ scope: 'local' }) },
  async load() {
    const s = await sb.from('roarset_studios').select('*').limit(1).maybeSingle()
    fail(s.error)
    if (!s.data) return { studio: null, members: [], projects: [] }
    const studio = { id: s.data.id, name: s.data.name, ownerId: s.data.owner, plan: s.data.plan, status: s.data.status, trialEnds: s.data.trial_ends }
    const [m, p] = await Promise.all([
      sb.from('roarset_members').select('*').eq('studio_id', studio.id).neq('status', 'removed').order('created_at'),
      sb.from('roarset_projects').select('id,data').eq('studio_id', studio.id),
    ])
    fail(m.error); fail(p.error)
    return {
      studio,
      members: m.data.map((x) => ({ id: x.id, email: x.email, userId: x.user_id, name: x.name || '', role: x.role, status: x.status, at: x.created_at })),
      projects: p.data.map((x) => ({ ...x.data, id: x.id })),
    }
  },
  async saveProject(studio, p) {
    fail((await sb.from('roarset_projects').upsert({ id: p.id, studio_id: studio.id, data: p, updated_at: now() })).error)
  },
  async deleteProject(studio, id) { fail((await sb.from('roarset_projects').delete().eq('id', id)).error) },
  async invite(studio, email) { fail((await sb.rpc('roarset_invite', { target: studio.id, member_email: cleanEmail(email) })).error) },
  async removeMember(studio, id) { fail((await sb.from('roarset_members').update({ status: 'removed' }).eq('id', id)).error) },
  // the plan changes through the payment (Stripe, server side), which comes next
  async setPlan() { throw new Error('Plans change through checkout, which comes in the next step.') },
  async renameStudio(studio, name) { fail((await sb.from('roarset_studios').update({ name }).eq('id', studio.id)).error) },
}

export const api = cloud || local
