import { useLayoutEffect, useRef, useState } from 'react'

/* Dragging rows up and down a list by a handle, with the list reordering under the finger as it
   moves rather than arrows or a drop line.

   Pointer events, not HTML5 drag and drop: that one has no useful touch support, cannot be
   styled, and drops the row somewhere else entirely if the page scrolls mid-drag. This works the
   same with a mouse, a trackpad and a finger.

   17 Dec 2026 (Alex: "when I drag a name it sticks to the mouse and never stops moving; make it 2026"):
   the moves and the release are heard on the window, not on the handle (a handle whose row moves in
   the page loses its pointer capture, so the release never came and the row stayed stuck); the
   carried row follows the pointer itself, lifted, while the others slide out of its way (FLIP), and
   on release it glides into its place.

   useDragOrder(ids, onDrop) gives back:
     order    the ids as they should be drawn right now, which during a drag is the preview
     dragId   the id being carried, for styling
     bind(id) the props for that row's handle
     rowRef(id) the ref for the row itself, which is what the pointer is measured against
   onDrop is called with the new id order, once, only when it actually changed. */
/* the carried row under the pointer: where it stands without its own shift (its box less the shift it carries;
   offsetTop would not do, a lifted row has another offsetParent than the rest) */
function place(d) {
  const natural = d.el.getBoundingClientRect().top - d.tx
  d.tx = d.lastY - d.y0 - (natural - d.top0)
  d.el.style.transform = `translateY(${d.tx}px)`
}
export function useDragOrder(ids, onDrop) {
  const [drag, setDrag] = useState(null) // { id, to }
  const rows = useRef({})
  const live = useRef(null) // { id, to, y0, top0, el }
  const tops = useRef({}) // each row's place before the last draw, for the slide
  const dropRef = useRef(onDrop)
  dropRef.current = onDrop

  // after a drop the new order is held until the list given back has it, so the rows never jump back to the old
  // order for a moment and then forward (Alex, 17 Dec 2026: "when I let go it kicks")
  const [held, setHeld] = useState(null)
  const base = held && held.join('|') !== ids.join('|') && held.length === ids.length && held.every((x) => ids.includes(x)) ? held : ids
  if (held && base === ids) queueMicrotask(() => setHeld(null))
  // never hold it for good: if the list does not come back with it (a save that failed), its own order wins
  useLayoutEffect(() => { if (!held) return undefined; const t = setTimeout(() => setHeld(null), 2500); return () => clearTimeout(t) }, [held])
  const from = drag ? base.indexOf(drag.id) : -1
  const order = drag && from >= 0 ? move(base, from, drag.to) : base
  const orderRef = useRef(order)
  orderRef.current = order
  const baseRef = useRef(base)
  baseRef.current = base

  // the rows that changed place slide from where they were (the carried one is placed by the pointer)
  useLayoutEffect(() => {
    const calm = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const next = {}
    for (const id of order) {
      const el = rows.current[id]
      if (!el) continue
      next[id] = el.offsetTop
      const was = tops.current[id]
      if (calm || was == null || was === el.offsetTop || id === live.current?.id) continue
      el.style.transition = 'none'
      el.style.transform = `translateY(${was - el.offsetTop}px)`
      el.getBoundingClientRect()
      el.style.transition = 'transform .26s cubic-bezier(.2, .9, .25, 1)'
      el.style.transform = ''
    }
    tops.current = next
    // the carried row keeps under the pointer as the rows around it move
    const d = live.current
    if (d?.el && d.lastY != null) place(d)
  })

  const start = (id) => (e) => {
    if (e.button > 0) return // right click, or a mouse button that is not the first
    e.preventDefault()
    begin(id, e.clientY)
  }
  /* the whole row can be picked up (Alex, 17 Dec 2026: he drags by the name, which made the browser drag the
     selected text instead): a press on the row arms, 6px of movement starts the drag, a press that does not
     move stays a click; buttons, fields and links in the row keep their own press */
  const arm = (id) => (e) => {
    if (e.button > 0 || live.current) return
    if (e.target.closest?.('button, a, input, select, textarea, label, [contenteditable]')) return
    if (e.pointerType === 'touch') return // on a phone a finger scrolls; the handle drags
    const x0 = e.clientX, y0 = e.clientY
    const mv = (ev) => {
      if (Math.abs(ev.clientY - y0) + Math.abs(ev.clientX - x0) < 6) return
      off()
      window.getSelection?.()?.removeAllRanges()
      // the click that ends this press must not open the line
      const eat = (c) => { c.stopPropagation(); c.preventDefault() }
      window.addEventListener('click', eat, { capture: true, once: true })
      setTimeout(() => window.removeEventListener('click', eat, { capture: true }), 600)
      begin(id, y0)
      window.dispatchEvent(new PointerEvent('pointermove', { clientX: ev.clientX, clientY: ev.clientY }))
    }
    const off = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', off) }
    window.addEventListener('pointermove', mv)
    window.addEventListener('pointerup', off)
  }
  const begin = (id, y) => {
    const el = rows.current[id]
    if (!el) return
    live.current = { id, to: baseRef.current.indexOf(id), y0: y, top0: el.getBoundingClientRect().top, tx: 0, el, lastY: y }
    el.style.transition = 'none'
    document.documentElement.classList.add('row-dragging')
    setDrag({ id, to: live.current.to })

    // the new place: how many of the other rows have their middle above the pointer (measured where
    // they stand without any slide in progress: offsetTop ignores transforms)
    const over = (y) => {
      let k = 0
      for (const x of orderRef.current) {
        const r = rows.current[x]
        if (!r || x === id) continue
        const top = (r.offsetParent ? r.offsetParent.getBoundingClientRect().top : 0) + r.offsetTop
        if (top + r.offsetHeight / 2 < y) k++
      }
      return k
    }
    const moveIt = (ev) => {
      const d = live.current
      if (!d) return
      d.lastY = ev.clientY
      place(d)
      const to = over(ev.clientY)
      if (to !== d.to) { d.to = to; setDrag({ id, to }) }
    }
    const end = (ok) => () => {
      window.removeEventListener('pointermove', moveIt)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', cancel)
      window.removeEventListener('blur', cancel)
      document.documentElement.classList.remove('row-dragging')
      const d = live.current
      live.current = null
      if (d?.el) {
        d.el.style.transition = 'transform .24s cubic-bezier(.2, .85, .25, 1)'
        d.el.style.transform = ''
        setTimeout(() => { if (d.el && !live.current) d.el.style.transition = '' }, 320)
      }
      setDrag(null)
      if (!ok || !d) return
      const b = baseRef.current
      const next = move(b, b.indexOf(d.id), d.to)
      if (next.some((x, i) => x !== b[i])) { setHeld(next); dropRef.current(next) }
    }
    const up = end(true)
    const cancel = end(false)
    window.addEventListener('pointermove', moveIt)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', cancel)
    window.addEventListener('blur', cancel)
  }

  return {
    order,
    dragId: drag?.id || '',
    rowRef: (id) => (el) => { if (el) rows.current[id] = el; else delete rows.current[id] },
    // the props for the row itself: picked up anywhere with a mouse, no native text or row dragging
    rowBind: (id) => ({ onPointerDown: arm(id), onDragStart: (e) => e.preventDefault() }),
    bind: (id) => ({
      onPointerDown: start(id),
      // or the browser scrolls the page instead of letting the row be dragged on a phone
      style: { touchAction: 'none' },
    }),
  }
}

export function move(list, from, to) {
  if (from < 0 || to < 0 || from === to) return list
  const out = list.slice()
  out.splice(to, 0, out.splice(from, 1)[0])
  return out
}
