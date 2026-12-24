import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Button, Modal, useToast } from './ui.jsx'
import { copyEmail, sendEmail } from '../lib/deliveryEmail.js'

const EMAIL = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/
// "Name <a@b.gr>; c@d.gr, e@f.gr" -> the addresses alone; words that are not one stay, to be seen and put right
const split = (x) => (Array.isArray(x) ? x.join(',') : String(x || '')).replace(/[^,;<>\n]*<([^<>]+)>/g, '$1').split(/[,;\s]+/).filter(Boolean)

/* To and Cc alike (Alex, 24 Dec: "why can't I put more emails up here"): a line for each address, + or Enter for the
   next; a comma, a space or a pasted list makes its own lines, so what is seen is what it is sent to */
export function Addresses({ label, list, setList, hint }) {
  const box = useRef(null)
  const [at, setAt] = useState(-1) // the line being written
  // the next line has the cursor before the next letter is typed
  const next = useRef(-1)
  const [, again] = useState(0)
  const focus = (i) => { next.current = i; again((n) => n + 1) }
  useLayoutEffect(() => {
    if (next.current < 0) return
    const el = box.current?.querySelectorAll('input')[next.current]
    next.current = -1
    el?.focus()
  })
  const change = (i, val) => {
    if (!/[,;\s]/.test(val.trim()) && !/[,;\s]$/.test(val)) return setList((l) => l.map((x, j) => (j === i ? val : x)))
    const got = split(val)
    if (!got.length) return undefined
    const open = i === list.length - 1 ? [''] : []
    setList((l) => [...l.slice(0, i), ...got, ...open, ...l.slice(i + 1)])
    return focus(i + got.length - (open.length ? 0 : 1))
  }
  const key = (e, i) => {
    if (e.key === 'Enter' && list[i].trim()) { e.preventDefault(); if (i === list.length - 1) setList((l) => [...l, '']); focus(i + 1) }
    if (e.key === 'Backspace' && !list[i] && list.length > 1) { e.preventDefault(); setList((l) => l.filter((_, j) => j !== i)); focus(Math.max(0, i - 1)) }
  }
  return (
    <div className="mf mf-cc"><span className="mf-k">{label}</span>
      <div className="mail-ccs" ref={box}>
        {list.map((x, i) => {
          // once it is left, an address that is right is taken: its own pill with a tick; a wrong one is red
          const state = !x.trim() || at === i ? '' : EMAIL.test(x.trim()) ? ' ok' : ' bad'
          return (
            <div key={i} className={`mf-addr${state}`}>
              {state === ' ok' && <svg viewBox="0 0 16 16" width="16" height="16" aria-label="Taken" role="img"><circle cx="8" cy="8" r="8" /><path d="m4.6 8.4 2.3 2.2 4.4-4.7" /></svg>}
              {state === ' bad' && <svg viewBox="0 0 16 16" width="16" height="16" aria-label="Not an email address" role="img"><circle cx="8" cy="8" r="8" /><path d="M8 4.2v4.4M8 11.4v.1" /></svg>}
              <input className="mf-in" type="text" inputMode="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-label={`${label} ${i + 1}`} value={x} onChange={(e) => change(i, e.target.value)} onKeyDown={(e) => key(e, i)} onFocus={() => setAt(i)} onBlur={() => setAt((n) => (n === i ? -1 : n))} placeholder={i === list.length - 1 ? hint : 'email'} autoComplete="off" />
              {state && <button type="button" className="mf-x" onClick={() => setList((l) => (l.length > 1 ? l.filter((_, k) => k !== i) : ['']))} aria-label={`Remove ${x}`} title="Remove">×</button>}
            </div>
          )
        })}
      </div>
      <button type="button" className="mail-ccadd" onClick={() => { if (list[list.length - 1].trim()) setList((l) => [...l, '']); focus(list[list.length - 1].trim() ? list.length : list.length - 1) }} aria-label={`Add another ${label}`} title={`Add another ${label}`}>+</button>
    </div>
  )
}

/* a text as tall as its words, never cut */
export function Grow({ value, wide, ...rest }) {
  const el = useRef(null)
  useLayoutEffect(() => { const t = el.current; t.style.height = 'auto'; t.style.height = `${t.scrollHeight}px` }, [value, wide])
  return <textarea ref={el} rows={1} value={value} {...rest} />
}

/* the email as it will arrive; what is typed changes it in place, so it neither blinks nor jumps back to its top.
   No scripts run in it (sandbox) */
export function Preview({ html }) {
  const el = useRef(null)
  const [first] = useState(html)
  const put = () => {
    const d = el.current?.contentDocument
    if (!d?.body) return
    const y = d.scrollingElement?.scrollTop || 0
    d.documentElement.innerHTML = html
    if (d.scrollingElement) d.scrollingElement.scrollTop = y
  }
  useEffect(put, [html]) // eslint-disable-line react-hooks/exhaustive-deps
  return <iframe ref={el} onLoad={put} className="deliv-email-frame" title="The email" srcDoc={first} sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox" />
}

/* An email made in the hub (Alex, 28 Oct): what the client will see, then Copy email (paste it into a new email in
   Gmail, Apple Mail or Outlook), Copy link, or Send: the hub sends it itself, so it arrives exactly as it looks.
   With `fields` every part of it is edited beside the preview (the invoice's: subject, greeting, button, amount,
   bank account, closing); build(values) makes { subject, html, text }. */
export default function EmailWindow({ build, start = {}, base, onKeep, fields = [], link = '', to: toStart = '', cc: ccStart = '', ccHint = 'optional', title = 'Email', copyMe: copyStart = true, sender = sendEmail, onClose, onSent }) {
  const toast = useToast()
  const [v, setV] = useState(start)
  const mail = useMemo(() => build(v), [build, v])
  // what is changed in the fields is kept for the next email, a moment after the typing stops (onKeep)
  const pending = useRef(null)
  const flush = () => { if (pending.current) { const f = pending.current; pending.current = null; f() } }
  const first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return undefined }
    if (!onKeep) return undefined
    pending.current = () => onKeep(v)
    const t = setTimeout(flush, 600)
    return () => clearTimeout(t)
  }, [v]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => flush, []) // closed or sent before the moment passed: kept all the same
  // sent by the hub itself (Alex, 28 Oct: "like the newsletters I get"), so it arrives exactly as it looks here
  const [tos, setTos] = useState(() => { const l = split(toStart); return l.length ? l : [''] })
  // Cc as one field per address (Alex, 24 Nov: the accountant, Anastasia and an empty one for the managers); + adds one
  const [ccs, setCcs] = useState(() => { const l = (Array.isArray(ccStart) ? ccStart : String(ccStart || '').split(',')).map((x) => String(x || '').trim()); return l.length ? l : [''] })
  // the form's width, dragged by the line between it and the preview (Alex, 24 Nov), kept on this device
  const [formW, setFormW] = useState(() => { try { return Number(localStorage.getItem('tml-mail-formw')) || 420 } catch { return 420 } })
  const drag = (e) => {
    e.preventDefault()
    const x0 = e.clientX, w0 = formW
    let w = w0
    const move = (ev) => { w = Math.max(320, Math.min(760, w0 + ev.clientX - x0)); setFormW(w) }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); try { localStorage.setItem('tml-mail-formw', String(Math.round(w))) } catch { /* private window */ } }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const [copyMe, setCopyMe] = useState(copyStart)
  const [sending, setSending] = useState(false)
  const send = async () => {
    const to = [...new Set(split(tos))], cc = [...new Set(split(ccs))].filter((x) => !to.includes(x))
    if (!to.length) { toast('Write who it goes to.', 'error'); return }
    const bad = [...to, ...cc].find((x) => !EMAIL.test(x))
    if (bad) { toast(`"${bad}" is not an email address.`, 'error'); return }
    setSending(true)
    try { await sender({ to, cc, copyMe, mail }); toast(`Sent to ${to.join(', ')}${cc.length ? ` · Cc ${cc.join(', ')}` : ''}`, 'ok'); onSent?.(); onClose() } catch (e) { toast(e.message, 'error') }
    setSending(false)
  }
  const copyIt = async () => {
    try { await copyEmail(mail); toast('Email copied. Paste it into a new email.', 'ok') } catch { toast('Could not copy. Use Download .html.', 'error') }
  }
  const copyLink = () => navigator.clipboard.writeText(link).then(() => toast('Link copied', 'ok')).catch(() => toast('Could not copy', 'error'))
  /* boxes of lines (Alex, 24 Dec): the names in one column, the words in the next, a hairline between, no titles over
     them (25 Nov); a text shows whole */
  const field = (f) => {
    const props = { className: 'mf-in', value: v[f.k] ?? '', onChange: (e) => setV({ ...v, [f.k]: e.target.value }) }
    return <label key={f.k} className={`mf${f.area ? ' mf-area' : ''}`}><span className="mf-k">{f.label}</span>{f.area ? <Grow {...props} wide={formW} /> : <input {...props} />}</label>
  }
  return (
    <Modal open wide title={title} onClose={onClose} className="mail-win" footer={
      <>
        {link && <Button variant="ghost" onClick={copyLink}>Copy link</Button>}
        <Button variant="ghost" onClick={copyIt}>Copy email</Button>
        <span className="grow" />
        <Button variant="primary" onClick={send} disabled={sending}>{sending ? 'Sending…' : 'Send'}</Button>
      </>
    }>
      <div className="deliv-email with-form" style={{ '--mail-form-w': `${formW}px` }}>
        <div className="mail-form">
          <div className="mf-box">
            <Addresses label="To" list={tos} setList={setTos} hint="client@company.com" />
            <Addresses label="Cc" list={ccs} setList={setCcs} hint={ccHint} />
            <label className="mf mail-copyme"><span className="mf-k">My copy</span><input type="checkbox" checked={copyMe} onChange={(e) => setCopyMe(e.target.checked)} /><span>Send me a copy</span></label>
          </div>
          {fields.map((box, i) => <div key={i} className="mf-box">{box.map(field)}</div>)}
          {fields.length > 0 && <Button variant="ghost" size="sm" className="mf-reset" onClick={() => setV(base || start)}>Back to the original text</Button>}
        </div>
        <div className="mail-split" onPointerDown={drag} role="separator" aria-orientation="vertical" aria-label="Drag to make the fields wider or narrower" title="Drag" />
        <div className="mail-preview">
          <p className="muted small mail-subj">Subject: <b>{mail.subject}</b></p>
          <Preview html={mail.html} />
        </div>
      </div>
    </Modal>
  )
}
