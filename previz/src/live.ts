import * as THREE from 'three'
import type { Keyframe, Vec3 } from './state'
import type { CamState } from './camera'
import { clamp, DEG, uid } from './util'

/**
 * The phone as the camera: its gyroscope turns the shot camera, a thumb stick walks it and two buttons raise and lower it.
 * A phone's sensors give rotation well and position not at all (it drifts within a second), so the walking is by thumb.
 */
type IOSOrientation = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<'granted' | 'denied'> }

const head = (f: THREE.Vector3) => Math.atan2(f.x, f.z)

export class LiveCam {
  pos = new THREE.Vector3()
  quat = new THREE.Quaternion()
  /** thumb stick (-1..1): x strafes, y walks; up raises */
  move = { x: 0, y: 0, up: 0 }
  events = 0
  private dev = new THREE.Quaternion()
  private yawOff = 0
  private alignTo: number | null = null
  private first = true

  private onOri = (e: DeviceOrientationEvent) => {
    if (e.alpha === null || e.beta === null || e.gamma === null) return
    this.events++
    const orient = ((screen.orientation?.angle ?? (window as unknown as { orientation?: number }).orientation ?? 0) as number) * DEG
    // the device's frame turned into the camera's: the back camera looks down -Z
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e.beta * DEG, e.alpha * DEG, -e.gamma * DEG, 'YXZ'))
    q.multiply(new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2))
    q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -orient))
    if (this.first) this.dev.copy(q)
    else this.dev.slerp(q, 0.4)
    this.first = false
    if (this.alignTo !== null) {
      const f = new THREE.Vector3(0, 0, -1).applyQuaternion(this.dev)
      if (Math.hypot(f.x, f.z) > 0.2) {
        this.yawOff = this.alignTo - head(f)
        this.alignTo = null
      }
    }
    this.quat.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.yawOff).multiply(this.dev)
  }

  static supported(): boolean {
    return 'DeviceOrientationEvent' in window && (navigator.maxTouchPoints > 0 || 'ontouchstart' in window)
  }

  /** Must be called from a tap: an iPhone asks for the motion permission here. */
  async start(from: CamState): Promise<boolean> {
    const D = window.DeviceOrientationEvent as IOSOrientation | undefined
    if (!D) return false
    if (typeof D.requestPermission === 'function') {
      try {
        if ((await D.requestPermission()) !== 'granted') return false
      } catch {
        return false
      }
    }
    this.pos.copy(from.pos)
    this.first = true
    this.events = 0
    this.recenter(from)
    // until the first reading arrives, look where the shot camera looked
    this.quat.setFromRotationMatrix(new THREE.Matrix4().lookAt(from.pos, from.target, new THREE.Vector3(0, 1, 0)))
    window.addEventListener('deviceorientation', this.onOri)
    return true
  }

  /** Whatever way the phone points now becomes the heading of this camera state. */
  recenter(to: CamState): void {
    this.alignTo = head(to.target.clone().sub(to.pos))
  }

  stop(): void {
    window.removeEventListener('deviceorientation', this.onOri)
    this.move = { x: 0, y: 0, up: 0 }
  }

  update(dt: number): void {
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(this.quat).setY(0)
    if (f.lengthSq() < 1e-4) f.set(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.yawOff)
    f.normalize()
    const r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0))
    const speed = 1.6
    this.pos.addScaledVector(f, this.move.y * speed * dt).addScaledVector(r, this.move.x * speed * dt)
    this.pos.y = clamp(this.pos.y + this.move.up * 1.0 * dt, 0.1, 12)
    this.pos.x = clamp(this.pos.x, -19, 19)
    this.pos.z = clamp(this.pos.z, -19, 19)
  }

  state(lens: number): CamState {
    const f = new THREE.Vector3(0, 0, -1).applyQuaternion(this.quat)
    const u = new THREE.Vector3(0, 1, 0).applyQuaternion(this.quat)
    const r0 = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0))
    let roll = 0
    if (r0.lengthSq() > 1e-4) {
      r0.normalize()
      const up0 = new THREE.Vector3().crossVectors(r0, f)
      roll = Math.atan2(u.dot(r0), u.dot(up0)) / DEG
    }
    return { pos: this.pos.clone(), target: this.pos.clone().addScaledVector(f, 3), roll, lens }
  }
}

export interface Take { t: number; s: CamState }

/**
 * A recorded take as keyframes: one every half second, then those the path does not need are dropped
 * (the camera would pass within 4 cm and 1.5 degrees of them anyway).
 */
export function takeToKeys(take: Take[], fps: number): Keyframe[] {
  if (take.length < 2) return []
  const end = take[take.length - 1].t
  const at = (t: number): CamState => {
    let i = 0
    while (i < take.length - 2 && take[i + 1].t < t) i++
    const a = take[i]
    const b = take[i + 1]
    const u = clamp((t - a.t) / Math.max(1e-4, b.t - a.t), 0, 1)
    return { pos: a.s.pos.clone().lerp(b.s.pos, u), target: a.s.target.clone().lerp(b.s.target, u), roll: a.s.roll + (b.s.roll - a.s.roll) * u, lens: a.s.lens }
  }
  let pts: { t: number; s: CamState }[] = []
  for (let t = 0; t < end - 0.2; t += 0.5) pts.push({ t, s: at(t) })
  pts.push({ t: end, s: at(end) })
  const dir = (s: CamState) => s.target.clone().sub(s.pos).normalize()
  let changed = true
  while (changed && pts.length > 2) {
    changed = false
    for (let i = 1; i < pts.length - 1; i++) {
      const a = pts[i - 1]
      const b = pts[i + 1]
      const u = (pts[i].t - a.t) / (b.t - a.t)
      const p = a.s.pos.clone().lerp(b.s.pos, u)
      const d = dir(a.s).lerp(dir(b.s), u).normalize()
      const roll = a.s.roll + (b.s.roll - a.s.roll) * u
      if (b.t - a.t <= 3 && p.distanceTo(pts[i].s.pos) < 0.04 && d.angleTo(dir(pts[i].s)) < 1.5 * DEG && Math.abs(roll - pts[i].s.roll) < 1.5) {
        pts.splice(i, 1)
        changed = true
        break
      }
    }
  }
  if (pts.length > 40) pts = pts.filter((_, i) => i % Math.ceil(pts.length / 40) === 0 || i === pts.length - 1)
  const r3 = (v: THREE.Vector3) => v.toArray().map((n) => +n.toFixed(3)) as Vec3
  return pts.map((p) => ({
    id: uid(),
    t: Math.round(p.t * fps) / fps,
    pos: r3(p.s.pos),
    target: r3(p.s.target),
    roll: Math.abs(p.s.roll) < 1.5 ? 0 : Math.round(p.s.roll),
    lens: p.s.lens,
    ease: 'linear',
    look: null,
    cut: false,
  }))
}
