import { useEffect, useMemo, useState } from 'react'

/* One player for the song of the project open (Alex, 18 Nov: "if we pressed play and I change tab, say to Budget,
   leave it playing, as long as we are in the project"). The <audio> lives on the page itself, not in the Overview,
   so Overview can go and come back while it plays; Project.jsx stops it when the project is left. */
let el = null
let owner = ''
const titles = new Map()
/* Since 4 Dec 2026 (Alex: "a song playing in a project plays on across the whole hub; leaving the project, a small slim
   player shows and it goes on"): leaving a project keeps a song that is playing (leaveProjectAudio), and Layout shows
   components/MiniPlayer.jsx wherever the open page is not that project. A song that is paused when the project is left
   stops as before. Opening another project still hands the player to that project. */
const tell = () => window.dispatchEvent(new Event('tml-audio'))
export const setAudioProject = (projectId, title) => { if (titles.get(projectId) !== title) { titles.set(projectId, title || ''); if (owner === projectId) tell() } }
export function leaveProjectAudio() {
  if (el && owner && !el.paused && !el.ended) { tell(); return }
  stopProjectAudio()
}
/* what is playing, for the mini player: null while nothing is loaded */
export function useNowPlaying() {
  const [, bump] = useState(0)
  useEffect(() => {
    const on = () => bump((n) => n + 1)
    window.addEventListener('tml-audio', on)
    const evs = ['play', 'pause', 'ended', 'timeupdate', 'durationchange', 'emptied']
    const a = el
    evs.forEach((e) => a?.addEventListener(e, on))
    return () => { window.removeEventListener('tml-audio', on); evs.forEach((e) => a?.removeEventListener(e, on)) }
  }, [el])
  if (!el || !owner || !el.getAttribute('src')) return null
  return { audio: el, projectId: owner, title: titles.get(owner) || '', playing: !el.paused && !el.ended, time: el.currentTime || 0, duration: Number.isFinite(el.duration) ? el.duration : 0 }
}
function audioFor(projectId) {
  if (!el) {
    el = document.createElement('audio')
    el.preload = 'metadata'
    el.style.display = 'none'
    document.body.appendChild(el)
    setTimeout(tell)
  }
  if (owner !== projectId) { el.pause(); el.removeAttribute('src'); delete el.dataset.track; el.load(); owner = projectId; setTimeout(tell) }
  return el
}
export function stopProjectAudio() {
  if (!el) return
  el.pause(); el.removeAttribute('src'); delete el.dataset.track; el.load(); owner = ''
  tell()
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
