import { supabase } from './supabase.js'
import { uid } from './store.jsx'
import { fold } from './library.js'

/* Contacts, the administrator's own address book (Alex, 27 Oct 2026): imported from a phone's or a mail program's
   file, seen by administrators only. A contact moved to Crew or Cast (Database) becomes a library entry there, and
   that is where the people with the Crew & cast permission see it.
   Kept in its own table, address_book (supabase/address_book.sql), never in the library, which every member reads;
   the database refuses it to anyone but an administrator. In local mode (no Supabase) it lives in this browser. */

const LOCAL = 'tml_address_book'
const localRead = () => { try { return JSON.parse(localStorage.getItem(LOCAL) || '[]') } catch { return [] } }
const localWrite = (rows) => { try { localStorage.setItem(LOCAL, JSON.stringify(rows)) } catch { /* full */ } }

export const emptyContact = () => ({ id: uid(), name: '', phone: '', phone2: '', email: '', company: '', title: '', notes: '' })
const clean = (c) => ({ ...emptyContact(), ...c, id: c.id || uid() })

/* Lighter to open (Alex, 27 Oct: "the contacts take a while to load", and 24 Dec: "make them as light as you can"): the
   database hands out 1000 rows at a time, and they are all asked for at once. The list is kept for this visit, so going back to Contacts shows it at once
   while a fresh copy comes in behind it, and a contact that did not change stays the same object, so its row is not
   drawn again. Two asks at the same time are one. */
let memo = null
let flying = null
let writes = 0 // a list asked for before a change is not shown over it
export const cachedContacts = () => memo
export const keepContacts = (list) => { if (list) memo = list }
const PAGE_ROWS = 1000
const same = (a, b) => { const k = Object.keys(a); return k.length === Object.keys(b).length && k.every((x) => a[x] === b[x] || (typeof a[x] === 'object' && JSON.stringify(a[x]) === JSON.stringify(b[x]))) }
async function fetchRows() {
  const page = (n) => supabase.from('address_book').select('id, data').order('id').range(n * PAGE_ROWS, (n + 1) * PAGE_ROWS - 1)
  const rows = []
  // as many pages as the list had last time, two at the first; more only while the last one comes back full
  for (let from = 0, many = Math.max(2, Math.ceil(((memo?.length || 0) + 1) / PAGE_ROWS)); ; from += many, many = 1) {
    const got = await Promise.all(Array.from({ length: many }, (_, i) => page(from + i)))
    const bad = got.find((r) => r.error)?.error
    if (bad) throw new Error(bad.code === '42P01' ? 'Run supabase/address_book.sql in the Supabase SQL Editor to switch Contacts on.' : bad.message)
    for (const r of got) rows.push(...r.data)
    if (got[many - 1].data.length < PAGE_ROWS) return rows.map((r) => ({ ...r.data, id: r.id }))
  }
}
async function fetchContacts() {
  for (;;) {
    const at = writes
    const rows = await fetchRows()
    if (at !== writes) continue
    const had = new Map((memo || []).map((c) => [c.id, c]))
    memo = rows.map((r) => { const c = clean(r), old = had.get(c.id); return old && same(old, c) ? old : c })
    return memo
  }
}
export function loadContacts() {
  if (!supabase) return Promise.resolve(localRead())
  if (!flying) flying = fetchContacts().finally(() => { flying = null })
  return flying
}
/* the list fetched before the page is opened, once the hub is idle (Layout.jsx), only on a computer that uses Contacts */
const USED = 'tml-ab-used'
export const contactsUsed = () => { try { return !!localStorage.getItem(USED) } catch { return false } }
export const markContactsUsed = () => { try { localStorage.setItem(USED, '1') } catch { /* private */ } }
export const warmContacts = () => { if (!memo) loadContacts().catch(() => {}) }

/* what a search looks through, folded once for each contact and not at every key pressed */
const folded = new WeakMap()
export function searchText(c) {
  let t = folded.get(c)
  if (t === undefined) { t = fold([c.name, c.phone, c.phone2, c.email, c.company, c.title, c.notes].filter(Boolean).join('\n')); folded.set(c, t) }
  return t
}

export async function saveContacts(list) {
  if (!list.length) return
  writes++
  try { await putContacts(list) } finally { writes++ }
}
async function putContacts(list) {
  if (!supabase) { const m = new Map(localRead().map((c) => [c.id, c])); list.forEach((c) => m.set(c.id, c)); return localWrite([...m.values()]) }
  for (let i = 0; i < list.length; i += 500) {
    const { error } = await supabase.from('address_book').upsert(list.slice(i, i + 500).map((c) => ({ id: c.id, data: c })))
    if (error) throw new Error(error.message)
  }
}

export async function removeContacts(ids) {
  if (!ids.length) return
  writes++
  try { await dropContacts(ids) } finally { writes++ }
}
async function dropContacts(ids) {
  if (!supabase) return localWrite(localRead().filter((c) => !ids.includes(c.id)))
  for (let i = 0; i < ids.length; i += 200) {
    const { error } = await supabase.from('address_book').delete().in('id', ids.slice(i, i + 200))
    if (error) throw new Error(error.message)
  }
}

/* ---------- reading a contacts file ---------- */

// vCard (.vcf, from an iPhone, a Mac's Contacts, Google or Outlook): one card per BEGIN:VCARD … END:VCARD
function decodeQP(s, charset) {
  const bytes = []
  s.replace(/=\r?\n/g, '').replace(/=([0-9A-F]{2})|([^=])/gi, (_, hex, ch) => { if (hex) bytes.push(parseInt(hex, 16)); else bytes.push(...new TextEncoder().encode(ch)); return '' })
  try { return new TextDecoder(charset || 'utf-8').decode(new Uint8Array(bytes)) } catch { return new TextDecoder().decode(new Uint8Array(bytes)) }
}
const unescape = (s) => s.replace(/\\n/gi, '\n').replace(/\\([,;\\])/g, '$1').trim()

export function parseVcf(text) {
  // folded lines (a line starting with a space or tab goes on the line before)
  const lines = text.replace(/\r\n/g, '\n').replace(/\n[ \t]/g, '').split('\n')
  const out = []
  let c = null
  for (const line of lines) {
    if (/^BEGIN:VCARD/i.test(line)) { c = { name: '', phones: [], emails: [], company: '', title: '', notes: '', first: '', last: '' }; continue }
    if (/^END:VCARD/i.test(line)) {
      if (c) {
        const name = c.name || [c.first, c.last].filter(Boolean).join(' ') || c.company || c.emails[0] || c.phones[0] || ''
        if (name) out.push({ name, phone: c.phones[0] || '', phone2: c.phones[1] || '', email: c.emails[0] || '', company: c.company, title: c.title, notes: c.notes })
      }
      c = null; continue
    }
    if (!c) continue
    const i = line.indexOf(':')
    if (i < 0) continue
    const head = line.slice(0, i), raw = line.slice(i + 1)
    const key = head.split(';')[0].replace(/^item\d+\./i, '').toUpperCase()
    const qp = /ENCODING=QUOTED-PRINTABLE/i.test(head)
    const charset = (head.match(/CHARSET=([^;:]+)/i) || [])[1]
    const val = unescape(qp ? decodeQP(raw, charset) : raw)
    if (key === 'FN') c.name = val
    else if (key === 'N') { const [last, first] = val.split(';'); c.last = (last || '').trim(); c.first = (first || '').trim() }
    else if (key === 'TEL' && val) c.phones.push(val)
    else if (key === 'EMAIL' && val) c.emails.push(val)
    else if (key === 'ORG') c.company = val.split(';').filter(Boolean).join(' · ')
    else if (key === 'TITLE') c.title = val
    else if (key === 'NOTE') c.notes = val
  }
  return out
}

// CSV (Google Contacts, Outlook, a spreadsheet): the columns are found by their names
function csvRows(text) {
  const rows = []
  let row = [], cell = '', q = false
  const sep = (text.split('\n')[0].match(/;/g) || []).length > (text.split('\n')[0].match(/,/g) || []).length ? ';' : ','
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++ } else q = false } else cell += ch }
    else if (ch === '"') q = true
    else if (ch === sep) { row.push(cell); cell = '' }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = '' }
    else cell += ch
  }
  if (cell || row.length) { row.push(cell); rows.push(row) }
  return rows.filter((r) => r.some((x) => x.trim()))
}

export function parseCsv(text) {
  const rows = csvRows(text.replace(/^﻿/, ''))
  if (rows.length < 2) return []
  const head = rows[0].map((h) => h.trim().toLowerCase())
  const col = (...res) => head.findIndex((h) => res.some((re) => re.test(h)))
  const cols = (...res) => head.map((h, i) => (res.some((re) => re.test(h)) ? i : -1)).filter((i) => i >= 0)
  const full = col(/^(display )?name$/, /^full name$/, /^όνομα$/, /^ονοματεπώνυμο$/)
  const first = col(/^first name$/, /^given name$/, /^όνομα$/)
  const middle = col(/^middle name$/, /^additional name$/)
  const last = col(/^last name$/, /^family name$/, /^surname$/, /^επώνυμο$/)
  const phones = cols(/phone.*value/, /phone$/, /^mobile/, /^τηλ/, /κινητό/, /^tel/)
  const emails = cols(/e-?mail.*value/, /e-?mail( address)?$/, /^email/)
  const company = col(/organi[sz]ation.*name/, /^company$/, /^organi[sz]ation$/, /^εταιρεία$/)
  const title = col(/organi[sz]ation.*title/, /^job title$/, /^title$/, /^θέση$/)
  const notes = col(/^notes?$/, /^σημειώσεις$/)
  const at = (r, i) => (i >= 0 ? (r[i] || '').trim() : '')
  return rows.slice(1).map((r) => {
    const ph = phones.flatMap((i) => at(r, i).split(':::').map((x) => x.trim())).filter(Boolean)
    const em = emails.flatMap((i) => at(r, i).split(':::').map((x) => x.trim())).filter(Boolean)
    const name = at(r, full) || [at(r, first), at(r, middle), at(r, last)].filter(Boolean).join(' ') || at(r, company) || em[0] || ph[0] || ''
    return { name, phone: ph[0] || '', phone2: ph[1] || '', email: em[0] || '', company: at(r, company), title: at(r, title), notes: at(r, notes) }
  }).filter((c) => c.name)
}

export function parseContactsFile(text, fileName = '') {
  if (/BEGIN:VCARD/i.test(text) || /\.vcf$/i.test(fileName)) return parseVcf(text)
  return parseCsv(text)
}

// the same person twice (by email, else phone, else name) is kept once
const digits = (s) => String(s || '').replace(/\D/g, '').slice(-9)
export const sameKey = (c) => (c.email ? 'e:' + c.email.toLowerCase() : digits(c.phone) ? 't:' + digits(c.phone) : 'n:' + c.name.trim().toLowerCase())

/* ---------- writing a contacts file (Alex, 27 Oct: "an export to various files") ---------- */
const vesc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1')
// vCard 3.0, UTF-8: an iPhone, a Mac's Contacts and Google Contacts take it as it is
export function toVcf(list) {
  return list.map((c) => {
    const parts = c.name.trim().split(/\s+/)
    const last = parts.length > 1 ? parts.pop() : ''
    return ['BEGIN:VCARD', 'VERSION:3.0', `FN:${vesc(c.name)}`, `N:${vesc(last)};${vesc(parts.join(' '))};;;`,
      c.phone && `TEL;TYPE=CELL:${vesc(c.phone)}`, c.phone2 && `TEL;TYPE=OTHER:${vesc(c.phone2)}`, c.email && `EMAIL;TYPE=INTERNET:${vesc(c.email)}`,
      c.company && `ORG:${vesc(c.company)}`, c.title && `TITLE:${vesc(c.title)}`, c.notes && `NOTE:${vesc(c.notes)}`, 'END:VCARD'].filter(Boolean).join('\r\n')
  }).join('\r\n') + '\r\n'
}
// the columns Google Contacts reads (and Excel opens; the BOM keeps the Greek right in Excel)
const COLS = [['Name', 'name'], ['Phone 1 - Value', 'phone'], ['Phone 2 - Value', 'phone2'], ['E-mail 1 - Value', 'email'], ['Organization 1 - Name', 'company'], ['Organization 1 - Title', 'title'], ['Notes', 'notes']]
const cq = (s) => { const v = String(s || ''); return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v }
export const toCsv = (list) => '\uFEFF' + [COLS.map(([h]) => h).join(','), ...list.map((c) => COLS.map(([, k]) => cq(c[k])).join(','))].join('\r\n') + '\r\n'
// a workbook for the Office page's xlsx writer: a bold header, the specialty named as Alex uses it
export function toBook(list) {
  const heads = ['Name', 'Phone', 'Other phone', 'Email', 'Specialty', 'Title', 'Notes']
  const keys = ['name', 'phone', 'phone2', 'email', 'company', 'title', 'notes']
  const L = 'ABCDEFG'
  const cells = {}
  heads.forEach((h, i) => { cells[`${L[i]}1`] = { v: h, b: true } })
  list.forEach((c, r) => keys.forEach((k, i) => { if (c[k]) cells[`${L[i]}${r + 2}`] = { v: String(c[k]) } }))
  return { sheets: [{ name: 'Contacts', cells, cols: { 0: 220, 1: 150, 2: 150, 3: 240, 4: 180, 5: 160, 6: 300 } }] }
}
