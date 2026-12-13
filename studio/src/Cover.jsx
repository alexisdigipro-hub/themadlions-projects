// Frame a project's cover (Alex, 14 Dec 2026: "when you put the photo, move, scale, reframe").
// A square window over the whole picture: drag to move it, pinch, the wheel or the slider to scale, double click
// (or Reset) to fit it again. The picture itself (made smaller) is kept with the project with its framing, so the
// pencil on the cover can reframe it later without choosing it again.
import { useEffect, useRef, useState } from 'react'
import { Button, Modal } from './ui.jsx'

const ZMAX = 5
const OUT = 640 // the cover's side, as before

// the chosen file, made at most 1600px on its long side (kept so it can be reframed)
export const loadSource = (file) => new Promise((res, rej) => {
  const img = new Image()
  img.onload = () => {
    const k = Math.min(1, 1600 / Math.max(img.naturalWidth, img.naturalHeight))
    const c = document.createElement('canvas')
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k)
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    URL.revokeObjectURL(img.src)
    res(c.toDataURL('image/jpeg', 0.85))
  }
  img.onerror = rej
  img.src = URL.createObjectURL(file)
})

const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src })

// keep the picture covering the square: x, y are the centre's offset as a share of the picture's shown size
const clamp = (f, w, h, F) => {
  const base = F / Math.min(w, h), z = Math.min(ZMAX, Math.max(1, f.z))
  const dw = w * base * z, dh = h * base * z
  const mx = (dw - F) / 2 / dw, my = (dh - F) / 2 / dh
  return { z, x: Math.max(-mx, Math.min(mx, f.x)), y: Math.max(-my, Math.min(my, f.y)) }
}

// the square the frame shows, drawn at OUT x OUT
export const renderCover = async (src, f) => {
  const img = await loadImg(src)
  const w = img.naturalWidth, h = img.naturalHeight
  const s = Math.min(w, h) / f.z
  const cx = w / 2 - f.x * w, cy = h / 2 - f.y * h
  const c = document.createElement('canvas')
  c.width = c.height = OUT
  const g = c.getContext('2d')
  g.imageSmoothingQuality = 'high'
  g.drawImage(img, cx - s / 2, cy - s / 2, s, s, 0, 0, OUT, OUT)
  return c.toDataURL('image/jpeg', 0.86)
}

export function CoverFramer({ src, frame, onDone, onClose }) {
  const box = useRef(null)
  const [nat, setNat] = useState(null)
  const [F, setF] = useState(360)
  const [f, setFr] = useState(frame || { x: 0, y: 0, z: 1 })
  const [busy, setBusy] = useState(false)
  const st = useRef({ f, nat, F })
  st.current = { f, nat, F }

  useEffect(() => { loadImg(src).then((i) => setNat({ w: i.naturalWidth, h: i.naturalHeight })) }, [src])
  useEffect(() => {
    const el = box.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => setF(el.clientWidth || 360))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const put = (next) => { const { nat: n, F: s } = st.current; if (n) setFr(clamp(next, n.w, n.h, s)) }

  // zoom keeping the point under the finger (px, py from the frame's centre) where it is
  const zoomAt = (z2, px = 0, py = 0) => {
    const { f: c, nat: n, F: s } = st.current
    if (!n) return
    const base = s / Math.min(n.w, n.h)
    const z = Math.min(ZMAX, Math.max(1, z2))
    const d1 = n.w * base * c.z, e1 = n.h * base * c.z, d2 = n.w * base * z, e2 = n.h * base * z
    // the image point under (px, py): u = (px - x*d1) / d1, kept the same after the zoom
    const x = (px - (px - c.x * d1) / d1 * d2) / d2
    const y = (py - (py - c.y * e1) / e1 * e2) / e2
    put({ z, x, y })
  }

  // drag with one finger or the mouse, pinch with two
  useEffect(() => {
    const el = box.current
    if (!el) return
    const pts = new Map()
    let last = null
    const rel = (e) => { const r = el.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2] }
    const snap = () => {
      const a = [...pts.values()]
      if (a.length >= 2) return { mid: [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2], dist: Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) }
      return a.length ? { mid: a[0], dist: 0 } : null
    }
    const down = (e) => { el.setPointerCapture?.(e.pointerId); pts.set(e.pointerId, rel(e)); last = snap(); el.classList.add('on') }
    const move = (e) => {
      if (!pts.has(e.pointerId)) return
      pts.set(e.pointerId, rel(e))
      const now = snap()
      if (!now || !last) { last = now; return }
      const { f: c, nat: n, F: s } = st.current
      if (!n) return
      if (now.dist && last.dist) zoomAt(c.z * (now.dist / last.dist), now.mid[0], now.mid[1])
      const { f: c2 } = st.current
      const base = s / Math.min(n.w, n.h)
      const dw = n.w * base * c2.z, dh = n.h * base * c2.z
      put({ ...st.current.f, x: st.current.f.x + (now.mid[0] - last.mid[0]) / dw, y: st.current.f.y + (now.mid[1] - last.mid[1]) / dh })
      last = now
    }
    const up = (e) => { pts.delete(e.pointerId); last = snap(); if (!pts.size) el.classList.remove('on') }
    const wheel = (e) => { e.preventDefault(); const [px, py] = rel(e); zoomAt(st.current.f.z * Math.exp(-e.deltaY * 0.0022), px, py) }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => { el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); el.removeEventListener('wheel', wheel) }
  }, [])

  // keep the framing inside once the picture's size and the frame's size are known
  useEffect(() => { if (nat) put(st.current.f) }, [nat, F])

  const base = nat ? F / Math.min(nat.w, nat.h) : 1
  const dw = nat ? nat.w * base * f.z : F, dh = nat ? nat.h * base * f.z : F
  const style = { width: dw, height: dh, transform: `translate(-50%, -50%) translate(${f.x * dw}px, ${f.y * dh}px)` }
  const pct = (f.z - 1) / (ZMAX - 1)

  const done = async () => { setBusy(true); try { onDone(await renderCover(src, f), f) } finally { setBusy(false) } }

  return (
    <Modal open title="Frame the cover" onClose={onClose} className="rs-framer-modal"
      footer={<>
        <Button onClick={() => put({ x: 0, y: 0, z: 1 })}>Reset</Button>
        <span style={{ flex: 1 }} />
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="primary" disabled={!nat || busy} onClick={done}>Use this frame</Button>
      </>}>
      <div className="rs-framer">
        <div ref={box} className="rs-framer-box" data-no-swipe onDoubleClick={() => put({ x: 0, y: 0, z: 1 })}>
          {nat && <img src={src} alt="" draggable={false} style={style} />}
          <span className="rs-framer-grid" aria-hidden="true" />
        </div>
        <div className="rs-framer-zoom" data-no-swipe>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3" /></svg>
          <input type="range" className="ptile-zoom" min="1" max={ZMAX} step="0.01" value={f.z} aria-label="Scale" style={{ '--p': `${pct * 100}%` }}
            onChange={(e) => zoomAt(Number(e.target.value))} />
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="4" /></svg>
        </div>
        <p className="rs-framer-hint">Drag to move · pinch, scroll or slide to scale · double click to fit</p>
      </div>
    </Modal>
  )
}
