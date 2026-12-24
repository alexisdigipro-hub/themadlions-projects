/* What the document and the spreadsheet share since 24 Dec 2026 (Alex: "it is still 1990 in here"): the line icons, a
   round tool, and a small panel that opens under a tool. The tools stand in one capsule floating over the page
   (.ot-bar, end of styles.css); what is chosen once in a while (style, colour, alignment, format) lives in a panel. */
export const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }
const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
export const ICON = {
  bold: svg('<path d="M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"/>'),
  italic: svg('<path d="M10 5h7M7 19h7M14 5l-4 14"/>'),
  underline: svg('<path d="M7 4v7a5 5 0 0 0 10 0V4M5 20h14"/>'),
  strike: svg('<path d="M4 12h16M16.5 7.5C16 5.8 14.3 5 12 5c-2.6 0-4.5 1.2-4.5 3.2 0 1 .4 1.7 1.2 2.3M7.3 16c.5 1.9 2.3 3 4.7 3 2.7 0 4.7-1.2 4.7-3.3 0-.6-.1-1.1-.4-1.5"/>'),
  left: svg('<path d="M4 6h16M4 12h10M4 18h13"/>'),
  center: svg('<path d="M4 6h16M7 12h10M5.5 18h13"/>'),
  right: svg('<path d="M4 6h16M10 12h10M7 18h13"/>'),
  bullets: svg('<path d="M9.5 6.500H20M9.5 12H20M9.5 17.500H20"/><path stroke-width="3" d="M4.5 6.500h.01M4.5 12h.01M4.5 17.500h.01"/>'),
  numbers: svg('<path d="M10 6.500h10M10 12h10M10 17.500h10M4 5l1.5-.8V9M4 14.800c.3-1 2.6-1 2.6.3 0 1-2.6 1.9-2.6 3.100h2.8"/>'),
  check: svg('<circle cx="6.5" cy="7" r="3"/><circle cx="6.5" cy="17" r="3"/><path d="m5.3 7 .9.9 1.5-1.700M13 7h7.500M13 17h7.5"/>'),
  table: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M3.5 9.500h17M3.5 14.500h17M9.5 9.500v10M15 9.500v10"/>'),
  picture: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 2.5-2.500L20 19"/>'),
  undo: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a5.5 5.5 0 0 1 0 11h-3"/>'),
  redo: svg('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a5.5 5.5 0 0 0 0 11h3"/>'),
  clear: svg('<path d="M6 5h12M12 5l-3 14M5 19h8M16 15l4 4M20 15l-4 4"/>'),
  fill: svg('<path d="m5 12.5 7-7 6.5 6.500a1.5 1.5 0 0 1 0 2.100L14 18.600a2 2 0 0 1-2.8 0L5 12.500zM12 5.5 9.5 3M5.5 13h13"/>'),
  sum: svg('<path d="M17.5 7V5H6.500l6 7-6 7h11v-2"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  minus: svg('<path d="M5 12h14"/>'),
  trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
  down: '<svg class="ot-down" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
}

/* The capsule: group() starts a new set of tools (a thin line between), tool() adds one, panel() a tool that opens
   something under it. Pressing any of them leaves the text or the cells selected. */
export function toolbar(label) {
  const bar = el('div', 'ot-bar')
  bar.setAttribute('role', 'toolbar')
  bar.setAttribute('aria-label', label)
  let into = null
  let close = null
  const group = () => { into = el('span', 'ot-group'); bar.appendChild(into) }
  const tool = (html, title, fn, cls = '') => {
    const b = el('button', `ot-btn ${cls}`)
    b.type = 'button'
    b.innerHTML = html
    b.title = title
    b.setAttribute('aria-label', title)
    b.addEventListener('mousedown', (e) => e.preventDefault())
    b.addEventListener('click', fn)
    into.appendChild(b)
    return b
  }
  const panel = (html, title, fill, cls = '') => {
    const b = tool(html, title, (e) => {
      if (close) { const mine = close.of === b; close(); if (mine) return }
      const box = el('div', 'ot-panel')
      box.setAttribute('role', 'dialog')
      box.setAttribute('aria-label', title)
      box.addEventListener('mousedown', (ev) => ev.preventDefault())
      const outside = (ev) => { if (!box.contains(ev.target) && !b.contains(ev.target)) close?.() }
      const key = (ev) => { if (ev.key === 'Escape') { ev.stopPropagation(); close?.(); b.focus() } }
      close = () => {
        box.remove(); b.classList.remove('open'); b.setAttribute('aria-expanded', 'false')
        document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', key, true); window.removeEventListener('resize', close)
        close = null
      }
      close.of = b
      fill(box, () => close?.())
      document.body.appendChild(box)
      const r = b.getBoundingClientRect(), w = box.offsetWidth
      box.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`
      box.style.top = `${Math.min(r.bottom + 10, window.innerHeight - box.offsetHeight - 8)}px`
      b.classList.add('open')
      b.setAttribute('aria-expanded', 'true')
      document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', key, true); window.addEventListener('resize', close)
      if (e.detail === 0) box.querySelector('button')?.focus() // opened from the keyboard
    }, cls)
    b.setAttribute('aria-haspopup', 'dialog')
    b.setAttribute('aria-expanded', 'false')
    return b
  }
  return { bar, group, tool, panel, destroy: () => close?.() }
}

/* a line of a panel: a word (in its own look) or an icon with its word, a dot at the chosen one */
export function choice(box, { html = '', text = '', on = false, cls = '', title = '' }, fn) {
  const b = el('button', `ot-choice ${cls}${on ? ' on' : ''}`)
  b.type = 'button'
  b.innerHTML = html
  if (text) b.appendChild(el('span', '', text))
  if (title) { b.title = title; b.setAttribute('aria-label', title) }
  if (on) b.setAttribute('aria-current', 'true')
  b.addEventListener('click', fn)
  box.appendChild(b)
  return b
}
