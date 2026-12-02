import type { Figure, Project } from './state'
import { shotsOf } from './camera'
import { figAt } from './motion'

/** When each shot of the timeline starts and ends. */
export function shotTimes(p: Project): { t0: number; t1: number }[] {
  const g = shotsOf(p.keys)
  if (g.length < 2) return [{ t0: 0, t1: p.shot.duration }]
  return g.map((s, i) => ({ t0: i ? s[0].t : 0, t1: g[i + 1] ? g[i + 1][0].t : p.shot.duration }))
}

/**
 * One shot of an edit as a project of its own, starting at 0: its keys, and every figure where it is and
 * what is left of its walk at that moment. Its prompt and its video come out of the usual code.
 */
export function shotProject(p: Project, i: number): Project {
  const { t0, t1 } = shotTimes(p)[i]
  const dur = Math.max(0.5, t1 - t0)
  const keys = (shotsOf(p.keys)[i] || []).map((k) => ({ ...k, t: Math.max(0, k.t - t0), cut: false }))
  const figures: Figure[] = p.figures.map((f) => {
    if (!f.path) return { ...f }
    const a = figAt(f, t0)
    const b = figAt(f, t1)
    const moving = f.path.t1 > t0 + 0.05 && f.path.t0 < t1 - 0.05
    if (!moving) return { ...f, x: a.x, z: a.z, rot: a.rot, pose: a.pose, path: null }
    return { ...f, x: a.x, z: a.z, path: { x: b.x, z: b.z, t0: Math.max(0, f.path.t0 - t0), t1: Math.min(dur, f.path.t1 - t0) } }
  })
  return { v: 1, figures, props: p.props, keys, shot: { ...p.shot, duration: dur } }
}
