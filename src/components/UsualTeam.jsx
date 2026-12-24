import { useMemo, useState } from 'react'
import { Button, Empty, Modal, useToast } from './ui.jsx'
import { projectWorkDate } from './WorkLog.jsx'
import { callsheetDefaults, uid, useStore } from '../lib/store.jsx'
import { sharedContact } from '../lib/library.js'
import { ensureMemberInProject, ensureTeamInLibrary } from '../lib/teamCrew.js'
import { syncLineWorklog, usualProfit, usualTeam } from '../lib/budget.js'
import { money } from '../lib/finance.js'

const videos = (project, n) => `${n} ${project.category === 'Music Video' ? 'videos' : 'projects'}`

/* How much of the budget stays here against what usually stays, on projects of the same kind and about the same money */
export function UsualProfit({ project, cap, total }) {
  const { state } = useStore()
  const u = useMemo(() => (total > 0 ? usualProfit(project, state.projects) : null), [project, state.projects, total])
  if (!u) return null
  const here = Math.round(((cap - total) / cap) * 100), x = (n) => `${Math.min(100, Math.max(0, n))}%`
  return (
    <div className="bc-usual" title={`Half of them left between ${u.lo}% and ${u.hi}%`}>
      <span className="budget-card-label">Usual</span>
      <span className="bc-usual-t">You keep <b className={here < u.lo ? 'low' : ''}>{here}%</b> here, usually <b>{u.mid}%</b></span>
      <span className="bc-usual-bar" aria-hidden="true">
        <i className="mid-half" style={{ left: x(u.lo), width: `calc(${x(u.hi)} - ${x(u.lo)})` }} />
        <i className="mid" style={{ left: x(u.mid) }} />
        <i className={`here${here < u.lo ? ' low' : ''}`} style={{ left: x(here) }} />
      </span>
      <span className="muted small">{videos(project, u.n)} of about {money(cap)}</span>
    </div>
  )
}

/* The usual people into the budget in one go, each with their usual job and amount (Alex, 24 Dec 2026: "the usual team,
   one click"). Each becomes a line like one made by hand: a teammate gets it in their My Finance. */
export default function UsualTeam({ project, newLine, onClose }) {
  const { state, update } = useStore()
  const toast = useToast()
  const [{ of, people }] = useState(() => usualTeam(project, state))
  const [on, setOn] = useState(() => people.filter((p) => p.usual).map((p) => p.key))
  const picked = people.filter((p) => on.includes(p.key))
  const sum = picked.reduce((a, p) => a + p.amount, 0)
  const save = () => {
    const date = projectWorkDate(project)
    update((s) => {
      const p = s.projects.find((x) => x.id === project.id)
      if (!p) return s
      p.budget = p.budget || { lines: [] }
      p.budget.lines = p.budget.lines || []
      if (picked.some((x) => x.user)) ensureTeamInLibrary(s)
      for (const x of picked) {
        const line = { ...newLine(), kind: (x.contact || x.lib)?.kind === 'cast' ? 'cast' : 'crew', category: x.category, description: x.category, estimate: x.amount, vatPct: x.vatPct, vendor: x.name }
        if (x.user) Object.assign(line, { memberId: x.user.id, date })
        else if (x.contact) line.contactId = x.contact.id
        else {
          const c = { id: uid(), kind: x.lib.kind, libraryId: x.lib.id, ...sharedContact(x.lib), dept: x.lib.dept || 'Production', role: x.category, callOffset: Number(callsheetDefaults(s)[x.lib.kind === 'cast' ? 'castOffset' : 'crewOffset'] || 0) }
          p.contacts = [...(p.contacts || []), c]
          line.contactId = c.id
        }
        p.budget.lines.push(line)
        syncLineWorklog(s, p, line)
        if (x.user) ensureMemberInProject(s, p, s.users.find((u) => u.id === x.user.id) || x.user, x.category)
      }
      p.updatedAt = new Date().toISOString()
      return s
    })
    toast(`${picked.length} ${picked.length === 1 ? 'person' : 'people'} added · ${money(sum)}`, 'ok')
    onClose()
  }
  return (
    <Modal open title="Usual team" onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>{people.length ? 'Cancel' : 'Close'}</Button>{people.length > 0 && <Button variant="primary" disabled={!picked.length} onClick={save}>Add {picked.length} {picked.length === 1 ? 'person' : 'people'} · {money(sum)}</Button>}</>}>
      {people.length ? (
        <div className="ut-list">
          {people.map((p) => (
            <button key={p.key} type="button" role="checkbox" aria-checked={on.includes(p.key)} className={`ut-row${on.includes(p.key) ? ' on' : ''}`} onClick={() => setOn(on.includes(p.key) ? on.filter((k) => k !== p.key) : [...on, p.key])}>
              <i aria-hidden="true" />
              <span className="ut-who"><b>{p.name}</b><span className="muted small">{p.category} · on {p.n} of your last {videos(project, of)}</span></span>
              <b>{money(p.amount)}</b>
            </button>
          ))}
        </div>
      ) : <Empty title="Nobody to add">Everyone you usually take is in this budget already, or there are not enough earlier projects of this kind yet.</Empty>}
    </Modal>
  )
}
