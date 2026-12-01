import type { Figure, Label, Project, Prop, PropKind } from './state'
import { FIG_COLORS, POSES, PROPS } from './state'
import { camAt } from './camera'
import { figAt, pathLength } from './motion'
import { applyCuts, applyPreset } from './presets'
import { shotTimes } from './shots'
import { preflight } from './check'
import { I } from './icons'
import { clamp, DEG, esc, gr } from './util'
import { tr } from './i18n'

/**
 * The simple interface for a phone: the camera's picture on top, a floor plan under it to set things up with a finger,
 * and three steps at the bottom (Σκηνή, Κάμερα, Πάρε το). Nothing here is a 3D editor: people are circles with a nose,
 * a walk is an arrow, a camera move is a card.
 */
export interface SimpleCtx {
  P: () => Project
  ui: { time: number; playing: boolean; sel: { kind: 'figure' | 'prop' | 'key'; id: string } | null; step: 1 | 2 | 3 }
  live: (fn: (p: Project) => void) => void
  end: () => void
  commit: (fn: (p: Project) => void) => void
  act: (a: string, v?: string) => unknown
  select: (s: { kind: 'figure' | 'prop'; id: string } | null) => void
  setTime: (t: number) => void
  toast: (t: string) => void
  redraw: () => void
}

/** The camera moves as cards: plain words, a small drawing, the preset behind each. */
const MOVES: { id: string; kind: 'move' | 'cuts'; gr: string; ico: string }[] = [
  { id: 'orbit180', kind: 'move', gr: 'Γύρω του', ico: 'orbit' },
  { id: 'dollyIn', kind: 'move', gr: 'Πλησιάζει', ico: 'in' },
  { id: 'dollyOut', kind: 'move', gr: 'Φεύγει πίσω', ico: 'out' },
  { id: 'follow', kind: 'move', gr: 'Ακολουθεί', ico: 'follow' },
  { id: 'tracking', kind: 'move', gr: 'Δίπλα του', ico: 'side' },
  { id: 'lockMed', kind: 'move', gr: 'Ακίνητη', ico: 'still' },
  { id: 'punch', kind: 'cuts', gr: 'Τρία πλάνα', ico: 'cuts' },
  { id: 'coverage', kind: 'cuts', gr: 'Διάλογος', ico: 'cuts' },
  { id: 'craneUp', kind: 'move', gr: 'Ανεβαίνει', ico: 'up' },
  { id: 'overhead', kind: 'move', gr: 'Από πάνω', ico: 'top' },
  { id: 'orbit360', kind: 'move', gr: 'Πλήρης κύκλος', ico: 'circle' },
  { id: 'pullReveal', kind: 'move', gr: 'Αποκάλυψη', ico: 'out' },
  { id: 'hero', kind: 'move', gr: 'Από χαμηλά', ico: 'low' },
  { id: 'ots', kind: 'move', gr: 'Στον ώμο', ico: 'ots' },
  { id: 'vertigo', kind: 'move', gr: 'Vertigo', ico: 'in' },
  { id: 'mv', kind: 'cuts', gr: 'Music video', ico: 'cuts' },
  { id: 'action', kind: 'cuts', gr: 'Δράση', ico: 'cuts' },
]
const s = (d: string) => `<svg width="44" height="28" viewBox="0 0 44 28" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
const dot = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="4" fill="currentColor" stroke="none"/>`
const ICO: Record<string, string> = {
  orbit: s(`${dot(22, 10)}<path d="M6 10a16 13 0 0 0 32 0"/><path d="m38 10-5 2m5-2 1 5"/>`),
  circle: s(`${dot(22, 14)}<ellipse cx="22" cy="14" rx="16" ry="10"/>`),
  in: s(`${dot(35, 14)}<path d="M5 14h20m-6-6 6 6-6 6"/>`),
  out: s(`${dot(9, 14)}<path d="M39 14H19m6-6-6 6 6 6" transform="rotate(180 29 14)"/>`),
  follow: s(`${dot(30, 14)}<path d="M4 14h14m-5-5 5 5-5 5"/><path d="M36 14h4"/>`),
  side: s(`${dot(14, 8)}<path d="M20 8h14m-5-4 5 4-5 4"/><path d="M8 21h20m-5-4 5 4-5 4"/>`),
  still: s(`${dot(32, 14)}<rect x="6" y="8" width="13" height="12" rx="2.5"/><path d="m19 12 5-3v10l-5-3"/>`),
  cuts: s(`<rect x="4" y="6" width="10" height="16" rx="2"/><rect x="17" y="6" width="10" height="16" rx="2"/><rect x="30" y="6" width="10" height="16" rx="2"/>`),
  up: s(`${dot(32, 20)}<path d="M12 24V6m-6 6 6-6 6 6"/>`),
  top: s(`${dot(22, 22)}<path d="M22 3v11m-5-5 5 5 5-5"/>`),
  low: s(`${dot(30, 8)}<path d="M6 23l14-9m-2 7 2-7-7-1"/>`),
  ots: s(`<circle cx="12" cy="17" r="7" fill="currentColor" stroke="none" opacity=".45"/>${dot(33, 11)}<path d="M20 15l7-2"/>`),
}

const FOOT: Record<PropKind, [number, number]> = { box: [0.6, 0.6], table: [1.4, 0.8], chair: [0.45, 0.45], door: [1.14, 0.3], wall: [4, 0.15], sofa: [1.9, 0.85], bed: [1.6, 2.05], bar: [2.4, 0.6], car: [1.8, 4.3], mic: [0.3, 0.3], tree: [1.2, 1.2], column: [0.6, 0.6] }

const keysSig = (p: Project) => p.keys.map((k) => `${k.t.toFixed(2)}:${k.pos.map((n) => n.toFixed(2)).join(',')}`).join('|')

/** The keys of the chosen card, turned, pushed and lifted by the three sliders and the camera handle. */
export function applyRecipe(p: Project): void {
  const r = p.shot.recipe
  if (!r) return
  const f = p.figures.find((x) => x.label === r.fig) || p.figures[0]
  if (!f) return
  r.fig = f.label
  if (r.kind === 'cuts') applyCuts(p, r.id, f)
  else applyPreset(p, r.id, f)
  const c = Math.cos(r.turn * DEG)
  const sn = Math.sin(r.turn * DEG)
  const top = r.id === 'overhead'
  for (const k of p.keys) {
    const a = figAt(f, k.t)
    const spin = (x: number, z: number, scale: number): [number, number] => {
      const dx = (x - a.x) * scale
      const dz = (z - a.z) * scale
      return [+(a.x + dx * c + dz * sn).toFixed(3), +(a.z - dx * sn + dz * c).toFixed(3)]
    }
    const [x, z] = spin(k.pos[0], k.pos[2], top ? 1 : r.dist)
    k.pos = [x, +clamp(k.pos[1] * (top ? r.dist : 1) + r.high, 0.15, 14).toFixed(3), z]
    if (!k.look) {
      const [tx, tz] = spin(k.target[0], k.target[2], 1)
      k.target = [tx, k.target[1], tz]
    }
  }
  r.sig = keysSig(p)
}
/** The card's recipe still describes the keys (nobody edited them elsewhere). */
export const recipeLive = (p: Project) => !!p.shot.recipe && p.shot.recipe.sig === keysSig(p)

export function setupSimple(c: SimpleCtx) {
  const $ = (id: string) => document.getElementById(id) as HTMLElement
  const plan = $('plan') as HTMLCanvasElement
  const card = $('scard')
  const steps = $('steps')
  $('sUndo').innerHTML = I.undo
  $('sMenu').innerHTML = I.sliders

  // ---------- the floor plan ----------
  let view = { s: 40, ox: 0, oz: 0, w: 1, h: 1 }
  let frozen = false
  const X = (x: number) => view.w / 2 + (x - view.ox) * view.s
  const Y = (z: number) => view.h / 2 + (z - view.oz) * view.s

  function fitView(p: Project) {
    const w = plan.clientWidth
    const h = plan.clientHeight
    const xs: number[] = []
    const zs: number[] = []
    const add = (x: number, z: number, r = 0.8) => {
      xs.push(x - r, x + r)
      zs.push(z - r, z + r)
    }
    for (const f of p.figures) {
      add(f.x, f.z)
      if (f.path) add(f.path.x, f.path.z)
    }
    for (const pr of p.props) add(pr.x, pr.z, Math.max(...FOOT[pr.kind]) / 2)
    for (let i = 0; i <= 16; i++) {
      const s = camAt(p, (p.shot.duration * i) / 16)
      add(s.pos.x, s.pos.z, 0.7)
    }
    if (!xs.length) add(0, 0, 3)
    const minX = Math.min(...xs)
    const maxX = Math.max(...xs)
    const minZ = Math.min(...zs)
    const maxZ = Math.max(...zs)
    const sc = clamp(Math.min((w - 24) / (maxX - minX), (h - 24) / (maxZ - minZ)), 9, 62)
    view = { s: sc, ox: (minX + maxX) / 2, oz: (minZ + maxZ) / 2, w, h }
  }

  function draw() {
    const p = c.P()
    const w = plan.clientWidth
    const h = plan.clientHeight
    if (!w || !h) return
    const dpr = Math.min(2, devicePixelRatio)
    if (plan.width !== Math.round(w * dpr) || plan.height !== Math.round(h * dpr)) {
      plan.width = Math.round(w * dpr)
      plan.height = Math.round(h * dpr)
    }
    if (!frozen) fitView(p)
    const g = plan.getContext('2d') as CanvasRenderingContext2D
    g.setTransform(dpr, 0, 0, dpr, 0, 0)
    g.clearRect(0, 0, w, h)
    // a line every metre
    g.strokeStyle = 'rgba(255,255,255,0.055)'
    g.lineWidth = 1
    g.beginPath()
    for (let x = Math.floor(view.ox - w / view.s); x <= view.ox + w / view.s; x++) {
      g.moveTo(X(x), 0)
      g.lineTo(X(x), h)
    }
    for (let z = Math.floor(view.oz - h / view.s); z <= view.oz + h / view.s; z++) {
      g.moveTo(0, Y(z))
      g.lineTo(w, Y(z))
    }
    g.stroke()

    // props: their footprint and their name
    g.font = '600 10px system-ui, sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    for (const pr of p.props) {
      const [fw, fd] = FOOT[pr.kind]
      g.save()
      g.translate(X(pr.x), Y(pr.z))
      g.rotate(-pr.rot * DEG)
      const sel = c.ui.sel?.id === pr.id
      g.fillStyle = sel ? '#8a8d92' : '#4d5054'
      const pw = Math.max(8, fw * view.s)
      const pd = Math.max(5, fd * view.s)
      g.beginPath()
      g.roundRect(-pw / 2, -pd / 2, pw, pd, 3)
      g.fill()
      g.restore()
      if (pr.kind !== 'wall' && view.s > 22) {
        g.fillStyle = '#c9c7c0'
        g.fillText(tr(PROPS.find((x) => x.id === pr.kind)?.gr || ''), X(pr.x), Y(pr.z))
      }
    }

    // the camera's way through the shot(s), and the camera itself
    const camOn = c.ui.step !== 1
    g.lineWidth = 3
    g.strokeStyle = camOn ? '#e8a23a' : 'rgba(232,162,58,0.3)'
    g.fillStyle = g.strokeStyle
    for (const sh of shotTimes(p)) {
      const end = sh.t1 - (sh.t1 < p.shot.duration ? 0.02 : 0)
      let last = camAt(p, sh.t0).pos
      let moved = 0
      g.beginPath()
      g.moveTo(X(last.x), Y(last.z))
      for (let i = 1; i <= 24; i++) {
        const q = camAt(p, sh.t0 + ((end - sh.t0) * i) / 24).pos
        moved += Math.hypot(q.x - last.x, q.z - last.z)
        g.lineTo(X(q.x), Y(q.z))
        last = q
      }
      g.stroke()
      if (moved > 0.4) {
        const a = camAt(p, end - (end - sh.t0) / 24).pos
        const ang = Math.atan2(Y(last.z) - Y(a.z), X(last.x) - X(a.x))
        g.save()
        g.translate(X(last.x), Y(last.z))
        g.rotate(ang)
        g.beginPath()
        g.moveTo(7, 0)
        g.lineTo(-6, -6)
        g.lineTo(-6, 6)
        g.fill()
        g.restore()
      }
    }
    const cam = camAt(p, c.ui.time)
    g.save()
    g.translate(X(cam.pos.x), Y(cam.pos.z))
    g.rotate(Math.atan2(cam.target.z - cam.pos.z, cam.target.x - cam.pos.x))
    g.globalAlpha = camOn ? 1 : 0.4
    g.fillStyle = '#fff'
    g.beginPath()
    g.roundRect(-13, -9, 19, 18, 4)
    g.fill()
    g.beginPath()
    g.moveTo(6, -4)
    g.lineTo(15, -9)
    g.lineTo(15, 9)
    g.lineTo(6, 4)
    g.fill()
    g.restore()

    // people: a circle with a nose; their walk is a dashed arrow with a handle to drag
    for (const f of p.figures) {
      const st = figAt(f, c.ui.time)
      const col = FIG_COLORS[f.label]
      if (f.path) {
        g.strokeStyle = col
        g.lineWidth = 3
        g.setLineDash([6, 6])
        g.beginPath()
        g.moveTo(X(f.x), Y(f.z))
        g.lineTo(X(f.path.x), Y(f.path.z))
        g.stroke()
        g.setLineDash([])
        g.fillStyle = col
        g.beginPath()
        g.arc(X(f.path.x), Y(f.path.z), 9, 0, Math.PI * 2)
        g.fill()
        g.fillStyle = '#111'
        g.beginPath()
        g.arc(X(f.path.x), Y(f.path.z), 3.5, 0, Math.PI * 2)
        g.fill()
      }
      const r = 19
      g.save()
      g.translate(X(st.x), Y(st.z))
      g.rotate(-st.rot * DEG)
      g.fillStyle = col
      g.beginPath()
      g.moveTo(-8, r - 4)
      g.lineTo(0, r + 9)
      g.lineTo(8, r - 4)
      g.fill()
      g.restore()
      g.fillStyle = col
      g.beginPath()
      g.arc(X(st.x), Y(st.z), r, 0, Math.PI * 2)
      g.fill()
      if (c.ui.sel?.id === f.id) {
        g.strokeStyle = '#fff'
        g.lineWidth = 3
        g.stroke()
      }
      g.fillStyle = '#111'
      g.font = '700 16px system-ui, sans-serif'
      g.fillText(f.label, X(st.x), Y(st.z) + 1)
      g.font = '600 10px system-ui, sans-serif'
    }
  }

  // ---------- fingers on the plan ----------
  type Grab = { kind: 'figure' | 'prop' | 'dest' | 'cam'; id: string; wx: number; wz: number; ox: number; oz: number; moved: boolean; r0?: { turn: number; dist: number; ang: number; len: number } }
  let grab: Grab | null = null
  const world = (e: PointerEvent) => {
    const r = plan.getBoundingClientRect()
    return { x: view.ox + (e.clientX - r.left - view.w / 2) / view.s, z: view.oz + (e.clientY - r.top - view.h / 2) / view.s, px: e.clientX - r.left, py: e.clientY - r.top }
  }
  /** Any edit of the scene keeps the chosen camera card on its figure. */
  const edit = (fn: (p: Project) => void) =>
    c.live((p) => {
      const keep = recipeLive(p)
      fn(p)
      if (keep) applyRecipe(p)
    })
  plan.addEventListener('pointerdown', (e) => {
    const p = c.P()
    const m = world(e)
    const near = (x: number, z: number, px: number) => Math.hypot(X(x) - m.px, Y(z) - m.py) < px
    let g: Grab | null = null
    if (c.ui.step === 2 && recipeLive(p)) {
      const s0 = camAt(p, 0).pos
      const f = p.figures.find((x) => x.label === p.shot.recipe!.fig)
      if (f && near(s0.x, s0.z, 30)) {
        const r = p.shot.recipe!
        g = { kind: 'cam', id: f.id, wx: m.x, wz: m.z, ox: f.x, oz: f.z, moved: false, r0: { turn: r.turn, dist: r.dist, ang: Math.atan2(m.x - f.x, m.z - f.z), len: Math.hypot(m.x - f.x, m.z - f.z) || 1 } }
      }
    }
    if (!g && c.ui.step === 1) {
      for (const f of p.figures) if (f.path && near(f.path.x, f.path.z, 24)) g = { kind: 'dest', id: f.id, wx: m.x, wz: m.z, ox: f.path.x, oz: f.path.z, moved: false }
      if (!g) for (const f of p.figures) {
        const st = figAt(f, c.ui.time)
        if (near(st.x, st.z, 28)) g = { kind: 'figure', id: f.id, wx: m.x, wz: m.z, ox: f.x, oz: f.z, moved: false }
      }
      if (!g) for (const pr of p.props) if (near(pr.x, pr.z, Math.max(22, (Math.max(...FOOT[pr.kind]) * view.s) / 2))) g = { kind: 'prop', id: pr.id, wx: m.x, wz: m.z, ox: pr.x, oz: pr.z, moved: false }
    }
    grab = g
    if (g) {
      frozen = true
      plan.setPointerCapture(e.pointerId)
      if (g.kind === 'figure' || g.kind === 'dest') c.select({ kind: 'figure', id: g.id })
      else if (g.kind === 'prop') c.select({ kind: 'prop', id: g.id })
    } else if (c.ui.sel) c.select(null)
  })
  plan.addEventListener('pointermove', (e) => {
    if (!grab) return
    const m = world(e)
    const g = grab
    if (!g.moved && Math.hypot(m.x - g.wx, m.z - g.wz) * view.s < 5) return
    g.moved = true
    if (g.kind === 'cam' && g.r0) {
      const r0 = g.r0
      c.live((p) => {
        const r = p.shot.recipe
        if (!r) return
        r.turn = Math.round(r0.turn + (Math.atan2(m.x - g.ox, m.z - g.oz) - r0.ang) / DEG)
        r.dist = clamp(r0.dist * (Math.hypot(m.x - g.ox, m.z - g.oz) / r0.len), 0.4, 2.2)
        applyRecipe(p)
      })
      return
    }
    const x = +clamp(g.ox + m.x - g.wx, -18, 18).toFixed(2)
    const z = +clamp(g.oz + m.z - g.wz, -18, 18).toFixed(2)
    edit((p) => {
      const f = g.kind === 'prop' ? null : p.figures.find((f) => f.id === g.id)
      const o = g.kind === 'prop' ? p.props.find((x) => x.id === g.id) : g.kind === 'dest' ? f?.path : f
      if (!o) return
      o.x = x
      o.z = z
    })
  })
  const up = () => {
    if (grab?.moved) c.end()
    grab = null
    frozen = false
    c.redraw()
  }
  plan.addEventListener('pointerup', up)
  plan.addEventListener('pointercancel', up)

  // the thin bar under the picture: drag to scrub
  const bar = $('sBar')
  const scrub = (e: PointerEvent) => {
    const r = bar.getBoundingClientRect()
    c.ui.playing = false
    c.setTime(clamp((e.clientX - r.left) / r.width, 0, 1) * c.P().shot.duration)
    render()
  }
  bar.addEventListener('pointerdown', (e) => {
    bar.setPointerCapture(e.pointerId)
    scrub(e)
  })
  bar.addEventListener('pointermove', (e) => {
    if (bar.hasPointerCapture(e.pointerId)) scrub(e)
  })

  // ---------- the card under the plan ----------
  const chips = (a: string, items: { v: string; t: string }[], cur: string) =>
    `<div class="chips">${items.map((i) => `<button class="chip${i.v === cur ? ' on' : ''}" data-s="${a}" data-v="${i.v}">${esc(i.t)}</button>`).join('')}</div>`

  function render() {
    const p = c.P()
    const st = c.ui.step
    steps.innerHTML = [['Σκηνή', 1], ['Κάμερα', 2], ['Πάρε το', 3]].map(([t, n]) => `<button class="st${st === n ? ' on' : (n as number) < st ? ' done' : ''}" data-s="step" data-v="${n}"><i>${(n as number) < st ? '✓' : n}</i>${t}</button>`).join('')
    $('sTag').textContent = st === 3 ? 'ΑΥΤΟ ΘΑ ΑΝΕΒΑΣΕΙΣ' : 'ΑΥΤΟ ΒΛΕΠΕΙ Η ΚΑΜΕΡΑ'
    $('sPlay').innerHTML = c.ui.playing ? I.pause : I.play
    ;($('sBar').firstElementChild as HTMLElement).style.width = `${(c.ui.time / p.shot.duration) * 100}%`
    const sel = c.ui.sel
    let h = ''
    let hint = ''
    if (st === 1) {
      const f = sel?.kind === 'figure' ? p.figures.find((x) => x.id === sel.id) : null
      const pr = sel?.kind === 'prop' ? p.props.find((x) => x.id === sel.id) : null
      hint = f ? `Ο ${f.label}: σύρε τον, ή άλλαξέ τον από κάτω` : pr ? 'Σύρε το αντικείμενο όπου θες' : p.figures.length ? 'Σύρε τους με το δάχτυλο. Πάτα κάποιον για να τον αλλάξεις.' : 'Άδεια σκηνή. Βάλε έναν άνθρωπο.'
      if (f) {
        h =
          `<div class="shead"><span class="dot" style="background:${FIG_COLORS[f.label]}"></span><b>Άνθρωπος ${f.label}${f.name ? ` · ${esc(f.name)}` : ''}</b><button class="ico sm" data-s="desel">${I.close}</button></div>` +
          chips('pose', POSES.filter((x) => x.id !== 'walk' && x.id !== 'run').map((x) => ({ v: x.id, t: x.gr })), f.path ? '' : f.pose) +
          `<div class="srow"><button class="ico" data-s="turn" data-v="-45">${I.rotL}</button><span>Γύρνα τον</span><button class="ico" data-s="turn" data-v="45">${I.rotR}</button><div class="grow"></div>${chips('hold', [{ v: '', t: 'Άδεια χέρια' }, { v: 'mic', t: 'Μικρόφωνο' }, { v: 'guitar', t: 'Κιθάρα' }], f.hold || '')}</div>` +
          (f.path
            ? `<div class="srow"><b class="lbl">Περπατάει ${gr(pathLength(f), 1)} m</b>${chips('gait', [{ v: 'walk', t: 'Περπάτημα' }, { v: 'run', t: 'Τρέξιμο' }], f.pose === 'run' ? 'run' : 'walk')}<div class="grow"></div><button class="chip" data-s="nowalk">Να μείνει</button></div>`
            : `<button class="pill wide" data-s="walk">${I.walk}<span>Να περπατήσει: βγαίνει βέλος που το σέρνεις</span></button>`) +
          `<div class="srow"><div class="grow"></div><button class="pill danger" data-s="del">${I.trash}<span>Σβήσε τον</span></button></div>`
      } else if (pr) {
        h = `<div class="shead"><b>${PROPS.find((x) => x.id === pr.kind)?.gr}</b><button class="ico sm" data-s="desel">${I.close}</button></div><div class="srow"><button class="ico" data-s="turn" data-v="-45">${I.rotL}</button><span>Γύρνα το</span><button class="ico" data-s="turn" data-v="45">${I.rotR}</button><div class="grow"></div><button class="pill danger" data-s="del">${I.trash}<span>Σβήσε το</span></button></div>`
      } else {
        h =
          `<div class="sgrid"><button class="pill" data-s="addfig"${p.figures.length >= 4 ? ' disabled' : ''}>${I.person}<span>Άνθρωπος</span></button><button class="pill" data-s="addprop">${I.cube}<span>Αντικείμενο</span></button>` +
          `<button class="pill" data-s="scenes">${I.wand}<span>Έτοιμη σκηνή</span></button><button class="pill ai" data-s="ai">${I.spark}<span>Πες το με λόγια</span></button></div>` +
          `<button class="pill main wide" data-s="step" data-v="2"><span>Έτοιμη η σκηνή, πάμε στην κάμερα</span></button>`
      }
    } else if (st === 2) {
      const r = recipeLive(p) ? p.shot.recipe! : null
      const f = p.figures.find((x) => x.label === r?.fig)
      hint = !p.figures.length ? 'Βάλε πρώτα έναν άνθρωπο στο βήμα Σκηνή' : r ? `Η κάμερα και ο δρόμος της. Σύρε την κάμερα για να αλλάξεις πλευρά.` : 'Διάλεξε τι κάνει η κάμερα'
      h =
        `<div class="moves">${MOVES.map((m) => `<button class="mv${r && r.id === m.id ? ' on' : ''}" data-s="move" data-v="${m.id}">${ICO[m.ico]}${m.gr}</button>`).join('')}<button class="mv" data-s="live">${I.phone}Με το χέρι</button><button class="mv" data-s="allmoves">${I.wand}Όλες</button></div>` +
        (p.figures.length > 1 ? `<div class="srow"><b class="lbl">Πάνω σε</b>${chips('fig', p.figures.map((x) => ({ v: x.label, t: x.name ? `${x.label} · ${x.name}` : `Άνθρωπος ${x.label}` })), f?.label || '')}</div>` : '') +
        (r
          ? `<label class="sl">Μακριά<input type="range" min="0" max="100" value="${Math.round(((1.9 - r.dist) / 1.5) * 100)}" data-s="dist">Κοντά</label>` +
            `<label class="sl">Χαμηλά<input type="range" min="0" max="100" value="${Math.round(((r.high + 1.2) / 3.7) * 100)}" data-s="high">Ψηλά</label>`
          : `<p class="hint">${p.keys.length ? 'Αυτή η κίνηση ήρθε έτοιμη (από σκηνή, με το χέρι ή από το Πλήρες). Πάτα μια κάρτα αν θες άλλη.' : ''}</p>`) +
        `<label class="sl">Αργά<input type="range" min="0" max="100" value="${Math.round(((15 - p.shot.duration) / 11) * 100)}" data-s="speed">Γρήγορα <em id="sDur">${gr(p.shot.duration, 0)} s</em></label>`
    } else {
      const warn = preflight(p)
      hint = ''
      const ok = (t: string) => `<div class="tick"><i>✓</i>${t}</div>`
      h =
        `<div class="ticks">${warn.length ? warn.slice(0, 3).map((w) => `<div class="tick w"><i>!</i>${esc(w)}</div>`).join('') : ok('Η κίνηση διαβάζεται καθαρά') + ok(`${gr(p.shot.duration, 0)} δευτερόλεπτα, μέσα στα όρια`)}</div>` +
        `<button class="pill main wide xl" data-s="copy">${I.copy}<span>Αντιγραφή prompt</span></button>` +
        `<button class="pill wide xl" data-s="video">${I.film}<span>Βίντεο για το Seedance</span></button>` +
        `<div class="srow more"><button class="chip" data-s="prompt">Δες το κείμενο</button><button class="chip" data-s="export">Καρέ, storyboard, ανά πλάνο</button><button class="chip" data-s="link">Link</button></div>`
    }
    // while a finger is on a slider the card must not be rebuilt under it
    if (!(document.activeElement instanceof HTMLInputElement && card.contains(document.activeElement) && sliding)) {
      // the strip of cards stays where the thumb left it
      const left = card.querySelector('.moves')?.scrollLeft || 0
      card.innerHTML = h
      const strip = card.querySelector('.moves')
      if (strip) strip.scrollLeft = left
    }
    card.className = `step${st}`
    $('planHint').textContent = hint
    $('planWrap').style.display = st === 3 ? 'none' : ''
    draw()
  }

  let sliding = false
  card.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement
    const k = el.dataset.s
    if (!k) return
    sliding = true
    const v = Number(el.value) / 100
    c.live((p) => {
      const r = p.shot.recipe
      if (k === 'speed') {
        const d = Math.round((15 - v * 11) * 2) / 2
        const f = d / p.shot.duration
        p.shot.duration = d
        if (recipeLive(p) || r?.sig === '') applyRecipe(p)
        else for (const key of p.keys) key.t = Math.round(key.t * f * p.shot.fps) / p.shot.fps
        for (const g of p.figures) if (g.path && !(r && recipeLive(p))) {
          g.path.t0 = Math.round(g.path.t0 * f * 4) / 4
          g.path.t1 = Math.round(g.path.t1 * f * 4) / 4
        }
        const lab = document.getElementById('sDur')
        if (lab) lab.textContent = `${gr(d, 0)} s`
        return
      }
      if (!r) return
      if (k === 'dist') r.dist = +(1.9 - v * 1.5).toFixed(2)
      if (k === 'high') r.high = +(-1.2 + v * 3.7).toFixed(2)
      applyRecipe(p)
    })
  })
  card.addEventListener('change', () => {
    sliding = false
    c.end()
  })

  const pick = (kind: 'move' | 'cuts', id: string, fig?: Label) => {
    const p = c.P()
    if (!p.figures.length) return c.toast('Βάλε πρώτα έναν άνθρωπο στο βήμα Σκηνή')
    const old = p.shot.recipe
    c.commit((x) => {
      x.shot.recipe = { kind, id, fig: fig || old?.fig || x.figures[0].label, dist: 1, high: 0, turn: 0, sig: '' }
      applyRecipe(x)
    })
    c.ui.playing = true
    c.setTime(0)
  }

  const on = (e: Event) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-s]')
    if (!b || b instanceof HTMLInputElement || (b as HTMLButtonElement).disabled) return
    const a = b.dataset.s as string
    const v = b.dataset.v || ''
    const p = c.P()
    const sel = c.ui.sel
    const fig = (fn: (f: Figure, x: Project) => void) => {
      c.commit((x) => {
        const keep = recipeLive(x)
        const f = x.figures.find((f) => f.id === sel?.id)
        if (f) fn(f, x)
        if (keep) applyRecipe(x)
      })
    }
    switch (a) {
      case 'step':
        c.ui.step = Number(v) as 1 | 2 | 3
        if (c.ui.step !== 1) c.ui.sel = null
        if (c.ui.step === 2 && p.figures.length && !p.keys.length) return pick('move', 'orbit180')
        if (c.ui.step !== 1) c.ui.playing = true
        return c.redraw()
      case 'desel':
        return c.select(null)
      case 'addfig':
        return c.act('add-fig')
      case 'addprop':
        return c.act('add-prop')
      case 'scenes':
        return c.act('ready-tab', 'scenes')
      case 'ai':
        return c.act('ai')
      case 'pose':
        return fig((f) => {
          f.pose = v as Figure['pose']
          f.path = null
        })
      case 'hold':
        return fig((f) => (f.hold = (v || null) as Figure['hold']))
      case 'gait':
        return fig((f) => (f.pose = v as Figure['pose']))
      case 'turn':
        if (sel?.kind === 'prop') return c.commit((x) => {
          const o = x.props.find((o) => o.id === sel.id) as Prop | undefined
          if (o) o.rot += Number(v)
        })
        return fig((f) => (f.rot += Number(v)))
      case 'walk':
        return fig((f, x) => {
          const r = f.rot * DEG
          f.path = { x: +(f.x + Math.sin(r) * 3).toFixed(2), z: +(f.z + Math.cos(r) * 3).toFixed(2), t0: 0, t1: Math.min(x.shot.duration, 4) }
          f.pose = 'walk'
        })
      case 'nowalk':
        return fig((f) => {
          f.path = null
          f.pose = 'stand'
        })
      case 'del':
        return c.act('del')
      case 'move': {
        const m = MOVES.find((x) => x.id === v)
        return m && pick(m.kind, m.id)
      }
      case 'fig': {
        const r = p.shot.recipe
        return r && recipeLive(p) ? pick(r.kind, r.id, v as Label) : pick('move', 'orbit180', v as Label)
      }
      case 'live':
        return c.act('live')
      case 'allmoves':
        return c.act('ready-tab', 'moves')
      case 'copy':
        return c.act('copy-short')
      case 'video':
        return c.act('ex-video')
      case 'prompt':
        return c.act('prompt')
      case 'export':
        return c.act('export')
      case 'link':
        return c.act('share')
    }
  }
  card.addEventListener('click', on)
  steps.addEventListener('click', on)

  /** Where a point of the floor is on the screen (for tests and screen recordings). */
  const toScreen = (x: number, z: number) => {
    const r = plan.getBoundingClientRect()
    return { x: r.left + X(x), y: r.top + Y(z) }
  }
  return { render, draw, toScreen }
}
