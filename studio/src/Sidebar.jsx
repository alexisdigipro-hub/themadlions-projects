// The side menu on a computer, as on the hub (Alex, 14 Dec 2026): RoarSet and the studio on top, Projects, the projects
// opened last with their covers, the studio's people and plan, and you with Sign out at the foot. Phones keep their
// own layout (the menu is hidden under 821px).
import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../../src/components/icons.jsx'
import { useStudio } from './store.jsx'
import { useToast } from './ui.jsx'
import { StudioWindow } from './Home.jsx'
import { Wordmark } from './Login.jsx'
import { sampleProjects } from './samples.js'
import { planOf } from './data.js'

const initialsOf = (s = '') => String(s).split(/[\s@.]+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase() || '?'
const RECENT = 'rs_recent'
const readRecent = () => { try { return JSON.parse(localStorage.getItem(RECENT) || '[]') } catch { return [] } }

export default function Sidebar() {
  const { studio, members, projects, user, me, signOut, saveProject } = useStudio()
  const { pathname } = useLocation()
  const nav = useNavigate()
  const toast = useToast()
  const [studioOpen, setStudioOpen] = useState(false)
  const [recent, setRecent] = useState(readRecent)

  // a project opened goes to the top of Recent
  const openId = (pathname.match(/^\/p\/([^/]+)/) || [])[1]
  useEffect(() => {
    if (!openId) return
    setRecent((r) => {
      const next = [openId, ...r.filter((x) => x !== openId)].slice(0, 6)
      try { localStorage.setItem(RECENT, JSON.stringify(next)) } catch { /* private window */ }
      return next
    })
  }, [openId])
  const shown = recent.map((id) => projects.find((p) => p.id === id)).filter(Boolean).slice(0, 5)

  const addSamples = async () => {
    try {
      for (const p of sampleProjects()) await saveProject(p)
      toast('5 sample projects added', 'ok')
      nav('/')
    } catch (e) { toast(`Could not add them: ${e.message}`, 'error') }
  }
  const people = members.filter((m) => m.status !== 'removed').length

  return (
    <aside className="sidebar rs-side">
      <div className="sidebar-logo rs-side-logo">
        <Wordmark small />
        <small>{studio?.name}</small>
      </div>
      <nav className="sidenav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="nav-ico">{Icon.projects?.()}</span>
          <span className="nav-label">Projects</span>
          <span className="nav-count">{projects.length}</span>
        </NavLink>
        {shown.length > 0 && <span className="rs-side-section">Recent</span>}
        {shown.map((p) => (
          <NavLink key={p.id} to={`/p/${p.id}`} className={() => (openId === p.id ? 'active rs-side-proj' : 'rs-side-proj')} title={p.title}>
            <span className="rs-side-cover">{p.coverThumb ? <img src={p.coverThumb} alt="" /> : <span />}</span>
            <span className="nav-label">{p.title || 'Untitled'}</span>
          </NavLink>
        ))}
        <span className="rs-side-section">Studio</span>
        <button type="button" className="rs-side-btn" onClick={() => setStudioOpen(true)}>
          <span className="nav-ico">{Icon.team?.()}</span>
          <span className="nav-label">People</span>
          <span className="nav-count">{people}</span>
        </button>
        <button type="button" className="rs-side-btn" onClick={() => setStudioOpen(true)}>
          <span className="nav-ico">{Icon.finance?.()}</span>
          <span className="nav-label">Plan</span>
          <span className="nav-count">{planOf(studio?.plan).name}</span>
        </button>
        {(me?.role === 'owner' || me?.role === 'admin') && (
          <button type="button" className="rs-side-btn" onClick={addSamples}>
            <span className="nav-ico">{Icon.archive?.()}</span>
            <span className="nav-label">Sample projects</span>
          </button>
        )}
      </nav>
      <div className="sidebar-foot me-card">
        <button type="button" className="user-chip me-link rs-me-link" title={user?.email || ''} onClick={() => setStudioOpen(true)}>
          <span className="me-ava">{initialsOf(user?.name || user?.email)}</span>
          <span className="me-text"><b>{user?.name || user?.email}</b><small>{me?.role === 'owner' ? 'Owner' : me?.role === 'admin' ? 'Admin' : 'Member'}</small></span>
        </button>
        <button type="button" className="sign-out me-out" aria-label="Sign out" title="Sign out" onClick={async () => { await signOut(); nav('/login') }}>
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" /><path d="M10 16l-4-4 4-4M6 12h10" /></svg>
        </button>
      </div>
      <StudioWindow open={studioOpen} onClose={() => setStudioOpen(false)} />
    </aside>
  )
}
