import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Navigate } from 'react-router-dom'
import { useIsMobile, useToast } from '../components/ui.jsx'
import { useCurrentUser } from '../lib/store.jsx'
import { supabase } from '../lib/supabase.js'
import { SUPABASE_KEY, SUPABASE_URL } from '../lib/supabaseConfig.js'
import { FOLD_CSS, foldQuotes, isForward, wireFold } from '../lib/quoteFold.js'

/*
  Mail Archive (Alex, 8 Dec 2026: "in the hub, a tab in the menu, where I search it easily and manage it"). Every
  mail RoarMail Archive took off his mail servers (Outlook, then Gmail, everything before 2026) lives in his pCloud
  as one .eml file, checked; their index is in RoarMe. Administrators only. The Edge Function mail-archive does the
  work: the index from RoarMe, the mail itself from pCloud. One top row (search, account, year, folder, with files,
  the count), the mails as soft tiles on the left, the open mail on the right (on a phone in a window). A mail opens
  in a sealed frame: no scripts, no pictures from the web until Show Images. Download keeps the .eml; Delete takes
  it out of the archive for ever (asked twice).
*/

const PAGE = 80

async function call(action, body = {}, { raw = false } = {}) {
  if (import.meta.env.VITE_LOCAL_MODE && window.__maStub) return window.__maStub(action, body) // the test build only
  const { data } = await supabase.auth.getSession()
  const token = data?.session?.access_token
  if (!token) throw new Error('Sign in again.')
  const res = await fetch(`${SUPABASE_URL}/functions/v1/mail-archive`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, ...body }),
  })
  if (raw && res.ok) return res
  const out = await res.json().catch(() => null)
  if (!res.ok || !out || out.error) throw new Error(out?.error || `The archive answered ${res.status}.`)
  return out
}

/* What was already fetched stays in memory for the visit (Alex, 24 Dec 2026: "make it a little lighter"): coming back to
   the archive, or to a folder seen before, shows at once and is asked again quietly. Any change to mails empties it.
   Two asks for the same thing at the same time are one. Nothing of this is written on the device. */
const FRESH = 5 * 60 * 1000 // the folders' and the senders' counts are not asked again for this long
const newKept = (who) => ({ who, lists: new Map(), years: null, senders: new Map(), mails: new Map(), flying: new Map(), coming: new Map(), turn: 0 })
let kept = newKept('')
const keptFor = (who) => { if (kept.who !== who) kept = newKept(who); return kept }
const hold = (map, key, value, most) => { map.delete(key); map.set(key, value); while (map.size > most) map.delete(map.keys().next().value) }
const forget = () => { kept = { ...newKept(kept.who), mails: kept.mails, coming: kept.coming } } // the mails themselves never change
function ask(action, body = {}, flying = kept.flying) {
  const key = `${action} ${JSON.stringify(body)}`
  if (!flying.has(key)) {
    const p = call(action, body).finally(() => { if (flying.get(key) === p) flying.delete(key) })
    flying.set(key, p)
  }
  return flying.get(key)
}
const START = { q: '', year: '', files: false, oldest: false, unread: false, starred: false, threads: false, promos: '', day: '', sort: 'date', from: '', field: 'all', exact: false, since: '', until: '', minSize: 0 }
const listAsk = (f, email, folder) => ({ ...f, email, folder, offset: 0, limit: PAGE })
/* a mail, once: the one the pointer rests on, or the next one of the list, is on its way before it is opened */
const LIGHT = 2e6 // a heavier mail is fetched only when it is opened
function mailOf(fileid) {
  const { mails, coming } = kept // a mark or a delete leaves these alone
  if (mails.has(fileid)) return Promise.resolve(mails.get(fileid))
  return ask('get', { fileid }, coming).then((m) => { hold(mails, fileid, m, 20); return m })
}
/* the same for a list: a folder, a year or a sender under the pointer */
function listAhead(body) {
  const key = JSON.stringify(body)
  const k = kept, turn = k.turn
  if (k.lists.has(key)) return
  ask('list', body).then((out) => { if (kept === k && k.turn === turn && !k.lists.has(key)) hold(k.lists, key, { rows: out.rows, total: out.total || 0 }, 24) }).catch(() => {})
}
let resting = 0
const rest = (fn) => { clearTimeout(resting); resting = setTimeout(fn, 90) }
const unrest = () => clearTimeout(resting)
const USED = 'tml-ma-used'
/* the first list fetched before the page is opened, once the hub is idle (Layout.jsx), only on a computer that uses it */
export function warmArchive(who) {
  const k = keptFor(who)
  const first = listAsk(START, '', '')
  if (!k.lists.size) ask('list', first).then((out) => { if (kept === k && !k.lists.size) hold(k.lists, JSON.stringify(first), { rows: out.rows, total: out.total || 0 }, 12) }).catch(() => {})
  if (!k.years) ask('years').then((y) => { if (kept === k && !k.years) k.years = { list: y.years || [], at: Date.now() } }).catch(() => {})
}

const short = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}
const long = (iso) => (iso ? new Date(iso).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '')
const size = (n) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)
const folderName = (f) => String(f || '').split('/').pop()
const who = (a) => (a ? a.name || a.address : '')
const saveBlob = (blob, name) => {
  const u = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(u), 4000)
}
/* each account its colour and sign (Alex, 8 Dec: "the Gmail ones must stand apart from the Outlook ones") */
const kindOf = (email) => {
  const d = String(email || '').split('@')[1]?.toLowerCase() || ''
  if (/gmail|googlemail/.test(d)) return { sign: 'G', name: 'Gmail', color: '#ea4335', c2: '#fbbc04' }
  if (/outlook|hotmail|live\.|msn\./.test(d)) return { sign: 'O', name: 'Outlook', color: '#0f6cbd', c2: '#28a8ea' }
  if (/icloud|me\.com|mac\.com/.test(d)) return { sign: 'i', name: 'iCloud', color: '#3b82f6', c2: '#93c5fd' }
  return { sign: (d[0] || '@').toUpperCase(), name: d.split('.')[0] || d, color: '#8b5cf6', c2: '#c4b5fd' }
}
const Sign = ({ email, big }) => { const k = kindOf(email); return <span className={`ma-sign ${big ? 'big' : ''}`} style={{ '--k1': k.color, '--k2': k.c2 }}>{k.sign}</span> }
const hue = (s) => { let h = 0; for (const c of String(s || '')) h = (h * 31 + c.charCodeAt(0)) % 360; return h }
const initials = (s) => String(s || '?').replace(/[<>"]/g, '').split(/[\s@._-]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?'
const Face = ({ name, big }) => <span className={`ma-face ${big ? 'big' : ''}`} style={{ '--h': hue(name) }}>{initials(name)}</span>
const leafName = (p) => { const n = String(p || '').split('/').pop(); return n === '[Gmail]' ? 'Gmail' : n }
function treeOf(counts) {
  const accts = new Map()
  for (const c of counts) {
    let m = accts.get(c.email)
    if (!m) accts.set(c.email, (m = new Map()))
    const parts = c.folder.split('/')
    for (let i = 1; i <= parts.length; i++) {
      const path = parts.slice(0, i).join('/')
      if (!m.has(path)) m.set(path, { key: `${c.email}|${path}`, email: c.email, path, name: leafName(path), own: 0, all: 0, kids: [] })
      m.get(path).all += Number(c.n)
    }
    m.get(c.folder).own += Number(c.n)
  }
  const rank = (p) => { const l = p.toLowerCase(); return /^inbox$/.test(l) ? 0 : /all mail/.test(l) ? 1 : /sent/.test(l) ? 2 : /draft/.test(l) ? 3 : /archive/.test(l) ? 4 : /junk|spam/.test(l) ? 8 : /trash|deleted/.test(l) ? 9 : 5 }
  const out = []
  for (const [email, m] of accts) {
    const top = []
    for (const n of m.values()) { const i = n.path.lastIndexOf('/'); const par = i > 0 ? m.get(n.path.slice(0, i)) : null; (par ? par.kids : top).push(n) }
    const order = (l) => { l.sort((a, b) => rank(a.path) - rank(b.path) || a.name.localeCompare(b.name)); l.forEach((x) => order(x.kids)) }
    order(top)
    out.push({ email, total: top.reduce((s, n) => s + n.all, 0), nodes: top })
  }
  return out
}
function Tree({ nodes, at, open, onPick, onFold, onRest, drop, depth = 0 }) {
  return nodes.map((n) => (
    <div key={n.key}>
      <div
        className={`rem-row ma-node ${at === n.key ? 'on' : ''} ${drop?.over === n.key ? 'drop' : ''}`}
        style={{ paddingLeft: 12 + depth * 16 }}
        onDragOver={(e) => { if (drop?.can(n)) { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; drop.hover(n.key) } }}
        onDragLeave={() => drop?.hover('')}
        onDrop={(e) => { e.preventDefault(); drop?.hover(''); if (drop?.can(n)) drop.put(n) }}
      >
        {n.kids.length ? <button type="button" className={`ma-chev ${open.has(n.key) ? 'open' : ''}`} aria-label={n.name} onClick={() => onFold(n.key)}>›</button> : <span className="ma-chev" />}
        <button type="button" className="rem-row-pick" onClick={() => onPick(n.key)} onMouseEnter={() => onRest(n.key)} onMouseLeave={unrest}>
          <span className="grow">{n.name}</span><span className="rem-count">{(open.has(n.key) || !n.kids.length ? n.own : n.all).toLocaleString('en-GB')}</span>
        </button>
      </div>
      {n.kids.length > 0 && open.has(n.key) && <Tree nodes={n.kids} at={at} open={open} onPick={onPick} onFold={onFold} onRest={onRest} drop={drop} depth={depth + 1} />}
    </div>
  ))
}

/* the columns' widths, dragged by the grips between them (Alex, 12 Dec 2026: "draggable, done right, smooth");
   kept in localStorage, a double click puts one back */
const PANE_START = { w1: 290, w2: 400 }
const readPanes = () => { try { return { ...PANE_START, ...JSON.parse(localStorage.getItem('tml-ma-panes') || '{}') } } catch { return { ...PANE_START } } }
function usePanes(ref) {
  const [w, setW] = useState(readPanes)
  const live = useRef(w)
  const drag = useCallback((which) => (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const el = ref.current
    if (!el) return
    const x0 = e.clientX
    const start = { ...live.current }
    const box = el.getBoundingClientRect().width
    let raf = 0
    let next = start
    el.classList.add('ma-dragging')
    const move = (ev) => {
      const dx = ev.clientX - x0
      if (which === 'w1') next = { ...start, w1: Math.round(Math.min(Math.max(start.w1 + dx, 200), Math.min(460, box - 520))) }
      else next = { ...start, w2: Math.round(Math.min(Math.max(start.w2 + dx, 280), box - start.w1 - 340)) }
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty('--ma-w1', `${next.w1}px`); el.style.setProperty('--ma-w2', `${next.w2}px`) })
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      cancelAnimationFrame(raf)
      el.classList.remove('ma-dragging')
      live.current = next
      setW(next)
      try { localStorage.setItem('tml-ma-panes', JSON.stringify(next)) } catch { /* private window */ }
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
  }, [ref])
  const reset = useCallback((which) => () => {
    const next = { ...live.current, [which]: PANE_START[which] }
    live.current = next
    setW(next)
    try { localStorage.setItem('tml-ma-panes', JSON.stringify(next)) } catch { /* private window */ }
  }, [])
  return { w, drag, reset }
}
/* which accounts and sections of the side are folded (kept) */
const readShut = () => { try { return new Set(JSON.parse(localStorage.getItem('tml-ma-shut') || '[]')) } catch { return new Set() } }
const CHEV = <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
/* every folder of one account, in the tree's order, for Move to */
const flatOf = (nodes, depth = 0, out = []) => { for (const n of nodes) { out.push({ path: n.path, name: n.name, depth }); flatOf(n.kids, depth + 1, out) } return out }
const where = (r) => r.vfolder || r.folder
const ALL_I = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
const escapeHtml = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

/* the mail in a sandboxed frame: no scripts; pictures from the web only once asked for */
function MailFrame({ mail, images }) {
  const ref = useRef(null)
  const [h, setH] = useState(200)
  const doc = useMemo(() => {
    let body = mail.html || `<pre class="plain" style="white-space:pre-wrap;font:14px/1.5 -apple-system,system-ui,sans-serif;margin:0">${escapeHtml(mail.text)}</pre>`
    // the earlier conversation inside a reply folds under a ••• pill (Alex, 8 Dec 2026); a forward stays whole
    if (!isForward(mail.subject)) {
      const d = new DOMParser().parseFromString(body, 'text/html')
      if (foldQuotes(d)) body = d.body.innerHTML
    }
    const csp = `default-src 'none'; style-src 'unsafe-inline' ${images ? 'https: http:' : ''}; img-src data: ${images ? 'https: http:' : ''}; font-src data: ${images ? 'https:' : ''};`
    return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}"><base target="_blank"><style>html,body{margin:0;background:#fff;color:#111}body{padding:18px 20px;font:14px/1.5 -apple-system,system-ui,sans-serif;overflow-wrap:anywhere}img{max-width:100%;height:auto}blockquote{margin:0 0 0 4px;padding-left:12px;border-left:3px solid #ddd;color:#555}${FOLD_CSS}</style></head><body>${body}</body></html>`
  }, [mail, images])
  const fit = () => {
    try { const d = ref.current?.contentDocument; if (d) setH(Math.max(200, d.documentElement.scrollHeight + 4)) } catch { /* sealed */ }
  }
  const loaded = () => {
    fit()
    try { const d = ref.current?.contentDocument; if (d) wireFold(d, () => { setH(200); requestAnimationFrame(fit) }) } catch { /* sealed */ }
  }
  return <iframe ref={ref} className="ma-frame" title="Mail" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" srcDoc={doc} style={{ height: h }} onLoad={loaded} />
}

function Reader({ row, onGone, onClose, onMark, onMove }) {
  const toast = useToast()
  const [mail, setMail] = useState(null)
  const [err, setErr] = useState('')
  const [images, setImages] = useState(false)
  const [sure, setSure] = useState(0)
  useEffect(() => {
    let live = true
    const had = kept.mails.get(row.pc_fileid)
    setMail(had || null); setErr(''); setImages(false); setSure(0)
    if (had) return undefined
    mailOf(row.pc_fileid).then((m) => live && setMail(m)).catch((e) => live && setErr(e.message))
    return () => { live = false }
  }, [row.pc_fileid])
  const [pdf, setPdf] = useState(null) // { url, name, blob }
  useEffect(() => { if (!pdf) return undefined; const k = (e) => { if (e.key === 'Escape') setPdf(null) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [pdf])
  useEffect(() => () => { if (pdf) URL.revokeObjectURL(pdf.url) }, [pdf])
  const file = async (f) => {
    const isPdf = /\.pdf$/i.test(f.name || '')
    if (isPdf) setPdf({ url: '', name: f.name, blob: null })
    try {
      const r = await call('file', { fileid: row.pc_fileid, i: f.i }, { raw: true })
      const name = decodeURIComponent(r.headers.get('x-name') || f.name)
      const got = await r.blob()
      // a PDF opens here in a window with Download (Alex, 12 Dec 2026); anything else downloads as before
      if (isPdf) { const blob = new Blob([got], { type: 'application/pdf' }); setPdf({ url: URL.createObjectURL(blob), name, blob }) } else saveBlob(got, name)
    } catch (e) { setPdf(null); toast(e.message, 'error') }
  }
  const eml = async () => {
    try {
      const r = await call('eml', { fileid: row.pc_fileid }, { raw: true })
      saveBlob(await r.blob(), `${(row.subject || 'mail').replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 80)}.eml`)
    } catch (e) { toast(e.message, 'error') }
  }
  const remove = async () => {
    if (sure < 2) { setSure(sure + 1); return }
    try { await call('remove', { id: row.id }); toast('Deleted from the archive.', 'ok'); onGone(row.id) } catch (e) { toast(e.message, 'error') }
  }
  const write = (kind) => {
    const from = mail?.from?.address || row.from_addr || ''
    const subj = mail?.subject || row.subject || ''
    const bare = subj.replace(/^\s*((re|fwd?|σχετ|πρθ)\s*:\s*)+/i, '')
    const text = (mail?.text || (mail?.html ? new DOMParser().parseFromString(mail.html, 'text/html').body.innerText : '') || '').trim().slice(0, 1500)
    const when = long(mail?.date || row.sent_at)
    const own = (row.email || '').toLowerCase()
    let to = '', cc = '', subject, body
    if (kind === 'fwd') {
      subject = `Fwd: ${bare}`
      body = `\n\n---------- Forwarded message ----------\nFrom: ${who(mail?.from) || from} <${from}>\nDate: ${when}\nSubject: ${subj}\n\n${text}`
    } else {
      to = from
      if (kind === 'all') cc = [...(mail?.to || []), ...(mail?.cc || [])].map((a) => a.address).filter((a) => a && a.toLowerCase() !== own && a.toLowerCase() !== from.toLowerCase()).join(',')
      subject = `Re: ${bare}`
      body = `\n\nOn ${when}, ${who(mail?.from) || from} wrote:\n${text.split('\n').map((l) => `> ${l}`).join('\n')}`
    }
    const q = [['subject', subject], ['body', body], ...(cc ? [['cc', cc]] : [])].map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&')
    window.location.href = `mailto:${encodeURIComponent(to).replace(/%40/g, '@')}?${q}`
  }
  const outside = mail?.html && /<img[^>]+src=["']?https?:/i.test(mail.html)
  const k = kindOf(row.email)
  const sender = who(mail?.from) || row.from_name || row.from_addr
  return (
    <article className="ma-read" style={{ '--k1': k.color, '--k2': k.c2 }}>
      <div className="ma-read-bar">
        {onClose && <button type="button" className="ma-x" aria-label="Close" title="Close" onClick={onClose}>×</button>}
        <span className="ma-where"><Sign email={row.email} /> {k.name} · {folderName(where(row))}</span>
        <span className="grow" />
        {outside && !images && <button type="button" className="rem-head-btn ma-btn" onClick={() => setImages(true)}>Show images</button>}
        {onMark && <button type="button" className={`ma-ibtn ${row.flagged ? 'on star' : ''}`} title={row.flagged ? 'Remove star' : 'Star'} aria-label={row.flagged ? 'Remove star' : 'Star'} onClick={() => onMark([row.id], { flagged: !row.flagged })}>{FI.star}</button>}
        {onMark && <button type="button" className="ma-ibtn" title="Mark as unread" aria-label="Mark as unread" onClick={() => onMark([row.id], { seen: false })}>{FI.unread}</button>}
        {onMove && <button type="button" className="ma-ibtn" title="Move to…" aria-label="Move to…" onClick={(e) => onMove([row.id], e.currentTarget.getBoundingClientRect())}>{FI.move}</button>}
        <button type="button" className="rem-head-btn ma-btn" onClick={eml}>⤓ Download</button>
      </div>
      <h2>{mail?.subject || row.subject || 'No subject'}</h2>
      <div className="ma-from-card">
        <Face name={sender} big />
        <div className="grow ma-from-txt">
          <b>{sender}</b>
          <span className="muted">{mail?.from?.address || row.from_addr}</span>
          {mail?.to?.length > 0 && <span className="muted">to {mail.to.map(who).join(', ')}{mail?.cc?.length ? ` · cc ${mail.cc.map(who).join(', ')}` : ''}</span>}
        </div>
        <span className="muted ma-when">{long(mail?.date || row.sent_at)}</span>
      </div>
      {/* the mail's own actions on the line under its head, as Apple's Mail (Alex, 8 Dec 2026). The archive sends
          nothing itself: Reply and Forward open the computer's mail app with the mail filled in */}
      <div className="ma-mid">
        <div className="ma-mid-tools">
          <button type="button" className={sure ? 'danger' : ''} title={sure === 0 ? 'Delete' : sure === 1 ? 'Delete for ever?' : 'Yes, delete it'} aria-label="Delete" onClick={remove} onBlur={() => setSure(0)}>
            {FI.trash}{sure > 0 && <span>{sure === 1 ? 'Delete for ever?' : 'Yes, delete it'}</span>}
          </button>
          <button type="button" title="Reply" aria-label="Reply" onClick={() => write('reply')}>{FI.reply}</button>
          <button type="button" title="Reply all" aria-label="Reply all" onClick={() => write('all')}>{FI.replyAll}</button>
          <button type="button" title="Forward" aria-label="Forward" onClick={() => write('fwd')}>{FI.fwd}</button>
        </div>
      </div>
      {mail?.files?.length > 0 && (
        <div className="ma-files">{mail.files.map((f) => (
          <button key={f.i} type="button" className="ma-file" onClick={() => file(f)} title="Download">
            <span className="ma-file-ico" aria-hidden="true">{(f.name.split('.').pop() || '').slice(0, 4).toUpperCase()}</span>
            <span className="ma-file-txt"><span className="ma-file-name">{f.name}</span><span className="muted">{size(f.size)}</span></span>
          </button>
        ))}</div>
      )}
      {err && <p className="ma-err">{err}</p>}
      {!mail && !err && <div className="ma-skel"><i /><i /><i /><i /></div>}
      {mail && <MailFrame mail={mail} images={images} />}
      {pdf && createPortal(
        <div className="ma-pdf-back" onClick={(e) => { if (e.target === e.currentTarget) setPdf(null) }}>
          <div className="ma-pdf" role="dialog" aria-label={pdf.name}>
            <div className="ma-pdf-bar">
              <span className="ma-file-ico" aria-hidden="true">PDF</span>
              <b className="ma-pdf-name">{pdf.name}</b>
              <button type="button" className="ma-pdf-dl" disabled={!pdf.blob} onClick={() => saveBlob(pdf.blob, pdf.name)}>{FI.down} Download</button>
              <button type="button" className="ma-pdf-x" aria-label="Close" title="Close" onClick={() => setPdf(null)}>×</button>
            </div>
            {pdf.url ? <iframe className="ma-pdf-frame" title={pdf.name} src={pdf.url} /> : <div className="ma-pdf-wait"><span className="ma-pdf-spin" />Opening…</div>}
          </div>
        </div>, document.body)}
    </article>
  )
}

/* RoarMail's filter bar (Alex, 8 Dec: "the filters we have in RoarMail, in the Mail Archive too"): one capsule of
   round signs, the chosen ones lit; the funnel, the sort and the day open a small menu under them */
const sv = (d) => <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
const FI = {
  unread: sv(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></>),
  star: sv(<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />),
  clip: sv(<path d="m20 11.5-8.3 8.3a5 5 0 0 1-7.1-7.1l8.6-8.6a3.4 3.4 0 0 1 4.8 4.8l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9" />),
  threads: sv(<path d="M5 5h14v10H10l-4 4v-4H5z" />),
  funnel: sv(<path d="M4 5h16l-6.2 7.4V19l-3.6-1.8v-4.8z" />),
  day: sv(<><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>),
  sort: sv(<path d="M7 5v14M4 16l3 3 3-3M14 7h6M14 12h4.5M14 17h3" />),
  person: sv(<><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r=".6" fill="currentColor" /></>),
  select: sv(<path d="m5 12.5 4.5 4.5L19 7.5" />),
  move: sv(<><path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2.2h7a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><path d="M10 13.5h6M13.5 11l2.5 2.5-2.5 2.5" /></>),
  read: sv(<><path d="M3.5 9.5 12 4l8.5 5.5V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z" /><path d="m3.5 9.5 8.5 5.5 8.5-5.5" /></>),
  trash: sv(<><path d="M4.5 7h15M10 7V4.8h4V7M6.5 7l.9 12a2 2 0 0 0 2 1.9h5.2a2 2 0 0 0 2-1.9l.9-12" /></>),
  down: sv(<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />),
  field: sv(<><circle cx="10.5" cy="10.5" r="6" /><path d="m15 15 5 5M8 10.5h5" /></>),
  exact: sv(<path d="M4 17 7.5 7l3.5 10M5.3 13.5h4.4M14 9.5h3.2a2 2 0 0 1 0 4H14V8h2.8a1.8 1.8 0 0 1 0 3.6M14 13.5h3.5a2 2 0 0 1 0 4H14z" />),
  size: sv(<><path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20z" /><path d="M14 3.5V8h4M12 11v6M9.5 14.5 12 17l2.5-2.5" /></>),
  promo: sv(<><path d="M4 10v4h3l6 4V6L7 10z" /><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11" /></>),
  open: sv(<><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></>),
  down: sv(<><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" /></>),
  reply: sv(<path d="M10 7 5 12l5 5M5.5 12H14a5 5 0 0 1 5 5v1" />),
  replyAll: sv(<><path d="M12 7 7 12l5 5M7.5 12H15a4.5 4.5 0 0 1 4.5 4.5V18" /><path d="M7.5 7l-5 5 5 5" /></>),
  fwd: sv(<path d="m14 7 5 5-5 5M18.5 12H10a5 5 0 0 0-5 5v1" />),
}
const FIELDS = [['all', 'Search everything'], ['subject', 'Subject only'], ['from', 'Sender only'], ['to', 'Recipients only']]
const SORTS = [['date', 'Date'], ['sender', 'Sender'], ['subject', 'Subject'], ['size', 'Size']]
function FilterBar({ f, set, pickOn, setPickOn, selOn, setSelOn, openRow, onSender }) {
  const [menu, setMenu] = useState('')
  const btn = (key, icon, title, on, onClick, badge) => (
    <button key={key} type="button" className={`ma-fb-btn ${on ? 'on' : ''}`} title={title} aria-label={title} aria-pressed={!!on} onClick={onClick}>
      {icon}{badge ? <span className="ma-fb-badge">{badge}</span> : null}
    </button>
  )
  return (
    <div className="ma-fb">
      {btn('unread', FI.unread, 'Unread only', f.unread, () => set({ unread: !f.unread }))}
      {btn('star', FI.star, 'Starred only', f.starred, () => set({ starred: !f.starred }))}
      {btn('clip', FI.clip, 'With attachments only', f.files, () => set({ files: !f.files }))}
      {btn('threads', FI.threads, 'Conversations only (with replies)', f.threads, () => set({ threads: !f.threads }))}
      <span className="ma-fb-sep" />
      {btn('field', FI.field, `Search in: ${FIELDS.find(([k]) => k === (f.field || 'all'))[1]}`, menu === 'field' || (f.field && f.field !== 'all'), () => setMenu(menu === 'field' ? '' : 'field'))}
      {btn('exact', FI.exact, f.exact ? 'Exact spelling (on)' : 'Exact spelling (off: Greek, Greeklish and no accents all match)', f.exact, () => set({ exact: !f.exact }))}
      {btn('day', FI.day, f.day ? `Mail from ${f.day}` : f.since || f.until ? `Mail ${f.since || '…'} to ${f.until || '…'}` : 'Dates', menu === 'day' || !!f.day || !!f.since || !!f.until, () => setMenu(menu === 'day' ? '' : 'day'))}
      {btn('size', FI.size, f.minSize ? `Larger than ${f.minSize / 1e6} MB` : 'Size', menu === 'size' || !!f.minSize, () => setMenu(menu === 'size' ? '' : 'size'))}
      {btn('promo', FI.promo, f.promos === 'only' ? 'Promotions only' : f.promos === 'hide' ? 'Promotions hidden' : 'Promotions', menu === 'promo' || !!f.promos, () => setMenu(menu === 'promo' ? '' : 'promo'))}
      {btn('sort', FI.sort, 'Sort', menu === 'sort' || (f.sort && f.sort !== 'date') || f.oldest, () => setMenu(menu === 'sort' ? '' : 'sort'))}
      <span className="ma-fb-sep" />
      {/* with a mail open, its sender at once (Alex, 12 Dec 2026: "the filter does not work here"); else pick one */}
      {btn('person', FI.person, f.from ? 'Back to the list' : openRow ? `All mail with ${openRow.from_name || openRow.from_addr}` : 'Pick a message: shows all mail with its sender', pickOn || !!f.from, () => { if (f.from) { set({ from: '' }); setPickOn(false) } else if (openRow?.from_addr && !pickOn) onSender(openRow); else setPickOn(!pickOn) })}
      {btn('select', FI.select, 'Select', selOn, () => setSelOn(!selOn))}
      {menu && <div className="ma-fb-veil" onClick={() => setMenu('')} />}
      {menu === 'field' && (
        <div className="ma-fb-menu">
          {FIELDS.map(([k, l]) => <button key={k} type="button" className={(f.field || 'all') === k ? 'on' : ''} onClick={() => { set({ field: k }); setMenu('') }}>{l}</button>)}
        </div>
      )}
      {menu === 'day' && (
        <div className="ma-fb-menu ma-fb-dates">
          <label><small>One day</small><input type="date" value={f.day || ''} onChange={(e) => set({ day: e.target.value, since: '', until: '' })} /></label>
          <hr />
          <div className="ma-fb-two">
            <label><small>From</small><input type="date" value={f.since || ''} max={f.until || undefined} onChange={(e) => set({ since: e.target.value, day: '' })} /></label>
            <label><small>To</small><input type="date" value={f.until || ''} min={f.since || undefined} onChange={(e) => set({ until: e.target.value, day: '' })} /></label>
          </div>
          {[['7', 'Last week'], ['30', 'Last month'], ['365', 'Last year']].map(([d, l]) => {
            const since = new Date(Date.now() - Number(d) * 864e5).toISOString().slice(0, 10)
            return <button key={d} type="button" className={f.since === since && !f.until ? 'on' : ''} onClick={() => { set({ since, until: '', day: '' }); setMenu('') }}>{l}</button>
          })}
          {(f.day || f.since || f.until) && <><hr /><button type="button" onClick={() => { set({ day: '', since: '', until: '' }); setMenu('') }}>Any date</button></>}
        </div>
      )}
      {menu === 'size' && (
        <div className="ma-fb-menu">
          {[[0, 'Any size'], [1e6, 'Larger than 1 MB'], [5e6, 'Larger than 5 MB'], [10e6, 'Larger than 10 MB'], [25e6, 'Larger than 25 MB']].map(([v, l]) => (
            <button key={v} type="button" className={(Number(f.minSize) || 0) === v ? 'on' : ''} onClick={() => { set({ minSize: v }); setMenu('') }}>{l}</button>
          ))}
        </div>
      )}
      {menu === 'promo' && (
        <div className="ma-fb-menu">
          {[['', 'Show promotions'], ['only', 'Promotions only (newsletters and no-reply)'], ['hide', 'Hide promotions']].map(([k, l]) => (
            <button key={k} type="button" className={(f.promos || '') === k ? 'on' : ''} onClick={() => { set({ promos: k }); setMenu('') }}>{l}</button>
          ))}
        </div>
      )}
      {menu === 'sort' && (
        <div className="ma-fb-menu">
          {SORTS.map(([k, l]) => <button key={k} type="button" className={(f.sort || 'date') === k ? 'on' : ''} onClick={() => set({ sort: k })}>{l}</button>)}
          <hr />
          <button type="button" className={!f.oldest ? 'on' : ''} onClick={() => set({ oldest: false })}>Descending</button>
          <button type="button" className={f.oldest ? 'on' : ''} onClick={() => set({ oldest: true })}>Ascending</button>
        </div>
      )}
    </div>
  )
}

/* Move to: every folder of the account, a new one by name; laid at a point on the screen (a button, a right click) */
function MovePick({ at, folders, here, onPick, onClose }) {
  const [name, setName] = useState('')
  const [adding, setAdding] = useState(false)
  const x = Math.min(at.x, window.innerWidth - 270), y = Math.min(at.y, window.innerHeight - 360)
  return (
    <>
      <div className="ma-fb-veil" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose() }} />
      <div className="ma-fb-menu ma-pop" style={{ left: Math.max(8, x), top: Math.max(8, y) }} role="menu">
        <div className="ma-pop-title">Move to</div>
        <div className="ma-pop-list">
          {folders.map((fo) => (
            <button key={fo.path} type="button" disabled={fo.path === here} style={{ paddingLeft: 12 + fo.depth * 14 }} onClick={() => onPick(fo.path)}>
              {FI.move}<span className="grow">{fo.name}</span>
            </button>
          ))}
        </div>
        <hr />
        {adding ? (
          <form className="ma-pop-new" onSubmit={(e) => { e.preventDefault(); const n = name.trim().replace(/^\/+|\/+$/g, ''); if (n) onPick(n) }}>
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="Folder name" aria-label="New folder name" onKeyDown={(e) => { if (e.key === 'Escape') onClose() }} />
            <button type="submit" className="ma-pop-go" disabled={!name.trim()}>Move</button>
          </form>
        ) : <button type="button" onClick={() => setAdding(true)}>＋ New folder…</button>}
      </div>
    </>
  )
}

/* a right click on a mail (Alex, 8 Dec: "everything RoarMail has for managing mail") */
function RowMenu({ at, many, row, allSeen, allFlagged, onAct, onClose }) {
  const x = Math.min(at.x, window.innerWidth - 250), y = Math.min(at.y, window.innerHeight - 330)
  const item = (key, icon, label, danger) => <button key={key} type="button" className={danger ? 'danger' : ''} onClick={() => onAct(key)}>{icon}<span className="grow">{label}</span></button>
  return (
    <>
      <div className="ma-fb-veil" onClick={onClose} onContextMenu={(e) => { e.preventDefault(); onClose() }} />
      <div className="ma-fb-menu ma-pop" style={{ left: Math.max(8, x), top: Math.max(8, y) }} role="menu">
        {many > 1 && <div className="ma-pop-title">{many} mails</div>}
        {many === 1 && item('open', FI.open, 'Open')}
        {item(allSeen ? 'unread' : 'read', allSeen ? FI.unread : FI.read, allSeen ? 'Mark as unread' : 'Mark as read')}
        {item(allFlagged ? 'unstar' : 'star', FI.star, allFlagged ? 'Remove star' : 'Star')}
        {many === 1 && item('sender', FI.person, `All mail from ${row.from_name || row.from_addr || 'this sender'}`)}
        <hr />
        {item('move', FI.move, 'Move to…')}
        {many === 1 && item('download', FI.down, 'Download')}
        <hr />
        {item('delete', FI.trash, many > 1 ? `Delete ${many}` : 'Delete', true)}
      </div>
    </>
  )
}

/* A mail on a phone, the whole page (Alex, 8 Dec: "it opens on the whole page, navigation everywhere with buttons and
   swipes"): back, "3 of 40", previous and next at the top; a slide from the left edge goes back, a slide left is the
   next mail, a slide right the previous one (from the first one, back). The slides are heard on the mail itself too,
   inside its frame. */
function FullRead({ rows, open, setOpen, onGone, onMark, onMove }) {
  const i = rows.findIndex((r) => r.id === open.id)
  const [dir, setDir] = useState('in')
  const [leaving, setLeaving] = useState(false)
  const box = useRef(null)
  const go = (d) => {
    const j = i + d
    if (j < 0 || j >= rows.length) { if (d < 0) back(); return }
    setDir(d > 0 ? 'next' : 'prev'); setOpen(rows[j])
  }
  const back = () => { setLeaving(true); setTimeout(() => setOpen(null), 230) }
  const goRef = useRef(go); goRef.current = go
  const backRef = useRef(back); backRef.current = back
  useEffect(() => {
    let t0 = null
    const start = (e, off) => { const p = e.touches[0]; t0 = { x: p.clientX + off, y: p.clientY, at: Date.now() } }
    const end = (e, off) => {
      if (!t0) return
      const p = e.changedTouches[0]; const dx = p.clientX + off - t0.x; const dy = p.clientY - t0.y
      const edge = t0.x < 32; const quick = Date.now() - t0.at < 600
      t0 = null
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4 || !quick && Math.abs(dx) < 110) return
      if (dx > 0 && edge) backRef.current()
      else goRef.current(dx < 0 ? 1 : -1)
    }
    const el = box.current
    const s0 = (e) => start(e, 0), e0 = (e) => end(e, 0)
    el?.addEventListener('touchstart', s0, { passive: true }); el?.addEventListener('touchend', e0, { passive: true })
    // the mail's own frame swallows its touches: listen inside it too
    const wired = new WeakSet()
    const wire = () => {
      const fr = el?.querySelector('iframe.ma-frame'); const d = fr?.contentDocument
      if (!d || wired.has(d)) return
      wired.add(d)
      const off = () => fr.getBoundingClientRect().left
      d.addEventListener('touchstart', (e) => start(e, off()), { passive: true })
      d.addEventListener('touchend', (e) => end(e, off()), { passive: true })
    }
    const tick = setInterval(wire, 400)
    return () => { clearInterval(tick); el?.removeEventListener('touchstart', s0); el?.removeEventListener('touchend', e0) }
  }, [])
  useEffect(() => { box.current?.scrollTo?.({ top: 0 }) }, [open.id])
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  const chev = (d) => <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
  return createPortal(
    <div className={`ma-full${leaving ? ' out' : ''}`} ref={box}>
      <div className="ma-full-bar">
        <button type="button" className="ma-full-btn" onClick={back} aria-label="Back to the results" title="Back">{chev('m14.5 5.5-6.5 6.5 6.5 6.5')}</button>
        <span className="ma-full-n">{i + 1} of {rows.length}</span>
        <button type="button" className="ma-full-btn" disabled={i <= 0} onClick={() => go(-1)} aria-label="Previous mail" title="Previous">{chev('m6 14.5 6-6 6 6')}</button>
        <button type="button" className="ma-full-btn" disabled={i >= rows.length - 1} onClick={() => go(1)} aria-label="Next mail" title="Next">{chev('m6 9.5 6 6 6-6')}</button>
      </div>
      <div key={open.id} className={`ma-full-body ${dir}`}>
        <Reader row={open} onGone={(id) => { onGone(id); setOpen(rows[i + 1] || rows[i - 1] || null) }} onMark={onMark} onMove={onMove} />
      </div>
    </div>, document.body)
}

/* one mail of the list: drawn again only when something of its own changes, not with every press on the page.
   `act` never changes; it calls the page's newest functions */
const Row = memo(function Row({ r, open, picked, selecting, mobile, act }) {
  const k = kindOf(r.email)
  const name = r.from_name || r.from_addr || 'Unknown'
  return (
    <li
      data-ma={r.id}
      className={`rem-task ma-row ${open ? 'on' : ''} ${selecting ? 'selecting' : ''} ${picked ? 'picked' : ''} ${r.seen ? '' : 'unread'}`}
      style={{ '--k1': k.color, '--k2': k.c2 }}
      draggable={!mobile}
      onDragStart={(e) => act.dragStart(r, e)}
      onDragEnd={() => act.dragEnd()}
      onMouseDown={(e) => { if (e.shiftKey) e.preventDefault() }}
      onClick={(e) => act.tap(r, e)}
      onContextMenu={(e) => act.rowMenu(r, e)}
      onMouseEnter={() => { if (!mobile && r.size < LIGHT) rest(() => mailOf(r.pc_fileid).catch(() => {})) }}
      onMouseLeave={unrest}
    >
      <span className="ma-lead" onClick={(e) => act.tickTap(r, e)} role="checkbox" aria-checked={picked} aria-label="Select">
        <Face name={name} />
        <span className={`ma-tick ${picked ? 'on' : ''}`} aria-hidden="true" />
      </span>
      <div className="rem-task-main">
        <div className="rem-task-title ma-row-top">{!r.seen && <span className="ma-dot" aria-label="Unread" />}<b className="ma-from">{name}</b>{r.flagged && <span className="ma-star" aria-label="Starred">★</span>}<span className="ma-date">{short(r.sent_at)}</span></div>
        <div className="ma-subj">{r.has_files && <span className="ma-clip" aria-label="With files">📎</span>}{r.subject || 'No subject'}</div>
        <div className="rem-task-meta"><span className="ma-row-where"><Sign email={r.email} /> {k.name} · {folderName(where(r))}</span></div>
      </div>
    </li>
  )
})

export default function MailArchive() {
  const user = useCurrentUser()
  const mobile = useIsMobile()
  const toast = useToast()
  keptFor(user?.id || '')
  const [jobs, setJobs] = useState([])
  const [years, setYears] = useState(() => kept.years?.list || [])
  const [senders, setSenders] = useState(null) // everyone who wrote, with how many (Alex, 12 Dec 2026)
  const [sq, setSq] = useState('')
  const [sMore, setSMore] = useState(false)
  const [sTick, setSTick] = useState(0) // asks the senders again after a delete or a move
  const reloadSenders = () => setSTick((t) => t + 1)
  const [allSure, setAllSure] = useState(0) // Delete all of one sender asks twice
  const [at, setAt] = useState('')
  const [unfold, setUnfold] = useState(new Set())
  const [f, setF] = useState(START)
  const [pickOn, setPickOn] = useState(false)
  const [selOn, setSelOn] = useState(false)
  const [sel, setSel] = useState(new Set())
  const [selSure, setSelSure] = useState(0)
  const [fromName, setFromName] = useState('')
  const [rows, setRows] = useState(null)
  const shown = useRef('') // which list the rows are of
  const quiet = useRef(0) // a change to mails throws away a quiet ask still on its way
  const [total, setTotal] = useState(0)
  const [err, setErr] = useState('')
  const [more, setMore] = useState(false)
  const [open, setOpen] = useState(null)
  const [menu, setMenu] = useState(null) // { x, y, ids, row }
  const [moving, setMoving] = useState(null) // { x, y, ids }
  const [busy, setBusy] = useState('')
  const [over, setOver] = useState('')
  const asked = useRef(0)
  const anchor = useRef(null)
  const dragging = useRef(null)
  const [email, folder] = at ? [at.slice(0, at.indexOf('|')), at.slice(at.indexOf('|') + 1)] : ['', '']

  const reloadYears = useCallback(() => { const k = kept; return ask('years').then((y) => { if (kept === k) k.years = { list: y.years || [], at: Date.now() }; setYears(y.years || []) }).catch(() => {}) }, [])
  useEffect(() => {
    if (user?.role !== 'admin') return
    call('jobs').then((j) => setJobs(j.jobs || [])).catch(() => {})
    if (!kept.years || Date.now() - kept.years.at > FRESH) reloadYears()
    try { localStorage.setItem(USED, '1') } catch { /* private window */ }
  }, [user?.role, reloadYears])

  const load = useCallback(async (from = 0, silent = false) => {
    const n = ++asked.current
    const q = quiet.current
    const body = { ...listAsk(f, email, folder), offset: from }
    if (!from && !silent) setErr('')
    try {
      const out = await ask('list', body)
      if (n !== asked.current || (silent && q !== quiet.current)) return
      setTotal(out.total || 0)
      if (!from) shown.current = JSON.stringify(body)
      setRows((old) => (from ? [...(old || []), ...out.rows] : out.rows))
    } catch (e) { if (n === asked.current && !silent) setErr(e.message) }
  }, [f, email, folder])
  useEffect(() => {
    if (user?.role !== 'admin') return undefined
    shown.current = ''; setRows(null); setSel(new Set()); setSelSure(0); anchor.current = null
    // a phone shows only the search (Alex, 8 Dec): nothing is asked until something is typed
    if (mobile && !f.q.trim()) { setRows([]); setTotal(0); return undefined }
    const key = JSON.stringify(listAsk(f, email, folder))
    const had = kept.lists.get(key)
    if (had) { shown.current = key; setErr(''); setRows(had.rows); setTotal(had.total) }
    const t = setTimeout(() => load(0, !!had), f.q ? 350 : 0)
    return () => clearTimeout(t)
  }, [load, f, email, folder, user?.role, mobile])
  useEffect(() => { if (rows && shown.current) hold(kept.lists, shown.current, { rows: rows.slice(0, PAGE), total }, 24) }, [rows, total])

  const tree = useMemo(() => treeOf(years), [years])
  const foldersOf = useCallback((em) => flatOf(tree.find((a) => a.email === em)?.nodes || []), [tree])
  /* the senders are the heaviest answer: asked only while their section is unfolded, and after the mails have come */
  const [shut, setShut] = useState(readShut)
  const sendersOpen = !shut.has('#senders')
  const listIn = rows !== null || !!err
  useEffect(() => {
    if (user?.role !== 'admin' || mobile || !sendersOpen) return undefined
    const had = kept.senders.get(email)
    if (had) { setSenders(had.list); if (Date.now() - had.at < FRESH) return undefined }
    if (!listIn) return undefined
    let live = true
    const k = kept
    ask('senders', { email }).then((r) => { if (!live) return; if (kept === k) hold(k.senders, email, { list: r.senders || [], at: Date.now() }, 6); setSenders(r.senders || []) }).catch(() => live && setSenders((o) => o || []))
    return () => { live = false }
  }, [email, user?.role, mobile, sTick, sendersOpen, listIn])
  useEffect(() => { setAllSure(0) }, [f.from])
  const senderList = useMemo(() => {
    if (!senders) return []
    const w = sq.trim().toLowerCase()
    return w ? senders.filter((x) => String(x.addr).includes(w) || String(x.name || '').toLowerCase().includes(w)) : senders
  }, [senders, sq])
  const yearList = useMemo(() => {
    const m = new Map()
    for (const y of years) if ((!email || y.email === email) && (!folder || y.folder === folder)) m.set(y.year, (m.get(y.year) || 0) + Number(y.n))
    return [...m.entries()].sort((a, b) => b[0] - a[0])
  }, [years, email, folder])
  const most = Math.max(1, ...yearList.map(([, n]) => n))
  const all = useMemo(() => years.reduce((s, y) => s + Number(y.n), 0), [years])
  const groups = useMemo(() => {
    const g = []
    for (const r of rows || []) {
      const m = r.sent_at ? new Date(r.sent_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) : 'Undated'
      if (!g.length || g[g.length - 1].m !== m) g.push({ m, rows: [] })
      g[g.length - 1].rows.push(r)
    }
    return g
  }, [rows])
  const byId = useMemo(() => new Map((rows || []).map((r) => [r.id, r])), [rows])
  const picked = useMemo(() => [...sel].map((id) => byId.get(id)).filter(Boolean), [sel, byId])
  const oneAcct = (list) => (list.length && list.every((r) => r.email === list[0].email) ? list[0].email : '')

  /* ---- what is done to mails: one place, used by the bar, the right click, the reader, the keys and a drop ---- */
  const changed = () => { forget(); quiet.current++ }
  const patchRows = (ids, patch) => {
    kept.lists.clear(); kept.flying.clear(); kept.turn++; quiet.current++ // read and starred change no count
    const set = new Set(ids)
    setRows((r) => (r || []).map((x) => (set.has(x.id) ? { ...x, ...patch } : x)))
    setOpen((o) => (o && set.has(o.id) ? { ...o, ...patch } : o))
  }
  const dropRows = (ids) => {
    changed()
    const set = new Set(ids)
    setRows((r) => (r || []).filter((x) => !set.has(x.id)))
    setTotal((t) => Math.max(0, t - ids.length))
    setSel((s) => { const x = new Set(s); ids.forEach((i) => x.delete(i)); return x })
    setOpen((o) => (o && set.has(o.id) ? null : o))
  }
  const mark = async (ids, patch) => {
    if (!ids.length) return
    patchRows(ids, patch)
    try { for (let i = 0; i < ids.length; i += 500) await call('mark', { ids: ids.slice(i, i + 500), ...patch }) }
    catch (e) { toast(e.message, 'error'); load(0) }
  }
  const moveTo = async (ids, to) => {
    setMoving(null); setMenu(null)
    const list = ids.map((id) => byId.get(id)).filter(Boolean)
    if (!oneAcct(list)) { toast('Pick mails of one account to move them.', 'error'); return }
    const go = list.filter((r) => where(r) !== to).map((r) => r.id)
    if (!go.length) return
    let moved = []
    setBusy(`Moving ${go.length}…`)
    try {
      for (let i = 0; i < go.length; i += 40) {
        const out = await call('move', { ids: go.slice(i, i + 40), folder: to })
        moved = moved.concat(out.moved || [])
        setBusy(`Moving ${Math.min(go.length, i + 40)} of ${go.length}…`)
      }
    } catch (e) { toast(e.message, 'error') }
    setBusy('')
    if (folder && folder !== to) dropRows(moved)
    else patchRows(moved, { vfolder: to })
    setSel(new Set())
    changed(); reloadYears(); reloadSenders()
    toast(moved.length === go.length ? `Moved ${moved.length} to ${leafName(to)}.` : `Moved ${moved.length} of ${go.length}.`, moved.length === go.length ? 'ok' : 'error')
  }
  const removeIds = async (ids) => {
    setSelSure(0)
    let gone = []
    setBusy(`Deleting ${ids.length}…`)
    try {
      for (let i = 0; i < ids.length; i += 40) {
        const out = await call('removeMany', { ids: ids.slice(i, i + 40) })
        gone = gone.concat(out.gone || [])
        dropRows(out.gone || [])
        setBusy(`Deleting ${Math.min(ids.length, i + 40)} of ${ids.length}…`)
      }
    } catch (e) { toast(e.message, 'error') }
    setBusy('')
    changed(); reloadYears(); reloadSenders()
    toast(gone.length === ids.length ? `Deleted ${gone.length} from the archive.` : `Deleted ${gone.length} of ${ids.length}.`, gone.length === ids.length ? 'ok' : 'error')
  }
  /* Delete all of the sender shown (Alex, 12 Dec 2026: "delete the useless ones"): asks twice, then takes every mail of
     the list as it is filtered, page by page, and deletes them as Select > Delete does */
  const deleteAll = async () => {
    if (allSure < 2) { setAllSure(allSure + 1); return }
    setAllSure(0)
    setBusy('Gathering…')
    const ids = []
    try {
      for (let off = 0; off < 20000; off += 200) {
        const out = await call('list', { ...f, email, folder, offset: off, limit: 200 })
        ids.push(...(out.rows || []).map((r) => r.id))
        if (!out.rows || out.rows.length < 200) break
      }
    } catch (e) { setBusy(''); toast(e.message, 'error'); return }
    setOpen(null)
    if (ids.length) await removeIds(ids); else setBusy('')
  }
  /* deleting asks twice more after the first press (Alex: the archive is for ever) */
  const askDelete = (ids) => {
    if (!ids.length) return
    const same = ids.length === sel.size && ids.every((i) => sel.has(i))
    if (!same) { setSel(new Set(ids)); setSelSure(1); return }
    if (selSure < 2) { setSelSure(selSure + 1); return }
    removeIds(ids)
  }
  const openRow = (r) => {
    setOpen(r)
    if (!r.seen) mark([r.id], { seen: true })
  }
  /* with a mail open, the next one of the list comes quietly (the arrows, the phone's slide) */
  useEffect(() => {
    if (!open || !rows) return undefined
    const next = rows[rows.findIndex((r) => r.id === open.id) + 1]
    if (!next || next.size >= LIGHT) return undefined
    const t = setTimeout(() => mailOf(next.pc_fileid).catch(() => {}), 500)
    return () => clearTimeout(t)
  }, [open?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  const download = async (r) => {
    try {
      const res = await call('eml', { fileid: r.pc_fileid }, { raw: true })
      saveBlob(await res.blob(), `${(r.subject || 'mail').replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 80)}.eml`)
    } catch (e) { toast(e.message, 'error') }
  }

  /* the mouse, as on a computer: a click opens, Cmd/Ctrl adds or takes one, Shift takes the run between */
  const tap = (r, e) => {
    if (pickOn) { setFromName(r.from_name || r.from_addr); set({ from: r.from_addr }); setPickOn(false); return }
    const list = rows || []
    if (e?.shiftKey && anchor.current != null) {
      const a = list.findIndex((x) => x.id === anchor.current), b = list.findIndex((x) => x.id === r.id)
      if (a >= 0 && b >= 0) {
        const [lo, hi] = a < b ? [a, b] : [b, a]
        setSel((s) => { const x = new Set(e.metaKey || e.ctrlKey ? s : []); if (!s.size && open) x.add(open.id); list.slice(lo, hi + 1).forEach((y) => x.add(y.id)); return x })
        setSelSure(0)
        window.getSelection()?.removeAllRanges()
        return
      }
    }
    if (e?.metaKey || e?.ctrlKey || selOn) {
      setSel((s) => { const x = new Set(s); if (!s.size && open && open.id !== r.id && !selOn) x.add(open.id); if (x.has(r.id)) x.delete(r.id); else x.add(r.id); return x })
      setSelSure(0); anchor.current = r.id
      return
    }
    setSel(new Set()); setSelSure(0); anchor.current = r.id
    openRow(r)
  }
  const tickTap = (r, e) => { e.stopPropagation(); tap(r, { ...e, metaKey: true, shiftKey: e.shiftKey }) }
  const rowMenu = (r, e) => {
    e.preventDefault()
    let ids = [r.id]
    if (sel.has(r.id)) ids = [...sel]
    else { setSel(new Set()); setSelSure(0) }
    setMenu({ x: e.clientX, y: e.clientY, ids, row: r })
  }
  const menuAct = (k) => {
    const m = menu; setMenu(null)
    const list = m.ids.map((id) => byId.get(id)).filter(Boolean)
    if (k === 'open') openRow(m.row)
    if (k === 'read' || k === 'unread') mark(m.ids, { seen: k === 'read' })
    if (k === 'star' || k === 'unstar') mark(m.ids, { flagged: k === 'star' })
    if (k === 'sender') { setFromName(m.row.from_name || m.row.from_addr); set({ from: m.row.from_addr }) }
    if (k === 'download') download(m.row)
    if (k === 'move') { if (!oneAcct(list)) toast('Pick mails of one account to move them.', 'error'); else setMoving({ x: m.x, y: m.y, ids: m.ids }) }
    if (k === 'delete') askDelete(m.ids)
  }
  const askMove = (ids, rect) => {
    const list = ids.map((id) => byId.get(id)).filter(Boolean)
    if (!oneAcct(list)) { toast('Pick mails of one account to move them.', 'error'); return }
    setMoving({ x: rect.left, y: rect.bottom + 6, ids })
  }

  /* dragging mails onto a folder in the side */
  const dragStart = (r, e) => {
    const ids = sel.has(r.id) ? [...sel] : [r.id]
    const list = ids.map((id) => byId.get(id)).filter(Boolean)
    dragging.current = { ids, email: oneAcct(list) }
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', `${ids.length} mail${ids.length === 1 ? '' : 's'}`)
    const ghost = document.createElement('div')
    ghost.className = 'ma-ghost'
    ghost.textContent = ids.length === 1 ? (r.subject || 'No subject') : `${ids.length} mails`
    document.body.appendChild(ghost)
    e.dataTransfer.setDragImage(ghost, 16, 16)
    setTimeout(() => ghost.remove(), 0)
  }
  const drop = {
    over,
    can: (n) => !!dragging.current?.email && dragging.current.email === n.email,
    hover: (k) => setOver(k),
    put: (n) => { const d = dragging.current; dragging.current = null; if (d) moveTo(d.ids, n.path) },
  }

  /* the keys: ↑ ↓ go through the mails, Cmd/Ctrl+A takes them all, Delete deletes (asking), Esc lets go */
  const keys = useRef(null)
  keys.current = (e) => {
    const t = e.target
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return
    if (menu || moving) { if (e.key === 'Escape') { setMenu(null); setMoving(null) } return }
    const list = rows || []
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a') { e.preventDefault(); setSel(new Set(list.map((r) => r.id))); setSelSure(0); return }
    if (e.key === 'Escape') { if (sel.size) { setSel(new Set()); setSelSure(0) } else if (open) setOpen(null); return }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!list.length) return
      e.preventDefault()
      const i = open ? list.findIndex((r) => r.id === open.id) : -1
      const j = e.key === 'ArrowDown' ? Math.min(list.length - 1, i + 1) : Math.max(0, i - 1)
      const r = list[j]
      if (e.shiftKey) { setSel((s) => { const x = new Set(s); if (open) x.add(open.id); x.add(r.id); return x }); setOpen(r) } else { setSel(new Set()); setSelSure(0); anchor.current = r.id; openRow(r) }
      document.querySelector(`[data-ma="${r.id}"]`)?.scrollIntoView({ block: 'nearest' })
      return
    }
    if (e.key === 'Delete' || e.key === 'Backspace') {
      const ids = sel.size ? [...sel] : open ? [open.id] : []
      if (ids.length) { e.preventDefault(); askDelete(ids) }
    }
  }
  useEffect(() => {
    const h = (e) => keys.current?.(e)
    // heard before the side menu's own arrows (lib/arrowTabs.js), which took ↑ ↓ to another page instead of another mail
    window.addEventListener('keydown', h, true)
    return () => window.removeEventListener('keydown', h, true)
  }, [])

  const set = (patch) => { setF((o) => ({ ...o, ...patch })); setOpen(null) }
  const pick = (key) => { setAt(key); setF((o) => ({ ...o, year: '' })); setOpen(null) }
  const restAt = (key) => rest(() => { const i = key.indexOf('|'); listAhead(listAsk({ ...now.current.f, year: '' }, key.slice(0, i), key.slice(i + 1))) })
  const restOn = (patch) => rest(() => { const n = now.current; listAhead(listAsk({ ...n.f, ...patch }, n.email, n.folder)) })
  const fold = (k) => setUnfold((s) => { const x = new Set(s); if (x.has(k)) x.delete(k); else x.add(k); return x })
  const working = jobs.filter((j) => j.state !== 'done')
  /* the rows' and the side's way to the newest functions of the page */
  const now = useRef(null)
  now.current = { tap, tickTap, rowMenu, dragStart, dragEnd: () => { dragging.current = null; setOver('') }, drop, f, email, folder }
  const act = useMemo(() => Object.fromEntries(['tap', 'tickTap', 'rowMenu', 'dragStart', 'dragEnd'].map((k) => [k, (...a) => now.current[k](...a)])), [])
  const sideDrop = useMemo(() => ({ over, can: (n) => now.current.drop.can(n), hover: (k) => now.current.drop.hover(k), put: (n) => now.current.drop.put(n) }), [over])
  const gone = (id) => { dropRows([id]); reloadYears(); reloadSenders() }
  const selIds = [...sel]
  const allSeen = picked.length > 0 && picked.every((r) => r.seen)
  const allFlagged = picked.length > 0 && picked.every((r) => r.flagged)
  const selAcct = oneAcct(picked)
  const movingAcct = moving ? oneAcct(moving.ids.map((id) => byId.get(id)).filter(Boolean)) : ''
  const movingHere = moving && moving.ids.length === 1 ? where(byId.get(moving.ids[0]) || {}) : ''

  const k0 = email ? kindOf(email) : null
  const appRef = useRef(null)
  const panes = usePanes(appRef)
  const toggleShut = (key) => setShut((o) => { const n = new Set(o); if (n.has(key)) n.delete(key); else n.add(key); try { localStorage.setItem('tml-ma-shut', JSON.stringify([...n])) } catch { /* private window */ } return n })
  const title = at === '' ? 'Everything' : folder ? leafName(folder) : k0.name
  /* drawn again only when something in it changes; what it calls only sets state, or goes through `now` */
  const side = useMemo(() => (
    <aside className="rem-side ma-side">
      <nav className="rem-smart">
        <button type="button" className={`rem-row ${at === '' ? 'on' : ''}`} style={{ '--lc': 'var(--accent)' }} onClick={() => pick('')}>
          <span className="rem-row-ico">{ALL_I}</span><span className="grow">Everything</span><span className="rem-count">{all.toLocaleString('en-GB')}</span>
        </button>
      </nav>
      {tree.map((a) => {
        const k = kindOf(a.email)
        return (
          <section key={a.email} className={`ma-acct ${shut.has(a.email) ? 'shut' : ''}`} style={{ '--k1': k.color, '--k2': k.c2 }}>
            <div className={`ma-acct-head ${at === `${a.email}|` ? 'on' : ''}`}>
              <button type="button" className="ma-acct-fold" aria-expanded={!shut.has(a.email)} aria-label={shut.has(a.email) ? 'Show folders' : 'Hide folders'} title={shut.has(a.email) ? 'Show folders' : 'Hide folders'} onClick={() => toggleShut(a.email)}>{CHEV}</button>
              <button type="button" className="ma-acct-pick" onClick={() => pick(`${a.email}|`)} onMouseEnter={() => restAt(`${a.email}|`)} onMouseLeave={unrest} title={a.email}>
                <Sign email={a.email} /><span className="ma-acct-txt"><span className="ma-acct-kind">{k.name}</span><span className="ma-acct-mail">{a.email}</span></span><span className="rem-count">{a.total.toLocaleString('en-GB')}</span>
              </button>
            </div>
            <div className="ma-fold-body"><div className="ma-fold-in"><nav className="rem-lists"><Tree nodes={a.nodes} at={at} open={unfold} onPick={pick} onFold={fold} onRest={restAt} drop={sideDrop} /></nav></div></div>
          </section>
        )
      })}
      {yearList.length > 0 && (
        <section className={`ma-years ma-acct ${shut.has('#years') ? 'shut' : ''}`}>
          <button type="button" className="ma-sec-head" aria-expanded={!shut.has('#years')} onClick={() => toggleShut('#years')}><span className="ma-acct-fold">{CHEV}</span>Years{f.year ? <span className="ma-sec-on">{f.year}</span> : null}</button>
          <div className="ma-fold-body"><div className="ma-fold-in">
          <button type="button" className={`rem-row ${!f.year ? 'on' : ''}`} onClick={() => set({ year: '' })}><span className="grow">All years</span></button>
          {yearList.map(([y, n]) => (
            <button key={y} type="button" className={`rem-row ma-year ${String(f.year) === String(y) ? 'on' : ''}`} onClick={() => set({ year: y || '' })} onMouseEnter={() => restOn({ year: y || '' })} onMouseLeave={unrest}>
              <span className="ma-year-y">{y || 'Undated'}</span><span className="ma-bar"><span style={{ width: `${Math.max(4, (n / most) * 100)}%` }} /></span><span className="rem-count">{n.toLocaleString('en-GB')}</span>
            </button>
          ))}
          </div></div>
        </section>
      )}
      {(!senders || senders.length > 0) && (
        <section className={`ma-senders ma-acct ${shut.has('#senders') ? 'shut' : ''}`}>
          <button type="button" className="ma-sec-head" aria-expanded={!shut.has('#senders')} onClick={() => toggleShut('#senders')}><span className="ma-acct-fold">{CHEV}</span>Senders{senders && <span className="ma-sec-n">{senders.length.toLocaleString('en-GB')}</span>}{f.from ? <span className="ma-sec-on">1</span> : null}</button>
          <div className="ma-fold-body"><div className="ma-fold-in">
            <label className="ma-snd-find"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg><input type="search" placeholder="Find a sender" value={sq} onChange={(e) => setSq(e.target.value)} aria-label="Find a sender" /></label>
            {senderList.slice(0, sMore || sq ? 400 : 40).map((x) => {
              const on = f.from && f.from.toLowerCase() === x.addr
              return (
                <button key={x.addr} type="button" className={`rem-row ma-snd ${on ? 'on' : ''}`} title={x.addr} onMouseEnter={() => restOn({ from: x.addr })} onMouseLeave={unrest} onClick={() => { if (on) { set({ from: '' }) } else { setFromName(x.name || x.addr); set({ from: x.addr }) } setPickOn(false) }}>
                  <Face name={x.name || x.addr} />
                  <span className="ma-snd-txt"><span className="ma-snd-name">{x.name || x.addr}</span>{x.name && <span className="ma-snd-addr">{x.addr}</span>}</span>
                  <span className="rem-count">{Number(x.n).toLocaleString('en-GB')}</span>
                </button>
              )
            })}
            {!sq && !sMore && senderList.length > 40 && <button type="button" className="ma-snd-more" onClick={() => setSMore(true)}>Show all {senderList.length.toLocaleString('en-GB')}</button>}
            {!senders && <div className="ma-skel list"><i /><i /><i /></div>}
            {sq && senders && senderList.length === 0 && <div className="ma-snd-none">No sender by that name</div>}
          </div></div>
        </section>
      )}
    </aside>
  ), [all, at, tree, unfold, shut, sideDrop, yearList, most, f.year, f.from, senders, senderList, sMore, sq]) // eslint-disable-line react-hooks/exhaustive-deps
  if (user?.role !== 'admin') return <Navigate to="/" replace />

  const selBar = (sel.size > 0 || selOn) && (
    <div className="ma-selbar">
      <span className="ma-sel-n">{sel.size ? `${sel.size.toLocaleString('en-GB')} selected` : mobile ? 'Tap mails to select them' : 'Click, ⌘/Ctrl-click or Shift-click mails'}</span>
      {rows?.length > 0 && <button type="button" className="ma-chip" onClick={() => { setSel(new Set(sel.size === rows.length ? [] : rows.map((r) => r.id))); setSelSure(0) }}>{sel.size === rows.length ? 'None' : `All ${rows.length}`}</button>}
      <span className="grow" />
      {sel.size > 0 && (
        <>
          <button type="button" className="ma-ibtn" title={allSeen ? 'Mark as unread' : 'Mark as read'} aria-label={allSeen ? 'Mark as unread' : 'Mark as read'} onClick={() => mark(selIds, { seen: !allSeen })}>{allSeen ? FI.unread : FI.read}</button>
          <button type="button" className={`ma-ibtn ${allFlagged ? 'on star' : ''}`} title={allFlagged ? 'Remove star' : 'Star'} aria-label={allFlagged ? 'Remove star' : 'Star'} onClick={() => mark(selIds, { flagged: !allFlagged })}>{FI.star}</button>
          <button type="button" className="ma-ibtn" disabled={!selAcct} title={selAcct ? 'Move to…' : 'Pick mails of one account to move them'} aria-label="Move to…" onClick={(e) => askMove(selIds, e.currentTarget.getBoundingClientRect())}>{FI.move}</button>
          <button type="button" className={`ma-chip ${selSure ? 'danger' : ''}`} onClick={() => askDelete(selIds)} onBlur={() => setSelSure(0)}>
            {FI.trash}{selSure === 0 ? 'Delete' : selSure === 1 ? 'Delete for ever?' : `Yes, delete ${sel.size}`}
          </button>
        </>
      )}
      <button type="button" className="ma-ibtn" title="Done" aria-label="Done" onClick={() => { setSel(new Set()); setSelSure(0); setSelOn(false) }}>×</button>
    </div>
  )

  const list = (
    <section className="rem-main ma-main" style={{ '--lc': k0 ? k0.color : 'var(--accent)' }}>
      <div className="rem-head">
        <div className="grow">
          <h1>{k0 && <span className="rem-head-emoji"><Sign email={email} big /></span>}{title}</h1>
          <div className="ma-head-sub">{total.toLocaleString('en-GB')} {total === 1 ? 'mail' : 'mails'}{f.year ? ` in ${f.year}` : ''}{k0 ? ` · ${email}` : ''}</div>
        </div>
      </div>
      {(pickOn || f.from) && (
        <div className="ma-chipline">
          {f.from ? <><span className="ma-fchip">All mail with <b>{fromName || f.from}</b><button type="button" aria-label="Back to the list" onClick={() => { set({ from: '' }); setPickOn(false) }}>×</button></span>
            {total > 0 && <button type="button" className={`ma-delall ${allSure ? 'sure' : ''}`} onClick={deleteAll} onBlur={() => setAllSure(0)}>{FI.trash}{allSure === 0 ? `Delete all ${total.toLocaleString('en-GB')}` : allSure === 1 ? `Delete ${total.toLocaleString('en-GB')} for ever?` : 'Yes, delete them'}</button>}</>
            : <span className="ma-hint">Pick a message: shows all mail with its sender</span>}
        </div>
      )}
      {selBar}
      {busy && <div className="ma-chipline"><span className="ma-hint ma-busy">{busy}</span></div>}
      <div className="rem-scroll">
        {err && <p className="ma-err">{err}</p>}
        {rows === null && !err && <div className="ma-skel list"><i /><i /><i /><i /><i /></div>}
        {rows?.length === 0 && <p className="rem-empty">No mail here.</p>}
        {groups.map((g) => (
          <div key={g.m} className="rem-section">
            <div className="rem-group-title ma-month">{g.m}</div>
            <ul className="rem-tasks">
              {g.rows.map((r) => <Row key={r.id} r={r} open={open?.id === r.id && !sel.size} picked={sel.has(r.id)} selecting={sel.size > 0 || selOn} mobile={mobile} act={act} />)}
            </ul>
          </div>
        ))}
        {rows && rows.length < total && (
          <div className="ma-more"><button type="button" className="rem-head-btn ma-more-btn" disabled={more} onClick={async () => { setMore(true); await load(rows.length); setMore(false) }}>{more ? 'Loading…' : 'Show more'}</button></div>
        )}
      </div>
    </section>
  )

  if (mobile) return (
    <div className="ma-page ma-phone">
      <div className="ma-hero">
        <h1>Mail Archive</h1>
        <p>{f.q.trim() ? (rows === null ? 'Searching…' : `${total.toLocaleString('en-GB')} ${total === 1 ? 'mail' : 'mails'} found`) : `${all.toLocaleString('en-GB')} mails · every account`}</p>
        <label className="ma-hero-search">
          <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>
          <input type="search" placeholder="Search subject, sender, recipient" value={f.q} onChange={(e) => set({ q: e.target.value })} aria-label="Search the archive" enterKeyHint="search" />
          {f.q && <button type="button" className="ma-hero-clear" aria-label="Clear" onClick={() => set({ q: '' })}>×</button>}
        </label>
      </div>
      {f.q.trim() ? list : <div className="ma-hero-empty">Search every mail of every account: a name, an address, a word in the subject.</div>}
      {open && <FullRead rows={rows || []} open={open} setOpen={setOpen} onGone={gone} onMark={mark} onMove={askMove} />}
      {menu && <RowMenu at={menu} many={menu.ids.length} row={menu.row} allSeen={menu.ids.every((id) => byId.get(id)?.seen)} allFlagged={menu.ids.every((id) => byId.get(id)?.flagged)} onAct={menuAct} onClose={() => setMenu(null)} />}
      {moving && movingAcct && <MovePick at={moving} folders={foldersOf(movingAcct)} here={movingHere} onPick={(to) => moveTo(moving.ids, to)} onClose={() => setMoving(null)} />}
    </div>
  )
  return (
    <div className="ma-page">
      <div className="ma-top">
        <div className="rem-search-wrap ma-search">
          <span className="rem-search-ico" aria-hidden="true">⌕</span>
          <input className="rem-search" type="search" placeholder="Search every mail: subject, sender, recipient" value={f.q} onChange={(e) => set({ q: e.target.value })} aria-label="Search the archive" />
        </div>
        <FilterBar f={f} set={set} pickOn={pickOn} setPickOn={setPickOn} openRow={open} onSender={(r) => { setFromName(r.from_name || r.from_addr); set({ from: r.from_addr }); setPickOn(false) }} selOn={selOn} setSelOn={(v) => { setSelOn(v); setSel(new Set()); setSelSure(0) }} />
        {working.map((j) => <span key={j.id} className="ma-job" style={{ '--k1': kindOf(j.email).color }}><Sign email={j.email} /> {kindOf(j.email).name} · {j.state === 'count' ? 'waiting' : j.state === 'copy' ? 'copying' : 'emptying the server'}</span>)}
      </div>
      <div ref={appRef} className={`rem-app ma-app ${mobile ? 'm-one' : ''} ${open && !mobile ? 'reading' : ''}`} style={{ '--ma-w1': `${panes.w.w1}px`, '--ma-w2': `${panes.w.w2}px` }}>
        {!mobile && side}
        {list}
        {open && !mobile && <Reader key={open.id} row={open} onGone={gone} onClose={() => setOpen(null)} onMark={mark} onMove={askMove} />}
        {!mobile && <div className="ma-grip g1" role="separator" aria-orientation="vertical" aria-label="Drag to resize" title="Drag to resize · double click to reset" onPointerDown={panes.drag('w1')} onDoubleClick={panes.reset('w1')}><i /></div>}
        {!mobile && open && <div className="ma-grip g2" role="separator" aria-orientation="vertical" aria-label="Drag to resize" title="Drag to resize · double click to reset" onPointerDown={panes.drag('w2')} onDoubleClick={panes.reset('w2')}><i /></div>}
      </div>
      {mobile && open && <FullRead rows={rows || []} open={open} setOpen={setOpen} onGone={gone} onMark={mark} onMove={askMove} />}
      {menu && <RowMenu at={menu} many={menu.ids.length} row={menu.row} allSeen={menu.ids.every((id) => byId.get(id)?.seen)} allFlagged={menu.ids.every((id) => byId.get(id)?.flagged)} onAct={menuAct} onClose={() => setMenu(null)} />}
      {moving && movingAcct && <MovePick at={moving} folders={foldersOf(movingAcct)} here={movingHere} onPick={(to) => moveTo(moving.ids, to)} onClose={() => setMoving(null)} />}
    </div>
  )
}
