/* What goes wrong on people's screens is written down (Alex, 22 Dec 2026): any error the page does not catch, and any
   page that falls over (components/Guard.jsx). Kept in the activity table with action 'error': the message, where in
   the code, the page, the device and the build; never what someone wrote. Settings > Data > App errors lists them. */

// noise every browser makes and nothing of ours: a lost connection, a stopped fetch, the resize loop warning
const NOISE = /ResizeObserver loop|Failed to fetch|Load failed|NetworkError|AbortError|operation was aborted|cancelled|Script error\.?$|Non-Error promise rejection|NotAllowedError|play\(\) request|module script failed|dynamically imported module|timed out|Lock .* (stolen|released)/i
const sent = new Set()
const waiting = []
let send = null

const device = () => {
  const ua = navigator.userAgent || ''
  const os = /iPhone|iPad/.test(ua) ? `iOS ${(ua.match(/OS (\d+[_\d]*)/) || [])[1]?.replace(/_/g, '.') || ''}` : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : 'Other'
  const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : ''
  return `${os.trim()} ${br} ${window.innerWidth}×${window.innerHeight}`
}
const build = () => (document.querySelector('script[type="module"][src]')?.getAttribute('src') || '').split('/').pop()
// the page, without what comes after it (a client link's token is nobody else's business)
const page = () => { const h = window.location.hash.split('?')[0]; return /^#\/(d|ps|pj|e|inv|pr|n|o|s)\//.test(h) ? h.split('/').slice(0, 2).join('/') : h || '#/' }

export function reportError(err, extra = '') {
  try {
    const msg = String(err?.message || err || 'Unknown error').slice(0, 300)
    if (NOISE.test(msg) || NOISE.test(String(err?.name || ''))) return
    const stack = String(err?.stack || '').split('\n').filter((l) => /:\d+:\d+/.test(l)).slice(0, 6).map((l) => l.trim().replace(/https?:\/\/[^/]+/, '')).join('\n')
    const key = msg + stack.split('\n')[0]
    if (sent.has(key) || sent.size >= 8) return
    sent.add(key)
    const row = { action: 'error', target: 'app', target_name: msg, detail: [page(), device(), build(), stack, extra.trim().split('\n').slice(0, 5).join('\n')].filter(Boolean).join('\n').slice(0, 2500) }
    if (send) send(row)
    else if (waiting.length < 8) waiting.push(row)
  } catch { /* reporting must never break anything itself */ }
}

// the store hands over how to write a row once someone is signed in
export function installErrors(fn) {
  send = fn
  waiting.splice(0).forEach(fn)
  return () => { if (send === fn) send = null }
}

if (typeof window !== 'undefined') {
  window.addEventListener('error', (e) => { if (e.error || !e.target || e.target === window) reportError(e.error || e.message) })
  window.addEventListener('unhandledrejection', (e) => reportError(e.reason))
}
