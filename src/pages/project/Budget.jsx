import { ensureMemberInProject, ensureTeamInLibrary } from '../../lib/teamCrew.js'
import { useEffect, useMemo, useState } from 'react'
import { Button, Confirm, Empty, Field, Input, Modal, Select, Textarea, useToast } from '../../components/ui.jsx'
import { useProject } from '../Project.jsx'
import { DbBar } from '../../components/DbTools.jsx'
import { callsheetDefaults, uid } from '../../lib/store.jsx'
import { sharedContact } from '../../lib/library.js'
import { fmtDate } from '../../lib/dates.js'
import { projectWorkDate } from '../../components/WorkLog.jsx'
import { can, useCurrentUser, useStore } from '../../lib/store.jsx'
import PaymentModal, { BulkPaymentModal } from '../../components/PaymentModal.jsx'
import { lineBalance, lineEstimate, lineTotal, lineVat, linePaid, syncLineWorklog, dropLineWorklog } from '../../lib/budget.js'
import { groupPairs } from '../../lib/budgetCats.js'
import { useDragOrder } from '../../lib/dragOrder.js'
import { deleteFile } from '../../lib/files.js'
import { ReceiptField, ReceiptModal, ReceiptView } from '../../components/Receipt.jsx'

// line icons for the Budget's + and ⋯ menus (Alex, 8 Dec: "gather the menus into the buttons")
const ic = (d) => <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d}</svg>
const B_I = {
  plus: ic(<path d="M12 5v14M5 12h14" />),
  more: <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>,
  line: ic(<><path d="M8 6h12M8 12h12M8 18h12" /><path d="M4 6h.01M4 12h.01M4 18h.01" /></>),
  receipt: ic(<><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></>),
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
   place, and under it how much of it the lines already commit and how much is paid out. */
function BudgetCard({ cap, total, spent, editable, onCap }) {
  const [val, setVal] = useState(cap ? String(cap) : '')
  useEffect(() => { setVal(cap ? String(cap) : '') }, [cap])
  const commit = () => {
    const n = val.trim() === '' ? '' : Number(val)
    if (n !== '' && Number.isNaN(n)) return setVal(cap ? String(cap) : '')
    if (n !== (cap || '')) onCap(n)
  }
  const pct = cap ? Math.min(100, Math.round((total / cap) * 100)) : 0
  const spentPct = cap ? Math.min(100, Math.round((spent / cap) * 100)) : 0
  const over = cap && total > cap
  const tone = !cap ? '' : over ? 'over' : pct >= 90 ? 'warn' : 'ok'
  return (
    <section className={`panel budget-card no-print ${tone}`}>
      <div className="budget-card-row">
        <div className="budget-card-main">
          <span className="budget-card-label">Budget</span>
          {editable ? (
            <label className="budget-card-field">
              <span className="budget-card-cur">€</span>
              <input type="number" min="0" inputMode="decimal" value={val} placeholder="0" onChange={(e) => setVal(e.target.value)} onBlur={commit} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.blur() }} />
            </label>
          ) : (
            <span className="budget-card-amount">{cap ? money(cap) : '—'}</span>
          )}
        </div>
        {cap ? (
          <div className="budget-card-stats">
            <div><span className="budget-card-label">Committed</span><strong>{money(total)}</strong></div>
            <div><span className="budget-card-label">Paid</span><strong>{money(spent)}</strong></div>
            <div><span className="budget-card-label">{over ? 'Over by' : 'Left'}</span><strong className="budget-card-left">{money(Math.abs(cap - total))}</strong></div>
          </div>
        ) : (
          <span className="muted small">Set the amount and you see what the lines commit and what is left.</span>
        )}
      </div>
      {cap ? (
        <div className="budget-card-bar" title={`${pct}% committed${spent ? ` · ${spentPct}% paid` : ''}`}>
          <div className="budget-card-fill" style={{ width: `${pct}%` }} />
          {spent > 0 && <div className="budget-card-spent" style={{ width: `${spentPct}%` }} />}
        </div>
      ) : null}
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
  const [menu, setMenu] = useState('') // 'add' or a line's id: the small menus of the + and of each line's ⋯ (Alex, 8 Dec)
  const [armed, setArmed] = useState('') // Unpay and Delete ask for a second tap inside the menu
  // lines ticked for one payment together; only lines with money still owed can be ticked
  const canPay = me?.role === 'admin' && editable
  // a team member who marked their fee paid in their own My Finance (Alex, 16 Oct): the line shows it
  // paid until the production records a payment itself (Pay), which then takes over; it is left out of
  // "Select every unpaid line" so nobody pays it twice
  const selfPaid = (l) => !l.payments?.length && !!l.memberId && (state.worklog || []).some((e) => e.budgetLineId === l.id && e.status === 'paid')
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
  const { order, dragId, rowRef, bind } = useDragOrder(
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

  // whom a line can pay: a teammate is a fee, so only an administrator picks one (a refund line keeps its own)
  const payTeam = admin ? team : team.filter((u) => u.id === draft?.memberId)
  const save = () => {
    let draft = draftState
    // Alex: crew lines rarely need a description beyond their category, props and gear do. Empty = the category.
    const description = (draft.description || '').trim() || draft.category
    if (!description) return toast('Pick a category or describe the line.', 'error')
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
    const newCrew = libC ? { id: uid(), kind: 'crew', libraryId: libC.id, ...sharedContact(libC), dept: libC.dept || 'Production', role: libC.role || draft.category || '', callOffset: Number(callsheetDefaults(state).crewOffset || 0) } : null
    if (newCrew) draft = { ...draft, contactId: newCrew.id }
    const contact = newCrew || (draft.contactId ? (project.contacts || []).find((c) => c.id === draft.contactId) : null)
    const loc = draft.locationId ? locations.find((l) => l.id === draft.locationId) : null
    const line = { ...draft, description, vendor: who ? who.name : contact ? contact.name : loc ? loc.name : '' }
    delete line.filledFrom // only the form's note of where the amounts came from
    delete line.libPick
    update((s) => {
      const p = s.projects.find((x) => x.id === project.id)
      if (!p) return s
      p.budget = p.budget || { lines: [] }
      if (newCrew) { p.contacts = p.contacts || []; p.contacts.push(newCrew) }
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
    // the crew live in the budget now (7 Dec): a crew member whose last line goes leaves the project's crew too
    if (gone?.contactId && !p.budget.lines.some((l) => l.contactId === gone.contactId)) p.contacts = (p.contacts || []).filter((c) => !(c.id === gone.contactId && c.kind === 'crew'))
    p.updatedAt = new Date().toISOString()
    dropLineWorklog(s, id)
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
            <span className="ov-menu-wrap">
              <button type="button" className={`ov-round b-plus${menu === 'add' ? ' on' : ''}`} onClick={() => setMenu(menu === 'add' ? '' : 'add')} aria-label="Add" title="Add a line or a receipt" aria-expanded={menu === 'add'}>{B_I.plus}</button>
              {menu === 'add' && <>
                <div className="b-scrim" onClick={() => setMenu('')} />
                <div className="ov-menu b-menu">
                  <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); setDraft({ ...emptyLine(), category: CATEGORIES.includes('Camera') ? 'Camera' : CATEGORIES[0] || '' }) }}>{B_I.line}<span>Add line</span></button>
                  <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); setAddReceipt(true) }}>{B_I.receipt}<span>Add receipt</span></button>
                </div>
              </>}
            </span>
          </div>
        </DbBar>
      )}

      {admin && (editable || budget.cap) && <BudgetCard cap={Number(budget.cap) || 0} total={t.total} spent={t.act} editable={editable} onCap={setCap} />}

      {!shown.length ? (
        <Empty title="No budget lines yet">Start with the big blocks: crew, camera and lighting packages, locations, post. One amount per line.</Empty>
      ) : (
        <article className="sheet topsheet">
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
                <th>Item</th><th>Name</th><th className="num">Amount</th>{anyVat && <th>VAT</th>}<th className="num">Paid</th>{anyOpen && <th className="num">Balance</th>}{editable && <th className="no-print" />}
              </tr>
            </thead>
            <tbody>
              {order.map((id) => byId[id]).filter(Boolean).map((l) => (
                <tr key={l.id} ref={rowRef(l.id)} className={`${picked.includes(l.id) && payable(l) ? 'picked' : ''}${dragId === l.id ? ' dragging' : ''}`}>
                  {editable && (
                    <td className="grip no-print">
                      <button type="button" className="grip-btn" aria-label={`Move ${l.description || l.category}`} title="Drag to move this line" {...bind(l.id)}>⠿</button>
                    </td>
                  )}
                  {canPay && openIds.length > 0 && <td className="pick no-print">{payable(l) && <label className="b-tick"><input type="checkbox" checked={picked.includes(l.id)} onChange={(e) => togglePick([l.id], e.target.checked)} aria-label={`Select ${l.description} to pay`} /></label>}</td>}
                  <td className="b-item" onClick={editable ? () => setDraft({ ...l }) : undefined}>
                    <span className="b-cat"><i />{l.category}</span>
                    {l.description && l.description.trim().toLowerCase() !== String(l.category || '').trim().toLowerCase() && <span className="b-desc">{l.description}</span>}
                    {l.receipt && <button type="button" className="receipt-chip no-print" onClick={() => setViewReceipt(l.receipt)} title="Open the receipt">🧾<span>Receipt</span></button>}
                    {l.reimburse && l.memberId && <span className="receipt-refund">refund</span>}
                    {l.notes && <div className="muted small">{l.notes}</div>}
                  </td>
                  <td>{l.vendor}{l.vendor && (l.memberId ? ' (team)' : l.contactId ? ` (${contactKind(l.contactId) || 'crew'})` : l.locationId ? ' (location)' : '')}</td>
                  <td className="num">{money(lineTotal(l), cur)}</td>
                  {anyVat && <td className="muted small">{Number(l.vatPct) > 0 && <span title={`${money(lineEstimate(l), cur)} + ${l.vatPct}% VAT`}>VAT included</span>}</td>}
                  <td className="num">{!anyOpen && (l.payments?.length || selfPaid(l)) && <i className="b-ok" title="Settled" />}{l.payments?.length ? <>{money(linePaid(l), cur)}{lineBalance(l) > 0 && l.payments.some((p) => p.kind === 'advance') && <div className="muted small">advance</div>}</> : selfPaid(l) ? <span title={`${l.vendor || 'They'} marked this paid in My Finance. No payment is recorded in Finance yet: Pay records it there.`}>{money(lineEstimate(l), cur)}<div className="muted small">marked by them</div></span> : l.actual !== '' && l.actual != null && Number(l.actual) ? money(l.actual, cur) : ''}</td>
                  {anyOpen && <td className={`num ${l.payments?.length && lineBalance(l) > 0 ? 'over' : ''}`}>{l.payments?.length ? (lineBalance(l) > 0 ? money(lineBalance(l), cur) : <span className="under">settled</span>) : selfPaid(l) ? <span className="under">settled</span> : ''}</td>}
                  {editable && (
                    <td className="row-actions b-acts no-print">
                      {me?.role === 'admin' && lineEstimate(l) > 0 && lineBalance(l) > 0 && <button type="button" className="b-pay" onClick={() => setPay(l)}>Pay</button>}
                      <span className="ov-menu-wrap">
                        <button type="button" className={`ov-round b-dots${menu === l.id ? ' on' : ''}`} onClick={() => { setArmed(''); setMenu(menu === l.id ? '' : l.id) }} aria-label="More" title="Edit, Unpay, Delete">{B_I.more}</button>
                        {menu === l.id && <>
                          <div className="b-scrim" onClick={() => setMenu('')} />
                          <div className="ov-menu b-menu">
                            <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); setDraft({ ...l }) }}>{B_I.edit}<span>Edit</span></button>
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
            <Button variant="ghost" size="sm" onClick={() => setPicked([])}>Clear</Button>
            <Button variant="primary" size="sm" onClick={() => setBulkPay(true)}>Pay selected</Button>
          </span>
        </div>
      )}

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
          <div className="row-2">
            <Field label="Paid to" hint={
              draft.filledFrom ? `Category, amount and VAT from their last line, in ${draft.filledFrom}. Change anything below.`
                : draft.memberId ? 'A team member: this line goes into their My Finance, and turns to paid when you pay it.'
                : draft.libPick ? 'From the company library: saving the line puts them in this project\'s crew too.'
                : draft.contactId ? 'This project\'s own cast/crew: the vendor name follows if you rename them.'
                : draft.locationId ? 'This project\'s own location: the vendor name follows if you rename it.'
                : ''
            }>
              {/* picking a member also takes the project's shooting day as the work date, unless one is set already */}
              <Select
                autoFocus={isNewLine}
                value={draft.libPick ? `lib:${draft.libPick}` : draft.memberId ? `member:${draft.memberId}` : draft.contactId ? `contact:${draft.contactId}` : draft.locationId ? `location:${draft.locationId}` : ''}
                onChange={(e) => {
                  const [kind, id] = e.target.value.split(':')
                  if (kind === 'lib') {
                    const c = libCrew.find((x) => x.id === id)
                    const cat = c && [c.role, c.dept].find((v) => v && CATEGORIES.includes(v))
                    return setDraft({ ...draft, libPick: id, memberId: '', contactId: '', locationId: '', ...(cat ? { category: cat } : {}), filledFrom: '' })
                  }
                  // a new line takes the category, amount and VAT of this person's last line on any project (Alex, 16 Oct)
                  const last = isNewLine ? lastLineOf(kind, id) : null
                  setDraft({
                    ...draft,
                    libPick: '',
                    memberId: kind === 'member' ? id : '',
                    contactId: kind === 'contact' ? id : '',
                    locationId: kind === 'location' ? id : '',
                    date: draft.date || (kind === 'member' ? projectWorkDate(project) : draft.date),
                    ...(last ? { category: last.line.category, estimate: lineEstimate(last.line) || '', qty: 1, unit: 'flat', rate: 0, vatPct: last.line.vatPct ?? '', filledFrom: last.project.title } : { filledFrom: '' }),
                  })
                }}
              >
                <option value="">Someone outside the team</option>
                {payTeam.length > 0 && <optgroup label="Team">{payTeam.map((u) => <option key={u.id} value={`member:${u.id}`}>{teamLabel(u)}</option>)}</optgroup>}
                {admin && !!cast.length && <optgroup label="Cast">{cast.map((c) => <option key={c.id} value={`contact:${c.id}`}>{contactLabel(c)}</option>)}</optgroup>}
                {admin && !!crew.length && <optgroup label="Crew">{crew.map((c) => <option key={c.id} value={`contact:${c.id}`}>{contactLabel(c)}</option>)}</optgroup>}
                {admin && !!libCrew.length && <optgroup label="From library">{libCrew.map((c) => <option key={c.id} value={`lib:${c.id}`}>{contactLabel(c)}</option>)}</optgroup>}
                {!!locations.length && <optgroup label="Locations">{locations.map((l) => <option key={l.id} value={`location:${l.id}`}>{locationLabel(l)}</option>)}</optgroup>}
              </Select>
            </Field>
            <Field label="Category">
              <select className="input select" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}>
                {BUDGET_GROUPS.map(([g, cats]) => (
                  <optgroup key={g} label={g}>{cats.map((c) => <option key={c} value={c}>{c}</option>)}</optgroup>
                ))}
                {draft.category && !CATEGORIES.includes(draft.category) && <option value={draft.category}>{draft.category} (unlisted)</option>}
              </select>
            </Field>
          </div>
          {draft.memberId ? (
            <Field label="Work date" hint={`From the project's shooting days. Goes into ${team.find((u) => u.id === draft.memberId)?.name || 'their'} My Finance as "${project.title}${draft.description || draft.category ? ` · ${draft.description || draft.category}` : ''}"${draft.date ? ` on ${fmtDate(draft.date)}` : ', dated today'}.`}><Input type="date" value={draft.date || ''} onChange={(e) => setDraft({ ...draft, date: e.target.value })} /></Field>
          ) : !draft.contactId && !draft.locationId ? (
            null
          ) : null}
          <Field label="Description (optional)" hint={`Leave it empty and the line is called "${draft.category || 'its category'}". Worth writing for props, gear, permits.`}><Input value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder={draft.category || 'Alexa Mini LF package, rooftop permit'} /></Field>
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
          <ReceiptField project={project} line={draft} onChange={(receipt) => setDraft((d) => {
            const next = { ...d }
            if (receipt) next.receipt = receipt
            else delete next.receipt
            return next
          })} />
        </Modal>
      )}
    </div>
  )
}
