import * as THREE from 'three'
import type { Project } from './state'
import { camAt } from './camera'
import { figAt, POSE_HEIGHT } from './motion'
import { shotTimes } from './shots'
import { DEG, gr } from './util'

/**
 * What tends to spoil an AI video generation, looked for before it is spent:
 * camera and character both moving, moves too fast to follow, shots too short, cuts that jump, a camera inside things.
 */
export function preflight(p: Project): string[] {
  const out: string[] = []
  const shots = shotTimes(p)
  const multi = shots.length > 1
  const name = (i: number) => (multi ? `Πλάνο ${i + 1}: ` : '')
  if (p.shot.duration > 15) out.push(`Διάρκεια ${gr(p.shot.duration, 0)} s. Τα περισσότερα μοντέλα βγάζουν έως 10 με 15 s ανά generation: σκέψου να το σπάσεις σε πλάνα.`)

  const ends: { dir: THREE.Vector3; dist: number }[][] = []
  shots.forEach((s, i) => {
    const len = s.t1 - s.t0
    if (multi && len < 1.5) out.push(`${name(i)}κρατάει ${gr(len, 1)} s. Κάτω από 1,5 s το μοντέλο δεν προλαβαίνει να το στήσει.`)
    const n = Math.max(8, Math.round(len * 12))
    const stop = s.t1 - (i < shots.length - 1 ? 0.01 : 0)
    let path = 0
    let turn = 0
    let maxLin = 0
    let maxAng = 0
    let inside = ''
    let prev = camAt(p, s.t0)
    for (let j = 1; j <= n; j++) {
      const t = s.t0 + ((stop - s.t0) * j) / n
      const c = camAt(p, t)
      const dt = (stop - s.t0) / n
      const d = c.pos.distanceTo(prev.pos)
      const a = c.target.clone().sub(c.pos).angleTo(prev.target.clone().sub(prev.pos)) / DEG
      path += d
      turn += a
      maxLin = Math.max(maxLin, d / dt)
      maxAng = Math.max(maxAng, a / dt)
      // inside a figure, or through a wall or a solid prop
      for (const f of p.figures) {
        const st = figAt(f, t)
        if (Math.hypot(c.pos.x - st.x, c.pos.z - st.z) < 0.28 && c.pos.y < f.height * POSE_HEIGHT[st.pose]) inside = `τη φιγούρα ${f.label}`
      }
      for (const pr of p.props) {
        if (pr.kind === 'wall' && c.pos.y < 2.6) {
          const r = pr.rot * DEG
          const ax = pr.x - Math.cos(r) * 2
          const az = pr.z + Math.sin(r) * 2
          const bx = pr.x + Math.cos(r) * 2
          const bz = pr.z - Math.sin(r) * 2
          const cr = (x1: number, z1: number, x2: number, z2: number) => x1 * z2 - z1 * x2
          const den = cr(c.pos.x - prev.pos.x, c.pos.z - prev.pos.z, bx - ax, bz - az)
          if (Math.abs(den) > 1e-6) {
            const u = cr(ax - prev.pos.x, az - prev.pos.z, bx - ax, bz - az) / den
            const v = cr(ax - prev.pos.x, az - prev.pos.z, c.pos.x - prev.pos.x, c.pos.z - prev.pos.z) / den
            if (u >= 0 && u <= 1 && v >= 0 && v <= 1) inside = 'έναν τοίχο'
          }
        } else if (['box', 'bar', 'car', 'column', 'bed', 'sofa'].includes(pr.kind)) {
          const reach = pr.kind === 'car' ? 0.9 : pr.kind === 'column' ? 0.28 : 0.3
          const top = pr.kind === 'column' ? 3.2 : pr.kind === 'car' ? 1.5 : pr.kind === 'bar' ? 1.05 : 0.6
          if (Math.hypot(c.pos.x - pr.x, c.pos.z - pr.z) < reach && c.pos.y < top) inside = 'ένα αντικείμενο'
        }
      }
      prev = c
    }
    if (inside) out.push(`${name(i)}η κάμερα περνάει μέσα από ${inside}.`)
    const whip = maxAng > 110 && len < 1
    if (maxLin > 3.5) out.push(`${name(i)}η κάμερα τρέχει ως ${gr(maxLin, 1)} m/s. Πάνω από 3,5 m/s συνήθως βγαίνει θολό ή το αγνοεί.`)
    if (maxAng > 90 && !whip) out.push(`${name(i)}η κάμερα γυρνάει ως ${Math.round(maxAng)}° το δευτερόλεπτο. Αν δεν είναι whip pan, δώσ' του περισσότερο χρόνο.`)
    const camMoves = path > 0.6 || turn > 25
    const who = p.figures.filter((f) => f.path && f.path.t1 > s.t0 + 0.2 && f.path.t0 < s.t1 - 0.2).map((f) => f.label)
    if (camMoves && who.length) {
      // a camera that travels with the walker (tracking) is one move, not two
      const f = p.figures.find((x) => x.label === who[0])!
      const a = figAt(f, s.t0)
      const b = figAt(f, stop)
      const fig = new THREE.Vector3(b.x - a.x, 0, b.z - a.z)
      const cam = camAt(p, stop).pos.sub(camAt(p, s.t0).pos).setY(0)
      if (cam.clone().sub(fig).length() > 0.4 * fig.length() + 0.4)
        out.push(`${name(i)}κινείται και η κάμερα και ${who.length > 1 ? 'οι' : 'το'} ${who.join(', ')}, ο καθένας αλλιώς. Οι οδηγοί του Seedance προτείνουν μία κίνηση ανά clip.`)
    }
    const st = camAt(p, s.t0)
    const en = camAt(p, stop)
    ends.push([st, en].map((c) => ({ dir: c.target.clone().sub(c.pos).setY(0).normalize(), dist: c.pos.distanceTo(c.target) / c.lens })))
  })
  for (let i = 1; i < ends.length; i++) {
    const a = ends[i - 1][1]
    const b = ends[i][0]
    const ang = a.dir.angleTo(b.dir) / DEG
    const size = Math.abs(Math.log(a.dist / b.dist))
    if (ang < 25 && size < 0.35) out.push(`Cut ${i} προς ${i + 1}: σχεδόν ίδια γωνία και ίδιο μέγεθος. Θα φανεί σαν πήδημα· άλλαξε γωνία πάνω από 30° ή μέγεθος.`)
  }
  return out
}
