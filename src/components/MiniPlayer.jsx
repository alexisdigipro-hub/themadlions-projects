import { Link, useLocation } from 'react-router-dom'
import { stopProjectAudio, useNowPlaying } from '../lib/projectAudio.js'

/* The slim player (Alex, 4 Dec: "when I leave the project a small slim player shows and it goes on playing"): a
   project's song that is playing goes on across the hub; anywhere outside that project this bar stands at the foot:
   play / pause, the project (a tap goes back to it), the time, close, and a line to move through the song. */
const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`
export default function MiniPlayer() {
  const now = useNowPlaying()
  const { pathname } = useLocation()
  if (!now || pathname.startsWith(`/p/${now.projectId}`)) return null
  const { audio, playing, time, duration } = now
  const seek = (e) => {
    if (!duration) return
    const r = e.currentTarget.getBoundingClientRect()
    audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * duration
  }
  return (
    <div className="mini-player" role="region" aria-label="Now playing">
      <button type="button" className="mini-pp" onClick={() => (playing ? audio.pause() : audio.play().catch(() => {}))} aria-label={playing ? 'Pause' : 'Play'}>
        {playing
          ? <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          : <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>}
      </button>
      <Link to={`/p/${now.projectId}`} className="mini-title" title="Back to the project">{now.title || 'Song'}</Link>
      <span className="mini-time">{mmss(time)}{duration ? ` / ${mmss(duration)}` : ''}</span>
      <button type="button" className="mini-x" onClick={stopProjectAudio} aria-label="Stop and close">
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      <div className="mini-line" onClick={seek}><i style={{ width: `${duration ? (time / duration) * 100 : 0}%` }} /></div>
    </div>
  )
}
