/* Joining what two people changed in the same row (Alex, 22 Dec 2026: a laptop that woke up from sleep saved its old
   copy of a project over a colleague's new budget line). A project is one JSON document, so a save must never put a
   whole document in place of another: it takes only what this person changed since the copy they started from (base)
   and lays it on what the server holds now (theirs).
     - a field only one of the two changed: that change stays;
     - a list of things with an id (budget lines, tasks, crew): each one by itself, so two added lines both stay;
     - the very same field changed by both: mine, unless the caller says theirs is the newer (preferTheirs);
     - something I deleted that they changed meanwhile: it stays. */

const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v)

/* deep, whatever the order of the keys: Postgres hands an object's keys back in an order of its own; a key that is
   there but undefined is the same as no key, as it is in JSON */
export function same(a, b) {
  if (a === b) return true
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((x, i) => same(x, b[i]))
  if (isObj(a) && isObj(b)) {
    for (const k of Object.keys(a)) if (!same(a[k], b[k])) return false
    for (const k of Object.keys(b)) if (b[k] !== undefined && a[k] === undefined) return false
    return true
  }
  // not a number: JSON has none, it comes back as null
  return (typeof a === 'number' && Number.isNaN(a) && (b === null || Number.isNaN(b))) || (typeof b === 'number' && Number.isNaN(b) && a === null)
}

// a list that can be joined one by one: every item has an id of its own, or every item is a plain word or number seen once
const idOf = (x) => (isObj(x) && (typeof x.id === 'string' || typeof x.id === 'number') ? `#${x.id}` : typeof x === 'string' || typeof x === 'number' ? `=${x}` : null)
function keysOf(list) {
  const out = []
  const seen = new Set()
  for (const x of list) {
    const k = idOf(x)
    if (k === null || seen.has(k)) return null
    seen.add(k)
    out.push(k)
  }
  return out
}

function mergeList(base, mine, theirs, preferTheirs) {
  const kb = keysOf(base), km = keysOf(mine), kt = keysOf(theirs)
  if (!kb || !km || !kt) return preferTheirs ? theirs : mine
  const at = (keys, list) => new Map(keys.map((k, i) => [k, list[i]]))
  const b = at(kb, base), m = at(km, mine), t = at(kt, theirs)
  const out = new Map()
  for (const k of new Set([...kt, ...km])) {
    const inB = b.has(k)
    if (m.has(k) && t.has(k)) out.set(k, merge3(inB ? b.get(k) : undefined, m.get(k), t.get(k), preferTheirs))
    else if (m.has(k)) { if (!inB || !same(b.get(k), m.get(k))) out.set(k, m.get(k)) } // theirs has it no more: gone, unless I changed it
    else if (!inB || !same(b.get(k), t.get(k))) out.set(k, t.get(k)) // I deleted it: gone, unless they changed it
  }
  // the order: mine when I am the one who moved things about, theirs otherwise; what only the other list has goes
  // right after the one it stood behind there
  const both = (keys, a, c) => keys.filter((k) => a.has(k) && c.has(k))
  const moved = both(kb, m, b).join() !== both(km, m, b).join()
  const lead = moved ? km : kt, other = moved ? kt : km
  const order = lead.filter((k) => out.has(k))
  const placed = new Set(order)
  other.forEach((k, i) => {
    if (!out.has(k) || placed.has(k)) return
    let j = i - 1
    while (j >= 0 && !placed.has(other[j])) j--
    order.splice(j < 0 ? 0 : order.indexOf(other[j]) + 1, 0, k)
    placed.add(k)
  })
  return order.map((k) => out.get(k))
}

export function merge3(base, mine, theirs, preferTheirs = false) {
  if (same(mine, theirs) || same(theirs, base)) return mine
  if (same(mine, base)) return theirs
  if (isObj(mine) && isObj(theirs)) {
    const b = isObj(base) ? base : {}
    const out = {}
    for (const k of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
      const v = merge3(b[k], mine[k], theirs[k], preferTheirs)
      if (v !== undefined) out[k] = v
    }
    return out
  }
  if (Array.isArray(mine) && Array.isArray(theirs)) return mergeList(Array.isArray(base) ? base : [], mine, theirs, preferTheirs)
  // one of the two took the field away: the one who wrote something in it keeps it
  if (mine === undefined) return theirs
  if (theirs === undefined) return mine
  return preferTheirs ? theirs : mine
}
