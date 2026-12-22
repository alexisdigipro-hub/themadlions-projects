import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, Confirm, Field, Input, Modal, Select, Textarea, useIsMobile, useToast } from './ui.jsx'
import MiniCalendar from './MiniCalendar.jsx'
import { can, canSeeCalendar, canSeeEvent, eventTypesOf, today, uid, useCurrentUser, useStore, visibleProjects } from '../lib/store.jsx'
import { addDays, buildICS, download, fmtDate, holidayName, monthGrid, monthLabel, weekdayShort } from '../lib/dates.js'
import { gcalDelete, gcalOn, gcalPull, gcalUpsert, reconcilePulledEvents } from '../lib/googleCalendar.js'
import { FEED_COLOR, liveFeeds, parseIcs, readFeedText } from '../lib/ical.js'

export default function CalendarView({ projectId = null, title }) {
  const { state, update } = useStore()
  const user = useCurrentUser()
  const toast = useToast()
  const editable = can(user, 'calendar', 'edit')
  // Days off are an administrator's call now: they set them for whoever is away, not each
  // person for themselves. Everything else still follows the calendar edit permission.
  const isAdmin = user?.role === 'admin'
  // a day off: an administrator marks anyone, everyone else marks, moves and removes their own (Alex, 11 Oct)
  const canEditDraft = (d) => (d?.feed ? false : d?.type === 'unavailable' ? isAdmin || (!!user && d.personId === user.id) : editable)
  const team = state.users.filter((u) => u.active !== false)
  const now = new Date()
  const [ym, setYm] = useState({ y: now.getFullYear(), m: now.getMonth() })
  const [draft, setDraft] = useState(null)
  const [typeFilter, setTypeFilter] = useState('all') // the phone's one-type menu
  /* On a computer the type pills are switches (Alex, 11 Oct): all on to start, a click turns a type off
     and its events leave the calendar, another click brings them back; Alt / Option + click shows that
     type alone. Remembered per device. */
  // Not available on every visit (Alex, 11 Oct): switched off for administrators, switched on for everyone
  // else; changed by hand it holds until the Calendar is left, and only the other types are remembered
  const [hiddenTypes, setHiddenTypes] = useState(() => {
    let saved = []
    try { saved = JSON.parse(localStorage.getItem('tml_cal_hidden') || '[]') } catch {}
    const list = (Array.isArray(saved) ? saved : []).filter((k) => k !== 'unavailable')
    return user?.role === 'admin' ? [...list, 'unavailable'] : list
  })
  const saveHidden = (list) => { setHiddenTypes(list); try { localStorage.setItem('tml_cal_hidden', JSON.stringify(list.filter((k) => k !== 'unavailable'))) } catch {} }
  const [projFilter, setProjFilter] = useState('all')
  const mobile = useIsMobile()
  // a day pops up twice its size under the mouse on a computer so its events read easily (Alex, 26 Nov), with a switch
  // in the top row to turn it off; kept per device
  const [zoom, setZoom] = useState(() => { try { return localStorage.getItem('tml_cal_zoom') !== 'off' } catch { return true } })
  const flipZoom = () => setZoom((z) => { try { localStorage.setItem('tml_cal_zoom', z ? 'off' : 'on') } catch {} return !z })
  const [syncing, setSyncing] = useState(false)
  // Read-only calendar feeds (Settings > Integrations). The file is fetched once per visit and
  // kept as text, so moving between months re-reads it without going back to the network.
  // only the calendars this person may see (Settings > Calendar & projects > Who sees which calendar)
  const feeds = liveFeeds(state.settings).filter((f) => canSeeCalendar(state.settings, user, `feed:${f.id}`))
  const feedKey = feeds.map((f) => `${f.id}:${f.url}`).join('|')
  const [feedText, setFeedText] = useState({})
  const [feedErrors, setFeedErrors] = useState([])
  const [feedBusy, setFeedBusy] = useState(false)
  // Reading goes through readFeedText, which answers from the last half hour when it can: the
  // page is opened many times a day and Google starts refusing a calendar that is read that
  // often. Refresh feeds is the way to insist.
  const loadFeeds = (fresh = false) => {
    // Switched off in Settings, or none left: drop what the last read put on the page, or its
    // notice sits there over a calendar that is no longer showing any of it.
    if (!feeds.length || projectId) { setFeedText({}); setFeedErrors([]); return }
    setFeedBusy(true)
    setFeedErrors([])
    Promise.all(feeds.map((f) => readFeedText(f, { fresh }).then((r) => ({ id: f.id, ...r }))))
      .then((rows) => {
        setFeedText(Object.fromEntries(rows.filter((r) => r.text).map((r) => [r.id, r.text])))
        setFeedErrors(rows.map((r) => r.error).filter(Boolean))
      })
      .finally(() => setFeedBusy(false))
  }
  useEffect(() => { loadFeeds() }, [feedKey, projectId]) // eslint-disable-line react-hooks/exhaustive-deps
  // A year either side of the month on screen: enough for a repeating event to be worked out
  // without walking a calendar's whole history.
  const feedEvents = useMemo(() => {
    if (projectId) return []
    const from = `${ym.y - 1}-01-01`, to = `${ym.y + 1}-12-31`
    return feeds.flatMap((f) => (feedText[f.id] ? parseIcs(feedText[f.id], { from, to, feed: f }) : []))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [feedText, feedKey, ym.y, projectId])

  const synced = gcalOn(state.settings)
  const calendarId = state.settings.googleCalendarId

  const projects = visibleProjects(state, user)
  const allowedIds = new Set(projects.map((p) => p.id))
  const events = useMemo(
    () =>
      [...state.events, ...feedEvents].filter((e) => {
        if (projectId && e.projectId !== projectId) return false
        if (!projectId && e.projectId && !allowedIds.has(e.projectId)) return false
        if (!canSeeEvent(state.settings, user, e)) return false
        // "feed:<id>" picks one calendar feed; the other values are ordinary event types
        if (mobile) {
          if (typeFilter.startsWith('feed:')) { if (e.feedId !== typeFilter.slice(5)) return false }
          else if (typeFilter !== 'all' && e.type !== typeFilter) return false
          else if (typeFilter === 'all' && e.type === 'unavailable' && user?.role === 'admin') return false // the phone too: an administrator sees days off when picked
        } else if (hiddenTypes.length && hiddenTypes.includes(e.feedId ? `feed:${e.feedId}` : e.type)) return false
        if (!projectId && projFilter !== 'all' && (e.projectId || 'none') !== projFilter) return false
        return true
      }),
    [state.events, feedEvents, projectId, typeFilter, hiddenTypes, mobile, projFilter, allowedIds, state.settings, user]
  )
  const byDate = useMemo(() => {
    const m = {}
    for (const e of events) {
      if (e.endDate && e.endDate > e.date) {
        let d = e.date, guard = 0
        while (d <= e.endDate && guard < 60) { (m[d] = m[d] || []).push(e); d = addDays(d, 1); guard += 1 }
      } else (m[e.date] = m[e.date] || []).push(e)
    }
    for (const k in m) m[k].sort((a, b) => (a.start || '').localeCompare(b.start || ''))
    return m
  }, [events])

  const grid = monthGrid(ym.y, ym.m, state.settings?.weekStart)
  const holiday = (iso) => holidayName(iso, state.settings?.greekHolidays !== false)
  // Week, Month or Year (Alex, 11 Oct: "a mode to see months and years", "and Week"); the arrows step
  // a week, a month or a year. Remembered on this device.
  const [calMode, setCalMode] = useState(() => { try { const m = localStorage.getItem('tml_cal_mode'); return m === 'year' || m === 'week' ? m : 'month' } catch { return 'month' } })
  const yearView = calMode === 'year' && !mobile
  const weekView = calMode === 'week' && !mobile
  // the first day of the week holding `iso`, by the week start set in Settings
  const weekOf = (iso) => { const d = new Date(iso + 'T00:00'); const back = state.settings?.weekStart === 'sunday' ? d.getDay() : (d.getDay() + 6) % 7; return addDays(iso, -back) }
  const [wk, setWk] = useState(() => weekOf(today()))
  const ymOf = (iso) => ({ y: Number(iso.slice(0, 4)), m: Number(iso.slice(5, 7)) - 1 })
  const pickMode = (m) => {
    // into Week: this week when today is in the month on screen, else the month's first week
    if (m === 'week' && calMode !== 'week') {
      const t = today()
      const inView = ymOf(t).y === ym.y && ymOf(t).m === ym.m
      setWk(weekOf(inView ? t : `${ym.y}-${String(ym.m + 1).padStart(2, '0')}-01`))
    }
    setCalMode(m)
    try { localStorage.setItem('tml_cal_mode', m) } catch {}
  }
  const shift = (n) => {
    if (weekView) { const w = addDays(wk, 7 * n); setWk(w); setYm(ymOf(addDays(w, 3))); return }
    const d = new Date(ym.y, ym.m + n * (yearView ? 12 : 1), 1)
    setYm({ y: d.getFullYear(), m: d.getMonth() })
  }
  const goToday = () => { setYm({ y: now.getFullYear(), m: now.getMonth() }); setWk(weekOf(today())) }
  /* Scroll through the months (Alex, 11 Oct): on a computer a wheel or trackpad stroke over the
     calendar pulls the month along with it, against a resistance like a magnet: let go early and it
     springs back into place; pull past the catch and it slides away and the next month (a week in Week,
     a year in Year) slides in from the other side. Down or right is later. One stroke, one step: the
     glide a trackpad keeps after the fingers lift does not run on through the months. A box inside
     that scrolls by itself keeps the wheel; pinch zoom is left alone. */
  const shiftRef = useRef(shift)
  shiftRef.current = shift
  const layoutRef = useRef(null)
  useEffect(() => {
    const el = layoutRef.current
    if (!el || mobile) return undefined
    const CATCH = 240 // how far a stroke must pull before the month lets go
    const REACH = 90 // the furthest the month follows the pull, in px
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let raw = 0
    let last = 0
    let busy = false // sliding out and in
    let spent = false // this stroke already turned a page
    let idle = null
    const view = () => el.firstElementChild
    const paint = (y, o, ms = 0, ease = 'cubic-bezier(.2, .8, .2, 1)') => {
      const v = view()
      if (!v) return
      v.style.transition = ms ? `transform ${ms}ms ${ease}, opacity ${ms}ms ${ease}` : 'none'
      v.style.transform = y ? `translate3d(0, ${y}px, 0)` : ''
      v.style.opacity = o === 1 ? '' : String(o)
    }
    const springBack = () => { raw = 0; if (!busy) paint(0, 1, 380, 'cubic-bezier(.3, 1.4, .5, 1)') }
    const turn = (dir) => {
      busy = true
      spent = true
      raw = 0
      if (still) { shiftRef.current(dir); busy = false; return }
      paint(-dir * 140, 0, 170, 'cubic-bezier(.4, 0, 1, 1)')
      setTimeout(() => {
        shiftRef.current(dir)
        requestAnimationFrame(() => {
          paint(dir * 140, 0)
          void view()?.offsetHeight // lay the new month out below (or above) before it slides in
          paint(0, 1, 340)
          setTimeout(() => { busy = false; const v = view(); if (v) v.style.transition = '' }, 360)
        })
      }, 170)
    }
    const onWheel = (e) => {
      if (e.ctrlKey) return
      for (let n = e.target; n && n !== el; n = n.parentElement) {
        if (n.scrollHeight > n.clientHeight + 1 && /(auto|scroll)/.test(getComputedStyle(n).overflowY)) return
      }
      e.preventDefault()
      const t = Date.now()
      const gap = t - last
      last = t
      clearTimeout(idle)
      idle = setTimeout(() => { spent = false; springBack() }, 220) // the stroke ended
      if (gap > 220) spent = false
      if (busy || spent) return
      const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY
      raw += d
      if (Math.abs(raw) >= CATCH) { turn(raw > 0 ? 1 : -1); return }
      // the pull grows slower the further it goes, so it feels held back
      const pull = Math.sign(raw) * REACH * (1 - Math.exp(-Math.abs(raw) / (CATCH * 0.9)))
      if (!still) paint(-pull, 1 - Math.abs(pull) / (REACH * 4))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => { el.removeEventListener('wheel', onWheel); clearTimeout(idle); paint(0, 1) }
  }, [mobile])
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(wk, i))
  const weekLabel = () => {
    const a = new Date(wk + 'T00:00'); const b = new Date(addDays(wk, 6) + 'T00:00')
    const same = a.getMonth() === b.getMonth()
    return `${a.toLocaleDateString('en-GB', { day: 'numeric', ...(same ? {} : { month: 'short' }) })} – ${b.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`
  }
  const openMonth = (m) => { setYm({ y: ym.y, m }); pickMode('month') }
  // personId is who the day off belongs to; createdBy stays who wrote it down. Older days off
  // have no personId, so everything that reads one falls back to createdBy.
  // a new event starts as Prep, or the first type still in use if Prep was removed in Settings
  const firstType = () => { const t = eventTypesOf(state.settings).filter((x) => !x.removed && x.key !== 'google' && x.key !== 'unavailable' && canSeeCalendar(state.settings, user, x.key)); return (t.find((x) => x.key === 'prep') || t[0] || { key: 'shoot' }).key }
  const newEvent = (date, type = firstType()) => ({ id: uid(), projectId: type === 'unavailable' ? '' : projectId || '', type, title: '', date, endDate: '', start: '', end: '', locationText: '', notes: '', personId: type === 'unavailable' && !isAdmin ? user?.id || '' : '', personName: type === 'unavailable' && !isAdmin ? user?.name || '' : '', createdBy: user?.id || '', createdByName: user?.name || '', isNew: true })
  const canMarkOff = !!user // everyone can say they are not available
  const personLabel = (e) => e.personName || e.createdByName || e.title

  const allDayOf = (d) => (d.allDay != null ? d.allDay : !d.start && !d.end)
  const save = () => {
    if (draft.type === 'unavailable' && !draft.personId) return toast('Pick who is not available.', 'error')
    if (draft.type !== 'unavailable' && !draft.title.trim()) return toast('Give the event a title.', 'error')
    if (draft.endDate && draft.endDate < draft.date) return toast('End date is before the start.', 'error')
    const { isNew, allDay, ...ev } = { ...draft, ...(draft.allDay ? { start: '', end: '' } : {}), title: draft.type === 'unavailable' ? `${draft.personName || 'Someone'} not available` : draft.title, createdBy: draft.createdBy || user?.id || '', createdByName: draft.createdByName || user?.name || '' }
    update((s) => {
      const i = s.events.findIndex((e) => e.id === ev.id)
      if (i >= 0) s.events[i] = { ...s.events[i], ...ev }
      else s.events.push(ev)
      return s
    })
    toast(draft.isNew ? 'Event added' : 'Event saved', 'ok')
    // a day off just saved shows, even though Not available starts switched off
    if (draft.type === 'unavailable') {
      if (mobile) setTypeFilter('unavailable')
      else setHiddenTypes((h) => h.filter((k) => k !== 'unavailable'))
    }
    setDraft(null)
    // Days off stay internal scheduling, not something to push onto a calendar other people see.
    if (synced && ev.type !== 'unavailable') {
      gcalUpsert({ calendarId, event: ev })
        .then((r) => { if (r.googleEventId !== ev.googleEventId) update((s) => { const i = s.events.findIndex((e) => e.id === ev.id); if (i >= 0) s.events[i] = { ...s.events[i], googleEventId: r.googleEventId }; return s }) })
        .catch((e) => toast(`Not synced to Google Calendar: ${e.message}`, 'error'))
    }
  }
  /* Drag an event to another day on the computer's month grid (Alex, 11 Oct). It moves by as many
     days as it was dragged (a three-day prep keeps its length); a shoot day takes the project's
     ordino for those dates and its Shoot day with it, the same as moving it on the ordino; Google
     Calendar is told, like after Save. */
  // the month grid reaches the foot of the window on a computer, however tall the window and
  // whatever sits above it, so nothing is left empty under it (Alex, 11 Oct)
  const gridRef = useRef(null)
  // how many events a month day shows before "+N" (Alex, 11 Oct: smaller events, as many as fit),
  // measured from the day tiles once the grid has its height
  const [dayFits, setDayFits] = useState(3)
  useEffect(() => {
    const el = gridRef.current
    if (!el || mobile || yearView) return undefined // the month grid and the week both stretch
    // measured from the frame around it, which stays put while a month slides in or out
    const fit = () => {
      el.style.minHeight = `${Math.max(560, Math.round(window.innerHeight - (el.parentElement || el).getBoundingClientRect().top - window.scrollY - 30))}px`
      requestAnimationFrame(() => {
        const cell = [...el.querySelectorAll('.cal-cell')].find((c) => !c.querySelector('.cal-holiday'))
        const box = cell?.querySelector('.cal-events')
        if (!cell || !box) return
        const room = cell.getBoundingClientRect().bottom - box.getBoundingClientRect().top - 8
        const chip = box.querySelector('.cal-ev')
        const pitch = chip ? chip.offsetHeight + 3 : 21
        setDayFits(Math.max(2, Math.floor((room + 3) / pitch)))
      })
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [mobile, ym, yearView, weekView, wk])
  const dragging = useRef(null) // { ev, from }
  /* the whole of an event while the mouse rests on it (Alex, 22 Dec 2026: "13", the tiles cut their titles): title, type,
     project, day, hours, place and the start of its notes. A mouse only; it takes no clicks and goes with the first press. */
  const [tip, setTip] = useState(null) // { e, r }
  const tipT = useRef(0)
  const tipOff = () => { clearTimeout(tipT.current); setTip(null) }
  const tipOn = (e) => ({
    'aria-label': [e.type === 'unavailable' ? `${personLabel(e)} not available` : e.title, e.start].filter(Boolean).join(' · '),
    onPointerEnter: (x) => {
      if (x.pointerType !== 'mouse' || x.buttons) return
      const el = x.currentTarget
      clearTimeout(tipT.current)
      tipT.current = setTimeout(() => { if (el.isConnected) setTip({ e, r: el.getBoundingClientRect() }) }, 260)
    },
    onPointerLeave: tipOff,
    onPointerDown: tipOff,
  })
  useEffect(() => {
    window.addEventListener('scroll', tipOff, true)
    return () => { window.removeEventListener('scroll', tipOff, true); clearTimeout(tipT.current) }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const [dropDay, setDropDay] = useState('')
  const dayGap = (a, b) => Math.round((Date.UTC(...b.split('-').map((x, i) => (i === 1 ? x - 1 : +x))) - Date.UTC(...a.split('-').map((x, i) => (i === 1 ? x - 1 : +x)))) / 86400000)
  const moveEvent = (ev, from, to) => {
    const n = dayGap(from, to)
    if (!n) return
    const date = addDays(ev.date, n)
    const endDate = ev.endDate ? addDays(ev.endDate, n) : ''
    update((s) => {
      const i = s.events.findIndex((e) => e.id === ev.id)
      if (i < 0) return s
      s.events[i] = { ...s.events[i], date, endDate }
      const pi = ev.type === 'shoot' && ev.projectId ? s.projects.findIndex((p) => p.id === ev.projectId) : -1
      if (pi >= 0) {
        const p = s.projects[pi]
        const last = ev.endDate && ev.endDate > ev.date ? ev.endDate : ev.date
        const days = p.shootingDays || []
        const taken = new Set(days.map((d) => d.date))
        const moved = days.map((d) => {
          if (!d.date || d.date < ev.date || d.date > last) return d
          const to2 = addDays(d.date, n)
          return taken.has(to2) && !(to2 >= ev.date && to2 <= last) ? d : { ...d, date: to2 }
        })
        s.projects[pi] = { ...p, shootingDays: moved, ...(p.startDate === ev.date ? { startDate: date } : {}) }
      }
      return s
    })
    toast(`Moved to ${fmtDate(date)}`, 'ok')
    if (synced && ev.type !== 'unavailable') {
      gcalUpsert({ calendarId, event: { ...ev, date, endDate } })
        .then((r) => { if (r.googleEventId !== ev.googleEventId) update((s) => { const i = s.events.findIndex((e) => e.id === ev.id); if (i >= 0) s.events[i] = { ...s.events[i], googleEventId: r.googleEventId }; return s }) })
        .catch((e) => toast(`Not synced to Google Calendar: ${e.message}`, 'error'))
    }
  }
  /* Alt (Option on a Mac) held while dragging leaves the event where it is and drops a copy on the
     new day (Alex, 11 Oct), the way Finder and the design apps do. The copy is a new event of its
     own: same type, project, title, times, place and notes, the same length if it spans days. A
     copied shoot event is one more shoot day, so the Ordino gets that date too. */
  const copyEvent = (ev, from, to) => {
    const n = dayGap(from, to)
    const { googleEventId, isNew, ...rest } = ev
    const copy = { ...rest, id: uid(), date: addDays(ev.date, n), endDate: ev.endDate ? addDays(ev.endDate, n) : '', createdBy: user?.id || '', createdByName: user?.name || '' }
    update((s) => { s.events.push(copy); return s })
    toast(`Copied to ${fmtDate(copy.date)}`, 'ok')
    if (synced && copy.type !== 'unavailable') {
      gcalUpsert({ calendarId, event: copy })
        .then((r) => { if (r.googleEventId) update((s) => { const i = s.events.findIndex((e) => e.id === copy.id); if (i >= 0) s.events[i] = { ...s.events[i], googleEventId: r.googleEventId }; return s }) })
        .catch((e) => toast(`Not synced to Google Calendar: ${e.message}`, 'error'))
    }
  }
  const [dropCopy, setDropCopy] = useState(false)
  // the drag handlers a day (month tile or week column) and an event button take
  const dropOn = (iso) => ({
    onDragOver: (e) => {
      if (!dragging.current) return
      e.preventDefault()
      e.dataTransfer.dropEffect = e.altKey ? 'copy' : 'move'
      if (dropDay !== iso) setDropDay(iso)
      if (dropCopy !== e.altKey) setDropCopy(e.altKey)
    },
    onDragLeave: (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDropDay((d) => (d === iso ? '' : d)) },
    onDrop: (e) => {
      e.preventDefault()
      const d = dragging.current
      dragging.current = null
      setDropDay('')
      setDropCopy(false)
      if (!d) return
      if (e.altKey) copyEvent(d.ev, d.from, iso)
      else moveEvent(d.ev, d.from, iso)
    },
  })
  const dragFrom = (e, iso) => ({
    draggable: canEditDraft(e),
    onDragStart: (ev) => { dragging.current = { ev: state.events.find((x) => x.id === e.id) || e, from: iso }; ev.dataTransfer.effectAllowed = 'copyMove'; ev.dataTransfer.setData('text/plain', e.id); ev.currentTarget.classList.add('dragging') },
    onDragEnd: (ev) => { ev.currentTarget.classList.remove('dragging'); dragging.current = null; setDropDay(''); setDropCopy(false) },
  })
  const remove = (id) => {
    const ev = state.events.find((e) => e.id === id)
    update((s) => {
      s.events = s.events.filter((e) => e.id !== id)
      return s
    })
    setDraft(null)
    if (synced && ev?.googleEventId) {
      gcalDelete({ calendarId, googleEventId: ev.googleEventId }).catch((e) => toast(`Not removed from Google Calendar: ${e.message}`, 'error'))
    }
  }
  const pull = () => {
    setSyncing(true)
    const now = new Date()
    const timeMin = new Date(now.getTime() - 90 * 86400000).toISOString()
    const timeMax = new Date(now.getTime() + 400 * 86400000).toISOString()
    gcalPull({ calendarId, timeMin, timeMax })
      .then((r) => {
        update((s) => { s.events = reconcilePulledEvents(s.events, r.events); return s })
      })
      .catch((e) => toast(`Could not sync from Google Calendar: ${e.message}`, 'error'))
      .finally(() => setSyncing(false))
  }
  // The workspace's own Calendar page keeps the shared connection fresh on its own; a project's
  // calendar tab shows the same underlying events without re-pulling for every project opened.
  useEffect(() => {
    if (synced && !projectId) pull()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [synced, calendarId])

  // the workspace's own types (Settings > Calendar > Event types); removed ones still name old events
  const allTypes = eventTypesOf(state.settings)
  // the types this person may see; Not available stays for everyone, for their own days off
  const types = allTypes.filter((t) => !t.removed && (t.key === 'unavailable' || canSeeCalendar(state.settings, user, t.key)))
  const typeOf = (k) => allTypes.find((t) => t.key === k) || { key: k, label: 'Other', color: '#9AA0A6' }
  const feedById = Object.fromEntries(feeds.map((f) => [f.id, f]))
  const colorOf = (e) => (e.feed ? feedById[e.feedId]?.color || FEED_COLOR : typeOf(e.type).color)
  const labelOf = (e) => (e.feed ? e.feedName || 'Calendar feed' : typeOf(e.type).label)
  // the legend and the type filter list the feeds after the app's own kinds
  const legendTypes = projectId ? types : [...types, ...feeds.map((f) => ({ key: `feed:${f.id}`, label: f.name || 'Calendar feed', color: f.color || FEED_COLOR }))]
  /* The type pills stay on the month's line (Alex, 11 Oct: "no other line, smaller or folding"): when
     their names do not fit in the room left of the month they first get a size smaller, then fold to
     their colour dots, a dot opening to its name under the pointer. Measured with the names shown, every
     time the room changes. */
  const legendRef = useRef(null)
  const [typesOpen, setTypesOpen] = useState(false) // the Types list, when the pills are folded into one button
  useEffect(() => {
    if (!typesOpen) return undefined
    const away = (e) => { if (!legendRef.current?.contains(e.target)) setTypesOpen(false) }
    const key = (e) => { if (e.key === 'Escape') setTypesOpen(false) }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', key) }
  }, [typesOpen])
  useEffect(() => {
    const cell = legendRef.current
    if (!cell || mobile) return undefined
    const fit = () => {
      const row = cell.firstElementChild
      if (!row) return
      // names at full size; else closer together; else the dots alone; else one Types button that opens
      // them as a list (measured with animations and the dots' reserved room off, so each step is read
      // as it will end up)
      cell.classList.add('measuring')
      cell.classList.remove('tight', 'compact', 'menu')
      const fits = () => row.scrollWidth <= cell.clientWidth + 1
      if (!fits()) {
        cell.classList.add('tight')
        if (!fits()) {
          cell.classList.replace('tight', 'compact')
          if (!fits()) cell.classList.replace('compact', 'menu')
        }
      }
      void row.offsetWidth
      cell.classList.remove('measuring')
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(cell)
    return () => ro.disconnect()
  }, [mobile, legendTypes.length])
  const projName = (id) => state.projects.find((p) => p.id === id)?.title || ''

  return (
    <div className="calendar">
      <div className="toolbar">
        <div className="cal-nav">
          <button className="icon-btn" onClick={() => shift(-1)} aria-label={yearView ? 'Previous year' : 'Previous month'}>‹</button>
          <h2>{yearView ? ym.y : weekView ? weekLabel() : monthLabel(ym.y, ym.m)}</h2>
          <button className="icon-btn" onClick={() => shift(1)} aria-label={yearView ? 'Next year' : 'Next month'}>›</button>
          {mobile && (
            <Button size="sm" variant="ghost" onClick={goToday}>
              Today
            </Button>
          )}
        </div>
        {/* the type legend, which is also the type filter, sits in this row on a computer, at the left as
            one small pill group (Alex, 11 Oct). Each pill is a switch: lit = shown, a click hides that
            type, Alt / Option + click shows it alone; All turns them all on or all off. */}
        {!mobile && (
          <div className="cal-legend-cell" ref={legendRef} data-open={typesOpen ? '' : undefined}>
          <div className="cal-legend cal-legend-top" data-glide="off">
            {/* All is a switch too (Alex, 11 Oct): lit when every type shows; a click then turns them all
                off, and from anything else a click turns them all on */}
            <button type="button" className={`btn btn-default btn-md cal-legend-btn ${hiddenTypes.length ? 'off' : 'on'}`} aria-pressed={!hiddenTypes.length} onClick={() => saveHidden(hiddenTypes.length ? [] : legendTypes.map((t) => t.key))} title={hiddenTypes.length ? 'Show every type' : 'Hide every type'}>All</button>
            {legendTypes.map((t) => {
              const shown = !hiddenTypes.includes(t.key)
              return (
                <button
                  key={t.key}
                  type="button"
                  className={`btn btn-default btn-md cal-legend-btn ${shown ? 'on' : 'off'}`}
                  style={{ '--ev': t.color }}
                  aria-pressed={shown}
                  aria-label={t.label}
                  onClick={(e) => {
                    if (e.altKey) saveHidden(legendTypes.filter((x) => x.key !== t.key).map((x) => x.key))
                    else saveHidden(shown ? [...hiddenTypes, t.key] : hiddenTypes.filter((k) => k !== t.key))
                  }}
                  title={shown ? `${t.label}: click to hide (Alt + click: show only this)` : `${t.label}: click to show`}
                >
                  <i style={{ background: t.color }} /><span className="lbl">{t.label}</span>
                </button>
              )
            })}
          </div>
          {/* the last fold: one button, the types as a list under it */}
          <button type="button" className="btn btn-default btn-md cal-types-btn" aria-expanded={typesOpen} onClick={() => setTypesOpen((o) => !o)} title="Show or hide event types">
            <span className="cal-types-dots" aria-hidden="true">{legendTypes.slice(0, 4).map((t) => <i key={t.key} style={{ background: hiddenTypes.includes(t.key) ? 'transparent' : t.color, boxShadow: `inset 0 0 0 1.5px ${t.color}` }} />)}</span>
            Types{hiddenTypes.length ? ` · ${legendTypes.filter((t) => !hiddenTypes.includes(t.key)).length}/${legendTypes.length}` : ''}
          </button>
          </div>
        )}
        <div className="toolbar-actions">
          {/* the type filter is the legend on a computer (Alex, 11 Oct); a phone has no legend, so it
              keeps this menu */}
          {mobile && (
            <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="all">All types</option>
              {legendTypes.map((t) => (
                <option key={t.key} value={t.key}>
                  {t.label}
                </option>
              ))}
            </Select>
          )}
          {/* no project menu on a computer (Alex, 11 Oct), nor on a phone since 15 Oct */}
          {/* on the top-level Calendar page this moved to Settings > Calendar (Alex); a project's
              own Calendar tab keeps it here, it is that project's own export */}
          {projectId && (
            <Button variant="ghost" onClick={() => download(`${title || 'calendar'}.ics`, buildICS(events, title), 'text/calendar')}>
              Export .ics
            </Button>
          )}
          {synced && !projectId && (
            <Button variant="ghost" onClick={() => { pull(); loadFeeds(true) }} disabled={syncing}>
              {syncing ? 'Syncing…' : 'Sync now'}
            </Button>
          )}
          {!synced && !!feeds.length && !projectId && (
            <Button variant="ghost" onClick={() => loadFeeds(true)} disabled={feedBusy}>{feedBusy ? 'Reading…' : 'Refresh feeds'}</Button>
          )}
          {/* on a computer: Add event, Not available, then Today | Week | Month | Year (Alex, 11 Oct);
              the phone keeps Not available, Add event */}
          {!mobile && editable && (
            <Button onClick={() => setDraft(newEvent(today()))}>
              Add event
            </Button>
          )}
          {/* on a phone one line (Alex, 15 Oct): the type menu, then Not available as a round no-entry sign and Add
              event as a round +, like the Database's buttons */}
          {canMarkOff && (mobile ? (
            <button type="button" className="cal-round" aria-label="Not available" title="Not available" onClick={() => setDraft(newEvent(today(), 'unavailable'))}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="m6 6 12 12" /></svg></button>
          ) : (
            <Button onClick={() => setDraft(newEvent(today(), 'unavailable'))}>
              Not available
            </Button>
          ))}
          {mobile && editable && (
            <button type="button" className="cal-round cal-add" aria-label="Add event" title="Add event" onClick={() => setDraft(newEvent(today()))}>＋</button>
          )}
          {/* Today leads the Week | Month | Year pills, at the far right on a computer (Alex, 11 Oct): it
              jumps to today and leaves the view as it is, so it never takes the glass and the lens skips it */}
          {!mobile && (
            <div className="segmented cal-mode">
              <button type="button" className="cal-today" data-noglide onClick={goToday}>Today</button>
              <button className={weekView ? 'on' : ''} onClick={() => pickMode('week')}>Week</button>
              <button className={!yearView && !weekView ? 'on' : ''} onClick={() => pickMode('month')}>Month</button>
              <button className={yearView ? 'on' : ''} onClick={() => pickMode('year')}>Year</button>
            </div>
          )}
          {/* the Zoom switch, a round glass sign at the far right (Alex, 26 Nov: "a small button top right to turn it off") */}
          {!mobile && calMode === 'month' && (
            <button type="button" className={`cal-zoom-btn${zoom ? ' on' : ''}`} aria-pressed={zoom} aria-label="Zoom days under the mouse" onClick={flipZoom} title={zoom ? 'Zoom: on (days pop up under the mouse)' : 'Zoom: off'}>
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2M11 8.5v5M8.5 11h5" /></svg>
            </button>
          )}
        </div>
      </div>

      {feedErrors.map((err) => <p key={err} className="notice">{err}</p>)}

      <div className="cal-layout stacked" ref={layoutRef}>
        {mobile ? (
          <div className="panel cal-mobile">
            <MiniCalendar
              large
              items={events.map((e) => ({ date: e.date, endDate: e.endDate, time: e.start, color: colorOf(e), title: e.type === 'unavailable' ? `${personLabel(e)} not available` : e.title, sub: [!projectId && e.projectId ? projName(e.projectId) : '', e.type !== 'unavailable' ? labelOf(e) : ''].filter(Boolean).join(' · '), ev: e }))}
              onItemClick={(e) => setDraft({ ...e })}
              onAddDay={editable ? (d) => setDraft(newEvent(d)) : canMarkOff ? (d) => setDraft(newEvent(d, 'unavailable')) : null}
              addLabel={editable ? 'Add event' : 'Not available'}
            />
          </div>
        ) : yearView ? (
          /* the year: twelve small months with a coloured dot per event (up to three a day); a month's
             name or any of its days opens that month */
          <div className="cal-year">
            {Array.from({ length: 12 }, (_, m) => {
              const cells = monthGrid(ym.y, m, state.settings?.weekStart)
              const count = cells.filter((c) => c.inMonth).reduce((n, c) => n + (byDate[c.iso]?.length || 0), 0)
              const current = ym.y === now.getFullYear() && m === now.getMonth()
              return (
                <section key={m} className={`cal-ym${current ? ' now' : ''}`}>
                  <button type="button" className="cal-ym-title" onClick={() => openMonth(m)}>
                    {new Date(ym.y, m, 1).toLocaleDateString('en-GB', { month: 'long' })}
                    {count > 0 && <small>{count}</small>}
                  </button>
                  <div className="cal-ym-grid">
                    {weekdayShort(state.settings?.weekStart).map((d) => <span key={d} className="cal-ym-dow">{d[0]}</span>)}
                    {cells.map((c) => {
                      const evs = c.inMonth ? byDate[c.iso] || [] : []
                      return (
                        <button
                          key={c.iso}
                          type="button"
                          className={`cal-ym-day${c.inMonth ? '' : ' out'}${c.iso === today() ? ' today' : ''}${evs.length ? ' has' : ''}${holiday(c.iso) && c.inMonth ? ' hol' : ''}`}
                          onClick={() => openMonth(m)}
                          title={evs.map((e) => (e.type === 'unavailable' ? `${personLabel(e)} not available` : e.title)).join('\n') || undefined}
                          tabIndex={c.inMonth ? 0 : -1}
                        >
                          <span>{Number(c.iso.slice(-2))}</span>
                          {evs.length > 0 && <i className="cal-ym-dots">{evs.slice(0, 3).map((e) => <b key={e.id} style={{ background: colorOf(e) }} />)}</i>}
                        </button>
                      )
                    })}
                  </div>
                </section>
              )
            })}
          </div>
        ) : weekView ? (
          /* the week: seven tall columns, every event of the day listed in full with its time, its
             project and its type; drag between days, click empty space to add */
          <div className="cal-week" ref={gridRef}>
            {weekDays.map((iso) => {
              const evs = byDate[iso] || []
              const hol = holiday(iso)
              const d = new Date(iso + 'T00:00')
              return (
                <div
                  key={iso}
                  className={`cal-wd${iso === today() ? ' today' : ''}${d.getDay() === 0 || d.getDay() === 6 ? ' weekend' : ''}${hol ? ' holiday' : ''}${dropDay === iso ? ` drop-over${dropCopy ? ' drop-copy' : ''}` : ''}`}
                  onClick={() => editable && setDraft(newEvent(iso))}
                  {...dropOn(iso)}
                >
                  <div className="cal-wd-head">
                    <span>{d.toLocaleDateString('en-GB', { weekday: 'short' })}</span>
                    <b>{d.getDate()}</b>
                    {hol && <small>{hol}</small>}
                  </div>
                  <div className="cal-wd-events">
                    {evs.map((e) => (
                      <button key={e.id} type="button" className="cal-wev" style={{ '--ev': colorOf(e) }} {...tipOn(e)} {...dragFrom(e, iso)} onClick={(ev) => { ev.stopPropagation(); setDraft({ ...e }) }}>
                        <small>{e.start || e.end ? `${e.start}${e.end ? ` – ${e.end}` : ''}` : 'All day'}</small>
                        <strong>{e.type === 'unavailable' ? `${personLabel(e)} not available` : e.title}</strong>
                        {e.type !== 'unavailable' && <em>{[!projectId && e.projectId ? projName(e.projectId) : '', labelOf(e)].filter(Boolean).join(' · ')}</em>}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
        <div className={`cal-grid${zoom && !mobile ? ' zoomy' : ''}`} ref={gridRef}>
          {weekdayShort(state.settings?.weekStart).map((d) => (
            <div key={d} className="cal-dow">
              {d}
            </div>
          ))}
          {grid.map((cell, gi) => {
            const evs = byDate[cell.iso] || []
            // it grows away from the grid's edges, so a day in a corner stays whole on the screen
            const col = gi % 7, row = Math.floor(gi / 7), rows = Math.ceil(grid.length / 7)
            const origin = `${col === 0 ? 'left' : col === 6 ? 'right' : 'center'} ${row === 0 ? 'top' : row === rows - 1 ? 'bottom' : 'center'}`
            const isToday = cell.iso === today()
            const hol = holiday(cell.iso)
            return (
              <div
                key={cell.iso}
                className={`cal-cell ${cell.inMonth ? '' : 'dim'} ${isToday ? 'today' : ''} ${cell.dow >= 5 ? 'weekend' : ''} ${hol ? 'holiday' : ''} ${dropDay === cell.iso ? `drop-over${dropCopy ? ' drop-copy' : ''}` : ''}`}
                onClick={() => editable && setDraft(newEvent(cell.iso))}
                {...dropOn(cell.iso)}
                title={hol || undefined}
                style={{ transformOrigin: origin }}
              >
                <span className="cal-day">{Number(cell.iso.slice(-2))}</span>
                {hol && <span className="cal-holiday">{hol}</span>}
                <div className="cal-events">
                  {evs.slice(0, evs.length <= dayFits ? dayFits : dayFits - 1).map((e) => (
                    <button
                      key={e.id}
                      className="cal-ev"
                      style={{ '--ev': colorOf(e) }}
                      {...dragFrom(e, cell.iso)}
                      onClick={(ev) => {
                        ev.stopPropagation()
                        setDraft({ ...e })
                      }}
                      {...tipOn(e)}
                    >
                      {e.start && <small>{e.start}</small>}
                      {e.type === 'unavailable' ? <><small>✕</small>{personLabel(e)}</> : e.title}
                    </button>
                  ))}
                  {evs.length > dayFits && <span className="cal-more">+{evs.length - (dayFits - 1)}</span>}
                </div>
              </div>
            )
          })}
        </div>
        )}

      </div>

      {tip && !draft && createPortal(<EventTip tip={tip} color={colorOf(tip.e)} kind={labelOf(tip.e)} project={!projectId && tip.e.projectId ? projName(tip.e.projectId) : ''} name={tip.e.type === 'unavailable' ? `${personLabel(tip.e)} not available` : tip.e.title} />, document.body)}

      {/* on a phone the same popping card as a task's or a note's, filling the room there is (Alex, 15 Oct) */}
      <Modal
        open={!!draft}
        className="sheet-card"
        title={draft?.isNew ? 'New event' : 'Event'}
        onClose={() => setDraft(null)}
        footer={
          canEditDraft(draft) ? (
            <>
              {!draft?.isNew && <Confirm onConfirm={() => remove(draft.id)} />}
              <span className="spacer" />
              <Button variant="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={save}>
                {draft?.isNew ? 'Add event' : 'Save event'}
              </Button>
            </>
          ) : (
            <Button variant="ghost" onClick={() => setDraft(null)}>
              Close
            </Button>
          )
        }
      >
        {draft && (
          <div className="stack">
            {draft.feed
              ? <p className="muted small">From <b>{draft.feedName}</b>, a calendar this app only reads. Change it in that calendar.</p>
              : draft.createdByName && <p className="muted small">Added by {draft.createdByName}</p>}
            {draft.type === 'unavailable' ? (
              <Field label="Who is not available" hint={isAdmin ? 'Their photo goes grey on Home for these days.' : 'Your photo goes grey on Home for these days.'}>
                <Select
                  value={draft.personId || ''}
                  onChange={(e) => setDraft({ ...draft, personId: e.target.value, personName: team.find((u) => u.id === e.target.value)?.name || '' })}
                  options={isAdmin ? [['', 'Pick a person'], ...team.map((u) => [u.id, u.name])] : [[draft.personId || '', draft.personName || team.find((u) => u.id === draft.personId)?.name || 'Someone']]}
                  disabled={!isAdmin || !canEditDraft(draft)}
                />
              </Field>
            ) : (
              <Field label="Title">
                <Input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} autoFocus disabled={!canEditDraft(draft)} />
              </Field>
            )}
            <div className="row-2" hidden={!!draft.feed}>
              <Field label="Type">
                <Select value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })} options={allTypes.filter((t) => (!t.removed || t.key === draft.type) && (t.key === draft.type || t.key === 'unavailable' || canSeeCalendar(state.settings, user, t.key)) && (t.key !== 'google' || draft.type === 'google') && (t.key !== 'unavailable' || isAdmin || draft.type === 'unavailable')).map((t) => [t.key, t.label])} disabled={!canEditDraft(draft) || (draft.type === 'unavailable' && !isAdmin)} />
              </Field>
              <Field label="Project">
                <Select value={draft.projectId || ''} onChange={(e) => setDraft({ ...draft, projectId: e.target.value })} disabled={!canEditDraft(draft) || !!projectId}>
                  <option value="">No project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
            {/* the day, then All day or the times on a line of their own (Alex, 11 Oct) */}
            <div className={`ev-when${draft.type === 'unavailable' ? ' two' : ''}`}>
              <Field label={draft.type === 'unavailable' ? 'From' : 'Date'}>
                <Input type="date" value={draft.date} onChange={(e) => setDraft({ ...draft, date: e.target.value })} disabled={!canEditDraft(draft)} />
              </Field>
              {draft.type === 'unavailable' ? (
                <Field label="To (optional)">
                  <Input type="date" value={draft.endDate || ''} onChange={(e) => setDraft({ ...draft, endDate: e.target.value })} disabled={!canEditDraft(draft)} />
                </Field>
              ) : (
                <label className="ev-allday">
                  <span>All day</span>
                  <span className="cs2-switch">
                    <input type="checkbox" checked={allDayOf(draft)} disabled={!canEditDraft(draft)} onChange={(e) => setDraft(e.target.checked ? { ...draft, allDay: true, start: '', end: '' } : { ...draft, allDay: false })} aria-label="All day" />
                    <span />
                  </span>
                </label>
              )}
            </div>
            {draft.type !== 'unavailable' && !allDayOf(draft) && (
              <div className="row-2">
                <Field label="Start">
                  <Input type="time" value={draft.start} onChange={(e) => setDraft({ ...draft, start: e.target.value })} disabled={!canEditDraft(draft)} />
                </Field>
                <Field label="End">
                  <Input type="time" value={draft.end} onChange={(e) => setDraft({ ...draft, end: e.target.value })} disabled={!canEditDraft(draft)} />
                </Field>
              </div>
            )}
            {/* a round map button beside the place (Alex, 15 Oct): with a place written in, Google Maps opens
                with directions to it from where you are (the Maps app on a phone); with nothing yet, Maps
                opens to look one up, to copy its name or link back here. A pasted Maps link opens as it is. */}
            <Field label="Location">
              <div className="ev-loc">
                <Input value={draft.locationText} onChange={(e) => setDraft({ ...draft, locationText: e.target.value })} disabled={!canEditDraft(draft)} placeholder="Address, place or a Google Maps link" />
                <a
                  className="ev-map"
                  href={(() => {
                    const v = (draft.locationText || '').trim()
                    if (/^https?:\/\/\S*(google\.[a-z.]+\/maps|goo\.gl\/maps|maps\.app\.goo\.gl)/i.test(v)) return v
                    return v ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v)}` : 'https://www.google.com/maps'
                  })()}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={draft.locationText ? 'Directions in Google Maps' : 'Open Google Maps'}
                  title={draft.locationText ? 'Directions in Google Maps' : 'Open Google Maps'}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z" /><path d="M9 4v14M15 6v14" /></svg>
                </a>
              </div>
            </Field>
            <Field label="Notes">
              <Textarea rows={3} value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} disabled={!canEditDraft(draft)} />
            </Field>
            {draft.sourceDayId && <p className="fineprint">This event mirrors a shoot day from the schedule. Change the date there to keep them in sync.</p>}
            {draft.type === 'google' && draft.googleEventId && <p className="fineprint">Synced with Google Calendar. A change here is pushed there, and the other way round next time the page syncs.</p>}
          </div>
        )}
      </Modal>
    </div>
  )
}

/* the card beside an event the mouse rests on: at its right, else at its left, always whole on the screen */
function EventTip({ tip, color, kind, project, name }) {
  const { e, r } = tip
  const ref = useRef(null)
  const [at, setAt] = useState(null)
  useLayoutEffect(() => {
    const b = ref.current.getBoundingClientRect(), gap = 12
    const right = r.right + gap + b.width < window.innerWidth - 8
    const left = right ? r.right + gap : Math.max(8, r.left - gap - b.width)
    setAt({ left, top: Math.min(Math.max(8, r.top - 10), window.innerHeight - b.height - 8) })
  }, [tip]) // eslint-disable-line react-hooks/exhaustive-deps
  const days = e.endDate && e.endDate > e.date ? `${fmtDate(e.date)} to ${fmtDate(e.endDate)}` : fmtDate(e.date)
  const hours = e.start ? `${e.start}${e.end ? ` to ${e.end}` : ''}` : 'All day'
  const place = String(e.locationText || '').trim()
  const notes = String(e.notes || '').trim()
  return (
    <div ref={ref} className="cal-tip" role="tooltip" style={{ '--ev': color, left: at?.left ?? 0, top: at?.top ?? 0, visibility: at ? 'visible' : 'hidden' }}>
      <small className="cal-tip-kind"><i />{kind}{project ? ` · ${project}` : ''}</small>
      <strong>{name}</strong>
      <span>{days} · {hours}</span>
      {place && <span className="cal-tip-place">{/^https?:/i.test(place) ? 'On the map' : place}</span>}
      {notes && <p>{notes.length > 180 ? `${notes.slice(0, 180).trim()}…` : notes}</p>}
    </div>
  )
}
