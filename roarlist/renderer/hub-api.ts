// ListApi in the hub (Alex, 27 Oct 2026): RoarList's web store (web-api.ts in the roarlist repository) on the hub's
// database: the team's lists in roarlist_lists (one hub project each), pictures in the hub's private bucket
// roarlist-images under <list>/<file>; the database lets a member see and change what the Shot list permission
// allows (supabase/roarlist.sql). PDF goes through the browser's print dialog ("Save as PDF").
import type { ListApi, PrintLabels, PrintMode, Project, ProjectSummary } from '../shared/api'
import { IMG, clean, newScene } from '../shared/clean'
import { printHtml } from '../shared/print'
import { hub, sb, scope } from './hub'
import { idbDel, idbGet, idbSet, local } from './cache'

const BUCKET = 'roarlist-images'
const uid = () => crypto.randomUUID()
const urls = new Map<string, string>() // object URLs of pictures already downloaded
const blobs = new Map<string, Blob>()
const path = (pid: string, file: string) => `${pid}/${file}`

function must<T>(r: { data: T; error: any }): T {
  if (r.error) throw r.error
  return r.data
}

// a picture: from this session, else from this device's memory, else from the bucket (then kept on the device;
// its name is new for every upload, so a kept copy is never out of date)
const inflight = new Map<string, Promise<Blob | undefined>>()
async function blobOf(pid: string, file: string): Promise<Blob | undefined> {
  const key = `${pid}/${file}`
  if (blobs.has(key)) return blobs.get(key)
  if (inflight.has(key)) return inflight.get(key)
  const job = (async () => {
    const kept = await idbGet<Blob>(`img:${key}`)
    if (kept) { blobs.set(key, kept); return kept }
    const { data } = await sb.storage.from(BUCKET).download(path(pid, file))
    if (data) { blobs.set(key, data); idbSet(`img:${key}`, data) }
    return data || undefined
  })()
  inflight.set(key, job)
  try { return await job } finally { inflight.delete(key) }
}
const toDataUrl = (b: Blob) => new Promise<string>((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => ok(''); r.readAsDataURL(b) })
const b64 = (data: string) => data.slice(data.indexOf(',') + 1)
const imagesIn = (p: Project) => [...new Set(p.scenes.flatMap((sc) => sc.shots.map((s) => s.image)).filter(Boolean))]

export function summary(p: Project): ProjectSummary {
  let shots = 0, done = 0, cover = ''
  for (const sc of p.scenes) for (const s of sc.shots) { shots++; if (s.done) done++; if (!cover && s.image) cover = s.image }
  return { id: p.id, projectId: p.projectId, title: p.title, date: p.date, updatedAt: p.updatedAt, shots, done, cover }
}

// every list this member can see, whole, as last read or saved: the page opens one from here at once
const full = new Map<string, Project>()
const listsKey = () => `lists:${hub.uid}:${scope}`
let keepTimer: ReturnType<typeof setTimeout> | undefined
// the device's copy is written a moment after the last change, not on every key
function keep() {
  clearTimeout(keepTimer)
  keepTimer = setTimeout(() => { idbSet(listsKey(), [...full.values()]) }, 800)
}
function remember(p: Project) { full.set(p.id, p); keep() }

// the database's own version of each list as last seen here (and its updated_at), so a save can tell what someone
// else changed since: the on-set tablet ticks shots while the list is open on a computer (Alex, 10 Dec 2026)
const base = new Map<string, Project>()
const stamp = new Map<string, string>()
function seen(p: Project, at: string | undefined) { base.set(p.id, p); if (at) stamp.set(p.id, at) }

async function get(id: string): Promise<Project | null> {
  const row = must(await sb.from('roarlist_lists').select('data, project_id, updated_at').eq('id', id).maybeSingle()) as any
  const p = row ? { ...clean(row.data, id), projectId: row.project_id || '' } : null
  if (p) seen(p, row.updated_at)
  if (p && !pending(id)) remember(p)
  return p
}

// a shot ticked or unticked elsewhere since this page last read the list wins over this page's old value;
// a tick this page changed itself stays. Returns null when nothing came from elsewhere.
function mergeDone(mine: Project, theirs: Project, was: Project | undefined): Project | null {
  const old = new Map<string, boolean>()
  if (was) for (const sc of was.scenes) for (const s of sc.shots) old.set(s.id, s.done)
  const now = new Map<string, boolean>()
  for (const sc of theirs.scenes) for (const s of sc.shots) now.set(s.id, s.done)
  let changed = false
  const scenes = mine.scenes.map((sc) => ({ ...sc, shots: sc.shots.map((s) => {
    const t = now.get(s.id)
    if (t === undefined || t === s.done) return s
    const o = old.get(s.id)
    // without a known earlier version, the database's tick is taken (it is the newer place for ticks)
    if (o === undefined || (o !== t && s.done === o)) { changed = true; return { ...s, done: t } }
    return s
  }) }))
  return changed ? { ...mine, scenes } : null
}

// what was typed and not saved yet stays in localStorage until the database has it
const PENDING = 'roarlist-pending:'
const pending = (id: string) => local.get<Project | null>(PENDING + id, null)

async function save(p: Project): Promise<Project | null> {
  let merged: Project | null = null
  local.set(PENDING + p.id, { ...p, updatedAt: Date.now() })
  // has the list changed in the database since this page read it? (a tiny question first, the list only if so)
  const known = stamp.get(p.id)
  if (known) {
    const { data: there } = await sb.from('roarlist_lists').select('updated_at').eq('id', p.id).maybeSingle()
    if (there && there.updated_at !== known) {
      const row = must(await sb.from('roarlist_lists').select('data, project_id, updated_at').eq('id', p.id).maybeSingle()) as any
      if (row) {
        merged = mergeDone(p, clean(row.data, p.id), base.get(p.id))
        seen({ ...clean(row.data, p.id), projectId: row.project_id || '' }, row.updated_at)
      }
    }
  }
  const src = merged || p
  const data = { ...clean(src, src.id), updatedAt: Date.now() }
  const project_id = src.projectId || null
  local.set(PENDING + p.id, { ...data, projectId: src.projectId })
  remember({ ...data, projectId: src.projectId })
  const updated = must(await sb.from('roarlist_lists').update({ data, project_id }).eq('id', p.id).select('id, updated_at')) as any[]
  let at = updated?.[0]?.updated_at
  if (!updated?.length) {
    const ins = must(await sb.from('roarlist_lists').insert({ id: p.id, data, project_id }).select('updated_at')) as any[]
    at = ins?.[0]?.updated_at
  }
  seen({ ...data, projectId: src.projectId }, at)
  // a newer edit may have been kept while this one travelled: only this exact version is cleared
  if (pending(p.id)?.updatedAt === data.updatedAt) local.del(PENDING + p.id)
  return merged
}

// lists that were typed into while the connection was down go up now (the newest of the two wins)
async function sendPending(rows: Project[]) {
  for (const k of local.keys(PENDING)) {
    const mine = local.get<Project | null>(k, null)
    if (!mine) { local.del(k); continue }
    const there = rows.find((x) => x.id === mine.id)
    if (there && there.updatedAt >= mine.updatedAt) { local.del(k); continue }
    if (!there && scope && mine.projectId !== scope) continue
    try { await save(mine) } catch { /* still offline: next time */ }
  }
}

const swept = new Set<string>()
async function listFiles(pid: string) {
  const { data } = await sb.storage.from(BUCKET).list(pid, { limit: 1000 })
  return (data || []).map((f: any) => f.name)
}

// pictures no shot uses any more go when the project is opened
async function sweep(p: Project) {
  if (swept.has(p.id)) return // once a session is enough
  swept.add(p.id)
  const used = new Set(imagesIn(p))
  const gone = (await listFiles(p.id)).filter((f) => !used.has(f))
  if (gone.length) await sb.storage.from(BUCKET).remove(gone.map((f) => path(p.id, f)))
}

async function putImage(pid: string, name: string, blob: Blob) {
  must(await sb.storage.from(BUCKET).upload(path(pid, name), blob, { contentType: blob.type, upsert: true }))
  blobs.set(`${pid}/${name}`, blob)
  idbSet(`img:${pid}/${name}`, blob)
}

function download(name: string, data: BlobPart, type: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type }))
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 30e3)
}
const safeName = (s: string) => (s || 'RoarList').replace(/[\\/:*?"<>|]+/g, ' ').trim().slice(0, 80) || 'RoarList'

async function pageFor(id: string, mode: PrintMode, labels: PrintLabels, screen: boolean) {
  const p = await get(id)
  if (!p) return null
  const data: Record<string, string> = {}
  await Promise.all(imagesIn(p).map(async (f) => { const b = await blobOf(id, f); if (b) data[f] = await toDataUrl(b) }))
  return { p, html: printHtml(p, mode, labels, (f) => data[f] || '', screen) }
}

function pickFile(accept: string) {
  return new Promise<File | null>((ok) => {
    const i = document.createElement('input')
    i.type = 'file'; i.accept = accept
    i.onchange = () => ok(i.files?.[0] || null)
    i.click()
  })
}

const mimeOf = (name: string) => `image/${name.split('.').pop()!.replace('jpg', 'jpeg')}`

// a project from a .roarlist file (or from this browser's old storage) becomes a new one in the account
async function adopt(raw: unknown, images: Record<string, Blob>): Promise<Project> {
  const id = uid()
  const p = { ...clean(raw, id), projectId: scope }
  await save({ ...p, scenes: [] }) // the list first: the bucket takes pictures only for a list that is there
  const have = new Set<string>()
  for (const [name, blob] of Object.entries(images)) {
    if (!IMG.test(name)) continue
    await putImage(id, name, blob.type ? blob : new Blob([blob], { type: mimeOf(name) }))
    have.add(name)
  }
  p.scenes = p.scenes.map((sc) => ({ ...sc, id: uid(), shots: sc.shots.map((x) => ({ ...x, id: uid(), image: have.has(x.image) ? x.image : '' })) }))
  await save(p)
  return (await get(id))!
}

async function unpack(text: string): Promise<Project> {
  const data = JSON.parse(text)
  if (data?.format !== 'roarlist' || !data.project) throw new Error('not a RoarList file')
  const images: Record<string, Blob> = {}
  for (const [name, enc] of Object.entries(data.images || {})) {
    if (typeof enc !== 'string') continue
    images[name] = new Blob([Uint8Array.from(atob(enc), (c) => c.charCodeAt(0))], { type: mimeOf(name) })
  }
  return adopt(data.project, images)
}

const noop = () => () => {}

export type HubApi = Omit<ListApi, "save"> & {
  update: any
  remembered(): Promise<ProjectSummary[] | null>
  peek(id: string): Project | null
  all(): Project[]
  imageNow(pid: string, file: string): string
  save(p: Project): Promise<Project | null>
}

export const hubApi: HubApi = {
  platform: 'web',
  // a picture already in this session's memory, or ''
  imageNow(pid: string, file: string) { return urls.get(`${pid}/${file}`) || '' },
  imageSrc(pid, file) {
    const key = `${pid}/${file}`
    const u = urls.get(key)
    if (u) return u
    return blobOf(pid, file).then((b) => {
      if (!b) return ''
      const url = URL.createObjectURL(b)
      urls.set(key, url)
      return url
    })
  },
  async list() {
    let q = sb.from('roarlist_lists').select('id, data, project_id, updated_at').order('updated_at', { ascending: false })
    if (scope) q = q.eq('project_id', scope)
    const rows = must(await q) as any[]
    let all = (rows || []).map((r: any) => { const x = { ...clean(r.data, r.id), projectId: r.project_id || '' } as Project; seen(x, r.updated_at); return x })
    if (local.keys(PENDING).length) {
      await sendPending(all)
      all = all.map((x) => pending(x.id) || full.get(x.id) || x)
    }
    full.clear()
    for (const x of all) full.set(x.id, pending(x.id) || x)
    keep()
    return [...full.values()].map(summary).sort((a, b) => b.updatedAt - a.updatedAt)
  },
  // the lists as this device last saw them (and what it typed since), for the first moment
  async remembered(): Promise<ProjectSummary[] | null> {
    const kept = await idbGet<Project[]>(listsKey())
    if (!kept?.length) return null
    for (const x of kept) full.set(x.id, pending(x.id) || x)
    return [...full.values()].map(summary).sort((a, b) => b.updatedAt - a.updatedAt)
  },
  // a list already in memory, drawn at once while the database is asked
  peek(id: string): Project | null { return pending(id) || full.get(id) || null },
  all(): Project[] { return [...full.values()] },
  async get(id) {
    const p = await get(id)
    if (p) sweep(p).catch(() => {})
    return pending(id) || p
  },
  async create(title) {
    const now = Date.now()
    const p: Project = { id: uid(), projectId: scope, title, client: '', director: '', dop: '', date: '', aspect: '16:9', notes: '', scenes: [newScene(1)], createdAt: now, updatedAt: now }
    await save(p)
    return p
  },
  save,
  saveNow(p) { save(p).catch(() => {}) },
  async duplicate(id, title) {
    const src = await get(id)
    if (!src) throw new Error('not found')
    const copy = { ...src, id: uid(), title, createdAt: Date.now() }
    await save(copy) // the list first: the bucket takes pictures only for a list that is there
    for (const f of imagesIn(src)) await sb.storage.from(BUCKET).copy(path(id, f), path(copy.id, f))
    return (await get(copy.id))!
  },
  async remove(id) {
    // the pictures first: the bucket lets them go only while their list is there
    const files = await listFiles(id)
    if (files.length) await sb.storage.from(BUCKET).remove(files.map((f) => path(id, f)))
    must(await sb.from('roarlist_lists').delete().eq('id', id))
    full.delete(id); keep(); local.del(PENDING + id)
    for (const f of files) idbDel(`img:${id}/${f}`)
  },
  async saveImage(pid, bytes, ext) {
    const e = String(ext).toLowerCase().replace('jpeg', 'jpg')
    if (!/^(png|jpg|webp|gif)$/.test(e)) throw new Error('unsupported image')
    const name = `${uid()}.${e}`
    const blob = new Blob([bytes], { type: mimeOf(name) })
    await putImage(pid, name, blob)
    urls.set(`${pid}/${name}`, URL.createObjectURL(blob))
    return name
  },
  // the printed page goes into a hidden frame and the browser's print dialog makes the PDF
  async exportPdf(id, mode, labels) {
    const page = await pageFor(id, mode, labels, false)
    if (!page) return false
    const f = document.createElement('iframe')
    f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'
    f.srcdoc = page.html
    document.body.appendChild(f)
    await new Promise((ok) => { f.onload = ok })
    await new Promise((ok) => setTimeout(ok, 300))
    const title = document.title
    document.title = safeName(`${page.p.title}${mode === 'board' ? ' storyboard' : ''}`) // Chrome names the PDF after it
    f.contentWindow!.focus()
    f.contentWindow!.print()
    document.title = title
    setTimeout(() => f.remove(), 1000)
    return true
  },
  async exportHtml(id, mode, labels) {
    const page = await pageFor(id, mode, labels, true)
    if (!page) return false
    download(`${safeName(page.p.title)}.html`, page.html, 'text/html')
    return true
  },
  async exportFile(id) {
    const p = await get(id)
    if (!p) return false
    const images: Record<string, string> = {}
    for (const f of imagesIn(p)) { const b = await blobOf(id, f); if (b) images[f] = b64(await toDataUrl(b)) }
    download(`${safeName(p.title)}.roarlist`, JSON.stringify({ format: 'roarlist', version: 1, project: p, images }), 'application/json')
    return true
  },
  async importFile() {
    const f = await pickFile('.roarlist,application/json')
    return f ? unpack(await f.text()) : null
  },
  onMenu: noop,
  onOpened: noop,
  update: {
    state: async () => ({ status: 'idle', version: '', progress: 0 }),
    install: async () => false,
    on: noop,
  },
}
