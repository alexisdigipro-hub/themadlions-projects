import { useEffect, useRef, useState } from 'react'

/* A round "more" button that opens a small glass list of the actions used less often (Alex, 2 Dec 2026: fewer
   buttons in a row). items: [{ label, onClick, note? }]. Closes on a pick, a click outside, or Escape. */
export default function MoreMenu({ items, label = 'More' }) {
  const [open, setOpen] = useState(false)
  const box = useRef(null)
  useEffect(() => {
    if (!open) return
    const out = (e) => { if (!box.current?.contains(e.target)) setOpen(false) }
    const key = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', out)
    document.addEventListener('keydown', key)
    return () => { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', key) }
  }, [open])
  return (
    <span className="more-menu" ref={box}>
      <button type="button" className={`act act-round${open ? ' on' : ''}`} aria-label={label} title={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg>
      </button>
      {open && (
        <span className="more-menu-list" role="menu">
          {items.filter(Boolean).map((it) => (
            <button key={it.label} type="button" role="menuitem" onClick={() => { setOpen(false); it.onClick() }}>
              <span>{it.label}</span>{it.note && <small>{it.note}</small>}
            </button>
          ))}
        </span>
      )}
    </span>
  )
}
