import { useEffect, useMemo, useState } from 'react'

/* A project's song (Alex, 18 Nov: "if we pressed play and I change tab, say to Budget, leave it playing"). Each open
   project has its own <audio> on the page itself, not in the Overview, so Overview can go and come back while it plays.
   Since 4 Dec 2026 a song that is playing goes on across the whole hub, with components/MiniPlayer.jsx at the foot
   wherever the page is not that song's project; and since 5 Dec (Alex: "let it go on until you put another song on or
   close it") opening another project does not stop it either: the song that plays is the `owner`, and it changes only
   when another project's song starts, or the mini player's X closes it. A paused song stops when its project is left. */
const els = new Map() // project id -> its <audio>
let owner = ''
const titles = new Map()
const tell = () => window.dispatchEvent(new Event('tml-audio'))
export const setAudioProject = (projectId, title) => { if (titles.get(projectId) !== title) { titles.set(projectId, title || ''); if (owner === projectId) tell() } }
function drop(projectId) {
  const a = els.get(projectId)
  if (!a) return
  a.pause(); a.removeAttribute('src'); a.load(); a.remove()
  els.delete(projectId)
  if (owner === projectId) owner = ''
  tell()
}
function audioFor(projectId) {
  let a = els.get(projectId)
  if (!a) {
    a = document.createElement('audio')
    a.preload = 'metadata'
    a.style.display = 'none'
    document.body.appendChild(a)
    els.set(projectId, a)
    // this project's song starts: it is the one playing now, the other one stops
    a.addEventListener('play', () => {
      const before = owner
      owner = projectId
      if (before && before !== projectId) { if (leftProjects.has(before)) drop(before); else els.get(before)?.pause() }
      tell()
    })
  }
  leftProjects.delete(projectId)
  return a
}
// projects whose page was left while their song went on: their player goes with the song
const leftProjects = new Set()
export function leaveProjectAudio(projectId) {
  const a = els.get(projectId)
  if (!a) return
  if (owner === projectId && !a.paused && !a.ended) { leftProjects.add(projectId); tell(); return }
  drop(projectId)
}
export function stopProjectAudio() {
  const id = owner
  if (!id) return
  // closed from the mini player: on the project's own page the player stays, only stopped
  if (leftProjects.has(id)) { leftProjects.delete(id); drop(id) } else { els.get(id)?.pause(); owner = ''; tell() }
}
/* what is playing, for the mini player: null while nothing is */
export function useNowPlaying() {
  const [, bump] = useState(0)
  const a = owner ? els.get(owner) : null
  useEffect(() => {
    const on = () => bump((n) => n + 1)
    window.addEventListener('tml-audio', on)
    const evs = ['play', 'pause', 'ended', 'timeupdate', 'durationchange', 'emptied']
    evs.forEach((e) => a?.addEventListener(e, on))
    return () => { window.removeEventListener('tml-audio', on); evs.forEach((e) => a?.removeEventListener(e, on)) }
  }, [a])
  if (!a || !a.getAttribute('src')) return null
  return { audio: a, projectId: owner, title: titles.get(owner) || '', playing: !a.paused && !a.ended, time: a.currentTime || 0, duration: Number.isFinite(a.duration) ? a.duration : 0 }
}

/* the shared player, given the track and its link; a playing song is never cut by a fresh link to the same track */
export function useProjectAudio(projectId, trackId, url, onError) {
  const a = useMemo(() => audioFor(projectId), [projectId])
  useEffect(() => {
    if (!url) return
    if (a.dataset.track !== String(trackId) || (a.paused && a.getAttribute('src') !== url)) {
      a.dataset.track = String(trackId)
      a.src = url
    }
  }, [a, trackId, url])
  useEffect(() => {
    if (!onError) return undefined
    a.addEventListener('error', onError)
    return () => a.removeEventListener('error', onError)
  }, [a, onError])
  return a
}
