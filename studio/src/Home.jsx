/* RoarSet's home: the projects, one to one with the hub's Home (src/pages/Dashboard.jsx, same classes, same CSS):
   the team's faces and every control in one glass row, Active | Delivered | All, the categories as a pill menu,
   Date | Name | Client, cards or a list, search, New project; the tiles with Edit, Duplicate and Delete on hover;
   the count and the size slider at the foot. No tool menu here: the tools live inside a project. */
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Act, Button, Confirm, Empty, Field, Input, Modal, Textarea, useIsMobile, useToast } from './ui.jsx'
import { slideOut, stillMotion } from '../../src/lib/glide.js'
import { useStudio } from './store.jsx'
import { CATEGORIES, emptyProject, planOf, seatsOf, uid } from './data.js'
import { PlanPicker, Wordmark } from './Login.jsx'
import { sampleProjects } from './samples.js'
import { CoverFramer, loadSource } from './Cover.jsx'

const fmtDate = (iso) => { try { return new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) } catch { return iso } }
export const initialsOf = (name) => (name || '').split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase()
const nameParts = (p) => ({ artist: p.artist || '', shortTitle: p.shortTitle ?? p.title ?? '' })
const joinName = (a, t) => [a.trim(), t.trim()].filter(Boolean).join(' - ')

const TOOL_ICONS = {
  edit: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></svg>,
  copy: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></svg>,
  trash: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" /></svg>,
}
const FILTER_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
const YEAR_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>
const VIEW_I = {
  grid: <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="5.5" height="5.5" rx="1.5" /><rect x="11.5" y="3" width="5.5" height="5.5" rx="1.5" /><rect x="3" y="11.5" width="5.5" height="5.5" rx="1.5" /><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.5" /></g></svg>,
  list: <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 5h10M7 10h10M7 15h10" /><circle cx="3.6" cy="5" r=".9" fill="currentColor" /><circle cx="3.6" cy="10" r=".9" fill="currentColor" /><circle cx="3.6" cy="15" r=".9" fill="currentColor" /></g></svg>,
}

/* A pill that opens a short menu (the hub's PillMenu) */
export function PillMenu({ label, count, items, value, onPick, className = '', icon = null, picked = false }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const out = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    const key = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', out)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key) }
  }, [open])
  return (
    <div className={`pill-menu ${className}`} ref={ref}>
      {icon ? (
        <button type="button" className={`pm-btn pm-ico${open ? ' open' : ''}${picked ? ' picked' : ''}`} aria-haspopup="menu" aria-expanded={open} aria-label={label} title={label} onClick={() => setOpen((o) => !o)}>{icon}</button>
      ) : (
        <button type="button" className={`chip pm-btn${open ? ' open' : ''}`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span>{label}</span>
          {count != null && <small>{count}</small>}
          <svg className="pm-caret" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      )}
      {open && (
        <div className="pm-list" role="menu">
          {items.map(([k, l, n]) => (
            <button key={k} type="button" role="menuitemradio" aria-checked={value === k} className={value === k ? 'on' : ''} onClick={() => { onPick(k); setOpen(false) }}>
              <span>{l}</span>
              {n != null && <small>{n}</small>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* A glass drop-down inside a form field (no native select) */
function GlassPick({ value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const out = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', out)
    return () => document.removeEventListener('pointerdown', out)
  }, [open])
  return (
    <span className="rs-pick pill-menu" ref={ref}>
      <button type="button" className="input rs-pick-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span>{value}</span>
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <span className="pm-list rs-pick-list" role="listbox">
          {options.map((o) => (
            <button key={o} type="button" role="option" aria-selected={o === value} className={o === value ? 'on' : ''} onClick={() => { onChange(o); setOpen(false) }}><span>{o}</span></button>
          ))}
        </span>
      )}
    </span>
  )
}

function ProjectForm({ value, onChange }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value })
  const parts = nameParts(value)
  const setPart = (k) => (e) => {
    const next = { ...parts, [k]: e.target.value }
    onChange({ ...value, ...next, title: joinName(next.artist, next.shortTitle) })
  }
  const file = useRef(null)
  const main = useRef(null)
  const [ch, setCh] = useState(0)
  useEffect(() => {
    const el = main.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => setCh(Math.round(el.getBoundingClientRect().height)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const delivered = value.status === 'Delivered'
  const [framing, setFraming] = useState(null)
  // a cover chosen before framing came in has no picture of its own kept: its square is reframed instead
  const reframe = () => setFraming({ src: value.coverSrc || value.coverThumb, frame: value.coverSrc ? value.coverFrame : null })
  return (
    <div className="stack pform">
      {framing && <CoverFramer src={framing.src} frame={framing.frame} onClose={() => setFraming(null)}
        onDone={(thumb, frame) => { onChange({ ...value, coverThumb: thumb, coverSrc: framing.src, coverFrame: frame }); setFraming(null) }} />}
      <div className="pform-hero" style={ch ? { '--ch': `${ch}px` } : undefined}>
        <div className="pform-cover">
          <input ref={file} type="file" accept="image/*" hidden onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) setFraming({ src: await loadSource(f), frame: null }) }} />
          <button type="button" className="pform-cover-pick" onClick={() => file.current?.click()} title={value.coverThumb ? 'Change the cover' : 'Choose a cover image'}>
            {value.coverThumb ? <img src={value.coverThumb} alt="" /> : (
              <span className="pform-cover-empty">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="m4 17 5-5 4 4 3-3 4 4" /></svg>
                <small>Cover</small>
              </span>
            )}
          </button>
          {value.coverThumb && (
            <span className="pform-cover-acts">
              <button type="button" className="pform-ico" onClick={reframe} title="Move, scale, reframe" aria-label="Reframe the cover">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" /></svg>
              </button>
              <button type="button" className="pform-ico danger" onClick={() => onChange({ ...value, coverThumb: '', coverSrc: '', coverFrame: null })} title="Remove the cover" aria-label="Remove the cover">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16" /><path d="M10 11v6M14 11v6" /><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" /><path d="M9 7V4h6v3" /></svg>
              </button>
            </span>
          )}
        </div>
        <div className="pform-main" ref={main}>
          <div className="row-2">
            <Field label="Artist / Client"><Input value={parts.artist} onChange={setPart('artist')} autoFocus placeholder="Optional" /></Field>
            <Field label="Title"><Input value={parts.shortTitle} onChange={setPart('shortTitle')} placeholder="The film's title" /></Field>
          </div>
          <div className="row-2">
            <div className="field"><span className="field-label">Category</span><GlassPick value={value.category} options={CATEGORIES} onChange={(category) => onChange({ ...value, category })} /></div>
            <Field label="Shoot day"><Input type="date" value={value.startDate} onChange={set('startDate')} /></Field>
          </div>
        </div>
      </div>
      <div className={value.isNew ? '' : 'pform-row'}>
        <Field label="Client / label"><Input value={value.client} onChange={set('client')} placeholder="Optional" /></Field>
        {!value.isNew && (
          <label className={`field pform-done${delivered ? ' on' : ''}`} title="A delivered project leaves the main list">
            <span className="field-label">Status</span>
            <span className="pform-done-row">
              <span>{delivered ? 'Delivered' : 'In work'}</span>
              <input type="checkbox" role="switch" className="pform-switch" checked={delivered} onChange={(e) => onChange({ ...value, status: e.target.checked ? 'Delivered' : 'Active' })} aria-label="Delivered" />
            </span>
          </label>
        )}
      </div>
      <Field label="Notes"><Textarea rows={2} value={value.notes} onChange={set('notes')} placeholder="Optional" /></Field>
    </div>
  )
}

/* The studio: its plan and seats, the people in it, invite by email (the payer, or an admin, only) */
function StudioWindow({ open, onClose }) {
  const { studio, members, me, invite, removeMember, setPlan, renameStudio, backend } = useStudio()
  const toast = useToast()
  const [email, setEmail] = useState('')
  const [name, setName] = useState(studio?.name || '')
  useEffect(() => { if (open) setName(studio?.name || '') }, [open, studio?.name])
  if (!studio) return null
  const manager = me && ['owner', 'admin'].includes(me.role)
  const cap = seatsOf(studio)
  const plan = planOf(studio.plan)
  const send = async (e) => {
    e.preventDefault()
    try { await invite(email); toast(`${email.trim()} can now sign up and join`, 'ok'); setEmail('') } catch (err) { toast(err.message, 'error') }
  }
  const trialDays = studio.status === 'trialing' && studio.trialEnds ? Math.max(0, Math.ceil((Date.parse(studio.trialEnds) - Date.now()) / 864e5)) : null
  return (
    <Modal open={open} title="Studio" onClose={onClose} className="rs-studio-win"
      footer={<Button variant="primary" onClick={onClose}>Done</Button>}>
      <div className="stack">
        <div className="rs-studio-top">
          <Field label="Studio name"><Input value={name} disabled={!manager} onChange={(e) => setName(e.target.value)} onBlur={() => { if (name.trim() && name !== studio.name) renameStudio(name.trim()) }} /></Field>
          <div className="rs-seat-meter" title={`${members.length} of ${cap === Infinity ? 'unlimited' : cap} seats`}>
            <b>{members.length}</b><span>/ {cap === Infinity ? '∞' : cap}</span>
            <small>{plan.name}{trialDays != null ? ` · ${trialDays} days free left` : ''}</small>
          </div>
        </div>
        {manager && (
          <Field label="Plan" hint={backend === 'local' ? 'Preview: the plan changes at once. With the database on, it changes through checkout.' : 'The plan changes through checkout.'}>
            <PlanPicker value={studio.plan} used={members.length} onPick={async (p) => { try { await setPlan(p); toast(`Plan: ${planOf(p).name}`, 'ok') } catch (err) { toast(err.message, 'error') } }} />
          </Field>
        )}
        <div className="field">
          <span className="field-label">People</span>
          <div className="rs-people">
            {members.map((m) => (
              <div key={m.id} className="rs-person">
                <span className="me-ava">{initialsOf(m.name || m.email)}</span>
                <span className="rs-person-t"><b>{m.name || m.email}</b><small>{[m.name && m.email, m.status === 'invited' && 'Invited, not signed up yet'].filter(Boolean).join(' · ')}</small></span>
                <span className={`rs-role ${m.role}`}>{m.role === 'owner' ? 'Owner' : m.role === 'admin' ? 'Admin' : 'Member'}</span>
                {manager && m.role !== 'owner' && (
                  <Confirm className="pt-btn pt-del" title="Remove" aria-label={`Remove ${m.email}`} label="Remove" onConfirm={() => removeMember(m.id)}>{TOOL_ICONS.trash}</Confirm>
                )}
              </div>
            ))}
          </div>
        </div>
        {manager && (
          <form className="rs-invite" onSubmit={send}>
            <Input type="email" placeholder="Invite by email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={members.length >= cap} />
            <Act icon="mail" label="Invite" main type="submit" disabled={!email.trim() || members.length >= cap} />
          </form>
        )}
        {members.length >= cap && manager && <p className="muted small">Every seat is taken. A bigger plan gives more.</p>}
      </div>
    </Modal>
  )
}

function AccountMenu({ onStudio, onSamples }) {
  const { user, signOut } = useStudio()
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return
    const out = (e) => { if (!ref.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', out)
    return () => document.removeEventListener('pointerdown', out)
  }, [open])
  return (
    <div className="pill-menu rs-account" ref={ref}>
      <button type="button" className={`pm-btn pm-ico rs-me${open ? ' open' : ''}`} aria-haspopup="menu" aria-expanded={open} title={user?.email} aria-label="Account" onClick={() => setOpen((o) => !o)}>
        <span>{initialsOf(user?.name || user?.email)}</span>
      </button>
      {open && (
        <div className="pm-list rs-account-list" role="menu">
          <div className="rs-account-who"><b>{user?.name}</b><small>{user?.email}</small></div>
          <button type="button" role="menuitem" onClick={() => { setOpen(false); onStudio() }}><span>Studio, plan and people</span></button>
          <button type="button" role="menuitem" onClick={() => { setOpen(false); onSamples() }}><span>Add 5 sample projects</span></button>
          <button type="button" role="menuitem" onClick={async () => { await signOut(); nav('/login') }}><span>Sign out</span></button>
        </div>
      )}
    </div>
  )
}

const yearOf = (p) => String(p.startDate || p.createdAt || '').slice(0, 4)
const projectDate = (p) => p.startDate || (p.createdAt || '').slice(0, 10)
const clientOf = (p) => String(p.client || p.artist || '').trim() || '￿'
const SORTS = {
  date: (a, b) => projectDate(b).localeCompare(projectDate(a)) || (b.updatedAt || '').localeCompare(a.updatedAt || ''),
  name: (a, b) => (a.title || '').localeCompare(b.title || '', ['el', 'en'], { sensitivity: 'base', numeric: true }),
  client: (a, b) => clientOf(a).localeCompare(clientOf(b), ['el', 'en'], { sensitivity: 'base', numeric: true }) || SORTS.date(a, b),
}
const keep = (k, v) => { try { localStorage.setItem(k, v) } catch { /* private window */ } }
const kept = (k, d) => { try { return localStorage.getItem(k) || d } catch { return d } }

export default function Home() {
  const { studio, members, projects: all, me, user, saveProject, deleteProject } = useStudio()
  const toast = useToast()
  const mobile = useIsMobile()
  const [draft, setDraft] = useState(null)
  const [studioOpen, setStudioOpen] = useState(false)
  const at = (() => { try { return JSON.parse(kept('rs_home_at', '{}')) } catch { return {} } })()
  const [filter, setFilter] = useState(at.filter || 'All')
  const [mode, setMode] = useState(['delivered', 'all'].includes(at.mode) ? at.mode : 'active')
  const [year, setYear] = useState(at.year || 'all')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState(() => kept('rs_home_sort', 'date'))
  const pickSort = (v) => { setSort(v); keep('rs_home_sort', v) }
  const [view, setView] = useState(() => kept('rs_home_view', 'grid'))
  const pickView = (v) => { setView(v); keep('rs_home_view', v) }
  const [pz, setPz] = useState(() => { const v = Number(kept('rs_home_pz', '1')); return v >= 0.7 && v <= 1.5 ? v : 1 })
  const pickPz = (v) => { setPz(v); keep('rs_home_pz', String(v)) }
  useEffect(() => keep('rs_home_at', JSON.stringify({ filter, mode, year })), [filter, mode, year])
  const canEdit = !!me

  const plain = (v) => String(v || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const needle = plain(q.trim())
  const searching = !!needle
  const showDelivered = mode === 'delivered'
  const showAll = mode === 'all'
  const projects = all
    .filter((p) => searching || filter === 'All' || p.category === filter)
    .filter((p) => !searching || [p.title, p.artist, p.shortTitle, p.client, p.category].some((v) => plain(v).includes(needle)))
    .sort((!mobile && SORTS[sort]) || SORTS.date)
  const active = projects.filter((p) => p.status !== 'Delivered')
  const closed = projects.filter((p) => p.status === 'Delivered')
  const shown = searching ? [...active, ...closed] : showAll ? projects.filter((p) => year === 'all' || yearOf(p) === year) : showDelivered ? closed.filter((p) => year === 'all' || yearOf(p) === year) : active

  const slideRef = useRef(null)
  const [slide, setSlide] = useState('')
  const slideTimer = useRef(0)
  useEffect(() => () => clearTimeout(slideTimer.current), [])
  const slideTo = (dir) => {
    if (!slideOut(slideRef.current, dir)) return
    setSlide(dir)
    clearTimeout(slideTimer.current)
    slideTimer.current = setTimeout(() => setSlide(''), 360)
  }
  const CAT_ORDER = ['All', ...CATEGORIES]
  const pickTab = (c) => {
    if (c === filter) return
    if (!stillMotion()) slideTo(CAT_ORDER.indexOf(c) > CAT_ORDER.indexOf(filter) ? 'next' : 'prev')
    setFilter(c)
  }
  const MODES = ['active', 'delivered', 'all']
  const pickStatus = (m) => {
    if (m === mode) return
    if (!stillMotion()) slideTo(MODES.indexOf(m) > MODES.indexOf(mode) ? 'next' : 'prev')
    setMode(m)
  }
  const pickYear = (y) => {
    if (y === year) return
    if (!stillMotion()) slideTo(y === 'all' || (year !== 'all' && y < year) ? 'next' : 'prev')
    setYear(y)
  }
  const inMode = (p) => showAll || (showDelivered ? p.status === 'Delivered' : p.status !== 'Delivered')
  const liveAll = all.filter(inMode)
  const catCount = (c) => liveAll.filter((p) => c === 'All' || p.category === c).length
  const catItems = CAT_ORDER.filter((c) => c === 'All' || c === filter || catCount(c) > 0).map((c) => [c, c === 'All' ? 'All categories' : c, catCount(c)])
  const deliveredYears = [...new Set(all.filter((p) => (showAll || p.status === 'Delivered') && (filter === 'All' || p.category === filter)).map(yearOf).filter(Boolean))].sort().reverse()

  const fresh = () => ({ ...emptyProject(), isNew: true })
  // five full projects to look around with (Alex, 14 Dec): scenes, shoot days, crew, cast, places, budget
  const addSamples = async () => {
    try {
      for (const p of sampleProjects()) await saveProject(p)
      setMode('active'); setFilter('All'); setQ('')
      toast('5 sample projects added', 'ok')
    } catch (e) { toast(`Could not add them: ${e.message}`, 'error') }
  }
  const save = async () => {
    if (!draft.title.trim()) return toast('Give the project a title.', 'error')
    const { isNew, ...p } = draft
    try {
      await saveProject(p)
      toast(isNew ? 'Project created' : 'Project saved', 'ok')
      setDraft(null)
    } catch (e) { toast(`Could not save: ${e.message}`, 'error') }
  }
  const [duping, setDuping] = useState('')
  const duplicate = async (p) => {
    setDuping(p.id)
    try {
      const copy = { ...structuredClone(p), id: uid(), title: `${p.title} (copy)`, shortTitle: `${nameParts(p).shortTitle} (copy)`, createdAt: new Date().toISOString() }
      await saveProject(copy)
      toast(`Copied as "${copy.title}"`, 'ok')
    } catch (e) { toast(`Could not duplicate: ${e.message}`, 'error') } finally { setDuping('') }
  }
  const remove = async (p) => {
    try { await deleteProject(p.id); toast('Project deleted') } catch (e) { toast(`Could not delete: ${e.message}`, 'error') }
  }

  const tools = (p) => canEdit && (
    <div className="ptile-acts" onClick={(e) => e.preventDefault()}>
      <button className="pt-btn" onClick={() => setDraft({ ...p })} title="Edit" aria-label="Edit">{TOOL_ICONS.edit}</button>
      <button className={`pt-btn${duping === p.id ? ' busy' : ''}`} disabled={!!duping} onClick={() => duplicate(p)} title="Duplicate" aria-label="Duplicate">{duping === p.id ? '…' : TOOL_ICONS.copy}</button>
      <Confirm className="pt-btn pt-del" title="Delete" aria-label="Delete" onConfirm={() => remove(p)}>{TOOL_ICONS.trash}</Confirm>
    </div>
  )
  const tile = (p, grey) => (
    <Link key={p.id} to={`/p/${p.id}`} className={`ptile ${grey ? 'grey' : ''}`}>
      <span className={`ptile-cover ${p.coverThumb ? '' : 'none'}`}>{p.coverThumb ? <img src={p.coverThumb} alt="" loading="lazy" /> : <span className="ptile-mark" aria-hidden="true" />}</span>
      <span className="ptile-info">
        <strong title={p.title}>{p.title || 'Untitled'}</strong>
        {p.category && <small>{p.category}</small>}
      </span>
      {tools(p)}
    </Link>
  )
  const row = (p, grey) => (
    <Link key={p.id} to={`/p/${p.id}`} className={`project-row ${grey ? 'grey' : ''}`}>
      <span className="pr-thumb">{p.coverThumb ? <img src={p.coverThumb} alt="" /> : <span className="slate-bar" />}</span>
      <span className="pr-main">
        <strong title={p.title}>{p.title}</strong>
        <span className="muted small">{[p.client].filter(Boolean).join(' · ')}</span>
      </span>
      <span className="pr-cat">{p.category}</span>
      <span className="pr-date muted small">{p.startDate ? fmtDate(p.startDate) : ''}</span>
    </Link>
  )
  const listOf = (list, grey) => (view === 'list'
    ? <div className="project-list">{list.map((p) => row(p, grey(p)))}</div>
    : <div className="ptile-grid" style={{ '--pz': pz }}>{list.map((p) => tile(p, grey(p)))}</div>)
  const greyOf = (p) => (searching ? p.status === 'Delivered' : showDelivered)
  const byClient = !mobile && sort === 'client'
    ? [...new Set(shown.map(clientOf))].map((c) => [c === '￿' ? 'No client' : c, shown.filter((p) => clientOf(p) === c)])
    : null
  const byYear = (showDelivered || showAll) && !searching && year === 'all' && !byClient
    ? [...new Set(shown.map(yearOf))].sort().reverse().map((y) => [y, shown.filter((p) => yearOf(p) === y)])
    : null
  const groups = byClient || byYear

  const deliveredCount = all.filter((p) => p.status === 'Delivered').length
  const toolbarActions = (
    <div className="toolbar-actions">
      {!mobile && (
        <span className="sort-by">
          <span className="muted small">Sort by</span>
          <span className="segmented small" title="Sort by">
            <button className={sort === 'date' ? 'on' : ''} onClick={() => pickSort('date')}>Date</button>
            <button className={sort === 'name' ? 'on' : ''} onClick={() => pickSort('name')}>Name</button>
            <button className={sort === 'client' ? 'on' : ''} onClick={() => pickSort('client')}>Client</button>
          </span>
        </span>
      )}
      {mobile ? (
        <button type="button" className="pm-ico view-flip" onClick={() => pickView(view === 'grid' ? 'list' : 'grid')} aria-label={view === 'grid' ? 'Show as a list' : 'Show as cards'} title={view === 'grid' ? 'List' : 'Cards'}>{view === 'grid' ? VIEW_I.list : VIEW_I.grid}</button>
      ) : (
        <span className="segmented small view-pick" title="View">
          <button type="button" className={view === 'grid' ? 'on' : ''} onClick={() => pickView('grid')} aria-label="Cards" title="Cards">{VIEW_I.grid}</button>
          <button type="button" className={view === 'list' ? 'on' : ''} onClick={() => pickView('list')} aria-label="List" title="List">{VIEW_I.list}</button>
        </span>
      )}
      <Input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="input search" />
      {canEdit && <span className="home-new"><Act icon="plus" label="New project" main onClick={() => setDraft(fresh())} /></span>}
      {!mobile && <AccountMenu onStudio={() => setStudioOpen(true)} onSamples={addSamples} />}
    </div>
  )
  const categoryChips = (
    <>
      {(!mobile || mode !== 'active' || deliveredCount > 0) && (
        <div className="segmented small home-status">
          <button type="button" className={mode === 'active' ? 'on' : ''} onClick={() => pickStatus('active')} title="Projects still in work">Active <small>{all.length - deliveredCount}</small></button>
          <button type="button" className={showDelivered ? 'on' : ''} onClick={() => pickStatus('delivered')} title="Delivered projects">Delivered <small>{deliveredCount}</small></button>
          <button type="button" className={showAll ? 'on' : ''} onClick={() => pickStatus('all')} title="Every project, in work and delivered">All <small>{all.length}</small></button>
        </div>
      )}
      {(showDelivered || showAll) && deliveredYears.length > 0 && (
        <PillMenu className="year-menu" label={year === 'all' ? 'All years' : year} value={year} onPick={pickYear} icon={mobile ? YEAR_I : null} picked={year !== 'all'}
          items={[['all', 'All years'], ...deliveredYears.map((y) => [y, y, all.filter((p) => (showAll || p.status === 'Delivered') && yearOf(p) === y && (filter === 'All' || p.category === filter)).length])]} />
      )}
      <PillMenu className="cat-menu" label={filter === 'All' ? 'All categories' : filter} count={catCount(filter)} icon={mobile ? FILTER_I : null} picked={filter !== 'All'} value={filter} onPick={pickTab} items={catItems} />
    </>
  )

  const team = members.filter((m) => m.status === 'active')
  // on a phone the team is a slim bar of small faces with an arrow that opens them (the hub's way)
  const [teamOpen, setTeamOpen] = useState(() => kept('rs_team_open', '0') === '1')
  const flipTeam = () => setTeamOpen((v) => { keep('rs_team_open', v ? '0' : '1'); return !v })
  return (
    <>
      {mobile && (
        <header className="rs-mtop">
          <Wordmark small />
          <AccountMenu onStudio={() => setStudioOpen(true)} onSamples={addSamples} />
        </header>
      )}
      <section className={`panel team-strip-panel rs-top${mobile ? (teamOpen ? ' team-open' : ' team-dots') : ''}`}>
        <div className="team-strip-head muted small" />
        <div className="team-strip-row">
          {!mobile && <span className="rs-top-mark" title={studio?.name}><Wordmark small /><small>{studio?.name}</small></span>}
          <div className={`team-strip${mobile && teamOpen ? ' all' : ''}`} onClick={mobile && !teamOpen ? (e) => { e.preventDefault(); flipTeam() } : undefined}>
            {team.map((m) => (
              <button type="button" key={m.id} className="team-chip rs-chip" title={`${m.name || m.email}${m.userId === user?.id ? ' · you' : ''}`} onClick={() => (!mobile || teamOpen) && setStudioOpen(true)}>
                <span className="team-chip-pic"><span className="team-chip-photo"><span className="team-chip-initials">{initialsOf(m.name || m.email)}</span></span></span>
                <span className="team-chip-name">{(m.name || m.email).split(/[\s@]/)[0]}</span>
              </button>
            ))}
          </div>
          {mobile && (
            <button type="button" className="team-fold" onClick={flipTeam} aria-expanded={teamOpen} aria-label={teamOpen ? 'Fold the team' : `Show the team, ${team.length}`} title={teamOpen ? 'Fold' : 'Show the team'}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          )}
          {!mobile && <div className="home-actions home-toolbar">{categoryChips}{toolbarActions}</div>}
        </div>
      </section>
      {mobile && <div className="toolbar home-toolbar">{categoryChips}{toolbarActions}</div>}

      <div className="glide-box" ref={slideRef}>
        <div key={`${filter}|${mode}|${year}|${view}`} className={`glide-in${slide ? ` in-${slide}` : ''}`}>
          {shown.length === 0 ? (
            <Empty
              title={searching ? 'Nothing matches' : showDelivered ? 'No delivered projects here' : all.length ? 'Nothing matches' : 'No projects yet'}
              action={canEdit && !all.length && <span className="rs-empty-acts"><Button variant="primary" onClick={() => setDraft(fresh())}>Create the first project</Button><Button variant="ghost" onClick={addSamples}>Add 5 sample projects</Button></span>}
            >
              {searching ? 'No project, live or delivered, has that in its name, client or category.' : showDelivered ? 'A project moves here when its status is set to Delivered.' : all.length ? 'Try another category or search term.' : 'A project holds its script, shot list, storyboard, light plan, ordino and budget.'}
            </Empty>
          ) : groups && mobile && !byClient
            ? listOf(groups.flatMap(([, list]) => list), greyOf)
            : groups
              ? groups.map(([y, list]) => (
                <section key={y} className="year-group">
                  <h3 className="year-head"><span>{y || 'No date'}</span></h3>
                  {listOf(list, greyOf)}
                </section>
              ))
              : listOf(shown, greyOf)}
        </div>
      </div>
      {!mobile && shown.length > 0 && (
        <div className="ptile-foot">
          <span className="ptile-count">{shown.length} {shown.length === 1 ? 'project' : 'projects'}</span>
          {view !== 'list' && (
            <input className="ptile-zoom" type="range" min="0.7" max="1.5" step="0.01" value={pz} aria-label="Size of the projects" title="Size of the projects · double click for the usual size"
              style={{ '--p': `${((pz - 0.7) / 0.8) * 100}%` }} onChange={(e) => pickPz(Number(e.target.value))} onDoubleClick={() => pickPz(1)} />
          )}
        </div>
      )}

      <Modal open={!!draft} title={draft?.isNew ? 'New project' : 'Edit project'} className="pform-win" onClose={() => setDraft(null)}
        footer={<><Button variant="ghost" onClick={() => setDraft(null)}>Cancel</Button><Button variant="primary" onClick={save}>{draft?.isNew ? 'Create project' : 'Save changes'}</Button></>}>
        {draft && <ProjectForm value={draft} onChange={setDraft} />}
      </Modal>
      <StudioWindow open={studioOpen} onClose={() => setStudioOpen(false)} />
    </>
  )
}
