import { supabase } from './supabase.js'

/* Where a member's projects are read from and saved to (Alex, 22 Dec 2026: the budget's amounts were sent to everyone).
   Administrators and members with Budget use the table. The others go through supabase/budget_privacy.sql's functions,
   which leave the amounts out; until that file has run, the functions are not there and the table answers as before.
   Asked every time rather than remembered, so an app left open carries on the moment the file has run. */
export const noBudget = (m) => !!m && m.role !== 'admin' && !['view', 'edit'].includes(m.permissions?.budget)
const missing = (e) => e?.code === 'PGRST202' || e?.code === '42883'

// null: the functions are not there, use the table
export async function projectDocs(ids = null) {
  const out = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.rpc('project_docs', { p_ids: ids }).order('id').range(from, from + 999)
    if (missing(error)) return null
    if (error) return { data: null, error }
    out.push(...(data || []))
    if (!data || data.length < 1000) return { data: out, error: null }
  }
}
// only which version each is at
export async function projectVersions(ws) {
  const out = []
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from('project_pulse').select('id, updated_at').eq('workspace_id', ws).order('id').range(from, from + 999)
    if (error?.code === 'PGRST205' || error?.code === '42P01') return null
    if (error) return { data: null, error }
    out.push(...(data || []))
    if (!data || data.length < 1000) return { data: out, error: null }
  }
}
// undefined: not there, use the table; else the new version, or null when the row moved on meanwhile
export async function projectSave(id, doc, ver = null) {
  const { data, error } = await supabase.rpc('project_save', { p_id: id, p_data: doc, p_ver: ver })
  if (missing(error)) return undefined
  if (error) throw Object.assign(new Error(error.message || 'Could not save'), { code: error.code })
  return data || null
}

/* ---------- the trash (supabase/project_trash.sql) ---------- */
// false: the trash is not set up yet; true: the project and the rows named are in it, and gone from where they were
export async function trashProject(id, { events, finance, worklog }) {
  const { error } = await supabase.rpc('project_trash_put', { p_id: id, p_events: events, p_finance: finance, p_worklog: worklog })
  if (missing(error)) return false
  if (error) throw new Error(error.message)
  return true
}
export async function trashList() {
  const { data, error } = await supabase.from('project_trash').select('id, title, deleted_at, deleted_name').order('deleted_at', { ascending: false }).limit(200)
  if (error) { if (error.code === 'PGRST205' || error.code === '42P01') return null; throw new Error(error.message) }
  return data || []
}
export const trashBack = async (id) => { const { error } = await supabase.rpc('project_trash_back', { p_trash: id }); if (error) throw new Error(error.message) }
export const trashDrop = async (id) => { const { error } = await supabase.rpc('project_trash_drop', { p_trash: id }); if (error) throw new Error(error.message) }
