// THEMADLIONS Projects · the payment reminders (Edge Function "invoice-reminders", 25 Dec 2026)
//
// Alex: the day an invoice is due, an email leaves by itself to the client's finance people, with him in Cc.
// supabase/invoice_reminders.sql calls this every hour of the day; it does nothing unless finance.settings
// .invoiceReminders.on is true (Finance > Invoices > … > Payment reminders).
//   - only invoices marked Sent, with something still owed, due today (Athens), from 9 in the morning
//   - invoices of one client due the same day go in one email
//   - each invoice once: it is claimed in invoice_reminders before the email leaves, and Resend gets the same
//     Idempotency-Key if an attempt is repeated
//   - unpaid after that: every two days Alex is asked by email whether to remind again. Nothing goes to the client from
//     here; the reminder leaves when he presses Send in the hub (components/ReminderAsk.jsx)
//   - a client without an address: Alex is told by email, once, from a week before
// Only the database can call it: the header x-reminder-hook must be the token in public.reminder_hook.
// { dry: true, today: '2027-01-01' } answers what would leave, and neither sends nor writes anything.
// { test: true, today, n, to } sends that day's emails to Alex alone (the Cc, or the addresses in to), marked as a test,
// and logs nothing; n 2 or 3: the words of the second or the third.
// Deployed with its two neighbours, reminder.js and frame.js.

// deno-lint-ignore-file no-explicit-any
import { createClient } from 'npm:@supabase/supabase-js@2'
import { ASK_EVERY, EMAIL, againText, followUps, greekDate, reminderEmail, reminderGroups, reminderSettings } from './reminder.js'
import { C, btnOf, esc, lines, td, wrap } from './frame.js'

const json = (body: any, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
const newToken = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => CHARS[b % CHARS.length]).join('')
const must = ({ data, error }: any) => { if (error) throw new Error(error.message); return data }
const addDays = (iso: string, n: number) => new Date(Date.parse(`${iso}T12:00:00Z`) + n * 864e5).toISOString().slice(0, 10)

/* true: it left (or had left already, with this very key) */
async function send(mail: any, key: string) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${Deno.env.get('RESEND_API_KEY') || ''}`, 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ from: Deno.env.get('RESEND_FROM') || 'THE MAD LIONS <noreply@themadlions.com>', ...mail }),
    signal: AbortSignal.timeout(20000),
  })
  const out: any = await res.json().catch(() => ({}))
  if (res.ok) return out?.id || ''
  if (res.status === 409 && out?.name === 'invalid_idempotent_request') return 'sent before'
  throw new Error(out?.message || `Resend ${res.status}`)
}

/* the invoice's public page, as the hub's Email button makes it (lib/shares.js publishShare); '' when it was closed */
async function pageOf(db: any, ws: any, inv: any, fin: any) {
  const ref = `invoice:${inv.id}`
  const old = must(await db.from('shares').select('token, closed, expires_at').eq('workspace_id', ws.id).eq('ref', ref).maybeSingle())
  if (old?.closed || (old?.expires_at && old.expires_at < new Date().toISOString().slice(0, 10))) return ''
  const co: any = { ...(inv.company || {}) }
  for (const k of ['stamp', 'logo', 'headerImage']) if (String(co[k] || '').startsWith('img:')) co[k] = fin.images?.[co[k]] || ''
  co.stamp ||= fin.profile?.stamp || ''; co.logo ||= ws.settings?.logo || ''; co.headerImage ||= fin.profile?.headerImage || ''
  const token = old?.token || newToken()
  must(await db.from('shares').upsert({ token, workspace_id: ws.id, kind: 'invoice', ref, data: { ...inv, company: co }, updated_at: new Date().toISOString() }, { onConflict: 'token' }))
  return `https://go.themadlions.com/?inv/${token}`
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  const db = createClient(Deno.env.get('SUPABASE_URL') || '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '', { auth: { persistSession: false } })
  const { data: hook } = await db.from('reminder_hook').select('token').eq('id', 1).maybeSingle()
  if (!hook?.token || req.headers.get('x-reminder-hook') !== String(hook.token)) return json({ error: 'No.' }, 403)
  const body: any = await req.json().catch(() => ({}))
  const dry = body.dry === true, test = body.test === true && !dry

  const now = new Date()
  const athens = now.toLocaleString('sv-SE', { timeZone: 'Europe/Athens' }) // 2027-01-01 09:00:12
  const today = (dry || test) && /^\d{4}-\d\d-\d\d$/.test(body.today || '') ? body.today : athens.slice(0, 10)
  if (!dry && !test && Number(athens.slice(11, 13)) < 9) return json({ early: true })
  if (!dry && !Deno.env.get('RESEND_API_KEY')) return json({ error: 'RESEND_API_KEY missing' }, 501)

  const report: any[] = []
  for (const ws of must(await db.from('workspaces').select('id, name, settings'))) {
    const row = must(await db.from('finance').select('kept:data->invoiceReminders, clients:data->invoiceClients').eq('workspace_id', ws.id).eq('kind', 'settings').limit(1))[0]
    const cfg = reminderSettings(row?.kept)
    if (!dry && !test && cfg.on !== true) continue
    const admins = must(await db.from('members').select('email').eq('workspace_id', ws.id).eq('role', 'admin').eq('active', true)).map((m: any) => m.email).filter((x: string) => EMAIL.test(x || ''))
    const kept = (cfg.cc || []).filter((x: string) => EMAIL.test(x))
    const cc: string[] = kept.length ? kept : admins
    // nobody of ours in Cc, no email: Alex sees every one that leaves
    if (!cc.length) { report.push({ workspace: ws.name, error: 'no Cc address' }); continue }

    const invoices = must(await db.from('finance').select('id, data').eq('workspace_id', ws.id).eq('kind', 'invoice').gte('data->>dueDate', today).lte('data->>dueDate', addDays(today, 7))).map((r: any) => ({ ...r.data, id: r.id }))

    // 1. what is due today
    const due = reminderGroups(invoices, row?.clients || [], today)
    let fin: any = null
    for (const g of due.filter((x) => x.to.length)) {
      const to = g.to, copies = cc.filter((x) => !to.includes(x))
      if (dry) { const m = reminderEmail(g, {}, cfg, ws.name); report.push({ would: 'send', on: cfg.on === true, to, cc: copies, subject: m.subject, text: m.text }); continue }
      if (test) {
        fin ||= must(await db.from('finance').select('images:data->invoiceImages, profile:data->invoiceProfile').eq('workspace_id', ws.id).eq('kind', 'settings').limit(1))[0]
        const links: any = {}
        for (const inv of g.invoices) links[inv.id] = await pageOf(db, ws, inv, fin)
        const m = reminderEmail(g, links, body.n > 1 ? { ...cfg, ...againText(body.n) } : cfg, ws.name)
        const mine = (Array.isArray(body.to) ? body.to : []).filter((x: any) => EMAIL.test(x)), me = mine.length ? mine : cc
        await send({ to: me, reply_to: cc, subject: `[ΔΟΚΙΜΗ] ${m.subject}`, html: m.html, text: m.text }, `tml-test-${crypto.randomUUID()}`)
        report.push({ tested: g.invoices.map((x: any) => x.number), n: body.n || 1, to: me, would: to })
        continue
      }
      const ids = must(await db.rpc('reminder_claim', { p_ws: ws.id, p_ids: g.invoices.map((x: any) => x.id), p_due: g.due, p_kind: 'client', p_to: to })) || []
      const mine = { ...g, invoices: g.invoices.filter((x: any) => ids.includes(x.id)) }
      if (!mine.invoices.length) continue
      const mark = (patch: any) => db.from('invoice_reminders').update({ ...patch, at: new Date().toISOString() }).eq('kind', 'client').in('invoice_id', ids)
      try {
        fin ||= must(await db.from('finance').select('images:data->invoiceImages, profile:data->invoiceProfile').eq('workspace_id', ws.id).eq('kind', 'settings').limit(1))[0]
        const links: any = {}
        for (const inv of mine.invoices) links[inv.id] = await pageOf(db, ws, inv, fin)
        const m = reminderEmail(mine, links, cfg, ws.name)
        const id = await send({ to, cc: copies.length ? copies : undefined, reply_to: cc, subject: m.subject, html: m.html, text: m.text }, `tml-due-${g.due}-${[...ids].sort().join('-')}`.slice(0, 250))
        must(await mark({ status: 'sent', note: id }))
        report.push({ sent: ids, to })
      } catch (e: any) {
        await mark({ status: 'failed', note: String(e?.message || e).slice(0, 300) }) // tried again the next hour
        report.push({ failed: ids, why: String(e?.message || e) })
      }
    }

    if (test) continue

    // 2. still unpaid two days after it was due, after the last email, or after his last answer or question: Alex is asked
    const lateInv = must(await db.from('finance').select('id, data').eq('workspace_id', ws.id).eq('kind', 'invoice').eq('data->>status', 'sent').gt('data->>dueDate', '').lte('data->>dueDate', addDays(today, -ASK_EVERY))).map((r: any) => ({ ...r.data, id: r.id }))
    const rows = lateInv.length ? must(await db.from('invoice_reminders').select('invoice_id, kind, status, at').in('invoice_id', lateInv.map((x: any) => x.id))) : []
    const dayOf = (at: string) => new Date(at).toLocaleString('sv-SE', { timeZone: 'Europe/Athens' }).slice(0, 10)
    for (const g of followUps(lateInv, row?.clients || [], rows, today, dayOf, ['client', 'again', 'later', 'ask'])) {
      const nos = g.invoices.map((x: any) => `#${x.number}`).join(', ')
      if (dry) { report.push({ would: 'ask', cc, client: g.name, nos }); continue }
      const late = Math.round((Date.parse(today) - Date.parse(g.due)) / 864e5)
      const ids = must(await db.rpc('reminder_claim', { p_ws: ws.id, p_ids: g.invoices.map((x: any) => x.id), p_due: g.due, p_kind: 'ask', p_to: cc, p_n: late })) || []
      if (!ids.length) continue
      const mark = (patch: any) => db.from('invoice_reminders').update({ ...patch, at: new Date().toISOString() }).eq('kind', 'ask').eq('n', late).in('invoice_id', ids)
      const list = g.invoices.map((x: any) => `Τιμολόγιο #${x.number}${x.projectTitle ? ` · ${x.projectTitle}` : ''}, έληξε ${greekDate(x.dueDate)}`).join('\n')
      const say = `${g.name}: δεν έχει σημειωθεί ακόμα πληρωμή.\n\n${list}\n\nΝα τους στείλω ξανά υπενθύμιση; Δεν φεύγει τίποτα αν δεν το πατήσεις εσύ. Στο HUB βλέπεις πρώτα το κείμενο και σε ποιους πάει${g.to.length ? ` (${g.to.join(', ')})` : ' (λείπει το email του πελάτη)'}.\n\nΑν πλήρωσαν, πάτα εκεί It's paid και δεν σε ξαναρωτάω.`
      const html = wrap('', `${td(`color:${C.text};font-size:15px;line-height:1.65;padding:6px 6px 24px;`, lines(say))}<tr><td align="center">${btnOf('https://hub.themadlions.com/#/invoices', 'OPEN THE HUB')}</td></tr>`, ws.name)
      try {
        await send({ to: cc, subject: `Να στείλω ξανά υπενθύμιση; ${g.name}, ${nos}`.slice(0, 200), text: `${say}\n\nhttps://hub.themadlions.com/#/invoices`, html }, `tml-ask-${late}-${[...ids].sort().join('-')}`.slice(0, 250))
        must(await mark({ status: 'sent' })); report.push({ asked: ids })
      } catch (e: any) { await mark({ status: 'failed', note: String(e?.message || e).slice(0, 300) }); report.push({ failed: ids, why: String(e?.message || e) }) }
    }

    // 3. a client without an address, due within the week: Alex is told, once for each invoice
    const missing = reminderGroups(invoices, row?.clients || [], today, addDays(today, 7)).filter((x) => !x.to.length)
    if (missing.length && dry) report.push({ would: 'tell', cc, missing: missing.map((g) => [g.due, g.name]) })
    if (missing.length && !dry) {
      const all = missing.flatMap((g) => g.invoices.map((x: any) => x.id))
      const ids = must(await db.rpc('reminder_claim', { p_ws: ws.id, p_ids: all, p_due: missing[0].due, p_kind: 'missing', p_to: cc })) || []
      const list = missing.filter((g) => g.invoices.some((x: any) => ids.includes(x.id)))
      if (list.length) {
        const mark = (patch: any) => db.from('invoice_reminders').update({ ...patch, at: new Date().toISOString() }).eq('kind', 'missing').in('invoice_id', ids)
        const said = list.map((g) => `${g.name}, ${g.invoices.map((x: any) => `#${x.number}`).join(', ')}, λήγει ${greekDate(g.due)}`)
        const text = `Λείπει το οικονομικό email, οπότε η υπενθύμιση πληρωμής δεν θα φύγει:\n\n${said.join('\n')}\n\nΒάλ' το στο HUB: Finance > Invoices > … > Clients > Edit > Finance emails.\nhttps://hub.themadlions.com/#/invoices`
        try {
          await send({ to: cc, subject: `Λείπει email πελάτη για υπενθύμιση πληρωμής: ${list.map((g) => g.name).join(', ')}`.slice(0, 200), text, html: `<p style="font:15px/1.6 -apple-system,Segoe UI,Arial,sans-serif">${esc(text).replace(/\n/g, '<br>')}</p>` }, `tml-missing-${[...ids].sort().join('-')}`.slice(0, 250))
          must(await mark({ status: 'sent' }))
          report.push({ told: ids })
        } catch (e: any) { await mark({ status: 'failed', note: String(e?.message || e).slice(0, 300) }); report.push({ failed: ids, why: String(e?.message || e) }) }
      }
    }
  }
  return json({ today, dry, report })
})
