import { dueInvoices } from '../lib/invoiceDue.js'
import { contactsUsed, warmContacts } from '../lib/addressBook.js'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Fragment, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { can, seesDatabase, useCurrentUser, useLive, useStore, viewAsReturnPath, whenMs } from '../lib/store.jsx'
import { Icon } from './icons.jsx'
import { NoticePopup } from './Notices.jsx'
import MiniPlayer from './MiniPlayer.jsx'
import { useToast } from './ui.jsx'
import { backupDue, pcloudBackup } from '../lib/pcloud.js'
const PCLOUD_BACKUP_OFF = true
import { syncTeamCrew } from '../lib/teamCrew.js'
import { remote } from '../lib/supabase.js'
import Guard from './Guard.jsx'
import SaveStatus from './SaveStatus.jsx'
import DataAlerts from './DataAlerts.jsx'
import ReminderAsk from './ReminderAsk.jsx'
import { listenSwipes, swipeTabs } from '../lib/swipeTabs.js'
import { applyTeamLook, localLook } from '../lib/teamLook.js'
import { useArrowPages } from '../lib/arrowTabs.js'

// Roardino's frame, kept alive between visits (Alex, 25 Oct: it flickered and was slow to open every time)
const RoardinoFrame = lazy(() => import('../pages/RoardinoPage.jsx').then((m) => ({ default: m.RoardinoFrame })))

function Logo({ name, subtitle, logo }) {
  return (
    <div className="logo">
      {logo ? <img className="logo-img" src={logo} alt="" /> : <span className="logo-mark" aria-hidden="true" />}
      <span className="logo-text">
        <strong>{name}</strong>
        <em>{subtitle}</em>
      </span>
    </div>
  )
}


/* The skins' bar across the top (chat and you) is gone (Alex, 9 Oct): both are in the sidebar. */

export default function Layout() {
  const { state, logout, viewAs, setViewAs, sessionId, update } = useStore()
  const { replies } = useLive()
  const user = useCurrentUser()
  const nav = useNavigate()
  const { pathname, search } = useLocation()

  /* When each person was last in the app, so Alex can see it in Settings > Team. Supabase keeps
     the real sign-in time in auth.users, which a browser cannot read, so everyone stamps their
     own member row instead: it goes through the same profile column a member is already allowed
     to write, so there is no new table and no SQL to run. Once per half hour at most, never
     while viewing as someone else, and never from a stale render. */
  const stamped = useRef(false)
  /* The team in the crew (Alex, 26 Nov): an administrator opening the hub puts every member into Database > Crew and
     every member paid on a budget line into that project's crew, once per visit, after it has settled (lib/teamCrew.js) */
  const teamSynced = useRef(false)
  useEffect(() => {
    if (teamSynced.current || viewAs || user?.role !== 'admin' || !state.users.length || !state.projects.length) return
    teamSynced.current = true
    setTimeout(() => update((s) => { syncTeamCrew(s); return s }), 4000)
  }, [user?.role, viewAs, state.users.length, state.projects.length]) // eslint-disable-line react-hooks/exhaustive-deps

  /* Settings > Data > Backup to pCloud > Every week: an administrator opening the app takes it when
     the last one is a week old, quietly, once per visit; a failure waits for the next visit. */
  const backedUp = useRef(false)
  const latest = useRef(state)
  latest.current = state
  useEffect(() => {
    // the weekly backup to pCloud is off (8 Dec): it uploaded the whole hub in the background 20 s after an admin opened it
    if (PCLOUD_BACKUP_OFF) return
    if (backedUp.current || !remote || viewAs || user?.role !== 'admin' || !state.users.length || !backupDue(state.settings)) return
    backedUp.current = true
    // after the app has settled, so the backup holds everything loaded
    setTimeout(() => {
      if (!backupDue(latest.current.settings)) return
      pcloudBackup(latest.current)
        .then(() => update((s) => { s.settings = { ...s.settings, pcloudBackupAt: new Date().toISOString() }; return s }))
        .catch(() => {})
    }, 20000)
  }, [user?.role, viewAs, state.settings?.pcloudAutoBackup, state.users.length]) // eslint-disable-line react-hooks/exhaustive-deps
  /* Mail Archive waits about four seconds for its first answer (24 Dec 2026): on a computer where it has been opened
     before, its first list is fetched quietly once the hub has settled, once per visit, so the page opens with it */
  useEffect(() => {
    if (!remote || viewAs || user?.role !== 'admin' || !window.matchMedia('(min-width: 821px)').matches) return undefined
    try { if (!localStorage.getItem('tml-ma-used')) return undefined } catch { return undefined }
    const id = user.id
    const t = setTimeout(() => (window.requestIdleCallback || setTimeout)(() => import('../pages/MailArchive.jsx').then((m) => m.warmArchive(id)).catch(() => {})), 4000)
    return () => clearTimeout(t)
  }, [user?.id, user?.role, viewAs])
  // Contacts the same way: its list is there before the page is opened (24 Dec 2026)
  useEffect(() => {
    if (!remote || viewAs || user?.role !== 'admin' || !contactsUsed() || !window.matchMedia('(min-width: 821px)').matches) return undefined
    const t = setTimeout(() => (window.requestIdleCallback || setTimeout)(warmContacts), 3000)
    return () => clearTimeout(t)
  }, [user?.id, user?.role, viewAs])
  // The phone's header height as --topbar-h, so a bar that sticks under it (a project's tabs)
  // sits flush whatever the logo and text size make it. 0 on a computer, where it is hidden.
  const topbarRef = useRef(null)
  useEffect(() => {
    const el = topbarRef.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const set = () => document.documentElement.style.setProperty('--topbar-h', `${el.offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (stamped.current || viewAs || !sessionId) return
    const me = state.users.find((u) => u.id === sessionId)
    if (!me) return
    stamped.current = true
    const last = me.profile?.lastSeen
    if (last && Date.now() - whenMs(last) < 30 * 60 * 1000) return
    update((s) => {
      const u = s.users.find((x) => x.id === sessionId)
      if (u) u.profile = { ...(u.profile || {}), lastSeen: new Date().toISOString() }
      return s
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId, viewAs, state.users.length])

  /* The hub's look is the administrator's (Alex, 22 Oct): the team's theme, accent, typeface and icons go on every
     app as it opens (lib/teamLook.js). Until one is kept, the administrator's own look becomes the team's. */
  const teamLook = state.settings?.look
  const lookKey = JSON.stringify(teamLook || null)
  useEffect(() => {
    if (teamLook) { applyTeamLook(teamLook); return }
    if (user?.role === 'admin' && !viewAs && sessionId) update((st) => { st.settings = { ...st.settings, look: localLook() }; return st })
  }, [lookKey, user?.role, viewAs, sessionId]) // eslint-disable-line react-hooks/exhaustive-deps
  /* Answers left by clients on delivery pages. What came in since the last time the Share page
     was opened. */
  const [shareReadAt, setShareReadAt] = useState(() => localStorage.getItem('tml_share_read') || '')
  useEffect(() => {
    const h = () => setShareReadAt(localStorage.getItem('tml_share_read') || '')
    window.addEventListener('tml-share-read', h)
    return () => window.removeEventListener('tml-share-read', h)
  }, [])
  const mayShare = can(user, 'share')
  const newReplies = mayShare ? (replies || []).filter((r) => whenMs(r.at) > whenMs(shareReadAt)).length : 0

  // A reply landing while the app is open says so at once, rather than waiting to be found.
  const toast = useToast()
  const lastReply = useRef(null)
  useEffect(() => {
    const latest = replies?.length ? whenMs(replies[replies.length - 1].at) : 0
    if (lastReply.current === null) { lastReply.current = latest; return } // first load is not news
    if (mayShare && latest > lastReply.current) {
      const r = replies[replies.length - 1]
      const what = r.status === 'approved' ? 'approved the cut' : r.status === 'changes' ? 'asked for changes' : 'answered'
      toast(`${r.name || 'A client'} ${what}`, r.status === 'approved' ? 'ok' : undefined)
    }
    lastReply.current = latest
  }, [replies, mayShare])

  const items = [
    { to: '/', label: 'Home', end: true, show: can(user, 'projects'), icon: 'home' },
    { to: '/calendar', label: 'Calendar', show: can(user, 'calendar'), icon: 'calendar' },
    // Office, once the Organizer (Alex, 10 Oct; renamed 29 Oct): Tasks, Notes, RoarList and Documents as tabs of one
    // page, opening on Tasks (or on Notes for someone without Tasks); where Tasks was, so on a phone it is among the first five
    { to: can(user, 'tasks') ? '/tasks' : '/notes', label: 'Office', show: true, icon: 'tasks', also: ['/tasks', '/notes', '/office', '/roarlist'] },
    // Roardino, the ordino maker, in the hub (Alex, 23 Oct): for whoever has the Ordino permission, in the side menu
    // and in a phone's bar
    // since 27 Oct a tab of Share (Alex); the side menu keeps it only for someone with the Ordino permission but not Share
    { to: '/roardino', label: 'Roardino', show: remote && can(user, 'roardino') && !can(user, 'share'), icon: 'callsheets' },
    // RoarList, the shot lists (Alex, 27 Oct), is a tab of Office since 29 Oct, after Notes
    { to: '/mywork', label: 'My Finance', show: user?.role !== 'admin' && !user?.permissions?.salaried, icon: 'mywork' },
    { to: '/database', label: 'Database', show: seesDatabase(user), icon: 'database' },
    // Drives is a tab of the Database now (Alex, 10 Oct)
    // pCloud on its own, administrators only (Alex, 1 Dec)
    // pCloud left the menu and its page is off (Alex, 8 Dec: "take it out of the menu and switch it off if it weighs")
    // Outbox, once Share (Alex, 29 Oct): what goes out to clients; the address stays /share
    { to: '/share', label: 'Outbox', show: mayShare, icon: 'post', badge: newReplies, also: ['/roardino'] },
    // Invoices is a tab of Finance again (Alex, 10 Oct), so /invoices lights Finance
    { to: '/finance', label: 'Finance', show: user?.role === 'admin', icon: 'finance', badge: user?.role === 'admin' ? dueInvoices(state.finance?.invoices).length : 0, also: ['/invoices'] },
    // the mail taken off the servers into pCloud (Alex, 8 Dec), administrators only
    { to: '/mail-archive', label: 'Mail Archive', tabLabel: 'Mail', show: remote && user?.role === 'admin', icon: 'archive' },
    // My profile is now the first tab of Settings, on every platform (Alex, 10 Oct)
    { to: '/settings', label: 'Settings', show: true, icon: 'settings' },
  ].filter((i) => i.show)
  const tabItems = items.filter((i) => i.phone !== false) // the phone's bar and its swipe

  /* On a phone there is no side menu any more (Alex, 10 Oct): every page is in the bar at the foot,
     which slides sideways when they do not fit; the page you are on is brought into view. */
  const tabsRef = useRef(null)
  // the bar's real height as --tabbar-real, so what floats above it (the chat's folders) clears it
  useEffect(() => {
    const el = tabsRef.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const set = () => { if (el.offsetHeight) document.documentElement.style.setProperty('--tabbar-real', `${el.offsetHeight}px`) }
    set()
    const ro = new ResizeObserver(set)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  // the bar at the foot draws in as the page scrolls down and comes back as it scrolls up, as Instagram's (Alex, 8 Dec)
  useEffect(() => {
    const html = document.documentElement
    let last = 0, raf = 0
    const posOf = (t) => (t && t !== document && t.scrollHeight > t.clientHeight + 4 ? t.scrollTop : (window.scrollY || document.scrollingElement?.scrollTop || 0))
    const on = (e) => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        if (!matchMedia('(max-width: 820px)').matches) return html.classList.remove('tab-small')
        const y = posOf(e.target)
        const d = y - last
        if (y < 40) html.classList.remove('tab-small')
        else if (d > 6) html.classList.add('tab-small')
        else if (d < -6) html.classList.remove('tab-small')
        if (Math.abs(d) > 6 || y < 40) last = y
      })
    }
    window.addEventListener('scroll', on, { capture: true, passive: true })
    return () => { window.removeEventListener('scroll', on, { capture: true }); html.classList.remove('tab-small'); if (raf) cancelAnimationFrame(raf) }
  }, [])
  // a sideways swipe on a phone: the next or previous tab of a project when one is open; else of the
  // page's own tabs (Organizer's Tasks · Notes · Office, the Database's, Finance's, Settings' chips;
  // Alex, 14 Oct), tapped as if by hand, and past its first or last one the bar's; else of this bar
  const swipeRef = useRef(null)
  // mode 'dry' only says whether there is somewhere to go (the magnetic swipe asks while the finger moves)
  swipeRef.current = (dir, mode) => {
    if (swipeTabs.project) return swipeTabs.project(dir, mode)
    const own = [...document.querySelectorAll('.content :is(nav.db-tabs, nav.settings-chips, nav.settings-tabs) > :is(a, button)')].filter((el) => el.offsetParent)
    const on = own.findIndex((el) => el.classList.contains('active') || el.classList.contains('on'))
    const next = on < 0 ? null : own[on + (dir === 'next' ? 1 : -1)]
    if (next) {
      if (mode !== 'dry') { next.click(); next.scrollIntoView?.({ inline: 'nearest', block: 'nearest' }) }
      return true
    }
    const at = tabItems.findIndex((i) => (i.end ? pathname === i.to : pathname === i.to || pathname.startsWith(`${i.to}/`) || i.also?.some((p) => pathname.startsWith(p))))
    const to = at < 0 ? null : tabItems[at + (dir === 'next' ? 1 : -1)]
    if (to && mode !== 'dry') nav(to.to)
    return !!to
  }
  // ↑ / ↓ go up and down the side menu on a computer (Alex, 27 Oct)
  const sideNavRef = useRef(null)
  useArrowPages(sideNavRef)
  useEffect(() => listenSwipes((dir, mode) => (window.matchMedia?.('(max-width: 820px)').matches ? swipeRef.current?.(dir, mode) : false)), [])
  // on a phone a new page comes in with a short slide and its tiles one after another (Alex, 16 Oct);
  // not when a magnetic swipe already brought it in
  // Roardino opens once and then stays, hidden on the other pages, so coming back to it is instant
  // and in Share, as its Roardino tab (Alex, 27 Oct: "I go to Share to make whatever is to be sent")
  const onRoardino = pathname === '/roardino' || (pathname === '/share' && new URLSearchParams(search).get('tab') === 'roardino')
  const [keepRoardino, setKeepRoardino] = useState(false)
  useEffect(() => { if (onRoardino) setKeepRoardino(true) }, [onRoardino])
  // not for the pages that are a frame (Roardino, RoarList): the slide moved their fixed frame and it jumped
  const framePage = pathname === '/roardino' || pathname === '/roarlist'
  useEffect(() => {
    const el = document.querySelector('.content')
    if (!el || framePage || !window.matchMedia?.('(max-width: 820px)').matches || el.dataset.magnet) return undefined
    el.classList.remove('page-in')
    void el.offsetWidth
    el.classList.add('page-in')
    const t = setTimeout(() => el.classList.remove('page-in'), 700)
    return () => clearTimeout(t)
  }, [pathname])
  useEffect(() => {
    const bar = tabsRef.current
    const on = bar?.querySelector('a.active')
    if (!bar || !on || bar.scrollWidth <= bar.clientWidth) return
    bar.scrollTo({ left: on.offsetLeft - (bar.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' })
  }, [pathname])

  return (
    <div className="shell">
      {viewAs && (
        <div className="viewas-bar" role="status">
          <span>You are looking at the app as <b>{user?.name || 'someone else'}</b>. Nothing can be changed while you do.</span>
          <button type="button" onClick={() => { setViewAs(''); nav(viewAsReturnPath()) }}>Stop</button>
        </div>
      )}
      {/* a phone's top bar: the name in the middle, MAD heavier, as in TML Chat (Alex, 10 Oct) */}
      <header className="topbar" ref={topbarRef}>
        <span className="tg-brand topbar-brand">THE<b>MAD</b>LIONS</span>
      </header>

      <aside className="sidebar">
        <div className="sidebar-logo">
          <Logo name={state.workspace.name} subtitle={state.workspace.subtitle} logo={state.settings?.logo} />
        </div>
        <nav className="sidenav" ref={sideNavRef}>
          {items.map((i) => (
            <Fragment key={i.to}>
              {/* the app skins split the menu like their designs: the work above, you below */}
              {i.to === '/settings' && <span className="nav-section">Account</span>}
              <NavLink to={i.to} end={i.end} title={i.label} className={({ isActive }) => (isActive || i.also?.some((p) => pathname.startsWith(p)) ? 'active' : '')}>
                <span className="nav-ico">{Icon[i.icon]?.()}</span>
                <span className="nav-label">{i.label}</span>
                {i.badge > 0 && <span className="nav-badge">{i.badge}</span>}
              </NavLink>
            </Fragment>
          ))}
        </nav>
        {/* you, at the foot of the menu (Alex, 26 Nov: "more aligned, centred, a different version, it looks old"): one glass
            capsule with your picture or initials, your name and your role, which opens your profile, and a round sign-out */}
        <div className="sidebar-foot me-card">
          <NavLink to="/settings" className="user-chip me-link" title={user?.email || ''}>
            <span className="me-ava">{user?.profile?.thumb || user?.profile?.photo ? <img src={user.profile.thumb || user.profile.photo} alt="" /> : (user?.name || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase()}</span>
            <span className="me-text"><b>{user?.name}</b><small>{user?.role === 'admin' ? 'Administrator' : 'Team'}</small></span>
          </NavLink>
          <button
            type="button"
            className="sign-out me-out"
            aria-label="Sign out"
            title="Sign out"
            onClick={() => {
              logout()
              nav('/login')
            }}
          >
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" /><path d="M10 16l-4-4 4-4M6 12h10" /></svg>
          </button>
        </div>
      </aside>

      <main className="content">
        {remote && !viewAs && user?.role === 'admin' && <DataAlerts />}
        {remote && !viewAs && user?.role === 'admin' && state.finance?.settings?.invoiceReminders?.on === true && <ReminderAsk />}
        <Guard at={pathname}>
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </Guard>
        {keepRoardino && <Suspense fallback={null}><RoardinoFrame shown={onRoardino} inShare={pathname === '/share'} /></Suspense>}
      </main>
      {remote && <SaveStatus />}
      <NoticePopup />
      <MiniPlayer />

      <nav className="tabbar" aria-label="Main" ref={tabsRef}>
        {tabItems.map((i) => (
          <NavLink key={i.to} to={i.to} end={i.end} className={({ isActive }) => (isActive || i.also?.some((p) => pathname.startsWith(p)) ? 'active' : '')}>
            <span className="tab-ico-wrap">{Icon[i.icon]?.()}{i.badge > 0 && <span className="nav-badge">{i.badge}</span>}</span>
            <span className="tab-lbl">{i.tabLabel || i.label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
