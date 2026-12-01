import type { Project } from './state'
import type { Pass, World } from './scene'
import { shotTimes } from './shots'
import { aspectRatio, shotsOf } from './camera'
import { muxMp4, type Sample } from './mp4'

/** Frame size of the reference video for each aspect (even numbers, as H.264 wants). */
export function frameSize(p: Project): { w: number; h: number } {
  switch (p.shot.aspect) {
    case '9:16':
      return { w: 1080, h: 1920 }
    case '2.39:1':
      return { w: 1920, h: 804 }
    case '1:1':
      return { w: 1080, h: 1080 }
    default:
      return { w: 1920, h: 1080 }
  }
}
export const frameCount = (p: Project) => Math.round(p.shot.duration * p.shot.fps)

const CODECS = ['avc1.640028', 'avc1.4d0028', 'avc1.42e028', 'avc1.640032', 'avc1.42001f']

export async function videoSupport(p: Project): Promise<string | null> {
  if (!('VideoEncoder' in window) || !('VideoFrame' in window)) return null
  const { w, h } = frameSize(p)
  for (const codec of CODECS) {
    try {
      const r = await VideoEncoder.isConfigSupported({ codec, width: w, height: h, bitrate: 10e6, framerate: p.shot.fps, avc: { format: 'avc' } })
      if (r.supported) return codec
    } catch {
      /* try the next profile */
    }
  }
  return null
}

/**
 * The Shot view as an MP4, drawn and encoded frame by frame: exactly duration x fps frames,
 * however slow the device. A cut always lands on a keyframe of the video.
 */
export async function exportVideo(world: World, p: Project, onProgress: (done: number, total: number) => void, stop: { now: boolean }, mode: Pass = 'beauty'): Promise<Blob> {
  const codec = await videoSupport(p)
  if (!codec) throw new Error('nosupport')
  const { w, h } = frameSize(p)
  const fps = p.shot.fps
  const total = frameCount(p)
  const ex = world.exporter(w, h, mode)
  const samples: Sample[] = []
  let avcC: Uint8Array | null = null
  let failed: Error | null = null
  let lastTs = -1
  const enc = new VideoEncoder({
    output: (chunk, meta) => {
      const d = meta?.decoderConfig?.description
      if (d && !avcC) avcC = new Uint8Array(d instanceof ArrayBuffer ? d : (d as ArrayBufferView).buffer.slice(0))
      if (chunk.timestamp < lastTs) failed = new Error('order')
      lastTs = chunk.timestamp
      const data = new Uint8Array(chunk.byteLength)
      chunk.copyTo(data)
      samples.push({ data, key: chunk.type === 'key' })
    },
    error: (e) => (failed = e as Error),
  })
  enc.configure({ codec, width: w, height: h, bitrate: w * h > 1.5e6 ? 12e6 : 8e6, framerate: fps, avc: { format: 'avc' }, latencyMode: 'quality' })
  const cuts = new Set(shotsOf(p.keys).slice(1).map((g) => Math.round(g[0].t * fps)))
  const a = aspectRatio(p.shot.aspect)
  try {
    for (let i = 0; i < total; i++) {
      if (stop.now) throw new Error('stopped')
      if (failed) throw failed
      ex.render(p, i / fps, a)
      const frame = new VideoFrame(ex.canvas, { timestamp: Math.round((i * 1e6) / fps), duration: Math.round(1e6 / fps) })
      enc.encode(frame, { keyFrame: i % (fps * 2) === 0 || cuts.has(i) })
      frame.close()
      onProgress(i + 1, total)
      // let the encoder and the page breathe
      if (enc.encodeQueueSize > 3 || i % 4 === 0) await new Promise((r) => setTimeout(r, 0))
      while (enc.encodeQueueSize > 6) await new Promise((r) => setTimeout(r, 8))
    }
    await enc.flush()
    if (failed) throw failed
    if (!avcC || samples.length !== total) throw new Error('encode')
    return muxMp4(samples, { width: w, height: h, fps, avcC })
  } finally {
    if (enc.state !== 'closed') enc.close()
    ex.dispose()
  }
}

/** PNG stills of the Shot view at the given times. */
export async function exportFrames(world: World, p: Project, times: number[], mode: Pass = 'beauty'): Promise<Blob[]> {
  const { w, h } = frameSize(p)
  const ex = world.exporter(w, h, mode)
  const out: Blob[] = []
  try {
    for (const t of times) {
      ex.render(p, t, aspectRatio(p.shot.aspect))
      out.push(await new Promise<Blob>((res, rej) => ex.canvas.toBlob((b) => (b ? res(b) : rej(new Error('png'))), 'image/png')))
    }
  } finally {
    ex.dispose()
  }
  return out
}

/**
 * A storyboard in one picture: a numbered panel per shot (or the start and end of each),
 * for a single shot its start, middle and end.
 */
export async function exportGrid(world: World, p: Project, pairs: boolean, mode: Pass = 'beauty'): Promise<Blob> {
  const shots = shotTimes(p)
  const last = (frameCount(p) - 1) / p.shot.fps
  const cells: { t: number; label: string }[] = []
  if (shots.length > 1)
    shots.forEach((s, i) => {
      cells.push({ t: s.t0, label: pairs ? `${i + 1} start` : `${i + 1}` })
      if (pairs) cells.push({ t: Math.min(last, s.t1 - 1 / p.shot.fps), label: `${i + 1} end` })
    })
  else if (pairs) cells.push({ t: 0, label: 'start' }, { t: last, label: 'end' })
  else cells.push({ t: 0, label: '1' }, { t: last / 2, label: '2' }, { t: last, label: '3' })
  const blobs = await exportFrames(world, p, cells.map((c) => c.t), mode)
  const { w, h } = frameSize(p)
  const cols = pairs ? 2 : cells.length <= 3 ? cells.length : cells.length === 4 ? 2 : 3
  const rows = Math.ceil(cells.length / cols)
  const pw = Math.round(w >= h ? 960 : 540)
  const ph = Math.round((pw * h) / w)
  const gap = 16
  const c = document.createElement('canvas')
  c.width = cols * pw + (cols + 1) * gap
  c.height = rows * ph + (rows + 1) * gap
  const g = c.getContext('2d') as CanvasRenderingContext2D
  g.fillStyle = '#ffffff'
  g.fillRect(0, 0, c.width, c.height)
  for (let i = 0; i < cells.length; i++) {
    const x = gap + (i % cols) * (pw + gap)
    const y = gap + Math.floor(i / cols) * (ph + gap)
    const bmp = await createImageBitmap(blobs[i])
    g.drawImage(bmp, x, y, pw, ph)
    const txt = cells[i].label
    g.font = '600 30px system-ui, sans-serif'
    const tw = g.measureText(txt).width
    g.fillStyle = 'rgba(0,0,0,0.78)'
    g.fillRect(x, y, tw + 28, 46)
    g.fillStyle = '#fff'
    g.textBaseline = 'middle'
    g.fillText(txt, x + 14, y + 24)
  }
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error('png'))), 'image/png'))
}
