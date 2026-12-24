import { useEffect } from 'react'
import { estimateFacts, loadStyleFonts, PHOTO } from '../lib/estimatePdfStyles.js'

/* The client's page in the PDF's three new looks (Alex, 24 Dec: "can't it look like this on the online link too?"):
   Poster, Magazine and Cards, with the same words, numbers, photo and yellow as the file, as a real page that takes
   the screen's width. It measures itself (container queries), so the preview beside the editor is the same page. */
export const PAGE_GROUND = { poster: '#f4f1e8', magazine: '#ffffff', cards: '#0e0e0f' }

/* the title as large as its longest word lets it be: `em` is how wide a letter of the face is on average */
const titleSize = (title, em, room) => {
  const words = String(title || '').split(/\s+/), longest = Math.max(4, ...words.map((w) => w.length)), all = String(title || '').length
  return Math.min(room / (longest * em), all > 40 ? 11 : all > 22 ? 15 : 99).toFixed(2)
}

const Groups = ({ f }) => f.list.map((g, i) => (
  <section key={i} className="esx-group">
    {g.label ? <h2>{g.label}</h2> : null}
    <ul>
      {g.rows.map((r, k) => <li key={k} className={r.advance ? 'adv' : undefined}><span>{r.what}</span>{r.amt && <b>{r.amt}</b>}</li>)}
      {g.sub && <li className="sub"><span>{f.w.sub}</span><b>{g.sub}</b></li>}
    </ul>
  </section>
))
const Sums = ({ f }) => <dl className="esx-sums">{f.sums.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
const Notes = ({ items, title }) => (items.length ? <section className="esx-notes">{title && <h2>{title}</h2>}<ul>{items.map((x, i) => <li key={i}>{x}</li>)}</ul></section> : null)

export default function EstimateStyled({ d, t, groups, style, children = null }) {
  useEffect(() => { loadStyleFonts(style) }, [style])
  const f = estimateFacts(d, t, groups, d.currency || 'EUR')
  const c = d.contact || {}
  const photo = { backgroundImage: `url("${PHOTO}")` }
  const foot = (
    <footer className="esx-foot">
      {(c.name || c.email || c.phone) && <p>{c.name && <span>{c.name}</span>}{c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}{c.phone && <a href={`tel:${c.phone}`}>{c.phone}</a>}</p>}
      {d.company?.footer && <p>{d.company.footer}</p>}
    </footer>
  )
  const forWho = f.client && <p className="esx-for">{f.w.offer} {f.client}</p>
  const notes = <><Notes items={f.excluded} title={f.notTitle} /><Notes items={f.terms} title={f.w.terms} /></>
  const vars = { '--tw': titleSize(f.title, ...({ poster: [0.36, 92], magazine: [0.56, 88], cards: [0.55, 80] }[style])) }
  let page
  if (style === 'poster') {
    page = (
      <>
        <header className="esx-hero" style={photo}>
          <p className="esx-top"><span>{f.company}</span><span>{f.kicker}</span></p>
          <h1>{f.title}</h1>
          <dl className="esx-cells">
            {f.client && <div><dt>{f.w.for}</dt><dd>{f.client}</dd></div>}
            <div><dt>{f.w.date}</dt><dd>{f.date}</dd></div>
            <div><dt>{f.w.total}</dt><dd>{f.total}</dd></div>
          </dl>
        </header>
        <div className="esx-in">{f.intro && <p className="esx-intro">{f.intro}</p>}<Groups f={f} /></div>
        <div className="esx-total"><div className="esx-in"><strong>{f.total}</strong><Sums f={f} /></div></div>
        <div className="esx-in esx-end">{notes}{children}{foot}</div>
      </>
    )
  } else if (style === 'magazine') {
    page = (
      <>
        <header className="esx-hero" style={photo}><p className="esx-top"><span>{f.company}</span><span>{f.date}</span></p></header>
        <div className="esx-in">
          <div className="esx-head"><div><h1>{f.title}</h1>{forWho}</div>{f.intro && <p className="esx-intro">{f.intro}</p>}</div>
          <div className="esx-cols"><Groups f={f} /></div>
          <div className="esx-total"><strong>{f.total}</strong><Sums f={f} /></div>
          {notes}{children}{foot}
        </div>
      </>
    )
  } else {
    page = (
      <div className="esx-in">
        <header className="esx-hero" style={photo}><p className="esx-top"><span>{f.company}</span><span>{f.date}</span></p><div><h1>{f.title}</h1>{forWho}</div></header>
        <div className="esx-pair">
          {f.intro && <p className="esx-intro">{f.intro}</p>}
          <div className="esx-total"><span>{f.w.total}</span><strong>{f.total}</strong><Sums f={f} /></div>
        </div>
        <div className="esx-cols"><Groups f={f} /></div>
        {notes}{children}{foot}
      </div>
    )
  }
  return <div className={`esx esx-${style}`} style={vars}><div className="esx-page">{page}</div></div>
}
