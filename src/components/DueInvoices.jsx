import { invoiceTotals, money } from '../lib/invoice.js'
import { dueInvoices, dueText } from '../lib/invoiceDue.js'
import { shortNo } from '../lib/statement.js'
import { toISODate } from '../lib/dates.js'

/* The invoices whose payment is near or late, over the Invoices list and on Home (administrators); a tap opens one */
export default function DueInvoices({ invoices, onOpen, max = 99 }) {
  const today = toISODate(new Date()), list = dueInvoices(invoices, today)
  if (!list.length) return null
  return (
    <section className="due-inv" aria-label="Invoices to be paid">
      <span className="due-inv-t">Invoices to be paid</span>
      {list.slice(0, max).map((v) => (
        <button key={v.id} type="button" className={`due-inv-b${v.dueDate < today ? ' late' : ''}`} onClick={() => onOpen(v)}>
          <b>{v.recipient?.name || `#${shortNo(v.number)}`}</b><span>{money(invoiceTotals(v).total - (Number(v.paidPart) || 0), v.currency)}</span><em>{dueText(v, today)}</em>
        </button>
      ))}
      {list.length > max && <button type="button" className="due-inv-b" onClick={() => onOpen(null)}><b>+{list.length - max} more</b></button>}
    </section>
  )
}
