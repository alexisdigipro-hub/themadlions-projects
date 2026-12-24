import { memo, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { useGrow } from '../lib/grow.js'
import { Button, Confirm, Empty, Field, Input, Modal, Textarea, useToast } from '../components/ui.jsx'
import { DbAdd, DbBar, DbStats, ListRow, useFitScroll } from '../components/DbTools.jsx'
import { uid, useStore } from '../lib/store.jsx'
import { fold } from '../lib/library.js'
import { cachedContacts, emptyContact, keepContacts, loadContacts, markContactsUsed, parseContactsFile, removeContacts, sameKey, saveContacts, searchText, toBook, toCsv, toVcf } from '../lib/addressBook.js'
import { download, fmtDate } from '../lib/dates.js'
import CoverCropper from '../components/CoverCropper.jsx'
import { QUICK, intl } from '../components/InfoCard.jsx'
import { compress } from '../lib/photos.js'
import { centred } from '../lib/coverCrop.js'

/* Database > Contacts (Alex, 27 Oct 2026): the administrator's own address book. Import a contacts file (.vcf from
   an iPhone or a Mac, .csv from Google or Outlook), search it, and move anyone with one button to Crew or Cast,
   where whoever has the Crew & cast permission sees them. Contacts itself only administrators see (Database.jsx
   shows the tab to them only, and the address_book table refuses everyone else). */

// the first letters of the name (a number or an emoji makes none: then a phone glyph)
const initials = (n) => (n || '').split(/\s+/).map((x) => (x.match(/\p{L}/u) || [])[0]).filter(Boolean).slice(0, 2).join('').toUpperCase() || '☏'
const PAGE = 60 // drawn at first; the rest as the list is scrolled (lib/grow.js)
// one Greek collator for every sort: localeCompare with a locale made a new one on each of ~20,000 comparisons
const EL = new Intl.Collator('el', { sensitivity: 'base' })
const foldName = (n) => String(n || '').trim().toLocaleLowerCase('el').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ')
const digits9 = (p) => { const d = String(p || '').replace(/\D/g, ''); return d.length >= 9 ? d.slice(-9) : '' }
// the specialty, for the order and the groups: the same word in any case or accent is one group
const specialtyOf = (c) => (c.company || '').trim()
const keys = new Map() // the few specialties, folded once each
const groupKey = (c) => {
  const s = specialtyOf(c)
  let k = keys.get(s)
  if (k === undefined) { k = s.toLocaleLowerCase('el').normalize('NFD').replace(/[\u0300-\u036f]/g, ''); keys.set(s, k) }
  return k
}

const COMMON_SPECS = ['Director', 'Assistant Director', 'Producer', 'Production Manager', 'Production Assistant', 'DOP', 'Camera Operator', 'Focus Puller', 'Steadicam', 'Gaffer', 'Electrician', 'Grip', 'Sound', 'Art Director', 'Set Designer', 'Stylist', 'Make Up', 'Hair Stylist', 'Editor', 'Colorist', 'VFX Artist', 'Photographer', 'Drone', 'Actor', 'Model', 'Dancer', 'Choreographer', 'Artist', 'Music Producer', 'Manager', 'Driver', 'Catering']
// the contact's fields that count when two of them are joined
const FILL = ['phone', 'phone2', 'email', 'company', 'title']
const filled = (c) => FILL.filter((k) => c[k]).length + (c.notes ? 1 : 0)
/* Duplicates: the same mobile (last 9 digits), the same email or the same name (case and accents aside) puts two
   contacts in one group; a group is everyone linked that way */
const mi = (d) => <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
const MENU_ICO = {
  in: mi(<><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><path d="M5 20h14" /></>),
  out: mi(<><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" /><path d="M5 20h14" /></>),
  dup: mi(<><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" /></>),
  gap: mi(<><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-3.6 3.1-6.5 7-6.5" /><path d="M17 14v3.5M17 20.5v.01" /></>),
  tag: mi(<><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.3" /></>),
}
function findDuplicates(list) {
  const parent = new Map(list.map((c) => [c.id, c.id]))
  const find = (x) => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x) } return x }
  const join = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb) }
  const seen = new Map()
  const link = (key, id) => { if (!key) return; if (seen.has(key)) join(seen.get(key), id); else seen.set(key, id) }
  for (const c of list) {
    link(digits9(c.phone) && 't' + digits9(c.phone), c.id)
    link(digits9(c.phone2) && 't' + digits9(c.phone2), c.id)
    link(c.email && 'e' + c.email.trim().toLowerCase(), c.id)
    const n = foldName(c.name)
    if (n && !/^[\d\s+]+$/.test(n)) link('n' + n, c.id)
  }
  const groups = new Map()
  for (const c of list) { const r = find(c.id); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(c) }
  return [...groups.values()].filter((g) => g.length > 1).map((g) => g.sort((a, b) => filled(b) - filled(a)))
}
/* Incomplete (Alex, 28 Oct: "like Duplicates, the contacts with only a name, only a phone, or missing things"): the
   kinds of gap, each a test on one contact; a contact can be in several */
const realName = (c) => { const n = String(c.name || '').trim(); return !!n && !/^[\d\s+()./-]+$/.test(n) }
const hasPhone = (c) => /\d{5,}/.test(String(c.phone || '').replace(/\D/g, '') + ' ' + String(c.phone2 || '').replace(/\D/g, ''))
const GAPS = [
  ['nameonly', 'Name only', 'a name and nothing to reach them by', (c) => realName(c) && !hasPhone(c) && !c.email],
  ['numberonly', 'Number only', 'a phone but no real name', (c) => hasPhone(c) && !realName(c)],
  ['nophone', 'No phone', '', (c) => !hasPhone(c)],
  ['noemail', 'No email', '', (c) => !c.email],
  ['nospec', 'No specialty', '', (c) => !specialtyOf(c)],
]
const gapsOf = (c) => GAPS.filter(([, , , t]) => t(c)).map(([k, label]) => [k, label])
// several contacts made one: the main one keeps its fields and takes the others' where it has none; a second
// number goes to Other phone, anything more into the notes, so nothing is lost
function mergeInto(main, others) {
  const m = { ...main, lib: Object.assign({}, ...others.map((o) => o.lib || {}), main.lib || {}) }
  const nums = new Set([digits9(m.phone), digits9(m.phone2)].filter(Boolean))
  const extra = []
  for (const o of others) {
    for (const k of ['email', 'company', 'title']) { if (!m[k] && o[k]) m[k] = o[k]; else if (k === 'email' && o.email && o.email.toLowerCase() !== (m.email || '').toLowerCase()) extra.push(o.email) }
    for (const ph of [o.phone, o.phone2]) {
      const d = digits9(ph)
      if (!d || nums.has(d)) continue
      nums.add(d)
      if (!m.phone) m.phone = ph; else if (!m.phone2) m.phone2 = ph; else extra.push(ph)
    }
    if (o.notes && !(m.notes || '').includes(o.notes)) m.notes = [m.notes, o.notes].filter(Boolean).join('\n')
    if (o.fav) m.fav = true
    if (o.addedAt && (!m.addedAt || o.addedAt < m.addedAt)) m.addedAt = o.addedAt
  }
  if (extra.length) m.notes = [m.notes, `Also ${extra.join(', ')}`].filter(Boolean).join('\n')
  return m
}

// who is in Crew or Cast, said on the row and the card
const inLibrary = (c) => [c.lib?.crew && 'Crew', c.lib?.cast && 'Cast'].filter(Boolean).join(' & ')
// + Crew puts the contact in Crew; ✓ Crew (in it already) takes them out after a second tap, they stay in Contacts
function LibToggle({ c, kind, small = false, act }) {
  const label = kind === 'cast' ? 'Cast' : 'Crew'
  return c.lib?.[kind]
    ? <Confirm onConfirm={() => act.current.unlink(c, kind)} label={`Out of ${label}`} size={small ? 'sm' : 'md'} className="ab-lib on" title={`In ${label}. Tap twice to take them out (they stay in Contacts)`}>✓ {label}</Confirm>
    : <Button size={small ? 'sm' : undefined} variant="default" className="ab-lib" onClick={() => act.current.moveTo(c, kind)} title={`Put in ${label}, for projects (stays in Contacts)`}>+ {label}</Button>
}
// call, WhatsApp, Viber, email: round icons, only for what the contact has (Alex, 27 Oct)
function Quick({ c }) {
  const n = intl(c.phone || c.phone2)
  // always the four places, an empty one where there is no number or email, so the buttons line up row under row
  const off = <span className="ab-q off" aria-hidden="true" />
  return (
    <span className="ab-quick" onClick={(e) => e.stopPropagation()}>
      {n ? <a className="ab-q" href={`tel:+${n}`} title={`Call ${c.phone || c.phone2}`} aria-label="Call">{QUICK.call}</a> : off}
      {n ? <a className="ab-q" href={`https://wa.me/${n}`} target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp">{QUICK.wa}</a> : off}
      {n ? <a className="ab-q" href={`viber://chat?number=%2B${n}`} title="Viber" aria-label="Viber">{QUICK.viber}</a> : off}
      {c.email ? <a className="ab-q" href={`mailto:${c.email}`} title={`Email ${c.email}`} aria-label="Email">{QUICK.mail}</a> : off}
    </span>
  )
}
const Star = ({ c, act }) => (
  <button type="button" className={`ab-star${c.fav ? ' on' : ''}`} onClick={(e) => { e.stopPropagation(); act.current.toggleFav(c) }} title={c.fav ? 'In favourites' : 'Add to favourites'} aria-label="Favourite">{c.fav ? '★' : '☆'}</button>
)
const Row = memo(function Row({ c, on, spec, act }) {
  return (
    <ListRow className={inLibrary(c) ? 'ab-in' : ''} hint={inLibrary(c) ? `In ${inLibrary(c)}` : undefined} onClick={() => act.current.open(c.id)}
      check={<label className="ab-check" onClick={(e) => e.stopPropagation()} title="Select"><input type="checkbox" checked={on} onChange={() => act.current.pick(c.id)} /></label>}
      thumb={c.photo ? <img src={c.photo} alt="" /> : initials(c.name)}
      title={<><Star c={c} act={act} />{c.name}</>}
      sub={[c.title, c.notes && c.notes.split('\n')[0]].filter(Boolean).join(' · ')}
      chips={<>
        {spec && c.company && <span className="lchip acc"><i />{c.company}</span>}
        {inLibrary(c) && <span className="lchip">In {inLibrary(c)}</span>}
        {c.phone && <span className="lchip">{c.phone}</span>}
        {c.phone2 && <span className="lchip">{c.phone2}</span>}
        {c.email && <span className="lchip">{c.email}</span>}
      </>}
      aside={<>
        <Quick c={c} />
        <span className="ab-acts" onClick={(e) => e.stopPropagation()}>
          <LibToggle c={c} kind="crew" small act={act} />
          <LibToggle c={c} kind="cast" small act={act} />
          <Confirm onConfirm={() => act.current.remove(c)} label="Delete" className="ab-del" title="Delete">×</Confirm>
        </span>
      </>} />
  )
})

export default function AddressBook({ slot }) {
  const { state, update } = useStore()
  const toast = useToast()
  const [list, setList] = useState(() => cachedContacts()) // shown at once when Contacts was open before in this visit
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  // the order (Alex, 27 Oct: "add sorting"): by name, newest first, or grouped by specialty; kept per device.
  // Specialty is the contact's company field (a vCard's ORG), where Alex writes what each person is: Gaffer, Artist…
  const [sort, setSort] = useState(() => { try { return localStorage.getItem('tml_ab_sort') || 'name' } catch { return 'name' } })
  const pickSort = (v) => { setSort(v); try { localStorage.setItem('tml_ab_sort', v) } catch { /* private */ } }
  const [draft, setDraft] = useState(null)
  // a tap on a contact opens their card (Alex, 27 Oct: "a beautiful card; Edit edits it, with a profile photo, size
  // and scale"); Edit opens the form over it and the card comes back after Save or Cancel
  const [cardId, setCardId] = useState('')
  const [cropping, setCropping] = useState(null) // { src } the profile photo in the cropper
  const photoRef = useRef(null)
  const pickPhoto = async (file) => {
    if (!file) return
    try { const c = await compress(file, { max: 1600, quality: 0.88, thumb: 64 }); setCropping({ src: URL.createObjectURL(c.blob), fresh: true }) } catch (e) { toast(e.message, 'error') }
    if (photoRef.current) photoRef.current.value = ''
  }
  const closeCrop = () => { if (cropping?.fresh) URL.revokeObjectURL(cropping.src); setCropping(null) }
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)
  const [exportOpen, setExportOpen] = useState(false)
  const [picked, setPicked] = useState(() => new Set()) // the contacts ticked for something done to all of them
  const [spec, setSpec] = useState('') // a specialty chip ('' all, '*' favourites)
  const [dups, setDups] = useState(null) // the Duplicates window: its groups, and the main one chosen in each
  const [specs, setSpecs] = useState(null) // the Specialties window: each specialty and its new name
  const [gaps, setGaps] = useState(null) // the Incomplete window: which kind of gap it shows
  // Export (Alex, 27 Oct): what is found (a search narrows it), as vCard, CSV or Excel
  const exportAs = async (kind) => {
    setExportOpen(false)
    const rows = picked.size ? found.filter((c) => picked.has(c.id)) : found
    if (!rows.length) return toast('Nothing to export.', 'error')
    const day = new Date().toISOString().slice(0, 10)
    const name = `Contacts ${day}${q.trim() ? ` - ${q.trim().replace(/[\\/:*?"<>|]/g, ' ').slice(0, 30)}` : ''}`
    try {
      if (kind === 'vcf') download(`${name}.vcf`, toVcf(rows), 'text/vcard;charset=utf-8')
      else if (kind === 'csv') download(`${name}.csv`, toCsv(rows), 'text/csv;charset=utf-8')
      else { const { toXlsx } = await import('../lib/office/xlsx.js'); download(`${name}.xlsx`, await toXlsx(toBook(rows)), 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') }
      toast(`${rows.length} contact${rows.length === 1 ? '' : 's'} exported`, 'ok')
    } catch (e) { toast(e.message, 'error') }
  }

  useEffect(() => { markContactsUsed(); loadContacts().then(setList).catch((e) => { setError(e.message); setList((l) => l || []) }) }, [])
  useEffect(() => keepContacts(list), [list])

  // on a computer the list scrolls in its own box, so the top row stays as it was and never moves (Alex, 27 Oct)
  const scrollRef = useFitScroll(list === null)

  // put in order when the list or the order changes, then only narrowed by the search and the chip
  const sorted = useMemo(() => [...(list || [])].sort((a, b) => {
    // the favourites first, in every order (Alex, 27 Oct)
    if (!!a.fav !== !!b.fav) return a.fav ? -1 : 1
    const byName = EL.compare(a.name, b.name)
    if (sort === 'new') return (b.addedAt || '').localeCompare(a.addedAt || '') || byName
    if (sort === 'company') return (!a.company - !b.company) || EL.compare(specialtyOf(a), specialtyOf(b)) || byName
    return byName
  }), [list, sort])
  const typed = useDeferredValue(q) // the box shows each letter at once, the list follows
  const found = useMemo(() => {
    const s = fold(typed).trim()
    return sorted.filter((c) => (!s || searchText(c).includes(s)) && (!spec ? true : spec === '*' ? c.fav : groupKey(c) === spec))
  }, [sorted, typed, spec])

  // the specialty chips: the most used first, each with how many (Alex, 27 Oct)
  const chips = useMemo(() => {
    const m = new Map()
    for (const c of list || []) {
      const k = groupKey(c)
      if (!k) continue
      if (!m.has(k)) m.set(k, { k, n: 0, names: new Map() })
      const g = m.get(k); g.n++; g.names.set(specialtyOf(c), (g.names.get(specialtyOf(c)) || 0) + 1)
    }
    return [...m.values()].map((g) => ({ k: g.k, n: g.n, label: [...g.names.entries()].sort((a, b) => b[1] - a[1])[0][0] })).sort((a, b) => b.n - a.n || EL.compare(a.label, b.label))
  }, [list])
  // every specialty to pick from in the form: those in use (most used first), then the usual crew roles
  const specChoices = useMemo(() => {
    const seen = new Set(), out = []
    for (const x of [...chips.map((c) => c.label), ...COMMON_SPECS]) { const k = x.toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(x) } }
    return out
  }, [chips])
  const { favCount, crewCount, castCount, inCount, bareCount } = useMemo(() => {
    const n = (test) => (list || []).filter(test).length
    return { favCount: n((c) => c.fav), crewCount: n((c) => c.lib?.crew), castCount: n((c) => c.lib?.cast), inCount: n((c) => c.lib?.crew || c.lib?.cast), bareCount: n((c) => !c.phone && !c.phone2 && !c.email) }
  }, [list])

  // who is in Crew or Cast: the contact's own links (c.lib.crew / c.lib.cast), kept by reconcile below; a faint
  // accent tint and "In Crew" on the card (Alex, 27 Oct)

  /* Contacts is the one database of people (Alex, 27 Oct: "Crew and Cast are contacts too; putting someone in Crew is
     only so I can put them in projects, they must not leave Contacts"). Crew and Cast stay library entries (the
     team with the Crew & cast permission reads those, never Contacts), each tied to its contact by c.lib[kind].
     Whenever Contacts or the library changes this keeps them in step:
     - a link to an entry that is gone is dropped (taken out of Crew, the contact stays);
     - a linked contact takes the entry's name, phone and email (the team may have changed them in Crew);
     - an entry no contact holds (added in Crew, in a project, or moved out of Contacts before 27 Oct) is tied to the
       contact with the same name or mobile, else becomes a new contact. */
  const syncing = useRef(false)
  const moving = useRef(false)
  const missed = useRef(false) // a change came while saving: look again after
  const [syncTick, setSyncTick] = useState(0)
  useEffect(() => {
    if (!list) return
    // while + Crew / + Cast is writing, the new entry has no contact yet: waiting keeps the sync from tying it to
    // another contact of the same name
    if (syncing.current || moving.current) { missed.current = true; return }
    const lib = state.library.contacts.filter((x) => x.kind === 'crew' || x.kind === 'cast')
    const byId = new Map(lib.map((x) => [x.id, x]))
    const changed = new Map()
    const next = list.map((c) => {
      let n = c
      for (const k of ['crew', 'cast']) {
        const id = n.lib?.[k]
        if (!id) continue
        const e = byId.get(id)
        if (!e || e.kind !== k) { n = { ...n, lib: { ...n.lib } }; delete n.lib[k]; continue }
        const pull = {}
        for (const f of ['name', 'phone', 'email']) if (e[f] && e[f] !== n[f]) pull[f] = e[f]
        if (Object.keys(pull).length) n = { ...n, ...pull }
      }
      if (n !== c) changed.set(n.id, n)
      return n
    })
    const held = new Set(next.flatMap((c) => [c.lib?.crew, c.lib?.cast]).filter(Boolean))
    const fresh = []
    for (const e of lib) {
      if (held.has(e.id) || !(e.name || '').trim()) continue
      const name = foldName(e.name), ph = digits9(e.phone)
      const hit = [...next, ...fresh].find((c) => !c.lib?.[e.kind] && ((name && foldName(c.name) === name) || (ph && (digits9(c.phone) === ph || digits9(c.phone2) === ph))))
      if (hit) {
        const linked = { ...(changed.get(hit.id) || hit), lib: { ...hit.lib, [e.kind]: e.id } }
        if (!linked.phone && e.phone) linked.phone = e.phone
        if (!linked.email && e.email) linked.email = e.email
        const i = next.findIndex((c) => c.id === hit.id)
        if (i >= 0) { next[i] = linked; changed.set(linked.id, linked) } else fresh[fresh.indexOf(hit)] = linked
      } else {
        fresh.push({ ...emptyContact(), name: e.name.trim(), phone: e.phone || '', email: e.email || '', company: e.kind === 'cast' ? 'Actor' : (e.role || e.dept || ''), notes: e.notes || '', addedAt: e.createdAt || new Date().toISOString(), lib: { [e.kind]: e.id } })
      }
      held.add(e.id)
    }
    if (!changed.size && !fresh.length) return
    syncing.current = true
    const all = [...changed.values(), ...fresh]
    saveContacts(all).then(() => setList((l) => {
      // the list as it is now, with what this run changed or added
      const byId = new Map(all.map((c) => [c.id, c]))
      const have = new Set((l || []).map((c) => c.id))
      return [...(l || []).map((c) => byId.get(c.id) || c), ...fresh.filter((c) => !have.has(c.id))]
    })).catch((e) => toast(e.message, 'error')).finally(() => {
      syncing.current = false
      if (missed.current) { missed.current = false; setSyncTick((t) => t + 1) }
    })
  }, [list, state.library.contacts, syncTick]) // eslint-disable-line react-hooks/exhaustive-deps


  // ordered by specialty, the contacts come in groups with a heading each; by name or newest, one list
  const [shown, foot] = useGrow(found.length, `${typed}|${spec}|${sort}`, PAGE)
  const groups = useMemo(() => {
    const page = found.slice(0, shown)
    if (sort !== 'company') return [['all', '', page]]
    const m = new Map()
    for (const c of page) { const k = groupKey(c); if (!m.has(k)) m.set(k, [k, specialtyOf(c) || 'No specialty', []]); m.get(k)[2].push(c) }
    return [...m.values()]
  }, [found, shown, sort])

  const importFile = async (file) => {
    if (!file) return
    setBusy(true)
    try {
      const read = parseContactsFile(await file.text(), file.name)
      if (!read.length) throw new Error('No contacts found in this file. Use a .vcf (iPhone, Mac, Google) or a .csv with a Name column.')
      const have = new Set((list || []).map(sameKey))
      const fresh = []
      const at = new Date().toISOString()
      for (const c of read) { const k = sameKey(c); if (have.has(k)) continue; have.add(k); fresh.push({ ...emptyContact(), ...c, id: uid(), addedAt: at }) }
      await saveContacts(fresh)
      setList((l) => [...(l || []), ...fresh])
      const dup = read.length - fresh.length
      toast(`${fresh.length} contact${fresh.length === 1 ? '' : 's'} imported${dup ? `, ${dup} ${dup === 1 ? 'was' : 'were'} already here` : ''}`, 'ok')
    } catch (e) { toast(e.message, 'error') } finally { setBusy(false); if (fileRef.current) fileRef.current.value = '' }
  }

  const save = async () => {
    if (!draft.name.trim()) return toast('Add a name.', 'error')
    try {
      await saveContacts([draft])
      setList((l) => [...(l || []).filter((c) => c.id !== draft.id), draft])
      pushToLibrary([draft])
      setDraft(null)
    } catch (e) { toast(e.message, 'error') }
  }
  const cardC = (list || []).find((c) => c.id === cardId)
  // a contact's name, phone and email go to its Crew / Cast entries too
  const pushToLibrary = (cs) => {
    const linked = cs.filter((c) => c.lib?.crew || c.lib?.cast)
    if (!linked.length) return
    update((s) => {
      for (const c of linked) for (const id of [c.lib.crew, c.lib.cast].filter(Boolean)) {
        const e = s.library.contacts.find((x) => x.id === id)
        if (e) { e.name = c.name.trim(); e.phone = c.phone; e.email = c.email }
      }
      return s
    })
  }
  // out of Crew or Cast: the entry goes (projects keep their own copy of the person, as when deleted in Crew)
  const dropFromLibrary = (ids) => {
    if (!ids.length) return
    const gone = new Set(ids)
    update((s) => {
      s.projects.forEach((pr) => pr.contacts.forEach((x) => gone.has(x.libraryId) && delete x.libraryId))
      s.library.contacts = s.library.contacts.filter((x) => !gone.has(x.id))
      return s
    })
  }
  const unlink = async (c, kind) => {
    const n = { ...c, lib: { ...c.lib } }
    delete n.lib[kind]
    // the entry first: the sync then sees a link to nothing and drops it, never a lone entry to tie back
    dropFromLibrary([c.lib[kind]])
    try { await saveMany([n]); toast(`${c.name} is out of ${kind === 'cast' ? 'Cast' : 'Crew'}, still in Contacts`, 'ok') } catch (e) { toast(e.message, 'error') }
  }
  // the contact goes first, then its Crew / Cast entries (the other way round, the sync would save it back)
  const remove = async (c) => {
    try { await removeContacts([c.id]); setList((l) => l.filter((x) => x.id !== c.id)); dropFromLibrary([c.lib?.crew, c.lib?.cast].filter(Boolean)); setPicked((p) => { const n = new Set(p); n.delete(c.id); return n }) } catch (e) { toast(e.message, 'error') }
  }
  const saveMany = async (changed) => {
    await saveContacts(changed)
    const byId = new Map(changed.map((c) => [c.id, c]))
    setList((l) => l.map((c) => byId.get(c.id) || c))
  }
  const toggleFav = async (c) => { try { await saveMany([{ ...c, fav: !c.fav }]) } catch (e) { toast(e.message, 'error') } }
  const pick = (id) => setPicked((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n })
  const pickedList = () => (list || []).filter((c) => picked.has(c.id))
  const removePicked = async () => {
    const ids = [...picked]
    const libIds = pickedList().flatMap((c) => [c.lib?.crew, c.lib?.cast]).filter(Boolean)
    try { await removeContacts(ids); setList((l) => l.filter((c) => !picked.has(c.id))); dropFromLibrary(libIds); setPicked(new Set()); toast(`${ids.length} deleted`, 'ok') } catch (e) { toast(e.message, 'error') }
  }
  const favPicked = async () => {
    const cs = pickedList(); const on = cs.some((c) => !c.fav)
    try { await saveMany(cs.map((c) => ({ ...c, fav: on }))); toast(on ? `${cs.length} added to favourites` : `${cs.length} out of favourites`, 'ok') } catch (e) { toast(e.message, 'error') }
  }

  /* Duplicates: groups of the same person; in each the fullest is the main one, the rest join it */
  const openDups = () => { const g = findDuplicates(list || []); if (!g.length) return toast('No duplicates found.', 'ok'); setDups({ groups: g, main: Object.fromEntries(g.map((x) => [x[0].id, x[0].id])) }) }
  const mergeGroups = async (groups) => {
    const keep = [], drop = []
    for (const g of groups) {
      const mainId = dups.main[g[0].id] || g[0].id
      const main = g.find((c) => c.id === mainId)
      keep.push(mergeInto(main, g.filter((c) => c.id !== mainId)))
      drop.push(...g.filter((c) => c.id !== mainId).map((c) => c.id))
    }
    try {
      await saveContacts(keep); await removeContacts(drop)
      const byId = new Map(keep.map((c) => [c.id, c])), gone = new Set(drop)
      setList((l) => l.filter((c) => !gone.has(c.id)).map((c) => byId.get(c.id) || c))
      const left = dups.groups.filter((g) => !groups.includes(g))
      setDups(left.length ? { ...dups, groups: left } : null)
      toast(`${drop.length} duplicate${drop.length === 1 ? '' : 's'} joined into ${keep.length}`, 'ok')
    } catch (e) { toast(e.message, 'error') }
  }

  /* Specialties: every specialty with its count; a new name changes it on all its contacts, and two given the same
     name become one */
  const openSpecs = () => setSpecs(chips.map((c) => ({ ...c, to: c.label })))
  const saveSpecs = async () => {
    const to = new Map(specs.filter((x) => x.to.trim() !== x.label).map((x) => [x.k, x.to.trim()]))
    const changed = (list || []).filter((c) => to.has(groupKey(c))).map((c) => ({ ...c, company: to.get(groupKey(c)) }))
    if (!changed.length) return setSpecs(null)
    try { await saveMany(changed); setSpecs(null); setSpec(''); toast(`${changed.length} contacts updated`, 'ok') } catch (e) { toast(e.message, 'error') }
  }

  // into Crew or Cast (Alex, 27 Oct: the contact stays in Contacts): a library entry the Crew & cast permission shows,
  // tied to the contact; someone already there by the same name or mobile is tied instead, and given the phone or
  // email they were missing, so nobody is entered twice
  const moveMany = async (cs, kind) => {
    const where = kind === 'cast' ? 'Cast' : 'Crew'
    const todo = cs.filter((c) => !c.lib?.[kind])
    if (!todo.length) return toast(cs.length === 1 ? `${cs[0].name} is already in ${where}` : `They are all in ${where} already`, 'ok')
    const held = new Set((list || []).map((c) => c.lib?.[kind]).filter(Boolean))
    const links = new Map()
    moving.current = true
    update((s) => {
      for (const c of todo) {
        const name = foldName(c.name), ph = digits9(c.phone)
        const hit = s.library.contacts.find((x) => x.kind === kind && !held.has(x.id) && ((name && foldName(x.name) === name) || (ph && digits9(x.phone) === ph)))
        if (hit) {
          if (!hit.phone && c.phone) hit.phone = c.phone
          if (!hit.email && c.email) hit.email = c.email
          links.set(c.id, hit.id); held.add(hit.id)
        } else {
          const id = uid()
          s.library.contacts.push({
            id, kind, name: c.name.trim(), phone: c.phone, email: c.email, dept: kind === 'cast' ? 'Cast' : 'Production', role: c.company || c.title || '',
            agent: '', agentPhone: '', notes: [c.company && c.title, c.phone2 && `Also ${c.phone2}`, c.notes].filter(Boolean).join('\n'), photos: [], tags: [], createdAt: new Date().toISOString(),
          })
          links.set(c.id, id)
        }
      }
      return s
    })
    try { await saveMany(todo.map((c) => ({ ...c, lib: { ...c.lib, [kind]: links.get(c.id) } }))) } catch (e) { return toast(e.message, 'error') } finally {
      moving.current = false
      if (missed.current) { missed.current = false; setSyncTick((t) => t + 1) }
    }
    toast(todo.length === 1 ? `${todo[0].name} is in ${where} now, and still in Contacts` : `${todo.length} added to ${where}, still in Contacts`, 'ok')
  }
  const moveTo = (c, kind) => moveMany([c], kind)
  // what a row's buttons do, always the newest, in one object that never changes: a row is drawn again only when its
  // own contact, its tick or the order changes, not at every key pressed in the search or in a form
  const act = useRef({})
  act.current = { open: setCardId, pick, toggleFav, moveTo, unlink, remove }

  return (
    <section className="panel db-card">
      <DbBar slot={slot} className="ab-bar">
        <div className="toolbar-info">
          <strong>Contacts</strong> <span className="muted">{list ? list.length : ''}</span> <span className="muted small">· only administrators see them</span>
        </div>
        <div className="toolbar-actions">
          {/* × empties the search, as does Escape (Alex, 27 Oct) */}
          <span className="ab-search">
            <Input className="input search" value={q} onChange={(e) => { setQ(e.target.value) }} onKeyDown={(e) => { if (e.key === 'Escape' && q) { setQ('') } }} aria-label="Search the contacts" placeholder="Search" />
            {q && <button type="button" className="ab-search-x" aria-label="Clear the search" title="Clear" onClick={() => { setQ('') }}>×</button>}
          </span>
          <input ref={fileRef} type="file" accept=".vcf,.vcard,.csv,text/vcard,text/csv" hidden onChange={(e) => importFile(e.target.files?.[0])} />
          {/* one ⋯ menu for Import, Export, Duplicates and Specialties, so the whole bar fits on the tabs' line */}
          <span className="ab-export">
            <button type="button" className={`btn btn-default ab-more${exportOpen ? ' on' : ''}`} onClick={() => setExportOpen((o) => !o)} aria-label="More" title="Import, Export, Duplicates, Specialties, Incomplete">{busy ? '…' : '⋯'}</button>
            {exportOpen && (
              <>
                <span className="ab-export-shade" onClick={() => setExportOpen(false)} />
                {/* three clear groups (Alex, 28 Oct: "fix the menu's structure so we do not get lost"): bring in and take
                    out, then tidying, each line a round icon, its name and one line of what it does */}
                <span className="ab-export-menu ab-menu" role="menu">
                  <span className="ab-export-head">Import</span>
                  <button type="button" role="menuitem" disabled={busy} onClick={() => { setExportOpen(false); fileRef.current?.click() }}><i className="ab-mi">{MENU_ICO.in}</i><span><b>Import file</b><small>.vcf or .csv from iPhone, Mac, Google, Outlook</small></span></button>
                  {found.length > 0 && <>
                    <span className="ab-export-head">Export {picked.size ? `the ${picked.size} selected` : q.trim() || spec ? `the ${found.length} found` : `all ${found.length}`}</span>
                    <span className="ab-menu-pills">
                      <button type="button" role="menuitem" onClick={() => exportAs('vcf')} title="iPhone, Mac, Google Contacts"><i className="ab-mi">{MENU_ICO.out}</i>vCard</button>
                      <button type="button" role="menuitem" onClick={() => exportAs('csv')} title="Google Contacts, Outlook"><i className="ab-mi">{MENU_ICO.out}</i>CSV</button>
                      <button type="button" role="menuitem" onClick={() => exportAs('xlsx')} title="Excel, Numbers"><i className="ab-mi">{MENU_ICO.out}</i>Excel</button>
                    </span>
                  </>}
                  <span className="ab-export-head">Tidy up</span>
                  <button type="button" role="menuitem" disabled={!list?.length} onClick={() => { setExportOpen(false); openDups() }}><i className="ab-mi">{MENU_ICO.dup}</i><span><b>Duplicates</b><small>The same person twice, joined into one</small></span></button>
                  <button type="button" role="menuitem" disabled={!list?.length} onClick={() => { setExportOpen(false); setGaps('nameonly') }}><i className="ab-mi">{MENU_ICO.gap}</i><span><b>Incomplete</b><small>Only a name, only a number, details missing</small></span></button>
                  <button type="button" role="menuitem" disabled={!chips.length} onClick={() => { setExportOpen(false); openSpecs() }}><i className="ab-mi">{MENU_ICO.tag}</i><span><b>Specialties</b><small>Rename or join specialties</small></span></button>
                </span>
              </>
            )}
          </span>
          {/* how many (Alex, 27 Oct: "with a search, show how many it found"), right of ⋯ */}
          {list && q.trim() && <span className="ab-count">{`${found.length} of ${list.length}`}</span>}
          <DbAdd label="Add contact" onClick={() => setDraft({ ...emptyContact(), addedAt: new Date().toISOString() })} />
        </div>
      </DbBar>

      {/* the numbers, as Drives' (Alex, 27 Oct) */}
      {list && list.length > 0 && <DbStats items={[
        [list.length, 'contacts'],
        [chips.length, 'specialties'],
        [inCount, `in Crew or Cast · ${crewCount} crew, ${castCount} cast`],
        bareCount
          ? [bareCount, 'with no phone or email', true]
          : [favCount, 'favourites'],
      ]} />}
      {/* under the top row (Alex, 27 Oct: the search and buttons up on the tabs' line, as every Database tab): the
          specialty chips, the order, and the selection */}
        {/* the specialty chips, the most used first; ★ the favourites */}
        <div className="ab-under">
          {chips.length > 0 && (
          <nav className="chips ab-chips">
            <button type="button" className={`chip${!spec ? ' on' : ''}`} onClick={() => { setSpec('') }}>All</button>
            {favCount > 0 && <button type="button" className={`chip${spec === '*' ? ' on' : ''}`} onClick={() => { setSpec(spec === '*' ? '' : '*') }}>★ Favourites <small>{favCount}</small></button>}
            {chips.slice(0, 24).map((x) => <button key={x.k} type="button" className={`chip${spec === x.k ? ' on' : ''}`} onClick={() => { setSpec(spec === x.k ? '' : x.k) }}>{x.label} <small>{x.n}</small></button>)}
          </nav>
          )}
          <span className="segmented small" role="tablist" aria-label="Sort">
            {[['name', 'Name'], ['new', 'Newest'], ['company', 'Specialty']].map(([v, l]) => <button key={v} type="button" className={sort === v ? 'on' : ''} onClick={() => pickSort(v)}>{l}</button>)}
          </span>
        </div>
        {/* what is done to the ticked contacts at once */}
        {picked.size > 0 && (
          <div className="ab-sel">
            <strong>{picked.size} selected</strong>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPicked(new Set(found.map((c) => c.id)))}>Select all {found.length}</button>
            <span className="grow" />
            <button type="button" className="btn btn-default btn-sm" onClick={() => moveMany(pickedList(), 'crew')}>+ Crew</button>
            <button type="button" className="btn btn-default btn-sm" onClick={() => moveMany(pickedList(), 'cast')}>+ Cast</button>
            <button type="button" className="btn btn-default btn-sm" onClick={favPicked}>★ Favourite</button>
            <button type="button" className="btn btn-default btn-sm" onClick={() => setExportOpen(true)}>Export</button>
            <Confirm onConfirm={removePicked} label={`Delete ${picked.size}`} className="ab-del">Delete</Confirm>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setPicked(new Set())} aria-label="Clear the selection">✕</button>
          </div>
        )}

      {error ? <p className="small muted">{error}</p> : null}
      <div className="ab-scroll" ref={scrollRef}>
      {!list ? <p className="muted small">Loading…</p> : !found.length ? (
        <Empty title={list.length ? 'No matches' : 'No contacts yet'}>
          {list.length ? 'Try another search.' : 'Import your contacts: a .vcf from an iPhone or a Mac (Contacts > select all > Export vCard), or a .csv from Google Contacts or Outlook. Then move whoever you work with to Crew or Cast.'}
          {!list.length && <div style={{ marginTop: 12 }}><Button variant="primary" onClick={() => fileRef.current?.click()}>Import file</Button></div>}
        </Empty>
      ) : (
        // grouped by specialty when that is the order, a heading over each group; otherwise one list
        groups.map(([key, label, items]) => (
          <div key={key} className="ab-group">
            {sort === 'company' && <div className="ab-group-head"><span className="ab-chip"><i />{label}</span><span className="muted small">{items.length}</span></div>}
            {/* one slim soft row per person, the columns lined up (not a ruled table); List only (Alex, 27 Oct) */}
              <div className="lrow-list">
                {items.map((c) => <Row key={c.id} c={c} on={picked.has(c.id)} spec={sort !== 'company'} act={act} />)}
              </div>
          </div>
        ))
      )}
      <div ref={foot} className="grow-foot" aria-hidden="true" />
      </div>

      <Modal open={!!dups} wide title={dups ? `Duplicates · ${dups.groups.length}` : ''} onClose={() => setDups(null)}
        footer={dups && <><Button variant="ghost" onClick={() => setDups(null)}>Close</Button><Button variant="primary" onClick={() => mergeGroups(dups.groups)}>Join all {dups.groups.length}</Button></>}>
        {dups && (
          <div className="ab-dups">
            <p className="muted small">The same mobile, email or name. In each group the ticked one stays and takes the others' phones, email and notes; nothing is lost.</p>
            {dups.groups.slice(0, 60).map((g) => (
              <section key={g[0].id} className="ab-dup">
                {g.map((c) => (
                  <label key={c.id} className="ab-dup-row">
                    <input type="radio" name={`dup-${g[0].id}`} checked={(dups.main[g[0].id] || g[0].id) === c.id} onChange={() => setDups({ ...dups, main: { ...dups.main, [g[0].id]: c.id } })} />
                    <strong>{c.name}</strong>
                    <span className="muted small">{[c.phone, c.phone2, c.email, c.company].filter(Boolean).join(' · ')}</span>
                  </label>
                ))}
                <div className="ab-dup-acts">
                  <Button size="sm" variant="primary" onClick={() => mergeGroups([g])}>Join</Button>
                  <Button size="sm" variant="ghost" onClick={() => setDups(dups.groups.length > 1 ? { ...dups, groups: dups.groups.filter((x) => x !== g) } : null)}>Not the same</Button>
                </div>
              </section>
            ))}
            {dups.groups.length > 60 && <p className="muted small">And {dups.groups.length - 60} more: join these and open Duplicates again.</p>}
          </div>
        )}
      </Modal>

      {gaps && (() => {
        const all = list || []
        const counts = Object.fromEntries(GAPS.map(([k, , , t]) => [k, all.filter(t).length]))
        const [, label, hint, test] = GAPS.find((g) => g[0] === gaps) || GAPS[0]
        const rows = all.filter(test).sort((a, b) => String(a.name || '').localeCompare(String(b.name || ''), 'el'))
        const removeAll = async () => {
          if (!confirm(`Delete all ${rows.length} contacts in "${label}"? This cannot be undone.`)) return
          const ids = rows.map((c) => c.id), libIds = rows.flatMap((c) => [c.lib?.crew, c.lib?.cast]).filter(Boolean)
          try { await removeContacts(ids); const gone = new Set(ids); setList((l) => l.filter((c) => !gone.has(c.id))); dropFromLibrary(libIds); toast(`${ids.length} deleted`, 'ok') } catch (e) { toast(e.message, 'error') }
        }
        return (
          <Modal open wide title={`Incomplete · ${label}`} onClose={() => setGaps(null)}
            footer={<>{rows.length > 0 && (gaps === 'nameonly' || gaps === 'numberonly') && <Button variant="ghost" className="ab-del" onClick={removeAll}>Delete all {rows.length}</Button>}<span className="grow" /><Button variant="ghost" onClick={() => setGaps(null)}>Close</Button></>}>
            <div className="ab-dups">
              <div className="ab-gap-tabs">
                {GAPS.map(([k, l]) => <button key={k} type="button" className={`pill${gaps === k ? ' on' : ''}`} onClick={() => setGaps(k)}>{l}<small>{counts[k]}</small></button>)}
              </div>
              <p className="muted small">{rows.length ? `${rows.length} contact${rows.length === 1 ? '' : 's'}${hint ? `: ${hint}` : ''}. Edit fills in what is missing; Delete takes one out.` : 'None. Everything here is filled in.'}</p>
              {rows.slice(0, 200).map((c) => (
                <div key={c.id} className="ab-dup ab-gap-row">
                  <div className="ab-gap-main">
                    <strong>{realName(c) ? c.name : <span className="muted">{c.name || 'No name'}</span>}</strong>
                    <span className="muted small">{[c.phone, c.phone2, c.email, c.company].filter(Boolean).join(' · ') || 'Nothing else'}</span>
                    <span className="ab-gap-chips">{gapsOf(c).map(([k, l]) => <span key={k} className="lchip">{l}</span>)}</span>
                  </div>
                  <div className="ab-dup-acts">
                    <Button size="sm" variant="primary" onClick={() => setDraft({ ...c })}>Edit</Button>
                    <Confirm onConfirm={() => remove(c)} label="Delete" className="ab-del">Delete</Confirm>
                  </div>
                </div>
              ))}
              {rows.length > 200 && <p className="muted small">And {rows.length - 200} more: fill these in and open it again.</p>}
            </div>
          </Modal>
        )
      })()}

      <Modal open={!!specs} title="Specialties" onClose={() => setSpecs(null)}
        footer={specs && <><Button variant="ghost" onClick={() => setSpecs(null)}>Cancel</Button><Button variant="primary" onClick={saveSpecs}>Save</Button></>}>
        {specs && (
          <div className="ab-specs">
            <p className="muted small">Rename a specialty for all its contacts. Give two the same name and they become one (e.g. "artist" and "Καλλιτέχνης" both "Artist").</p>
            {specs.map((x, i) => (
              <div key={x.k} className="ab-spec-row">
                <Input value={x.to} onChange={(e) => setSpecs(specs.map((y, j) => (j === i ? { ...y, to: e.target.value } : y)))} />
                <span className="muted small">{x.n}</span>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* the contact's card */}
      <Modal open={!!cardC && !draft} title="" className="ab-card" onClose={() => setCardId('')}
        footer={cardC && <>
          <Confirm onConfirm={() => { remove(cardC); setCardId('') }} label="Delete" className="ab-del">Delete</Confirm>
          <span className="grow" />
          <LibToggle c={cardC} kind="crew" act={act} />
          <LibToggle c={cardC} kind="cast" act={act} />
          <Button variant="primary" onClick={() => setDraft({ ...cardC })}>Edit</Button>
        </>}>
        {cardC && (
          <div className="ab-card-body">
            <div className="ab-card-hero">
              <span className="ab-card-photo">{cardC.photo ? <img src={cardC.photo} alt="" /> : <b>{initials(cardC.name)}</b>}</span>
              <h2 className="ab-card-name"><Star c={cardC} act={act} />{cardC.name}</h2>
              <div className="ab-card-tags">
                {cardC.company && <span className="ab-chip"><i />{cardC.company}</span>}
                {cardC.title && <span className="muted">{cardC.title}</span>}
                {inLibrary(cardC) && <span className="ab-card-in">In {inLibrary(cardC)}</span>}
              </div>
              <Quick c={cardC} />
            </div>
            <dl className="ab-card-rows">
              {cardC.phone && <><dt>Phone</dt><dd><a href={`tel:+${intl(cardC.phone)}`}>{cardC.phone}</a></dd></>}
              {cardC.phone2 && <><dt>Other phone</dt><dd><a href={`tel:+${intl(cardC.phone2)}`}>{cardC.phone2}</a></dd></>}
              {cardC.email && <><dt>Email</dt><dd><a href={`mailto:${cardC.email}`}>{cardC.email}</a></dd></>}
              {cardC.addedAt && <><dt>Added</dt><dd>{fmtDate(cardC.addedAt.slice(0, 10))}</dd></>}
            </dl>
            {cardC.notes && <p className="ab-card-notes">{cardC.notes}</p>}
          </div>
        )}
      </Modal>
      {cropping && <CoverCropper src={cropping.src} crop={centred()} title="Profile photo" saveLabel="Use photo" size={320} round onCancel={closeCrop} onSave={({ thumb }) => { setDraft((d) => (d ? { ...d, photo: thumb } : d)); closeCrop() }} />}

      <Modal open={!!draft} title={draft && (list || []).some((c) => c.id === draft.id) ? 'Edit contact' : 'Add contact'} onClose={() => setDraft(null)}
        footer={<><Button variant="ghost" onClick={() => setDraft(null)}>Cancel</Button><Button variant="primary" onClick={save}>Save</Button></>}>
        {draft && (
          <div className="stack">
            {/* the profile photo: upload, then place and scale it in the circle; Adjust cuts again from it */}
            <div className="ab-photo-edit">
              <span className="ab-card-photo sm">{draft.photo ? <img src={draft.photo} alt="" /> : <b>{initials(draft.name)}</b>}</span>
              <input ref={photoRef} type="file" accept="image/*" hidden onChange={(e) => pickPhoto(e.target.files?.[0])} />
              <Button size="sm" onClick={() => photoRef.current?.click()}>{draft.photo ? 'New photo' : 'Upload photo'}</Button>
              {draft.photo && <Button size="sm" variant="ghost" onClick={() => setCropping({ src: draft.photo, fresh: false })}>Adjust</Button>}
              {draft.photo && <Button size="sm" variant="ghost" onClick={() => setDraft({ ...draft, photo: '' })}>Remove</Button>}
            </div>
            <Field label="Name"><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} autoFocus /></Field>
            <div className="row-2">
              <Field label="Phone"><Input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} /></Field>
              <Field label="Other phone"><Input value={draft.phone2} onChange={(e) => setDraft({ ...draft, phone2: e.target.value })} /></Field>
            </div>
            <Field label="Email"><Input value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></Field>
            <div className="row-2">
              <Field label="Specialty"><Input list="ab-specs" placeholder="Gaffer, Artist, Choreographer…" value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} /></Field>
              <Field label="Title"><Input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></Field>
            </div>
            {/* the specialties ready to tap (Alex, 27 Oct): the ones already in use, the most used first, then the usual
                crew roles; typing still works, and suggests from all of them */}
            <div className="ab-spec-pick">
              {specChoices.slice(0, 18).map((x) => <button key={x} type="button" className={`chip${(draft.company || '').trim().toLowerCase() === x.toLowerCase() ? ' on' : ''}`} onClick={() => setDraft({ ...draft, company: x })}>{x}</button>)}
            </div>
            <datalist id="ab-specs">{specChoices.map((x) => <option key={x} value={x} />)}</datalist>
            <Field label="Notes"><Textarea rows={3} value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} /></Field>
          </div>
        )}
      </Modal>
    </section>
  )
}
