/* Inside a project: the hub's project top row (back, cover, name and facts) with the project's own tools as the
   glass tab capsule. Each tool comes over, one by one, in the next steps; for now each tab says what it will hold. */
import { useEffect, useRef } from 'react'
import { Link, NavLink, Navigate, useLocation, useParams } from 'react-router-dom'
import { useGlide } from '../../src/lib/glide.js'
import { useIsMobile } from './ui.jsx'
import { useStudio } from './store.jsx'

const ico = (d) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
export const TOOLS = [
  { id: 'script', label: 'Script', icon: ico(<><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h3" /></>), says: 'The screenplay: write it, format it, revise it, AI beside you. Every scene feeds the rest.' },
  { id: 'shots', label: 'Shot list', icon: ico(<><rect x="3" y="6" width="13" height="12" rx="2.5" /><path d="m16 10 5-3v10l-5-3" /></>), says: 'Every shot of every scene, from the script, in shooting order, ticked on set.' },
  { id: 'board', label: 'Storyboard', icon: ico(<><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="7" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /><rect x="13" y="13" width="8" height="7" rx="1.5" /></>), says: 'A frame for each shot: drawn, uploaded or made with AI.' },
  { id: 'lights', label: 'Light plan', icon: ico(<><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3Z" /></>), says: 'The floor plan of each scene: camera, lights, actors, moves.' },
  { id: 'ordino', label: 'Ordino', icon: ico(<><rect x="4" y="4" width="16" height="17" rx="2.5" /><path d="M8 2.5v3M16 2.5v3M4 9.5h16M8 13.5h8M8 17h5" /></>), says: 'The day: call times, scenes, people, places. Sent to everyone.' },
  { id: 'budget', label: 'Budget', icon: ico(<><circle cx="12" cy="12" r="8.5" /><path d="M14.8 8.8A3.6 3.6 0 0 0 9 10.5c0 3.5 6 1.5 6 5a3.6 3.6 0 0 1-6 1.4M12 6v1.5M12 16.5V18" /></>), says: 'Lines, totals, what is spent and what is left.' },
]

const fmtDate = (iso) => { try { return new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) } catch { return iso } }

function MobileTabs({ id, onPick }) {
  const rowRef = useRef(null)
  const { pathname } = useLocation()
  useEffect(() => {
    const row = rowRef.current
    const on = row?.querySelector('.chip.on')
    if (!row || !on || row.scrollWidth <= row.clientWidth) return
    row.scrollTo({ left: on.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' })
  }, [pathname])
  return (
    <div className="ptabs-m">
      <nav ref={rowRef} className="chips ptabs-chips">
        {TOOLS.map((t) => (
          <NavLink key={t.id} to={`/p/${id}/${t.id}`} className={({ isActive }) => `chip${isActive ? ' on active' : ''}`} onClick={onPick}>{t.label}</NavLink>
        ))}
      </nav>
    </div>
  )
}

/* What the project already holds for a tool that is still to come: a first look at the data it will work on */
const eur = (v) => `€${Number(v || 0).toLocaleString('en-GB')}`
function Peek({ tool, project }) {
  const rows = {
    script: (project.scenes || []).map((s) => [s.num, s.heading, s.summary]),
    shots: (project.scenes || []).map((s) => [s.num, s.heading, 'Shots to plan']),
    board: (project.scenes || []).map((s) => [s.num, s.heading, 'Frames to draw']),
    lights: (project.locations || []).map((l, i) => [String(i + 1), l.name, 'Floor plan to draw']),
    ordino: [...(project.shootDays || []).map((d, i) => [`D${i + 1}`, fmtDate(d.date), 'Shoot day']), ...(project.crew || []).map((c) => ['', c.name, c.role]), ...(project.cast || []).map((c) => ['', c.name, c.role])],
    budget: (project.budget?.lines || []).map((l, i) => [String(i + 1), l.label, eur(l.amount)]),
  }[tool] || []
  if (!rows.length) return null
  const total = tool === 'budget' ? (project.budget?.lines || []).reduce((a, l) => a + Number(l.amount || 0), 0) : null
  return (
    <div className="rs-peek">
      {rows.map(([a, b, c], i) => (
        <div key={i} className="rs-peek-row"><span className="rs-peek-n">{a}</span><b>{b}</b><span className="rs-peek-c">{c}</span></div>
      ))}
      {total != null && <div className="rs-peek-row rs-peek-total"><span className="rs-peek-n" /><b>Total</b><span className="rs-peek-c">{eur(total)}</span></div>}
    </div>
  )
}

export default function Project() {
  const { id, tab } = useParams()
  const { projects } = useStudio()
  const mobile = useIsMobile()
  const glide = useGlide()
  const project = projects.find((p) => p.id === id)
  if (!project) return <Navigate to="/" replace />
  if (!tab) return <Navigate to={`/p/${id}/${TOOLS[0].id}`} replace />
  const tool = TOOLS.find((t) => t.id === tab) || TOOLS[0]
  const n = (k) => (project[k] || []).length
  const facts = [project.category, project.status === 'Delivered' && 'Delivered', project.client, project.startDate && `Shoot ${fmtDate(project.startDate)}`,
    n('scenes') && `${n('scenes')} scenes`, n('shootDays') && `${n('shootDays')} shoot days`, n('crew') && `${n('crew')} crew`].filter(Boolean).join(' · ')
  return (
    <div className="project rs-project">
      {!mobile && (
        <div className="proj-sticky">
          <div className="db-top proj-top">
            <Link to="/" className="icon-btn proj-back" aria-label="Projects" title="Projects">‹</Link>
            {project.coverThumb && <img className="proj-top-cover" src={project.coverThumb} alt="" />}
            <div className="proj-tt">
              <h1 className="page-title proj-name">{project.title}</h1>
              {facts && <span className="proj-facts">{facts}</span>}
            </div>
            <nav className="tabs db-tabs rs-tools">
              {TOOLS.map((t) => (
                <NavLink key={t.id} to={`/p/${id}/${t.id}`} className={({ isActive }) => (isActive ? 'active' : '')} onClick={glide.go}>
                  <span className="tab-ico">{t.icon}</span>
                  {t.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </div>
      )}
      {mobile && (
        <div className="project-head ph2">
          <Link to="/" className="ph2-back" aria-label="Projects" title="Projects"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14.5 5.5-6.5 6.5 6.5 6.5" /></svg></Link>
          {project.coverThumb ? <img className="ph2-cover" src={project.coverThumb} alt="" /> : <span className="ph2-cover none" />}
          <div className="ph2-tt">
            <h1>{project.title}</h1>
            {facts && <span className="ph2-facts">{facts}</span>}
          </div>
        </div>
      )}
      {mobile && <MobileTabs id={id} onPick={glide.go} />}
      <div className="tab-body glide-box" ref={glide.boxRef}>
        <div key={tool.id} className={glide.inClass}>
          <section className="panel rs-soon">
            <span className="rs-soon-ico">{tool.icon}</span>
            <h2>{tool.label}</h2>
            <p>{tool.says}</p>
            <Peek tool={tool.id} project={project} />
            <small>Comes into RoarSet in the next steps.</small>
          </section>
        </div>
      </div>
    </div>
  )
}
