import { useState } from 'react'
import { ACT_ICON, Act, Button, Confirm, Field, Input, Modal, useToast } from './ui.jsx'
import { fmtDate } from '../lib/dates.js'
import { today, useStore } from '../lib/store.jsx'
import { ENTITIES, clientMoney, entityOf, money, recordClientPayment, undoClientPayment } from '../lib/finance.js'

/* What the client has given on a project and what is still to come (Alex, 24 Dec 2026: "nicely, so it does not
   confuse"): one line of its own under the costs, for administrators. Every payment is an income in Finance. */
export default function ClientPay({ project }) {
  const { state } = useStore()
  const [open, setOpen] = useState(false)
  const m = clientMoney(project, state.finance?.transactions)
  if (!m.fee) return null
  return (
    <div className="bc-client">
      <span className="budget-card-label">Client</span>
      <span className="bc-client-t">
        {m.rest <= 0 ? <span><i className="b-ok" />Paid in full</span>
          : m.got ? <><span><b>{money(m.got)}</b> paid</span><span className="bc-rest">{money(m.rest)} to come</span></>
            : <span className="muted">Nothing paid yet</span>}
      </span>
      <Act icon={m.rest > 0 ? 'plus' : 'history'} label={m.rest > 0 ? 'Client payment' : 'Payments'} onClick={() => setOpen(true)} />
      {open && <ClientPayWindow project={project} money0={m} onClose={() => setOpen(false)} />}
    </div>
  )
}

function ClientPayWindow({ project, money0: m, onClose }) {
  const { update } = useStore()
  const toast = useToast()
  // the first money is usually an advance: the shoot day once it has passed, else today
  const [f, setF] = useState({ amount: m.rest || '', date: project.startDate && project.startDate < today() ? project.startDate : today(), entity: '', note: '' })
  const amount = Number(f.amount) || 0
  const half = Math.round(m.fee * 50) / 100
  const save = () => {
    if (amount <= 0) return toast('Enter the amount.', 'error')
    update((s) => { recordClientPayment(s, project, { ...f, amount }); return s })
    toast(`${money(amount)} from the client recorded`, 'ok')
    onClose()
  }
  const shares = [...(m.got || half >= m.rest ? [] : [['Half', half]]), ...(m.rest ? [[m.got ? 'The rest' : 'All of it', m.rest]] : [])]
  return (
    <Modal open title="Client payments" onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>{m.rest > 0 ? 'Cancel' : 'Close'}</Button>{m.rest > 0 && <Button variant="primary" onClick={save}>Record payment</Button>}</>}>
      <div className="stack">
        {m.paid.length > 0 && (
          <ul className="bc-pays">
            {m.paid.map((t) => (
              <li key={t.id}>
                <b>{money(t.net)}</b>
                <span className="muted small">{[fmtDate(t.paidOn || t.date), ENTITIES.find(([k]) => k === entityOf(t))?.[1]].filter(Boolean).join(' · ')}</span>
                <Confirm label="Remove" aria-label="Remove this payment" title="Take this payment back, from Finance too" onConfirm={() => { update((s) => { undoClientPayment(s, t.id); return s }); toast('Payment taken back'); onClose() }}>{ACT_ICON.trash}</Confirm>
              </li>
            ))}
          </ul>
        )}
        {m.rest > 0 && <>
          <div className="pay-shares" data-glide="off">
            {shares.map(([l, v]) => <button key={l} type="button" className={`chip${amount === v ? ' on' : ''}`} onClick={() => setF({ ...f, amount: v })}>{l} · {money(v)}</button>)}
          </div>
          <div className="row-2">
            <Field label="Amount (€)"><Input type="number" min="0" step="0.01" inputMode="decimal" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} /></Field>
            <Field label="Date"><Input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} /></Field>
          </div>
          <div className="field">
            <span className="field-label">Through (optional)</span>
            <div className="pay-shares" data-glide="off">
              {ENTITIES.map(([k, l]) => <button key={k} type="button" className={`chip${f.entity === k ? ' on' : ''}`} onClick={() => setF({ ...f, entity: f.entity === k ? '' : k })}>{l}</button>)}
            </div>
          </div>
          <Field label="Note"><Input value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} placeholder="advance, balance" /></Field>
          {amount > m.rest ? <p className="notice">{money(amount - m.rest)} more than what is left to come.</p> : amount > 0 && amount < m.rest ? <p className="notice">{money(m.rest - amount)} will be left to come.</p> : null}
        </>}
      </div>
    </Modal>
  )
}
