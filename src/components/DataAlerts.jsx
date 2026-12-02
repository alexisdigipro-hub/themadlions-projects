import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { Button } from './ui.jsx'

/* Something went missing overnight (Alex, 2 Dec 2026: "if something goes missing and I don't notice?"). Every morning
   the database compares the day's backup with the one before (supabase/data_watch.sql) and writes what shrank or
   disappeared to data_alerts. Administrators see it here, on every page, until one of them presses Got it. The day
   before's data is in Settings > Data > Backups. */
export default function DataAlerts() {
  const [alerts, setAlerts] = useState([])
  useEffect(() => {
    let gone = false
    supabase.from('data_alerts').select('id, at, items').is('seen_at', null).order('at', { ascending: false }).limit(5)
      .then(({ data }) => { if (!gone && data) setAlerts(data) }, () => {})
    return () => { gone = true }
  }, [])
  if (!alerts.length) return null
  const seen = async (id) => {
    setAlerts((a) => a.filter((x) => x.id !== id))
    await supabase.rpc('data_alert_seen', { p_id: id })
  }
  return alerts.map((a) => (
    <div key={a.id} className="data-alert" role="alert">
      <div className="data-alert-text">
        <b>Something is missing since {new Date(a.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}</b>
        <ul>{(a.items || []).map((t, i) => <li key={i}>{t}</li>)}</ul>
        <span className="data-alert-hint">Yesterday's copy is in Settings &gt; Data &gt; Backups, or ask Claude to bring it back.</span>
      </div>
      <Button size="sm" onClick={() => seen(a.id)}>Got it</Button>
    </div>
  ))
}
