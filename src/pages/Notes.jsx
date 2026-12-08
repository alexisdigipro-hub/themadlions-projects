import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, Field, Input, Modal, useIsMobile, useToast } from '../components/ui.jsx'
import { uid, useCurrentUser, useStore } from '../lib/store.jsx'
import { cleanHtml, deleteNotes, loadNotes, noteText, saveNote, saveSharedNote, setNoteSharing } from '../lib/notes.js'
import { noteUrl, publishShare, removeShare, tokenOf } from '../lib/shares.js'
import { mailLink, waShareLink } from '../lib/share.js'

/*
  Notes, like Apple Notes (Alex, 8 Oct): each person's own, nobody else sees them. Folders on the
  left (All Notes, Notes, your folders, Recently Deleted), the notes of the folder in the middle
  grouped Pinned / Today / Yesterday / Previous 7 Days / Previous 30 Days / by month, the note on
  the right. The first line of a note is its title and the next one its preview. The editor is the
  Office document editor (lib/office/docView.js): headings, bold, lists, checklists, tables,
  pictures. Saved 0.8 s after the last change and when you leave the note; a note left empty is
  dropped. On a phone (Alex, 10 Oct: "Notes like Tasks") it opens straight on the notes, with Search and a
  Folders button on one line at the top and the folders folded away under that button; a note opens
  over the list and ‹ goes back to it.
*/

const ALL = 'all'
const NONE = 'notes' // notes in no folder (no longer a menu entry: My Notes holds them, Alex 10 Oct)
const SHARED = 'shared' // notes others shared with you, which you can write in
const TRASH = 'trash'
const DAY = 86400000
const SAVE_AFTER = 800
const now = () => new Date().toISOString()

const startOfDay = (d = new Date()) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime() }
function when(iso) {
  const d = new Date(iso)
  if (d.getTime() >= startOfDay()) return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
  if (d.getTime() >= startOfDay() - 7 * DAY) return d.toLocaleDateString('en-GB', { weekday: 'long' })
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: '2-digit' })
}
const longDate = (iso) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }).replace(', ', ' at ')

/* A note's link (Alex, 10 Oct): a snapshot in shares, kind 'note', refreshed each time its writer saves
   it, so the link always shows the latest. Returns the link. */
async function publishNote({ note, state, me }) {
  const url = await publishShare({
    workspaceId: state.workspace.id, kind: 'note', ref: `note:${note.id}`, userId: me?.id,
    data: { title: noteText(note.body)[0] || 'Note', html: cleanHtml(note.body), author: me?.name || '', company: state.workspace?.name || '', logo: state.settings?.logo || '', updatedAt: note.updatedAt },
  })
  return noteUrl(tokenOf(url))
}

/* Share a note (Alex, 10 Oct): pick teammates who may read it, and/or make a link for anyone. Only the
   note's writer gets here; what is picked is saved with Save, a link is made or removed at once. */
function ShareNote({ note, onClose, onChange }) {
  const { state } = useStore()
  const me = useCurrentUser()
  const toast = useToast()
  const team = (state.users || []).filter((u) => u.active !== false && u.name && u.id !== me?.id).sort((a, b) => a.name.localeCompare(b.name))
  const [picked, setPicked] = useState(() => note.sharedWith || [])
  const [url, setUrl] = useState('')
  const [busy, setBusy] = useState('')
  const flip = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))
  const makeLink = async () => {
    setBusy('link')
    try {
      setUrl(await publishNote({ note, state, me }))
      if (!note.link) { await setNoteSharing(note.id, { link: true }); onChange({ link: true }) }
    } catch (e) { toast(e.message, 'error') } finally { setBusy('') }
  }
  // a note that already has a link shows it straight away
  useEffect(() => { if (note.link) makeLink() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const dropLink = async () => {
    setBusy('link')
    try {
      await removeShare({ workspaceId: state.workspace.id, ref: `note:${note.id}` })
      await setNoteSharing(note.id, { link: false })
      onChange({ link: false }); setUrl('')
      toast('The link no longer opens', 'ok')
    } catch (e) { toast(e.message, 'error') } finally { setBusy('') }
  }
  const save = async () => {
    setBusy('save')
    try {
      await setNoteSharing(note.id, { sharedWith: picked })
      onChange({ sharedWith: picked })
      toast(picked.length ? `Shared with ${picked.length} ${picked.length === 1 ? 'person' : 'people'}` : 'Only you see this note now', 'ok')
      onClose()
    } catch (e) { toast(e.message, 'error') } finally { setBusy('') }
  }
  const copy = () => navigator.clipboard?.writeText(url).then(() => toast('Link copied', 'ok')).catch(() => {})
  const title = noteText(note.body)[0] || 'Note'
  return (
    <Modal open title="Share note" onClose={onClose} footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={save} disabled={!!busy}>Save</Button></>}>
      <div className="stack note-share">
        <p className="small muted">Only you see your notes. Tick the people who may see this one too; they find it under Shared Notes and can write in it.</p>
        <ul className="plain note-share-people">
          {team.map((u) => (
            <li key={u.id}>
              <label className="note-share-person">
                <input type="checkbox" checked={picked.includes(u.id)} onChange={() => flip(u.id)} />
                <span className="grow">{u.name}</span>
                {u.profile?.position && <span className="small muted">{u.profile.position}</span>}
              </label>
            </li>
          ))}
          {!team.length && <li className="small muted">There is nobody else in the team yet.</li>}
        </ul>
        <div className="note-share-link">
          <strong>Link</strong>
          <p className="small muted">Anyone with the link can read the note, no sign-in. It always shows the latest version.</p>
          {url ? (
            <>
              <div className="share-link"><input className="input" readOnly value={url} onFocus={(e) => e.target.select()} /><Button variant="ghost" onClick={copy}>Copy</Button></div>
              <div className="row-actions wrap">
                <a className="btn btn-ghost" href={waShareLink(`${title}\n${url}`)} target="_blank" rel="noreferrer">WhatsApp</a>
                <a className="btn btn-ghost" href={mailLink({ subject: title, body: url })}>Mail</a>
                <Button variant="ghost" onClick={dropLink} disabled={!!busy}>Remove link</Button>
              </div>
            </>
          ) : (
            <Button onClick={makeLink} disabled={!!busy}>{busy === 'link' ? 'Making the link…' : 'Make a link'}</Button>
          )}
        </div>
      </div>
    </Modal>
  )
}

/* The note's buttons are line drawings in round glass buttons, like the rest (Alex, 15 Oct: on a phone, then on a computer too) */
const lineSvg = (d) => <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
const LINE_ICON = {
  share: lineSvg(<><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5" /></>),
  pin: lineSvg(<><path d="M9 4h6l-1 6 4 3H6l4-3z" /><path d="M12 13v7" /></>),
  trash: lineSvg(<><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></>),
}

/* The editor, mounted once per note: the note's html goes in, every change comes out. */
function Editor({ note, onChange }) {
  const host = useRef(null)
  const change = useRef(onChange)
  change.current = onChange
  useEffect(() => {
    let view = null
    let live = true
    let start = ''
    // every change carries the id of the note this editor was opened on, so a late one can never land in the next note
    const id = note.id
    import('../lib/office/docView.js').then(({ mountDoc }) => {
      if (!live || !host.current) return
      view = mountDoc(host.current, cleanHtml(note.body) || '<h1><br></h1>', { onChange: (html) => { start = html; change.current(id, html) } })
      start = view.getHtml()
      // a new note opens ready to type
      if (!noteText(note.body).length) setTimeout(() => { view?.focus?.() }, 30)
    })
    return () => {
      live = false
      // what was typed in the last moment, before the editor's own short wait was over
      if (view) { const html = view.getHtml(); if (html !== start) change.current(id, html) }
      view?.destroy?.()
    }
  }, [note.id]) // eslint-disable-line react-hooks/exhaustive-deps
  return <div ref={host} className="notes-doc" />
}

/* On a phone a note is swiped to the left from its edge to show Share, Move and Delete behind it, as in Apple's Notes
   (Alex, 28 Oct). A short swipe springs back; past half the buttons it stays open until a tap elsewhere or another
   note is swiped. A tap on the note itself opens it as before. */
/* Every folder has a colour and an icon, set in its settings like a Tasks list (Alex, 28 Oct): its notes wear the
   colour as Tasks do and start with the icon. Kept in the folder's own body (a folder has no text of its own) as
   {"color","icon"}; an older body of just "#rrggbb" is read as the colour. Until one is picked, a colour of the
   palette chosen by the folder's id. */
const FOLDER_COLORS = ['#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#5ac8fa', '#007aff', '#5856d6', '#af52de', '#ff2d55', '#a2845e', '#8e8e93', '#C8503F']
const FOLDER_ICONS = ['🗂', '📌', '⭐', '🎬', '📷', '💡', '🎤', '🤖', '🔐', '🎧', '📝', '🎨', '🚚', '📍', '💰', '📞', '🛒', '🧾', '🗓', '✈️', '🏠', '❤️']
const folderLook = (f) => {
  if (!f) return { color: '', icon: '' }
  let o = {}
  const b = String(f.body || '').trim()
  if (/^#[0-9a-f]{6}$/i.test(b)) o = { color: b }
  else if (b.startsWith('{')) { try { o = JSON.parse(b) || {} } catch { o = {} } }
  let color = /^#[0-9a-f]{6}$/i.test(o.color || '') ? o.color : ''
  if (!color) {
    let h = 0
    for (const ch of String(f.id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0
    color = FOLDER_COLORS[h % FOLDER_COLORS.length]
  }
  return { color, icon: typeof o.icon === 'string' && o.icon ? o.icon.slice(0, 8) : '🗂' }
}
const SWIPE_BTN = 52 // a round glass button and its gap (Alex, 28 Oct: the coloured blocks looked odd)
const FOLDER_ICON = <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
function SwipeRow({ open, onOpen, actions, onTap, children, tint }) {
  const front = useRef(null)
  const drag = useRef(null)
  const width = actions.length * SWIPE_BTN + 6
  // the note narrows instead of sliding out, so its title stays in sight beside the buttons
  const set = (x, anim) => { const el = front.current; if (!el) return; el.style.transition = anim ? 'margin-right .22s ease' : 'none'; el.style.marginRight = x ? `${-x}px` : '' }
  useEffect(() => { set(open ? -width : 0, true) }, [open, width])
  const start = (e) => { const t = e.touches[0]; drag.current = { x0: t.clientX, y0: t.clientY, base: open ? -width : 0, dx: 0, dir: '' } }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const t = e.touches[0]
    const dx = t.clientX - d.x0, dy = t.clientY - d.y0
    if (!d.dir) { if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return; d.dir = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y' }
    if (d.dir !== 'x') return
    d.dx = dx
    set(Math.max(-width - 30, Math.min(0, d.base + dx)), false)
  }
  const end = () => {
    const d = drag.current
    drag.current = null
    if (!d || d.dir !== 'x') return
    const x = d.base + d.dx
    const keep = x < -width / 2
    set(keep ? -width : 0, true)
    onOpen(keep)
    d.moved = true
  }
  return (
    <li className="notes-swipe" onTouchStart={start} onTouchMove={move} onTouchEnd={end} onTouchCancel={end}>
      <div className="notes-swipe-acts" style={{ width }}>
        {actions.map((a) => <button key={a.label} type="button" className={`notes-swipe-btn ${a.tone}`} title={a.label} aria-label={a.label} onClick={() => { onOpen(false); a.onClick() }}>{a.icon}</button>)}
      </div>
      <div ref={front} className={`notes-card notes-swipe-front${tint ? ' tinted' : ''}`} style={tint} onClick={() => { if (open) { onOpen(false); return } onTap() }}>{children}</div>
    </li>
  )
}

/* slot: on a computer the search goes up on the tabs' row of the Office page, as Office's does (Alex, 10 Oct) */
export default function Notes({ slot = null }) {
  const toast = useToast()
  const mobile = useIsMobile()
  const [items, setItems] = useState(null) // notes and folders, null while loading
  const [err, setErr] = useState('')
  const [folder, setFolder] = useState(() => { try { return localStorage.getItem('tml_notes_folder') || ALL } catch { return ALL } })
  const [openId, setOpenId] = useState('')
  const [q, setQ] = useState('')
  // the list's look (Alex, 8 Dec: "the little colours, I don't like them; try it like photo 2"): Plain, bold names on
  // hairlines with no colour, or Colour, the folders' tints and signs as before; one round switch in the head
  const [plain, setPlain] = useState(() => { try { return localStorage.getItem('tml_notes_look') !== 'colour' } catch { return true } })
  const flipLook = () => setPlain((v) => { try { localStorage.setItem('tml_notes_look', v ? 'colour' : 'plain') } catch { /* private */ } return !v })
  const [menu, setMenu] = useState(false) // phone: the folders folded open over the notes
  const [quick, setQuick] = useState('')
  const [renaming, setRenaming] = useState(null) // { id, name }
  const [folderForm, setFolderForm] = useState(null) // { id?, name, color, icon }: a folder's settings, like a Tasks list's
  const [sharing, setSharing] = useState(null) // the note whose Share window is open
  const [swiped, setSwiped] = useState('') // phone: the note swiped open to its Share / Move / Delete
  const [moving, setMoving] = useState(null) // phone: the note whose Move window is open
  const { state, sessionId } = useStore()
  const me = useCurrentUser()
  // whose notes these are: the one signed in, also while an administrator previews someone else, since
  // the database hands this browser its own notes and those shared with it, never the previewed person's
  const myId = sessionId || me?.id || ''
  // a note is yours, or someone shared it with you: then you can write in it, while its folder, pin,
  // sharing and deleting stay with its writer (Alex, 10 Oct)
  // While an administrator views the app as a member (Alex, 10 Oct: "it still shows the admin's notes
  // in other users' Notes") the browser is still signed in as the administrator, so the database can
  // only hand back his own notes, never the member's. The preview shows, under Shared Notes, the
  // administrator's notes shared with that member, as the member sees them, read only, and nothing else.
  const preview = !!me?.viewingAs
  const viewerId = preview ? me.id : myId
  const mine = (n) => !n.userId || n.userId === viewerId
  // only your own notes and the ones shared with you by name, whatever the database sends
  const visible = (n) => (preview
    ? n.kind === 'note' && !n.deletedAt && (n.sharedWith || []).includes(viewerId)
    : !n.userId || n.userId === myId || (n.sharedWith || []).includes(myId))
  const pending = useRef(new Map()) // id -> timer, a save waiting
  const itemsRef = useRef(items)
  itemsRef.current = items

  const reload = useCallback(async () => {
    try {
      const rows = await loadNotes()
      // Recently Deleted keeps a note 30 days
      const old = rows.filter((n) => n.deletedAt && Date.now() - new Date(n.deletedAt).getTime() > 30 * DAY).map((n) => n.id)
      if (old.length) deleteNotes(old).catch(() => {})
      setItems((prev) => {
        const fresh = rows.filter((n) => !old.includes(n.id))
        // a note being typed in keeps what is on screen, not an older copy from the server
        if (!prev) return fresh
        const typing = new Set(pending.current.keys())
        return fresh.map((n) => (typing.has(n.id) ? prev.find((p) => p.id === n.id) || n : n)).concat(prev.filter((p) => typing.has(p.id) && !fresh.some((n) => n.id === p.id)))
      })
      setErr('')
    } catch (e) {
      setErr(e.message)
      setItems((p) => p || [])
    }
  }, [])
  useEffect(() => { reload() }, [reload])
  // another device may have written meanwhile
  useEffect(() => {
    const onFocus = () => { if (!pending.current.size) reload() }
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
  }, [reload])
  useEffect(() => { if (!preview) try { localStorage.setItem('tml_notes_folder', folder) } catch {} }, [folder]) // eslint-disable-line react-hooks/exhaustive-deps

  // a note with a link has its snapshot refreshed each time it is saved
  const persist = useCallback((n) => (n.userId && n.userId !== myId ? saveSharedNote(n) : saveNote(n)
    .then(() => { if (n.link && n.kind === 'note') publishNote({ note: n, state, me }).catch(() => {}) }))
    .catch((e) => toast(e.message, 'error')), [toast, state, me, myId])
  const flush = useCallback((id) => {
    const t = pending.current.get(id)
    if (!t) return
    clearTimeout(t)
    pending.current.delete(id)
    const n = itemsRef.current?.find((x) => x.id === id)
    if (n) persist(n)
  }, [persist])
  const flushAll = useCallback(() => { [...pending.current.keys()].forEach(flush) }, [flush])
  useEffect(() => {
    const out = () => flushAll()
    window.addEventListener('pagehide', out)
    return () => { window.removeEventListener('pagehide', out); flushAll() }
  }, [flushAll])

  const patch = (id, p, { soon = false } = {}) => {
    const cur = itemsRef.current?.find((n) => n.id === id)
    if (!cur) return
    const next = { ...cur, ...p, updatedAt: now() }
    itemsRef.current = itemsRef.current.map((n) => (n.id === id ? next : n))
    setItems((list) => list.map((n) => (n.id === id ? { ...n, ...p, updatedAt: next.updatedAt } : n)))
    clearTimeout(pending.current.get(id))
    if (soon) pending.current.set(id, setTimeout(() => flush(id), SAVE_AFTER))
    else { pending.current.delete(id); persist(next) }
  }

  const all = (items || []).filter(visible)
  const folders = all.filter((n) => n.kind === 'folder' && !n.deletedAt && mine(n)).sort((a, b) => a.title.localeCompare(b.title))
  const notes = all.filter((n) => n.kind === 'note' && mine(n))
  // only what someone shared with you by name: a note of theirs never shows here otherwise
  const sharedIn = all.filter((n) => n.kind === 'note' && !mine(n) && !n.deletedAt && (n.sharedWith || []).includes(viewerId))
  const authorOf = (n) => (state.users || []).find((u) => u.id === n.userId)?.name || 'A teammate'
  const live = notes.filter((n) => !n.deletedAt)
  const trash = notes.filter((n) => n.deletedAt)
  const inFolder = (f) => (f === ALL ? live : f === TRASH ? trash : f === SHARED ? sharedIn : f === NONE ? live.filter((n) => !n.folderId || !folders.some((x) => x.id === n.folderId)) : live.filter((n) => n.folderId === f))
  // the menu (Alex, 10 Oct): My Notes, Shared Notes (only notes others shared with you), Deleted, then your own folders
  const folderName = folder === ALL ? 'My Notes' : folder === TRASH ? 'Deleted' : folder === SHARED ? 'Shared Notes' : folders.find((f) => f.id === folder)?.title || 'My Notes'
  // the preview opens where the shared notes are
  useEffect(() => { if (preview) setFolder(SHARED) }, [preview])
  useEffect(() => { if (items && ![ALL, TRASH, SHARED].includes(folder) && !folders.some((f) => f.id === folder)) setFolder(ALL) }, [items]) // eslint-disable-line react-hooks/exhaustive-deps

  const shown = useMemo(() => {
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return inFolder(folder)
      .map((n) => ({ ...n, lines: noteText(n.body) }))
      .filter((n) => !words.length || words.every((w) => n.lines.join(' ').toLowerCase().includes(w)))
      .sort((a, b) => (b.updatedAt || '').localeCompare(a.updatedAt || ''))
  }, [items, folder, q]) // eslint-disable-line react-hooks/exhaustive-deps
  const groups = useMemo(() => {
    const out = []
    const add = (label, n) => { let g = out.find((x) => x.label === label); if (!g) out.push(g = { label, list: [] }); g.list.push(n) }
    shown.filter((n) => n.pinned && folder !== TRASH).forEach((n) => add('Pinned', n))
    // one list, newest first, no Today / Previous 30 Days headings (Alex, 28 Oct); pinned notes stay on top
    shown.filter((n) => !n.pinned || folder === TRASH).forEach((n) => add('', n))
    return out
  }, [shown, folder])

  const open = all.find((n) => n.id === openId && n.kind === 'note') || null
  // the note left behind: saved now, or dropped if nothing was written in it
  const leave = (id) => {
    if (!id) return
    const n = itemsRef.current?.find((x) => x.id === id)
    if (n && mine(n) && !n.deletedAt && !noteText(n.body).length) {
      clearTimeout(pending.current.get(id)); pending.current.delete(id)
      setItems((list) => list.filter((x) => x.id !== id))
      deleteNotes([id]).catch(() => {})
      return
    }
    flush(id)
  }
  const select = (id) => { if (id !== openId) leave(openId); setOpenId(id) }
  const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  // a title typed in "+ New Note…" starts the note with it; ✎ starts an empty one
  const newNote = (title = '') => {
    if (folder === TRASH) setFolder(ALL)
    const t = now()
    const body = title ? `<h1>${esc(title)}</h1><p><br></p>` : '<h1><br></h1>'
    const n = { id: uid(), userId: me?.id || '', sharedWith: [], link: false, kind: 'note', folderId: [ALL, NONE, TRASH, SHARED].includes(folder) ? '' : folder, title, body, pinned: false, createdAt: t, updatedAt: t, deletedAt: '' }
    leave(openId)
    setItems((list) => [n, ...list])
    setOpenId(n.id)
    setQ('')
    setQuick('')
    // written to the database once something is typed in it, or now when it already has a title
    if (title) persist(n)
  }
  const onBody = (id, html) => {
    const lines = noteText(html)
    patch(id, { body: html, title: lines[0] || '' }, { soon: true })
  }
  const remove = (n) => {
    if (n.deletedAt) {
      setItems((list) => list.filter((x) => x.id !== n.id))
      deleteNotes([n.id]).catch((e) => toast(e.message, 'error'))
    } else {
      clearTimeout(pending.current.get(n.id)); pending.current.delete(n.id)
      patch(n.id, { deletedAt: now(), pinned: false })
    }
    setOpenId('')
  }
  const restore = (n) => { patch(n.id, { deletedAt: '' }); toast('Note restored', 'ok') }
  const emptyTrash = () => {
    const ids = trash.map((n) => n.id)
    setItems((list) => list.filter((x) => !ids.includes(x.id)))
    deleteNotes(ids).catch((e) => toast(e.message, 'error'))
    setOpenId('')
  }
  const moveTo = (n, fid) => { patch(n.id, { folderId: fid === NONE ? '' : fid }); toast(fid === NONE ? 'Out of its folder' : `Moved to ${folders.find((f) => f.id === fid)?.title || 'folder'}`, 'ok') }
  // what the Share window changed, kept here too so the list and the note show it at once
  const shareChanged = (id, p) => {
    itemsRef.current = (itemsRef.current || []).map((n) => (n.id === id ? { ...n, ...p } : n))
    setItems((list) => list.map((n) => (n.id === id ? { ...n, ...p } : n)))
    setSharing((x) => (x && x.id === id ? { ...x, ...p } : x))
  }

  const newFolder = () => setFolderForm({ name: '', color: FOLDER_COLORS[5], icon: FOLDER_ICONS[0] })
  const saveFolder = () => {
    const form = folderForm
    const name = form.name.trim()
    if (!name) return
    const body = JSON.stringify({ color: form.color, icon: form.icon })
    if (form.id) patch(form.id, { title: name, body })
    else {
      const t = now()
      const f = { id: uid(), kind: 'folder', folderId: '', title: name, body, pinned: false, createdAt: t, updatedAt: t, deletedAt: '' }
      setItems((list) => [...list, f])
      persist(f)
      setFolder(f.id)
    }
    setFolderForm(null)
  }
  const renameFolder = () => {
    const name = renaming?.name.trim()
    if (name) patch(renaming.id, { title: name })
    setRenaming(null)
  }
  const deleteFolder = (f) => {
    const inside = live.filter((n) => n.folderId === f.id)
    if (!confirm(inside.length ? `Delete "${f.title}"? Its ${inside.length} note${inside.length === 1 ? '' : 's'} go to Recently Deleted.` : `Delete "${f.title}"?`)) return
    const t = now()
    inside.forEach((n) => patch(n.id, { deletedAt: t, pinned: false }))
    setItems((list) => list.filter((x) => x.id !== f.id))
    deleteNotes([f.id]).catch((e) => toast(e.message, 'error'))
    if (folder === f.id) setFolder(ALL)
  }

  if (items === null) return <div className="notes-app notes-loading muted">Loading notes…</div>

  const NOTES_COLOR = '#b58a1c' // the backdrop behind the notes, Notes' own amber
  const pickFolder = (f) => { leave(openId); setOpenId(''); setFolder(f); setQ(''); setMenu(false) }
  const close = () => { leave(openId); setOpenId('') }
  const folderRow = ({ id, name, count, icon = '🗂', own }) => (
    <div key={id} className={`rem-row notes-frow ${folder === id && !open ? 'on' : folder === id ? 'here' : ''}`} style={own ? { '--lc': folderLook(own).color } : undefined}>
      {renaming?.id === id ? (
        <input className="input notes-rename" autoFocus value={renaming.name} onChange={(e) => setRenaming({ id, name: e.target.value })} onBlur={renameFolder} onKeyDown={(e) => { if (e.key === 'Enter') renameFolder(); if (e.key === 'Escape') setRenaming(null) }} />
      ) : (
        <button type="button" className="rem-row-pick" onClick={() => pickFolder(id)} onDoubleClick={() => own && setRenaming({ id, name })}>
          <span className="rem-row-emoji" aria-hidden="true">{own ? folderLook(own).icon : icon}</span>
          <span className="grow">{name}</span>
          <span className="rem-count">{count || ''}</span>
        </button>
      )}
      {own && renaming?.id !== id && (
        <span className="notes-folder-acts">
          <button type="button" title="Folder settings" onClick={() => setFolderForm({ id, name, ...folderLook(own) })}>✎</button>
        </span>
      )}
    </div>
  )

  const search = (
    <div className="rem-search-wrap">
      <span className="rem-search-ico" aria-hidden="true">⌕</span>
      <input className="rem-search" type="search" placeholder="Search" value={q} onChange={(e) => { setQ(e.target.value); if (open) close(); if (e.target.value) setMenu(false) }} />
    </div>
  )
  const folderMenu = (
    <>
      <nav className="rem-smart">
        {folderRow({ id: ALL, name: 'My Notes', count: live.length, icon: '📒' })}
        {folderRow({ id: SHARED, name: 'Shared Notes', count: sharedIn.length, icon: '👥' })}
        {folderRow({ id: TRASH, name: 'Deleted', count: trash.length, icon: '🗑' })}
      </nav>
      {folders.length > 0 && <hr className="rem-rule" />}
      {folders.length > 0 && <nav className="rem-lists">{folders.map((f) => folderRow({ id: f.id, name: f.title, count: inFolder(f.id).length, own: f }))}</nav>}
      {!preview && <button type="button" className="rem-add-list" onClick={() => { setMenu(false); newFolder() }}><span>＋</span> New Folder</button>}
    </>
  )
  const foldersPane = <aside className="rem-side">{!slot && search}{folderMenu}</aside>
  // on a phone, like Tasks: Search, Folders and New Note on one line, the folders folded under it; since
  // 14 Oct round glass buttons like the Database's, a folder and a + (the "New Note…" line is left to it)
  const phoneTop = (
    <div className="rem-mtop">
      <div className="rem-mtop-bar">
        {search}
        <button type="button" className={`rem-menu-btn ${menu ? 'on' : ''}`} aria-expanded={menu} aria-label="Folders" title="Folders" onClick={() => setMenu((v) => !v)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
        </button>
        {folder !== SHARED && <button type="button" className="rem-madd" aria-label="New Note" title="New Note" onClick={() => newNote('')}>＋</button>}
      </div>
      {menu && <div className="rem-side rem-mmenu">{folderMenu}</div>}
    </div>
  )

  // the note wears a tenth of its folder's colour
  const folderOf = (n) => (n.folderId && folders.find((x) => x.id === n.folderId)) || null
  const tintOf = (n) => { const f = folderOf(n); return f ? { '--tint': folderLook(f).color } : undefined }
  const iconOf = (n) => { const f = folderOf(n); return f ? <span className="notes-card-ficon" aria-hidden="true">{folderLook(f).icon}</span> : null }
  const swipeActs = (n) => folder === TRASH
    ? [{ label: 'Restore', tone: 'move', icon: <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></svg>, onClick: () => restore(n) }, { label: 'Delete', tone: 'del', icon: LINE_ICON.trash, onClick: () => remove(n) }]
    : [{ label: 'Share', tone: 'share', icon: LINE_ICON.share, onClick: () => setSharing(n) },
      { label: 'Move', tone: 'move', icon: FOLDER_ICON, onClick: () => setMoving(n) },
      { label: 'Delete', tone: 'del', icon: LINE_ICON.trash, onClick: () => remove(n) }]
  const card = (n) => (mobile && mine(n) && !preview ? (
    <SwipeRow key={n.id} tint={tintOf(n)} open={swiped === n.id} onOpen={(on) => setSwiped(on ? n.id : '')} onTap={() => select(n.id)} actions={swipeActs(n)}>
      <div className="notes-card-main">
        <div className="notes-card-title">{iconOf(n)}{n.pinned && folder !== TRASH && <span className="notes-card-pin">📌</span>}{n.lines[0] || 'New Note'}</div>
        <div className="notes-card-sub"><b>{when(n.updatedAt)}</b> {n.lines[1] || 'No additional text'}</div>
        {folder === ALL && n.folderId && <div className="notes-card-folder">{folderLook(folderOf(n)).icon} {folderOf(n)?.title || ''}</div>}
        {(n.sharedWith?.length > 0 || n.link) && <div className="notes-card-folder">👥 {[n.sharedWith?.length ? `Shared with ${n.sharedWith.length}` : '', n.link ? 'Link' : ''].filter(Boolean).join(' · ')}</div>}
      </div>
    </SwipeRow>
  ) : (
    <li key={n.id} className={`notes-card${tintOf(n) ? ' tinted' : ''}`} style={tintOf(n)} onClick={() => select(n.id)}>
      <div className="notes-card-main">
        <div className="notes-card-title">{iconOf(n)}{n.pinned && folder !== TRASH && <span className="notes-card-pin">📌</span>}{n.lines[0] || 'New Note'}</div>
        <div className="notes-card-sub"><b>{when(n.updatedAt)}</b> {n.lines[1] || 'No additional text'}</div>
        {folder === ALL && n.folderId && <div className="notes-card-folder">{folderLook(folderOf(n)).icon} {folderOf(n)?.title || ''}</div>}
        {!mine(n) && <div className="notes-card-folder">👥 From {authorOf(n)}</div>}
        {mine(n) && (n.sharedWith?.length > 0 || n.link) && <div className="notes-card-folder">👥 {[n.sharedWith?.length ? `Shared with ${n.sharedWith.length}` : '', n.link ? 'Link' : ''].filter(Boolean).join(' · ')}</div>}
      </div>
      {mine(n) && folder !== TRASH && <button type="button" className={`notes-card-act ${n.pinned ? 'on' : ''}`} title={n.pinned ? 'Unpin' : 'Pin'} onClick={(e) => { e.stopPropagation(); patch(n.id, { pinned: !n.pinned }) }}>📌</button>}
      {mine(n) && <button type="button" className="rem-del" title={n.deletedAt ? 'Delete now' : 'Delete'} onClick={(e) => { e.stopPropagation(); remove(n) }}>×</button>}
    </li>
  ))

  const listPane = (
    <section className={`rem-main notes-main${plain ? ' notes-plain' : ''}`} style={{ '--lc': NOTES_COLOR }}>
      <div className="rem-head">
        <div className="grow">
          <h1>{q.trim() ? `Searching for "${q.trim()}"` : folderName}</h1>
          <div className="rem-head-date">{shown.length} note{shown.length === 1 ? '' : 's'}</div>
        </div>
        {folder === TRASH && trash.length > 0 && <button type="button" className="rem-head-btn" onClick={() => { if (confirm('Delete every note in Deleted for good?')) emptyTrash() }}>Empty</button>}
        <button type="button" className={`notes-look${plain ? '' : ' on'}`} onClick={flipLook} aria-pressed={!plain} title={plain ? 'Show the folders\' colours' : 'Plain list, no colours'} aria-label={plain ? 'Colour look' : 'Plain look'}>
          {plain
            ? <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8.5" cy="9" r="3" /><circle cx="15.5" cy="9" r="3" /><circle cx="12" cy="15" r="3" /></svg>
            : <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h14" /></svg>}
        </button>
      </div>
      <div className="rem-scroll">
        {!shown.length && <p className="rem-empty">{q ? 'No note matches.' : folder === TRASH ? 'Nothing deleted.' : folder === SHARED ? 'Nobody has shared a note with you.' : 'No notes yet. Press + to write one.'}</p>}
        {groups.map((g) => (
          <div key={g.label} className="rem-section">
            {g.label && <div className="notes-group-label">{g.label === 'Pinned' ? '📌 Pinned' : g.label}</div>}
            <ul className="rem-tasks">{g.list.map(card)}</ul>
          </div>
        ))}
      </div>
      {folder !== TRASH && folder !== SHARED && !preview && (
        <div className="rem-quick">
          <span className="rem-quick-plus" aria-hidden="true">＋</span>
          <input className="rem-quick-input" value={quick} onChange={(e) => setQuick(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') newNote(quick.trim()); if (e.key === 'Escape') setQuick('') }} placeholder="New Note…" />
          <button type="button" className="notes-quick-open" onClick={() => newNote(quick.trim())}>Open</button>
        </div>
      )}
    </section>
  )

  const notePane = open && (
    <section className="rem-main notes-main" style={{ '--lc': NOTES_COLOR }}>
      <div className="rem-head notes-note-head">
        <button type="button" className="rem-back" onClick={close} aria-label={`Back to ${folderName}`} title={folderName}>{mobile ? '‹' : `‹ ${folderName}`}</button>
        <span className="grow" />
        {!mine(open) ? (
          <span className="small muted notes-from">👥 From {authorOf(open)}</span>
        ) : open.deletedAt ? (
          <>
            <button type="button" className="rem-head-btn" onClick={() => restore(open)}>Restore</button>
            <button type="button" className="rem-head-btn" onClick={() => remove(open)}>Delete now</button>
          </>
        ) : (
          <>
            <select className="notes-move" value={open.folderId && folders.some((f) => f.id === open.folderId) ? open.folderId : NONE} onChange={(e) => moveTo(open, e.target.value)} title="Folder">
              <option value={NONE}>No folder</option>
              {folders.map((f) => <option key={f.id} value={f.id}>{f.title}</option>)}
            </select>
            <button type="button" className={`rem-head-btn ${open.sharedWith?.length || open.link ? 'on' : ''}`} onClick={() => setSharing(open)} title="Share with people or by a link" aria-label="Share">{LINE_ICON.share}</button>
            <button type="button" className={`rem-head-btn ${open.pinned ? 'on' : ''}`} onClick={() => patch(open.id, { pinned: !open.pinned })} title={open.pinned ? 'Unpin' : 'Pin'} aria-label={open.pinned ? 'Unpin' : 'Pin'}>{LINE_ICON.pin}</button>
            <button type="button" className="rem-head-btn" onClick={() => remove(open)} title="Delete" aria-label="Delete">{LINE_ICON.trash}</button>
          </>
        )}
      </div>
      <div className="notes-sheet">
        <div className="notes-date">{longDate(open.updatedAt)}</div>
        {!mine(open) ? (
          preview
            ? <div className="notes-readonly notes-shared" dangerouslySetInnerHTML={{ __html: cleanHtml(open.body) }} />
            : <Editor key={open.id} note={{ ...open, body: cleanHtml(open.body) }} onChange={onBody} />
        ) : open.deletedAt ? (
          <div className="notes-readonly" dangerouslySetInnerHTML={{ __html: cleanHtml(open.body) }} />
        ) : (
          <Editor key={open.id} note={open} onChange={onBody} />
        )}
      </div>
    </section>
  )

  return (
    <div className={`rem-app notes-app ${mobile ? 'm-one' : ''}`}>
      {err && <p className="notes-err">{err}</p>}
      {preview && <p className="notes-err notes-preview">Viewing as {me.viewingAs}: Shared Notes shows the notes you shared with them. Their own notes are private.</p>}
      {sharing && <ShareNote note={sharing} onClose={() => setSharing(null)} onChange={(p) => shareChanged(sharing.id, p)} />}
      {moving && (
        <Modal open title="Move to" onClose={() => setMoving(null)}>
          <div className="notes-move-list">
            {[{ id: NONE, title: 'My Notes (no folder)' }, ...folders].map((f) => (
              <button key={f.id} type="button" className={`notes-move-row ${(moving.folderId || NONE) === f.id ? 'on' : ''}`} onClick={() => { moveTo(moving, f.id); setMoving(null) }}>{f.id === NONE ? '📒' : folderLook(f).icon} {f.title || 'Folder'}</button>
            ))}
          </div>
        </Modal>
      )}
      {folderForm && (
        <Modal open title={folderForm.id ? 'Folder settings' : 'New folder'} onClose={() => setFolderForm(null)} footer={
          <>
            {folderForm.id && <Button variant="ghost" onClick={() => { const f = folders.find((x) => x.id === folderForm.id); setFolderForm(null); if (f) deleteFolder(f) }}>Delete folder</Button>}
            <span className="grow" />
            <Button variant="ghost" onClick={() => setFolderForm(null)}>Cancel</Button>
            <Button variant="primary" onClick={saveFolder} disabled={!folderForm.name.trim()}>{folderForm.id ? 'Save' : 'Add folder'}</Button>
          </>
        }>
          <div className="rem-list-form" style={{ '--lc': folderForm.color }}>
            <div className="rem-list-preview">{folderForm.icon}</div>
            <Field label="Name"><Input autoFocus value={folderForm.name} onChange={(e) => setFolderForm({ ...folderForm, name: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && saveFolder()} placeholder="Scripts" /></Field>
            <div className="rem-swatches">{FOLDER_COLORS.map((c) => <button key={c} type="button" className={folderForm.color === c ? 'on' : ''} style={{ background: c }} onClick={() => setFolderForm({ ...folderForm, color: c })} aria-label={c} />)}</div>
            <div className="rem-icons">{FOLDER_ICONS.map((i) => <button key={i} type="button" className={folderForm.icon === i ? 'on' : ''} onClick={() => setFolderForm({ ...folderForm, icon: i })}>{i}</button>)}</div>
          </div>
        </Modal>
      )}
      {slot && createPortal(<div className="toolbar db-bar notes-bar">{search}</div>, slot)}
      {/* on a phone a note opens as a card over the list, like a task's (Alex, 15 Oct): it fits the screen,
          scrolls inside, and a tap beside it or ‹ closes it */}
      {mobile ? (<>{phoneTop}{listPane}{notePane && createPortal(
        <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
          <div className="modal sheet-card note-sheet" role="dialog" aria-modal="true" aria-label={folderName}>{notePane}</div>
        </div>, document.body)}</>) : (<>{foldersPane}{open ? notePane : listPane}</>)}
    </div>
  )
}
