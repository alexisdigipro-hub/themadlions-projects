/** A song for the timeline: its waveform, its beats, and playback in step with the playhead. Kept in memory only. */
export interface Track { name: string; buffer: AudioBuffer; peaks: Float32Array; step: number; beats: number[]; bpm: number }

let ctx: AudioContext | null = null
const audio = () => (ctx ||= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)())

export async function loadTrack(file: File): Promise<Track> {
  const buffer = await audio().decodeAudioData(await file.arrayBuffer())
  const sr = buffer.sampleRate
  const a = buffer.getChannelData(0)
  const b = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : a
  // loudness every 10 ms
  const step = 0.01
  const hop = Math.round(sr * step)
  const n = Math.floor(a.length / hop)
  const peaks = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    let s = 0
    for (let j = i * hop, e = j + hop; j < e; j++) {
      const v = (a[j] + b[j]) * 0.5
      s += v * v
    }
    peaks[i] = Math.sqrt(s / hop)
  }
  const { beats, bpm } = findBeats(peaks, step)
  let max = 0
  for (const v of peaks) max = Math.max(max, v)
  if (max > 0) for (let i = 0; i < n; i++) peaks[i] /= max
  return { name: file.name.replace(/\.[^.]+$/, ''), buffer, peaks, step, beats, bpm }
}

/** Tempo from the autocorrelation of the onsets (70 to 180 bpm), then the phase that catches the most of them. */
function findBeats(env: Float32Array, step: number): { beats: number[]; bpm: number } {
  const n = env.length
  const on = new Float32Array(n)
  for (let i = 1; i < n; i++) on[i] = Math.max(0, env[i] - env[i - 1])
  const lo = Math.round(60 / 180 / step)
  const hi = Math.round(60 / 70 / step)
  const span = Math.min(n, Math.round(90 / step))
  let best = lo
  let bestV = -1
  for (let lag = lo; lag <= hi; lag++) {
    let v = 0
    for (let i = lag; i < span; i++) v += on[i] * on[i - lag]
    if (v > bestV) {
      bestV = v
      best = lag
    }
  }
  let phase = 0
  let pv = -1
  for (let ph = 0; ph < best; ph++) {
    let v = 0
    for (let i = ph; i < n; i += best) v += on[i] + (on[i + 1] || 0) + (on[i - 1] || 0)
    if (v > pv) {
      pv = v
      phase = ph
    }
  }
  const beats: number[] = []
  for (let i = phase; i < n; i += best) beats.push(i * step)
  return { beats, bpm: Math.round(60 / (best * step)) }
}

/** Plays the song from the playhead and keeps it there: restarts when the playhead jumps or loops. */
export class Player {
  private src: AudioBufferSourceNode | null = null
  private startedAt = 0
  private from = 0
  sync(track: Track | null, playing: boolean, t: number): void {
    if (!track || !playing) return this.stop()
    const c = audio()
    const expected = this.src ? this.from + (c.currentTime - this.startedAt) : -1
    if (this.src && Math.abs(expected - t) < 0.25) return
    this.stop()
    if (t >= track.buffer.duration) return
    if (c.state === 'suspended') void c.resume()
    this.src = c.createBufferSource()
    this.src.buffer = track.buffer
    this.src.connect(c.destination)
    this.src.start(0, Math.max(0, t))
    this.startedAt = c.currentTime
    this.from = t
  }
  stop(): void {
    try {
      this.src?.stop()
    } catch {
      /* already stopped */
    }
    this.src = null
  }
}
