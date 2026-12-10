// RoarList inside the hub (Alex, 27 Oct 2026): the hub's own Supabase client, so the page is signed in as the hub
// member with nothing handed over (it runs on the hub's address, in the side menu's frame). Who may do what is the
// Shot list permission (members.permissions.shots): edit makes and changes lists, view only reads them; an
// administrator always edits. The lists belong to the team (table roarlist_lists, supabase/roarlist.sql), each one
// tied to a hub project.
// @ts-ignore: the hub's client is plain JavaScript
import { supabase } from '../../src/lib/supabase.js'

export const sb = supabase as any

export type HubProject = { id: string; name: string; client: string; director: string; dop: string; date: string; status: string }
export type Level = 'none' | 'view' | 'edit'

export const hub = { uid: '', level: 'none' as Level, projects: [] as HubProject[] }
const Q = new URLSearchParams(location.search)
export const scope = Q.get('project') || '' // one project's lists (the project's link to RoarList)
export const embedded = Q.get('embed') === 'hub'
// a tab of the hub's Office on a computer (Alex, 29 Oct: "laid out like the other tabs of Office"): the search and New
// list are on Office's tabs row, the lists and the list in Office's own glass panel (styles.css html.in-office)
export const inOffice = embedded && Q.get('in') === 'office'
if (inOffice) document.documentElement.classList.add('in-office')

const str = (x: unknown) => (typeof x === 'string' ? x : '')
// a person in a project's team with a role like "Director" or "DOP"
function roleName(p: any, re: RegExp) {
  const hit = (Array.isArray(p.contacts) ? p.contacts : []).find((x: any) => re.test(str(x?.role)))
  return str(hit?.name)
}

// only the few fields of a project RoarList needs (its document can be large: budget, files, notes)
const PROJECT_COLS = 'id, title:data->>title, client:data->>client, status:data->>status, director:data->>director, startDate:data->>startDate, deleted:data->deleted, contacts:data->contacts'
const HUB_KEY = 'roarlist-hub'

export async function sessionUid(): Promise<string> {
  if (!sb) return ''
  const { data: { session } } = await sb.auth.getSession() // read from this browser, no trip to the server
  return session?.user?.id || ''
}

// what the last visit learned (permission and projects), so the page can draw before the database answers
export function hubFromMemory(uid: string): boolean {
  try {
    const m = JSON.parse(localStorage.getItem(HUB_KEY) || 'null')
    if (!m || m.uid !== uid || !Array.isArray(m.projects)) return false
    hub.uid = uid; hub.level = m.level; hub.projects = m.projects
    return true
  } catch { return false }
}

export async function loadHub(): Promise<boolean> {
  const uid = await sessionUid()
  if (!uid) return false
  hub.uid = uid
  // the permission and the projects together, not one after the other
  const [{ data: m }, { data: ps }] = await Promise.all([
    sb.from('members').select('role,permissions').eq('user_id', uid).eq('active', true).maybeSingle(),
    sb.from('projects').select(PROJECT_COLS),
  ])
  hub.level = !m ? 'none' : m.role === 'admin' ? 'edit' : ((m.permissions || {}).shots || 'none')
  hub.projects = (ps || []).filter((d: any) => !d.deleted).map((d: any) => ({
    id: d.id, name: str(d.title) || 'Untitled project', client: str(d.client), status: str(d.status),
    director: str(d.director) || roleName(d, /^director$|σκηνοθ/i), dop: roleName(d, /\bdop\b|director of photography|cinematograph|διευθ.*φωτογρ/i),
    date: /^\d{4}-\d{2}-\d{2}$/.test(str(d.startDate)) ? d.startDate : '',
  })).sort((a: HubProject, b: HubProject) => a.name.localeCompare(b.name))
  try { localStorage.setItem(HUB_KEY, JSON.stringify({ uid, level: hub.level, projects: hub.projects })) } catch { /* full */ }
  return true
}

export const projectName = (id: string) => hub.projects.find((p) => p.id === id)?.name || ''
export const canEdit = () => hub.level === 'edit'

// the hub follows the frame's look: the frame says when it has drawn, so the hub fades it in (as Roardino)
export function ready() { try { if (embedded) parent.postMessage({ type: 'roarlist:ready' }, location.origin) } catch { /* not framed */ } }
// a list opened from the hub (the project's link): the hub's own page for that project
export const hubUrl = (path: string) => `${location.origin}${location.pathname.replace(/roarlist\/?(index\.html)?$/, '')}#${path}`
