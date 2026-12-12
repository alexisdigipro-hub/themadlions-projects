/* Sign in, or create an account with a plan (the seats). An email that was invited to a studio joins it and picks no
   plan: the payer already did. Checkout (Stripe) comes in a later step; until then a new studio starts on a trial. */
import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button, Field, Input } from './ui.jsx'
import { useStudio } from './store.jsx'
import { PLANS } from './data.js'

export function Wordmark({ small = false }) {
  return <span className={`rs-mark${small ? ' small' : ''}`}>ROAR<b>SET</b></span>
}

export function PlanPicker({ value, onPick, used = 0 }) {
  return (
    <div className="rs-plans" role="radiogroup" aria-label="Plan">
      {PLANS.map((p) => {
        const tight = p.seats != null && used > p.seats
        return (
          <button key={p.id} type="button" role="radio" aria-checked={value === p.id} disabled={tight}
            className={`rs-plan${value === p.id ? ' on' : ''}`} onClick={() => onPick(p.id)} title={tight ? `The studio has ${used} members` : p.line}>
            <span className="rs-plan-seats">{p.seats == null ? '∞' : p.seats}</span>
            <span className="rs-plan-name">{p.name}</span>
            <span className="rs-plan-who">{p.seats == null ? 'Everyone' : `${p.seats} people`}</span>
            <span className="rs-plan-price"><b>€{p.month}</b>/month</span>
          </button>
        )
      })}
    </div>
  )
}

export default function Login() {
  const { user, ready, signIn, signUp, backend, connectStart, connectPoll, verifyCode } = useStudio()
  const nav = useNavigate()
  const [mode, setMode] = useState('in')
  const [f, setF] = useState({ name: '', email: '', password: '', studioName: '', plan: 'team' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  // Sign in with Roar Account: a code, the account page in a new tab (Allow there), this page waits and goes in
  const [wait, setWait] = useState(null) // { code, secret, url }
  const [askCode, setAskCode] = useState(false)
  const [digits, setDigits] = useState('')
  const timer = useRef(0)
  useEffect(() => {
    if (!wait) return undefined
    let live = true
    const tick = async () => {
      try {
        const r = await connectPoll(wait)
        if (!live) return
        if (r?.needsCode) { setWait(null); setAskCode(true); return }
        if (r) { setWait(null); nav('/'); return }
      } catch (err) { if (live) { setWait(null); setError(err.message) } return }
      if (live) timer.current = setTimeout(tick, 1800)
    }
    timer.current = setTimeout(tick, 1800)
    return () => { live = false; clearTimeout(timer.current) }
  }, [wait])
  if (ready && user) return <Navigate to="/" replace />
  const roarAccount = async () => {
    setError('')
    // the tab opens on the click itself, so no pop-up blocker stops it; the address follows a moment later
    const tab = window.open('about:blank', '_blank')
    try {
      const c = await connectStart()
      if (tab) tab.location.href = c.url
      setWait(c)
    } catch (err) { tab?.close(); setError(err.message) }
  }
  const sendCode = async (e) => {
    e.preventDefault()
    setError(''); setBusy(true)
    try { const r = await verifyCode(digits); if (r && !r.needsCode) nav('/') } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (mode === 'up' && (!f.name.trim() || !f.email.trim() || f.password.length < 8)) return setError('Your name, your email and a password of at least 8 characters.')
    if (mode === 'in' && (!f.email.trim() || !f.password)) return setError('Your email and your password.')
    setBusy(true)
    try {
      const r = await (mode === 'up' ? signUp(f) : signIn(f))
      if (r?.needsCode) setAskCode(true)
      else nav('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="login rs-login">
      <div className={`login-card rs-login-card${mode === 'up' ? ' wide' : ''}`}>
        <div className="rs-login-head">
          <Wordmark />
          <span className="segmented small rs-login-seg">
            <button type="button" className={mode === 'in' ? 'on' : ''} onClick={() => { setMode('in'); setError('') }}>Sign in</button>
            <button type="button" className={mode === 'up' ? 'on' : ''} onClick={() => { setMode('up'); setError('') }}>Create account</button>
          </span>
        </div>
        <h1>{mode === 'in' ? 'Welcome back' : 'Your studio, your crew'}</h1>
        <p className="muted">{mode === 'in' ? 'One account for every Roar app.' : 'This makes your Roar Account, the one for every Roar app. Pick how many people work in the studio. Invited by someone? Use the email they invited and you join their studio.'}</p>
        {askCode ? (
          <form onSubmit={sendCode} className="stack rs-code">
            <Field label="Two-step verification" hint="The 6 digits from your authenticator app."><Input inputMode="numeric" autoComplete="one-time-code" maxLength={8} value={digits} onChange={(e) => setDigits(e.target.value)} autoFocus placeholder="123 456" /></Field>
            {error && <div className="error">{error}</div>}
            <Button variant="primary" type="submit" disabled={busy || digits.replace(/\D/g, '').length < 6}>{busy ? 'One moment…' : 'Continue'}</Button>
          </form>
        ) : wait ? (
          <div className="rs-wait">
            <span className="rs-wait-ring" aria-hidden="true" />
            <b>Allow RoarSet on your Roar Account</b>
            <p className="muted">A new tab opened on themadlions.com/account. Press <b>Allow</b> there and come back: this page goes in by itself.</p>
            <span className="rs-wait-code">{wait.code}</span>
            <div className="rs-wait-acts">
              <a className="btn btn-ghost btn-sm" href={wait.url} target="_blank" rel="noreferrer">Open the page again</a>
              <Button variant="ghost" size="sm" onClick={() => setWait(null)}>Cancel</Button>
            </div>
          </div>
        ) : (<>
        {mode === 'in' && (
          <>
            <button type="button" className="rs-roar-btn" onClick={roarAccount}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" /><path d="M4.8 20c.8-3.6 3.7-5.8 7.2-5.8s6.4 2.2 7.2 5.8" /></svg>
              Sign in with Roar Account
            </button>
            <div className="rs-or"><span>or with its email and password</span></div>
          </>
        )}
        <form onSubmit={submit} className="stack">
          {mode === 'up' && (
            <div className="row-2">
              <Field label="Your name"><Input value={f.name} onChange={set('name')} autoFocus placeholder="Alex Konstantinidis" autoComplete="name" /></Field>
              <Field label="Studio"><Input value={f.studioName} onChange={set('studioName')} placeholder="The Mad Lions" autoComplete="organization" /></Field>
            </div>
          )}
          <div className={mode === 'up' ? 'row-2' : 'stack'}>
            <Field label="Email"><Input type="email" value={f.email} onChange={set('email')} autoFocus={mode === 'in'} autoComplete="email" placeholder="you@studio.com" /></Field>
            <Field label="Password"><Input type="password" value={f.password} onChange={set('password')} autoComplete={mode === 'up' ? 'new-password' : 'current-password'} /></Field>
          </div>
          {mode === 'up' && (
            <Field label="Plan" hint="14 days free. Change the plan whenever the crew grows.">
              <PlanPicker value={f.plan} onPick={(plan) => setF({ ...f, plan })} />
            </Field>
          )}
          {error && <div className="error">{error}</div>}
          <Button variant="primary" type="submit" disabled={busy}>{busy ? 'One moment…' : mode === 'in' ? 'Sign in' : 'Start the studio'}</Button>
        </form>
        </>)}
        {backend === 'local' && <p className="fineprint">Preview: accounts and projects are kept in this browser until RoarSet's database is switched on.</p>}
      </div>
    </div>
  )
}
