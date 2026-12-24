import { useEffect, useMemo, useRef, useState } from 'react'
import { ACT_ICON, Act, Button, Confirm, Empty, Field, Input, Modal, Select, Textarea, useToast } from './ui.jsx'
import { useCurrentUser, useStore } from '../lib/store.jsx'
import { INVOICE_STATUS, amountInWords, defaultInvoiceProfile, emptyClient, emptyInvoice, emptyService, invoiceHasInlineImages, invoiceNumberText, invoiceTotals, packInvoice, money, moneyBgn, withInvoiceCompany } from '../lib/invoice.js'
import { downloadInvoicePdf, invoiceFilename, previewInvoicePdf } from '../lib/invoicePdf.js'
import { invoiceUrl, publishShare, tokenOf } from '../lib/shares.js'
import { invoiceEmail, invoiceEmailSaved, invoiceEmailStart, invoiceEmailToSave } from '../lib/deliveryEmail.js'
import EmailWindow, { Addresses } from './EmailWindow.jsx'
import InvoiceReminders from './InvoiceReminders.jsx'
import { reminderSaid, useReminders } from '../lib/reminders.js'
import { EMAIL } from '../../supabase/functions/invoice-reminders/reminder.js'
import MoreMenu from './MoreMenu.jsx'
import { fmtDate, toISODate } from '../lib/dates.js'
import { DUE_MONTHS, dueMonths, monthsAfter, withDate } from '../lib/invoiceDue.js'
import DueInvoices from './DueInvoices.jsx'
import { clientStatement, shortNo } from '../lib/statement.js'
import { downloadStatementPdf, previewStatementPdf, statementFile } from '../lib/statementPdf.js'

const profileOf = (state) => ({ ...defaultInvoiceProfile(), ...(state.finance.settings.invoiceProfile || {}) })
const clientsOf = (state) => state.finance.settings.invoiceClients || []
const servicesOf = (state) => state.finance.settings.invoiceServices || []

/* Finance > Invoices: the list, the New button, the editor, and three small managers reachable
   from the toolbar — the company profile + stamp, the saved clients, and the saved services. */
export function InvoicesTab({ inYear, yearText = '' }) {
  const { state, update } = useStore()
  const user = useCurrentUser()
  const toast = useToast()
  const profile = profileOf(state)
  const clients = clientsOf(state)
  const services = servicesOf(state)
  const allInvoices = useMemo(() => [...(state.finance.invoices || [])].sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.number || '').localeCompare(a.number || '')), [state.finance.invoices])
  // the year picked at the top of Finance, All / Unpaid / Paid and a search narrow the list (Alex, 2 Dec: the year did nothing here)
  const [show, setShow] = useState('all')
  const [q, setQ] = useState('')
  const ofYear = useMemo(() => (inYear ? allInvoices.filter((inv) => inYear(inv.date)) : allInvoices), [allInvoices, inYear])
  const invoices = useMemo(() => {
    const words = q.trim().toLowerCase()
    return ofYear
      .filter((inv) => (show === 'paid' ? inv.status === 'paid' : show === 'unpaid' ? inv.status !== 'paid' : true))
      .filter((inv) => !words || [inv.number, inv.recipient?.name, inv.projectTitle, ...(inv.lines || []).flatMap((l) => [l.description, l.project])].some((v) => String(v || '').toLowerCase().includes(words)))
  }, [ofYear, show, q])
  const sums = useMemo(() => {
    const total = ofYear.reduce((a, inv) => a + invoiceTotals(inv).total, 0)
    const open = ofYear.filter((inv) => inv.status !== 'paid' && inv.status !== 'draft').reduce((a, inv) => a + invoiceTotals(inv).total - (Number(inv.paidPart) || 0), 0)
    return { total, open, cur: ofYear[0]?.currency || 'EUR' }
  }, [ofYear])
  const today = toISODate(new Date())
  const [draft, setDraft] = useState(null)
  const [isNew, setIsNew] = useState(false)
  const [panel, setPanel] = useState('') // '' | 'profile' | 'clients' | 'services'
  const reminded = useReminders()
  const remindersOn = state.finance.settings.invoiceReminders?.on === true
  const [stmt, setStmt] = useState(null) // the client whose statement is open (Alex, 2 Dec)
  const [shareBusy, setShareBusy] = useState('') // the invoice whose link is being made; only its button waits
  const [emailing, setEmailing] = useState(null) // { inv, url }: the invoice as an email (Alex, 28 Oct)
  const pName = (id) => state.projects.find((p) => p.id === id)?.title || ''

  const logo = state.settings.logo || ''
  const startNew = () => { const inv = emptyInvoice(profile); inv.company.logo = logo; setDraft(inv); setIsNew(true) }
  const edit = (inv) => { setDraft(JSON.parse(JSON.stringify(inv))); setIsNew(false) }
  const duplicate = (inv) => {
    const months = dueMonths(inv), date = toISODate(new Date())
    const copy = { ...JSON.parse(JSON.stringify(inv)), id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), number: invoiceNumberText(profile), date, dueDate: months ? monthsAfter(date, months) : '', status: 'draft' }
    setDraft(copy); setIsNew(true)
  }

  const save = (inv) => {
    if (!inv.recipient?.name?.trim()) return toast('Add the recipient name.', 'error')
    if (!inv.lines.some((l) => (l.description || '').trim())) return toast('Add at least one line.', 'error')
    // never two invoices with one number (Alex, 8 Dec: #1000000397 was given twice); compared by its digits
    const digits = (n) => String(n || '').replace(/\D/g, '').replace(/^0+/, '')
    const taken = digits(inv.number) && (state.finance.invoices || []).find((x) => x.id !== inv.id && digits(x.number) === digits(inv.number))
    if (taken) return toast(`Invoice #${taken.number} already exists (${taken.recipient?.name || 'no recipient'}, ${taken.date || 'no date'}). Change the number.`, 'error')
    update((s) => {
      const images = { ...(s.finance.settings.invoiceImages || {}) }
      inv = packInvoice(inv, images)
      if (Object.keys(images).length !== Object.keys(s.finance.settings.invoiceImages || {}).length) s.finance.settings = { ...s.finance.settings, invoiceImages: images }
      const list = s.finance.invoices || (s.finance.invoices = [])
      const i = list.findIndex((x) => x.id === inv.id)
      if (i >= 0) list[i] = inv
      else list.push(inv)
      if (isNew && inv.number === invoiceNumberText(s.finance.settings.invoiceProfile || profile)) {
        const p = { ...defaultInvoiceProfile(), ...(s.finance.settings.invoiceProfile || {}) }
        s.finance.settings = { ...s.finance.settings, invoiceProfile: { ...p, nextNumber: (Number(p.nextNumber) || 0) + 1 } }
      }
      return s
    })
    toast(isNew ? 'Invoice created' : 'Invoice saved', 'ok')
    setDraft(null)
  }
  const remove = (id) => update((s) => { s.finance.invoices = (s.finance.invoices || []).filter((x) => x.id !== id); return s })
  // The round tick on each invoice marks it paid, or back to sent, without opening it (Alex, 2 Dec).
  const togglePaid = (inv) => {
    const paid = inv.status !== 'paid'
    update((s) => {
      const list = s.finance.invoices || []
      const i = list.findIndex((x) => x.id === inv.id)
      if (i >= 0) list[i] = { ...list[i], status: paid ? 'paid' : 'sent', paidOn: paid ? today : '' }
      return s
    })
    toast(paid ? `#${inv.number} marked paid.` : `#${inv.number} back to unpaid.`)
  }
  // The stamp is applied to every invoice: an invoice made before a stamp was uploaded still gets
  // the current one when it prints, so Alex can upload once and it shows on all of them.
  const withCompany = (inv) => {
    return withInvoiceCompany(inv, state)
  }
  // invoices saved before 2 Dec carry their pictures inside: moved out once, the first time Finance > Invoices opens
  useEffect(() => {
    if (!(state.finance.invoices || []).some(invoiceHasInlineImages)) return
    update((s) => {
      const images = { ...(s.finance.settings.invoiceImages || {}) }
      s.finance.invoices = (s.finance.invoices || []).map((x) => packInvoice(x, images))
      s.finance.settings = { ...s.finance.settings, invoiceImages: images }
      return s
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const download = async (inv) => {
    const withStamp = withCompany(inv)
    try { await downloadInvoicePdf(withStamp, invoiceFilename(withStamp)) } catch (e) { toast(e.message || 'Could not make the PDF.', 'error') }
  }
  const preview = async (inv) => {
    try { await previewInvoicePdf(withCompany(inv)) } catch (e) { toast(e.message || 'Could not preview the PDF.', 'error') }
  }
  // A public link with a live preview and a Download PDF button, the same one every time this
  // invoice is shared again (publishShare reuses the token for the same ref).
  const shareInvoice = async (inv) => {
    if (shareBusy) return
    setShareBusy(inv.id)
    try {
      const url = await publishShare({ workspaceId: state.workspace.id, kind: 'invoice', ref: `invoice:${inv.id}`, data: withCompany(inv), userId: user?.id })
      const link = invoiceUrl(tokenOf(url))
      // the link and the email are one window now (Alex, 28 Oct): Copy link is in it
      setEmailing({ inv, url: link })
    } catch (e) {
      toast(e.message || 'Could not create the link.', 'error')
    } finally {
      setShareBusy('')
    }
  }

  return (
    <>
      <div className="fin-tool">
        <div className="segmented small">{[['all', 'All'], ['unpaid', 'Unpaid'], ['paid', 'Paid']].map(([k, l]) => <button key={k} type="button" className={show === k ? 'on' : ''} onClick={() => setShow(k)}>{l}</button>)}</div>
        <Input className="input search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search invoices" aria-label="Search invoices" />
        <span className="fin-tool-sum">
          <strong>{ofYear.length} invoice{ofYear.length === 1 ? '' : 's'} {yearText}</strong>
          <span className="muted">{money(sums.total, sums.cur)}{sums.open > 0.004 ? <> · <b className="fin-open">{money(sums.open, sums.cur)} unpaid</b></> : ' · all paid'}</span>
        </span>
        <span className="grow" />
        <Button variant="ghost" onClick={() => setPanel('statements')}>Statements</Button>
        <MoreMenu label="Clients, services, company" items={[
          { label: 'Clients', onClick: () => setPanel('clients') },
          { label: 'Services', onClick: () => setPanel('services') },
          { label: 'Payment reminders', note: remindersOn ? 'on' : 'off', onClick: () => setPanel('reminders') },
          { label: 'Company & stamp', note: profile.stamp ? '' : 'no stamp yet', onClick: () => setPanel('profile') },
        ]} />
        <Button variant="primary" onClick={startNew}>New invoice</Button>
      </div>

      {!profile.stamp && (
        <p className="notice">No stamp &amp; signature uploaded yet. <Button size="sm" variant="ghost" onClick={() => setPanel('profile')}>Add it</Button></p>
      )}

      <DueInvoices invoices={allInvoices} clients={remindersOn ? clients : null} onOpen={edit} />

      {allInvoices.length > 0 && !invoices.length ? (
        <Empty title="Nothing here">No invoice matches {yearText || 'this'}{show !== 'all' ? `, ${show}` : ''}{q ? `, "${q}"` : ''}. Change the year at the top, or the filter.</Empty>
      ) : !invoices.length ? (
        <Empty title="No invoices yet">Set your company details and upload the stamp once in <b>Company &amp; stamp</b>, add your <b>Clients</b> and <b>Services</b> so they drop in ready, then build an invoice. It downloads as a PDF with your stamp and signature.</Empty>
      ) : (
        /* each invoice a tile, a tap opens it, its actions as round glass icons, Delete apart in red (Alex, 28 Oct: on a
           phone first, then "the same on the desktop"); the ruled table is gone */
        <ul className="plain inv-tiles">
          {invoices.map((inv) => {
            const t = invoiceTotals(inv)
            const over = inv.dueDate && inv.status !== 'paid' && inv.dueDate < today
            return (
              <li key={inv.id} className={`inv-tile${inv.status === 'paid' ? ' is-paid' : ''}`}>
                <button type="button" className={`inv-paid${inv.status === 'paid' ? ' done' : ''}`} onClick={() => togglePaid(inv)}
                  aria-pressed={inv.status === 'paid'} aria-label={inv.status === 'paid' ? `#${inv.number} is paid. Mark as unpaid` : `Mark #${inv.number} as paid`} title={inv.status === 'paid' ? 'Paid. Tap to mark unpaid' : 'Mark as paid'}>
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </button>
                <button type="button" className="inv-tile-main" onClick={() => edit(inv)}>
                  <span className="inv-tile-top"><strong title={inv.number}>#{shortNo(inv.number)}</strong><span className={`inv-badge s-${inv.status}`}>{INVOICE_STATUS.find(([v]) => v === inv.status)?.[1] || 'Draft'}</span><b className="inv-tile-sum">{money(t.total, inv.currency)}</b></span>
                  <span className="inv-tile-sub">{[inv.recipient?.name, pName(inv.projectId)].filter(Boolean).join(' · ') || '—'}</span>
                  <span className={`inv-tile-sub small ${over ? 'over' : ''}`}>{inv.date ? fmtDate(inv.date, { day: 'numeric', month: 'short', year: 'numeric' }) : ''}{inv.dueDate ? ` · ${over ? 'overdue since' : 'due'} ${fmtDate(inv.dueDate, { day: 'numeric', month: 'short', year: 'numeric' })}` : ''}{reminderSaid(reminded.log[inv.id]) ? ` · ${reminderSaid(reminded.log[inv.id])}` : ''}</span>
                </button>
                <div className="inv-tile-acts">
                  <Act icon="mail" label={shareBusy === inv.id ? 'Making the email…' : 'Email'} className={`act-round${shareBusy === inv.id ? ' act-wait' : ''}`} onClick={() => shareInvoice(inv)} />
                  <Act icon="eye" label="Preview" className="act-round" onClick={() => preview(inv)} />
                  <Act icon="download" label="PDF" className="act-round" onClick={() => download(inv)} />
                  <Act icon="copy" label="Duplicate" className="act-round" onClick={() => duplicate(inv)} />
                  <span className="grow" />
                  <DelAct onConfirm={() => remove(inv.id)} />
                </div>
              </li>
            )
          })}
        </ul>
      )}

      <InvoiceEditor draft={draft} isNew={isNew} projects={state.projects} clients={clients} services={services} onChange={setDraft} onClose={() => setDraft(null)} onSave={save} onDownload={download} />

      <Modal open={panel === 'profile'} title="Company & stamp" wide onClose={() => setPanel('')}>
        <InvoiceProfileForm onDone={() => setPanel('')} />
      </Modal>
      <Modal open={panel === 'statements'} title="Client statements" wide onClose={() => setPanel('')}>
        <StatementPicker onPick={(c) => { setPanel(''); setStmt(c) }} />
      </Modal>
      <Modal open={!!stmt} title={stmt ? `Statement · ${stmt.name}` : ''} wide onClose={() => setStmt(null)}>
        {stmt && <StatementWindow client={stmt} />}
      </Modal>
      <Modal open={panel === 'clients'} title="Clients" wide onClose={() => setPanel('')}>
        <ClientsManager onStatement={(c) => { setPanel(''); setStmt(c) }} />
      </Modal>
      <Modal open={panel === 'services'} title="Services" wide onClose={() => setPanel('')}>
        <ServicesManager />
      </Modal>
      {panel === 'reminders' && <InvoiceReminders log={reminded.log} company={withCompany(emptyInvoice(profile)).company} onClients={() => setPanel('clients')} onClose={() => setPanel('')} />}
      {emailing && (() => {
        const inv = withCompany(emailing.inv)
        const total = money(invoiceTotals(inv).total, inv.currency)
        const keep = (v) => update((st) => { st.finance.settings = { ...st.finance.settings, invoiceEmail: invoiceEmailToSave(inv, total, v) }; return st })
        return <EmailWindow title={`Email · Invoice #${inv.number || ''}`} start={invoiceEmailSaved(inv, total, state.finance.settings.invoiceEmail)} base={invoiceEmailStart(inv, total)} onKeep={keep} fields={INVOICE_FIELDS} link={emailing.url} build={(v) => invoiceEmail(inv, emailing.url, { ...v, company: state.workspace.name })} to={clients.find((c) => c.id === inv.clientId)?.email || ''} cc={[profile.accountantEmail || '', profile.ccAlso ?? 'anastasiap@themadlions.com', '']} ccHint="managers" onClose={() => setEmailing(null)} />
      })()}
    </>
  )
}

/* what can be changed in an invoice's email before it goes (Alex, 28 Oct: "all of it is on that email") */
// three boxes: what it says, the invoice's own numbers, the bank (Alex, 24 Dec: "clearer, and all of it working")
const INVOICE_FIELDS = [
  [
    { k: 'subject', label: 'Subject' },
    { k: 'kicker', label: 'Heading' },
    { k: 'title', label: 'Title' },
    { k: 'client', label: 'Client' },
    { k: 'message', label: 'Message', area: true },
    { k: 'button', label: 'Button' },
    { k: 'closing', label: 'Closing', area: true },
  ],
  [
    { k: 'number', label: 'Number' },
    { k: 'due', label: 'Due' },
  ],
  [
    { k: 'accountName', label: 'Account' },
    { k: 'bank', label: 'Bank' },
    { k: 'iban', label: 'IBAN' },
    { k: 'bic', label: 'BIC / SWIFT' },
  ],
]

/* Delete as a round red icon that asks once more (as the Drives' and ID sheets') */
function DelAct({ onConfirm }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => { if (!armed) return; const t = setTimeout(() => setArmed(false), 3000); return () => clearTimeout(t) }, [armed])
  return <Act icon="trash" label={armed ? 'Sure? Delete' : 'Delete'} className={`act-del act-round${armed ? ' armed' : ''}`} onClick={() => { if (armed) { setArmed(false); onConfirm() } else setArmed(true) }} />
}

/* 1 to 12 months to pay; pressing the chosen one takes it off (0) */
function MonthsPick({ value, onPick, disabled = false }) {
  return (
    <div className="est-seg" role="group" aria-label="Months to pay">
      {DUE_MONTHS.map((n) => (
        <button key={n} type="button" className={value === n ? 'on' : ''} aria-pressed={value === n} aria-label={`${n} month${n === 1 ? '' : 's'}`} onClick={() => onPick(value === n ? 0 : n)} disabled={disabled}>{n}</button>
      ))}
    </div>
  )
}

function InvoiceEditor({ draft, isNew, projects, clients, services, onChange, onClose, onSave, onDownload }) {
  if (!draft) return null
  const t = invoiceTotals(draft)
  const months = dueMonths(draft)
  const set = (k, v) => onChange({ ...draft, [k]: v })
  const setR = (k, v) => onChange({ ...draft, recipient: { ...draft.recipient, [k]: v } })
  const setLine = (i, k, v) => onChange({ ...draft, lines: draft.lines.map((l, j) => (j === i ? { ...l, [k]: v } : l)) })
  const addLine = () => onChange({ ...draft, lines: [...draft.lines, { description: '', project: '', date: '', unitPrice: '' }] })
  const rmLine = (i) => onChange({ ...draft, lines: draft.lines.filter((_, j) => j !== i) })
  const pickProject = (id) => {
    const p = projects.find((x) => x.id === id)
    onChange({ ...draft, projectId: id, projectTitle: p?.title || '', recipient: { ...draft.recipient, name: draft.recipient.name || p?.client || '' } })
  }
  const pickClient = (id) => {
    const c = clients.find((x) => x.id === id)
    if (!c) return
    // the client's own months to pay come with them (Alex, 24 Dec)
    onChange({ ...draft, clientId: id, recipient: { name: c.name, address: c.address, vatNo: c.vatNo }, ...(c.payMonths && draft.date ? { dueDate: monthsAfter(draft.date, c.payMonths) } : {}) })
  }
  const addService = (id) => {
    const s = services.find((x) => x.id === id)
    if (!s) return
    const line = { description: s.description || s.name, project: '', date: '', unitPrice: s.unitPrice }
    // if the only line is still empty, replace it; otherwise append
    const empty = draft.lines.length === 1 && !(draft.lines[0].description || '').trim() && !Number(draft.lines[0].unitPrice)
    onChange({ ...draft, lines: empty ? [line] : [...draft.lines, line] })
  }
  const cur = draft.currency || 'EUR'

  return (
    <Modal open={!!draft} title={isNew ? 'New invoice' : `Invoice #${draft.number}`} wide onClose={onClose}
      footer={<><Button variant="ghost" onClick={onClose}>Cancel</Button><Button variant="ghost" onClick={() => onDownload(draft)}>Download PDF</Button><Button variant="primary" onClick={() => onSave(draft)}>{isNew ? 'Create invoice' : 'Save'}</Button></>}>
      <div className="stack">
        <div className="row-3">
          <Field label="Invoice number"><Input value={draft.number} onChange={(e) => set('number', e.target.value)} /></Field>
          <Field label="Date"><Input type="date" value={draft.date} onChange={(e) => onChange(withDate(draft, e.target.value))} /></Field>
          <Field label="Status"><Select value={draft.status} onChange={(e) => set('status', e.target.value)} options={INVOICE_STATUS} /></Field>
        </div>
        <div className="field inv-due">
          <span className="field-label">Payment due</span>
          <div className="inv-due-row">
            <MonthsPick value={months} disabled={!draft.date} onPick={(n) => set('dueDate', n ? monthsAfter(draft.date, n) : '')} />
            <span className="inv-due-w">months after its date</span>
            <Input type="date" value={draft.dueDate || ''} onChange={(e) => set('dueDate', e.target.value)} aria-label="Payment date" />
          </div>
          <span className="field-hint">Pick the months, or a date of your own. From a week before, Home and Finance remind you until it is marked Paid.</span>
        </div>

        <div className="row-2">
          <Field label="Pick a saved client" hint="Fills the recipient below. Manage the list from the Clients button.">
            <Select value={draft.clientId || ''} onChange={(e) => pickClient(e.target.value)}>
              <option value="">{clients.length ? 'Choose a client…' : 'No saved clients yet'}</option>
              {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </Field>
          <Field label="Link to project (optional)" hint="Printed in small type under every service line that has no project of its own.">
            <ProjectPick projects={projects} value={draft.projectId || ''} onChange={pickProject} />
          </Field>
        </div>

        <Field label="Recipient (bill to)">
          <Input value={draft.recipient?.name || ''} onChange={(e) => setR('name', e.target.value)} placeholder="Client company name" />
        </Field>
        <div className="row-2">
          <Field label="Recipient address"><Textarea rows={2} value={draft.recipient?.address || ''} onChange={(e) => setR('address', e.target.value)} placeholder="Street, city, postcode, country" /></Field>
          <Field label="Recipient VAT No"><Input value={draft.recipient?.vatNo || ''} onChange={(e) => setR('vatNo', e.target.value)} placeholder="EL…" /></Field>
        </div>

        <div className="field">
          <span className="field-label">Services</span>
          <div className="inv-edit">
            <div className="inv-edit-head"><span>Description</span><span>Project</span><span>Date</span><span>Amount</span><span /></div>
            {draft.lines.map((l, i) => (
              <div key={i} className="inv-edit-row">
                <Input value={l.description || ''} onChange={(e) => setLine(i, 'description', e.target.value)} placeholder="VIDEO EDIT & COLOR CORRECTION" />
                <Input value={l.project || ''} onChange={(e) => setLine(i, 'project', e.target.value)} placeholder="Project / song" list="inv-project-list" />
                <Input type="date" value={l.date || ''} onChange={(e) => setLine(i, 'date', e.target.value)} title="Shoot day (optional)" />
                <Input type="number" min="0" step="0.01" value={l.unitPrice ?? ''} onChange={(e) => setLine(i, 'unitPrice', e.target.value)} placeholder="0" />
                <button type="button" className="row-del" onClick={() => rmLine(i)} disabled={draft.lines.length === 1} aria-label="Remove this line" title="Remove this line">{ACT_ICON.trash}</button>
              </div>
            ))}
            <datalist id="inv-project-list">{projects.map((p) => <option key={p.id} value={p.title} />)}</datalist>
            <div className="inv-edit-foot">
              <Button variant="ghost" onClick={addLine}>Add a line</Button>
              {!!services.length && (
                <Select className="compact" value="" onChange={(e) => { addService(e.target.value); e.target.value = '' }}>
                  <option value="">Add a saved service…</option>
                  {services.map((s) => <option key={s.id} value={s.id}>{s.name}{s.unitPrice ? ` · ${money(s.unitPrice, cur)}` : ''}</option>)}
                </Select>
              )}
              <span className="muted small">In words: {amountInWords(t.total, cur)}</span>
              <b className="inv-edit-total">{money(t.total, cur)}</b>
            </div>
          </div>
        </div>

        <div className="row-3">
          <Field label="Currency"><Select value={cur} onChange={(e) => set('currency', e.target.value)} options={['EUR', 'USD', 'GBP', 'BGN']} /></Field>
          <Field label="VAT %" hint="0 keeps the reason note below."><Input type="number" min="0" max="30" value={draft.vatPct ?? 0} onChange={(e) => set('vatPct', Number(e.target.value) || 0)} /></Field>
          <Field label="Show BGN column"><Select value={draft.showBgn ? 'yes' : 'no'} onChange={(e) => set('showBgn', e.target.value === 'yes')} options={[['yes', 'Yes'], ['no', 'No']]} /></Field>
        </div>
        {draft.showBgn && (
          <div className="row-2">
            <Field label="Exchange rate (BGN per 1 EUR)" hint="The fixed peg is 1.95583."><Input type="number" step="0.00001" value={draft.exchangeRate ?? ''} onChange={(e) => set('exchangeRate', Number(e.target.value) || 0)} /></Field>
            <div className="inv-bgn-preview muted small">Total in BGN: <b>{moneyBgn(t.totalBgn)}</b></div>
          </div>
        )}
        {draft.vatPct === 0 && (
          <Field label="Reason for not charging VAT"><Input value={draft.vatNote || ''} onChange={(e) => set('vatNote', e.target.value)} /></Field>
        )}
        <Field label="Notes (optional)"><Textarea rows={2} value={draft.notes || ''} onChange={(e) => set('notes', e.target.value)} /></Field>

        <p className="fineprint">Your company details, bank and stamp come from Company &amp; stamp. A copy is frozen onto this invoice when you save, so changing them later does not alter invoices already made.</p>
      </div>
    </Modal>
  )
}

/* The company profile + stamp. Shown both as a Finance > Settings section and inside a modal from
   the Invoices toolbar, so the stamp upload is easy to find. */
export function InvoiceProfileForm({ onDone }) {
  const { state, update } = useStore()
  const toast = useToast()
  const [p, setP] = useState(() => profileOf(state))
  const stampRef = useRef()
  const headerRef = useRef()
  const set = (k, v) => setP((o) => ({ ...o, [k]: v }))
  const saveProfile = () => {
    update((s) => { s.finance.settings = { ...s.finance.settings, invoiceProfile: { ...p, nextNumber: Number(p.nextNumber) || 0, exchangeRate: Number(p.exchangeRate) || 0 } }; return s })
    toast('Invoice profile saved', 'ok')
    onDone && onDone()
  }
  const pickStamp = async (file) => {
    if (!file) return
    try {
      const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file) })
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url })
      const max = 600, k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      set('stamp', c.toDataURL('image/png'))
      toast('Stamp loaded. Press Save to keep it.', 'ok')
    } catch { toast('Could not read that image.', 'error') }
    finally { if (stampRef.current) stampRef.current.value = '' }
  }
  const pickHeader = async (file) => {
    if (!file) return
    try {
      const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file) })
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url })
      const max = 1400, k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      set('headerImage', c.toDataURL('image/png'))
      toast('Header loaded. Press Save to keep it.', 'ok')
    } catch { toast('Could not read that image.', 'error') }
    finally { if (headerRef.current) headerRef.current.value = '' }
  }
  return (
    <div className="stack">
      <p className="muted small">Your company's own side of every invoice, filled in once. A copy is frozen onto each invoice when you save it.</p>
      <Field label="Header / letterhead (PNG)" hint="Your logo with the company details, as one image. When set it prints centred at the top of every invoice instead of the plain text header.">
        <div className="logo-row">
          {p.headerImage ? <img className="logo-preview" style={{ width: 'auto', maxWidth: 220, height: 'auto' }} src={p.headerImage} alt="" /> : <span className="muted small">No header yet</span>}
          <input ref={headerRef} type="file" accept="image/*" hidden onChange={(e) => pickHeader(e.target.files?.[0])} />
          <Button variant="ghost" onClick={() => headerRef.current?.click()}>{p.headerImage ? 'Change' : 'Upload header'}</Button>
          {p.headerImage && <Button size="sm" variant="ghost" onClick={() => set('headerImage', '')}>Remove</Button>}
        </div>
      </Field>
      <Field label="Stamp & signature (PNG)" hint="A transparent PNG with your stamp and signature together. It prints in the Provider signature box of every invoice.">
        <div className="logo-row">
          {p.stamp ? <img className="logo-preview" src={p.stamp} alt="" /> : <span className="muted small">No stamp yet</span>}
          <input ref={stampRef} type="file" accept="image/*" hidden onChange={(e) => pickStamp(e.target.files?.[0])} />
          <Button variant="ghost" onClick={() => stampRef.current?.click()}>{p.stamp ? 'Change' : 'Upload stamp'}</Button>
          {p.stamp && <Button size="sm" variant="ghost" onClick={() => set('stamp', '')}>Remove</Button>}
        </div>
      </Field>
      <div className="row-2">
        <Field label="Company name (header)"><Input value={p.companyName} onChange={(e) => set('companyName', e.target.value)} /></Field>
        <Field label="Website"><Input value={p.web} onChange={(e) => set('web', e.target.value)} /></Field>
      </div>
      <div className="row-2">
        <Field label="Legal / provider name"><Input value={p.providerName} onChange={(e) => set('providerName', e.target.value)} /></Field>
        <Field label="Provider VAT No"><Input value={p.providerVatNo} onChange={(e) => set('providerVatNo', e.target.value)} /></Field>
      </div>
      <Field label="Provider address"><Textarea rows={2} value={p.providerAddress} onChange={(e) => set('providerAddress', e.target.value)} /></Field>
      <div className="row-3">
        <Field label="Bank name"><Input value={p.bankName} onChange={(e) => set('bankName', e.target.value)} /></Field>
        <Field label="BIC / SWIFT"><Input value={p.bankBic} onChange={(e) => set('bankBic', e.target.value)} /></Field>
        <Field label="IBAN"><Input value={p.bankIban} onChange={(e) => set('bankIban', e.target.value)} /></Field>
        <Field label="Accountant's email" hint="In Cc on every invoice email"><Input type="email" value={p.accountantEmail ?? ''} onChange={(e) => set('accountantEmail', e.target.value)} placeholder="info@flexi.gr" /></Field>
        <Field label="Also in Cc" hint="On every invoice email, after the accountant"><Input type="email" value={p.ccAlso ?? 'anastasiap@themadlions.com'} onChange={(e) => set('ccAlso', e.target.value)} placeholder="anastasiap@themadlions.com" /></Field>
      </div>
      <div className="row-3">
        <Field label="Default currency"><Select value={p.currency} onChange={(e) => set('currency', e.target.value)} options={['EUR', 'USD', 'GBP', 'BGN']} /></Field>
        <Field label="Exchange rate (BGN per EUR)"><Input type="number" step="0.00001" value={p.exchangeRate} onChange={(e) => set('exchangeRate', e.target.value)} /></Field>
        <Field label="Show BGN column"><Select value={p.showBgn ? 'yes' : 'no'} onChange={(e) => set('showBgn', e.target.value === 'yes')} options={[['yes', 'Yes'], ['no', 'No']]} /></Field>
      </div>
      <div className="row-3">
        <Field label="Number prefix" hint="Shown before the running number."><Input value={p.numberPrefix} onChange={(e) => set('numberPrefix', e.target.value)} /></Field>
        <Field label="Next number"><Input type="number" value={p.nextNumber} onChange={(e) => set('nextNumber', e.target.value)} /></Field>
        <div />
      </div>
      <Field label="Reason for not charging VAT" hint="Shown on invoices where VAT is 0."><Input value={p.vatNote} onChange={(e) => set('vatNote', e.target.value)} /></Field>
      <div className="row-actions"><Button variant="primary" onClick={saveProfile}>Save</Button></div>
    </div>
  )
}

export function InvoiceProfileSettings() {
  return (
    <section className="panel fin-settings">
      <h2>Invoice profile</h2>
      <InvoiceProfileForm />
    </section>
  )
}

/* Saved clients — a card per client, picked into an invoice from the editor. */
function ClientsManager({ onStatement }) {
  const { state, update } = useStore()
  const toast = useToast()
  const clients = clientsOf(state)
  const [d, setD] = useState(null)
  const set = (k, v) => setD((o) => ({ ...o, [k]: v }))
  const save = () => {
    if (!d.name.trim()) return toast('Give the client a name.', 'error')
    const payEmails = [...new Set((d.payEmails || []).map((x) => x.trim()).filter(Boolean))], bad = payEmails.find((x) => !EMAIL.test(x))
    if (bad) return toast(`"${bad}" is not an email address.`, 'error')
    const c = { ...d, payEmails }
    update((s) => {
      const list = s.finance.settings.invoiceClients ? [...s.finance.settings.invoiceClients] : []
      const i = list.findIndex((x) => x.id === c.id)
      if (i >= 0) list[i] = c; else list.push(c)
      s.finance.settings = { ...s.finance.settings, invoiceClients: list }
      return s
    })
    toast('Client saved', 'ok'); setD(null)
  }
  const remove = (id) => update((s) => { s.finance.settings = { ...s.finance.settings, invoiceClients: (s.finance.settings.invoiceClients || []).filter((x) => x.id !== id) }; return s })
  return (
    <div className="stack">
      {!clients.length && !d && <p className="muted small">No clients yet. Add one and it drops into any invoice from the editor.</p>}
      {!d && (
        <>
          {clients.map((c) => (
            <div key={c.id} className="inv-card">
              <div><strong>{c.name}</strong><div className="muted small">{[c.vatNo && `VAT ${c.vatNo}`, c.email, c.payEmails?.length && `finance: ${c.payEmails.join(', ')}`, c.phone, c.payMonths && `pays in ${c.payMonths} month${c.payMonths === 1 ? '' : 's'}`].filter(Boolean).join(' · ')}</div>{c.address && <div className="muted small">{c.address}</div>}</div>
              <div className="row-actions"><button onClick={() => onStatement?.(c)}>Statement</button><button onClick={() => setD({ ...c })}>Edit</button><Confirm onConfirm={() => remove(c.id)} label="Delete">×</Confirm></div>
            </div>
          ))}
          <div className="row-actions"><Button variant="primary" onClick={() => setD(emptyClient())}>Add a client</Button></div>
        </>
      )}
      {d && (
        <>
          <Field label="Client name"><Input value={d.name} onChange={(e) => set('name', e.target.value)} autoFocus /></Field>
          <Field label="Address"><Textarea rows={2} value={d.address} onChange={(e) => set('address', e.target.value)} /></Field>
          <div className="row-3">
            <Field label="VAT No"><Input value={d.vatNo} onChange={(e) => set('vatNo', e.target.value)} /></Field>
            <Field label="Email"><Input value={d.email} onChange={(e) => set('email', e.target.value)} /></Field>
            <Field label="Phone"><Input value={d.phone} onChange={(e) => set('phone', e.target.value)} /></Field>
          </div>
          <div className="field inv-pay-mails">
            <span className="field-label">Finance emails</span>
            <div className="mf-box"><Addresses label="To" list={d.payEmails?.length ? d.payEmails : ['']} setList={(f) => setD((o) => ({ ...o, payEmails: typeof f === 'function' ? f(o.payEmails?.length ? o.payEmails : ['']) : f }))} hint="accounts@company.com" /></div>
            <span className="field-hint">Payment reminders go here, to one or more people. Left empty, they go to the client's Email above.</span>
          </div>
          <div className="field inv-due">
            <span className="field-label">Pays in</span>
            <div className="inv-due-row"><MonthsPick value={d.payMonths || 0} onPick={(n) => set('payMonths', n)} /><span className="inv-due-w">months after the invoice</span></div>
            <span className="field-hint">A new invoice for this client gets its payment date from here. You can still change it there.</span>
          </div>
          <Field label="Notes"><Textarea rows={2} value={d.notes} onChange={(e) => set('notes', e.target.value)} /></Field>
          <div className="row-actions"><Button variant="ghost" onClick={() => setD(null)}>Cancel</Button><Button variant="primary" onClick={save}>Save client</Button></div>
        </>
      )}
    </div>
  )
}

/* Saved services — a name, a default description and unit price that drop in as an invoice line. */
function ServicesManager() {
  const { state, update } = useStore()
  const toast = useToast()
  const services = servicesOf(state)
  const [d, setD] = useState(null)
  const set = (k, v) => setD((o) => ({ ...o, [k]: v }))
  const save = () => {
    if (!d.name.trim()) return toast('Give the service a name.', 'error')
    update((s) => {
      const list = s.finance.settings.invoiceServices ? [...s.finance.settings.invoiceServices] : []
      const i = list.findIndex((x) => x.id === d.id)
      if (i >= 0) list[i] = d; else list.push(d)
      s.finance.settings = { ...s.finance.settings, invoiceServices: list }
      return s
    })
    toast('Service saved', 'ok'); setD(null)
  }
  const remove = (id) => update((s) => { s.finance.settings = { ...s.finance.settings, invoiceServices: (s.finance.settings.invoiceServices || []).filter((x) => x.id !== id) }; return s })
  return (
    <div className="stack">
      {!services.length && !d && <p className="muted small">No services yet. Save the ones you invoice often and pick them in the editor.</p>}
      {!d && (
        <>
          {services.map((sv) => (
            <div key={sv.id} className="inv-card">
              <div><strong>{sv.name}</strong>{sv.unitPrice ? <span className="muted"> · {money(sv.unitPrice)}</span> : null}{sv.description && <div className="muted small">{sv.description}</div>}</div>
              <div className="row-actions"><button onClick={() => setD({ ...sv })}>Edit</button><Confirm onConfirm={() => remove(sv.id)} label="Delete">×</Confirm></div>
            </div>
          ))}
          <div className="row-actions"><Button variant="primary" onClick={() => setD(emptyService())}>Add a service</Button></div>
        </>
      )}
      {d && (
        <>
          <Field label="Service name" hint="Short label for the picker."><Input value={d.name} onChange={(e) => set('name', e.target.value)} autoFocus placeholder="Video edit & color" /></Field>
          <Field label="Description on the invoice"><Textarea rows={2} value={d.description} onChange={(e) => set('description', e.target.value)} placeholder="VIDEO EDIT & COLOR CORRECTION – …" /></Field>
          <div className="row-2">
            <Field label="Default unit price"><Input type="number" min="0" step="0.01" value={d.unitPrice} onChange={(e) => set('unitPrice', e.target.value)} /></Field>
            <Field label="Default quantity"><Input type="number" min="0" step="1" value={d.qty} onChange={(e) => set('qty', e.target.value)} /></Field>
          </div>
          <div className="row-actions"><Button variant="ghost" onClick={() => setD(null)}>Cancel</Button><Button variant="primary" onClick={save}>Save service</Button></div>
        </>
      )}
    </div>
  )
}

/* Client statements (Alex, 2 Dec 2026): every client with invoices, the balance each one still owes, a tap opens it. */
function StatementPicker({ onPick }) {
  const { state } = useStore()
  const fin = state.finance
  const rows = useMemo(() => clientsOf(state)
    .map((c) => ({ c, st: clientStatement(fin, c) }))
    .filter((x) => x.st.count)
    .sort((a, b) => b.st.balance - a.st.balance || b.st.invoiced - a.st.invoiced), [state, fin])
  if (!rows.length) return <p className="muted small">No client has an invoice yet.</p>
  return (
    <ul className="plain stm-pick">
      {rows.map(({ c, st }) => (
        <li key={c.id}>
          <button type="button" onClick={() => onPick(c)}>
            <span className="stm-pick-name"><strong>{c.name}</strong><span className="muted small">{st.count} invoice{st.count === 1 ? '' : 's'} · {money(st.invoiced, st.currency)}</span></span>
            <b className={st.balance > 0.004 ? 'stm-owed' : 'muted'}>{st.balance > 0.004 ? money(st.balance, st.currency) : 'Settled'}</b>
          </button>
        </li>
      ))}
    </ul>
  )
}

const RC_TYPES = [['payment', 'Payment'], ['withholding', 'Tax withheld'], ['fee', 'Bank charges']]

/* One client's statement: what was invoiced, what they sent, what is still open, and the PDF to send them. Payments are
   Finance receipts (from the bank), kept apart from Transactions so nothing counts twice; add or remove them here. */
function StatementWindow({ client }) {
  const { state, update } = useStore()
  const toast = useToast()
  const today = new Date().toISOString().slice(0, 10)
  const [asOf, setAsOf] = useState(today)
  const [lang, setLang] = useState('el')
  const [busy, setBusy] = useState('')
  const [all, setAll] = useState(false)
  const [add, setAdd] = useState(null)
  const st = useMemo(() => clientStatement(state.finance, client, asOf || today), [state.finance, client, asOf, today])
  const profile = profileOf(state)
  const cur = st.currency
  const pays = useMemo(() => (state.finance.receipts || []).filter((r) => r.clientId === client.id).sort((a, b) => (b.date || '').localeCompare(a.date || '')), [state.finance.receipts, client.id])
  const run = async (what, fn) => { if (busy) return; setBusy(what); try { await fn() } catch (e) { toast(e.message || 'Could not make the PDF.', 'error') } finally { setBusy('') } }
  const share = () => run('share', async () => {
    const file = await statementFile(st, profile, lang)
    if (navigator.canShare?.({ files: [file] })) await navigator.share({ files: [file], title: file.name }).catch(() => {})
    else await downloadStatementPdf(st, profile, lang)
  })
  const savePay = () => {
    const amount = Number(String(add.amount).replace(',', '.'))
    if (!add.date || !(amount > 0)) return toast('Add the date and the amount.', 'error')
    const r = { id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()), clientId: client.id, date: add.date, amount, type: add.type, note: add.note.trim(), source: 'hub' }
    update((s) => { s.finance.receipts = [...(s.finance.receipts || []), r]; return s })
    toast('Payment added', 'ok'); setAdd(null)
  }
  const removePay = (id) => update((s) => { s.finance.receipts = (s.finance.receipts || []).filter((x) => x.id !== id); return s })
  const kind = (t) => RC_TYPES.find(([k]) => k === (t || 'payment'))?.[1] || 'Payment'
  return (
    <div className="stm">
      <div className="stm-bar">
        <div className="segmented small">{[['el', 'Ελληνικά'], ['en', 'English']].map(([k, l]) => <button key={k} type="button" className={lang === k ? 'on' : ''} onClick={() => setLang(k)}>{l}</button>)}</div>
        <label className="stm-asof"><span className="muted small">As of</span><Input type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} /></label>
        <span className="grow" />
        <Act icon="eye" label={busy === 'preview' ? 'Making the PDF…' : 'Preview'} className="act-round" onClick={() => run('preview', () => previewStatementPdf(st, profile, lang))} />
        <Act icon="download" label={busy === 'pdf' ? 'Making the PDF…' : 'PDF'} className="act-round" onClick={() => run('pdf', () => downloadStatementPdf(st, profile, lang))} />
        <Act icon="share" label={busy === 'share' ? 'Making the PDF…' : 'Send'} main onClick={share} />
      </div>
      <div className="stm-cards">
        <div><span>Invoiced</span><b>{money(st.invoiced, cur)}</b><small>{st.count} invoice{st.count === 1 ? '' : 's'}</small></div>
        <div><span>Received</span><b>{money(st.received, cur)}</b><small>{st.payments} payment{st.payments === 1 ? '' : 's'}{st.adjusted ? ` · ${money(st.adjusted, cur)} withheld` : ''}</small></div>
        <div className="gold"><span>Balance due</span><b>{money(st.balance, cur)}</b><small>as of {fmtDate(st.asOf)}</small></div>
      </div>
      {st.mismatch && (
        <p className="notice">The open invoices add up to {money(st.openSum, cur)}, the payments leave {money(st.balance, cur)}. Tick the paid invoices, or add the payment that is missing, so the two agree.</p>
      )}
      <h4 className="stm-h">Open invoices</h4>
      {st.open.length ? (
        <ul className="plain stm-list">
          {st.open.map((o) => (
            <li key={o.id}><strong>#{o.no}</strong><span className="muted">{fmtDate(o.date)}</span><span className="stm-desc">{o.text}</span><span className="muted small">{o.days} days</span><b>{money(o.open, cur)}{o.open < o.total - 0.004 && <small className="muted"> of {money(o.total, cur)}</small>}</b></li>
          ))}
        </ul>
      ) : <p className="muted small">Nothing open.</p>}
      <div className="stm-hrow"><h4 className="stm-h">Payments</h4><Button variant="ghost" onClick={() => setAdd({ date: today, amount: '', type: 'payment', note: '' })}>Add payment</Button></div>
      {add && (
        <div className="stm-add">
          <Field label="Date"><Input type="date" value={add.date} onChange={(e) => setAdd({ ...add, date: e.target.value })} /></Field>
          <Field label="Amount"><Input inputMode="decimal" value={add.amount} onChange={(e) => setAdd({ ...add, amount: e.target.value })} autoFocus /></Field>
          <Field label="Kind"><Select value={add.type} onChange={(e) => setAdd({ ...add, type: e.target.value })} options={RC_TYPES} /></Field>
          <Field label="Note"><Input value={add.note} placeholder="e.g. Inv 401, 405" onChange={(e) => setAdd({ ...add, note: e.target.value })} /></Field>
          <div className="row-actions"><Button variant="ghost" onClick={() => setAdd(null)}>Cancel</Button><Button variant="primary" onClick={savePay}>Save payment</Button></div>
        </div>
      )}
      {pays.length ? (
        <ul className="plain stm-list">
          {(all ? pays : pays.slice(0, 8)).map((r) => (
            <li key={r.id}><span className="muted">{fmtDate(r.date)}</span><span className={`stm-kind k-${r.type || 'payment'}`}>{kind(r.type)}</span><span className="stm-desc">{r.note}</span><b>{money(r.amount, cur)}</b><DelAct onConfirm={() => removePay(r.id)} /></li>
          ))}
        </ul>
      ) : <p className="muted small">No payments yet.</p>}
      {pays.length > 8 && <div className="row-actions"><Button variant="ghost" onClick={() => setAll(!all)}>{all ? 'Show fewer' : `Show all ${pays.length}`}</Button></div>}
    </div>
  )
}

/* A project picked by typing (Alex, 8 Dec: "here I want to search the projects"): the field shows the chosen project,
   typing filters the list (accents and case ignored), a tap picks, No project clears it. */
const foldTxt = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
function ProjectPick({ projects, value, onChange }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const chosen = projects.find((p) => p.id === value)
  const words = foldTxt(q).split(/\s+/).filter(Boolean)
  const list = projects.filter((p) => words.every((w) => foldTxt(`${p.title} ${p.client || ''}`).includes(w))).slice(0, 80)
  const pick = (id) => { onChange(id); setOpen(false); setQ('') }
  return (
    <div className="pp-wrap" onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(false); setQ('') } }}>
      <input className="input pp-input" value={open ? q : chosen?.title || ''} placeholder={open ? 'Search projects' : 'No project'}
        onFocus={() => setOpen(true)} onChange={(e) => { setQ(e.target.value); setOpen(true) }}
        onKeyDown={(e) => { if (e.key === 'Enter' && list[0]) { e.preventDefault(); pick(list[0].id) } if (e.key === 'Escape') { setOpen(false); setQ(''); e.currentTarget.blur() } }} />
      {open && (
        <div className="pp-menu" role="listbox">
          {!q && <button type="button" className={`pp-row${!value ? ' on' : ''}`} onMouseDown={(e) => e.preventDefault()} onClick={() => pick('')}>No project</button>}
          {list.map((p) => <button key={p.id} type="button" className={`pp-row${p.id === value ? ' on' : ''}`} onMouseDown={(e) => e.preventDefault()} onClick={() => pick(p.id)}>{p.title}</button>)}
          {!list.length && <span className="pp-none">No project matches.</span>}
        </div>
      )}
    </div>
  )
}
