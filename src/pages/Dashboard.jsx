import { useEffect, useRef, useState } from 'react'
import { trashProject } from '../lib/projectRows.js'
import { remote } from '../lib/supabase.js'
import { Link, useNavigate } from 'react-router-dom'
import { Act, Badge, Button, Confirm, Empty, Field, Input, Modal, Select, Textarea, useIsMobile, useToast } from '../components/ui.jsx'
import { CATEGORIES, can, emptyProject, today, unavailableOn, useCurrentUser, useLive, useStore, visibleProjects } from '../lib/store.jsx'
import { fmtDate } from '../lib/dates.js'
import { projectProgress } from '../lib/progress.js'
import { useCover } from '../components/CoverCropper.jsx'
import { hiddenAfterCategory, projectTabs, tabHidden, toggleTab } from '../lib/tabs.js'
import { canSeeProfileDetails, initialsOf } from './Profile.jsx'
import { isBirthday } from '../lib/profileExtras.js'
import { joinName, nameParts } from '../lib/projectName.js'
import { duplicateProject } from '../lib/duplicate.js'
import { syncShootDay } from '../lib/shootDays.js'
import { slideOut, stillMotion } from '../lib/glide.js'
import { projectTasksFor, pushProjectTasks } from '../lib/autoTasks.js'
import { dropProjectMoney, lineTotal } from '../lib/budget.js'
import DueInvoices from '../components/DueInvoices.jsx'
import { sendAutoNotice } from '../components/Notices.jsx'

/* The row of tab chips: on = shown, struck through = hidden, Overview fixed. Used by the project
   form and by the strip on the Overview, so switching a tab on is one tap either way. */
export function TabPicker({ project, onChange }) {
  const { state } = useStore()
  // onChange gets the fields to store: { hiddenTabs } or, for an opt-in tab, { shownTabs }.
  const flip = (to) => {
    const change = toggleTab(project, to)
    return change
  }
  return (
    <div className="tab-pick">
      {projectTabs(project).map((t) => {
        const on = !tabHidden(project, t.to)
        return (
          <button key={t.to} type="button" className={`chip ${on ? 'on' : ''}`} disabled={t.fixed} aria-pressed={on} onClick={() => onChange(flip(t.to))}>
            {t.label}
          </button>
        )
      })}
    </div>
  )
}


// On a computer the two parts stack, centred (styles.css); a phone still reads "Artist - Title" in one run.
/* The card's hover tools as round glass icons (Alex, 11 Oct: "the buttons above it, 2026") */
const TOOL_ICONS = {
  edit: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></svg>,
  copy: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" /><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" /></svg>,
  trash: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13" /></svg>,
}

/* A pill that opens a short menu (Alex, 26 Nov: "the categories are too many, gather them, a submenu"):
   the choice and its count on the pill, the list under it, Escape or a click outside closes it. */
const FILTER_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
const YEAR_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>
function PillMenu({ label, count, items, value, onPick, className = '', icon = null, picked = false }) {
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
      {/* a round icon on a phone's one row (Alex, 8 Dec), a dot of the accent when something other than All is picked */}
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

const VIEW_I = {
  grid: <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="5.5" height="5.5" rx="1.5" /><rect x="11.5" y="3" width="5.5" height="5.5" rx="1.5" /><rect x="3" y="11.5" width="5.5" height="5.5" rx="1.5" /><rect x="11.5" y="11.5" width="5.5" height="5.5" rx="1.5" /></g></svg>,
  list: <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M7 5h10M7 10h10M7 15h10" /><circle cx="3.6" cy="5" r=".9" fill="currentColor" /><circle cx="3.6" cy="10" r=".9" fill="currentColor" /><circle cx="3.6" cy="15" r=".9" fill="currentColor" /></g></svg>,
}
// the year a project belongs to: its shoot day, else when it was made
const yearOf = (p) => String(p.startDate || p.endDate || p.createdAt || '').slice(0, 4)

/* A long list on a phone, a little at a time (Alex, 24 Dec 2026: the iPhone closed the page going between Active, Delivered
   and All): the first 24 projects, then 24 more each time the foot of the list comes near. A change of list starts over. */
const STEP = 24
function Grow({ list, children }) {
  const [n, setN] = useState(STEP)
  const foot = useRef(null)
  const more = n < list.length
  useEffect(() => {
    const el = foot.current
    if (!more || !el) return undefined
    if (typeof IntersectionObserver === 'undefined') { setN(list.length); return undefined }
    // the margin counts only from the box that scrolls: the page in Safari, .content where that is the one that scrolls;
    // a new watch after every step looks again
    const box = el.closest('.shell > .content')
    const root = box && /auto|scroll/.test(getComputedStyle(box).overflowY) ? box : null
    const io = new IntersectionObserver((seen) => { if (seen.some((x) => x.isIntersecting)) setN((v) => v + STEP) }, { root, rootMargin: '1200px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [n, more, list.length])
  return <>{children(more ? list.slice(0, n) : list)}{more && <div ref={foot} className="grow-foot" aria-hidden="true" />}</>
}

function CardName({ p }) {
  const { artist, shortTitle } = nameParts(p)
  if (!artist) return <span className="pc-name">{shortTitle}</span>
  return <><span className="pc-artist">{artist}</span><span className="pc-sep"> - </span><span className="pc-name">{shortTitle}</span></>
}

export function ProjectForm({ value, onChange }) {
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value })
  const cover = useCover({ value, projectId: value.id, keepSource: !value.isNew, onChange: (patch) => onChange({ ...value, ...patch }) })
  const coverFile = useRef(null)
  // the cover opens a window of the covers already used on other projects, with Upload under them (Alex, 26 Nov: "not
  // straight to choose file: the ones we have uploaded, to pick one, and under them upload"); a cover picked there is
  // the same square picture, tied to no file of the other project (Adjust then works from the square)
  const { state: st } = useStore()
  const [gallery, setGallery] = useState(false)
  const used = []
  const seen = new Set([value.coverThumb])
  for (const p of st.projects || []) if (p.coverThumb && !seen.has(p.coverThumb)) { seen.add(p.coverThumb); used.push(p) }
  const openCover = () => (used.length ? setGallery(true) : coverFile.current?.click())
  // a category switch can bring new tabs (Music, Script…); they start hidden, like everything else
  // a project not made yet keeps every tab on when its category changes; an existing one hides the tabs new to it
  const setCategory = (e) => onChange({ ...value, category: e.target.value, hiddenTabs: value.isNew ? (value.hiddenTabs || []) : hiddenAfterCategory(value, e.target.value) })
  const parts = nameParts(value)
  const setPart = (k) => (e) => {
    const next = { ...parts, [k]: e.target.value }
    onChange({ ...value, ...next, title: joinName(next.artist, next.shortTitle) })
  }
  // laid out again (Alex, 7 Dec: "a proper alignment, no rows for nothing"): the cover a square exactly as tall as the
  // two rows beside it (--ch, measured), Adjust and Remove round icons on the cover itself; the client and, on a saved
  // project, Delivered as a switch side by side on one row; then the notes and the tabs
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
  return (
    <div className="stack pform">
      <div className="pform-hero" style={ch ? { '--ch': `${ch}px` } : undefined}>
        <div className="pform-cover">
          <input ref={coverFile} type="file" accept="image/*" hidden onChange={(e) => { cover.pick(e.target.files?.[0]); e.target.value = '' }} />
          <button type="button" className="pform-cover-pick" onClick={openCover} title={value.coverThumb ? 'Change the cover' : 'Choose a cover image'} style={{ '--pc': value.color }}>
            {value.coverThumb ? <img src={value.coverThumb} alt="" /> : (
              <span className="pform-cover-empty">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><circle cx="9" cy="10" r="1.8" /><path d="m4 17 5-5 4 4 3-3 4 4" /></svg>
                <small>Cover</small>
              </span>
            )}
          </button>
          {value.coverThumb && (
            <span className="pform-cover-acts">
              <button type="button" className="pform-ico" onClick={cover.adjust} title="Adjust the cover" aria-label="Adjust the cover">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2v14a2 2 0 0 0 2 2h14" /><path d="M18 22V8a2 2 0 0 0-2-2H2" /></svg>
              </button>
              <button type="button" className="pform-ico danger" onClick={cover.remove} title="Remove the cover" aria-label="Remove the cover">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16" /><path d="M10 11v6M14 11v6" /><path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" /><path d="M9 7V4h6v3" /></svg>
              </button>
            </span>
          )}
          {cover.modal}
          <Modal open={gallery} title="Choose a cover" onClose={() => setGallery(false)} className="cover-gallery"
            footer={<><Button variant="ghost" onClick={() => setGallery(false)}>Cancel</Button><Button variant="primary" onClick={() => { setGallery(false); coverFile.current?.click() }}>Upload from your computer</Button></>}>
            <div className="cg-grid">
              {used.map((p) => (
                <button key={p.id} type="button" className="cg-tile" title={p.title || ''} onClick={() => { onChange({ ...value, coverThumb: p.coverThumb, coverCrop: null, coverSource: null }); setGallery(false) }}>
                  <img src={p.coverThumb} alt="" loading="lazy" />
                  <span>{p.title || 'Untitled'}</span>
                </button>
              ))}
            </div>
          </Modal>
        </div>
        <div className="pform-main" ref={main}>
          <div className="row-2">
            <Field label="Artist / Client">
              <Input value={parts.artist} onChange={setPart('artist')} autoFocus placeholder="Γιάννης Φακίνος" />
            </Field>
            <Field label="Title">
              <Input value={parts.shortTitle} onChange={setPart('shortTitle')} placeholder="Ματάρες μου" />
            </Field>
          </div>
          <div className="row-2">
            <Field label="Category">
              <Select value={value.category} onChange={setCategory} options={CATEGORIES} />
            </Field>
            {/* Start became Shoot day (Alex, 11 Oct): saving it puts the day in the Calendar and the Ordino */}
            <Field label="Shoot day">
              <Input type="date" value={value.startDate} onChange={set('startDate')} />
            </Field>
          </div>
        </div>
      </div>
      {/* no colour per project any more (Alex, 7 Dec): everything takes the accent. Delivered is a switch beside the
          client on a saved project: a delivered project leaves the main list and its chat is archived */}
      <div className={value.isNew ? '' : 'pform-row'}>
        <Field label="Client / label">
          <Input value={value.client} onChange={set('client')} placeholder="Optional" />
        </Field>
        {!value.isNew && (
          <label className={`field pform-done${delivered ? ' on' : ''}`} title="A delivered project leaves the main list and its chat is archived">
            <span className="field-label">Status</span>
            <span className="pform-done-row">
              <span>{delivered ? 'Delivered' : 'In work'}</span>
              <input type="checkbox" role="switch" className="pform-switch" checked={delivered} onChange={(e) => onChange({ ...value, status: e.target.checked ? 'Delivered' : 'Production' })} aria-label="Delivered" />
            </span>
          </label>
        )}
      </div>
      <Field label="Notes">
        <Textarea rows={2} value={value.notes} onChange={set('notes')} placeholder="Optional" />
      </Field>
      <Field label="Tabs" hint="Tap one to hide it, again to bring it back. A hidden tab keeps its data.">
        <TabPicker project={value} onChange={(patch) => onChange({ ...value, ...patch })} />
      </Field>
    </div>
  )
}

/* The date a project stands for: its Start date when one is set, otherwise its first shoot day,
   otherwise the day it was created. Sorting by the Start date alone sent every project without
   one to the bottom of the grid in a heap, which is what Alex saw as the order going wrong. */
export const projectDate = (p) =>
  p.startDate
  || (p.shootingDays || []).map((d) => d.date).filter(Boolean).sort()[0]
  || (p.createdAt || '').slice(0, 10)

/* Home's two orders. Date: newest first, ties broken by the last change so the order does not
   flicker. Name: A to Z, Greek and Latin each in their own alphabet, accents ignored, numbers
   read as numbers so "Part 2" comes before "Part 10". */
export const SORTS = {
  date: (a, b) => projectDate(b).localeCompare(projectDate(a)) || (b.updatedAt || '').localeCompare(a.updatedAt || ''),
  name: (a, b) => (a.title || '').localeCompare(b.title || '', ['el', 'en'], { sensitivity: 'base', numeric: true }),
  // by client (Alex, 7 Dec), A to Z, the newest first within each; on Home the projects then stand in a group per client
  client: (a, b) => clientOf(a).localeCompare(clientOf(b), ['el', 'en'], { sensitivity: 'base', numeric: true }) || SORTS.date(a, b),
}
// who a project is for: its client, else its artist; '' sorts last
function clientOf(p) { return String(p.client || p.artist || '').trim() || '\uffff' }

export default function Dashboard() {
  const { state, update } = useStore()
  const { online } = useLive()
  const user = useCurrentUser()
  const navigate = useNavigate()
  const toast = useToast()
  const [draft, setDraft] = useState(null)
  // what the page was showing is kept for the visit, so a refresh comes back to it (Alex, 7 Dec)
  const kept = (() => { try { return JSON.parse(localStorage.getItem('tml_home_at') || '{}') } catch { return {} } })()
  const [filter, setFilter] = useState(kept.filter || 'All')
  const [q, setQ] = useState('')
  // Sort by Date or Name (Alex), remembered per device like the other view choices.
  const [sort, setSort] = useState(() => { try { return localStorage.getItem('tml_home_sort') || 'date' } catch { return 'date' } })
  const pickSort = (v) => { setSort(v); try { localStorage.setItem('tml_home_sort', v) } catch { /* private window */ } }
  // Cards or a list (Alex, 26 Nov), kept on this device
  const [view, setView] = useState(() => { try { return localStorage.getItem('tml_home_view') || 'grid' } catch { return 'grid' } })
  const pickView = (v) => { setView(v); try { localStorage.setItem('tml_home_view', v) } catch { /* private window */ } }
  // Delivered by year (Alex, 26 Nov): all years in groups, or one year
  const [year, setYear] = useState(kept.year || 'all')
  const canEdit = can(user, 'projects', 'edit')
  // Sort by is on the computer only (Alex, 8 Oct, took it off the phone): a phone always
  // shows Date, whatever the computer last picked.
  const mobile = useIsMobile()

  // Who's around today: moved here from the old Home page, right above the project list. Alex
  // uses the calendar day-picker (the global Calendar in the sidebar) to see another day's roster.
  const t0 = today()
  const team = (state.users || []).filter((u) => u.active !== false)
  const away = unavailableOn(state.events, t0)
  const stripRef = useRef(null)
  const [allFaces, setAllFaces] = useState(false)
  const [facesHidden, setFacesHidden] = useState(false)
  // on a phone the team is a slim bar of small round faces with an arrow that opens the whole grid (Alex, 8 Dec)
  const [teamOpen, setTeamOpen] = useState(() => { try { return localStorage.getItem('tml_team_open') === '1' } catch { return false } })
  const flipTeam = () => setTeamOpen((v) => { try { localStorage.setItem('tml_team_open', v ? '0' : '1') } catch { /* private window */ } return !v })
  useEffect(() => {
    const el = stripRef.current
    if (!el) return
    const check = () => setFacesHidden(el.scrollHeight - el.clientHeight > 4)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [team.length, allFaces])

  // a new project: the workspace defaults, every tab on (Alex, 27 Oct; before, only Overview)
  const freshProject = () => {
    const base = { ...emptyProject(), title: '', artist: '', shortTitle: '', category: state.settings?.defaultCategory || 'Music Video', budget: { lines: [], contingencyPct: Number(state.settings?.budgetContingency ?? 10), currency: state.settings?.budgetCurrency || 'EUR', cap: '' }, isNew: true }
    // a new project opens with every tab on (Alex, 27 Oct: "when you make a new project I want these tabs on")
    return { ...base, hiddenTabs: [] }
  }

  /* Search looks through every project (Alex, 11 Oct): all categories and the delivered ones too,
     whichever chip is chosen, with accents and capitals ignored (Παπαδόπουλος = παπαδοπουλος). */
  const plain = (v) => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const needle = plain(q.trim())
  const searching = !!needle
  // Delivered is a tab like the others (Alex, 15 Oct): it shows every delivered project, any category
  // and All, the last choice (Alex, 7 Dec: "all the projects in a row, old and new"), with the years as a filter
  const [mode, setMode] = useState(['delivered', 'all'].includes(kept.mode) ? kept.mode : 'active') // active | delivered | all
  useEffect(() => { try { localStorage.setItem('tml_home_at', JSON.stringify({ filter, mode, year })) } catch { /* private window */ } }, [filter, mode, year])
  // the tiles' size, from the slider at the foot (as RoarTransfer Studio's), kept on this device
  const [pz, setPz] = useState(() => { try { const v = Number(localStorage.getItem('tml_home_pz')); return v >= 0.7 && v <= 1.5 ? v : 1 } catch { return 1 } })
  const pickPz = (v) => { setPz(v); try { localStorage.setItem('tml_home_pz', String(v)) } catch { /* private window */ } }
  const showDelivered = mode === 'delivered'
  const showAll = mode === 'all'
  const projects = visibleProjects(state, user)
    // the category holds for the active and the delivered ones alike (Alex, 26 Nov)
    .filter((p) => searching || filter === 'All' || p.category === filter)
    .filter((p) => !searching || [p.title, p.artist, p.shortTitle, p.client, p.category].some((v) => plain(v).includes(needle)))
    .sort((!mobile && SORTS[sort]) || SORTS.date)
  // Delivered projects leave the main grid (Alex): the Delivered tab shows them alone, greyed.
  const active = projects.filter((p) => p.status !== 'Delivered')
  const closed = projects.filter((p) => p.status === 'Delivered')
  // while searching, the live ones first and then the delivered ones, greyed as on their own chip
  const shown = searching ? [...active, ...closed] : showAll ? projects.filter((p) => year === 'all' || yearOf(p) === year) : showDelivered ? closed.filter((p) => year === 'all' || yearOf(p) === year) : active

  // A new category or Active / Delivered slides the projects over, left or right by where it sits.
  const slideRef = useRef(null)
  const [slide, setSlide] = useState('')
  const slideTimer = useRef(0)
  useEffect(() => () => clearTimeout(slideTimer.current), [])
  const slideTo = (dir) => {
    // not on a phone: the slide holds a second copy of the whole list, more than an iPhone's memory takes (24 Dec 2026)
    if (mobile || !slideOut(slideRef.current, dir)) return
    setSlide(dir)
    clearTimeout(slideTimer.current)
    slideTimer.current = setTimeout(() => setSlide(''), 360)
  }
  const current = filter
  const CAT_ORDER = ['All', ...CATEGORIES]
  const pickTab = (c) => {
    if (c === current) return
    if (!stillMotion()) slideTo(CAT_ORDER.indexOf(c) > CAT_ORDER.indexOf(current) ? 'next' : 'prev')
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
  const liveAll = state.projects.filter(inMode)
  const catCount = (c) => liveAll.filter((p) => c === 'All' || p.category === c).length
  // only the categories that hold something, and the one picked (Alex, 26 Nov: fewer)
  const catItems = CAT_ORDER.filter((c) => c === 'All' || c === current || catCount(c) > 0).map((c) => [c, c === 'All' ? 'All categories' : c, catCount(c)])
  const deliveredYears = [...new Set(state.projects.filter((p) => (showAll || p.status === 'Delivered') && (current === 'All' || p.category === current)).map(yearOf).filter(Boolean))].sort().reverse()

  const [duping, setDuping] = useState('')
  /* A deleted project goes to the trash for 30 days (Alex, 22 Dec 2026: "4"; Settings > Data > Deleted projects), with its
     calendar entries, its payments and its jobs. Where supabase/project_trash.sql has not run it is deleted as before. */
  const binProject = async (p) => {
    const left = { finance: { transactions: state.finance?.transactions || [] }, worklog: state.worklog || [] }
    dropProjectMoney(left, p)
    const gone = (was, now) => { const keep = new Set(now.map((x) => x.id)); return (was || []).filter((x) => !keep.has(x.id)).map((x) => x.id) }
    let kept = false
    try {
      if (remote) kept = await trashProject(p.id, { events: (state.events || []).filter((e) => e.projectId === p.id).map((e) => e.id), finance: gone(state.finance?.transactions, left.finance.transactions), worklog: gone(state.worklog, left.worklog) })
    } catch (e) { return toast(`Not deleted: ${e.message}`, 'error') }
    update((s) => {
      dropProjectMoney(s, s.projects.find((x) => x.id === p.id))
      s.projects = s.projects.filter((x) => x.id !== p.id)
      s.events = s.events.filter((e) => e.projectId !== p.id)
      return s
    })
    toast(kept ? 'Project deleted. It waits 30 days in Settings > Data > Deleted projects.' : 'Project deleted')
  }
  const duplicate = async (p) => {
    setDuping(p.id)
    try {
      const { project, shared } = await duplicateProject(p)
      update((s) => {
        s.projects.push(project)
        return s
      })
      toast(shared ? `Copied as "${project.title}". ${shared} file${shared === 1 ? '' : 's'} could not be copied and stay shared with the original.` : `Copied as "${project.title}"`, shared ? 'error' : 'ok')
    } catch (e) {
      toast(`Could not duplicate: ${e.message}`, 'error')
    } finally {
      setDuping('')
    }
  }

  const save = () => {
    if (!draft.title.trim()) return toast('Give the project a title.', 'error')
    const auto = draft.isNew ? projectTasksFor(state, draft) : null
    update((s) => {
      const i = s.projects.findIndex((p) => p.id === draft.id)
      const from = i >= 0 ? s.projects[i].startDate || '' : ''
      if (i >= 0) s.projects[i] = { ...s.projects[i], ...draft, updatedAt: new Date().toISOString() }
      else { const { isNew, ...fresh } = draft; s.projects.push(emptyProject({ ...fresh, code: draft.code || '' })); pushProjectTasks(s, auto) }
      return syncShootDay(s, draft.id, from, draft.startDate || '')
    })
    // the assignee of the task a new Music Video brings gets the usual "New task for you"
    if (auto?.who && auto.who.id !== user?.id) {
      sendAutoNotice(update, { kind: 'taskAssigned', key: `task:${auto.task.id}`, fromId: user?.id, fromName: user?.name, to: [auto.who.id], title: 'New task for you', body: auto.task.title })
    }
    toast(draft.isNew ? (auto ? `Project created · "${auto.task.title}" added to Tasks` : 'Project created') : 'Project saved', 'ok')
    setDraft(null)
  }

  const seesBudget = can(user, 'budget')
  const card = (p, grey) => (
    <Link key={p.id} to={`/p/${p.id}`} className={`project-card ${grey ? 'grey' : ''}`} style={{ '--pc': p.color }}>
      <div className={`project-cover ${p.coverThumb ? 'has-img' : ''}`}>
        {p.coverThumb ? <img src={p.coverThumb} alt="" /> : <span className="slate-bar" />}
        <span className="project-cat">{p.category}</span>
        {/* € when the project has a budget with money in it, for whoever may see budgets (Alex, 16 Oct) */}
        {seesBudget && (p.budget?.lines || []).some((l) => lineTotal(l) > 0) && <span className="project-eur" title="Has a budget" aria-label="Has a budget">€</span>}
      </div>
      <div className="project-progress" title={`${projectProgress(p, state.settings).pct}% done`}><span style={{ width: `${projectProgress(p, state.settings).pct}%` }} /></div>
      <div className="project-body">
        <h3 title={p.title}><CardName p={p} /></h3>
        <div className="project-meta">
          {p.status === 'Delivered' && <Badge>Delivered</Badge>}
          {p.client && <span>{p.client}</span>}
        </div>
        <div className="project-foot">
          <span>{p.scenes.length} scenes</span>
          <span>{p.shootingDays.length} shoot days</span>
          {p.startDate && <span>{fmtDate(p.startDate)}</span>}
        </div>
      </div>
      {canEdit && (
        <div className="project-tools" onClick={(e) => e.preventDefault()}>
          <button className="link pt-btn" onClick={() => setDraft({ ...p })} title="Edit" aria-label="Edit">
            {TOOL_ICONS.edit}
          </button>
          <button className={`link pt-btn${duping === p.id ? ' busy' : ''}`} disabled={!!duping} onClick={() => duplicate(p)} title="Duplicate" aria-label="Duplicate">
            {duping === p.id ? 'Copying…' : TOOL_ICONS.copy}
          </button>
          <Confirm
            className="pt-btn pt-del"
            title="Delete"
            aria-label="Delete"
            onConfirm={() => binProject(p)}
          >
            {TOOL_ICONS.trash}
          </Confirm>
        </div>
      )}
    </Link>
  )

  // a project as RoarTransfer Studio's tile (Alex, 7 Dec), on a computer: a square filled by the cover, the name on a
  // glass label that comes up on hover, the tools as small round buttons at the top right
  const tools = (p) => canEdit && (
    <div className="ptile-acts" onClick={(e) => e.preventDefault()}>
      <button className="pt-btn" onClick={() => setDraft({ ...p })} title="Edit" aria-label="Edit">{TOOL_ICONS.edit}</button>
      <button className={`pt-btn${duping === p.id ? ' busy' : ''}`} disabled={!!duping} onClick={() => duplicate(p)} title="Duplicate" aria-label="Duplicate">{duping === p.id ? '…' : TOOL_ICONS.copy}</button>
      <Confirm
        className="pt-btn pt-del"
        title="Delete"
        aria-label="Delete"
        onConfirm={() => binProject(p)}
      >
        {TOOL_ICONS.trash}
      </Confirm>
    </div>
  )
  const tile = (p, grey) => (
    <Link key={p.id} to={`/p/${p.id}`} className={`ptile ${grey ? 'grey' : ''}`} style={{ '--pc': p.color }}>
      <span className={`ptile-cover ${p.coverThumb ? '' : 'none'}`}>{p.coverThumb ? <img src={p.coverThumb} alt="" loading="lazy" /> : <span className="ptile-mark" aria-hidden="true" />}</span>
      {seesBudget && (p.budget?.lines || []).some((l) => lineTotal(l) > 0) && <span className="ptile-eur" title="Has a budget" aria-label="Has a budget">€</span>}
      <span className="ptile-info">
        <strong title={p.title}>{p.title || 'Untitled'}</strong>
        {p.category && <small>{p.category}</small>}
        <i className="ptile-prog" title={`${projectProgress(p, state.settings).pct}% done`}><b style={{ width: `${projectProgress(p, state.settings).pct}%` }} /></i>
      </span>
      {tools(p)}
    </Link>
  )

  // a project as one line of the list (Alex, 26 Nov): picture, name, code and client, category, shoot day, progress
  const row = (p, grey) => (
    <Link key={p.id} to={`/p/${p.id}`} className={`project-row ${grey ? 'grey' : ''}`} style={{ '--pc': p.color }}>
      <span className="pr-thumb">{p.coverThumb ? <img src={p.coverThumb} alt="" /> : <span className="slate-bar" />}</span>
      <span className="pr-main">
        <strong title={p.title}>{p.title}</strong>
        <span className="muted small">{[p.client].filter(Boolean).join(' · ')}</span>
      </span>
      <span className="pr-cat">{p.category}</span>
      <span className="pr-date muted small">{p.startDate ? fmtDate(p.startDate) : ''}</span>
      <span className="pr-prog" title={`${projectProgress(p, state.settings).pct}% done`}><span style={{ width: `${projectProgress(p, state.settings).pct}%` }} /></span>
    </Link>
  )
  const drawList = (list, grey) => (view === 'list'
    ? <div className="project-list">{list.map((p) => row(p, grey(p)))}</div>
    // the phone shows the computer's tiles too, two to a row (Alex, 8 Dec)
    : <div className="ptile-grid" style={{ '--pz': pz }}>{list.map((p) => tile(p, grey(p)))}</div>)
  const listOf = (list, grey) => (mobile ? <Grow list={list}>{(some) => drawList(some, grey)}</Grow> : drawList(list, grey))
  // All shows every project in colour (Alex, 7 Dec); grey stays for the Delivered tab and the delivered ones in a search
  const greyOf = (p) => (searching ? p.status === 'Delivered' : showDelivered)
  const byClient = !mobile && sort === 'client'
    ? [...new Set(shown.map(clientOf))].map((c) => [c === '\uffff' ? 'No client' : c, shown.filter((p) => clientOf(p) === c)])
    : null
  const byYear = (showDelivered || showAll) && !searching && year === 'all' && !byClient
    ? [...new Set(shown.map(yearOf))].sort().reverse().map((y) => [y, shown.filter((p) => yearOf(p) === y)])
    : null
  const groups = byClient || byYear

  // Sort, Search and New project: on a computer they sit at the right of the team's tile (Alex, 11 Oct:
  // the Calendar's way, every control in the top row, the category pills get a line of their own)
  const actionsUp = !mobile && team.length > 0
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
      {/* on a phone the bar is two rows (Alex, 8 Dec): the search is a round button beside Active | Delivered | All,
          and opens in that row's place */}
      {/* on a phone the search has its own row under the rest (Alex, 8 Dec) */}
      <Input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="input search" />
      {canEdit && (
        <span className="home-new"><Act icon="plus" label="New project" main onClick={() => setDraft(freshProject())} /></span>
      )}
    </div>
  )

  const deliveredCount = state.projects.filter((p) => p.status === 'Delivered').length
  const categoryChips = (
    <>
      {/* Active or Delivered first, apart (Alex, 26 Nov: "All is not all, it is the active ones"), then the categories,
          which hold for both: Delivered then Music Video shows the old music videos */}
      {(!mobile || mode !== 'active' || deliveredCount > 0) && (
        <div className="segmented small home-status">
          <button type="button" className={mode === 'active' ? 'on' : ''} onClick={() => pickStatus('active')} title="Projects still in work">
            Active <small>{state.projects.length - deliveredCount}</small>
          </button>
          <button type="button" className={showDelivered ? 'on' : ''} onClick={() => pickStatus('delivered')} title="Delivered projects">
            Delivered <small>{deliveredCount}</small>
          </button>
          <button type="button" className={showAll ? 'on' : ''} onClick={() => pickStatus('all')} title="Every project, in work and delivered">
            All <small>{state.projects.length}</small>
          </button>
        </div>
      )}
      {(showDelivered || showAll) && deliveredYears.length > 0 && (
        <PillMenu className="year-menu" label={year === 'all' ? 'All years' : year} value={year} onPick={pickYear} icon={mobile ? YEAR_I : null} picked={year !== 'all'}
          items={[['all', 'All years'], ...deliveredYears.map((y) => [y, y, state.projects.filter((p) => (showAll || p.status === 'Delivered') && yearOf(p) === y && (current === 'All' || p.category === current)).length])]} />
      )}
      <PillMenu className="cat-menu" label={current === 'All' ? 'All categories' : current} count={catCount(current)} icon={mobile ? FILTER_I : null} picked={current !== 'All'} value={current} onPick={pickTab} items={catItems} />
    </>
  )

  return (
    <>
      {user?.role === 'admin' && <DueInvoices max={3} invoices={state.finance?.invoices} clients={state.finance?.settings?.invoiceReminders?.on === true ? state.finance.settings.invoiceClients || [] : null} onOpen={() => navigate('/invoices')} />}
      {team.length > 0 && (
        <section className={`panel team-strip-panel${mobile ? (teamOpen ? ' team-open' : ' team-dots') : ''}`}>
          <div className="team-strip-head muted small">
            {!mobile && (facesHidden || allFaces) && (
              <button className="link small team-strip-more" onClick={() => setAllFaces((v) => !v)}>
                {allFaces ? 'Show less' : `Show all ${team.length}`}
              </button>
            )}
          </div>
          <div className="team-strip-row">
          <div className={`team-strip ${allFaces || (mobile && teamOpen) ? 'all' : ''}`} ref={stripRef} onClick={mobile && !teamOpen ? (e) => { e.preventDefault(); flipTeam() } : undefined}>
            {team.map((u) => {
              const off = away.has(u.id)
              // who has the app open right now (Alex, 11 Oct): green = looking at it, amber = open in the background
              const live = online?.[u.id]
              // a cake on their face on their birthday (Alex, 29 Oct), if they let this viewer see the date
              const cake = isBirthday(u.profile, t0) && canSeeProfileDetails(user, u)
              return (
                <Link
                  key={u.id}
                  to={u.id === user?.id ? '/settings' : `/u/${u.id}`}
                  className={`team-chip ${off ? 'off' : ''}`}
                  title={`${u.name}${u.profile?.position ? ` · ${u.profile.position}` : ''}${live === 'online' ? ' · online now' : live === 'away' ? ' · away' : ''}${off ? ' · not available' : ''}${cake ? ' · birthday today 🎂' : ''}`}
                >
                  <span className="team-chip-pic">
                    <span className="team-chip-photo">
                      {(u.profile?.photo || u.profile?.thumb) ? <img src={u.profile.photo || u.profile.thumb} alt="" /> : <span className="team-chip-initials">{initialsOf(u.name)}</span>}
                      {off && <span className="team-chip-off" aria-hidden="true">✕</span>}
                    </span>
                    {cake && <span className="team-chip-cake" aria-label="Birthday today">🎂</span>}
                    {live && <span className={`team-chip-live ${live}`} aria-label={live === 'online' ? 'Online now' : 'Away'} />}
                  </span>
                  <span className="team-chip-name">{(u.name || '').split(' ')[0]}</span>
                </Link>
              )
            })}
          </div>
          {mobile && (
            <button type="button" className="team-fold" onClick={flipTeam} aria-expanded={teamOpen} aria-label={teamOpen ? 'Fold the team' : `Show the team, ${team.length}`} title={teamOpen ? 'Fold' : 'Show the team'}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
            </button>
          )}
          {actionsUp && <div className="home-actions home-toolbar">{categoryChips}{toolbarActions}</div>}
          </div>
        </section>
      )}

      {/* on a computer the category pills sit up in the team's tile with Sort, Search and New project, one row
          (Alex, 27 Oct); a phone, or a team of one, keeps them on their own line */}
      {!actionsUp && (
      <div className="toolbar home-toolbar">
        {categoryChips}
        {toolbarActions}
      </div>
      )}

      <div className="glide-box" ref={slideRef}>
      <div key={`${current}|${mode}|${year}|${view}`} className={`glide-in${slide ? ` in-${slide}` : ''}`}>
      {shown.length === 0 ? (
        <Empty
          title={searching ? 'Nothing matches' : showDelivered ? 'No delivered projects here' : state.projects.length ? 'Nothing matches' : 'No projects yet'}
          action={canEdit && !state.projects.length && <Button variant="primary" onClick={() => setDraft(freshProject())}>Create the first project</Button>}
        >
          {searching ? 'No project, live or delivered, has that in its name, client, code or category.' : showDelivered ? 'A project moves here when its status is set to Delivered.' : state.projects.length ? 'Try another category or search term.' : 'A project holds the script, breakdown, schedule, call sheets, locations and people.'}
        </Empty>
      ) : (
        // no year headings on a phone (Alex, 8 Dec): one list, newest first; By client keeps its names
        groups && mobile && !byClient
          ? listOf(groups.flatMap(([, list]) => list), greyOf)
          : groups
          ? groups.map(([y, list]) => (
            <section key={y} className="year-group">
              <h3 className="year-head"><span>{y || 'No date'}</span></h3>
              {listOf(list, greyOf)}
            </section>
          ))
          : listOf(shown, greyOf)
      )}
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

      <Modal
        open={!!draft}
        title={draft?.isNew ? 'New project' : 'Edit project'}
        className="pform-win"
        onClose={() => setDraft(null)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDraft(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save}>
              {draft?.isNew ? 'Create project' : 'Save changes'}
            </Button>
          </>
        }
      >
        {draft && <ProjectForm value={draft} onChange={setDraft} />}
      </Modal>
    </>
  )
}
