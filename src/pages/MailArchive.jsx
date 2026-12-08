import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Modal, useIsMobile, useToast } from '../components/ui.jsx'
import { useCurrentUser } from '../lib/store.jsx'
import { supabase } from '../lib/supabase.js'
import { SUPABASE_KEY, SUPABASE_URL } from '../lib/supabaseConfig.js'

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
function Tree({ nodes, at, open, onPick, onFold, depth = 0 }) {
  return nodes.map((n) => (
    <div key={n.key}>
      <div className={`rem-row ma-node ${at === n.key ? 'on' : ''}`} style={{ paddingLeft: 12 + depth * 16 }}>
        {n.kids.length ? <button type="button" className={`ma-chev ${open.has(n.key) ? 'open' : ''}`} aria-label={n.name} onClick={() => onFold(n.key)}>›</button> : <span className="ma-chev" />}
        <button type="button" className="rem-row-pick" onClick={() => onPick(n.key)}>
          <span className="grow">{n.name}</span><span className="rem-count">{(open.has(n.key) || !n.kids.length ? n.own : n.all).toLocaleString('en-GB')}</span>
        </button>
      </div>
      {n.kids.length > 0 && open.has(n.key) && <Tree nodes={n.kids} at={at} open={open} onPick={onPick} onFold={onFold} depth={depth + 1} />}
    </div>
  ))
}
const ALL_I = <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m3.5 7 8.5 6 8.5-6" /></svg>
const escapeHtml = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))

/* the mail in a sandboxed frame: no scripts; pictures from the web only once asked for */
function MailFrame({ mail, images }) {
  const ref = useRef(null)
  const [h, setH] = useState(400)
  const doc = useMemo(() => {
    const body = mail.html || `<pre style="white-space:pre-wrap;font:14px/1.5 -apple-system,system-ui,sans-serif;margin:0">${escapeHtml(mail.text)}</pre>`
    const csp = `default-src 'none'; style-src 'unsafe-inline' ${images ? 'https: http:' : ''}; img-src data: ${images ? 'https: http:' : ''}; font-src data: ${images ? 'https:' : ''};`
    return `<!doctype html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${csp}"><base target="_blank"><style>html,body{margin:0;background:#fff;color:#111}body{padding:18px 20px;font:14px/1.5 -apple-system,system-ui,sans-serif;overflow-wrap:anywhere}img{max-width:100%;height:auto}</style></head><body>${body}</body></html>`
  }, [mail, images])
  const fit = () => {
    try { const d = ref.current?.contentDocument; if (d) setH(Math.max(200, d.documentElement.scrollHeight + 4)) } catch { /* sealed */ }
  }
  return <iframe ref={ref} className="ma-frame" title="Mail" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" srcDoc={doc} style={{ height: h }} onLoad={fit} />
}

function Reader({ row, onGone, onClose }) {
  const toast = useToast()
  const [mail, setMail] = useState(null)
  const [err, setErr] = useState('')
  const [images, setImages] = useState(false)
  const [sure, setSure] = useState(0)
  useEffect(() => {
    let live = true
    setMail(null); setErr(''); setImages(false); setSure(0)
    call('get', { fileid: row.pc_fileid }).then((m) => live && setMail(m)).catch((e) => live && setErr(e.message))
    return () => { live = false }
  }, [row.pc_fileid])
  const file = async (f) => {
    try {
      const r = await call('file', { fileid: row.pc_fileid, i: f.i }, { raw: true })
      saveBlob(await r.blob(), decodeURIComponent(r.headers.get('x-name') || f.name))
    } catch (e) { toast(e.message, 'error') }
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
  const outside = mail?.html && /<img[^>]+src=["']?https?:/i.test(mail.html)
  const k = kindOf(row.email)
  const sender = who(mail?.from) || row.from_name || row.from_addr
  return (
    <article className="ma-read" style={{ '--k1': k.color, '--k2': k.c2 }}>
      <div className="ma-read-bar">
        {onClose && <button type="button" className="ma-x" aria-label="Close" title="Close" onClick={onClose}>×</button>}
        <span className="ma-where"><Sign email={row.email} /> {k.name} · {folderName(row.folder)}</span>
        <span className="grow" />
        {outside && !images && <button type="button" className="rem-head-btn ma-btn" onClick={() => setImages(true)}>Show images</button>}
        <button type="button" className="rem-head-btn ma-btn" onClick={eml}>⤓ Download</button>
        <button type="button" className={`rem-head-btn ma-btn ${sure ? 'danger' : ''}`} onClick={remove} onBlur={() => setSure(0)}>
          {sure === 0 ? 'Delete' : sure === 1 ? 'Delete for ever?' : 'Yes, delete it'}
        </button>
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
}
const SORTS = [['date', 'Date'], ['sender', 'Sender'], ['subject', 'Subject'], ['size', 'Size']]
function FilterBar({ f, set, pickOn, setPickOn, selOn, setSelOn }) {
  const [menu, setMenu] = useState('')
  const dayRef = useRef(null)
  const n = (f.promos ? 1 : 0)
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
      {btn('funnel', FI.funnel, 'Filters', n > 0 || menu === 'funnel', () => setMenu(menu === 'funnel' ? '' : 'funnel'), n || 0)}
      <span className="ma-fb-wrap">
        {btn('day', FI.day, f.day ? `Mail from ${f.day}` : 'Mail from one day', !!f.day, () => { try { dayRef.current?.showPicker() } catch { dayRef.current?.focus() } })}
        <input ref={dayRef} className="ma-fb-day" type="date" value={f.day || ''} onChange={(e) => set({ day: e.target.value })} aria-label="Mail from one day" />
      </span>
      {btn('sort', FI.sort, 'Sort', menu === 'sort' || (f.sort && f.sort !== 'date') || f.oldest, () => setMenu(menu === 'sort' ? '' : 'sort'))}
      <span className="ma-fb-sep" />
      {btn('person', FI.person, f.from ? 'Back to the list' : 'Pick a message: shows all mail with its sender', pickOn || !!f.from, () => { if (f.from) { set({ from: '' }); setPickOn(false) } else setPickOn(!pickOn) })}
      {btn('select', FI.select, 'Select', selOn, () => setSelOn(!selOn))}
      {menu && <div className="ma-fb-veil" onClick={() => setMenu('')} />}
      {menu === 'funnel' && (
        <div className="ma-fb-menu">
          {[['', 'None'], ['only', 'Promotions only (newsletters and no-reply)'], ['hide', 'Hide promotions']].map(([k, l]) => (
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

export default function MailArchive() {
  const user = useCurrentUser()
  const mobile = useIsMobile()
  const toast = useToast()
  const [jobs, setJobs] = useState([])
  const [years, setYears] = useState([])
  const [at, setAt] = useState('')
  const [unfold, setUnfold] = useState(new Set())
  const [f, setF] = useState({ q: '', year: '', files: false, oldest: false, unread: false, starred: false, threads: false, promos: '', day: '', sort: 'date', from: '' })
  const [pickOn, setPickOn] = useState(false)
  const [selOn, setSelOn] = useState(false)
  const [sel, setSel] = useState(new Set())
  const [selSure, setSelSure] = useState(0)
  const [fromName, setFromName] = useState('')
  const [rows, setRows] = useState(null)
  const [total, setTotal] = useState(0)
  const [err, setErr] = useState('')
  const [more, setMore] = useState(false)
  const [open, setOpen] = useState(null)
  const asked = useRef(0)
  const [email, folder] = at ? [at.slice(0, at.indexOf('|')), at.slice(at.indexOf('|') + 1)] : ['', '']

  useEffect(() => {
    if (user?.role !== 'admin') return
    call('jobs').then((j) => setJobs(j.jobs || [])).catch(() => {})
    call('years').then((y) => setYears(y.years || [])).catch(() => {})
  }, [user?.role])

  const load = useCallback(async (from = 0) => {
    const n = ++asked.current
    if (!from) setErr('')
    try {
      const out = await call('list', { ...f, email, folder, offset: from, limit: PAGE })
      if (n !== asked.current) return
      setTotal(out.total || 0)
      setRows((old) => (from ? [...(old || []), ...out.rows] : out.rows))
    } catch (e) { if (n === asked.current) setErr(e.message) }
  }, [f, email, folder])
  useEffect(() => {
    if (user?.role !== 'admin') return undefined
    setRows(null)
    const t = setTimeout(() => load(0), f.q ? 350 : 0)
    return () => clearTimeout(t)
  }, [load, f.q, user?.role])

  const tree = useMemo(() => treeOf(years), [years])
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

  if (user?.role !== 'admin') return <Navigate to="/" replace />
  const set = (patch) => { setF((o) => ({ ...o, ...patch })); setOpen(null) }
  const pick = (key) => { setAt(key); setF((o) => ({ ...o, year: '' })); setOpen(null) }
  const fold = (k) => setUnfold((s) => { const x = new Set(s); if (x.has(k)) x.delete(k); else x.add(k); return x })
  const working = jobs.filter((j) => j.state !== 'done')
  const tap = (r) => {
    if (selOn) { setSel((o) => { const x = new Set(o); if (x.has(r.id)) x.delete(r.id); else x.add(r.id); return x }); setSelSure(0); return }
    if (pickOn) { setFromName(r.from_name || r.from_addr); set({ from: r.from_addr }); setPickOn(false); return }
    setOpen(r)
  }
  const removeSel = async () => {
    if (selSure < 2) { setSelSure(selSure + 1); return }
    const ids = [...sel]; let done = 0
    for (let i = 0; i < ids.length; i += 4) {
      const part = ids.slice(i, i + 4)
      const ok = await Promise.all(part.map((id) => call('remove', { id }).then(() => id).catch(() => null)))
      done += ok.filter(Boolean).length
      setRows((r) => (r || []).filter((x) => !ok.includes(x.id)))
    }
    setTotal((t) => Math.max(0, t - done)); setSel(new Set()); setSelSure(0)
    toast(done === ids.length ? `Deleted ${done} from the archive.` : `Deleted ${done} of ${ids.length}.`, done === ids.length ? 'ok' : 'error')
  }
  const gone = (id) => { setRows((r) => (r || []).filter((x) => x.id !== id)); setTotal((t) => Math.max(0, t - 1)); setOpen(null) }

  const k0 = email ? kindOf(email) : null
  const title = at === '' ? 'Everything' : folder ? leafName(folder) : k0.name
  const side = (
    <aside className="rem-side ma-side">
      <nav className="rem-smart">
        <button type="button" className={`rem-row ${at === '' ? 'on' : ''}`} style={{ '--lc': 'var(--accent)' }} onClick={() => pick('')}>
          <span className="rem-row-ico">{ALL_I}</span><span className="grow">Everything</span><span className="rem-count">{all.toLocaleString('en-GB')}</span>
        </button>
      </nav>
      {tree.map((a) => {
        const k = kindOf(a.email)
        return (
          <section key={a.email} className="ma-acct" style={{ '--k1': k.color, '--k2': k.c2 }}>
            <div className="rem-group-title">{k.name}</div>
            <button type="button" className={`rem-row ${at === `${a.email}|` ? 'on' : ''}`} onClick={() => pick(`${a.email}|`)} title={a.email}>
              <span className="rem-row-emoji"><Sign email={a.email} /></span><span className="grow">{a.email}</span><span className="rem-count">{a.total.toLocaleString('en-GB')}</span>
            </button>
            <nav className="rem-lists"><Tree nodes={a.nodes} at={at} open={unfold} onPick={pick} onFold={fold} /></nav>
          </section>
        )
      })}
      {yearList.length > 0 && (
        <section className="ma-years">
          <div className="rem-group-title">Years</div>
          <button type="button" className={`rem-row ${!f.year ? 'on' : ''}`} onClick={() => set({ year: '' })}><span className="grow">All years</span></button>
          {yearList.map(([y, n]) => (
            <button key={y} type="button" className={`rem-row ma-year ${String(f.year) === String(y) ? 'on' : ''}`} onClick={() => set({ year: y || '' })}>
              <span className="ma-year-y">{y || 'Undated'}</span><span className="ma-bar"><span style={{ width: `${Math.max(4, (n / most) * 100)}%` }} /></span><span className="rem-count">{n.toLocaleString('en-GB')}</span>
            </button>
          ))}
        </section>
      )}
    </aside>
  )

  const list = (
    <section className="rem-main ma-main" style={{ '--lc': k0 ? k0.color : 'var(--accent)' }}>
      <div className="rem-head">
        <div className="grow">
          <h1>{k0 && <span className="rem-head-emoji"><Sign email={email} big /></span>}{title}</h1>
          <div className="ma-head-sub">{total.toLocaleString('en-GB')} {total === 1 ? 'mail' : 'mails'}{f.year ? ` in ${f.year}` : ''}{k0 ? ` · ${email}` : ''}</div>
        </div>
        <FilterBar f={f} set={set} pickOn={pickOn} setPickOn={setPickOn} selOn={selOn} setSelOn={(v) => { setSelOn(v); setSel(new Set()); setSelSure(0) }} />
      </div>
      {(pickOn || f.from) && (
        <div className="ma-chipline">
          {f.from ? <span className="ma-fchip">All mail with <b>{fromName || f.from}</b><button type="button" aria-label="Back to the list" onClick={() => { set({ from: '' }); setPickOn(false) }}>×</button></span>
            : <span className="ma-hint">Pick a message: shows all mail with its sender</span>}
        </div>
      )}
      {selOn && (
        <div className="ma-chipline">
          <span className="ma-hint">{sel.size ? `${sel.size} selected` : 'Tap mails to select them'}</span>
          {rows?.length > 0 && <button type="button" className="rem-head-btn ma-btn" onClick={() => setSel(new Set(sel.size === rows.length ? [] : rows.map((r) => r.id)))}>{sel.size === rows.length ? 'None' : 'All'}</button>}
          {sel.size > 0 && <button type="button" className={`rem-head-btn ma-btn ${selSure ? 'danger' : ''}`} onClick={removeSel}>{selSure === 0 ? `Delete ${sel.size}` : selSure === 1 ? 'Delete for ever?' : `Yes, delete ${sel.size}`}</button>}
        </div>
      )}
      <div className="rem-scroll">
        {err && <p className="ma-err">{err}</p>}
        {rows === null && !err && <div className="ma-skel list"><i /><i /><i /><i /><i /></div>}
        {rows?.length === 0 && <p className="rem-empty">No mail here.</p>}
        {groups.map((g) => (
          <div key={g.m} className="rem-section">
            <div className="rem-group-title ma-month">{g.m}</div>
            <ul className="rem-tasks">
              {g.rows.map((r) => {
                const k = kindOf(r.email)
                const name = r.from_name || r.from_addr || 'Unknown'
                return (
                  <li key={r.id} className={`rem-task ma-row ${open?.id === r.id ? 'on' : ''} ${selOn ? 'selecting' : ''} ${sel.has(r.id) ? 'picked' : ''}`} style={{ '--k1': k.color, '--k2': k.c2 }} onClick={() => tap(r)}>
                    {selOn ? <span className={`ma-tick ${sel.has(r.id) ? 'on' : ''}`} aria-hidden="true" /> : <Face name={name} />}
                    <div className="rem-task-main">
                      <div className="rem-task-title ma-row-top"><b className="ma-from">{name}</b><span className="ma-date">{short(r.sent_at)}</span></div>
                      <div className="ma-subj">{r.has_files && <span className="ma-clip" aria-label="With files">📎</span>}{r.subject || 'No subject'}</div>
                      <div className="rem-task-meta"><span className="ma-row-where"><Sign email={r.email} /> {k.name} · {folderName(r.folder)}</span></div>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
        {rows && rows.length < total && (
          <div className="ma-more"><button type="button" className="rem-head-btn ma-more-btn" disabled={more} onClick={async () => { setMore(true); await load(rows.length); setMore(false) }}>{more ? 'Loading…' : 'Show more'}</button></div>
        )}
      </div>
    </section>
  )

  return (
    <div className="ma-page">
      <div className="ma-top">
        <div className="rem-search-wrap ma-search">
          <span className="rem-search-ico" aria-hidden="true">⌕</span>
          <input className="rem-search" type="search" placeholder="Search subject, sender, recipient" value={f.q} onChange={(e) => set({ q: e.target.value })} aria-label="Search the archive" />
        </div>
        <span className="grow" />
        {working.map((j) => <span key={j.id} className="ma-job" style={{ '--k1': kindOf(j.email).color }}><Sign email={j.email} /> {kindOf(j.email).name} · {j.state === 'count' ? 'waiting' : j.state === 'copy' ? 'copying' : 'emptying the server'}</span>)}
      </div>
      <div className={`rem-app ma-app ${mobile ? 'm-one' : ''} ${open && !mobile ? 'reading' : ''}`}>
        {side}
        {list}
        {open && !mobile && <Reader key={open.id} row={open} onGone={gone} onClose={() => setOpen(null)} />}
      </div>
      {mobile && <Modal open={!!open} title="Mail" onClose={() => setOpen(null)}>{open && <Reader key={open.id} row={open} onGone={gone} />}</Modal>}
    </div>
  )
}
