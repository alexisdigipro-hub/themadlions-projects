// Cookies (Alex, 26 Dec 2026: "wherever it is needed, on everything we have made"). The site itself sets none, but the
// players of YouTube and Vimeo can keep things in the visitor's browser, and European law asks for a yes before that.
// So nothing of theirs loads until the visitor accepts, or presses play on one film (TMLCookies.film, below).
// A page asks with <script src="cookies.js" data-ask>; without data-ask it only gets the Cookies button in its footer,
// where the choice can be changed at any time. The answer is kept in this browser for six months ('tml_cookies'),
// which is itself allowed without asking. Films from pCloud set nothing and never wait.
// Use: TMLCookies.ok() before loading a player; the page hears 'tml-cookies' on document when the answer changes.
window.TMLCookies = (() => {
  const KEY = 'tml_cookies', KEEP = 183 * 864e5
  const me = document.currentScript, asks = !!me && me.hasAttribute('data-ask')
  const legal = me ? new URL('legal/site/#privacy', me.src).href : '/legal/site/#privacy'
  // the page inside Studio's own preview (themadlions.com/admin/) shows everything and asks nothing
  let framed = false
  try { framed = window.top !== window } catch (e) { framed = true }
  const studio = framed && /[?&](theme|nostats)=/.test(location.search)
  const TEXT = {
    en: { title: 'Cookies', body: 'Our films play from YouTube and Vimeo, which may keep cookies in your browser. May they play by themselves? If not, you choose film by film.', yes: 'Accept', no: 'Decline', more: 'Privacy', label: 'Cookies',
      film: (n) => `This film plays from ${n}, which may keep cookies in your browser.`, once: 'Play this film', always: 'Always play' },
    el: { title: 'Cookies', body: 'Οι ταινίες μας παίζουν από το YouTube και το Vimeo, που μπορεί να κρατούν cookies στον browser σου. Να παίζουν μόνες τους; Αν όχι, διαλέγεις ταινία ταινία.', yes: 'Αποδοχή', no: 'Απόρριψη', more: 'Απόρρητο', label: 'Cookies',
      film: (n) => `Η ταινία παίζει από το ${n}, που μπορεί να κρατήσει cookies στον browser σου.`, once: 'Παίξε την ταινία', always: 'Να παίζουν πάντα' },
  }
  const t = () => TEXT[document.documentElement.lang === 'el' ? 'el' : 'en']

  let answer = '' // 'yes', 'no', or '' while not asked (or asked more than six months ago)
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && (s.v === 'yes' || s.v === 'no') && Date.now() - s.at < KEEP) answer = s.v } catch (e) {}
  const ok = () => studio || answer === 'yes'
  function set(v) {
    const before = answer
    answer = v
    try { localStorage.setItem(KEY, JSON.stringify({ v, at: Date.now() })) } catch (e) {}
    hide()
    // taken back: the page opens again without the players that were already in it
    if (before === 'yes' && v === 'no') { location.reload(); return }
    document.dispatchEvent(new CustomEvent('tml-cookies', { detail: v }))
  }

  const css = document.createElement('style')
  css.textContent = '.ck{position:fixed;z-index:45;left:calc(20px + env(safe-area-inset-left));bottom:calc(20px + env(safe-area-inset-bottom));width:min(400px,calc(100vw - 40px));box-sizing:border-box;padding:20px 22px;border-radius:22px;text-align:left;'
    + 'background:color-mix(in srgb,var(--bg-2,#191b1f) 90%,transparent);color:var(--text,#f2f0ec);border:1px solid var(--glass-edge,rgba(255,255,255,.14));-webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%);box-shadow:0 18px 50px rgba(0,0,0,.35);animation:ck-in .35s ease both}'
    + '@keyframes ck-in{from{opacity:0;transform:translateY(14px)}}'
    + '.ck b{display:block;font-size:16px;font-weight:500;margin:0 0 6px}.ck p,.ck-film p{margin:0 0 16px;font-size:14.5px;line-height:1.5;opacity:.86}'
    + '.ck-row{display:flex;flex-wrap:wrap;gap:8px}'
    + '.ck-b{flex:1 1 auto;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;box-sizing:border-box;border-radius:999px;border:1px solid var(--glass-edge,rgba(255,255,255,.14));background:color-mix(in srgb,var(--hi,#fff) 10%,transparent);color:inherit;font:inherit;font-size:14.5px;font-weight:500;text-decoration:none;cursor:pointer;transition:background .2s,transform .2s}'
    + '.ck-b:hover{background:color-mix(in srgb,var(--hi,#fff) 18%,transparent)}.ck-b:active{transform:scale(.97)}.ck-b:focus-visible{outline:2px solid currentColor;outline-offset:2px}'
    + '.ck-b.quiet{flex:0 0 auto;background:none}'
    + '.ck-foot{flex:0 0 auto;min-height:32px;padding:0 14px;font-size:12.5px}'
    + 'footer nav:has(> .ck-foot){align-items:center}'
    + '.ck-film{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;box-sizing:border-box;background:#101114;color:#f2f0ec;--hi:#fff;--glass-edge:rgba(255,255,255,.18)}.ck-film p{max-width:420px}.ck-film .ck-row{justify-content:center}.ck-film .ck-b{flex:0 1 auto}'
    + '@media (max-width:560px){.ck{left:12px;right:12px;width:auto;bottom:calc(12px + env(safe-area-inset-bottom));padding:18px}.ck .ck-b{padding:0 13px;font-size:14px}.ck-film{padding:12px}.ck-film p{font-size:13.5px;margin-bottom:12px}}'
    + '@media (prefers-reduced-motion:reduce){.ck{animation:none}}@media print{.ck{display:none}}'
  document.head.appendChild(css)
  const button = (text, press, cls) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ck-b' + (cls ? ' ' + cls : ''); b.textContent = text; b.onclick = press; return b }

  let card = null
  function hide() { if (card) { card.remove(); card = null } }
  function ask() {
    hide()
    const x = t(), title = document.createElement('b'), p = document.createElement('p'), row = document.createElement('div'), more = document.createElement('a')
    card = document.createElement('section'); card.className = 'ck'; card.setAttribute('role', 'region'); card.setAttribute('aria-label', x.title)
    title.textContent = x.title; p.textContent = x.body; row.className = 'ck-row'
    more.className = 'ck-b quiet'; more.href = legal; more.textContent = x.more
    // the two answers look the same on purpose: the law wants No as easy as Yes
    row.append(button(x.no, () => set('no')), button(x.yes, () => set('yes')), more)
    card.append(title, p, row); document.body.appendChild(card)
    return card
  }

  // a film the visitor pressed: go() at once after a yes; otherwise the player says where the film comes from and waits
  function film(box, from, go) {
    if (ok()) { go(); return }
    const x = t(), w = document.createElement('div'), p = document.createElement('p'), row = document.createElement('div')
    w.className = 'ck-film'; row.className = 'ck-row'; p.textContent = x.film(from)
    const once = button(x.once, go)
    row.append(once, button(x.always, () => { set('yes'); go() })); w.append(p, row)
    box.innerHTML = ''; box.appendChild(w); once.focus({ preventScroll: true })
  }

  function ready() {
    if (framed) return
    const foot = document.querySelector('footer')
    if (foot) (foot.querySelector('.ft-co nav') || foot).appendChild(button(t().label, () => ask().querySelector('button').focus({ preventScroll: true }), 'ck-foot'))
    if (asks && !answer) ask()
    // EN | GR pressed while the card is open
    new MutationObserver(() => { if (card) ask() }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] })
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready()
  return { ok, ask, film }
})()
