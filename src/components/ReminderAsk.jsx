import { useMemo, useState } from 'react'
import { Button, useToast } from './ui.jsx'
import EmailWindow from './EmailWindow.jsx'
import { useCurrentUser, useStore } from '../lib/store.jsx'
import { supabase } from '../lib/supabase.js'
import { sendEmail } from '../lib/deliveryEmail.js'
import { withInvoiceCompany } from '../lib/invoice.js'
import { invoiceUrl, publishShare, tokenOf } from '../lib/shares.js'
import { shortNo } from '../lib/statement.js'
import { fromISODate, toISODate } from '../lib/dates.js'
import { dayOf, remindersChanged, useReminders } from '../lib/reminders.js'
import { againText, fillWords, followUps, reminderEmail, reminderSettings } from '../../supabase/functions/invoice-reminders/reminder.js'

/* Still unpaid two days after it was due, or after the last reminder (Alex, 24 Dec: "ask me, throw me a message; two days
   later the same again"): a question at the top of every page. Nothing leaves until he has seen the email and who it
   goes to and pressed Send; Not now asks again in two days; It's paid ends it. */
const FIELDS = [[{ k: 'subject', label: 'Subject' }, { k: 'message', label: 'Message', area: true }, { k: 'closing', label: 'Closing', area: true }]]

export default function ReminderAsk() {
  const { state, update } = useStore()
  const user = useCurrentUser()
  const toast = useToast()
  const { rows } = useReminders()
  const [open, setOpen] = useState(null) // { g, links }
  const [busy, setBusy] = useState('')
  const today = toISODate(new Date()), fin = state.finance, cfg = reminderSettings(fin.settings.invoiceReminders)
  const list = useMemo(() => (rows ? followUps(fin.invoices, fin.settings.invoiceClients, rows, today, dayOf) : []), [rows, fin.invoices, fin.settings.invoiceClients, today])
  if (!list.length && !open) return null

  const ids = (g) => g.invoices.map((x) => x.id)
  const see = async (g) => {
    setBusy(g.key)
    try {
      const links = {}
      for (const inv of g.invoices) links[inv.id] = invoiceUrl(tokenOf(await publishShare({ workspaceId: state.workspace.id, kind: 'invoice', ref: `invoice:${inv.id}`, data: withInvoiceCompany(inv, state), userId: user?.id })))
      setOpen({ g: { ...g, invoices: g.invoices.map((x) => withInvoiceCompany(x, state)) }, links })
    } catch (e) { toast(e.message || 'Could not make the email.', 'error') }
    setBusy('')
  }
  const later = async (g) => {
    const { error } = await supabase.rpc('reminder_later', { p_ids: ids(g) })
    if (error) return toast(error.message, 'error')
    return remindersChanged()
  }
  const paid = (g) => {
    const these = new Set(ids(g))
    update((s) => { s.finance.invoices = (s.finance.invoices || []).map((x) => (these.has(x.id) ? { ...x, status: 'paid', paidOn: today } : x)); return s })
    toast(`${g.invoices.map((x) => `#${shortNo(x.number)}`).join(', ')} marked paid.`)
  }
  // claimed in the database first, so two open windows cannot both send it
  const sender = (g) => async (mail) => {
    const { data, error } = await supabase.rpc('reminder_again', { p_ids: ids(g), p_to: mail.to })
    if (error) throw new Error(error.message)
    if ((data || []).length !== g.invoices.length) {
      if (data?.length) await supabase.rpc('reminder_again_done', { p_ids: data, p_ok: false })
      remindersChanged()
      throw new Error('A reminder for this left already today, or it is paid.')
    }
    let sent = false
    try { await sendEmail(mail); sent = true } finally { await supabase.rpc('reminder_again_done', { p_ids: data, p_ok: sent }); remindersChanged() }
  }
  const start = (g) => { const t = againText(g.n); return { subject: fillWords(g, t.subject), message: fillWords(g, g.invoices.length > 1 ? t.messageMany : t.message), closing: fillWords(g, t.closing) } }

  return (
    <>
      {list.map((g) => {
        const late = Math.round((fromISODate(today) - fromISODate(g.due)) / 864e5)
        return (
          <div key={g.key} className="data-alert rmd-ask" role="alert">
            <div className="data-alert-text">
              <b>{g.name} has not paid {g.invoices.map((x) => `#${shortNo(x.number)}`).join(', ')}, {late} days late</b>
              <span className="data-alert-hint">{g.n > 1 ? `${g.n - 1} reminder${g.n === 2 ? '' : 's'} sent. ` : ''}Send {g.n > 1 ? 'another' : 'one'}? You see the email first.{g.to.length ? '' : ' This client has no finance email.'}</span>
            </div>
            <div className="rmd-ask-b">
              <Button size="sm" variant="primary" disabled={busy === g.key} onClick={() => see(g)}>{busy === g.key ? 'Opening…' : 'See and send'}</Button>
              <Button size="sm" onClick={() => later(g)}>Not now</Button>
              <Button size="sm" onClick={() => paid(g)}>It's paid</Button>
            </div>
          </div>
        )
      })}
      {open && <EmailWindow title={`Reminder · ${open.g.name}`} start={start(open.g)} fields={FIELDS} build={(v) => reminderEmail(open.g, open.links, { ...cfg, ...v, messageMany: v.message }, state.workspace.name)} to={open.g.to} cc={cfg.cc.length ? cfg.cc : [user?.email || '']} copyMe={false} sender={sender(open.g)} onClose={() => setOpen(null)} />}
    </>
  )
}
