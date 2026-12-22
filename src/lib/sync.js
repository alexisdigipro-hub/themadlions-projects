import { merge3, same } from './merge.js'
import { adoptRows, dropRow, keepRow } from './outbox.js'

/* Saving to the server (rebuilt 22 Dec 2026). What the store changes is handed here a row at a time; this keeps it on
   the device until the server has it, joins it with what others saved meanwhile (lib/merge.js) and tries again until it
   goes through. A write goes in only if the row is still the version just read (updated_at), so two people saving in
   the same second cannot cover each other either.

   key        'table:id'
   base       the last copy of a row the server is known to hold
   ver        that copy's updated_at
   pending    key -> { key, table, kind, id, mine (null: deleted), base, at, seq, tries }

   adapter(table) gives { read(id), update(id, doc, ver, meta), insert(id, doc, meta), remove(id), special(entry) }.
   show(key, table, kind, id, doc or null) puts a joined copy on the screen. */

const WAITS = [2000, 5000, 10000, 20000, 30000, 60000]
// a call that never answers (a dead signal keeps it hanging) counts as failed; if it lands after all, the next try joins it
const within = (p, ms = 25000) => new Promise((ok, bad) => { const t = setTimeout(() => bad(new Error('timed out')), ms); Promise.resolve(p).then((v) => { clearTimeout(t); ok(v) }, (e) => { clearTimeout(t); bad(e) }) })
export const keyOf = (table, id) => `${table}:${id}`

// a refusal that asking again will not change: no right to write this row
const refused = (e) => e?.code === '42501' || e?.code === 'P0001' || e?.code === 'REFUSED'
// nothing reached the server
const offline = (e) => (typeof navigator !== 'undefined' && navigator.onLine === false) || /failed to fetch|load failed|networkerror|network request|fetch failed|timeout|timed out/i.test(String(e?.message || e || ''))

export function createSync({ user, adapter, show, onStatus, signedIn }) {
  const base = new Map()
  const ver = new Map()
  const pending = new Map()
  const timers = new Map()
  const flying = new Map() // key -> the doc being written right now, so its own echo is not taken for news
  let stopped = false
  let problem = null // { text, offline }
  const status = () => {
    if (stopped) return
    const list = [...pending.values()]
    onStatus({ count: list.length, since: list.length ? Math.min(...list.map((e) => e.since)) : 0, stuck: list.some((e) => e.tries > 0), error: list.length ? problem?.text || '' : '', offline: !!(list.length && problem?.offline) })
  }
  const keep = (e) => { pending.set(e.key, e); keepRow(user, e); status() }
  const forget = (key) => { pending.delete(key); dropRow(user, key); if (!pending.size) problem = null; status() }
  const newer = (a, b) => !!a && !!b && a > b // the same format from the same database, so text order is time order

  const later = (key, ms) => {
    clearTimeout(timers.get(key))
    timers.set(key, setTimeout(() => { timers.delete(key); send(key) }, ms))
  }

  async function send(key) {
    const e = pending.get(key)
    if (!e || stopped) return
    if (flying.has(key)) return later(key, 400) // one write of a row at a time
    const seq = e.seq
    const mine = e.mine
    const db = adapter(e.table)
    flying.set(key, null)
    try {
      // with no session the server would answer as to a stranger, "no such row", and that is not news
      if (!(await within(signedIn()))) throw new Error('Signed out: sign in again and it will be saved.')
      let saved
      const own = db.special?.(e)
      if (own) { await within(own()); saved = { doc: mine } }
      else if (mine === null) { await within(db.remove(e.id)); saved = { doc: null } }
      else {
        for (let i = 0; i < 5 && !saved; i++) {
          const row = await within(db.read(e.id, e))
          if (!row) {
            // it was there when I changed it and is not any more: someone deleted it
            if (e.base) { saved = { doc: null, gone: true }; break }
            flying.set(key, mine)
            const v = await within(db.insert(e.id, mine, e))
            if (v) saved = { doc: mine, ver: v }
            continue // someone (or an earlier try whose answer was lost) made it first: read it and join
          }
          // an old change found on this device again: where both changed the same field, the later of the two
          const old = Date.now() - e.at > 60000 && row.ver && Date.parse(row.ver) > e.at
          const doc = merge3(e.base || undefined, mine, row.doc, old)
          if (same(doc, row.doc)) { saved = { doc: row.doc, ver: row.ver }; break }
          flying.set(key, doc)
          const v = await within(db.update(e.id, doc, row.ver, e))
          if (v) saved = { doc, ver: v }
          else if (i === 4) throw Object.assign(new Error('You do not have the right to change this.'), { code: 'REFUSED', doc: row.doc, ver: row.ver })
        }
        if (!saved) throw new Error('The server is busy with this one.')
      }
      flying.delete(key)
      if (saved.doc === null) { base.delete(key); ver.delete(key) } else { base.set(key, saved.doc); if (saved.ver) ver.set(key, saved.ver) }
      problem = null
      const now = pending.get(key)
      if (!now) return
      if (now.seq === seq) {
        forget(key)
        if (saved.gone || (mine && !same(saved.doc, mine))) show(key, e.table, e.kind, e.id, saved.doc)
        return
      }
      // changed again while it was being written: what is new since then, on top of what the server now holds
      if (saved.doc === null || now.mine === null) {
        if (saved.gone && now.mine) { forget(key); show(key, e.table, e.kind, e.id, null); return }
        keep({ ...now, base: saved.doc, tries: 0 })
      } else {
        const next = merge3(mine, now.mine, saved.doc)
        if (same(next, saved.doc)) { forget(key); if (!same(next, now.mine)) show(key, e.table, e.kind, e.id, next); return }
        keep({ ...now, base: saved.doc, mine: next, tries: 0 })
        if (!same(next, now.mine)) show(key, e.table, e.kind, e.id, next)
      }
      later(key, 300)
    } catch (err) {
      flying.delete(key)
      console.warn('not saved yet:', key, err?.message || err)
      const now = pending.get(key)
      if (!now || stopped) return
      if (refused(err)) {
        // never saved, and never will be: the screen goes back to what the server has, and says so
        const back = err.doc || base.get(key) || e.base || null
        forget(key)
        if (err.doc) { base.set(key, err.doc); ver.set(key, err.ver) }
        show(key, e.table, e.kind, e.id, back)
        onStatus({ refused: err.code === 'REFUSED' || err.code === '42501' ? 'You do not have the right to change this. It is back as it was.' : err.message })
        return
      }
      problem = { text: offline(err) ? '' : err?.message || 'Could not save', offline: offline(err) }
      keep({ ...now, tries: (now.tries || 0) + 1 })
      later(key, WAITS[Math.min(now.tries || 0, WAITS.length - 1)])
    }
  }

  return {
    // a row changed on this device; before is the copy it was changed from (used when the server's is not known yet)
    put(table, kind, id, mine, before, wait = 700, extra) {
      const key = keyOf(table, id)
      const old = pending.get(key)
      const from = old ? old.base : base.has(key) ? base.get(key) : before || null
      if (mine === null && !from && old && !flying.has(key)) { clearTimeout(timers.get(key)); timers.delete(key); forget(key); return } // made and deleted before it was ever sent
      keep({ key, table, kind, id, mine, base: from, at: Date.now(), since: old?.since || Date.now(), seq: (old?.seq || 0) + 1, tries: old?.tries || 0, ...(extra ? { extra } : {}) })
      later(key, old?.tries ? 200 : wait)
    },
    // a row as the server holds it (a load, a teammate's save): gives back what to show, or undefined for nothing new
    take(table, id, doc, v) {
      const key = keyOf(table, id)
      const p = pending.get(key)
      if (doc === null) {
        base.delete(key); ver.delete(key)
        if (p?.mine && !p.base) return undefined // not on the server yet
        if (p) { clearTimeout(timers.get(key)); forget(key) }
        return null
      }
      if (newer(ver.get(key), v)) return p ? (p.mine === null ? undefined : p.mine) : base.get(key)
      if (flying.has(key) && flying.get(key) && same(flying.get(key), doc)) return p?.mine || undefined // my own save coming back
      base.set(key, doc)
      if (v) ver.set(key, v)
      if (!p) return doc
      if (p.mine === null) return undefined // I deleted it
      if (flying.has(key)) return p.mine // the write under way reads the row itself, and shows the joined copy
      const next = merge3(p.base || undefined, p.mine, doc)
      if (same(next, doc)) { clearTimeout(timers.get(key)); forget(key); return doc }
      keep({ ...p, base: doc, mine: next, seq: p.seq + 1 })
      return next
    },
    // what a tab that is gone left on this device, once per start
    async adopt() {
      const rows = await adoptRows(user)
      for (const e of rows) {
        if (pending.has(e.key)) continue
        pending.set(e.key, { ...e, tries: 0, since: Date.now() })
        later(e.key, 1500)
      }
      if (rows.length) status()
      return rows.length
    },
    waiting: () => [...pending.values()],
    version: (table, id) => ver.get(keyOf(table, id)),
    known: (table) => [...ver.keys()].filter((k) => k.startsWith(`${table}:`)).map((k) => k.slice(table.length + 1)),
    // now rather than at the next try: the signal is back, the page is looked at again, Try now
    flush() { for (const key of pending.keys()) later(key, 0) },
    async settle(ms) {
      this.flush()
      const end = Date.now() + ms
      while (pending.size && Date.now() < end) await new Promise((ok) => setTimeout(ok, 100))
      return !pending.size
    },
    stop() { stopped = true; for (const t of timers.values()) clearTimeout(t); timers.clear() },
  }
}
