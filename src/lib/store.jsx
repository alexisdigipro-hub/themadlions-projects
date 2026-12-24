import { readCache, writeCache, clearCache } from './cache.js'
import { noBudget, projectDocs, projectSave, projectVersions } from './projectRows.js'
import { findInline, swapInline, uploadInline } from './thumbs.js'
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { remote, supabase } from './supabase.js'
import { createSync } from './sync.js'
import { same } from './merge.js'
import { installErrors } from './errlog.js'
import { toISODate } from './dates.js'
import { AI_MODEL, freshModel } from './aiModel.js'

/*
  Data layer.
  Phase 1: everything lives in localStorage under STORAGE_KEY.
  Phase 2: swap `adapter` for the Supabase adapter (see supabase/schema.sql).
  The UI only talks to useStore() so the swap does not touch the pages.
*/

export const STORAGE_KEY = 'tml_projects_v1'
export const SESSION_KEY = 'tml_session_v1'

export const CATEGORIES = ['Music Video', 'Event', 'Editing', 'Ad', 'Trailer Spot', 'Visuals', 'IV', 'VidCast', 'TV Show', 'Other']
export const STATUSES = ['Development', 'Pre-production', 'Production', 'Post-production', 'Delivered', 'On hold']

/* The permission modules, grouped the way the app is laid out today (Alex, 10 Oct: "we have changed
   various things"): the project's tabs, the Database (the side page and each project's own Project
   Database), the Organizer, then the other pages. The keys are what the database checks, so they
   stay; only the order, the names and the groups follow the app. Notes, Chat, My Finance and Settings
   are everyone's; Finance and Invoices are administrators only. */
export const MODULE_GROUPS = ['Project tabs', 'Database', 'Office', 'Other pages']
export const MODULES = [
  { key: 'projects', label: 'Projects', group: 'Project tabs', hint: 'Overview, project details, and Presentations (Office > Documents)' },
  { key: 'budget', label: 'Budget', group: 'Project tabs', hint: 'without it: Add Receipt only' },
  { key: 'script', label: 'Script', group: 'Project tabs' },
  { key: 'breakdown', label: 'Breakdown', group: 'Project tabs' },
  { key: 'music', label: 'Music', group: 'Project tabs', hint: 'the song and its map' },
  { key: 'shots', label: 'Shot list', group: 'Project tabs', hint: 'RoarList (Office > RoarList): edit makes and changes shot lists, view sees them' },
  { key: 'schedule', label: 'Schedule', group: 'Project tabs' },
  { key: 'callsheets', label: 'Ordino', group: 'Project tabs', hint: 'Roardino (side menu): edit makes and sends ordinos, view sees them; everyone sees their project\'s ordino on the Overview' },
  { key: 'contacts', label: 'Crew & cast', group: 'Database' },
  { key: 'locations', label: 'Locations', group: 'Database' },
  { key: 'gear', label: 'Equipment', group: 'Database' },
  { key: 'drives', label: 'Drives', group: 'Database' },
  { key: 'logos', label: 'Logos', group: 'Database', hint: 'clients\' and brands\' logos, a folder a brand, kept in pCloud' },
  { key: 'tasks', label: 'Tasks', group: 'Office' },
  { key: 'files', label: 'Documents', group: 'Office', hint: 'documents and spreadsheets' },
  { key: 'calendar', label: 'Calendar', group: 'Other pages' },
  { key: 'share', label: 'Outbox', group: 'Other pages', hint: 'links to clients (once called Share)' },
  // the Lab apps inside the hub, only for whom the administrator opens them (Alex, 27 Oct)
  { key: 'roardino', label: 'Roardino', group: 'Other pages', hint: 'the ordino maker: the side menu and its tab in Share; a project\'s own ordino on the Overview stays with Ordino' },
  { key: 'roarlist', label: 'RoarList', group: 'Other pages', hint: 'the shot list app, a tab of Office; a project\'s Shot list tab stays with Shot list' },
]

/* Ready-made permission sets, so a new person is one click instead of eighteen dropdowns.
   Whatever a preset does not name is 'none'. Finance stays administrators only, whatever is set here. */
export const ROLE_PRESETS = [
  ['Producer', { projects: 'edit', calendar: 'edit', tasks: 'edit', schedule: 'edit', callsheets: 'edit', contacts: 'edit', locations: 'edit', files: 'edit', budget: 'view', gear: 'view', drives: 'view', script: 'view', breakdown: 'view', shots: 'view', music: 'view', share: 'edit' }],
  ['Director', { projects: 'view', script: 'edit', breakdown: 'edit', shots: 'edit', music: 'edit', files: 'edit', tasks: 'edit', calendar: 'view', schedule: 'view', callsheets: 'view', contacts: 'view', locations: 'view', gear: 'view', drives: 'view', share: 'view' }],
  ['Editor', { projects: 'view', files: 'edit', drives: 'edit', music: 'view', calendar: 'view', tasks: 'edit', share: 'view' }],
  ['1st AD', { projects: 'view', schedule: 'edit', callsheets: 'edit', tasks: 'edit', calendar: 'edit', contacts: 'edit', locations: 'edit', breakdown: 'view', shots: 'view', gear: 'view', files: 'view' }],
  ['Crew', { projects: 'view', callsheets: 'view', calendar: 'view', tasks: 'view' }],
  ['Accountant', { projects: 'view', budget: 'edit', gear: 'view', files: 'view' }],
]
export function presetPermissions(preset) {
  return Object.fromEntries(MODULES.map((m) => [m.key, preset[m.key] || 'none']))
}

export const EVENT_TYPES = [
  { key: 'shoot', label: 'Shoot day', color: '#C8503F' },
  { key: 'prep', label: 'Prep', color: '#D9A441' },
  { key: 'scout', label: 'Location scout', color: '#5B9E7A' },
  { key: 'casting', label: 'Casting', color: '#B07FD1' },
  { key: 'rehearsal', label: 'Rehearsal', color: '#E08A5A' },
  { key: 'meeting', label: 'Meeting', color: '#6C9BD1' },
  { key: 'post', label: 'Post', color: '#4FB3BF' },
  { key: 'delivery', label: 'Delivery', color: '#9AA0A6' },
  { key: 'google', label: 'From Google Calendar', color: '#4285F4' },
  { key: 'unavailable', label: 'Not available', color: '#6B7280' },
]

/* The event types are the workspace's own (Alex, 11 Oct: Settings > Calendar > Event types): renamed,
   recoloured, reordered, added, removed. Saved in settings.eventTypes; nothing saved means the
   standard list above. A removed type that events still use stays in the list as removed, so those
   events keep their name and colour, but it is no longer offered. Every type can be removed (Alex,
   11 Oct); Shoot day, From Google Calendar and Not available are always kept as removed rather than
   dropped, since the Ordino, Google sync and days off still make events of them. */
export const FIXED_EVENT_TYPES = ['shoot', 'google', 'unavailable']
export function eventTypesOf(settings) {
  const saved = Array.isArray(settings?.eventTypes) ? settings.eventTypes.filter((t) => t && t.key) : []
  if (!saved.length) return EVENT_TYPES
  const list = [...saved]
  EVENT_TYPES.filter((t) => FIXED_EVENT_TYPES.includes(t.key) && !list.some((x) => x.key === t.key)).forEach((t) => list.push(t))
  return list
}
export const activeEventTypes = (settings) => eventTypesOf(settings).filter((t) => !t.removed)

/* Who sees which calendar (Alex, 11 Oct; Settings > Calendar & projects). settings.calendarAccess maps
   an event type's key, or 'feed:<id>' for a calendar feed, to the ids of the people who see it; no
   entry means everyone. Administrators see every calendar, and everyone sees their own days off.
   The database applies the same rule to the events table (supabase/calendar_access.sql). */
export function canSeeCalendar(settings, user, key) {
  if (!user) return false
  if (user.role === 'admin') return true
  const list = settings?.calendarAccess?.[key]
  return !Array.isArray(list) || list.includes(user.id)
}
export const canSeeEvent = (settings, user, e) =>
  (e.type === 'unavailable' && !!user && e.personId === user.id) || canSeeCalendar(settings, user, e.feedId ? `feed:${e.feedId}` : e.type)

export const ELEMENT_CATEGORIES = [
  'Cast', 'Extras', 'Props', 'Set dressing', 'Wardrobe', 'Makeup & hair', 'Vehicles', 'Animals',
  'Stunts', 'Special effects', 'VFX', 'Sound', 'Camera & grip', 'Special equipment', 'Notes',
]

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const DEFAULT_DEPARTMENTS = ['Production', 'Direction', 'Camera', 'Lighting', 'Grip', 'Sound', 'Art', 'Costume', 'Makeup & hair', 'Locations', 'Casting', 'Post', 'Transport', 'Catering', 'Client', 'Other']
export const departmentsOf = (state) => (state.settings?.departments?.length ? state.settings.departments : DEFAULT_DEPARTMENTS)
export const DEFAULT_GEAR_CATS = ['Camera', 'Lenses', 'Lighting', 'Grip', 'Sound', 'Monitoring & video village', 'Power & distro', 'Art & set', 'Wardrobe & makeup', 'Vehicles', 'Drone & special rigs', 'Expendables', 'Other']
export const gearCategoriesOf = (state) => (state.settings?.gearCategories?.length ? state.settings.gearCategories : DEFAULT_GEAR_CATS)
export const callsheetDefaults = (state) => ({ callTime: '07:00', wrapTime: '19:00', lunchAfterHours: 6, hospital: '', parking: '', tagline: '', footer: '', castOffset: 0, crewOffset: 0, showWeather: true, showSun: true, ...(state.settings?.callsheet || {}) })
/* Who marked themselves not available on a given day. Days off are ordinary calendar events
   of type 'unavailable', stamped with the id of whoever created them, and they can span a
   range, so a single date has to fall inside date..endDate. */
export const unavailableOn = (events, iso) => new Set(
  (events || [])
    .filter((e) => e.type === 'unavailable' && e.date && e.date <= iso && (e.endDate || e.date) >= iso)
    // personId is who the day off is for; days off written before administrators set them for
    // other people carry only createdBy, which was the same person.
    .map((e) => e.personId || e.createdBy)
    .filter(Boolean),
)
export const canSendNotices = (state, user) => !!user && user.role === 'admin'
export const canSeeContacts = (state, user) => !!user && (user.role === 'admin' || (state.settings?.phoneVisibility || 'everyone') === 'everyone')

export function defaultPermissions(level = 'view') {
  return Object.fromEntries(MODULES.map((m) => [m.key, level]))
}

export function emptyState() {
  return {
    version: 1,
    workspace: { name: 'THEMADLIONS', subtitle: 'Projects', createdAt: new Date().toISOString() },
    users: [],
    projects: [],
    events: [],
    library: { contacts: [], locations: [], drives: [], gear: [] },
    todos: [],
    chat: [],
    chats: [],
    notices: [],
    worklog: [],
    finance: { transactions: [], recurring: [], invoices: [], receipts: [], settings: { currency: 'EUR', vatDefault: 24, taxRate: 22, fiscalYearStart: 1 } },
    settings: {
      aiProvider: 'anthropic', aiKey: '', aiModel: AI_MODEL, mapsKey: '',
      logo: '', // data URL, square-ish, max 256px
      callsheet: { callTime: '07:00', wrapTime: '19:00', lunchAfterHours: 6, hospital: '', parking: '', tagline: '', footer: '', castOffset: 0, crewOffset: 0, showWeather: true, showSun: true },
      budgetCurrency: 'EUR', budgetContingency: 10,
      progress: {}, // per category overrides, see progress.js
      driveSeriesOrder: [],
      departments: DEFAULT_DEPARTMENTS,
      gearCategories: DEFAULT_GEAR_CATS,
      newMemberLevel: 'view', // 'none' | 'view' | 'edit'  (default permissions when adding a teammate)
      phoneVisibility: 'everyone', // 'everyone' | 'admins'  (who sees phone numbers and emails of cast and crew)
      shareExpiryDays: 0, // public call sheet links stop working this many days after the shooting day; 0 = never
      weekStart: 'monday', // 'monday' | 'sunday'
      defaultCategory: 'Music Video',
      noticeVibrate: true,
      greekHolidays: true, // show Greek public holidays in the calendars
      aiLanguage: 'greek', // 'greek' | 'english'  (language the AI writes its breakdown in)
      projectCodePrefix: 'TML', // project codes look like TML-2026-001; empty string turns codes off
      productionContacts: [], // [{ id, role, name, phone }] auto-filled into every call sheet
      autoNotice: { taskAssigned: true, chatMessage: true }, // which events pop a notice
    },
  }
}

/* Next project code for this year, e.g. TML-2026-004. Derived from the codes already in
   use instead of a stored counter, so two people creating projects at once cannot collide
   on a stale number. An empty prefix in Settings turns codes off. */
export function nextProjectCode(state, year = new Date().getFullYear()) {
  const prefix = (state?.settings?.projectCodePrefix ?? 'TML').trim()
  if (!prefix) return ''
  const re = new RegExp(`^${prefix.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-${year}-(\\d+)$`, 'i')
  const used = (state?.projects || []).map((p) => re.exec(p.code || '')).filter(Boolean).map((m) => Number(m[1]))
  return `${prefix}-${year}-${String(Math.max(0, ...used) + 1).padStart(3, '0')}`
}

export function emptyProject(partial = {}) {
  return {
    id: uid(),
    title: 'Untitled project',
    category: 'Music Video',
    status: 'Development',
    client: '',
    director: '',
    producer: '',
    startDate: '',
    endDate: '',
    notes: '',
    code: '', // TML-2026-001, filled in by nextProjectCode() when the project is created
    color: '#C8503F',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    script: { text: '', fileName: '', format: '', importedAt: '' },
    scenes: [],
    shootingDays: [],
    locations: [],
    contacts: [],
    shots: [],
    tasks: [],
    budget: { lines: [], contingencyPct: 10, currency: 'EUR', cap: '' },
    gear: [],
    vendors: [],
    post: { cuts: [], deliverables: [] },
    scriptVersions: [],
    music: { tracks: [], activeTrackId: '', sections: [], notes: '' },
    breakdownStatus: 'none',
    hiddenTabs: [], // route names of the tabs this project does not show, see src/lib/tabs.js
    ...partial,
  }
}

/* ---------- adapter (localStorage) ---------- */
const adapter = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw)
      return migrate(parsed)
    } catch {
      return null
    }
  },
  save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (e) {
      console.error('Could not save workspace', e)
    }
  },
}

// an outside budget line's old vendor joins its description as "description | vendor" (Alex, 26 Nov); kept here rather
// than in budget.js, which imports this file
const foldVendor = (l) => {
  if (!l || !(l.vendor || '').trim() || l.memberId || l.contactId || l.locationId) return l
  const v = l.vendor.trim(), d = String(l.description || '').trim()
  const same = d.toLowerCase() === v.toLowerCase() || d.toLowerCase().endsWith(`| ${v.toLowerCase()}`)
  return { ...l, description: !d ? v : same ? d : `${d} | ${v}`, vendor: '' }
}
const OLD_CATEGORIES = { Events: 'Event', 'Feature Film': 'Visuals', Advertise: 'Ad', Corporate: 'Other' }
export function migrateProject(p) {
  // Vendor / payee left the budget line (Alex, 26 Nov): an outside line's vendor joins its description after " | "
  if (p.budget?.lines?.some((l) => l.vendor && !l.memberId && !l.contactId && !l.locationId)) p = { ...p, budget: { ...p.budget, lines: p.budget.lines.map(foldVendor) } }
  if (OLD_CATEGORIES[p.category]) p = { ...p, category: OLD_CATEGORIES[p.category] }
  // New project used to save its form's "isNew" flag into the project, so Edit details took it for
  // a new one and hid the Delivered switch (Alex, 11 Oct); a saved project is never new
  if ('isNew' in p) { const { isNew, ...rest } = p; p = rest }
  return { shots: [], tasks: [], budget: { lines: [], contingencyPct: 10, currency: 'EUR', cap: '' }, gear: [], vendors: [], post: { cuts: [], deliverables: [] }, scriptVersions: [], ...p }
}
function migrate(parsed) {
  // migrations: new modules and fields added after the first release
  parsed.projects = (parsed.projects || []).map(migrateProject)
  parsed.users = (parsed.users || []).map((u) => ({ ...u, permissions: { ...defaultPermissions(u.role === 'admin' ? 'edit' : 'view'), ...(u.permissions || {}) } }))
  return { ...emptyState(), ...parsed, library: { contacts: [], locations: [], drives: [], gear: [], ...(parsed.library || {}) }, finance: { ...emptyState().finance, ...(parsed.finance || {}), recurring: parsed.finance?.recurring || [], invoices: parsed.finance?.invoices || [], receipts: parsed.finance?.receipts || [], settings: { ...emptyState().finance.settings, ...(parsed.finance?.settings || {}) } }, settings: { ...emptyState().settings, ...(parsed.settings || {}), callsheet: { ...emptyState().settings.callsheet, ...(parsed.settings?.callsheet || {}) } } }
}

/* ---------- context ---------- */
const StoreCtx = createContext(null)
/* what changes on its own, often, and matters to one or two screens (who is online, client replies, the
   sync warning, invites): kept apart so a teammate coming online does not redraw every page (useLive) */
const LiveCtx = createContext(null)
const AI_KEY = 'tml_ai_key_v1' // in remote mode the AI key stays in this browser only
const OAI_KEY = 'tml_openai_key_v1'

const memberToUser = (m) => ({
  id: m.user_id,
  name: m.name || m.email,
  email: m.email,
  role: m.role,
  // 'none' and not 'view': this fills in only the modules a member's stored row has never heard of,
  // which in practice means whatever module was added after they joined. Filling those with view
  // handed every new part of the app to everyone the day it shipped.
  permissions: { ...defaultPermissions(m.role === 'admin' ? 'edit' : 'none'), ...(m.permissions || {}) },
  projectAccess: m.project_access === 'all' || m.project_access === '"all"' ? 'all' : m.project_access,
  active: m.active !== false,
  profile: m.profile || {}, // { photo, thumb, position, dept, phone, bio, birthday, showPhone }
  createdAt: m.created_at,
})

const VIEW_AS_KEY = 'tml_view_as'
/* Where "Stop" on the View as bar goes back to: the page it was started from, a person's profile
   or Settings > Team, rather than always Settings. Per tab, like View as itself. */
const VIEW_AS_FROM = 'tml_view_as_from'
export const rememberViewAsFrom = (path) => { try { sessionStorage.setItem(VIEW_AS_FROM, path) } catch { /* private window */ } }
export const viewAsReturnPath = () => { try { return sessionStorage.getItem(VIEW_AS_FROM) || '/settings' } catch { return '/settings' } }
/* Postgres writes a timestamp as ...+00:00 and the browser writes ...Z, so the two never compare
   correctly as text. Everything that asks "is this newer than that" goes through here. */
export const whenMs = (v) => { const n = Date.parse(v || ''); return Number.isFinite(n) ? n : 0 }

// one project changed by fn, the rest of the state passed on as it is
const withProject = (s, id, fn) => {
  const i = s.projects.findIndex((x) => x.id === id)
  if (i < 0) return s
  const p = structuredClone(s.projects[i])
  fn(p)
  p.updatedAt = new Date().toISOString()
  const projects = s.projects.slice()
  projects[i] = p
  return { ...s, projects }
}

/* the rows of the workspace, one kind after another: where each lives in the state, in which table, and how the row the
   database hands back becomes the document the pages use. One table for saving, loading and live changes alike. */
const at = (path) => (s) => path.reduce((o, k) => o?.[k], s) || []
const LISTS = [
  { table: 'projects', kind: '', path: ['projects'], first: true },
  { table: 'events', kind: '', path: ['events'] },
  { table: 'library', kind: 'contact', path: ['library', 'contacts'] },
  { table: 'library', kind: 'location', path: ['library', 'locations'] },
  { table: 'library', kind: 'drive', path: ['library', 'drives'] },
  { table: 'library', kind: 'gear', path: ['library', 'gear'] },
  { table: 'library', kind: 'task', path: ['todos'] },
  { table: 'worklog', kind: '', path: ['worklog'] },
  { table: 'notices', kind: '', path: ['notices'] },
  { table: 'finance', kind: 'tx', path: ['finance', 'transactions'] },
  { table: 'finance', kind: 'recurring', path: ['finance', 'recurring'] },
  { table: 'finance', kind: 'invoice', path: ['finance', 'invoices'] },
  { table: 'finance', kind: 'receipt', path: ['finance', 'receipts'] },
].map((l) => ({ ...l, get: at(l.path) }))
const listOf = (table, kind) => LISTS.find((l) => l.table === table && l.kind === (kind || '')) || null
const COLS = { projects: 'id, data, updated_at', events: 'id, data, updated_at', library: 'id, kind, data, updated_at', worklog: 'id, user_id, data, updated_at', notices: 'id, data, updated_at', finance: 'id, kind, data, updated_at' }
const docOf = (table, r) => {
  if (table === 'projects') return migrateProject({ ...r.data, id: r.id })
  if (table === 'worklog') return { ...r.data, id: r.id, userId: r.user_id }
  if (table === 'finance' && r.kind === 'settings') return { ...emptyState().finance.settings, ...r.data }
  return { ...r.data, id: r.id }
}
const wsDoc = (w) => { const { aiKey, openaiKey, ...settings } = w.settings || {}; return { name: w.name, subtitle: w.subtitle, settings: { ...emptyWs(), ...settings, aiModel: freshModel(settings.aiModel) } } } // eslint-disable-line no-unused-vars
const emptyWs = () => { const { aiKey, openaiKey, ...rest } = emptyState().settings; return rest } // eslint-disable-line no-unused-vars
const setIn = (o, [k, ...rest], v) => ({ ...o, [k]: rest.length ? setIn(o?.[k] || {}, rest, v) : v })
// one row of the state put in (doc) or taken out (null); the very same state back when there is nothing to change
function withRow(s, table, kind, id, doc) {
  if (table === 'workspaces') return doc ? { ...s, workspace: { ...s.workspace, name: doc.name, subtitle: doc.subtitle }, settings: { ...doc.settings, aiKey: s.settings.aiKey, openaiKey: s.settings.openaiKey } } : s
  if (table === 'finance' && kind === 'settings') return doc ? { ...s, finance: { ...s.finance, settings: doc } } : s
  // a deleted row comes back without its kind: it is looked for in every list of its table
  const lists = kind || table !== 'library' && table !== 'finance' ? [listOf(table, kind)] : LISTS.filter((l) => l.table === table)
  let out = s
  for (const l of lists) {
    if (!l) continue
    const list = l.get(out)
    const i = list.findIndex((x) => x.id === id)
    if (!doc) { if (i >= 0) out = setIn(out, l.path, list.filter((x) => x.id !== id)); continue }
    if (i >= 0) { if (list[i] !== doc) { const c = list.slice(); c[i] = doc; out = setIn(out, l.path, c) } } else out = setIn(out, l.path, l.first ? [doc, ...list] : [...list, doc])
  }
  return out
}
// a save that did not go through, in words that help
function saveError(error, table, kind) {
  const file = { library: 'library', finance: 'finance', worklog: 'worklog', notices: 'notices' }[table]
  if (error.code === '42P01' && file) return new Error(`Run supabase/${file}.sql in the SQL editor.`)
  if (error.code === '23514') return new Error(`Run supabase/${{ drive: 'drives', gear: 'equipment', task: 'todos', receipt: 'receipts' }[kind] || file || 'schema'}.sql in the SQL editor.`)
  return Object.assign(new Error(error.message || 'Could not save'), { code: error.code })
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(() => (remote ? emptyState() : adapter.load() || emptyState()))
  const [sessionId, setSessionId] = useState(() => (remote ? '' : localStorage.getItem(SESSION_KEY) || ''))
  const [ready, setReady] = useState(!remote)
  // undefined = we have not looked yet, null = definitely signed out, object = signed in.
  // Starting at null made the app decide "signed out" on the very first render, before
  // getSession() had a chance to restore the stored session, which threw people to the
  // login page every time they opened the app.
  const [authUser, setAuthUser] = useState(undefined)
  const [membership, setMembership] = useState(undefined) // undefined = unknown, null = no access
  const [invites, setInvites] = useState([])
  // people who signed up without an invite and wait for an administrator (supabase/join_requests.sql)
  const [joinRequests, setJoinRequests] = useState([])
  const [bootTick, setBootTick] = useState(0) // bumped to ask the server again whether this account got in
  const [joinRequested, setJoinRequested] = useState(false) // this account's request to join is waiting
  const [online, setOnline] = useState({}) // userId -> 'online' | 'away', from Realtime Presence
  const [syncError, setSyncError] = useState('')
  // "View as": an administrator looking at the app through someone else's permissions. It lives in
  // sessionStorage, so closing the tab ends it and it never follows anyone to another device.
  const [viewAs, setViewAs] = useState(() => { try { return sessionStorage.getItem(VIEW_AS_KEY) || '' } catch { return '' } })
  // Every answer a client has left on a delivery page, oldest first.
  const [replies, setReplies] = useState([])
  const prevRef = useRef(state)
  const timers = useRef({})
  const sync = useRef(null) // what is not on the server yet, see sync.js
  const [saving, setSaving] = useState({ count: 0 }) // { count, since, stuck, error, offline }
  const [refusal, setRefusal] = useState(null) // { text, at }: a change the server did not allow
  /* Opened from this device's copy (lib/cache.js) and not yet refreshed from the server. Changes made meanwhile are
     kept and sent like any other: sync.js joins them with what the server holds, so an old copy never covers what a
     teammate saved since. */
  const stale = useRef(false)
  const syncRef = useRef(null)
  const quiet = useRef(false) // a write the app makes by itself (pictures moved to storage): not in the activity log
  // a conversation being written to the server: its first message waits for it (Alex, 11 Oct: the first
  // message to a new person was refused, it reached the server 0.4 s before the conversation did)

  useEffect(() => {
    try { viewAs ? sessionStorage.setItem(VIEW_AS_KEY, viewAs) : sessionStorage.removeItem(VIEW_AS_KEY) } catch { /* private window */ }
  }, [viewAs])

  /* Clients answer through share_respond(), which writes straight to the database and never touches
     this app's state, so the only way to know is to ask. Asked every minute and a half rather than
     pushed: it is a handful of short rows, and for someone who does not have the app open the real
     answer is a notification on the phone, which is its own piece of work. */
  const mayShare = !!membership && (membership.role === 'admin' || ['view', 'edit'].includes(membership.permissions?.share))
  useEffect(() => {
    const ws = membership?.workspace_id
    if (!remote || !mayShare || !ws) { setReplies([]); return }
    let stop = false
    const read = async () => {
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return
      // No error message on purpose: the responses column only exists once deliveries.sql has been
      // run, and a missing badge is better than a warning on every page.
      const { data, error } = await supabase.from('shares').select('token, responses').eq('workspace_id', ws).eq('kind', 'delivery')
      if (stop || error) return
      const out = []
      for (const row of data || []) {
        for (const r of Array.isArray(row.responses) ? row.responses : []) out.push({ ...r, token: row.token })
      }
      out.sort((a, b) => whenMs(a.at) - whenMs(b.at))
      setReplies((old) => (JSON.stringify(old) === JSON.stringify(out) ? old : out))
    }
    read()
    const timer = setInterval(read, 90000)
    document.addEventListener('visibilitychange', read)
    return () => { stop = true; clearInterval(timer); document.removeEventListener('visibilitychange', read) }
  }, [mayShare, membership?.workspace_id])

  /* local mode persistence */
  useEffect(() => {
    if (!remote) adapter.save(state)
  }, [state])
  useEffect(() => {
    if (remote) return
    try { if (sessionId) localStorage.setItem(SESSION_KEY, sessionId); else localStorage.removeItem(SESSION_KEY) } catch { /* storage full or blocked */ }
  }, [sessionId])

  /* remote mode: auth */
  useEffect(() => {
    if (!remote) return
    supabase.auth.getSession().then(({ data }) => setAuthUser(data.session?.user || null)).catch(() => setAuthUser(null))
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      // A session on any event means still signed in. Only a real sign-out signs out: a
      // refresh that fails once on a bad connection must not throw the person to the login
      // page while their refresh token is still perfectly good.
      if (session?.user) return setAuthUser(session.user)
      if (event === 'SIGNED_OUT') return setAuthUser(null)
    })
    return () => sub.subscription.unsubscribe()
  }, [])

  /* every row of a workspace's table, a page at a time: the database hands out at most 1,000 rows a request, and
     Finance passed that (1,815 rows), so part of it, the settings row with the invoice profile and stamp among it,
     never reached the app, and the next settings save wrote the defaults over it (Alex, 2 Dec 2026) */
  const allRows = async (table, cols, ws) => {
    const out = []
    for (let from = 0; ; from += 1000) {
      const r = await supabase.from(table).select(cols).eq('workspace_id', ws).order('id').range(from, from + 999)
      if (r.error) return { data: null, error: r.error }
      out.push(...(r.data || []))
      if (!r.data || r.data.length < 1000) return { data: out, error: null }
    }
  }
  const loadAll = useCallback(async (ws, who) => {
    const [w, m, p, e, inv, lib, fin, ntc, wl] = await Promise.all([
      supabase.from('workspaces').select('*').eq('id', ws).single(),
      // the team through team_members(): a colleague's phone and birthday only when they let you see them (member_privacy.sql)
      supabase.rpc('team_members'),
      (noBudget(who) ? projectDocs() : Promise.resolve(null)).then((r) => r || allRows('projects', COLS.projects, ws)),
      allRows('events', COLS.events, ws),
      supabase.from('invites').select('*').eq('workspace_id', ws),
      allRows('library', COLS.library, ws),
      allRows('finance', COLS.finance, ws),
      allRows('notices', COLS.notices, ws),
      allRows('worklog', COLS.worklog, ws),
    ])
    if (w.error) throw w.error
    // projects or events that did not come must not look as if there were none
    if (p.error) throw p.error
    if (e.error) throw e.error
    const libRows = lib.error ? [] : lib.data || [] // library table may not exist yet (library.sql not run)
    if (lib.error) console.warn('library not available yet:', lib.error.message)
    const finRows = fin.error ? [] : fin.data || [] // admins only; members get nothing (RLS) or the table is missing
    const finSettings = finRows.find((r) => r.kind === 'settings')?.data || {}
    const ntcRows = ntc.error ? [] : ntc.data || [] // notices table may not exist yet (notices.sql not run)
    const wlRows = wl.error ? [] : wl.data || [] // worklog table may not exist yet (worklog.sql not run)
    const next = {
      ...emptyState(),
      workspace: { name: w.data.name, subtitle: w.data.subtitle, createdAt: w.data.created_at, id: ws },
      users: (m.data || []).map(memberToUser),
      projects: (p.data || []).map((r) => migrateProject({ ...r.data, id: r.id })).sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || '')),
      events: (e.data || []).map((r) => ({ ...r.data, id: r.id })),
      library: {
        contacts: libRows.filter((r) => r.kind === 'contact').map((r) => ({ ...r.data, id: r.id })),
        locations: libRows.filter((r) => r.kind === 'location').map((r) => ({ ...r.data, id: r.id })),
        drives: libRows.filter((r) => r.kind === 'drive').map((r) => ({ ...r.data, id: r.id })),
        // the company's own equipment, Database > Equipment (supabase/equipment.sql)
        gear: libRows.filter((r) => r.kind === 'gear').map((r) => ({ ...r.data, id: r.id })),
      },
      todos: libRows.filter((r) => r.kind === 'task').map((r) => ({ ...r.data, id: r.id })),
      // the hub has no chat any more (Alex, 25 Nov); these stay empty for code that still reads them
      chat: [],
      chats: [],
      notices: ntcRows.map((r) => ({ ...r.data, id: r.id })),
      worklog: wlRows.map((r) => ({ ...r.data, id: r.id, userId: r.user_id })),
      finance: {
        transactions: finRows.filter((r) => r.kind === 'tx').map((r) => ({ ...r.data, id: r.id })),
        recurring: finRows.filter((r) => r.kind === 'recurring').map((r) => ({ ...r.data, id: r.id })),
        invoices: finRows.filter((r) => r.kind === 'invoice').map((r) => ({ ...r.data, id: r.id })),
        // money a client sent against invoices, from the bank (2 Dec 2026): kept apart from transactions, so nothing counts twice
        receipts: finRows.filter((r) => r.kind === 'receipt').map((r) => ({ ...r.data, id: r.id })),
        settings: { ...emptyState().finance.settings, ...finSettings },
      },
      settings: { ...emptyState().settings, ...(w.data.settings || {}), aiModel: freshModel(w.data.settings?.aiModel), aiKey: localStorage.getItem(AI_KEY) || '', openaiKey: localStorage.getItem(OAI_KEY) || '' },
    }
    setInvites(inv.data || [])
    // only administrators read these; before join_requests.sql has run the table is missing, which is fine
    supabase.from('join_requests').select('*').eq('workspace_id', ws).order('created_at').then(({ data, error }) => { if (!error) setJoinRequests(data || []) })
    stale.current = false
    // what this device has not sent yet is laid on top of the fresh copy
    const sy = sync.current
    let shown = next
    if (sy) {
      const rows = { projects: p.data, events: e.data, library: libRows, finance: finRows, notices: ntcRows, worklog: wlRows }
      const here = new Set()
      for (const table of Object.keys(rows)) {
        for (const r of rows[table] || []) {
          here.add(`${table}:${r.id}`)
          const doc = docOf(table, r)
          const show = sy.take(table, r.id, doc, r.updated_at)
          // unlike a live change, "nothing new" is still something to place here: the row was just loaded without it
          if (show && show !== doc) shown = withRow(shown, table, r.kind, r.id, show)
        }
      }
      const wd = wsDoc(w.data)
      const ws1 = sy.take('workspaces', ws, wd)
      if (ws1 && ws1 !== wd) shown = withRow(shown, 'workspaces', '', ws, ws1)
      for (const x of sy.waiting()) if (x.table !== 'workspaces' && (x.mine === null || !here.has(x.key))) shown = withRow(shown, x.table, x.kind, x.id, x.mine)
    }
    prevRef.current = shown
    setState(shown)
    return shown
  }, [])

  /* Load everything once per sign-in. Supabase hands over a new user object every time it renews
     the login (each hour, and whenever the window comes back into view); keyed on the object, the
     whole workspace (projects, library, chat, about 3.5 MB) was downloaded again each time, on every
     open device, which used up the free plan's monthly traffic (16 Oct). Keyed on who it is instead. */
  /* the saver of the signed-in person, with what an earlier visit left unsent on this device */
  const memberRef = useRef(null)
  memberRef.current = membership
  const openSync = async (uid) => {
    if (sync.current?.user === uid) return
    sync.current?.stop()
    const wsId = () => memberRef.current?.workspace_id
    const adapter = (table) => {
      const no = (error, kind) => { if (error) throw saveError(error, table, kind) }
      if (table === 'workspaces') return {
        read: async (id) => { const { data, error } = await supabase.from('workspaces').select('*').eq('id', id).maybeSingle(); no(error); return data && { doc: wsDoc(data) } },
        update: async (id, doc) => { const { data, error } = await supabase.from('workspaces').update({ name: doc.name, subtitle: doc.subtitle, settings: doc.settings }).eq('id', id).select('id'); no(error); return data?.length ? 'saved' : null },
      }
      // what goes beside the document in the row
      const extra = (id, doc, e) => ({
        ...(table === 'events' ? { project_id: doc.projectId || null } : {}),
        ...(table === 'worklog' ? { user_id: doc.userId } : {}),
        ...(table === 'notices' ? { from_id: doc.fromId || null, recipients: doc.to === 'all' ? ['all'] : doc.to } : {}),
        ...(table === 'library' || table === 'finance' ? { kind: e.kind } : {}),
      })
      const admin = () => memberRef.current?.role === 'admin'
      const lite = () => table === 'projects' && noBudget(memberRef.current) // through the functions, see projectRows.js
      return {
        read: async (id, e) => {
          if (lite()) { const r = await projectDocs([id]); if (r) { no(r.error); return r.data[0] ? { doc: docOf(table, r.data[0]), ver: r.data[0].updated_at } : null } }
          const { data, error } = await supabase.from(table).select(COLS[table]).eq('id', id).maybeSingle(); no(error, e.kind); return data && { doc: docOf(table, data), ver: data.updated_at }
        },
        update: async (id, doc, v, e) => {
          if (lite()) { const r = await projectSave(id, doc, v); if (r !== undefined) return r }
          const { data, error } = await supabase.from(table).update({ data: doc, ...extra(id, doc, e) }).eq('id', id).eq('updated_at', v).select('updated_at'); no(error, e.kind); return data?.[0]?.updated_at || null
        },
        insert: async (id, doc, e) => {
          if (lite()) { const r = await projectSave(id, doc); if (r !== undefined) return r }
          const { data, error } = await supabase.from(table).insert({ id, workspace_id: wsId(), data: doc, ...extra(id, doc, e) }).select('updated_at')
          if (error?.code === '23505') return null // it is there already
          no(error, e.kind)
          return data?.[0]?.updated_at || null
        },
        remove: async (id) => { const { error } = await supabase.from(table).delete().eq('id', id); no(error) },
        special: (e) => {
          // A budget line paid to a colleague writes a job into THEIR My work. RLS only lets a person write their own
          // rows (or an administrator anyone's), so a non-admin with Budget edit goes through assign_worklog(), which
          // accepts nothing but a budget-linked job.
          if (table === 'worklog') {
            const d = e.mine || e.base
            if (!d?.budgetLineId || d.userId === uid || admin()) return null
            return async () => {
              const { error } = e.mine ? await supabase.rpc('assign_worklog', { p_id: e.id, p_user: d.userId, p_data: d }) : await supabase.rpc('unassign_worklog', { p_id: e.id })
              if (error?.code === 'PGRST202' || error?.code === '42883') throw new Error('Run supabase/worklog_assign.sql so a budget line can reach a colleague\'s My Finance.')
              no(error)
            }
          }
          // A recipient may only say "Got it", and that goes through ack_notice(), which can write nothing but their
          // own acknowledgement. Only the sender and administrators write the row.
          if (table === 'notices' && e.mine && e.mine.fromId !== uid && !admin()) return async () => {
            const { error } = await supabase.rpc('ack_notice', { p_id: e.id })
            if (error?.code === 'PGRST202' || error?.code === '42883') throw new Error('Run supabase/notices_ack.sql in the SQL editor.')
            no(error)
          }
          return null
        },
      }
    }
    const sy = createSync({
      user: uid,
      adapter,
      signedIn: async () => { const { data } = await supabase.auth.getSession(); return data?.session?.user?.id === uid },
      show: (key, table, kind, id, doc) => setState((s) => { const next = withRow(s, table, kind, id, doc); prevRef.current = next; return next }),
      onStatus: (st) => { if (st.refused) setRefusal({ text: st.refused, at: Date.now() }); else setSaving((o) => (o.count === st.count && o.stuck === st.stuck && o.error === st.error && o.offline === st.offline ? o : st)) },
    })
    sy.user = uid
    sync.current = sy
    setSaving({ count: 0 })
    await sy.adopt()
  }

  const authKey = authUser === undefined ? '' : authUser === null ? 'out' : authUser.id
  useEffect(() => {
    if (!remote) return
    if (authUser === null) {
      sync.current?.stop()
      sync.current = null
      setSaving({ count: 0 })
      setSessionId('')
      setMembership(undefined)
      setReady(true)
      clearCache()
      return
    }
    if (!authUser) return
    let cancelled = false
    let retry = null
    const uid = authUser.id
    ;(async () => {
      // this device's last copy first, so the screens are there before the server answers
      if (!prevRef.current.workspace?.id) {
        const [c] = await Promise.all([readCache(uid), openSync(uid)])
        if (cancelled) return
        if (c && !prevRef.current.workspace?.id) {
          const base = emptyState()
          let cached = { ...base, ...c.state, finance: { ...base.finance, pending: true }, settings: { ...base.settings, ...c.state.settings, aiKey: localStorage.getItem(AI_KEY) || '', openaiKey: localStorage.getItem(OAI_KEY) || '' } }
          for (const x of sync.current?.waiting() || []) cached = withRow(cached, x.table, x.kind, x.id, x.mine)
          stale.current = true
          prevRef.current = cached
          setState(cached)
          setMembership(c.membership)
          setSessionId(uid)
          setReady(true)
        }
      }
      try {
        await openSync(uid)
        const { data, error } = await supabase.rpc('bootstrap', { p_name: authUser.user_metadata?.name || null })
        if (error) throw error
        if (cancelled) return
        // no data: not on the team; { requested: true }: not on the team, and a request to join was left
        if (!data || data.requested) {
          clearCache(uid)
          stale.current = false
          prevRef.current = emptyState()
          setState(emptyState())
          setSessionId('')
          setMembership(null)
          setJoinRequested(!!data?.requested)
          setReady(true)
          return
        }
        setMembership(data)
        const fresh = await loadAll(data.workspace_id, data)
        setSessionId(uid)
        setReady(true)
        if (!cancelled) writeCache(uid, data, fresh)
      } catch (e) {
        console.error(e)
        setSyncError(e.message || String(e))
        setReady(true)
        // ask again shortly; what was changed meanwhile waits on this device
        if (!cancelled) retry = setTimeout(() => setBootTick((n) => n + 1), 8000)
      }
    })()
    return () => {
      cancelled = true
      clearTimeout(retry)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authKey, loadAll, bootTick])

  /* Who has the app open right now (Alex, 11 Oct), through Supabase Realtime Presence, nothing stored:
     every open app joins one presence channel for the workspace and says 'online' while it is looked
     at, 'away' while it sits in another tab or in the background; a closed app (or a phone that put it
     to sleep) drops out by itself. Several devices of one person count as online if any of them is. */
  useEffect(() => {
    const ws = membership?.workspace_id
    const me = authUser?.id
    if (!remote || !ws || !me) return undefined
    const ch = supabase.channel(`presence:${ws}`, { config: { presence: { key: me } } })
    const read = () => {
      const m = {}
      for (const [id, metas] of Object.entries(ch.presenceState())) m[id] = metas.some((x) => x.status === 'online') ? 'online' : 'away'
      setOnline(m)
    }
    const status = () => (document.visibilityState === 'visible' ? 'online' : 'away')
    ch.on('presence', { event: 'sync' }, read)
    ch.subscribe((st) => { if (st === 'SUBSCRIBED') ch.track({ status: status() }).catch(() => {}) })
    const vis = () => { ch.track({ status: status() }).catch(() => {}) }
    document.addEventListener('visibilitychange', vis)
    return () => {
      document.removeEventListener('visibilitychange', vis)
      supabase.removeChannel(ch)
      setOnline({})
    }
  }, [membership?.workspace_id, authUser?.id])

  /* what teammates changed while this device was not listening (asleep, in the background, no signal): the versions of
     every row are asked for, and only the rows that moved are fetched. Without it a laptop woke up with yesterday's
     copy (Alex, 22 Dec 2026). */
  const lastCheck = useRef(0)
  const catching = useRef(false)
  const catchUp = async (gap = 15000) => {
    const sy = sync.current
    const ws = memberRef.current?.workspace_id
    if (!remote || !sy || !ws || stale.current || catching.current || Date.now() - lastCheck.current < gap) return
    catching.current = true
    lastCheck.current = Date.now()
    try {
      const admin = memberRef.current.role === 'admin'
      const found = [] // [table, kind, id, doc or null]
      await Promise.all(Object.keys(COLS).map(async (table) => {
        if (table === 'finance' && !admin) return
        const before = new Set(sy.known(table))
        const lite = table === 'projects' && noBudget(memberRef.current)
        const r = (lite && await projectVersions(ws)) || await allRows(table, 'id, updated_at', ws)
        if (r.error) return
        const moved = r.data.filter((x) => sy.version(table, x.id) !== x.updated_at).map((x) => x.id)
        const there = new Set(r.data.map((x) => x.id))
        for (const id of before) if (!there.has(id)) found.push([table, '', id, null])
        for (let i = 0; i < moved.length; i += 80) {
          const { data } = (lite && await projectDocs(moved.slice(i, i + 80))) || await supabase.from(table).select(COLS[table]).in('id', moved.slice(i, i + 80))
          for (const x of data || []) found.push([table, x.kind || '', x.id, docOf(table, x), x.updated_at])
        }
      }))
      const w = await supabase.from('workspaces').select('*').eq('id', ws).maybeSingle()
      if (w.data) found.push(['workspaces', '', ws, wsDoc(w.data)])
      if (sync.current !== sy || !found.length) return
      setState((s) => {
        let next = s
        for (const [table, kind, id, doc, v] of found) {
          const show = sy.take(table, id, doc, v)
          if (show === null) next = withRow(next, table, kind, id, null)
          else if (show && !(table === 'workspaces' && same(show, { name: s.workspace.name, subtitle: s.workspace.subtitle, settings: wsDoc({ settings: s.settings }).settings }))) next = withRow(next, table, kind, id, show)
        }
        prevRef.current = next
        return next
      })
    } catch (e) { console.warn('could not ask for what changed:', e?.message || e) } finally { catching.current = false }
  }
  const catchRef = useRef(catchUp)
  catchRef.current = catchUp
  useEffect(() => {
    if (!remote) return undefined
    const back = () => {
      if (document.visibilityState === 'hidden') { sync.current?.flush(); return }
      sync.current?.flush()
      catchRef.current()
    }
    const on = () => { sync.current?.flush(); catchRef.current(0) }
    const leave = () => sync.current?.flush()
    document.addEventListener('visibilitychange', back)
    window.addEventListener('focus', back)
    window.addEventListener('online', on)
    window.addEventListener('pagehide', leave)
    // a computer left open on one page: its live line may have dropped without a word
    const t = setInterval(() => { if (document.visibilityState === 'visible') catchRef.current(240000) }, 300000)
    return () => {
      document.removeEventListener('visibilitychange', back)
      window.removeEventListener('focus', back)
      window.removeEventListener('online', on)
      window.removeEventListener('pagehide', leave)
      clearInterval(t)
    }
  }, [])

  /* remote mode: live updates from teammates */
  useEffect(() => {
    if (!remote || !membership) return
    const ws = membership.workspace_id
    let dropped = false
    const row = (table) => async (payload) => {
      const sy = sync.current
      if (!sy) return
      let kind = payload.new?.kind || payload.old?.kind || ''
      let doc = null, v, id = payload.new?.id || payload.old?.id
      if (payload.eventType !== 'DELETE') {
        let r = payload.new
        // Realtime leaves a large document out of its message: ask for the row rather than take it for empty
        if (!r.data || payload.errors?.length) {
          const few = table === 'projects' && noBudget(membership) ? await projectDocs([id]) : null
          const got = few ? { data: few.data?.[0] } : await supabase.from(table).select(COLS[table]).eq('id', id).maybeSingle()
          if (!got.data) return
          r = got.data
        }
        kind = r.kind || kind
        doc = docOf(table, r)
        v = r.updated_at
      }
      setState((s) => {
        const show = sy.take(table, id, doc, v)
        if (show === undefined) return s
        const next = withRow(s, table, kind, id, show)
        prevRef.current = next
        return next
      })
    }
    let ch = supabase.channel('tml-live')
    for (const table of Object.keys(COLS)) ch = ch.on('postgres_changes', { event: '*', schema: 'public', table, filter: `workspace_id=eq.${ws}` }, row(table))
    ch
      .on('postgres_changes', { event: '*', schema: 'public', table: 'join_requests', filter: `workspace_id=eq.${ws}` }, async () => {
        const { data, error } = await supabase.from('join_requests').select('*').eq('workspace_id', ws).order('created_at')
        if (!error) setJoinRequests(data || [])
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'members', filter: `workspace_id=eq.${ws}` }, async () => {
        const { data } = await supabase.rpc('team_members')
        if (data) setState((s) => {
          const next = { ...s, users: data.map(memberToUser) }
          prevRef.current = next
          return next
        })
      })
      .subscribe((st) => {
        if (st === 'SUBSCRIBED') { if (dropped) { dropped = false; catchRef.current(5000) } } else dropped = true
      })
    // without Budget the projects' own line stays silent: this one says which project moved, and it is asked for. A line
    // of its own, so that while its table is not there yet (budget_privacy.sql) the rest stays live
    const pulse = noBudget(membership) ? supabase.channel('tml-pulse').on('postgres_changes', { event: '*', schema: 'public', table: 'project_pulse', filter: `workspace_id=eq.${ws}` }, row('projects')).subscribe() : null
    return () => {
      supabase.removeChannel(ch)
      if (pulse) supabase.removeChannel(pulse)
    }
  }, [membership, authKey]) // eslint-disable-line react-hooks/exhaustive-deps

  /* remote mode: write what changed, debounced per row */
  const schedule = (key, fn, delay = 700, tries = 0) => {
    clearTimeout(timers.current[key])
    timers.current[key] = setTimeout(async () => {
      delete timers.current[key]
      try {
        await fn()
        setSyncError('')
      } catch (e) {
        console.error('sync failed', e)
        setSyncError(e.message || 'Could not save to the server')
        // a lost signal is not the end of it: tried again, unless something newer took its place
        if (tries < 8 && !timers.current[key] && !['42501', 'P0001'].includes(e.code)) schedule(key, fn, Math.min(60000, 2000 * 2 ** tries), tries + 1)
      }
    }, delay)
  }
  const actBuf = useRef({}) // key -> { row, keys:Set, timer }
  const logActivity = (row, mergeKey, key) => {
    if (!remote || !membership || quiet.current) return
    const base = { workspace_id: membership.workspace_id, user_id: authUser?.id || null, user_name: membership.name || authUser?.email || '' }
    if (!mergeKey) { supabase.from('activity').insert({ ...base, ...row }).then(({ error }) => { if (error && error.code !== '42P01') console.warn('activity:', error.message) }); return }
    const b = actBuf.current[mergeKey] || { row, keys: new Set(), timer: null }
    if (key) b.keys.add(key)
    clearTimeout(b.timer)
    b.timer = setTimeout(() => {
      delete actBuf.current[mergeKey]
      supabase.from('activity').insert({ ...base, ...b.row, detail: [...b.keys].join(', ') }).then(({ error }) => { if (error && error.code !== '42P01') console.warn('activity:', error.message) })
    }, 4000)
    actBuf.current[mergeKey] = b
  }
  useEffect(() => installErrors((row) => logActivity(row)), [membership?.workspace_id]) // eslint-disable-line react-hooks/exhaustive-deps
  const PROJECT_KEYS = { title: 'title', status: 'status', category: 'category', client: 'client', director: 'director', producer: 'producer', startDate: 'dates', endDate: 'dates', color: 'colour', coverThumb: 'cover', coverSource: 'cover', coverCrop: 'cover', notes: 'notes', concept: 'concept', script: 'script', scriptVersions: 'script versions', scenes: 'breakdown', shots: 'shot list', shootingDays: 'schedule / call sheets', contacts: 'cast & crew', locations: 'locations', tasks: 'tasks', budget: 'budget', gear: 'equipment', vendors: 'vendors', post: 'post', files: 'files', music: 'music', frozen: 'lock', customStages: 'progress stages', hiddenTabs: 'tabs', shownTabs: 'tabs', chatExcluded: 'chat members', chatMembers: 'chat members' }
  /* the device's copy follows what is on screen: a few seconds after the last change, and when the app
     goes to the background (a phone may close it there) */
  const cacheNow = useRef(null)
  cacheNow.current = () => {
    if (!remote || stale.current || !membership || !authUser?.id || !state.workspace?.id) return
    writeCache(authUser.id, membership, state)
  }
  useEffect(() => {
    if (!remote || stale.current) return undefined
    const t = setTimeout(() => cacheNow.current?.(), 5000)
    return () => clearTimeout(t)
  }, [state])
  useEffect(() => {
    const hide = () => { if (document.visibilityState === 'hidden') cacheNow.current?.() }
    document.addEventListener('visibilitychange', hide)
    return () => document.removeEventListener('visibilitychange', hide)
  }, [])

  const syncDiff = (prev, next) => {
    const sy = sync.current
    if (!remote || !membership || !sy) return
    const ws = membership.workspace_id
    for (const l of LISTS) {
      const was = l.get(prev), now = l.get(next)
      if (was === now) continue
      const before = new Map(was.map((x) => [x.id, x]))
      const ids = new Set()
      for (const x of now) {
        ids.add(x.id)
        const b = before.get(x.id)
        if (b && (b === x || same(b, x))) continue
        if (l.table === 'projects') {
          const about = { target: 'project', target_name: x.title, project_id: x.id }
          if (!b) logActivity({ action: 'created', ...about })
          else if (b.frozen !== x.frozen) logActivity({ action: x.frozen ? 'locked' : 'unlocked', ...about })
          else Object.keys(PROJECT_KEYS).filter((k) => !same(b[k], x[k])).forEach((k) => logActivity({ action: 'updated', ...about }, 'p:' + x.id, PROJECT_KEYS[k]))
        }
        if (l.table === 'events') logActivity({ action: b ? 'updated' : 'created', target: 'event', target_name: x.title || x.type, project_id: x.projectId || null })
        sy.put(l.table, l.kind, x.id, x, b, l.table === 'notices' ? 300 : 700)
      }
      for (const x of was) {
        if (ids.has(x.id)) continue
        if (l.table === 'projects') logActivity({ action: 'deleted', target: 'project', target_name: x.title, project_id: x.id })
        sy.put(l.table, l.kind, x.id, null, x, 0)
      }
    }
    if (!same(prev.finance?.settings, next.finance?.settings)) sy.put('finance', 'settings', 'settings:' + ws, next.finance.settings, prev.finance?.settings)
    const prevU = Object.fromEntries(prev.users.map((u) => [u.id, u]))
    {
      const nextU = new Set(next.users.map((u) => u.id))
      prev.users.filter((u) => !nextU.has(u.id)).forEach((u) =>
        schedule('ud:' + u.id, async () => {
          logActivity({ action: 'removed', target: 'member', target_name: u.name })
          const { error } = await supabase.from('members').delete().eq('workspace_id', ws).eq('user_id', u.id)
          if (error) throw error
        }, 0),
      )
    }
    next.users.forEach((u) => {
      if (prevU[u.id] && (prevU[u.id] === u || same(prevU[u.id], u))) return
      if (!prevU[u.id]) return // new members arrive through invites, not here
      schedule('u:' + u.id, async () => {
        // Only an administrator may write a member row, because it carries role, permissions and
        // project access. So a member editing their own profile goes through set_my_profile(),
        // which touches the profile column of their own row and nothing else. Letting them update
        // the row directly would also let them make themselves an administrator.
        if (u.id === membership.user_id && membership.role !== 'admin') {
          const { error } = await supabase.rpc('set_my_profile', { p: u.profile || {} })
          if (error) throw new Error(error.code === '42883' || error.code === 'PGRST202' ? 'Run supabase/profiles.sql in the SQL editor to enable profiles.' : error.message)
          return
        }
        const { error } = await supabase.from('members').update({ name: u.name, role: u.role, permissions: u.permissions, project_access: u.projectAccess === 'all' ? 'all' : u.projectAccess, active: u.active !== false, profile: u.profile || {} }).eq('workspace_id', ws).eq('user_id', u.id)
        if (error) throw new Error(error.code === '42703' ? 'Run supabase/profiles.sql in the SQL editor to enable profiles.' : error.message)
      }, 0)
    })
    // a full or blocked browser storage (Safari private window) must not stop the rest of the settings from saving
    try { if (next.settings.aiKey !== prev.settings.aiKey) localStorage.setItem(AI_KEY, next.settings.aiKey || '') } catch { /* storage full or blocked */ }
    try { if (next.settings.openaiKey !== prev.settings.openaiKey) localStorage.setItem(OAI_KEY, next.settings.openaiKey || '') } catch { /* storage full or blocked */ }
    if (prev.settings !== next.settings || prev.workspace !== next.workspace) {
      const doc = (st) => wsDoc({ name: st.workspace.name, subtitle: st.workspace.subtitle, settings: st.settings })
      const a = doc(prev), b = doc(next)
      if (!same(a, b)) sy.put('workspaces', '', ws, b, a)
    }
  }

  syncRef.current = syncDiff

  /* covers and small photo pictures kept inside the JSON move to the bucket "thumbs" (lib/thumbs.js), done by
     an administrator's app a few seconds after the state settles; stops for the session if the bucket is
     not there yet (supabase/thumbs.sql) */
  const lifting = useRef(false)
  useEffect(() => {
    if (!remote || stale.current || viewAs || membership?.role !== 'admin' || lifting.current === 'off') return undefined
    const ws = membership.workspace_id
    const t = setTimeout(async () => {
      if (lifting.current) return
      const found = findInline(prevRef.current)
      if (!found.size) return
      lifting.current = true
      try {
        const map = await uploadInline([...found].slice(0, 40), ws)
        if (stale.current) return
        setState((st) => {
          const next = { ...st, projects: swapInline(st.projects, map), library: swapInline(st.library, map) }
          if (next.projects === st.projects && next.library === st.library) return st
          quiet.current = true
          try { syncRef.current?.(prevRef.current, next) } finally { quiet.current = false }
          prevRef.current = next
          return next
        })
        lifting.current = false
      } catch (e) {
        console.warn('pictures stay in the JSON for now:', e.message || e)
        lifting.current = 'off'
      }
    }, 4000)
    return () => clearTimeout(t)
  }, [state, membership, viewAs])

  const api = useMemo(() => {
    // Looking as someone else is a preview and nothing more. Every write is stopped here rather
    // than in each page, so nothing can be saved, posted or logged under their name by accident.
    const update = (fn) => {
      if (viewAs) return undefined
      return setState((s) => {
        const next = fn(structuredClone(s))
        syncDiff(prevRef.current, next)
        prevRef.current = next
        return next
      })
    }
    // One project changes, so only that project is copied: the rest of the state (every other
    // project, the chat, finance) is passed on as it is, and the diff below skips anything that
    // is still the very same object without turning it into text. Typing in a project used to
    // copy and compare the whole workspace on every key, which a phone feels.
    const updateProject = (id, fn) => {
      if (viewAs) return undefined
      return setState((s) => {
        const next = withProject(s, id, fn)
        if (next === s) return s
        syncDiff(prevRef.current, next)
        prevRef.current = next
        return next
      })
    }
    const replaceState = (nextState) => {
      if (viewAs) return
      const next = migrate({ ...nextState })
      if (remote) {
        // import projects and events; users and workspace stay as they are on the server
        update((s) => ({ ...s, projects: next.projects, events: next.events, library: { ...s.library, contacts: [...s.library.contacts.filter((c) => !next.library.contacts.some((x) => x.id === c.id)), ...next.library.contacts], locations: [...s.library.locations.filter((c) => !next.library.locations.some((x) => x.id === c.id)), ...next.library.locations] } }))
      } else setState(next)
    }
    const auth = remote
      ? {
          signIn: async (email, password) => {
            const { error } = await supabase.auth.signInWithPassword({ email, password })
            if (error) throw error
          },
          signUp: async (email, password, name) => {
            const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { name } } })
            if (error) throw error
            return !!data.session // false = email confirmation required
          },
          reset: async (email) => {
            const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + window.location.pathname })
            if (error) throw error
          },
          updatePassword: async (password) => {
            const { error } = await supabase.auth.updateUser({ password })
            if (error) throw error
          },
          google: async () => {
            const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin + window.location.pathname } })
            if (error) throw error
          },
          signOut: async () => {
            // what is still on its way goes first; what cannot go now stays on this device for the next sign-in
            await sync.current?.settle(4000)
            sync.current?.stop()
            sync.current = null
            await clearCache()
            await supabase.auth.signOut()
            setState(emptyState())
            prevRef.current = emptyState()
          },
        }
      : null
    const invite = async (u) => {
      const ws = membership.workspace_id
      const { error } = await supabase.from('invites').upsert({ workspace_id: ws, email: u.email.toLowerCase(), name: u.name, role: u.role, permissions: u.permissions, project_access: u.projectAccess === 'all' ? 'all' : u.projectAccess }, { onConflict: 'workspace_id,email' })
      if (error) throw error
      const { data } = await supabase.from('invites').select('*').eq('workspace_id', ws)
      setInvites(data || [])
    }
    /* Accept someone who signed up (Alex, 11 Oct: "just accept them somewhere"): they become a member
       with the permissions a new teammate gets, and their request goes. Decline only removes the request;
       signing in again asks again. */
    const acceptRequest = async (r, u) => {
      const ws = membership.workspace_id
      const { error } = await supabase.from('members').insert({ workspace_id: ws, user_id: r.user_id, name: r.name || r.email, email: r.email, role: u.role, permissions: u.permissions, project_access: u.projectAccess === 'all' ? 'all' : u.projectAccess })
      if (error && error.code !== '23505') throw error // 23505: already a member, the request is just left over
      await supabase.from('join_requests').delete().eq('id', r.id)
      setJoinRequests((l) => l.filter((x) => x.id !== r.id))
    }
    const declineRequest = async (r) => {
      const { error } = await supabase.from('join_requests').delete().eq('id', r.id)
      if (error) throw error
      setJoinRequests((l) => l.filter((x) => x.id !== r.id))
    }
    const removeInvite = async (id) => {
      const { error } = await supabase.from('invites').delete().eq('id', id)
      if (error) throw error
      setInvites((l) => l.filter((i) => i.id !== id))
    }
    const localBackup = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? JSON.parse(raw) : null
      } catch {
        return null
      }
    }
    return {
      mode: remote ? 'remote' : 'local',
      state,
      update,
      updateProject,
      replaceState,
      sessionId,
      ready,
      authUser,
      membership,
      joinRequested,
      acceptRequest,
      declineRequest,
      recheckAccess: () => setBootTick((n) => n + 1),
      viewAs,
      setViewAs,
      auth,
      invite,
      removeInvite,
      localBackup,
      login: (id) => setSessionId(id),
      logout: () => { setViewAs(''); return remote ? auth.signOut() : setSessionId('') },
    }
  }, [state, sessionId, ready, authUser, membership, joinRequested, viewAs])
  const live = useMemo(() => ({ online, replies, syncError, saving, refusal, saveNow: () => sync.current?.flush(), invites, joinRequests }), [online, replies, syncError, saving, refusal, invites, joinRequests])

  return <StoreCtx.Provider value={api}><LiveCtx.Provider value={live}>{children}</LiveCtx.Provider></StoreCtx.Provider>
}

export function useStore() {
  return useContext(StoreCtx)
}
export function useLive() {
  return useContext(LiveCtx) || {}
}

export function useCurrentUser() {
  const { state, sessionId, viewAs } = useStore()
  const me = state.users.find((u) => u.id === sessionId && u.active !== false) || null
  if (!viewAs || viewAs === sessionId || me?.role !== 'admin') return me
  const them = state.users.find((u) => u.id === viewAs)
  if (!them) return me
  /* A preview, never a hand-over. Their role drops to member and every 'edit' becomes 'view', so the
     screen shows exactly what they see while nothing on it can be used to write. The store refuses
     writes as well, so the two together make the session read-only. */
  const permissions = Object.fromEntries(Object.entries(them.permissions || {}).map(([k, v]) => [k, v === 'edit' ? 'view' : v]))
  return { ...them, role: 'member', permissions, viewingAs: them.name || 'this member' }
}

/* ---------- permissions ---------- */
/* Access given until a date, for the freelancer who is on one job. The day after, every module
   reads as none and no project is reachable, without anyone having to remember to take it away.
   Administrators are never cut off this way, so nobody can lock the owner out of his own app. */
export function accessEnded(user) {
  const until = user?.permissions?.accessUntil
  return !!user && user.role !== 'admin' && !!until && until < toISODate(new Date())
}

export function can(user, moduleKey, level = 'view') {
  if (!user) return false
  if (user.role === 'admin') return true
  if (accessEnded(user)) return false
  const has = user.permissions?.[moduleKey] || 'none'
  if (level === 'view') return has === 'view' || has === 'edit'
  return has === 'edit'
}

/* The Database page in the side menu (people and locations across every project). Alex decides
   per person whether they get it (Settings > Team > a person > Database page); without it they
   still have each project's own Project Database tab. Shown unless switched off, so nobody lost
   it the day the switch arrived. It is a menu choice, not a lock: the same people and locations
   are what a project's tab picks from when it adds someone from the library. */
export function seesDatabase(user) {
  if (!user) return false
  if (user.role === 'admin') return true
  return (can(user, 'contacts') || can(user, 'locations') || can(user, 'drives') || can(user, 'logos')) && user.permissions?.databasePage !== 'hide'
}

export function canAccessProject(user, projectId) {
  if (!user) return false
  if (user.role === 'admin') return true
  if (accessEnded(user)) return false
  if (user.projectAccess === 'all') return true
  return Array.isArray(user.projectAccess) && user.projectAccess.includes(projectId)
}

export function visibleProjects(state, user) {
  return state.projects.filter((p) => canAccessProject(user, p.id))
}

/* ---------- sample data ---------- */
export function sampleProject() {
  const p = emptyProject({
    title: 'Fourteen',
    category: 'Visuals',
    status: 'Pre-production',
    director: 'Alex Konstantinidis',
    producer: 'The Mad Lions',
    startDate: today(),
    color: '#C8503F',
    notes: 'Single-location bunker thriller. Sample data so you can click around.',
  })
  p.script = {
    text: SAMPLE_SCRIPT,
    fileName: 'sample-script.txt',
    format: 'txt',
    importedAt: new Date().toISOString(),
  }
  p.locations = [
    { id: uid(), name: 'Bunker set', address: 'Πειραιώς 260, Ταύρος 177 78, Greece', type: 'Studio', notes: 'Stage A. Load-in from the north gate.', contact: '', phone: '' },
    { id: uid(), name: 'Rooftop', address: 'Λυκαβηττός, Αθήνα, Greece', type: 'Exterior', notes: 'Golden hour only. Permit pending.', contact: '', phone: '' },
  ]
  p.contacts = [
    { id: uid(), kind: 'cast', name: 'Maria P.', character: 'ELENI', dept: 'Cast', role: 'Lead', phone: '', email: '' },
    { id: uid(), kind: 'cast', name: 'Nikos D.', character: 'PETROS', dept: 'Cast', role: 'Lead', phone: '', email: '' },
    { id: uid(), kind: 'crew', name: 'DoP TBC', character: '', dept: 'Camera', role: 'Director of Photography', phone: '', email: '' },
    { id: uid(), kind: 'crew', name: '1st AD TBC', character: '', dept: 'Production', role: '1st Assistant Director', phone: '', email: '' },
  ]
  return p
}

export const SAMPLE_SCRIPT = `FADE IN:

INT. BUNKER - CORRIDOR - NIGHT

A narrow concrete corridor. Emergency lights flicker. ELENI (30s), soaked, drags a heavy steel door shut behind her.

ELENI
(whispering)
Petros? Are you in here?

Silence. A radio crackles somewhere deeper inside.

INT. BUNKER - CONTROL ROOM - CONTINUOUS

Rows of dead monitors. PETROS (40s) sits at a desk holding a revolver, a bottle of whiskey next to him.

PETROS
You shouldn't have come back.

ELENI
The door won't open from outside anymore.

He puts the gun down. She notices a hospital bracelet on his wrist.

EXT. ROOFTOP - DAY

Wind. The city below. ELENI stands at the ledge holding a flare gun. A black SUV idles in the street.

ELENI
(into radio)
Fourteen days. That's all we have.

FADE OUT.`
