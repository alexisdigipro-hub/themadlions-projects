import { useEffect, useRef, useState } from 'react'
import { useLive } from '../lib/store.jsx'
import { useToast } from './ui.jsx'

/* Says when something is not on the server yet (Alex, 22 Dec 2026: with no signal a change looked saved and was not).
   Nothing shows while saving goes as it should; after a few seconds, or once a save fails, a small glass capsule says
   what waits, and that it is kept on this device and will go by itself. */
export default function SaveStatus() {
  const { saving = {}, refusal, saveNow } = useLive()
  const toast = useToast()
  const [slow, setSlow] = useState(false)
  useEffect(() => {
    if (!saving.count) { setSlow(false); return undefined }
    const t = setTimeout(() => setSlow(true), Math.max(0, 6000 - (Date.now() - (saving.since || Date.now()))))
    return () => clearTimeout(t)
  }, [saving.count, saving.since])
  const told = useRef(0)
  useEffect(() => { if (refusal && refusal.at !== told.current) { told.current = refusal.at; toast(refusal.text, 'error') } }, [refusal]) // eslint-disable-line react-hooks/exhaustive-deps
  // it was stuck and now all of it is saved: say so once
  const was = useRef(false)
  const shown = saving.count > 0 && (saving.stuck || slow)
  useEffect(() => {
    if (shown) was.current = true
    else if (was.current && !saving.count) { was.current = false; toast('Everything is saved', 'ok') }
  }, [shown, saving.count]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!shown) return null
  const n = saving.count === 1 ? '1 change' : `${saving.count} changes`
  return (
    <div className="save-pill" role="status" title={saving.error || ''}>
      <i aria-hidden="true" />
      <span><b>{saving.offline ? 'No connection' : 'Not saved yet'}</b> {n} kept on this device</span>
      <button type="button" onClick={saveNow} aria-label="Try to save now" title="Try now">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 3v5h-5" /></svg>
      </button>
    </div>
  )
}
