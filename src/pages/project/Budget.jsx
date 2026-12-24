import { ensureMemberInProject, ensureTeamInLibrary } from '../../lib/teamCrew.js'
import { useEffect, useMemo, useState } from 'react'
import { Button, Confirm, Empty, Field, Input, Modal, Select, Textarea, useToast } from '../../components/ui.jsx'
import { useProject } from '../Project.jsx'
import { DbBar } from '../../components/DbTools.jsx'
import { callsheetDefaults, uid } from '../../lib/store.jsx'
import { contactToLibrary, locationToLibrary, sharedContact, sharedLocation } from '../../lib/library.js'
import { fmtDate } from '../../lib/dates.js'
import { projectWorkDate } from '../../components/WorkLog.jsx'
import { can, useCurrentUser, useStore } from '../../lib/store.jsx'
import PaymentModal, { BulkPaymentModal } from '../../components/PaymentModal.jsx'
import { claimOf, lineBalance, lineEstimate, lineTotal, lineVat, linePaid, budgetMissing, usualExpense, payeeOf, syncLineWorklog, dropLineWorklog, dropLineMoney } from '../../lib/budget.js'
import { groupPairs } from '../../lib/budgetCats.js'
import { useDragOrder } from '../../lib/dragOrder.js'
import { deleteFile } from '../../lib/files.js'
import UsualTeam, { UsualProfit } from '../../components/UsualTeam.jsx'
import ClientPay from '../../components/ClientPay.jsx'
import { ReceiptModal, ReceiptView } from '../../components/Receipt.jsx'

// line icons for the Budget's + and ⋯ menus (Alex, 8 Dec: "gather the menus into the buttons")
const ic = (d) => <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
const B_I = {
  plus: ic(<path d="M12 5v14M5 12h14" />),
  more: <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>,
  line: ic(<><path d="M8 6h12M8 12h12M8 18h12" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>),
  receipt: ic(<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>),
  team: ic(<><circle cx="9" cy="8" r="3.2" /><path d="M3 19c0-3.3 2.7-5.6 6-5.6s6 2.3 6 5.6" /><path d="M15.5 5.2a3.2 3.2 0 0 1 0 5.6M17.5 13.8c2.1.7 3.5 2.6 3.5 5.2" /></>),
  edit: ic(<><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M14 6l4 4" /></>),
  undo: ic(<><path d="M9 14 4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></>),
  trash: ic(<><path d="M4 7h16M10 11v6M14 11v6" /><path d="M6 7l1 13h10l1-13M9 7V4h6v3" /></>),
}

// The categories and their groups live in Settings > Budget (src/lib/budgetCats.js holds the
// standard list and the helpers). The page reads them through groupPairs() below.
// memberId: a team member this line pays; the line is then mirrored into their My work (see
// syncLineWorklog). contactId / locationId: this project's own cast, crew or location (no app
// account, so no My work entry) — picking one just locks vendor to their current name. vendor
// keeps the name so Finance, CSV and print read the same as before, and is still free text when
// none of the three is picked. date: the day the work is done, which is the date My work files
// the job under. estimate: the one amount of the line. qty / unit / rate stay in the data for
// lines made before the form went down to one amount; lineEstimate() still reads them. vatPct:
// optional VAT % on top of the amount, 0 by default so old lines are unaffected.
export const emptyLine = () => ({ id: uid(), category: 'Camera', description: '', qty: 1, unit: 'flat', rate: 0, estimate: '', vatPct: '', actual: '', vendor: '', memberId: '', contactId: '', locationId: '', date: '', notes: '' })
export { lineEstimate }
export const money = (n, cur = 'EUR') => new Intl.NumberFormat('en-GB', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(Number(n) || 0)

// Contingency and currency are gone from the page (Alex: euros only, no contingency), so a
// project's total is simply the sum of its lines, whatever an old project still stores.
export function budgetTotals(project) {
  const b = project.budget || { lines: [] }
  const est = b.lines.reduce((a, l) => a + lineTotal(l), 0)
  const act = b.lines.reduce((a, l) => a + Number(l.actual || 0), 0)
  return { est, act, total: est, lines: b.lines.length }
}

/* The project's Budget (what the client pays) as one card: the amount itself, editable in
   place, what the lines cost, what is still to pay (only while something is) and the profit, then
   what the client has given (Alex, 24 Dec 2026: Committed and Paid said the same thing twice). */
function BudgetCard({ project, cap, total, toPay, toConfirm, editable, onCap }) {
  const [val, setVal] = useState(cap ? String(cap) : '')
  useEffect(() => { setVal(cap ? String(cap) : '') }, [cap])
  const commit = () => {
    const n = val.trim() === '' ? '' : Number(val)
    if (n !== '' && Number.isNaN(n)) return setVal(cap ? String(cap) : '')
    if (n !== (cap || '')) onCap(n)
  }
  const pct = cap ? Math.min(100, Math.round((total / cap) * 100)) : 0
  const paidPct = cap ? Math.min(100, Math.round((Math.max(0, total - toPay - toConfirm) / cap) * 100)) : 0
  const margin = cap ? Math.round(((cap - total) / cap) * 100) : 0
  const over = cap && total > cap
  const tone = !cap ? '' : over ? 'over' : pct >= 90 ? 'warn' : 'ok'
  return (
    <section className={`panel budget-card no-print ${tone}`}>
      <div className="budget-card-row">
        <div className="budget-card-main">
          {editable ? (
            <label className="budget-card-field">
              <span className="budget-card-cur">€</span>
              <input type="number" min="0" inputMode="decimal" aria-label="Budget" title="The budget" value={val} placeholder="0" onChange={(e) => setVal(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
            </label>
          ) : (
            <span className="budget-card-amount">{cap ? money(cap) : '—'}</span>
          )}
        </div>
        {cap || total ? (
          <div className="budget-card-stats">
            <div><span className="budget-card-label">Costs</span><strong>{money(total)}</strong></div>
            {toPay > 0 && <div><span className="budget-card-label">To pay</span><strong className="bc-owed">{money(toPay)}</strong></div>}
            {toConfirm > 0 && <div><span className="budget-card-label">To confirm</span><strong className="bc-owed">{money(toConfirm)}</strong></div>}
            {total > 0 && !toPay && !toConfirm && <div><span className="budget-card-label">To pay</span><strong className="bc-done"><i className="b-ok" />All paid</strong></div>}
            {cap ? <div><span className="budget-card-label">{over ? 'Loss' : 'Profit'}</span><strong className="budget-card-left">{money(Math.abs(cap - total))}<small>{Math.abs(margin)}%</small></strong></div> : null}
          </div>
        ) : (
          <span className="muted small">Set the amount and you see the costs and the profit.</span>
        )}
      </div>
      {cap ? (
        <div className="budget-card-bar" title={`Costs are ${Math.round((total / cap) * 100)}% of the budget${toPay ? `, ${money(toPay)} still to pay` : ''}`}>
          <div className="budget-card-fill bc-part" style={{ width: `${pct}%` }} />
          <div className="budget-card-fill" style={{ width: `${paidPct}%` }} />
        </div>
      ) : null}
      <ClientPay project={project} />
      {cap ? <UsualProfit project={project} cap={cap} total={total} /> : null}
    </section>
  )
}

/* Who sees what on a project's Budget (Alex, 9 Oct):
   - administrators: everything, as before;
   - a teammate with Budget (view or edit): the lines, Add line and Add receipt, but no totals (no
     Budget card, no Total) and no fees: a line paying a team member (a receipt's refund aside) or
     this project's cast or crew is not shown. With edit they can also change and delete the lines
     they see;
   - a teammate without Budget: the tab reads "Add Receipt" (Project.jsx) and holds only that, plus
     the receipts they added themselves.
   It decides what the page shows, not what is sent: the budget travels inside the project. */
export const isFee = (l) => (!!l.memberId && !l.reimburse) || !!l.contactId

export default function Budget({ slot }) {
  const me = useCurrentUser()
  return can(me, 'budget') ? <BudgetPage slotOver={slot} /> : <ReceiptsOnly />
}

/* The Budget tab of someone without Budget: Add receipt, and the receipts they added here */
function ReceiptsOnly() {
  const { project } = useProject()
  const { state } = useStore()
  const me = useCurrentUser()
  const [adding, setAdding] = useState(false)
  const [view, setView] = useState(null)
  const groups = useMemo(() => groupPairs(state.settings, project.budget?.lines || []), [state.settings, project.budget])
  const mine = (project.budget?.lines || []).filter((l) => l.receipt && l.receipt.addedBy === me?.id).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))
  return (
    <div className="budget">
      <section className="panel receipts-only">
        <div className="grow">
          <h3>Add a receipt</h3>
          <p className="muted small">Paid for something on {project.title}? Photograph the receipt and it goes into the project's expenses.</p>
        </div>
        <Button variant="primary" onClick={() => setAdding(true)}>🧾 Add receipt</Button>
      </section>
      {mine.length > 0 && (
        <section className="panel">
          <h3>Your receipts</h3>
          <table className="table">
            <tbody>
              {mine.map((l) => (
                <tr key={l.id}>
                  <td className="muted small">{l.date ? fmtDate(l.date) : ''}</td>
                  <td>{l.description}{l.reimburse && <span className="receipt-refund">refund</span>}</td>
                  <td className="num">{money(lineTotal(l))}</td>
                  <td className="row-actions"><button type="button" className="receipt-chip" onClick={() => setView(l.receipt)}>🧾<span>Receipt</span></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
      {adding && <ReceiptModal project={project} groups={groups} onClose={() => setAdding(false)} />}
      {view && <ReceiptView receipt={view} onClose={() => setView(null)} />}
    </div>
  )
}

function BudgetPage({ slotOver }) {
  const { project, edit, canEdit, slot: topSlot } = useProject()
  // on the Overview (7 Dec) its buttons go into the Budget box's own head, not the project's top row
  const slot = slotOver === undefined ? topSlot : slotOver
  const { state, update } = useStore()
  const me = useCurrentUser()
  const team = (state.users || []).filter((u) => u.active !== false)
  const teamLabel = (u) => `${u.name}${u.profile?.position ? ` · ${u.profile.position}` : ''}`
  const cast = (project.contacts || []).filter((c) => c.kind === 'cast')
  const crew = (project.contacts || []).filter((c) => c.kind === 'crew')
  const locations = project.locations || []
  const contactLabel = (c) => `${c.name}${c.role ? ` · ${c.role}` : c.character ? ` · ${c.character}` : ''}`
  const locationLabel = (l) => `${l.name}${l.type ? ` · ${l.type}` : ''}`
  // the company library's crew who are not on this project yet (Alex, 7 Dec: "the crew straight in the budget, with
  // From library where a line is entered"): picking one makes them this project's crew when the line is saved
  const onProject = new Set((project.contacts || []).map((c) => c.libraryId).filter(Boolean))
  const libCrew = (state.library?.contacts || []).filter((c) => c.kind === 'crew' && !c.memberId && !onProject.has(c.id)).sort((a, b) => String(a.name).localeCompare(String(b.name)))
  const libCast = (state.library?.contacts || []).filter((c) => c.kind === 'cast' && !onProject.has(c.id)).sort((a, b) => String(a.name).localeCompare(String(b.name)))
  const locOnProject = new Set((project.locations || []).map((l) => l.libraryId).filter(Boolean))
  const libLocs = (state.library?.locations || []).filter((l) => !locOnProject.has(l.id)).sort((a, b) => String(a.name).localeCompare(String(b.name)))
  // the kinds of expense offered in a new line (Alex, 8 Dec), and his own added to them, kept in Settings
  const hiddenExp = state.settings?.budgetExpenseHidden || []
  const expenseTypes = [...new Set([...EXPENSE_TYPES, ...(state.settings?.budgetExpenseTypes || [])])].filter((x) => !hiddenExp.includes(x))
  // an × on each kind takes it off the list, the usual ones too (Alex, 8 Dec); lines already made keep their words
  const dropExpenseType = (name) => update((s) => { s.settings = s.settings || {}; s.settings.budgetExpenseTypes = (s.settings.budgetExpenseTypes || []).filter((x) => x !== name); if (EXPENSE_TYPES.includes(name)) s.settings.budgetExpenseHidden = [...new Set([...(s.settings.budgetExpenseHidden || []), name])]; return s })
  const addExpenseType = (name) => update((s) => { s.settings = s.settings || {}; s.settings.budgetExpenseHidden = (s.settings.budgetExpenseHidden || []).filter((x) => x !== name); const l = s.settings.budgetExpenseTypes || []; if (!l.includes(name) && !EXPENSE_TYPES.includes(name)) s.settings.budgetExpenseTypes = [...l, name]; return s })
  const contactKind = (id) => (project.contacts || []).find((c) => c.id === id)?.kind
  const toast = useToast()
  const editable = canEdit('budget')
  const admin = me?.role === 'admin'
  // Budget view is enough to add a line or a receipt; changing and deleting lines needs edit
  const canAdd = editable || (can(me, 'budget') && !project.frozen)
  const budget = project.budget || { lines: [] }
  const [draft, setDraft] = useState(null)
  const draftState = draft
  const [pay, setPay] = useState(null) // line
  const [addReceipt, setAddReceipt] = useState(false)
  const [viewReceipt, setViewReceipt] = useState(null)
  const [usual, setUsual] = useState(false)
  const [menu, setMenu] = useState('') // 'add' or a line's id: the small menus of the + and of each line's ⋯ (Alex, 8 Dec)
  const [armed, setArmed] = useState('') // Unpay and Delete ask for a second tap inside the menu
  // lines ticked for one payment together; only lines with money still owed can be ticked
  const canPay = me?.role === 'admin' && editable
  // a team member who marked their fee paid in their own My Finance (Alex, 16 Oct): the line shows it
  // paid until the production records a payment itself (Pay), which then takes over; it is left out of
  // "Select every unpaid line" so nobody pays it twice
  const selfPaid = (l) => !l.payments?.length && !!l.memberId && !!claimOf(state.worklog, l)
  const payable = (l) => lineEstimate(l) > 0 && lineBalance(l) > 0 && !selfPaid(l)
  const [picked, setPicked] = useState([])
  const [bulkPay, setBulkPay] = useState(false)
  const pickedLines = budget.lines.filter((l) => picked.includes(l.id) && payable(l))
  const openIds = budget.lines.filter(payable).map((l) => l.id)
  const allPicked = openIds.length > 0 && openIds.every((id) => picked.includes(id))
  const togglePick = (ids, on) => setPicked((p) => (on ? [...new Set([...p, ...ids])] : p.filter((x) => !ids.includes(x))))
  const cur = 'EUR'
  const isNewLine = !!draft && !budget.lines.some((l) => l.id === draft.id)
  // this person's most recent budget line on any project: the same team member, or the same cast/crew/location by name
  const lastLineOf = (kind, id) => {
    if (!kind || !id) return null
    const name = kind === 'contact' ? (project.contacts || []).find((c) => c.id === id)?.name : kind === 'location' ? (project.locations || []).find((l) => l.id === id)?.name : ''
    const norm = (x) => (x || '').trim().toLowerCase()
    const hits = []
    for (const p of state.projects || []) {
      for (const l of p.budget?.lines || []) {
        const same = kind === 'member' ? l.memberId === id : name && norm(l.vendor) === norm(name)
        if (same && lineEstimate(l) > 0) hits.push({ line: l, project: p, when: l.date || p.startDate || p.updatedAt || '' })
      }
    }
    return hits.sort((a, b) => String(b.when).localeCompare(String(a.when)))[0] || null
  }
  // groups from Settings, plus an "Unlisted" group for lines whose category was removed there
  const BUDGET_GROUPS = useMemo(() => groupPairs(state.settings, budget.lines), [state.settings, budget.lines])
  const CATEGORIES = BUDGET_GROUPS.flatMap(([, cats]) => cats)

  // Alex wants one table, not a section per group. Until he drags a line the groups still set
  // the order, so crew stays above camera above post the way Settings has them and a line whose
  // category was removed there sits at the end under Unlisted. The first drag saves the order he
  // can see, his move included, and from then on the budget keeps its own order and the groups
  // only name the lines. Nothing is written until he actually drags something.
  const sorted = useMemo(
    () => BUDGET_GROUPS.flatMap(([, cats]) => budget.lines.filter((l) => cats.includes(l.category))),
    [BUDGET_GROUPS, budget.lines],
  )
  const rows = budget.ordered ? budget.lines : sorted
  // fees stay with the administrators
  const shown = useMemo(() => (admin ? rows : rows.filter((l) => !isFee(l))), [admin, rows])
  const byId = useMemo(() => Object.fromEntries(shown.map((l) => [l.id, l])), [shown])
  const { order, dragId, rowRef, bind, rowBind } = useDragOrder(
    shown.map((l) => l.id),
    (next) => edit((p) => {
      p.budget = p.budget || { lines: [] }
      // the lines this person cannot see keep their places, the ones they moved fill the rest
      const vis = new Set(next)
      let k = 0
      const ids = rows.map((l) => (vis.has(l.id) ? next[k++] : l.id))
      p.budget.lines = ids.map((id) => p.budget.lines.find((l) => l.id === id)).filter(Boolean)
      p.budget.ordered = true
    }),
  )
  const t0 = budgetTotals(project)
  const t = { ...t0, act: t0.act + budget.lines.filter(selfPaid).reduce((a, l) => a + lineEstimate(l), 0) }

  // what is still owed, VAT included like the costs beside it; a fee its owner says is paid waits for a Confirm
  const withVat = (l, n) => n * (1 + Number(l.vatPct || 0) / 100)
  const owing = budget.lines.filter((l) => !l.txId)
  const toPay = owing.filter((l) => !selfPaid(l)).reduce((a, l) => a + withVat(l, lineBalance(l)), 0)
  const toConfirm = owing.filter(selfPaid).reduce((a, l) => a + withVat(l, lineBalance(l)), 0)
  // what the budget may be forgetting: a pill opens the line to fill in, its × says it is not needed here
  const missing = admin && editable ? budgetMissing(project, (state.users || []).filter((u) => u.role === 'admin').map((u) => u.id)) : []
  const fill = (m) => setDraft(m.line ? { ...m.line, kind: kindOf(m.line, project.contacts) } : { ...emptyLine(), category: '', ...(m.key === 'location' ? { kind: 'location' } : { kind: 'expense', description: usualExpense(m.key, expenseTypes) }) })
  const notNeeded = (key) => edit((p) => { p.budget.skip = [...new Set([...(p.budget.skip || []), key])] })

  // whom a line can pay: a teammate is a fee, so only an administrator picks one (a refund line keeps its own)
  const payTeam = admin ? team : team.filter((u) => u.id === draft?.memberId)
  const save = () => {
    let draft = { ...draftState }
    // the category behind a line that is not a person's job (Alex, 8 Dec): locations, props and expenses file themselves
    if (draft.kind && !['crew', 'cast'].includes(draft.kind)) { draft.category = catFor(draft, CATEGORIES); draft.fin = finFor(draft) } else delete draft.fin
    const typedJob = (draft.category || '').trim()
    if (['crew', 'cast'].includes(draft.kind) && !draft.category) draft.category = draft.kind === 'cast' ? 'Cast' : CATEGORIES[0] || 'Misc'
    // Alex: crew lines rarely need a description beyond their category, props and gear do. Empty = the category.
    // crew and cast have no description of their own: the job is what they do (Alex, 17 Dec 2026: a line showed
    // "Film Director" left over from the person it was first made for, with no way to see it in Edit)
    const description = (['crew', 'cast'].includes(draft.kind || kindOf(draft, project.contacts)) ? '' : (draft.description || '').trim()) || draft.category
    if (!description) return toast('Pick a category or describe the line.', 'error')
    if (draft.kind === 'props' && !(draftState.description || '').trim()) return toast('Write what the prop is.', 'error')
    if (draft.kind === 'expense' && !(draftState.description || '').trim()) return toast('Pick the kind of expense.', 'error')
    if (admin && budget.cap) {
      const others = budget.lines.filter((l) => l.id !== draft.id).reduce((a, l) => a + lineTotal(l), 0)
      const newTotal = others + lineTotal(draft)
      if (newTotal > Number(budget.cap) && t.total <= Number(budget.cap)) toast(`Careful: this line takes the budget ${money(newTotal - Number(budget.cap), cur)} over the cap.`, 'error')
      else if (newTotal > Number(budget.cap)) toast(`Budget is ${money(newTotal - Number(budget.cap), cur)} over the cap.`, 'error')
    }
    // The whole state, not just the project: a line paid to a team member also writes their My work.
    const who = team.find((u) => u.id === draft.memberId)
    // someone picked from the library becomes this project's crew, tied to their library entry
    const libC = draft.libPick ? (state.library?.contacts || []).find((c) => c.id === draft.libPick) : null
    const offset = (k) => Number(callsheetDefaults(state)[k === 'cast' ? 'castOffset' : 'crewOffset'] || 0)
    const newCrew = libC ? { id: uid(), kind: libC.kind === 'cast' ? 'cast' : 'crew', libraryId: libC.id, ...sharedContact(libC), dept: libC.dept || (libC.kind === 'cast' ? 'Cast' : 'Production'), role: libC.role || draft.category || '', callOffset: offset(libC.kind) }
      : draft.newName?.trim() && ['crew', 'cast'].includes(draft.kind) ? { id: uid(), kind: draft.kind, name: draft.newName.trim(), dept: draft.kind === 'cast' ? 'Cast' : 'Production', role: draft.category || '', phone: (draft.newInfo?.phone || '').trim(), email: (draft.newInfo?.email || '').trim(), callOffset: offset(draft.kind), fresh: true }
      : null
    const libL = draft.libLoc ? (state.library?.locations || []).find((l) => l.id === draft.libLoc) : null
    const newLoc = libL ? { id: uid(), libraryId: libL.id, ...sharedLocation(libL), sceneLocations: [] }
      : draft.kind === 'location' && draft.newName?.trim() && !draft.locationId ? { id: uid(), name: draft.newName.trim(), address: (draft.newInfo?.address || '').trim(), type: draft.newInfo?.type || 'Interior', contact: (draft.newInfo?.contact || '').trim(), phone: (draft.newInfo?.phone || '').trim(), notes: '', sceneLocations: [], fresh: true }
      : null
    if (newLoc) draft = { ...draft, locationId: newLoc.id }
    if (newCrew) draft = { ...draft, contactId: newCrew.id }
    const contact = newCrew || (draft.contactId ? (project.contacts || []).find((c) => c.id === draft.contactId) : null)
    const loc = newLoc || (draft.locationId ? locations.find((l) => l.id === draft.locationId) : null)
    const line = { ...draft, description, vendor: who ? who.name : contact ? contact.name : loc ? loc.name : '' }
    delete line.filledFrom // only the form's note of where the amounts came from
    delete line.libPick
    delete line.libLoc
    delete line.newName
    delete line.newInfo
    update((s) => {
      const p = s.projects.find((x) => x.id === project.id)
      if (!p) return s
      p.budget = p.budget || { lines: [] }
      // someone or somewhere new goes into the company Database too, tied to this project's entry (Alex, 8 Dec)
      s.library = s.library || { contacts: [], locations: [] }
      if (newCrew?.fresh) { const e = contactToLibrary(newCrew); e.role = typedJob; s.library.contacts = [...(s.library.contacts || []), e]; newCrew.libraryId = e.id }
      if (newLoc?.fresh) { const e = locationToLibrary(newLoc); s.library.locations = [...(s.library.locations || []), e]; newLoc.libraryId = e.id }
      if (newCrew) { delete newCrew.fresh; p.contacts = p.contacts || []; p.contacts.push(newCrew) }
      if (newLoc) { delete newLoc.fresh; p.locations = p.locations || []; p.locations.push(newLoc) }
      const i = p.budget.lines.findIndex((l) => l.id === line.id)
      if (i >= 0) p.budget.lines[i] = line
      else p.budget.lines.push(line)
      p.updatedAt = new Date().toISOString()
      syncLineWorklog(s, p, line)
      // a teammate paid here joins the project's crew and the company library (Alex, 26 Nov)
      if (who && !line.reimburse) { ensureTeamInLibrary(s); ensureMemberInProject(s, p, s.users.find((u) => u.id === who.id) || who, line.category) }
      return s
    })
    setDraft(null)
    toast(who ? `Line saved, and it is now in ${who.name}'s My Finance` : contact || loc ? `Line saved, linked to ${(contact || loc).name}` : 'Line saved', 'ok')
  }
  // a receipt's file goes first, while the line still records it (pCloud only deletes what a project records)
  const remove = async (id) => {
    const r = budget.lines.find((l) => l.id === id)?.receipt
    if (r) await deleteFile(r).catch(() => {})
    removeLine(id)
  }
  // take a payment back (Alex, 26 Nov: "if I pressed Pay, to be able to undo it"): the line's payments and their
  // Finance expenses go, the line is owed again, and a teammate's job in My Finance turns back to pending
  const unpay = (id) => update((s) => {
    const p = s.projects.find((x) => x.id === project.id)
    const l = p?.budget?.lines?.find((x) => x.id === id)
    if (!l) return s
    const ids = new Set((l.payments || []).map((x) => x.txId).filter(Boolean))
    s.finance.transactions = s.finance.transactions.filter((t) => !ids.has(t.id))
    l.payments = []
    l.actual = ''
    p.updatedAt = new Date().toISOString()
    syncLineWorklog(s, p, l)
    const w = (s.worklog || []).find((e) => e.budgetLineId === l.id)
    if (w) { w.status = 'pending'; w.paidDate = '' }
    return s
  })
  const removeLine = (id) => update((s) => {
    const p = s.projects.find((x) => x.id === project.id)
    if (!p?.budget) return s
    const gone = p.budget.lines.find((l) => l.id === id)
    p.budget.lines = p.budget.lines.filter((l) => l.id !== id)
    // the people and places live in the budget now (Alex, 8 Dec: "whatever I take out of the budget leaves the project
    // too"): the last line of a crew or cast member, a team member or a location takes them out of the project as well
    const rest = p.budget.lines
    if (gone?.contactId && !rest.some((l) => l.contactId === gone.contactId)) p.contacts = (p.contacts || []).filter((c) => c.id !== gone.contactId)
    if (gone?.memberId && !rest.some((l) => l.memberId === gone.memberId)) p.contacts = (p.contacts || []).filter((c) => c.memberId !== gone.memberId)
    if (gone?.locationId && !rest.some((l) => l.locationId === gone.locationId)) {
      p.locations = (p.locations || []).filter((x) => x.id !== gone.locationId)
      ;(p.shootingDays || []).forEach((d) => d.locationId === gone.locationId && (d.locationId = ''))
    }
    // a person or place the line knew only by name goes too, once no line names them (Alex, 8 Dec)
    const nm = (x) => String(x || '').trim().toLowerCase()
    const who = nm(gone && payeeOf(gone))
    if (who && !rest.some((l) => nm(payeeOf(l)) === who)) {
      p.contacts = (p.contacts || []).filter((c) => !(nm(c.name) === who && !rest.some((l) => l.contactId === c.id || (c.memberId && l.memberId === c.memberId))))
      if (gone.kind === 'location') p.locations = (p.locations || []).filter((x) => !(nm(x.name) === who && !rest.some((l) => l.locationId === x.id)))
    }
    p.updatedAt = new Date().toISOString()
    dropLineMoney(s, gone)
    return s
  })
  const setCap = (v) => edit((p) => {
    p.budget = p.budget || { lines: [] }
    p.budget.cap = v
  })
  const anyVat = shown.some((l) => Number(l.vatPct) > 0)
  const anyOpen = shown.some((l) => l.payments?.length && lineBalance(l) > 0)
  return (
    <div className="budget">
      {canAdd && (
        <DbBar slot={slot} className="no-print">
          <div className="toolbar-actions">
            {/* round buttons (Alex, 8 Dec): + adds a line, the people add the usual team, the receipt adds a receipt */}
            <button type="button" className="ov-round b-plus" onClick={() => setDraft({ ...emptyLine(), kind: 'crew', category: '' })} aria-label="Add line" title="Add line">{B_I.plus}</button>
            {admin && editable && <button type="button" className="ov-round b-plus" onClick={() => setUsual(true)} aria-label="Usual team" title="Usual team">{B_I.team}</button>}
            <button type="button" className="ov-round b-plus b-rcpt" onClick={() => setAddReceipt(true)} aria-label="Add receipt" title="Add receipt">{B_I.receipt}</button>
          </div>
        </DbBar>
      )}

      {!shown.length && admin && (editable || budget.cap) && <BudgetCard project={project} cap={Number(budget.cap) || 0} total={t.total} toPay={toPay} toConfirm={toConfirm} editable={editable} onCap={setCap} />}

      {!shown.length ? (
        null /* no empty notice (Alex, 8 Dec): the box shows only the amount card until a line comes */
      ) : (
        <article className="sheet topsheet">
          {/* the amount card and the lines are one frame (Alex, 8 Dec) */}
          {admin && (editable || budget.cap) && <BudgetCard project={project} cap={Number(budget.cap) || 0} total={t.total} toPay={toPay} toConfirm={toConfirm} editable={editable} onCap={setCap} />}
          <header className="sheet-head b-print-only">
            <div>
              <div className="sheet-brand">{project.producer || 'THEMADLIONS'}</div>
              <h1>{project.title}</h1>
              <div className="muted">Budget top sheet · {project.category}{admin && budget.cap ? ` · client budget ${money(budget.cap, cur)}` : ''}</div>
            </div>
            {admin && <div className="sheet-call">
              <div className="sheet-call-label">Total</div>
              <div className="sheet-call-time">{money(t.total, cur)}</div>
              {budget.cap ? (
                <div className={t.total > budget.cap ? 'over' : 'under'}>{t.total > budget.cap ? `${money(t.total - budget.cap, cur)} over cap` : `${money(budget.cap - t.total, cur)} under cap`}</div>
              ) : null}
            </div>}
          </header>

          <table className="table budget-table">
            <thead>
              <tr>
                {editable && <th className="grip no-print" />}
                {canPay && openIds.length > 0 && <th className="pick no-print">{openIds.length > 0 && <label className="b-tick"><input type="checkbox" checked={allPicked} onChange={(e) => togglePick(openIds, e.target.checked)} aria-label="Select every unpaid line" title="Select every unpaid line" /></label>}</th>}
                <th>Name</th><th>Item</th><th className="num">Amount</th>{anyVat && <th>VAT</th>}<th className="num">Paid</th>{anyOpen && <th className="num">Balance</th>}{editable && <th className="no-print" />}
              </tr>
            </thead>
            <tbody>
              {order.map((id) => byId[id]).filter(Boolean).map((l) => (
                <tr key={l.id} ref={rowRef(l.id)} {...(editable ? rowBind(l.id) : {})} className={`${picked.includes(l.id) && payable(l) ? 'picked' : ''}${dragId === l.id ? ' dragging' : ''}${editable ? ' can-drag' : ''}`}>
                  {editable && (
                    <td className="grip no-print">
                      <button type="button" className="grip-btn" aria-label={`Move ${l.description || l.category}`} title="Drag to move this line" {...bind(l.id)}>⠿</button>
                    </td>
                  )}
                  {canPay && openIds.length > 0 && <td className="pick no-print">{payable(l) && <label className="b-tick"><input type="checkbox" checked={picked.includes(l.id)} onChange={(e) => togglePick([l.id], e.target.checked)} aria-label={`Select ${l.description} to pay`} /></label>}</td>}
                  {/* Name first, then the item (Alex, 8 Dec); a line with nobody (props, expenses) shows what it is there */}
                  <td className="b-name" onClick={editable ? () => setDraft({ ...l, kind: kindOf(l, project.contacts) }) : undefined}>
                    {(() => {
                      const who = payeeOf(l)
                      const what = String(l.description || '').split(' | ')[0].trim()
                      const cat = itemOf(l, project.contacts)
                      const extra = what && what.toLowerCase() !== cat.trim().toLowerCase() && !['crew', 'cast'].includes(kindOf(l, project.contacts)) ? what : ''
                      return who
                        ? <>{who}{l.memberId ? ' (team)' : l.contactId ? ` (${contactKind(l.contactId) || 'crew'})` : l.locationId ? ' (location)' : ''}{extra && <div className="muted small">{extra}</div>}</>
                        : <span>{extra}</span>
                    })()}
                    {l.notes && <div className="muted small">{l.notes}</div>}
                  </td>
                  <td className="b-item" onClick={editable ? () => setDraft({ ...l, kind: kindOf(l, project.contacts) }) : undefined}>
                    <span className="b-cat"><i />{itemOf(l, project.contacts)}</span>
                    {l.receipt && <button type="button" className="receipt-chip no-print" onClick={(e) => { e.stopPropagation(); setViewReceipt(l.receipt) }} title="Open the receipt">🧾<span>Receipt</span></button>}
                    {l.reimburse && l.memberId && <span className="receipt-refund">refund</span>}
                  </td>
                  <td className="num b-amt">{money(lineTotal(l), cur)}</td>
                  {anyVat && <td className="muted small b-vat">{Number(l.vatPct) > 0 && <span title={`${money(lineEstimate(l), cur)} + ${l.vatPct}% VAT`}>VAT included</span>}</td>}
                  <td className="num b-paid">{!anyOpen && l.payments?.length > 0 && lineBalance(l) <= 0 && <i className="b-ok" title="Paid" />}{selfPaid(l) && <i className="b-ok b-wait" title="Waiting for your confirmation" />}{l.payments?.length ? <>{money(linePaid(l), cur)}{lineBalance(l) > 0 && l.payments.some((p) => p.kind === 'advance') && <div className="muted small">advance</div>}</> : selfPaid(l) ? <span title={`${l.vendor || 'They'} marked this paid in My Finance. It is not in Finance until an administrator confirms it.`}>{money(lineEstimate(l), cur)}<div className="muted small">says paid</div></span> : l.actual !== '' && l.actual != null && Number(l.actual) ? money(l.actual, cur) : ''}</td>
                  {anyOpen && <td className={`num b-bal ${l.payments?.length && lineBalance(l) > 0 ? 'over' : ''}`}>{l.payments?.length ? (lineBalance(l) > 0 ? money(lineBalance(l), cur) : <span className="under">settled</span>) : selfPaid(l) ? <span className="muted">to confirm</span> : ''}</td>}
                  {editable && (
                    <td className="row-actions b-acts no-print">
                      {me?.role === 'admin' && lineEstimate(l) > 0 && lineBalance(l) > 0 && <button type="button" className="b-pay" onClick={() => setPay(l)}>{selfPaid(l) ? 'Confirm' : 'Pay'}</button>}
                      <span className="ov-menu-wrap">
                        <button type="button" className={`ov-round b-dots${menu === l.id ? ' on' : ''}`} onClick={() => { setArmed(''); setMenu(menu === l.id ? '' : l.id) }} aria-label="More" title="Edit, Unpay, Delete">{B_I.more}</button>
                        {menu === l.id && <>
                          <div className="b-scrim" onClick={() => setMenu('')} />
                          <div className="ov-menu b-menu">
                            <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); setDraft({ ...l, kind: kindOf(l, project.contacts) }) }}>{B_I.edit}<span>Edit</span></button>
                            {me?.role === 'admin' && (l.payments?.length > 0 || (!l.txId && l.actual !== '' && l.actual != null && Number(l.actual) > 0)) && (
                              <button type="button" className="ov-menu-row" onClick={() => { if (armed !== 'unpay') return setArmed('unpay'); setMenu(''); unpay(l.id); toast('Payment taken back') }}>{B_I.undo}<span>{armed === 'unpay' ? 'Tap again to unpay' : 'Unpay'}</span></button>
                            )}
                            <button type="button" className="ov-menu-row danger" onClick={() => { if (armed !== 'del') return setArmed('del'); setMenu(''); remove(l.id) }}>{B_I.trash}<span>{armed === 'del' ? 'Tap again to delete' : 'Delete'}</span></button>
                          </div>
                        </>}
                      </span>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          {missing.length > 0 && (
            <div className="b-missing no-print">
              <span className="muted small">No amount yet</span>
              {missing.map((m) => (
                <span key={m.key} className="blw-chip">
                  <button type="button" onClick={() => fill(m)} title={`Add the amount for ${m.label}`}>{m.label}</button>
                  <button type="button" className="blw-x" onClick={() => notNeeded(m.key)} aria-label={`${m.label} is not needed here`} title="Not needed here"><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
                </span>
              ))}
            </div>
          )}

          {admin && !(editable || budget.cap) && <table className="table budget-totals">
            <tbody>
              <tr className="grand"><td>Total</td><td className="num">{money(t.total, cur)}</td><td className="num">{t.act ? <span className={t.act > t.total ? 'over' : 'muted'}>{money(t.act, cur)} paid</span> : ''}</td></tr>
            </tbody>
          </table>}
        </article>
      )}

      {canPay && pickedLines.length > 0 && (
        <div className="bulk-bar no-print">
          <span><strong>{pickedLines.length} line{pickedLines.length === 1 ? '' : 's'}</strong> selected · {money(pickedLines.reduce((a, l) => a + lineBalance(l), 0), cur)} to pay{pickedLines.some((l) => Number(l.vatPct) > 0) ? ' before VAT' : ''}</span>
          <span className="bulk-bar-actions">
            <Confirm className="b-bulk-del" label={`Delete ${pickedLines.length}`} title="Delete the selected lines, their payments in Finance too" onConfirm={async () => { const ids = pickedLines.map((l) => l.id); for (const id of ids) await remove(id); setPicked([]); toast(`${ids.length} line${ids.length === 1 ? '' : 's'} deleted`) }}>Delete</Confirm>
            <Button variant="ghost" size="sm" onClick={() => setPicked([])}>Clear</Button>
            <Button variant="primary" size="sm" onClick={() => setBulkPay(true)}>Pay selected</Button>
          </span>
        </div>
      )}

      {usual && <UsualTeam project={project} newLine={emptyLine} onClose={() => setUsual(false)} />}
      {addReceipt && <ReceiptModal project={project} groups={BUDGET_GROUPS} onClose={() => setAddReceipt(false)} />}
      {viewReceipt && <ReceiptView receipt={viewReceipt} onClose={() => setViewReceipt(null)} />}
      {pay && <PaymentModal project={project} line={budget.lines.find((l) => l.id === pay.id) || pay} onClose={() => setPay(null)} />}
      {bulkPay && <BulkPaymentModal project={project} lines={pickedLines} onClose={() => setBulkPay(false)} onDone={() => setPicked([])} />}
      {draft && (
        <Modal
          open
          wide
          title={isNewLine ? 'New budget line' : 'Edit budget line'}
          onClose={() => setDraft(null)}
          footer={
            <>
              <Button variant="ghost" onClick={() => setDraft(null)}>Cancel</Button>
              <Button variant="primary" onClick={save}>Save line</Button>
            </>
          }
        >
          <LineWho draft={draft} setDraft={setDraft} isNew={isNewLine} admin={admin} payTeam={payTeam} cast={cast} crew={crew} libCast={libCast} libCrew={libCrew} locations={locations} libLocs={libLocs}
            categories={CATEGORIES} expenseTypes={expenseTypes} onAddExpense={addExpenseType} onDropExpense={dropExpenseType} lastLineOf={lastLineOf} workDate={() => projectWorkDate(project)} />
          {draft.memberId && (
            <Field label="Work date" hint={`Goes into ${team.find((u) => u.id === draft.memberId)?.name || 'their'} My Finance${draft.date ? ` on ${fmtDate(draft.date)}` : ', dated today'}.`}><Input type="date" value={draft.date || ''} onChange={(e) => setDraft({ ...draft, date: e.target.value })} /></Field>
          )}
          {/* One amount per line, Alex's call. An old line made as quantity × rate shows its total here and is saved as that total. VAT is optional, next to it, and folds into the line's total. */}
          <div className="row-2">
            <Field label={`Amount (${cur})`} hint={draft.payments?.length ? `${money(linePaid(draft), cur)} paid so far, ${draft.payments.length} payment${draft.payments.length === 1 ? '' : 's'} recorded in Finance.` : 'What this costs. Payments are recorded from Finance or with Pay on the line.'}>
              <Input type="number" min="0" step="0.01" value={draft.estimate === '' || draft.estimate == null ? (lineEstimate(draft) || '') : draft.estimate} onChange={(e) => setDraft({ ...draft, estimate: e.target.value, qty: 1, unit: 'flat', rate: 0 })} placeholder="800" />
            </Field>
            <Field label="VAT %" hint={Number(draft.vatPct) > 0 ? `${money(lineVat(draft), cur)} VAT, ${money(lineTotal(draft), cur)} total.` : 'Leave empty when there is none.'}>
              <Input type="number" min="0" step="0.5" value={draft.vatPct} onChange={(e) => setDraft({ ...draft, vatPct: e.target.value })} placeholder="24" />
            </Field>
          </div>
          <Field label="Notes"><Textarea rows={2} value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} /></Field>
          {/* no Receipt in the line's window (Alex, 8 Dec): receipts come in through the Budget's receipt button */}
        </Modal>
      )}
    </div>
  )
}

/* A new budget line in steps (Alex, 8 Dec): first the kind (Crew, Cast, Location, Props, Expenses), then who or what
   (the team, the project's own people and the company library, searchable, or someone new with +; a location from the
   project or the library or a new one; for props what it is; for expenses one of the usual kinds or one's own), then,
   for people, the job they do, filled from the library when there is one and free to change. */
export const EXPENSE_TYPES = ['Transport', 'Accommodation', 'Food & coffee', 'Equipment rental', 'Wardrobe']
const LOC_TYPES = ['Studio', 'Interior', 'Exterior', 'INT. & EXT.', 'Office', 'Base camp', 'Parking', 'Hospital', 'Other']
const KINDS = [['crew', 'Crew'], ['cast', 'Cast'], ['location', 'Location'], ['props', 'Props'], ['expense', 'Expenses']]
const EXP_CAT = { Transport: ['Transport'], Accommodation: ['Travel & accommodation', 'Accommodation'], 'Food & coffee': ['Catering', 'Food & coffee'], 'Equipment rental': ['Equipment rental'], Wardrobe: ['Wardrobe', 'Wardrobe & makeup'] }
export function catFor(d, cats) {
  const pick = (list) => list.find((c) => cats.includes(c))
  if (d.kind === 'location') return pick(['Locations', 'Location', 'Studio']) || 'Locations'
  if (d.kind === 'props') return pick(['Props', 'Art & set', 'Art Set Design']) || 'Props'
  if (d.kind === 'expense') return 'Expenses' // the item reads Expenses, the kind of expense is the line's name (Alex, 8 Dec)
  return d.category
}
// the Finance column a payment on such a line lands in, whatever the categories are called in Settings
const EXP_FIN = { Transport: 'Transport', Accommodation: 'Travel', 'Food & coffee': 'Catering', 'Equipment rental': 'Equipment rental', Wardrobe: 'Wardrobe & makeup' }
export const finFor = (d) => (d.kind === 'location' ? 'Locations & permits' : d.kind === 'props' ? 'Art & props' : d.kind === 'expense' ? EXP_FIN[d.description] || 'Other expense' : '')
export const itemOf = (l, contacts) => (kindOf(l, contacts) === 'expense' && (l.kind === 'expense' || EXPENSE_TYPES.includes(l.description)) ? 'Expenses' : String(l.category || ''))
export const kindOf = (l, contacts = []) => {
  if (l.kind) return l.kind
  if (l.locationId) return 'location'
  if (l.contactId) return contacts.find((c) => c.id === l.contactId)?.kind === 'cast' ? 'cast' : 'crew'
  if (l.memberId) return 'crew'
  if (/prop/i.test(l.category || '')) return 'props'
  if (EXPENSE_TYPES.includes(l.description) || !l.vendor) return 'expense'
  return 'crew'
}

function LineWho({ draft, setDraft, isNew, admin, payTeam, cast, crew, libCast, libCrew, locations, libLocs, categories, expenseTypes, onAddExpense, onDropExpense, lastLineOf, workDate }) {
  const [q, setQ] = useState('')
  const [adding, setAdding] = useState(false)
  const [own, setOwn] = useState('')
  const kind = draft.kind || 'crew'
  const fold = (x) => String(x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const hit = (...xs) => !q.trim() || xs.some((x) => fold(x).includes(fold(q.trim())))
  const clear = { memberId: '', contactId: '', locationId: '', libPick: '', libLoc: '', newName: '', newInfo: null, filledFrom: '' }
  const setKind = (k) => { setQ(''); setAdding(false); setDraft({ ...draft, ...clear, kind: k, description: ['props', 'expense'].includes(k) ? '' : draft.description, category: ['crew', 'cast'].includes(k) ? (k === 'cast' ? (categories.includes('Cast') ? 'Cast' : '') : '') : draft.category }) }
  const choose = (k, id, role) => {
    setAdding(false)
    const last = isNew && k !== 'lib' && k !== 'libloc' ? lastLineOf(k, id) : null
    const next = { ...draft, ...clear }
    if (k === 'member') { next.memberId = id; next.date = draft.date || workDate() }
    if (k === 'contact') next.contactId = id
    if (k === 'location') next.locationId = id
    if (k === 'lib') next.libPick = id
    if (k === 'libloc') next.libLoc = id
    if (role && ['crew', 'cast'].includes(kind)) next.category = role
    if (last) Object.assign(next, { category: ['crew', 'cast'].includes(kind) ? last.line.category : next.category, estimate: lineEstimate(last.line) || '', qty: 1, unit: 'flat', rate: 0, vatPct: last.line.vatPct ?? '', filledFrom: last.project.title })
    setDraft(next)
  }
  const on = (k, id) => (k === 'member' ? draft.memberId === id : k === 'contact' ? draft.contactId === id : k === 'location' ? draft.locationId === id : k === 'lib' ? draft.libPick === id : draft.libLoc === id)
  const row = (k, id, name, sub, tag) => (
    <button key={`${k}:${id}`} type="button" className={`blw-row${on(k, id) ? ' on' : ''}`} onClick={() => choose(k, id, ['member', 'contact', 'lib'].includes(k) ? sub : '')}>
      <span className="blw-name">{name}</span>{sub && <span className="blw-sub">{sub}</span>}{tag && <span className="blw-tag">{tag}</span>}
    </button>
  )
  const people = kind === 'crew'
    ? [...payTeam.filter((u) => hit(u.name, u.profile?.position)).map((u) => row('member', u.id, u.name, u.profile?.position || '', 'team')),
       ...(admin ? crew.filter((c) => !c.memberId && !payTeam.some((u) => fold(u.name) === fold(c.name)) && hit(c.name, c.role)).map((c) => row('contact', c.id, c.name, c.role || '', 'project')) : []),
       ...(admin ? libCrew.filter((c) => hit(c.name, c.role, c.dept)).map((c) => row('lib', c.id, c.name, c.role || c.dept || '', 'library')) : [])]
    : kind === 'cast'
      ? [...cast.filter((c) => hit(c.name, c.character, c.role)).map((c) => row('contact', c.id, c.name, c.role || c.character || '', 'project')),
         ...libCast.filter((c) => hit(c.name, c.role, c.character)).map((c) => row('lib', c.id, c.name, c.role || c.character || '', 'library'))]
      : kind === 'location'
        ? [...locations.filter((l) => hit(l.name, l.address, l.type)).map((l) => row('location', l.id, l.name, l.address || l.type || '', 'project')),
           ...libLocs.filter((l) => hit(l.name, l.address, l.type)).map((l) => row('libloc', l.id, l.name, l.address || l.type || '', 'library'))]
        : []
  const picked = draft.memberId || draft.contactId || draft.locationId || draft.libPick || draft.libLoc
  return (
    <div className="blw">
      <Field label="Kind">
        <div className="blw-kinds" role="tablist">{KINDS.map(([k, label]) => <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{label}</button>)}</div>
      </Field>
      {['crew', 'cast', 'location'].includes(kind) && (
        <Field label={kind === 'location' ? 'Location' : kind === 'cast' ? 'Who (cast)' : 'Who (crew)'} hint={draft.filledFrom ? `Amount and VAT from their last line, in ${draft.filledFrom}.` : draft.memberId ? 'A team member: this line goes into their My Finance.' : draft.libPick || draft.libLoc ? 'From the library: saving the line adds them to this project too.' : ''}>
          <div className="blw-pick">
            <div className="blw-search">
              <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={kind === 'location' ? 'Search locations' : 'Search people'} aria-label="Search" />
              <button type="button" className={`ov-round blw-add${adding ? ' on' : ''}`} onClick={() => { setAdding(!adding); setDraft({ ...draft, ...clear, newName: adding ? '' : q.trim() }) }} title={kind === 'location' ? 'A new location' : 'Someone new'} aria-label="Add new"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></button>
            </div>
            {adding
              ? <div className="blw-newbox">
                  <input className="input blw-new" autoFocus value={draft.newName || ''} onChange={(e) => setDraft({ ...draft, newName: e.target.value })} placeholder={kind === 'location' ? 'Name of the new location' : 'Name of the new person'} />
                  {/* what the database keeps (Alex, 8 Dec): saved to the company library too */}
                  {kind === 'location' ? <>
                    <input className="input blw-new" value={draft.newInfo?.address || ''} onChange={(e) => setDraft({ ...draft, newInfo: { ...draft.newInfo, address: e.target.value } })} placeholder="Address" />
                    <div className="blw-new2">
                      <select className="input blw-new" value={draft.newInfo?.type || 'Interior'} onChange={(e) => setDraft({ ...draft, newInfo: { ...draft.newInfo, type: e.target.value } })} aria-label="Type">{LOC_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
                      <input className="input blw-new" value={draft.newInfo?.contact || ''} onChange={(e) => setDraft({ ...draft, newInfo: { ...draft.newInfo, contact: e.target.value } })} placeholder="Contact person" />
                      <input className="input blw-new" type="tel" value={draft.newInfo?.phone || ''} onChange={(e) => setDraft({ ...draft, newInfo: { ...draft.newInfo, phone: e.target.value } })} placeholder="Phone" />
                    </div>
                  </> : <div className="blw-new2 two">
                    <input className="input blw-new" type="tel" value={draft.newInfo?.phone || ''} onChange={(e) => setDraft({ ...draft, newInfo: { ...draft.newInfo, phone: e.target.value } })} placeholder="Phone" />
                    <input className="input blw-new" type="email" value={draft.newInfo?.email || ''} onChange={(e) => setDraft({ ...draft, newInfo: { ...draft.newInfo, email: e.target.value } })} placeholder="Email" />
                  </div>}
                  <span className="blw-hint">Saved in this project and in the company Database.</span>
                </div>
              : <div className="blw-list">{people.length ? people : <span className="blw-empty">{q ? 'Nobody by that name. Press + to add them.' : 'Nothing here yet. Press + to add.'}</span>}</div>}
          </div>
        </Field>
      )}
      {kind === 'props' && (
        <Field label="What"><Input autoFocus value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Vintage phone, neon sign" /></Field>
      )}
      {kind === 'expense' && (
        <Field label="Expense">
          <div className="blw-chips">
            {expenseTypes.map((x) => (
              <span key={x} className={`blw-chip${draft.description === x ? ' on' : ''}`}>
                <button type="button" onClick={() => setDraft({ ...draft, description: x })}>{x}</button>
                <button type="button" className="blw-x" onClick={() => { onDropExpense(x); if (draft.description === x) setDraft({ ...draft, description: '' }) }} aria-label={`Remove ${x}`} title={`Remove ${x}`}><svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
              </span>
            ))}
            <span className="blw-own">
              <input className="input" value={own} onChange={(e) => setOwn(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && own.trim()) { e.preventDefault(); onAddExpense(own.trim()); setDraft({ ...draft, description: own.trim() }); setOwn('') } }} placeholder="Another kind" aria-label="Another kind of expense" />
              <button type="button" className="ov-round blw-add" disabled={!own.trim()} onClick={() => { onAddExpense(own.trim()); setDraft({ ...draft, description: own.trim() }); setOwn('') }} aria-label="Add this kind"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></button>
            </span>
          </div>
        </Field>
      )}
      {['crew', 'cast'].includes(kind) && (picked || draft.newName) && (
        <Field label="Job" hint={draft.libPick ? 'From the library. Change it if this job is different.' : 'What they do on this project.'}>
          <input className="input" list="blw-jobs" value={draft.category || ''} onChange={(e) => setDraft({ ...draft, category: e.target.value })} placeholder="Camera Operator, Makeup, Styling" />
          <datalist id="blw-jobs">{categories.map((c) => <option key={c} value={c} />)}</datalist>
        </Field>
      )}
    </div>
  )
}
