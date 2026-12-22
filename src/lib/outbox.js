/* What is not on the server yet, kept on this device (Alex, 22 Dec 2026: a change made with no signal was shown as if
   saved and was gone after a refresh). One small row per changed thing in IndexedDB, written the moment it changes and
   taken out once the server has it, so a closed tab, a dead battery or a lost signal loses nothing.
   Each open tab writes under its own name; a new tab takes over only what a tab that is gone left behind (a tab holds
   a lock for as long as it lives). Everything here fails quietly: with no IndexedDB (a private window) the changes are
   still kept in memory and tried again. */
const DB = 'tml-outbox'
const STORE = 'rows'
const TAB = Math.random().toString(36).slice(2) + Date.now().toString(36)
const LOCK = 'tml-tab-'
let held = false
try {
  if (navigator.locks) { navigator.locks.request(LOCK + TAB, () => new Promise(() => {})).catch(() => {}); held = true }
} catch { /* an old browser */ }

let dbp = null
const open = () => {
  if (dbp) return dbp
  dbp = new Promise((ok, bad) => {
    if (typeof indexedDB === 'undefined') return bad(new Error('no IndexedDB'))
    const r = indexedDB.open(DB, 1)
    r.onupgradeneeded = () => r.result.createObjectStore(STORE)
    r.onsuccess = () => ok(r.result)
    r.onerror = () => bad(r.error)
  })
  dbp.catch(() => { dbp = null })
  return dbp
}
const run = async (mode, fn) => {
  const db = await open()
  return new Promise((ok, bad) => {
    const tx = db.transaction(STORE, mode)
    const req = fn(tx.objectStore(STORE))
    tx.oncomplete = () => ok(req?.result)
    tx.onerror = () => bad(tx.error)
    tx.onabort = () => bad(tx.error)
  })
}
open().catch(() => {}) // opened ahead, so the first change is written at once

const name = (user, key) => `${user}|${TAB}|${key}`
export const keepRow = (user, entry) => run('readwrite', (s) => s.put({ ...entry, user, tab: TAB }, name(user, entry.key))).catch(() => {})
export const dropRow = (user, key) => run('readwrite', (s) => s.delete(name(user, key))).catch(() => {})

// what tabs that are gone left behind for this person, oldest first; they become this tab's own
export async function adoptRows(user) {
  try {
    const all = (await run('readonly', (s) => s.getAll())) || []
    const others = all.filter((e) => e.user === user && e.tab !== TAB)
    if (!others.length) return []
    let alive = null
    if (held) { const q = await navigator.locks.query(); alive = new Set((q.held || []).map((l) => l.name)) }
    const mine = others.filter((e) => (alive ? !alive.has(LOCK + e.tab) : Date.now() - e.at > 60000))
    if (!mine.length) return []
    await run('readwrite', (s) => { mine.forEach((e) => { s.delete(`${user}|${e.tab}|${e.key}`); s.put({ ...e, tab: TAB }, name(user, e.key)) }) })
    return mine.sort((a, b) => a.at - b.at)
  } catch { return [] }
}
