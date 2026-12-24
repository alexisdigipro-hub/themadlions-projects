import { useEffect, useMemo, useState } from 'react'
import { fmtDate, toISODate } from './dates.js'
import { remote, supabase } from './supabase.js'

/* What happened to each invoice's payment reminders (invoice_reminders, administrators): the rows, and for each invoice
   its last email to the client with how many have left. Every place that shows them reads again after a change. */
const CHANGED = 'tml:reminders'
export const remindersChanged = () => window.dispatchEvent(new Event(CHANGED))
export const dayOf = (at) => toISODate(new Date(at))

export function useReminders() {
  const [rows, setRows] = useState(null)
  useEffect(() => {
    if (!remote) return undefined
    let gone = false
    const read = () => supabase.from('invoice_reminders').select('invoice_id, kind, n, status, at, sent_to').order('at', { ascending: false }).limit(1000)
      .then(({ data }) => { if (!gone && Array.isArray(data)) setRows(data) }, () => {})
    read()
    window.addEventListener(CHANGED, read)
    return () => { gone = true; window.removeEventListener(CHANGED, read) }
  }, [])
  const log = useMemo(() => {
    const out = {}
    for (const r of rows || []) if (r.kind === 'client' || r.kind === 'again') { if (out[r.invoice_id]) out[r.invoice_id].count++; else out[r.invoice_id] = { ...r, count: 1 } }
    return out
  }, [rows])
  return { rows, log }
}
export const reminderSaid = (r) => (r?.status === 'sent' ? `reminder ${r.count > 1 ? `${r.count} ` : ''}sent ${fmtDate(dayOf(r.at), { day: 'numeric', month: 'short', year: 'numeric' })}` : r?.status === 'failed' ? 'reminder did not leave' : '')
