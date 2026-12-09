import { Suspense, lazy, useEffect, useRef } from 'react'
import { HashRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { ToastProvider } from './components/ui.jsx'
import { StoreProvider, can, useCurrentUser, useStore } from './lib/store.jsx'
import Login from './pages/Login.jsx'
import Project, { useProject } from './pages/Project.jsx'

// Each page is its own file, fetched the first time it is opened, so opening the app downloads
// a fraction of the code. A tab left open across a deploy asks for page files the new build no
// longer has; reload once to pick up the new build instead of failing on a blank page.
const RELOAD_KEY = 'tml_chunk_reload'
const session = (fn) => { try { return fn(window.sessionStorage) } catch { return null } }
function lazyPage(load) {
  return lazy(() => load().then(
    (m) => { session((s) => s.removeItem(RELOAD_KEY)); return m },
    (err) => {
      if (session((s) => s.getItem(RELOAD_KEY))) throw err
      session((s) => s.setItem(RELOAD_KEY, '1'))
      window.location.reload()
      return new Promise(() => {})
    },
  ))
}

// Home is where everyone lands: start fetching it right away, alongside the workspace data.
const dashboardFile = import('./pages/Dashboard.jsx')
const Dashboard = lazyPage(() => dashboardFile)
const CalendarAll = lazyPage(() => import('./pages/CalendarAll.jsx'))
const Team = lazyPage(() => import('./pages/Team.jsx'))
const Settings = lazyPage(() => import('./pages/Settings.jsx'))
const Overview = lazyPage(() => import('./pages/project/Overview.jsx'))
const Schedule = lazyPage(() => import('./pages/project/Schedule.jsx'))
const Whiteboard = lazyPage(() => import('./pages/project/Whiteboard.jsx'))
const Database = lazyPage(() => import('./pages/Database.jsx'))
const MyWork = lazyPage(() => import('./pages/MyWork.jsx'))
const Profile = lazyPage(() => import('./pages/Profile.jsx'))
const Office = lazyPage(() => import('./pages/Office.jsx'))
// Office and Notes share one page with tabs (Alex, 10 Oct)
const OfficeHub = lazyPage(() => import('./pages/OfficeHub.jsx'))
const RoardinoRoute = lazyPage(() => import('./pages/RoardinoPage.jsx').then((m) => ({ default: m.RoardinoRoute })))
const PublicDelivery = lazyPage(() => import('./pages/PublicDelivery.jsx'))
const Deliveries = lazyPage(() => import('./pages/Deliveries.jsx'))
const PublicStatus = lazyPage(() => import('./pages/PublicStatus.jsx'))
const PublicProject = lazyPage(() => import('./pages/PublicProject.jsx'))
const PublicEstimate = lazyPage(() => import('./pages/PublicEstimate.jsx'))
const PublicInvoice = lazyPage(() => import('./pages/PublicInvoice.jsx'))
const PublicDeck = lazyPage(() => import('./pages/PublicDeck.jsx'))
const PublicNote = lazyPage(() => import('./pages/PublicNote.jsx'))
const Finance = lazyPage(() => import('./pages/Finance.jsx'))
const MailArchive = lazyPage(() => import('./pages/MailArchive.jsx'))
const Budget = lazyPage(() => import('./pages/project/Budget.jsx'))
const Presentations = lazyPage(() => import('./pages/Presentations.jsx'))
const DeckEditor = lazyPage(() => import('./pages/Presentations.jsx').then((m) => ({ default: m.DeckEditor })))

// The pages people open most are fetched quietly once the app has settled, so a tap opens them at once instead of
// waiting for their file (Alex, 9 Dec: "the pages are slow to load"). One at a time, when the phone is idle.
if (typeof window !== 'undefined') {
  const warm = [
    () => import('./pages/project/Overview.jsx'), () => import('./pages/OfficeHub.jsx'), () => import('./pages/CalendarAll.jsx'),
    () => import('./pages/Finance.jsx'), () => import('./pages/Database.jsx'), () => import('./pages/MailArchive.jsx'),
    () => import('./pages/project/Budget.jsx'), () => import('./pages/Settings.jsx'), () => import('./pages/Deliveries.jsx'),
  ]
  const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300))
  const next = () => { const f = warm.shift(); if (!f) return; idle(() => { f().catch(() => {}).finally(next) }) }
  setTimeout(next, 2500)
}

// The company name while the workspace loads (Alex). Nothing is loaded yet, so the name is typed
// here rather than read from settings. Written like TML Chat's head: THEMADLIONS in one word, MAD
// heavier, alone in the middle of the screen with no card around it (the app and TML Chat alike).
function Loading() {
  return (
    <div className="login boot">
      <strong className="boot-name">THE<b>MAD</b>LIONS</strong>
    </div>
  )
}

// Where one was, kept for the visit. If a refresh ends on Home although the visit was elsewhere (a page that
// answered before its data was there sends one Home), go back there once (Alex, 7 Dec).
const bootAt = session((s) => s.getItem('tml_at')) || ''
const wasReload = (() => { try { return performance.getEntriesByType('navigation')[0]?.type === 'reload' } catch { return false } })()
const bootTime = Date.now()
let wentBack = false
function KeepPlace() {
  const at = useLocation()
  const navigate = useNavigate()
  const here = at.pathname + at.search
  useEffect(() => {
    if (wasReload && !wentBack && here === '/' && bootAt && bootAt !== '/' && Date.now() - bootTime < 15000) {
      wentBack = true
      navigate(bootAt, { replace: true })
      return
    }
    session((s) => s.setItem('tml_at', here))
  }, [here]) // eslint-disable-line react-hooks/exhaustive-deps

  // Every page stands where it was last scrolled to, when one comes back to it or refreshes (Alex, 7 Dec: "remember
  // the state I left it in"). A computer scrolls the window, a phone the .content box; both are noted per address.
  const cur = useRef({ path: '', settled: false })
  if (cur.current.path !== here) cur.current = { path: here, settled: false }
  useEffect(() => {
    const box = () => document.querySelector('.shell > .content')
    const all = () => session((s) => JSON.parse(s.getItem('tml_scroll') || '{}')) || {}
    const me = cur.current
    const want = Number(all()[here]) || 0
    let tries = 0
    let raf = 0
    const put = () => {
      const b = box()
      window.scrollTo(0, want)
      if (b) b.scrollTop = want
      const got = Math.max(window.scrollY, b ? b.scrollTop : 0)
      if (Math.abs(got - want) > 4 && ++tries < 90) raf = requestAnimationFrame(put)
      else me.settled = true
    }
    raf = requestAnimationFrame(put)
    const note = () => {
      if (!me.settled || cur.current !== me) return
      const b = box()
      const m = all()
      m[here] = Math.max(window.scrollY, b ? b.scrollTop : 0)
      session((s) => s.setItem('tml_scroll', JSON.stringify(m)))
    }
    window.addEventListener('scroll', note, { passive: true, capture: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', note, { capture: true }) }
  }, [here])
  return null
}

function RequireUser() {
  const user = useCurrentUser()
  const { ready } = useStore()
  const at = useLocation()
  if (!ready) return <Loading />
  // where one was is handed to the sign-in page, so a refresh that passes through it comes back here (Alex, 7 Dec)
  return user ? <><KeepPlace /><Outlet /></> : <Navigate to="/login" replace state={{ from: at.pathname + at.search }} />
}

function LoginGate() {
  const user = useCurrentUser()
  const { ready } = useStore()
  const from = useLocation().state?.from
  if (!ready) return <Loading />
  return user ? <Navigate to={from && from !== '/login' ? from : '/'} replace /> : <Login />
}

function PresentationMoved() {
  const { project } = useProject()
  return <Navigate to={`/office/deck/${project.id}`} replace />
}
function RoardinoLink() {
  const { token } = useParams()
  window.location.replace(`${import.meta.env.BASE_URL}roardino/?t=${encodeURIComponent(token || '')}`)
  return null
}
function OldOrdinoLink() {
  return (
    <div className="pub"><div className="pub-card"><h1>This ordino is no longer here</h1><p className="muted">Ask the production for the new link.</p></div></div>
  )
}
// the shot list links stopped when RoarList took the shot list over (Alex, 27 Oct)
function OldShotListLink() {
  return (
    <div className="pub"><div className="pub-card"><h1>This shot list is no longer here</h1><p className="muted">Ask the production for the new one.</p></div></div>
  )
}

// a page only for the people the administrator gave it to; anyone else goes to Home
function OnlyWith({ k, children }) {
  const user = useCurrentUser()
  return can(user, k) ? children : <Navigate to="/" replace />
}

/* A client's page (invoice, delivery, estimate, note, presentation) opened by someone of the team from inside the
   hub, or in the hub's own home-screen app where there is no browser Back (Alex, 28 Oct: "I can't get out of
   here"): a round glass ‹ in the corner back to where they were, or to Home. A client without a hub sign-in never
   sees it. */
const PUBLIC = /^\/(d|ps|e|inv|pr|n)\//
function PublicBack() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  if (!PUBLIC.test(pathname)) return null
  let team = false
  try { team = Object.keys(localStorage).some((k) => /^sb-.*-auth-token$/.test(k) || k === 'tml_session_v1') } catch { /* blocked */ }
  if (!team) return null
  return (
    <button type="button" className="pub-back" aria-label="Back to the hub" title="Back to the hub" onClick={() => (window.history.length > 1 ? navigate(-1) : navigate('/'))}>
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
    </button>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <ToastProvider>
        <HashRouter>
          <PublicBack />
          <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/login" element={<LoginGate />} />
            {/* RoarMe left the hub (Alex, 1 Nov 2026) and the hub's chat was taken out (Alex, 25 Nov): their old addresses land on Home */}
            <Route path="/roarme-signin" element={<Navigate to="/" replace />} />
            {/* the old ordino links stopped when Roardino took the ordino over (Alex, 23 Oct); Roardino's own crew
                links come as go.themadlions.com/?o/<token> and open its page */}
            <Route path="/s/:token" element={<OldOrdinoLink />} />
            <Route path="/o/:token" element={<RoardinoLink />} />
            <Route path="/d/:token" element={<PublicDelivery />} />
            <Route path="/ps/:token" element={<PublicStatus />} />
            <Route path="/pj/:token" element={<PublicProject />} />
            <Route path="/e/:token" element={<PublicEstimate />} />
            <Route path="/inv/:token" element={<PublicInvoice />} />
            <Route path="/sl/:token" element={<OldShotListLink />} />
            <Route path="/pr/:token" element={<PublicDeck />} />
            {/* a note opened from its link (Alex, 10 Oct) */}
            <Route path="/n/:token" element={<PublicNote />} />
            <Route element={<RequireUser />}>
              <Route path="chat-window/*" element={<Navigate to="/" replace />} />
              <Route path="roarme-app" element={<Navigate to="/" replace />} />
              <Route element={<Layout />}>
                <Route index element={<Dashboard />} />
                <Route path="calendar" element={<CalendarAll />} />
                <Route path="tasks" element={<OfficeHub />} />
                <Route path="chat/*" element={<Navigate to="/" replace />} />
                <Route path="roarme/*" element={<Navigate to="/" replace />} />
                {/* only for whom the administrator opens them (Alex, 27 Oct) */}
                <Route path="roardino" element={<OnlyWith k="roardino"><RoardinoRoute /></OnlyWith>} />
                <Route path="roarlist" element={<OnlyWith k="roarlist"><OfficeHub /></OnlyWith>} />
                <Route path="mywork" element={<MyWork />} />
                <Route path="me" element={<Navigate to="/settings" replace />} />
                <Route path="u/:id" element={<Profile />} />
                <Route path="drives" element={<Navigate to="/database/drives" replace />} />
                <Route path="office" element={<OfficeHub />} />
                <Route path="office/decks" element={<Presentations />} />
                <Route path="office/deck/:pid" element={<DeckEditor />} />
                <Route path="notes" element={<OfficeHub />} />
                <Route path="office/:pid/:docId" element={<Office />} />
                <Route path="share" element={<Deliveries />} />
                <Route path="database/:tab" element={<Database />} />
                {/* /database opens the first tab this person may see: Drives for those with the Drives permission (Alex, 23 Oct) */}
                <Route path="database/pcloud" element={<Navigate to="/pcloud" replace />} />
                <Route path="pcloud" element={<Navigate to="/" replace />} />
                <Route path="database" element={<Database />} />
                <Route path="people" element={<Navigate to="/database/cast" replace />} />
                <Route path="locations" element={<Navigate to="/database/locations" replace />} />
                <Route path="finance" element={<Finance />} />
                <Route path="mail-archive" element={<MailArchive />} />
                <Route path="invoices" element={<Finance start="invoices" />} />
                {/* Home and Projects are the same page now; keep old bookmarks alive */}
                <Route path="home" element={<Navigate to="/" replace />} />
                <Route path="team" element={<Team />} />
                <Route path="settings" element={<Settings />} />
                <Route path="p/:id" element={<Project />}>
                  <Route index element={<Overview />} />
                  {/* The song map moved into Script (a music video's "script" is the song) */}
                  <Route path="music" element={<Navigate to=".." replace />} />
                  <Route path="script" element={<Navigate to=".." replace />} />
                  {/* Breakdown is now framed inside Script */}
                  <Route path="breakdown" element={<Navigate to=".." replace />} />
                  {/* the Shotlist tab is gone (Alex, 27 Oct): shot lists are in the side menu's RoarList */}
                  <Route path="shots" element={<Navigate to=".." replace />} />
                  <Route path="schedule" element={<Schedule />} />
                  {/* Tasks is now on Overview */}
                  <Route path="tasks" element={<Navigate to=".." replace />} />
                  {/* Reports was taken out (Alex, 10 Oct); an old link opens the project */}
                  <Route path="reports" element={<Navigate to=".." replace />} />
                  <Route path="budget" element={<Budget />} />
                  {/* Equipment is now a section inside People (Project Database); keep old links alive */}
                  <Route path="gear" element={<Navigate to=".." replace />} />
                  {/* Post was taken out (Alex, 10 Oct); an old link opens the project */}
                  <Route path="post" element={<Navigate to=".." replace />} />
                  {/* Presentation moved to Organizer > Office (Alex, 24 Oct): an old link opens the deck there */}
                  <Route path="presentation" element={<PresentationMoved />} />
                  {/* Call sheets is now framed inside Schedule */}
                  <Route path="callsheets" element={<Navigate to="../schedule" replace />} />
                  {/* The project calendar is gone; the global Calendar in the sidebar covers it */}
                  <Route path="calendar" element={<Navigate to=".." replace />} />
                  {/* Locations is now a sub-tab inside People (Crew, Locations & Cast); keep old links alive */}
                  <Route path="locations" element={<Navigate to=".." replace />} />
                  {/* Script & Breakdown and Project Database are on Overview since 27 Oct: old links land there */}
                  <Route path="people" element={<Navigate to=".." replace />} />
                  <Route path="whiteboard" element={<Whiteboard />} />
                  {/* Files & notes is now framed on Overview */}
                  <Route path="notes" element={<Navigate to=".." replace />} />
                </Route>
              </Route>
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          </Suspense>
        </HashRouter>
      </ToastProvider>
    </StoreProvider>
  )
}
