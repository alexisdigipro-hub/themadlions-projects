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
      <div className={`ma-node ${at === n.key ? 'on' : ''}`} style={{ paddingLeft: 4 + depth * 14 }}>
        {n.kids.length ? <button type="button" className={`ma-chev ${open.has(n.key) ? 'open' : ''}`} aria-label={n.name} onClick={() => onFold(n.key)}>›</button> : <span className="ma-chev" />}
        <button type="button" className="ma-node-btn" onClick={() => onPick(n.key)}>
          <span className="grow">{n.name}</span><span className="ma-n">{(open.has(n.key) || !n.kids.length ? n.own : n.all).toLocaleString('en-GB')}</span>
        </button>
      </div>
      {n.kids.length > 0 && open.has(n.key) && <Tree nodes={n.kids} at={at} open={open} onPick={onPick} onFold={onFold} depth={depth + 1} />}
    </div>
  ))
}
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

function Reader({ row, onGone }) {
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
        <span className="ma-where"><Sign email={row.email} /> {k.name} · {folderName(row.folder)}</span>
        <span className="grow" />
        {outside && !images && <button type="button" className="ma-glass-btn" onClick={() => setImages(true)}>Show images</button>}
        <button type="button" className="ma-glass-btn" onClick={eml}>⤓ Download</button>
        <button type="button" className={`ma-glass-btn ${sure ? 'danger' : ''}`} onClick={remove} onBlur={() => setSure(0)}>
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

export default function MailArchive() {
  const user = useCurrentUser()
  const mobile = useIsMobile()
  const [jobs, setJobs] = useState([])
  const [years, setYears] = useState([])
  const [at, setAt] = useState('')
  const [unfold, setUnfold] = useState(new Set())
  const [f, setF] = useState({ q: '', year: '', files: false, oldest: false })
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
  const gone = (id) => { setRows((r) => (r || []).filter((x) => x.id !== id)); setTotal((t) => Math.max(0, t - 1)); setOpen(null) }

  const side = (
    <aside className="ma-side">
      <button type="button" className={`ma-all ${at === '' ? 'on' : ''}`} onClick={() => pick('')}>
        <span className="ma-all-ico" aria-hidden="true">✦</span><span className="grow">Everything</span><span className="ma-n">{all.toLocaleString('en-GB')}</span>
      </button>
      {tree.map((a) => {
        const k = kindOf(a.email)
        return (
          <section key={a.email} className="ma-acct" style={{ '--k1': k.color, '--k2': k.c2 }}>
            <button type="button" className={`ma-acct-head ${at === `${a.email}|` ? 'on' : ''}`} onClick={() => pick(`${a.email}|`)}>
              <Sign email={a.email} big />
              <span className="grow ma-acct-txt"><b>{k.name}</b><small>{a.email}</small></span>
              <span className="ma-n">{a.total.toLocaleString('en-GB')}</span>
            </button>
            <div className="ma-tree"><Tree nodes={a.nodes} at={at} open={unfold} onPick={pick} onFold={fold} /></div>
          </section>
        )
      })}
      {yearList.length > 0 && (
        <section className="ma-years">
          <h3>Years</h3>
          <button type="button" className={`ma-year ${!f.year ? 'on' : ''}`} onClick={() => set({ year: '' })}><b>All</b></button>
          {yearList.map(([y, n]) => (
            <button key={y} type="button" className={`ma-year ${String(f.year) === String(y) ? 'on' : ''}`} onClick={() => set({ year: y || '' })}>
              <b>{y || 'Undated'}</b><i style={{ '--w': `${Math.max(4, (n / most) * 100)}%` }} /><span>{n.toLocaleString('en-GB')}</span>
            </button>
          ))}
        </section>
      )}
    </aside>
  )

  const list = (
    <div className="ma-list">
      {err && <p className="ma-err">{err}</p>}
      {rows === null && !err && <div className="ma-skel list"><i /><i /><i /><i /><i /></div>}
      {rows?.length === 0 && <p className="muted ma-wait">No mail matches.</p>}
      {groups.map((g) => (
        <div key={g.m} className="ma-month">
          <h4>{g.m}</h4>
          {g.rows.map((r) => {
            const k = kindOf(r.email)
            const name = r.from_name || r.from_addr || 'Unknown'
            return (
              <button key={r.id} type="button" className={`ma-row ${open?.id === r.id ? 'on' : ''}`} style={{ '--k1': k.color, '--k2': k.c2 }} onClick={() => setOpen(r)}>
                <Face name={name} />
                <span className="ma-row-main">
                  <span className="ma-row-top"><b className="ma-from">{name}</b><span className="ma-date">{short(r.sent_at)}</span></span>
                  <span className="ma-subj">{r.has_files && <span className="ma-clip" aria-label="With files">📎</span>}{r.subject || 'No subject'}</span>
                  <span className="ma-row-where"><Sign email={r.email} /> {k.name} · {folderName(r.folder)}</span>
                </span>
              </button>
            )
          })}
        </div>
      ))}
      {rows && rows.length < total && (
        <div className="ma-more"><button type="button" className="ma-glass-btn" disabled={more} onClick={async () => { setMore(true); await load(rows.length); setMore(false) }}>{more ? 'Loading…' : 'Show more'}</button></div>
      )}
    </div>
  )

  return (
    <div className="ma-page">
      <div className="ma-top">
        <span className="ma-logo" aria-hidden="true">✉</span>
        <h1>Mail Archive</h1>
        <label className="ma-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search subject, sender, recipient" value={f.q} onChange={(e) => set({ q: e.target.value })} aria-label="Search the archive" />
        </label>
        <button type="button" className={`ma-pill ${f.files ? 'on' : ''}`} onClick={() => set({ files: !f.files })}>📎 With files</button>
        <button type="button" className="ma-pill" onClick={() => set({ oldest: !f.oldest })}>{f.oldest ? '↑ Oldest first' : '↓ Newest first'}</button>
        <span className="ma-count">
          <b>{total.toLocaleString('en-GB')}</b> {total === 1 ? 'mail' : 'mails'}
          {working.map((j) => <span key={j.id} className="ma-job" style={{ '--k1': kindOf(j.email).color }}><Sign email={j.email} /> {kindOf(j.email).name} · {j.state === 'count' ? 'waiting' : j.state === 'copy' ? 'copying' : 'emptying the server'}</span>)}
        </span>
      </div>
      <div className={`ma-body ${mobile ? '' : 'three'}`}>
        {side}
        {list}
        {!mobile && (open ? <Reader key={open.id} row={open} onGone={gone} /> : <div className="ma-none"><span className="ma-none-ico" aria-hidden="true">✉</span><span>Pick a mail to read it.</span></div>)}
      </div>
      {mobile && <Modal open={!!open} title="Mail" onClose={() => setOpen(null)}>{open && <Reader key={open.id} row={open} onGone={gone} />}</Modal>}
    </div>
  )
}
