import { useMemo, useState } from 'react'
import { Button, Modal, useToast } from './ui.jsx'
import { Addresses, Grow, Preview } from './EmailWindow.jsx'
import { useCurrentUser, useStore } from '../lib/store.jsx'
import { reminderSaid } from '../lib/reminders.js'
import { shortNo } from '../lib/statement.js'
import { addDays, fmtDate, toISODate } from '../lib/dates.js'
import { EMAIL, REMINDER_TEXT, reminderEmail, reminderGroups, reminderSettings } from '../../supabase/functions/invoice-reminders/reminder.js'

/* The payment reminders (Alex, 24 Dec 2026): the day an invoice is due an email leaves by itself to the client's
   finance people, Alex in Cc. This is its window: on or off, who gets a copy, what it says, what leaves next and what
   has left. The email leaves from the Edge Function invoice-reminders; the text and the rules are the same file. */

const day = (iso) => fmtDate(iso, { day: 'numeric', month: 'short', year: 'numeric' })
const FIELDS = [['subject', 'Subject'], ['message', 'One invoice'], ['messageMany', 'Several'], ['closing', 'Closing']]
const SAMPLE = (due, company) => ({ due, name: 'CLIENT', to: [], invoices: [{ id: 'x', number: '1000000001', projectTitle: 'Project', currency: 'EUR', lines: [{ unitPrice: 1000 }], company }] })

export default function InvoiceReminders({ log, company, onClients, onClose }) {
  const { state, update } = useStore()
  const user = useCurrentUser()
  const toast = useToast()
  const fin = state.finance, clients = fin.settings.invoiceClients || []
  const [v, setV] = useState(() => { const s = reminderSettings(fin.settings.invoiceReminders); return { ...s, cc: s.cc.length ? s.cc : [user?.email || ''] } })
  const today = toISODate(new Date())
  const next = useMemo(() => reminderGroups((fin.invoices || []).filter((x) => !log[x.id] || log[x.id].status === 'failed'), clients, today, addDays(today, 400)), [fin.invoices, clients, log, today])
  const sent = useMemo(() => (fin.invoices || []).filter((x) => log[x.id]).sort((a, b) => log[b.id].at.localeCompare(log[a.id].at)).slice(0, 12), [fin.invoices, log])
  const [at, setAt] = useState('')
  const shown = next.find((g) => g.key === at) || next[0] || SAMPLE(today, company)
  const mail = useMemo(() => reminderEmail(shown, Object.fromEntries(shown.invoices.map((x) => [x.id, 'https://themadlions.com/'])), v, state.workspace.name), [shown, v, state.workspace.name])
  const set = (k, x) => setV((o) => ({ ...o, [k]: x }))

  const save = () => {
    const cc = [...new Set(v.cc.map((x) => x.trim()).filter(Boolean))], bad = cc.find((x) => !EMAIL.test(x))
    if (bad) return toast(`"${bad}" is not an email address.`, 'error')
    if (!cc.length) return toast('Write your own address in Cc.', 'error')
    // only what differs from the first text is kept
    const kept = { on: v.on, cc, amounts: v.amounts }
    for (const [k] of FIELDS) if (v[k] !== REMINDER_TEXT[k]) kept[k] = v[k]
    update((s) => { s.finance.settings = { ...s.finance.settings, invoiceReminders: kept }; return s })
    toast(v.on ? 'Saved. Reminders leave by themselves at 9:00 on the day.' : 'Saved. Reminders are off, nothing leaves.', 'ok')
    return onClose()
  }

  return (
    <Modal open wide title="Payment reminders" onClose={onClose} className="mail-win" footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><span className="grow" /><Button variant="primary" onClick={save}>Save</Button></>}>
      <div className="deliv-email with-form rmd">
        <div className="mail-form">
          <div className="rmd-on">
            <div className="est-seg" role="group" aria-label="Payment reminders">
              {[[false, 'Off'], [true, 'On']].map(([x, l]) => <button key={l} type="button" className={v.on === x ? 'on' : ''} aria-pressed={v.on === x} onClick={() => set('on', x)}>{l}</button>)}
            </div>
            <span>{v.on ? 'On the day an invoice is due, at 9:00, the email leaves by itself. While it stays unpaid you are asked every two days.' : 'Nothing leaves by itself.'}</span>
          </div>
          <div className="mf-box"><Addresses label="Cc" list={v.cc} setList={(f) => setV((o) => ({ ...o, cc: typeof f === 'function' ? f(o.cc) : f }))} hint="you@company.com" /></div>
          <span className="field-label">Next</span>
          {!next.length && <p className="muted small">No sent invoice has a payment date ahead.</p>}
          <ul className="plain rmd-list">
            {next.map((g) => (
              <li key={g.key} className={g.key === shown.key ? 'on' : ''}>
                <button type="button" onClick={() => setAt(g.key)}>
                  <b>{day(g.due)} · {g.name}</b>
                  <span>{g.invoices.map((x) => `#${shortNo(x.number)}`).join(', ')}{g.to.length ? ` · ${g.to.join(', ')}` : ''}</span>
                  {!g.to.length && <em>No finance email, it cannot leave</em>}
                </button>
                {!g.to.length && <Button size="sm" onClick={onClients}>Add email</Button>}
              </li>
            ))}
          </ul>
          <span className="field-label">The email</span>
          <div className="mf-box">
            {FIELDS.map(([k, l]) => <label key={k} className={`mf${k === 'subject' ? '' : ' mf-area'}`}><span className="mf-k">{l}</span>{k === 'subject' ? <input className="mf-in" value={v[k]} onChange={(e) => set(k, e.target.value)} /> : <Grow className="mf-in" value={v[k]} onChange={(e) => set(k, e.target.value)} />}</label>)}
            <label className="mf mail-copyme"><span className="mf-k">Amounts</span><input type="checkbox" checked={v.amounts} onChange={(e) => set('amounts', e.target.checked)} /><span>Show what is owed on each invoice</span></label>
          </div>
          <p className="field-hint">{'{date}'} is the day it is due, {'{invoices}'} the invoice numbers.</p>
          <Button variant="ghost" size="sm" className="mf-reset" onClick={() => setV((o) => ({ ...o, ...REMINDER_TEXT }))}>Back to the original text</Button>
          {sent.length > 0 && <><span className="field-label">Sent</span>
            <ul className="plain rmd-list">
              {sent.map((x) => <li key={x.id}><div><b>#{shortNo(x.number)} · {x.recipient?.name}</b><span>{reminderSaid(log[x.id]) || 'on its way'}{log[x.id].sent_to?.length ? ` · ${log[x.id].sent_to.join(', ')}` : ''}</span></div></li>)}
            </ul></>}
        </div>
        <div className="mail-split" aria-hidden="true" />
        <div className="mail-preview">
          <p className="muted small mail-subj">Subject: <b>{mail.subject}</b></p>
          <Preview html={mail.html} />
        </div>
      </div>
    </Modal>
  )
}
