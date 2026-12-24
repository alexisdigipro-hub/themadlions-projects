import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ACT_ICON, Act, Button, Confirm, Empty, Field, Input, Modal, Select, useToast } from '../components/ui.jsx'
import { DbSearch } from '../components/DbTools.jsx'
import { Icon } from '../components/icons.jsx'
import { can, canAccessProject, uid, useCurrentUser, useStore, visibleProjects, whenMs } from '../lib/store.jsx'
import { remote } from '../lib/supabase.js'
import { pcloudBlob, pcloudTarget } from '../lib/pcloud.js'
import { deleteFile, fileUrl, fmtBytes, uploadFile } from '../lib/files.js'
import { download, fmtDate } from '../lib/dates.js'
import { nameParts } from '../lib/projectName.js'

/* Office (Alex, 8 Oct): Word documents and Excel sheets inside the app, no server and no outside
   service. Each one belongs to a project, lives as a real .docx / .xlsx in that project's storage
   (pCloud "<project>/Office" when pCloud is on), is listed in project.docs, and is seen by whoever
   can see the project (changed by whoever has Files = edit). The editors and the file formats are
   in lib/office/, loaded only when this page opens. */

const TYPES = [
  { type: 'docx', label: 'Document', app: 'Word', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  { type: 'xlsx', label: 'Spreadsheet', app: 'Excel', mime: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' },
]
const typeOf = (t) => TYPES.find((x) => x.type === t) || TYPES[0]
const extType = (name) => (/\.xlsx$/i.test(name) ? 'xlsx' : /\.docx$/i.test(name) ? 'docx' : '')
const baseName = (name) => String(name || '').replace(/\.(docx|xlsx)$/i, '')

/* A small drawn page for each kind (Alex, 24 Dec 2026: the page in the hub's own look): written lines, a sheet's cells,
   a slide, a page coming in. Only the ink, its shades and the accent (.dp-a), so it wears any look of the hub. */
const PAPER = {
  docx: <><rect className="dp-t" x="16" y="18" width="46" height="7" rx="3.5" /><rect className="dp-a" x="16" y="32" width="18" height="3" rx="1.5" />
    {[44, 52, 60, 68, 82, 90, 98, 106].map((y, i) => <rect key={y} className="dp-l" x="16" y={y} width={[68, 64, 68, 40, 68, 61, 66, 28][i]} height="3" rx="1.5" />)}</>,
  xlsx: <><rect className="dp-t" x="14" y="16" width="34" height="6" rx="3" /><rect className="dp-h" x="14" y="32" width="72" height="12" rx="3" />
    <path className="dp-g" d="M14 56h72M14 68h72M14 80h72M14 92h72M14 104h72M38 32v82M62 32v82" />
    <rect className="dp-a" x="66" y="60" width="16" height="4" rx="2" /><rect className="dp-l" x="66" y="84" width="16" height="4" rx="2" /><rect className="dp-l" x="18" y="60" width="14" height="4" rx="2" /><rect className="dp-l" x="18" y="72" width="11" height="4" rx="2" /><rect className="dp-l" x="18" y="84" width="15" height="4" rx="2" /><rect className="dp-l" x="42" y="72" width="14" height="4" rx="2" /></>,
  deck: <><rect className="dp-h" x="12" y="12" width="68" height="66" rx="5" /><path className="dp-l" d="m12 73 22-26 15 16 11-11 20 21a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5z" /><circle className="dp-a" cx="64" cy="29" r="6" />
    <rect className="dp-t" x="92" y="18" width="42" height="7" rx="3.5" /><rect className="dp-l" x="92" y="36" width="54" height="3" rx="1.5" /><rect className="dp-l" x="92" y="44" width="48" height="3" rx="1.5" /><rect className="dp-l" x="92" y="52" width="30" height="3" rx="1.5" /></>,
  open: <><path className="dp-arrow" d="M50 82V46M36 59l14-14 14 14" /></>,
}
function Paper({ type }) {
  const wide = type === 'deck'
  return <span className={`dp dp-${type}`} aria-hidden="true"><svg viewBox={wide ? '0 0 160 90' : '0 0 100 128'}>{PAPER[type] || PAPER.docx}</svg></span>
}
const projectName = (p) => { const { artist, shortTitle } = nameParts(p); return [artist, shortTitle].filter(Boolean).join(' - ') || p.title || 'Untitled' }

/* The last files put up from here, by their pCloud id (an id's bytes never change). pCloud gives a file only once the
   project records it in the database, a moment after the page has it: a new document opened at once was refused
   ("You cannot open this file", Alex, 24 Dec 2026). What was just put up is opened from here. */
const fresh = new Map()

/* The file's bytes, wherever it is kept. */
async function readBytes(rec) {
  if (rec.fileid && fresh.has(rec.fileid)) return fresh.get(rec.fileid).slice()
  if (rec.fileid) return new Uint8Array(await (await pcloudBlob(rec.fileid, rec.scope)).arrayBuffer())
  const url = await fileUrl(rec)
  if (!url) throw new Error('Could not reach the file.')
  const res = await fetch(url)
  if (!res.ok) throw new Error(`The file could not be read (${res.status}).`)
  return new Uint8Array(await res.arrayBuffer())
}
/* A new version up: what the record must now point at. Uploaded under the document's own id, so
   in the app's own storage it simply replaces the last version (same path); in pCloud it is a new
   file and the caller takes the previous one away. */
async function storeBytes(state, projectId, docId, name, type, bytes) {
  const file = new File([bytes], `${name}.${type}`, { type: typeOf(type).mime })
  const r = await uploadFile({ projectId, id: docId, file, pcloud: pcloudTarget(state, projectId, 'Office') })
  if (r.fileid) { fresh.set(r.fileid, bytes); if (fresh.size > 5) fresh.delete(fresh.keys().next().value) }
  return { fileid: r.fileid || undefined, scope: r.scope || undefined, path: r.path || '', size: bytes.length }
}

/* embedded: the Office tab of the Office page (pages/OfficeHub.jsx, Alex 10 Oct: Office and Notes on one
   page with tabs, like the Database). Laid out like Tasks and Notes beside it (Alex, 24 Dec 2026): what kind and which
   project at the left, the documents as tiles at the right, the search in the slot on the tabs' row. A computer only. */
export default function Office({ slot = null }) {
  const { pid, docId } = useParams()
  return pid && docId ? <Editor key={`${pid}/${docId}`} pid={pid} docId={docId} /> : <Library slot={slot} />
}

const SHEET = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3.5" y="4" width="17" height="16" rx="2.5" /><path d="M3.5 9.5h17M3.5 14.8h17M9.5 9.5V20" /></svg>
const KINDS = [
  { k: 'all', label: 'All files', icon: () => Icon.overview() },
  { k: 'docx', label: 'Documents', icon: () => Icon.office() },
  { k: 'xlsx', label: 'Spreadsheets', icon: () => SHEET },
  { k: 'deck', label: 'Presentations', icon: () => Icon.deck() },
]

function Library({ slot }) {
  const { state, updateProject } = useStore()
  const user = useCurrentUser()
  const nav = useNavigate()
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const kind = KINDS.find((x) => x.k === params.get('k')) || KINDS[0]
  const [q, setQ] = useState('')
  const [draft, setDraft] = useState(null) // { type, projectId, name, file? }
  const [busy, setBusy] = useState(false)
  const fileRef = useRef(null)
  const projects = visibleProjects(state, user)
  const mayEdit = can(user, 'files', 'edit')
  const mayDeck = can(user, 'projects', 'edit')
  const editable = projects.filter((p) => canAccessProject(user, p.id) && (!p.frozen || user?.role === 'admin'))
  // a project stands at the left, and can be the one picked, only while it holds something: its last file deleted, or the
  // project itself, and the page is back on All projects (Alex, 24 Dec 2026: "I deleted it and it still shows it")
  const holds = (p) => (p.docs?.length || 0) + (p.deck?.slides?.length ? 1 : 0)
  const picked = projects.find((p) => p.id === params.get('p') && holds(p))
  const projectFilter = picked?.id || 'all'
  const firstProject = projectFilter !== 'all' && editable.some((p) => p.id === projectFilter) ? projectFilter : editable[0]?.id || ''
  const show = (k, p) => { setQ(''); setParams({ ...(k !== 'all' && { k }), ...(p !== 'all' && { p }) }) }

  // every document of every project, and each project's presentation (project.deck) among them; one with no date of its own goes last
  const all = projects.flatMap((p) => [
    ...(p.docs || []).map((d) => ({ ...d, project: p, to: `/office/${p.id}/${d.id}` })),
    ...(p.deck?.slides?.length ? [{ id: `deck-${p.id}`, type: 'deck', name: projectName(p), slides: p.deck.slides.length, project: p, to: `/office/deck/${p.id}` }] : []),
  ]).sort((a, b) => (whenMs(b.updatedAt || b.createdAt) || 0) - (whenMs(a.updatedAt || a.createdAt) || 0))
  const needle = q.trim().toLowerCase()
  const inProject = all.filter((d) => projectFilter === 'all' || d.project.id === projectFilter)
  const docs = needle
    ? all.filter((d) => (d.name || '').toLowerCase().includes(needle) || (d.project.title || '').toLowerCase().includes(needle))
    : inProject.filter((d) => kind.k === 'all' || d.type === kind.k)
  const folders = projects.map((p) => ({ p, n: holds(p) })).filter((x) => x.n)

  const create = async () => {
    if (!draft.projectId) return toast('Pick the project it belongs to.', 'error')
    if (draft.type === 'deck') return nav(`/office/deck/${draft.projectId}`)
    const name = baseName(draft.name).trim().replace(/[\\/:*?"<>|]+/g, ' ')
    if (!name) return toast('Give it a name.', 'error')
    setBusy(true)
    try {
      let bytes
      if (draft.file) bytes = new Uint8Array(await draft.file.arrayBuffer())
      else if (draft.type === 'xlsx') { const { toXlsx, emptyBook } = await import('../lib/office/xlsx.js'); bytes = await toXlsx(emptyBook()) }
      else { const { htmlToDocx } = await import('../lib/office/docx.js'); bytes = await htmlToDocx(name === 'Untitled document' ? '<h1><br></h1>' : `<h1>${name.replace(/</g, '&lt;')}</h1><p><br></p>`) }
      const id = uid()
      const where = await storeBytes(state, draft.projectId, id, name, draft.type, bytes)
      const now = new Date().toISOString()
      updateProject(draft.projectId, (p) => {
        p.docs = [...(p.docs || []), { id, name, type: draft.type, ...where, createdAt: now, createdBy: user?.id || '', createdByName: user?.name || '', updatedAt: now, updatedByName: user?.name || '' }]
      })
      setDraft(null)
      nav(`/office/${draft.projectId}/${id}`)
    } catch (e) {
      toast(e.message || 'Could not make it.', 'error')
    } finally {
      setBusy(false)
    }
  }
  const pickFile = (f) => {
    if (!f) return
    const type = extType(f.name)
    if (!type) return toast('Documents opens .docx (Word) and .xlsx (Excel) files.', 'error')
    if (f.size > 40 * 1024 * 1024) return toast('That file is over 40 MB.', 'error')
    setDraft({ type, projectId: firstProject, name: baseName(f.name), file: f })
  }
  const remove = async (d) => {
    // the file first: pCloud only lets a file go while the project still records it
    await deleteFile(d).catch(() => {})
    updateProject(d.project.id, (p) => { p.docs = (p.docs || []).filter((x) => x.id !== d.id) })
    toast('Deleted', 'ok')
  }

  const starters = [
    ...(mayEdit ? TYPES.map((t) => ({ type: t.type, label: `New ${t.label.toLowerCase()}`, sub: t.app, go: () => setDraft({ type: t.type, projectId: firstProject, name: `Untitled ${t.label.toLowerCase()}` }) })) : []),
    ...(mayDeck ? [{ type: 'deck', label: 'New presentation', sub: 'Moodboard or treatment', go: () => setDraft({ type: 'deck', projectId: firstProject, name: '' }) }] : []),
    ...(mayEdit ? [{ type: 'open', label: 'Open a file', sub: '.docx or .xlsx', go: () => fileRef.current?.click() }] : []),
  ]
  const none = !all.length

  return (
    <div className="rem-app docs-app">
      {slot && createPortal(<div className="toolbar office-tools db-bar"><DbSearch value={q} onChange={(e) => setQ(e.target.value)} /></div>, slot)}
      <aside className="rem-side">
        <nav className="rem-smart" aria-label="Kind">
          {KINDS.map((x) => (
            <button key={x.k} type="button" className={`rem-row${x === kind && !needle ? ' on' : ''}`} onClick={() => show(x.k, projectFilter)}>
              <span className="rem-row-ico">{x.icon()}</span>
              <span className="grow">{x.label}</span>
              <span className="rem-count">{inProject.filter((d) => x.k === 'all' || d.type === x.k).length || ''}</span>
            </button>
          ))}
        </nav>
        {folders.length > 0 && (
          <>
            <div className="rem-group-title">Projects</div>
            <nav className="rem-lists" aria-label="Project">
              <button type="button" className={`rem-row${projectFilter === 'all' && !needle ? ' on' : ''}`} onClick={() => show(kind.k, 'all')}><span className="grow">All projects</span></button>
              {folders.map(({ p, n }) => (
                <button key={p.id} type="button" title={projectName(p)} className={`rem-row${projectFilter === p.id && !needle ? ' on' : ''}`} onClick={() => show(kind.k, p.id)}>
                  <span className="grow">{projectName(p)}</span>
                  <span className="rem-count">{n || ''}</span>
                </button>
              ))}
            </nav>
          </>
        )}
      </aside>
      <section className="rem-main">
        <div className="rem-head">
          <div className="grow">
            <h1>{needle ? `Searching for "${q.trim()}"` : kind.label}</h1>
            {!needle && (picked || none) && <div className="rem-head-date">{picked ? projectName(picked) : starters.length ? 'Nothing here yet. Start one, it is kept in the project you pick.' : 'Documents made in your projects show here.'}</div>}
          </div>
          {picked && !needle && <Link className="btn btn-ghost btn-sm" to={`/p/${picked.id}`}>Open project</Link>}
        </div>
        <div className="rem-scroll docs-scroll">
          {starters.length > 0 && editable.length > 0 && !needle && (
            <div className={`docs-new${none ? ' first' : ''}`}>
              {starters.map((x) => (
                <button key={x.type} type="button" className="docs-start" onClick={x.go}>
                  <Paper type={x.type} />
                  <span className="docs-start-t"><strong>{x.label}</strong><small>{x.sub}</small></span>
                </button>
              ))}
            </div>
          )}
          <input ref={fileRef} type="file" hidden accept=".docx,.xlsx,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = '' }} />
          {docs.length > 0 ? (
            <div className="docs-grid">
              {docs.map((d) => (
                <article key={d.id} className="docs-tile">
                  <Link className="docs-open" to={d.to}>
                    <span className="docs-stage"><Paper type={d.type} /></span>
                    <span className="docs-t">
                      <strong title={d.name}>{d.name}</strong>
                      <small>{d.type === 'deck' ? 'Presentation' : projectName(d.project)}</small>
                      <small>{d.type === 'deck' ? `${d.slides} ${d.slides === 1 ? 'slide' : 'slides'}` : [fmtDate((d.updatedAt || d.createdAt || '').slice(0, 10)), d.updatedByName, d.size ? fmtBytes(d.size) : ''].filter(Boolean).join(' · ')}</small>
                    </span>
                  </Link>
                  {mayEdit && d.type !== 'deck' && <Confirm className="docs-del" onConfirm={() => remove(d)} label="Delete" aria-label={`Delete ${d.name}`} title="Deletes it from the project and its storage">{ACT_ICON.trash}</Confirm>}
                </article>
              ))}
            </div>
          ) : (needle || !none) && <p className="rem-empty">{needle ? 'No document matches.' : 'Nothing of this kind here yet.'}</p>}
        </div>
      </section>
      <Modal
        open={!!draft}
        title={draft ? (draft.type === 'deck' ? 'New presentation' : draft.file ? `Open ${draft.file.name}` : `New ${typeOf(draft.type).label.toLowerCase()}`) : ''}
        onClose={() => !busy && setDraft(null)}
        footer={<><Button variant="ghost" onClick={() => setDraft(null)} disabled={busy}>Cancel</Button><Button variant="primary" onClick={create} disabled={busy}>{busy ? 'Saving…' : draft?.type === 'deck' ? 'Open' : draft?.file ? 'Add and open' : 'Create and open'}</Button></>}
      >
        {draft && (
          <div className="stack">
            <Field label="Project"><Select value={draft.projectId} onChange={(e) => setDraft({ ...draft, projectId: e.target.value })} options={editable.map((p) => [p.id, p.title || 'Untitled'])} /></Field>
            {draft.type === 'deck' && all.some((d) => d.id === `deck-${draft.projectId}`) && <p className="muted small">This project has a presentation already; it opens.</p>}
            {draft.type !== 'deck' && <Field label="Name"><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} autoFocus onKeyDown={(e) => { if (e.key === 'Enter') create() }} /></Field>}
          </div>
        )}
      </Modal>
    </div>
  )
}

/* One document or sheet open. It saves by itself a few seconds after you stop, and with Save or
   Ctrl/Cmd+S; each save puts a new file up and takes the previous one away, so the project only
   ever holds the latest. If someone else saved in the meantime, it asks before replacing theirs. */
function Editor({ pid, docId }) {
  const { state, updateProject } = useStore()
  const user = useCurrentUser()
  const toast = useToast()
  const project = state.projects.find((p) => p.id === pid)
  const rec = (project?.docs || []).find((d) => d.id === docId)
  const mayEdit = !!project && can(user, 'files', 'edit') && canAccessProject(user, pid) && (!project.frozen || user?.role === 'admin')
  const host = useRef(null)
  const view = useRef(null)
  const base = useRef(null) // the version this editor opened or last saved: { fileid, path, updatedAt }
  const recRef = useRef(rec)
  recRef.current = rec
  const [status, setStatus] = useState('Opening…')
  const [err, setErr] = useState('')
  const [dirty, setDirty] = useState(false)
  const dirtyRef = useRef(false)
  const saving = useRef(false)
  const timer = useRef(null)
  const edits = useRef(0) // counts the changes, so one made while a save is on its way is not taken for saved
  const failed = useRef(null) // the version that could not be read
  const [again, setAgain] = useState(0)
  const later = (ms) => { clearTimeout(timer.current); timer.current = setTimeout(() => saveRef.current({ quiet: true }), ms) }
  const touch = (ms) => { edits.current++; dirtyRef.current = true; setDirty(true); later(ms) }

  const serialize = async () => {
    if (rec.type === 'xlsx') { const { toXlsx } = await import('../lib/office/xlsx.js'); return toXlsx(view.current.getBook()) }
    const { htmlToDocx } = await import('../lib/office/docx.js')
    return htmlToDocx(view.current.getHtml())
  }
  const save = async ({ quiet = false } = {}) => {
    const cur = recRef.current
    if (!view.current || !cur || !mayEdit || saving.current) return
    if (base.current && (cur.updatedAt || '') !== (base.current.updatedAt || '')) {
      if (!window.confirm(`${cur.updatedByName || 'Someone'} saved a newer version of "${cur.name}" while you had it open. Replace it with yours?`)) return
    }
    saving.current = true
    clearTimeout(timer.current)
    const at = edits.current
    setStatus('Saving…')
    try {
      const bytes = await serialize()
      const where = await storeBytes(state, pid, docId, cur.name, cur.type, bytes)
      const old = { fileid: cur.fileid, scope: cur.scope, path: cur.path }
      // the previous version goes before the record moves on: pCloud only deletes a file the
      // project still records (in the app's own storage the new one simply replaced it)
      if ((old.fileid && old.fileid !== where.fileid) || (old.path && old.path !== where.path)) await deleteFile(old).catch(() => {})
      const now = new Date().toISOString()
      updateProject(pid, (p) => {
        const d = (p.docs || []).find((x) => x.id === docId)
        if (d) Object.assign(d, where, { updatedAt: now, updatedByName: user?.name || '' })
      })
      base.current = { ...where, updatedAt: now }
      if (edits.current === at) {
        dirtyRef.current = false
        setDirty(false)
        setStatus(`Saved ${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`)
      } else { setStatus('Edited'); if (!gone.current) later(2000) }
    } catch (e) {
      setStatus('Not saved')
      if (!quiet) toast(e.message || 'Could not save.', 'error')
    } finally {
      saving.current = false
    }
  }
  const saveRef = useRef(save)
  saveRef.current = save
  const gone = useRef(false)

  // the hub opens with the copy this device kept, which can point at a version replaced since on another one: when the
  // record moves on and the first could not be read, the new one is opened
  const version = rec ? `${rec.fileid || ''}|${rec.path || ''}|${rec.updatedAt || ''}` : ''
  useEffect(() => {
    if (!err || !version || failed.current === version) return
    setErr('')
    setStatus('Opening…')
    setAgain((n) => n + 1)
  }, [err, version])

  useEffect(() => {
    if (!rec) return undefined
    let dead = false
    gone.current = false
    ;(async () => {
      try {
        const bytes = await readBytes(rec)
        if (dead) return
        base.current = { fileid: rec.fileid, path: rec.path, updatedAt: rec.updatedAt }
        const onChange = () => { setStatus('Edited'); touch(4000) }
        if (rec.type === 'xlsx') {
          const [{ fromXlsx }, { mountSheet }] = await Promise.all([import('../lib/office/xlsx.js'), import('../lib/office/sheetView.js')])
          const book = await fromXlsx(bytes)
          if (dead) return
          view.current = mountSheet(host.current, book, { onChange, readOnly: !mayEdit })
        } else {
          const [{ docxToHtml }, { mountDoc }] = await Promise.all([import('../lib/office/docx.js'), import('../lib/office/docView.js')])
          const html = await docxToHtml(bytes)
          if (dead) return
          view.current = mountDoc(host.current, html, { onChange, readOnly: !mayEdit, studio: true })
        }
        setStatus(mayEdit ? 'Saves by itself' : 'Read only')
      } catch (e) {
        if (!dead) { failed.current = version; setErr(e.message || 'Could not open it.') }
      }
    })()
    const key = (e) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); saveRef.current() } }
    const leave = (e) => { if (dirtyRef.current) { e.preventDefault(); e.returnValue = '' } }
    window.addEventListener('keydown', key)
    window.addEventListener('beforeunload', leave)
    return () => {
      dead = true
      gone.current = true
      clearTimeout(timer.current)
      window.removeEventListener('keydown', key)
      window.removeEventListener('beforeunload', leave)
      // leaving the page inside the app: what is not saved yet is saved on the way out
      if (dirtyRef.current) saveRef.current({ quiet: true }).finally(() => view.current?.destroy())
      else view.current?.destroy()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rec?.id, again])

  // the name is changed where it is read; the file itself takes it with the save that follows
  const rename = (v) => {
    const name = baseName(v).trim().replace(/[\\/:*?"<>|]+/g, ' ')
    if (!name || name === rec.name) return
    updateProject(pid, (p) => { const d = (p.docs || []).find((x) => x.id === docId); if (d) d.name = name })
    touch(800)
  }
  const downloadIt = async () => {
    try { download(`${rec.name}.${rec.type}`, await serialize(), typeOf(rec.type).mime) } catch (e) { toast(e.message, 'error') }
  }

  if (!project || !rec) {
    return <div className="office"><Empty title="This document is not here">It may have been deleted, or it belongs to a project you cannot see. <Link to="/office">Back to Documents</Link></Empty></div>
  }
  return (
    <div className="office-editor">
      <div className="office-editor-head">
        <Link className="decks-back" to={`/office?p=${encodeURIComponent(pid)}`} aria-label="Back to Documents" title="Documents">‹</Link>
        <span className="office-editor-ico"><Paper type={rec.type} /></span>
        <span className="office-editor-title">
          {mayEdit && !err
            ? <input key={rec.name} className="office-name" defaultValue={rec.name} aria-label="Name" title="Click to rename" spellCheck={false} size={Math.max(8, rec.name.length)} onInput={(e) => { e.target.size = Math.max(8, e.target.value.length) }} onBlur={(e) => { if (!e.target.value.trim()) e.target.value = rec.name; rename(e.target.value) }} onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); else if (e.key === 'Escape') { e.target.value = rec.name; e.target.blur() } }} />
            : <strong>{rec.name}</strong>}
          <small><i className={`office-dot${err || status === 'Not saved' ? ' bad' : dirty ? ' wait' : ''}`} aria-hidden="true" />{err ? 'Not opened' : status} · {project.title || ''}</small>
        </span>
        <Act icon="download" label="Download" onClick={downloadIt} />
        {mayEdit && <Act icon="check" label="Save" onClick={() => save()} />}
      </div>
      {err && <div className="panel office-error"><strong>Could not open it.</strong><p>{err}</p></div>}
      <div className="office-frame" ref={host} hidden={!!err} />
      {!remote && <p className="muted small">Local mode: files live in this browser only until the page is closed.</p>}
    </div>
  )
}
