import { useEffect, useMemo, useRef, useState } from 'react'

const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()

/* Pick a project by typing part of its name (Alex, 2 Dec 2026: the plain list was too long to find one in).
   Greek accents and capitals do not matter. projects: [{ id, title }]; value '' = none. */
export default function ProjectPicker({ value, onChange, projects, none = 'Not in the app', disabled }) {
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)
  const box = useRef(null)
  const cur = projects.find((p) => p.id === value)
  const list = useMemo(() => {
    const words = fold(q).split(/\s+/).filter(Boolean)
    const sorted = [...projects].sort((a, b) => String(a.title).localeCompare(String(b.title), 'el'))
    return [{ id: '', title: none }, ...sorted].filter((p) => words.every((w) => fold(p.title).includes(w)))
  }, [projects, q, none])
  useEffect(() => { setAt(0) }, [q, open])
  useEffect(() => {
    if (!open) return
    const out = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', out)
    return () => document.removeEventListener('pointerdown', out)
  }, [open])
  const pick = (id) => { setOpen(false); setQ(''); onChange(id) }
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setAt((i) => Math.min(i + 1, list.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setAt((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); if (list[at]) pick(list[at].id) }
    else if (e.key === 'Escape') { e.stopPropagation(); setOpen(false) }
  }
  return (
    <div className="proj-pick" ref={box}>
      {open ? (
        <input className="input" autoFocus value={q} placeholder="Type to find a project" aria-label="Find a project" onChange={(e) => setQ(e.target.value)} onKeyDown={key} />
      ) : (
        <button type="button" className={`input select proj-pick-btn${cur ? '' : ' none'}`} disabled={disabled} onClick={() => setOpen(true)}>{cur?.title || none}</button>
      )}
      {open && (
        <ul className="plain proj-pick-list" role="listbox">
          {list.map((p, i) => (
            <li key={p.id || 'none'}><button type="button" role="option" aria-selected={p.id === value} className={`${i === at ? 'at' : ''}${p.id === value ? ' on' : ''}${p.id ? '' : ' none'}`} onMouseEnter={() => setAt(i)} onClick={() => pick(p.id)}>{p.title}</button></li>
          ))}
          {!list.length && <li className="proj-pick-empty">No project with that name.</li>}
        </ul>
      )}
    </div>
  )
}
