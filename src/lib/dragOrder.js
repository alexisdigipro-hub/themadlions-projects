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

  const base = ids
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
    const el = rows.current[id]
    if (!el) return
    live.current = { id, to: baseRef.current.indexOf(id), y0: e.clientY, top0: el.getBoundingClientRect().top, tx: 0, el, lastY: e.clientY }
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
        d.el.style.transition = 'transform .28s cubic-bezier(.25, 1.3, .45, 1)'
        d.el.style.transform = ''
        setTimeout(() => { if (d.el && !live.current) d.el.style.transition = '' }, 320)
      }
      setDrag(null)
      if (!ok || !d) return
      const b = baseRef.current
      const next = move(b, b.indexOf(d.id), d.to)
      if (next.some((x, i) => x !== b[i])) dropRef.current(next)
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
