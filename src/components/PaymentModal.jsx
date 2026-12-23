import { useState } from 'react'
import { Button, Field, Input, Modal, Select, useToast } from './ui.jsx'
import { fmtDate } from '../lib/dates.js'
import { today, useStore } from '../lib/store.jsx'
import { ordinoDates } from '../lib/shootDays.js'
import { DOCS, METHODS, emptyTx, money } from '../lib/finance.js'
import { claimOf, lineBalance, lineEstimate, linePaid, payeeOf, syncLineWorklog } from '../lib/budget.js'
import { finCatFor, finCatOfLine } from '../lib/budgetCats.js'


/* A payment's date starts as the project's shoot day (Alex, 26 Nov: "the shoot date from the start"): the first shoot
   day in the Calendar, else the project's Shoot day, else today. */
const shootDateOf = (project, events) => (project?.shootingDays || []).map((d) => d.date).filter(Boolean).sort()[0] || ordinoDates(project, events)[0] || project?.startDate || today()

// the member's own words for a method (My Finance) in Finance's
const FROM_WL = { Cash: 'Cash', 'Bank transfer': 'Bank', Invoice: 'Bank', Other: 'Other' }
const plain = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()

/* Records a payment against a project budget line: creates the Finance expense and updates the line. */
export function recordPayment(s, { projectId, lineId, amount, date, method, doc, docNumber, note, vatPct, kind }) {
  const p = s.projects.find((x) => x.id === projectId)
  const line = p?.budget?.lines?.find((l) => l.id === lineId)
  if (!p || !line) return null
  // never twice (Alex, 23 Dec): a line already paid in full (a double tap, another window) takes no second payment
  if (lineEstimate(line) > 0 && lineBalance(line) <= 0) return null
  /* the very payment is in Finance already but came loose from its line (three of Χάρτινες Αγάπες, paid in October and
     again on 30 Nov): it is tied back to the line, no second expense is made */
  const onLine = new Set((line.payments || []).map((x) => x.txId))
  const loose = s.finance.transactions.find((t) => t.type === 'expense' && t.status === 'paid' && t.budgetLineId === line.id && !onLine.has(t.id) && Number(t.net) === Number(amount))
  if (loose) {
    line.payments = [...(line.payments || []), { txId: loose.id, date: loose.paidOn || loose.date || date, amount: Number(amount), method: loose.method || method }]
    line.actual = linePaid(line)
    syncLineWorklog(s, p, line)
    return loose
  }
  const tx = emptyTx('expense', {
    date, projectId, category: finCatOfLine(s.settings, line), description: `${line.description}${note ? ` · ${note}` : ''}`, party: payeeOf(line),
    net: Number(amount), vatPct: Number(vatPct) || 0, status: 'paid', paidOn: date, doc, docNumber, method, budgetLineId: line.id, syncBudget: false,
  })
  s.finance.transactions.push(tx)
  line.payments = [...(line.payments || []), { txId: tx.id, date, amount: Number(amount), method, ...(kind === 'advance' ? { kind } : {}) }]
  line.actual = linePaid(line)
  syncLineWorklog(s, p, line) // a team member's My work turns to paid when the line is settled
  return tx
}

/* Pays several budget lines at once, each its full open balance: one date, method, document type
   and note for all, and one Finance expense per line, since each line is a different payee. A
   line with its own VAT % keeps it; the others take the VAT entered here. */
// project + lines from one budget, or items [{ project, line }] across projects (Finance > People, Alex, 30 Nov)
export function BulkPaymentModal({ project, lines, items, onClose, onDone }) {
  const { state, update } = useStore()
  const toast = useToast()
  const list = items || (lines || []).map((l) => ({ project, line: l }))
  const many = new Set(list.map((x) => x.project.id)).size > 1
  const cur = list[0]?.project.budget?.currency || 'EUR'
  const [f, setF] = useState({ date: many || !list[0] ? new Date().toISOString().slice(0, 10) : shootDateOf(list[0].project, state.events), method: 'Bank', doc: 'invoice', note: '', vatPct: state.finance.settings.vatDefault ?? 24 })
  const rows = list.map((x) => ({ project: x.project, line: x.line, amount: lineBalance(x.line) })).filter((r) => r.amount > 0)
  const total = rows.reduce((a, r) => a + r.amount, 0)
  const save = () => {
    if (!rows.length) return toast('Nothing left to pay on these lines.', 'error')
    update((s) => {
      rows.forEach(({ project: pr, line, amount }) => recordPayment(s, {
        projectId: pr.id, lineId: line.id, amount, date: f.date, method: f.method, doc: f.doc, docNumber: '', note: f.note,
        vatPct: f.doc === 'none' ? 0 : Number(line.vatPct) > 0 ? line.vatPct : f.vatPct,
      }))
      return s
    })
    toast(`${rows.length} payment${rows.length === 1 ? '' : 's'} recorded · ${money(total, cur)}`, 'ok')
    onDone?.()
    onClose()
  }
  return (
    <Modal open title={`Pay ${rows.length} line${rows.length === 1 ? '' : 's'}`} onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={save}>Record {rows.length} payment{rows.length === 1 ? '' : 's'} · {money(total, cur)}</Button></>}>
      <div className="stack">
        <table className="table bulk-pay-list">
          <tbody>
            {rows.map(({ project: pr, line, amount }) => (
              <tr key={line.id}>
                <td>{many ? pr.title : line.description}<div className="muted small">{many ? line.description : payeeOf(line)}</div></td>
                <td className="num">{money(amount, cur)}{Number(line.vatPct) > 0 && <div className="muted small">+ {line.vatPct}% VAT = {money(amount * (1 + Number(line.vatPct) / 100), cur)}</div>}</td>
              </tr>
            ))}
            <tr className="fin-total"><td>Total</td><td className="num">{money(total, cur)}</td></tr>
          </tbody>
        </table>
        <div className="row-3">
          <Field label="Date"><Input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
          <Field label="Method"><Select value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })} options={METHODS} /></Field>
          <Field label="Document"><Select value={f.doc} onChange={(e) => setF({ ...f, doc: e.target.value, vatPct: e.target.value === 'none' ? 0 : f.vatPct })} options={DOCS} /></Field>
        </div>
        <div className="row-2">
          <Field label="VAT %" hint="For lines without a VAT % of their own."><Input type="number" min="0" max="30" value={f.vatPct} onChange={(e) => setF({ ...f, vatPct: e.target.value })} /></Field>
          <Field label="Note"><Input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="balance, shoot day fees" /></Field>
        </div>
        <p className="small muted">Each line is paid its full open balance and gets its own expense in Finance. For an advance or a part payment, use Pay on the line.</p>
      </div>
    </Modal>
  )
}

export default function PaymentModal({ project, line, onClose }) {
  const { state, update } = useStore()
  const toast = useToast()
  const cur = project.budget?.currency || 'EUR'
  const balance = lineBalance(line)
  // they marked it paid themselves: this window confirms it, with the day and the way they gave (Alex, 23 Dec)
  const claim = claimOf(state.worklog, line)
  // the same money typed into Finance by hand already, with no budget line: said before it is written again
  const who = plain(payeeOf(line))
  const twins = who ? state.finance.transactions.filter((t) => t.type === 'expense' && t.projectId === project.id && !t.budgetLineId && plain(t.party) === who) : []
  const [f, setF] = useState({ amount: balance || lineEstimate(line), date: claim?.paidDate || shootDateOf(project, state.events), method: FROM_WL[claim?.method] || 'Bank', doc: 'invoice', docNumber: '', note: balance && balance < lineEstimate(line) ? 'balance' : '', vatPct: state.finance.settings.vatDefault ?? 24 })
  // an advance (Alex, 16 Oct): a share of what is still owed, marked as such on the line and in Finance
  const [kind, setKind] = useState('balance')
  const share = (pct) => Math.round(balance * pct) / 100
  const pickKind = (k) => {
    setKind(k)
    if (k === 'advance') setF({ ...f, amount: share(50), note: 'Advance' })
    else setF({ ...f, amount: balance || lineEstimate(line), note: balance && balance < lineEstimate(line) ? 'balance' : '' })
  }
  const save = () => {
    if (!Number(f.amount)) return toast('Enter the amount.', 'error')
    if (balance <= 0) { onClose(); return toast('This line is already paid in full.', 'error') }
    update((s) => { recordPayment(s, { projectId: project.id, lineId: line.id, ...f, kind }); return s })
    toast(`${money(f.amount, cur)} recorded for ${line.description}`, 'ok')
    onClose()
  }
  const isAdvance = Number(f.amount) < balance
  return (
    <Modal open title={`${claim ? 'Confirm payment' : 'Payment'} · ${line.description}`} onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="primary" onClick={save}>{claim ? 'Confirm' : 'Record payment'}</Button></>}>
      <div className="stack">
        <p className="small muted">Agreed {money(lineEstimate(line), cur)} · paid so far {money(linePaid(line), cur)} · balance <strong>{money(balance, cur)}</strong>{line.vendor ? ` · ${line.vendor}` : ''}</p>
        {claim && <p className="notice">{payeeOf(line) || 'They'} marked this paid{claim.paidDate ? ` on ${fmtDate(claim.paidDate)}` : ''}{claim.method ? ` · ${claim.method}` : ''}. Confirm writes it in Finance, once.</p>}
        {twins.length > 0 && <p className="notice">Finance already has {twins.map((t) => `${money(t.net, cur)} (${fmtDate(t.date)})`).join(', ')} to {payeeOf(line)} on this project, not tied to this line. If it is the same money, do not record it again.</p>}
        {balance > 0 && !claim && (
          <div className="pay-kind">
            <div className="segmented">
              <button type="button" className={kind === 'balance' ? 'on' : ''} onClick={() => pickKind('balance')}>Full balance</button>
              <button type="button" className={kind === 'advance' ? 'on' : ''} onClick={() => pickKind('advance')}>Advance</button>
            </div>
            {kind === 'advance' && (
              <div className="pay-shares" data-glide="off">
                {[30, 50, 70].map((p) => <button key={p} type="button" className={`chip${Number(f.amount) === share(p) ? ' on' : ''}`} onClick={() => setF({ ...f, amount: share(p) })}>{p}% · {money(share(p), cur)}</button>)}
              </div>
            )}
          </div>
        )}
        <div className="row-3">
          <Field label={`Amount (${cur}, net)`}><Input autoFocus type="number" min="0" step="0.01" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
          <Field label="Date"><Input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
          <Field label="VAT %"><Input type="number" min="0" max="30" value={f.vatPct} onChange={(e) => setF({ ...f, vatPct: e.target.value })} /></Field>
        </div>
        <div className="row-3">
          <Field label="Method"><Select value={f.method} onChange={(e) => setF({ ...f, method: e.target.value })} options={METHODS} /></Field>
          <Field label="Document"><Select value={f.doc} onChange={(e) => setF({ ...f, doc: e.target.value, vatPct: e.target.value === 'none' ? 0 : f.vatPct })} options={DOCS} /></Field>
          <Field label="Document number"><Input value={f.docNumber} onChange={(e) => setF({ ...f, docNumber: e.target.value })} /></Field>
        </div>
        <Field label="Note"><Input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="advance, 2nd instalment, balance" /></Field>
        {isAdvance && <p className="notice">{kind === 'advance' ? 'Advance' : 'Partial payment'}: {money(balance - Number(f.amount), cur)} will remain as balance on this line.</p>}
      </div>
    </Modal>
  )
}
