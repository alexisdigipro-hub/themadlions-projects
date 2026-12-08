import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Button, Modal, useIsMobile, useToast } from '../components/ui.jsx'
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

function Reader({ row, onGone, onClose, mobile }) {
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
  return (
    <article className="ma-read">
      <header className="ma-read-head">
        {mobile && <button type="button" className="ma-round" aria-label="Back" onClick={onClose}>‹</button>}
        <h2>{mail?.subject || row.subject || 'No subject'}</h2>
      </header>
      <div className="ma-meta">
        <div><b>{who(mail?.from) || row.from_name || row.from_addr}</b> <span className="muted">{mail?.from?.address && mail?.from?.name ? `<${mail.from.address}>` : ''}</span></div>
        {mail?.to?.length > 0 && <div className="muted">To {mail.to.map(who).join(', ')}</div>}
        {mail?.cc?.length > 0 && <div className="muted">Cc {mail.cc.map(who).join(', ')}</div>}
        <div className="muted">{long(mail?.date || row.sent_at)} · {row.email} · {folderName(row.folder)}</div>
      </div>
      <div className="ma-acts">
        <Button variant="ghost" size="sm" onClick={eml}>Download</Button>
        {outside && !images && <Button variant="ghost" size="sm" onClick={() => setImages(true)}>Show Images</Button>}
        <span className="grow" />
        <Button variant={sure ? 'danger' : 'ghost'} size="sm" onClick={remove} onBlur={() => setSure(0)}>
          {sure === 0 ? 'Delete' : sure === 1 ? 'Delete for ever?' : 'Yes, delete it'}
        </Button>
      </div>
      {mail?.files?.length > 0 && (
        <div className="ma-files">{mail.files.map((f) => (
          <button key={f.i} type="button" className="ma-file" onClick={() => file(f)} title="Download">
            <span className="ma-file-ico" aria-hidden="true">⤓</span><span className="ma-file-name">{f.name}</span><span className="muted">{size(f.size)}</span>
          </button>
        ))}</div>
      )}
      {err && <p className="ma-err">{err}</p>}
      {!mail && !err && <p className="muted ma-wait">Opening the mail from pCloud…</p>}
      {mail && <MailFrame mail={mail} images={images} />}
    </article>
  )
}

export default function MailArchive() {
  const user = useCurrentUser()
  const mobile = useIsMobile()
  const [jobs, setJobs] = useState([])
  const [years, setYears] = useState([])
  const [f, setF] = useState({ q: '', email: '', year: '', folder: '', files: false, oldest: false })
  const [rows, setRows] = useState(null)
  const [total, setTotal] = useState(0)
  const [err, setErr] = useState('')
  const [more, setMore] = useState(false)
  const [open, setOpen] = useState(null)
  const asked = useRef(0)

  useEffect(() => {
    if (user?.role !== 'admin') return
    call('jobs').then((j) => setJobs(j.jobs || [])).catch(() => {})
    call('years').then((y) => setYears(y.years || [])).catch(() => {})
  }, [user?.role])

  const load = useCallback(async (from = 0) => {
    const n = ++asked.current
    if (!from) setErr('')
    try {
      const out = await call('list', { ...f, offset: from, limit: PAGE })
      if (n !== asked.current) return
      setTotal(out.total || 0)
      setRows((old) => (from ? [...(old || []), ...out.rows] : out.rows))
    } catch (e) { if (n === asked.current) setErr(e.message) }
  }, [f])
  useEffect(() => {
    if (user?.role !== 'admin') return undefined
    const t = setTimeout(() => load(0), f.q ? 350 : 0)
    return () => clearTimeout(t)
  }, [load, f.q, user?.role])

  const accounts = useMemo(() => [...new Set(years.map((y) => y.email))], [years])
  const yearList = useMemo(() => {
    const m = new Map()
    for (const y of years) if ((!f.email || y.email === f.email) && (!f.folder || y.folder === f.folder)) m.set(y.year, (m.get(y.year) || 0) + Number(y.n))
    return [...m.entries()].sort((a, b) => b[0] - a[0])
  }, [years, f.email, f.folder])
  const folderList = useMemo(() => {
    const m = new Map()
    for (const y of years) if (!f.email || y.email === f.email) m.set(y.folder, (m.get(y.folder) || 0) + Number(y.n))
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }, [years, f.email])
  const all = useMemo(() => years.reduce((s, y) => s + Number(y.n), 0), [years])

  if (user?.role !== 'admin') return <Navigate to="/" replace />
  const set = (patch) => { setF((o) => ({ ...o, ...patch })); setOpen(null) }
  const working = jobs.filter((j) => j.state !== 'done')
  const gone = (id) => { setRows((r) => (r || []).filter((x) => x.id !== id)); setTotal((t) => Math.max(0, t - 1)); setOpen(null) }

  const list = (
    <div className="ma-list">
      {err && <p className="ma-err">{err}</p>}
      {rows === null && !err && <p className="muted ma-wait">Loading the archive…</p>}
      {rows?.length === 0 && <p className="muted ma-wait">No mail matches.</p>}
      <ul className="plain ma-rows">
        {(rows || []).map((r) => (
          <li key={r.id}>
            <button type="button" className={`ma-row ${open?.id === r.id ? 'on' : ''}`} onClick={() => setOpen(r)}>
              <span className="ma-row-top">
                <b className="ma-from">{r.from_name || r.from_addr || 'Unknown'}</b>
                <span className="ma-date">{short(r.sent_at)}</span>
              </span>
              <span className="ma-subj">{r.has_files && <span className="ma-clip" aria-label="With files">📎</span>}{r.subject || 'No subject'}</span>
              <span className="ma-chips">
                {accounts.length > 1 && !f.email && <span className="ma-chip">{r.email}</span>}
                <span className="ma-chip">{folderName(r.folder)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {rows && rows.length < total && (
        <div className="ma-more"><Button variant="ghost" disabled={more} onClick={async () => { setMore(true); await load(rows.length); setMore(false) }}>{more ? 'Loading…' : 'Show more'}</Button></div>
      )}
    </div>
  )

  return (
    <div className="ma-page">
      <div className="ma-top">
        <h1>Mail Archive</h1>
        <input className="input search ma-search" type="search" placeholder="Search subject, sender, recipient" value={f.q} onChange={(e) => set({ q: e.target.value })} aria-label="Search the archive" />
        {accounts.length > 1 && (
          <div className="segmented small">
            <button type="button" className={!f.email ? 'on' : ''} onClick={() => set({ email: '', folder: '' })}>All</button>
            {accounts.map((a) => <button key={a} type="button" className={f.email === a ? 'on' : ''} onClick={() => set({ email: a, folder: '' })}>{a.split('@')[1]?.split('.')[0] || a}</button>)}
          </div>
        )}
        <select className="input ma-sel" value={f.year} onChange={(e) => set({ year: e.target.value })} aria-label="Year">
          <option value="">Every year</option>
          {yearList.map(([y, n]) => <option key={y} value={y || ''}>{y || 'Undated'} · {n.toLocaleString('en-GB')}</option>)}
        </select>
        <select className="input ma-sel" value={f.folder} onChange={(e) => set({ folder: e.target.value })} aria-label="Folder">
          <option value="">Every folder</option>
          {folderList.map(([p, n]) => <option key={p} value={p}>{folderName(p)} · {n.toLocaleString('en-GB')}</option>)}
        </select>
        <button type="button" className={`ma-pill ${f.files ? 'on' : ''}`} onClick={() => set({ files: !f.files })}>📎 With files</button>
        <button type="button" className={`ma-pill ${f.oldest ? 'on' : ''}`} onClick={() => set({ oldest: !f.oldest })}>{f.oldest ? 'Oldest first' : 'Newest first'}</button>
        <span className="ma-count">
          <b>{total.toLocaleString('en-GB')}</b> {total === 1 ? 'mail' : 'mails'}{all > 0 && total !== all ? ` of ${all.toLocaleString('en-GB')}` : ''}
          {working.map((j) => <span key={j.id} className="ma-job">{j.email.split('@')[1]?.split('.')[0]} · {j.state === 'count' ? 'waiting' : j.state === 'copy' ? 'copying' : 'emptying the server'}</span>)}
        </span>
      </div>
      <div className={`ma-body ${open && !mobile ? 'reading' : ''}`}>
        {list}
        {!mobile && (open ? <Reader key={open.id} row={open} onGone={gone} /> : <div className="ma-none muted">Pick a mail to read it.</div>)}
      </div>
      {mobile && <Modal open={!!open} title={open?.subject || 'Mail'} onClose={() => setOpen(null)}>{open && <Reader key={open.id} row={open} onGone={gone} onClose={() => setOpen(null)} />}</Modal>}
    </div>
  )
}
