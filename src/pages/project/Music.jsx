import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Button, Confirm, Empty, Field, Input, Modal, Select, Textarea, useToast } from '../../components/ui.jsx'
import { useProject } from '../Project.jsx'
import { uid } from '../../lib/store.jsx'
import { download } from '../../lib/dates.js'
import { SECTION_NAMES, analyze, deleteTrack, fmtTime, fmtTimeMs, parseTime, songMapText, trackBlob, uploadTrack, lastTrackError } from '../../lib/audio.js'
import { useProjectAudio } from '../../lib/projectAudio.js'
import { useTrackSource } from '../../lib/trackSource.js'
import { pcloudTarget } from '../../lib/pcloud.js'
import Fold from '../../components/Fold.jsx'
import { needsEncoding, toMp3 } from '../../lib/mp3.js'
import { useAudioChoice } from '../../components/AudioChoice.jsx'
import { remote } from '../../lib/supabase.js'
import { useStore } from '../../lib/store.jsx'
import { alignBlocks, groupSegments, transcribe } from '../../lib/transcribe.js'

const ico = (d) => <svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>
const MI = {
  copy: ico(<><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" /><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" /></>),
  plus: ico(<path d="M12 5v14M5 12h14" />),
  edit: ico(<><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" /><path d="m13.5 6.5 4 4" /></>),
  trash: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" /></svg>,
  more: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="18.5" cy="12" r="1.4" /></svg>,
  download: ico(<><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><path d="M5 20h14" /></>),
  upload: ico(<><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" /><path d="M5 20h14" /></>),
  map: ico(<><path d="M4 6h16M4 12h10M4 18h13" /></>),
  section: ico(<><rect x="4" y="5" width="16" height="5" rx="2" /><rect x="4" y="14" width="10" height="5" rx="2" /></>),
  lyrics: ico(<><path d="M6 3.5h8.5L19 8v11.5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1Z" /><path d="M8.5 12.5h7M8.5 16h5" /></>),
  mic: ico(<><rect x="9" y="3.5" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5" /></>),
  stop: ico(<rect x="7" y="7" width="10" height="10" rx="2" />),
  play: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" /></svg>,
  loop: ico(<><path d="M17 3l3 3-3 3" /><path d="M4 11V9a3 3 0 0 1 3-3h13" /><path d="M7 21l-3-3 3-3" /><path d="M20 13v2a3 3 0 0 1-3 3H4" /></>),
  markIn: ico(<><path d="M7 4v16" /><path d="M11 12h9M16 8l4 4-4 4" /></>),
  markOut: ico(<><path d="M17 4v16" /><path d="M13 12H4M8 8l-4 4 4 4" /></>),
}

/* a section's delete: a round red trash; the first tap asks, the second deletes (Alex: delete stands apart in red) */
function SecDelete({ onDelete }) {
  const [armed, setArmed] = useState(false)
  useEffect(() => { if (!armed) return undefined; const t = setTimeout(() => setArmed(false), 3000); return () => clearTimeout(t) }, [armed])
  return armed
    ? <button type="button" className="song-pill danger" onClick={onDelete}>{MI.trash}<span>Delete?</span></button>
    : <button type="button" className="song-icon danger" onClick={() => setArmed(true)} title="Delete" aria-label="Delete">{MI.trash}</button>
}
const TRACK_KINDS = [['master', 'Master'], ['playback', 'Playback'], ['instrumental', 'Instrumental'], ['demo', 'Demo'], ['other', 'Other']]
const emptyMusic = () => ({ tracks: [], activeTrackId: '', sections: [], notes: '' })

/* Waveform drawn from stored peaks; click or drag to seek. Exported so the simple Overview
   player can show the same nice waveform without its own canvas-drawing code. */
export function Waveform({ peaks = [], duration = 0, time = 0, sections = [], onSeek, active, fancy = false }) {
  const ref = useRef()
  useEffect(() => {
    const c = ref.current
    if (!c) return
    const dpr = window.devicePixelRatio || 1
    const w = c.clientWidth, h = c.clientHeight
    c.width = w * dpr; c.height = h * dpr
    const ctx = c.getContext('2d')
    ctx.scale(dpr, dpr)
    ctx.clearRect(0, 0, w, h)
    const css = getComputedStyle(document.documentElement)
    const accent = css.getPropertyValue('--accent').trim() || '#c9932f'
    const muted = css.getPropertyValue('--line').trim() || '#999'
    // the slim player beside the progress bar (Alex, 8 Dec: "room at the start and the end, more beautiful, more
    // 2026"): rounded bars resampled to the width, a gradient over the played part, a glowing head, air at both ends
    if (fancy) {
      const pad = 10, iw = Math.max(1, w - pad * 2), step = 3, bar = 2
      const m = Math.max(1, Math.floor(iw / step))
      const src = peaks.length ? peaks : [0]
      const g = ctx.createLinearGradient(pad, 0, pad + iw, 0)
      try { g.addColorStop(0, `color-mix(in srgb, ${accent} 70%, #fff)`) } catch { g.addColorStop(0, accent) }
      g.addColorStop(1, accent)
      ctx.fillStyle = g
      const frac = duration ? Math.min(1, time / duration) : 0
      const head = pad + frac * iw
      const rest = 'rgba(255,255,255,0.16)'
      for (let i = 0; i < m; i++) {
        const a = Math.floor((i / m) * src.length), b = Math.max(a + 1, Math.floor(((i + 1) / m) * src.length))
        let v = 0; for (let j = a; j < b; j++) v = Math.max(v, src[j] || 0)
        const bh = Math.max(3, Math.pow(v, 0.8) * (h - 8))
        const x = pad + i * step
        ctx.fillStyle = x + bar <= head ? g : rest
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, (h - bh) / 2, bar, bh, 1) : ctx.rect(x, (h - bh) / 2, bar, bh); ctx.fill()
      }
      if (duration && time > 0) {
        ctx.shadowColor = accent; ctx.shadowBlur = 8
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(head, h / 2, 3.5, 0, Math.PI * 2); ctx.fill()
        ctx.shadowBlur = 0
      }
      return
    }
    // section bands
    sections.forEach((s, i) => {
      if (!duration || s.end <= s.start) return
      const x0 = (s.start / duration) * w, x1 = (s.end / duration) * w
      ctx.fillStyle = i % 2 ? 'rgba(127,127,127,0.10)' : 'rgba(127,127,127,0.05)'
      ctx.fillRect(x0, 0, x1 - x0, h)
      if (s.id === active) { ctx.fillStyle = 'rgba(201,147,47,0.18)'; ctx.fillRect(x0, 0, x1 - x0, h) }
    })
    const n = peaks.length || 1
    const bw = w / n
    const played = duration ? (time / duration) * n : 0
    for (let i = 0; i < n; i++) {
      const p = peaks[i] || 0
      const bh = Math.max(2, p * (h - 6))
      ctx.fillStyle = i < played ? accent : muted
      ctx.fillRect(i * bw + 0.5, (h - bh) / 2, Math.max(1, bw - 1), bh)
    }
    if (duration) {
      const x = (time / duration) * w
      ctx.fillStyle = accent
      ctx.fillRect(x - 1, 0, 2, h)
    }
  }, [peaks, duration, time, sections, active, fancy])
  const seek = (e) => {
    if (!duration) return
    const r = ref.current.getBoundingClientRect()
    const pad = fancy ? 10 : 0
    onSeek(Math.max(0, Math.min(duration, ((e.clientX - r.left - pad) / Math.max(1, r.width - pad * 2)) * duration)))
  }
  return <canvas ref={ref} className={`wave${fancy ? ' wave-fancy' : ''}`} onClick={seek} onMouseMove={(e) => e.buttons === 1 && seek(e)} />
}

export default function Music({ split = false, actsSlot = null }) {
  /* on Overview the song and Lyrics Per Section are two boxes, each folding on its own (Alex, 18 Nov). On a computer
     (actsSlot, 7 Dec: "the three buttons right of the audio as small round icons; this box goes, the title is not
     needed") the song box is not shown: its player is beside the progress bar and its buttons go there; Edit still
     opens it, for the track's name and kind */
  const top = (x) => (split ? <Fold k="song" title="Song"><section className={`panel music-panel${actsSlot && track ? ' music-tucked' : ''}`} data-stage="song">{x}</section></Fold> : x)
  const map = (x) => (split ? !sections.length ? null : <Fold k="lyrics" title="Lyrics Per Section"><section className="panel song-map-panel">{x}</section></Fold> : x)
  const { project, edit, canEdit } = useProject()
  const { state } = useStore()
  const toast = useToast()
  const editable = canEdit('music')
  const lastFile = useRef(null) // the file just uploaded, reused for transcription without re-downloading
  const [tr, setTr] = useState(null) // { mode: 'new' | 'align', language }
  const [trackEdit, setTrackEdit] = useState(false) // the track's name, kind and Remove, folded away
  const [delArmed, setDelArmed] = useState(false) // Delete audio in ⋯ asks once more before it goes (Alex, 30 Oct)
  const [menu, setMenu] = useState('') // 'track' (⋯) or 'map' (+ Add), the two small menus (Alex, 28 Oct)
  useEffect(() => {
    if (!menu) return
    const key = (e) => { if (e.key === 'Escape') setMenu('') }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [menu])
  const [trBusy, setTrBusy] = useState('')
  const music = { ...emptyMusic(), ...(project.music || {}) }
  const track = music.tracks.find((t) => t.id === music.activeTrackId) || music.tracks[0]
  const fileRef = useRef()
  const { url, err, onError, play } = useTrackSource(track)
  // the project's one player, kept playing across tabs (lib/projectAudio.js)
  const player = useProjectAudio(project.id, track?.id, url, onError)
  const audioRef = useMemo(() => ({ current: player }), [player])
  useEffect(() => { setPlaying(!player.paused); setTime(player.currentTime || 0) }, [player]) // eslint-disable-line react-hooks/exhaustive-deps
  const [busy, setBusy] = useState('')
  const [time, setTime] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [loop, setLoop] = useState(null) // section id
  const [draft, setDraft] = useState(null)
  const [paste, setPaste] = useState(null)
  const [activeSec, setActiveSec] = useState('')

  const sections = useMemo(() => [...music.sections].sort((a, b) => a.start - b.start), [music.sections])
  const current = sections.find((s) => time >= s.start && time < s.end)

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const onTime = () => {
      setTime(a.currentTime)
      if (loop) {
        const s = music.sections.find((x) => x.id === loop)
        if (s && a.currentTime >= s.end) a.currentTime = s.start
      }
    }
    const onPlay = () => setPlaying(true), onPause = () => setPlaying(false)
    a.addEventListener('timeupdate', onTime); a.addEventListener('play', onPlay); a.addEventListener('pause', onPause); a.addEventListener('ended', onPause)
    return () => { a.removeEventListener('timeupdate', onTime); a.removeEventListener('play', onPlay); a.removeEventListener('pause', onPause); a.removeEventListener('ended', onPause) }
  }, [url, loop, music.sections])

  const setMusic = (fn) => edit((p) => { p.music = { ...emptyMusic(), ...(p.music || {}) }; fn(p.music, p) })
  const seek = (t) => { if (audioRef.current) { audioRef.current.currentTime = t; setTime(t) } }
  const toggle = () => { const a = audioRef.current; if (!a) return; a.paused ? play(a) : a.pause() }
  const playSection = (s) => { setLoop(null); seek(s.start); play(audioRef.current) }

  const [askAudio, audioChoice] = useAudioChoice()
  const onFile = async (file) => {
    if (!file) return
    const original = file
    try {
      // a WAV (or AIFF, FLAC): the person chooses to keep it as it is or to make it an MP3 here, on this device
      if (needsEncoding(file)) {
        const how = await askAudio(file)
        if (!how) return
        if (how === 'mp3') {
          setBusy('Converting to MP3… 0%')
          file = await toMp3(file, (p) => setBusy(`Converting to MP3… ${Math.round(p * 100)}%`))
        }
      }
      setBusy('Analysing waveform…')
      const { peaks, duration } = await analyze(file)
      const id = uid()
      lastFile.current = { file, trackId: id }
      setBusy('Uploading…')
      const { path, ext, fileid, scope } = await uploadTrack({ projectId: project.id, id, file, pcloud: pcloudTarget(state, project.id, 'Music'), onProgress: (p) => setBusy(`Uploading… ${Math.round(p * 100)}%`) })
      setMusic((m) => {
        m.tracks.push({ id, name: file.name.replace(/\.[^.]+$/, ''), path, ext, ...(fileid ? { fileid, scope } : {}), duration, peaks, bytes: file.size, kind: m.tracks.length ? 'other' : 'master', addedAt: new Date().toISOString() })
        m.activeTrackId = id
      })
      toast(original !== file ? `${original.name} converted to MP3 (${Math.round(original.size / 1048576)} MB → ${(file.size / 1048576).toFixed(1)} MB) and added · ${fmtTime(duration)}` : `${file.name} added · ${fmtTime(duration)}`, 'ok')
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setBusy('')
      if (fileRef.current) fileRef.current.value = ''
    }
  }
  const removeTrack = async (t) => {
    // a copied project shares the original's pCloud song: only this project's own is deleted
    if (!t.fileid || t.scope?.id === project.id) await deleteTrack(t).catch(() => {})
    setMusic((m) => { m.tracks = m.tracks.filter((x) => x.id !== t.id); if (m.activeTrackId === t.id) m.activeTrackId = m.tracks[0]?.id || '' })
  }

  const saveSection = () => {
    if (!draft.name.trim()) return toast('Name the section.', 'error')
    const s = { ...draft, start: parseTime(draft.startText), end: parseTime(draft.endText) }
    if (s.end <= s.start) return toast('End must be after start.', 'error')
    setMusic((m) => {
      const i = m.sections.findIndex((x) => x.id === s.id)
      const { startText, endText, ...clean } = s
      if (i >= 0) m.sections[i] = clean
      else m.sections.push(clean)
    })
    setDraft(null)
  }
  const openSection = (s) => setDraft({ ...s, startText: fmtTimeMs(s.start), endText: fmtTimeMs(s.end), sceneIds: s.sceneIds || [] })
  const addSection = () => {
    const last = sections[sections.length - 1]
    const start = last ? last.end : 0
    const name = SECTION_NAMES[sections.length] || `Part ${sections.length + 1}`
    setDraft({ id: uid(), name, startText: fmtTimeMs(start), endText: fmtTimeMs(Math.min(track?.duration || start + 30, start + 30)), lyrics: '', sceneIds: [], notes: '' })
  }
  const markNow = (key) => setDraft({ ...draft, [key]: fmtTimeMs(time) })
  const quickMark = (s, key) => setMusic((m) => { const x = m.sections.find((y) => y.id === s.id); if (x) x[key] = Math.round(time * 10) / 10 })
  const fromPaste = () => {
    const blocks = paste.text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
    if (!blocks.length) return
    const dur = track?.duration || blocks.length * 30
    const per = dur / blocks.length
    setMusic((m) => {
      blocks.forEach((b, i) => m.sections.push({ id: uid(), name: SECTION_NAMES[i] || `Part ${i + 1}`, start: Math.round(i * per * 10) / 10, end: Math.round((i + 1) * per * 10) / 10, lyrics: b, sceneIds: [], notes: '' }))
    })
    setPaste(null)
    toast(`${blocks.length} sections created. Fix the times while the track plays.`, 'ok')
  }
  const exportMap = () => download(`${project.title} - song map.txt`, songMapText(music, project.scenes))

  const getAudioFile = async () => {
    // the file just uploaded is reused only for the track it belongs to, not for whichever is active now
    if (lastFile.current && lastFile.current.trackId === track?.id) return lastFile.current.file
    if (!url && !track?.fileid) throw new Error(`Could not get the song from storage. ${lastTrackError || 'Reload the page and try again.'}`)
    let blob
    try {
      blob = await trackBlob(track, url)
    } catch (e) {
      throw new Error(`Could not download the song (${e.message}). Check the connection and try again.`)
    }
    return new File([blob], `${track.name}.${track.ext || 'mp3'}`, { type: blob.type || 'audio/mpeg' })
  }
  /* Saves the stored file to the device with its own name. A blob link, not the signed URL
     itself, so the browser downloads instead of opening a player tab. */
  const [saving, setSaving] = useState(false)
  const downloadAudio = async () => {
    if (!url) return
    setSaving(true)
    try {
      const blob = await trackBlob(track, url)
      const href = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = href; a.download = `${track.name}.${track.ext || 'mp3'}`
      document.body.appendChild(a); a.click(); a.remove()
      setTimeout(() => URL.revokeObjectURL(href), 10000)
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setSaving(false)
    }
  }
  const runTranscribe = async () => {
    setTrBusy('Sending the song to Whisper…')
    try {
      let file = await getAudioFile()
      // a song kept as its WAV (or too big for Whisper's 25 MB): an MP3 of it is made here just for Whisper
      if (needsEncoding(file) || file.size > 25 * 1024 * 1024) {
        setTrBusy('Making an MP3 for Whisper… 0%')
        file = await toMp3(file, (p) => setTrBusy(`Making an MP3 for Whisper… ${Math.round(p * 100)}%`))
        setTrBusy('Sending the song to Whisper…')
      }
      const prompt = sections.map((x) => x.lyrics).filter(Boolean).join('\n').slice(0, 600)
      const res = await transcribe({ apiKey: state.settings.openaiKey, file, language: tr.language, prompt })
      if (!res.segments.length) throw new Error('Whisper heard nothing usable. Is the vocal audible?')
      if (tr.mode === 'align' && sections.length) {
        const spans = alignBlocks(sections.map((x) => x.lyrics || x.name), res.segments)
        let hit = 0
        setMusic((m) => {
          sections.forEach((x, i) => {
            const sp = spans[i]
            const target = m.sections.find((y) => y.id === x.id)
            if (sp && target) { target.start = sp.start; target.end = sp.end; hit += 1 }
          })
        })
        setMusic((m) => { m.transcript = { text: res.text, language: res.language, segments: res.segments, at: new Date().toISOString() } })
        toast(`Timed ${hit} of ${sections.length} sections from the vocal. Check the ones left unchanged.`, hit ? 'ok' : 'error')
      } else {
        const groups = groupSegments(res.segments)
        setMusic((m) => {
          m.sections = groups.map((g, i) => ({ id: uid(), name: SECTION_NAMES[i] || `Part ${i + 1}`, start: g.start, end: g.end, lyrics: g.lyrics, sceneIds: [], notes: '' }))
          m.transcript = { text: res.text, language: res.language, segments: res.segments, at: new Date().toISOString() }
        })
        toast(`${groups.length} sections from the vocal (${res.language || 'auto'}). Rename them and fix any misheard words.`, 'ok')
      }
      setTr(null)
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setTrBusy('')
    }
  }

  return (
    <div className={split ? 'music music-split' : 'music'}>
      {top(<>
      <div className="toolbar">
        <div className="toolbar-info">
          <strong>{track ? track.name : 'No track yet'}</strong>
          <span className="muted">{track ? `${fmtTime(track.duration)} · ${TRACK_KINDS.find(([v]) => v === track.kind)?.[1] || ''}${music.tracks.length > 1 ? ` · ${music.tracks.length} versions` : ''}` : 'Upload the song to start the song map'}{sections.length ? ` · ${sections.length} sections` : ''}</span>
        </div>
        {/* few buttons, one row, always in the same place, as on the project's Overview (Alex, 28 Oct: "the buttons
            are mixed up", then "put them in one row"): + Add for the song map (a section, the lyrics pasted or heard
            from the vocal), Edit, and ⋯ for Download, Add version and Export song map; Upload song when there is none */}
        <div className="toolbar-actions ov-acts">
          {(() => { const acts = (<>
          {music.tracks.length > 1 && (
            <Select className="compact" value={track?.id || ''} onChange={(e) => setMusic((m) => (m.activeTrackId = e.target.value))} options={music.tracks.map((t) => [t.id, `${t.name} (${TRACK_KINDS.find(([v]) => v === t.kind)?.[1]})`])} />
          )}
          {track && loop && <button type="button" className="add-pill" onClick={() => setLoop(null)}>{MI.stop}<span>Stop loop</span></button>}
          {editable && <input ref={fileRef} type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg,.flac" hidden onChange={(e) => onFile(e.target.files?.[0])} />}
          {!track && editable && <button type="button" className="add-pill ov-add" onClick={() => fileRef.current?.click()} disabled={!!busy}>{MI.upload}<span>{busy || 'Upload song'}</span></button>}
          {editable && (
            <span className="ov-menu-wrap">
              <button type="button" className={`add-pill ov-add${menu === 'map' ? ' on' : ''}`} onClick={() => setMenu(menu === 'map' ? '' : 'map')} disabled={!!trBusy}>{MI.plus}<span>{trBusy || 'Add'}</span></button>
              {menu === 'map' && (
                <>
                  <span className="ab-export-shade" onClick={() => setMenu('')} />
                  <div className="ov-menu ov-menu-more">
                    <span className="ov-menu-head">Song map</span>
                    <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); addSection() }}>{MI.section}<span><b>Add section</b><small>Intro, verse, chorus, with its time and lyrics</small></span></button>
                    {!sections.length && <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); setPaste({ text: '' }) }}>{MI.lyrics}<span><b>Paste full lyrics</b><small>Split into sections by their blank lines</small></span></button>}
                    {track && <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); setTr({ mode: sections.length ? 'align' : 'new', language: '' }) }}>{MI.mic}<span><b>{sections.length ? 'Time sections from vocal' : 'Lyrics from audio'}</b><small>{sections.length ? 'Find where each section starts by listening' : 'Write the lyrics by listening to the vocal'}</small></span></button>}
                  </div>
                </>
              )}
            </span>
          )}
          {track && editable && !actsSlot && <button type="button" className={`add-pill ov-edit${trackEdit ? ' on' : ''}`} onClick={() => setTrackEdit((v) => !v)}>{MI.edit}<span>{trackEdit ? 'Done' : 'Edit'}</span></button>}
          {track && (
            <span className="ov-menu-wrap">
              <button type="button" className={`ov-round${menu === 'track' ? ' on' : ''}`} onClick={() => { setDelArmed(false); setMenu(menu === 'track' ? '' : 'track') }} aria-label="More" title="Download, Add version, Export song map, Delete audio">{MI.more}</button>
              {menu === 'track' && (
                <>
                  <span className="ab-export-shade" onClick={() => setMenu('')} />
                  <div className="ov-menu ov-menu-more">
                    <button type="button" className="ov-menu-row" disabled={saving || !url} onClick={() => { setMenu(''); downloadAudio() }}>{MI.download}<span><b>{saving ? 'Preparing…' : 'Download'}</b><small>The audio file to this device</small></span></button>
                    {editable && <button type="button" className="ov-menu-row" disabled={!!busy} onClick={() => { setMenu(''); fileRef.current?.click() }}>{MI.upload}<span><b>{busy || 'Add version'}</b><small>Another mix: master, playback, demo</small></span></button>}
                    {sections.length > 0 && <button type="button" className="ov-menu-row" onClick={() => { setMenu(''); exportMap() }}>{MI.map}<span><b>Export song map</b><small>The sections, times and lyrics as text</small></span></button>}
                    {editable && <button type="button" className={`ov-menu-row ov-menu-del${delArmed ? ' armed' : ''}`} onClick={() => { if (!delArmed) return setDelArmed(true); setDelArmed(false); setMenu(''); removeTrack(track) }}>{MI.trash}<span><b>{delArmed ? 'Click again to delete' : 'Delete audio'}</b><small>{delArmed ? 'The song map and lyrics stay' : `Removes ${track.name || 'this version'} from the project`}</small></span></button>}
                  </div>
                </>
              )}
            </span>
          )}
          </>); return actsSlot && track ? createPortal(<span className="song-mini-btns">{acts}</span>, actsSlot) : acts })()}
        </div>
      </div>

      {!remote && <p className="notice">Local mode: the audio file plays for this session only. With the Supabase backend it is stored for the whole team.</p>}

      {track ? (
        <section className="panel player song-card">
          {/* one slim row, play, the waveform, the time; the rest on the line under it (Alex, 10 Oct) */}
          <div className="player-row">
            <button className="play" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '❚❚' : '▶'}</button>
            <Waveform peaks={track.peaks} duration={track.duration} time={time} sections={sections} onSeek={seek} active={current?.id} />
            <span className="player-time">{fmtTimeMs(time)} <span className="muted">/ {fmtTime(track.duration)}</span>{current && <span className="player-now-tag"> · {current.name}</span>}</span>
          </div>
          {remote && err && <p className="small" style={{ color: 'var(--danger)', margin: '6px 0 0' }}>{err}</p>}
          {editable && trackEdit && (
            <div className="track-meta small">
              <Input value={track.name} onChange={(e) => setMusic((m) => { const t = m.tracks.find((x) => x.id === track.id); if (t) t.name = e.target.value })} />
              <Select value={track.kind} onChange={(e) => setMusic((m) => { const t = m.tracks.find((x) => x.id === track.id); if (t) t.kind = e.target.value })} options={TRACK_KINDS} />
              <Confirm label="Remove track" onConfirm={() => removeTrack(track)} />
            </div>
          )}
        </section>
      ) : (
        <Empty title="Upload the song">MP3, M4A or WAV. A WAV is converted to MP3 on this device first, so only the small file is stored. The waveform is drawn here, then you mark the sections (intro, verses, choruses) with their times and lyrics, and tie each one to the setups that will cover it.</Empty>
      )}
      </>)}
      {map(<>

      {/* the song map's own heading, only once it has sections; its + Add is in the row above */}
      {/* "Lyrics Per Section", with room above it (Alex, 18 Nov) */}
      {/* Copy: every section's lyrics, in the song's order, as one text to paste anywhere (Alex, 18 Nov) */}
      {sections.length > 0 && (
        <div className="toolbar song-map-head">
          <div className="toolbar-info"><strong>Lyrics Per Section</strong></div>
          {sections.some((x) => (x.lyrics || '').trim()) && (
            <div className="toolbar-actions ov-acts">
              <button type="button" className="add-pill" onClick={async () => {
                const text = sections.map((x) => (x.lyrics || '').trim()).filter(Boolean).join('\n\n')
                try { await navigator.clipboard.writeText(text); toast('All the lyrics copied', 'ok') } catch { toast('Could not copy', 'error') }
              }}>{MI.copy}<span>Copy</span></button>
            </div>
          )}
        </div>
      )}

      {/* no sections yet: nothing here, the box stays short; Add section, Paste full lyrics or Lyrics from audio open it
          (Alex, 27 Oct: "delete the No sections yet text, fold the box, open it when something is added") */}
      {!sections.length ? null : (
        <ol className="song-map">
          {sections.map((s) => {
            const setups = (s.sceneIds || []).map((id) => project.scenes.find((x) => x.id === id)).filter(Boolean)
            return (
              <li key={s.id} className={`song-sec ${current?.id === s.id ? 'now' : ''} ${loop === s.id ? 'loop' : ''}`} onMouseEnter={() => setActiveSec(s.id)} onMouseLeave={() => setActiveSec('')}>
                {/* one row: play, the name and its times, then the tools as round glass icons (Alex, 18 Nov: "fresher,
                    the buttons as they should be, symmetric, minimal, no space taken for nothing") */}
                <div className="song-sec-head">
                  <button type="button" className="song-play" onClick={() => track && playSection(s)} disabled={!track} title="Play from here" aria-label={`Play ${s.name}`}>{MI.play}</button>
                  <div className="song-title">
                    <strong className="song-name">{s.name}</strong>
                    <span className="song-when">{fmtTime(s.start)} to {fmtTime(s.end)} · {Math.round(s.end - s.start)}s</span>
                  </div>
                  <div className="song-tools no-print">
                    {editable && track && (
                      <>
                        <button type="button" className="song-pill" onClick={() => quickMark(s, 'start')} title="Set start to the playhead">{MI.markIn}<span>Start<i className="song-pill-t"> {fmtTimeMs(time)}</i></span></button>
                        <button type="button" className="song-pill" onClick={() => quickMark(s, 'end')} title="Set end to the playhead">{MI.markOut}<span>End<i className="song-pill-t"> {fmtTimeMs(time)}</i></span></button>
                      </>
                    )}
                    {track && <button type="button" className={`song-icon${loop === s.id ? ' on' : ''}`} onClick={() => { setLoop(loop === s.id ? null : s.id); if (loop !== s.id) { seek(s.start); play(audioRef.current) } }} title={loop === s.id ? 'Stop the loop' : 'Loop this section'} aria-label="Loop" aria-pressed={loop === s.id}>{MI.loop}</button>}
                    {editable && <button type="button" className="song-icon" onClick={() => openSection(s)} title="Edit" aria-label="Edit">{MI.edit}</button>}
                    {editable && <SecDelete onDelete={() => setMusic((m) => (m.sections = m.sections.filter((x) => x.id !== s.id)))} />}
                  </div>
                </div>
                {s.lyrics && <pre className="song-lyrics">{s.lyrics}</pre>}
                {(setups.length > 0 || s.notes) && (
                  <div className="song-setups small">
                    {setups.map((x) => <span key={x.id} className="pill">Sc. {x.number} · {x.location || x.heading}</span>)}
                    {s.notes && <span className="muted">{s.notes}</span>}
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      )}
      </>)}

      {draft && (
        <Modal open wide title={music.sections.some((s) => s.id === draft.id) ? `Edit ${draft.name}` : 'New section'} onClose={() => setDraft(null)}
          footer={<><Button variant="ghost" onClick={() => setDraft(null)}>Cancel</Button><Button variant="primary" onClick={saveSection}>Save section</Button></>}>
          <div className="stack">
            <div className="row-3">
              <Field label="Name"><Input list="secnames" autoFocus value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /><datalist id="secnames">{SECTION_NAMES.map((n) => <option key={n} value={n} />)}</datalist></Field>
              <Field label="Start" hint="m:ss.t">
                <div className="row-actions"><Input value={draft.startText} onChange={(e) => setDraft({ ...draft, startText: e.target.value })} />{track && <Button size="sm" variant="ghost" onClick={() => markNow('startText')}>now</Button>}</div>
              </Field>
              <Field label="End" hint="m:ss.t">
                <div className="row-actions"><Input value={draft.endText} onChange={(e) => setDraft({ ...draft, endText: e.target.value })} />{track && <Button size="sm" variant="ghost" onClick={() => markNow('endText')}>now</Button>}</div>
              </Field>
            </div>
            <Field label="Lyrics"><Textarea rows={6} value={draft.lyrics} onChange={(e) => setDraft({ ...draft, lyrics: e.target.value })} placeholder="The words sung in this section" /></Field>
            <Field label="Setups that cover this section" hint="From the Breakdown. Hold Ctrl or Cmd to pick several.">
              <select multiple className="input multi" value={draft.sceneIds} onChange={(e) => setDraft({ ...draft, sceneIds: Array.from(e.target.selectedOptions).map((o) => o.value) })}>
                {project.scenes.map((x) => <option key={x.id} value={x.id}>{x.number} · {x.location || x.heading}</option>)}
              </select>
              {!project.scenes.length && <div className="muted small">No setups yet. Run the breakdown from the treatment first.</div>}
            </Field>
            <Field label="Notes"><Input value={draft.notes || ''} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} placeholder="Performance to camera, playback at 100%, slow motion 50fps" /></Field>
          </div>
        </Modal>
      )}

      {tr && (
        <Modal open title={tr.mode === 'align' ? 'Time the sections from the vocal' : 'Lyrics from the audio'} onClose={() => !trBusy && setTr(null)}
          footer={<><Button variant="ghost" onClick={() => setTr(null)} disabled={!!trBusy}>Cancel</Button><Button variant="primary" onClick={runTranscribe} disabled={!!trBusy || !state.settings.openaiKey}>{trBusy || 'Run Whisper'}</Button></>}>
          <div className="stack">
            {!state.settings.openaiKey && <p className="notice">Add your OpenAI API key in Settings, Transcription, first.</p>}
            <p className="small muted">
              {tr.mode === 'align'
                ? 'Whisper listens to the song and the app matches what it heard to your sections, setting each start and end time. Lyrics are not changed.'
                : 'Whisper listens to the song and writes the lyrics in timed phrases; the app groups them into sections wherever the voice pauses. Expect a few misheard words in dense mixes.'}
            </p>
            <div className="row-2">
              <Field label="Language"><Select value={tr.language} onChange={(e) => setTr({ ...tr, language: e.target.value })} options={[['', 'Detect automatically'], ['el', 'Greek'], ['en', 'English'], ['es', 'Spanish'], ['fr', 'French'], ['it', 'Italian']]} /></Field>
              <Field label="Mode"><Select value={tr.mode} onChange={(e) => setTr({ ...tr, mode: e.target.value })} options={[['new', 'Write lyrics and sections'], ['align', 'Only time my existing sections']]} /></Field>
            </div>
            {tr.mode === 'new' && sections.length > 0 && <p className="notice">This replaces the {sections.length} sections you have. Choose "Only time my existing sections" to keep them.</p>}
            <p className="fineprint">About $0.006 per minute of audio. A song kept as its WAV is sent to Whisper as an MP3 made on this device; the stored file stays as it is.</p>
          </div>
        </Modal>
      )}

      {paste && (
        <Modal open wide title="Paste the full lyrics" onClose={() => setPaste(null)}
          footer={<><Button variant="ghost" onClick={() => setPaste(null)}>Cancel</Button><Button variant="primary" onClick={fromPaste}>Create sections</Button></>}>
          <div className="stack">
            <p className="small muted">Leave a blank line between sections (verse, chorus…). Each block becomes a section with a provisional time; you fix the times while the song plays.</p>
            <Textarea rows={14} autoFocus value={paste.text} onChange={(e) => setPaste({ text: e.target.value })} />
          </div>
        </Modal>
      )}
      {audioChoice}
    </div>
  )
}
