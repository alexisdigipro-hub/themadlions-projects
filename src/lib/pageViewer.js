/* A PDF's pages shown inside the hub, over everything (Alex, 9 Dec: "the preview button does not work" on the iPhone:
   Safari and the Home Screen app block a new tab opened after the PDF is made, so the pages are shown here instead).
   Plain DOM, no React: any page can call it. Close goes back; Download saves the PDF itself. */

const CSS = `
.pv-over{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;background:rgba(12,13,16,.97);animation:pv-in .3s cubic-bezier(.2,.9,.25,1)}
.pv-over.out{animation:pv-out .22s cubic-bezier(.4,0,.6,1) forwards}
.pv-bar{flex:none;display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px 10px;color:#fff;border-bottom:1px solid rgba(255,255,255,.08)}
.pv-t{flex:1;min-width:0;text-align:center;font:600 14px/1.2 -apple-system,system-ui,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pv-b{flex:none;width:38px;height:38px;padding:0;display:grid;place-items:center;border-radius:50%;color:#fff;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.14);cursor:pointer;transition:scale .4s cubic-bezier(.25,1.6,.45,1)}
.pv-b:active{scale:.86;transition-duration:.08s}
.pv-b:disabled{opacity:.4}
.pv-pages{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:16px 12px calc(env(safe-area-inset-bottom,0px) + 24px);display:flex;flex-direction:column;align-items:center;gap:14px}
.pv-pages img{display:block;width:100%;max-width:900px;height:auto;border-radius:6px;box-shadow:0 12px 40px rgba(0,0,0,.5);background:#fff;animation:pv-page .4s cubic-bezier(.2,.9,.25,1) backwards}
.pv-pages img:nth-child(2){animation-delay:.06s}.pv-pages img:nth-child(n+3){animation-delay:.12s}
@keyframes pv-in{from{opacity:0;translate:0 40px}to{opacity:1;translate:0 0}}
@keyframes pv-out{to{opacity:0;translate:0 40px}}
@keyframes pv-page{from{opacity:0;scale:.96}to{opacity:1;scale:1}}
@media (prefers-reduced-motion:reduce){.pv-over,.pv-over.out,.pv-pages img{animation:none}}
`

const X = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>'
const DL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>'

// a phone or a tablet: where a new tab after an await does not open
export const previewInApp = () => {
  try { return window.matchMedia('(max-width: 820px), (pointer: coarse)').matches || window.navigator.standalone === true } catch { return false }
}

export function showPages(canvases, { title = '', onDownload } = {}) {
  if (!document.getElementById('pv-css')) {
    const s = document.createElement('style'); s.id = 'pv-css'; s.textContent = CSS; document.head.appendChild(s)
  }
  const over = document.createElement('div')
  over.className = 'pv-over'
  over.setAttribute('role', 'dialog')
  over.setAttribute('aria-label', title || 'Preview')
  const bar = document.createElement('div'); bar.className = 'pv-bar'
  const close = document.createElement('button'); close.type = 'button'; close.className = 'pv-b'; close.innerHTML = X; close.setAttribute('aria-label', 'Close')
  const t = document.createElement('div'); t.className = 'pv-t'; t.textContent = title
  const dl = document.createElement('button'); dl.type = 'button'; dl.className = 'pv-b'; dl.innerHTML = DL; dl.setAttribute('aria-label', 'Download PDF')
  bar.append(close, t)
  if (onDownload) bar.append(dl); else { const sp = document.createElement('span'); sp.style.width = '38px'; bar.append(sp) }
  const pages = document.createElement('div'); pages.className = 'pv-pages'
  for (const c of canvases) {
    const img = document.createElement('img')
    img.alt = ''
    img.src = c.toDataURL('image/jpeg', 0.9)
    pages.append(img)
  }
  over.append(bar, pages)
  const prevOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  const done = () => {
    over.classList.add('out')
    document.removeEventListener('keydown', key)
    setTimeout(() => { over.remove(); document.body.style.overflow = prevOverflow }, 220)
  }
  const key = (e) => { if (e.key === 'Escape') done() }
  close.onclick = done
  dl.onclick = async () => { dl.disabled = true; try { await onDownload() } finally { dl.disabled = false } }
  document.addEventListener('keydown', key)
  document.body.append(over)
}
