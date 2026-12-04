/* A delivery's files read by their names (Alex, 4 Dec 2026): "Artist - Song (Youtube).mp4", "(HDTV)", "(OutNow Post)",
   "(Trailer Reel)"... When every file is the same song with a version in brackets, the page shows the song once and
   each file as its version with a sign: the screen it is for (YouTube, TV, Spotify, square post, upright story / reel)
   and a tag for what it is (Out Now, Trailer). The file itself keeps its full name. */
const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

function dist(a, b) {
  if (a === b) return 0
  const m = a.length, n = b.length
  let prev = Array.from({ length: n + 1 }, (_, j) => j)
  for (let i = 1; i <= m; i++) {
    const cur = [i]
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
    prev = cur
  }
  return prev[n]
}

// what screen a version is for, read from the words in its brackets
function screenOf(w) {
  if (/\b(you ?tube|yo?t?u?u?be|yt)\b|youtube|yotuube|youtub/.test(w)) return { key: 'youtube', label: 'YouTube' }
  if (/\bspotify\b|canvas/.test(w)) return { key: 'spotify', label: 'Spotify' }
  if (/\bhd ?tv\b|\btv\b/.test(w)) return { key: 'tv', label: 'HDTV' }
  if (/\bstory\b|\bstories\b/.test(w)) return { key: 'upright', label: 'Story' }
  if (/\breels?\b|vertical|9 ?x ?16|tiktok|shorts?\b/.test(w)) return { key: 'upright', label: /tiktok/.test(w) ? 'TikTok' : /shorts?/.test(w) ? 'Shorts' : 'Reel' }
  if (/\bposts?\b|square|1 ?x ?1|4 ?x ?5|feed/.test(w)) return { key: 'square', label: 'Post' }
  return null
}
const tagOf = (w) => (/out ?now/.test(w) ? 'outnow' : /trailer|teaser/.test(w) ? 'trailer' : /\bpromo\b/.test(w) ? 'promo' : '')
// what else the brackets say (Clean, Logos, Framed Logos), kept after the label
const extraOf = (inside) => inside.replace(/out ?now|trailer|teaser|promo|you ?tube|yotuube|hd ?tv|spotify|canvas|story|stories|reels?|posts?|\d+/gi, ' ').replace(/\s+/g, ' ').trim()

export function readName(name) {
  const s = String(name || '')
  const dot = s.lastIndexOf('.')
  const ext = dot > 0 && s.length - dot <= 6 ? s.slice(dot + 1) : ''
  const stem = ext ? s.slice(0, dot) : s
  const open = stem.indexOf(' (')
  const base = (open > 0 ? stem.slice(0, open) : stem).trim()
  const inside = [...stem.matchAll(/\(([^)]*)(?:\)|$)/g)].map((m) => m[1]).filter((x) => !/^\s*\d+\s*$/.test(x)).join(' ')
  const w = fold(inside)
  const screen = screenOf(w)
  const tag = tagOf(w)
  const extra = screen ? extraOf(inside) : ''
  const label = screen ? [screen.label, extra].filter(Boolean).join(' ') : (inside.replace(/out ?now|trailer|teaser|promo/gi, '').trim() || inside.trim())
  return { base, ext: ext.toUpperCase(), screen: screen?.key || 'file', label, tag, known: !!(screen || tag) }
}

// the whole list, or null when the files are not one song in versions
export function readDelivery(files) {
  if (!files || files.length < 2) return null
  const rows = files.map((f) => ({ f, ...readName(f.name) }))
  if (rows.some((r) => !r.known || !r.label)) return null
  // the song's name as most of the files spell it; a file a few letters off it still counts (a typo)
  const count = new Map()
  rows.forEach((r) => count.set(r.base, (count.get(r.base) || 0) + 1))
  const title = [...count.entries()].sort((a, b) => b[1] - a[1])[0][0]
  const t = fold(title)
  if (rows.some((r) => dist(fold(r.base), t) > Math.max(3, Math.round(t.length * 0.12)))) return null
  // one list, no headings (Alex, 4 Dec): YouTube, HDTV, then Out Now Post / Story, then Trailer Post / Reel
  const order = { youtube: 0, tv: 1, spotify: 2, square: 3, upright: 4, file: 5 }
  const tagRank = { '': 0, outnow: 1, trailer: 2, promo: 3 }
  const tagWord = { outnow: 'Out Now', trailer: 'Trailer', promo: 'Promo' }
  rows.forEach((r) => { if (r.tag) r.label = `${tagWord[r.tag]} ${r.screen === 'file' ? '' : r.label}`.trim() })
  rows.sort((a, b) => tagRank[a.tag] - tagRank[b.tag] || order[a.screen] - order[b.screen] || a.label.localeCompare(b.label))
  const groups = [{ key: '', name: '', rows }]
  return { title, groups }
}
