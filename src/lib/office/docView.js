/* The document editor on the Office page (Alex, 8 Oct): a white A4-like page you type on, with a
   toolbar like Word's everyday one. Paragraph, Title, Heading, Subheading, Quote; bold, italic,
   underline, strike-through, a text colour; alignment; bullets, numbers and a checklist (a tap on
   its box ticks it); a table; a picture from the computer or phone (made smaller first); undo,
   redo and clear formatting. Plain DOM and the browser's own editing, no library. The HTML it
   keeps is what lib/office/docx.js turns into a Word file. */

const COLORS = ['', '#c0392b', '#d35400', '#b7950b', '#1e8449', '#1f618d', '#7d3c98', '#7f8c8d']
const COLOR_NAMES = { '#c0392b': 'Red', '#d35400': 'Orange', '#b7950b': 'Yellow', '#1e8449': 'Green', '#1f618d': 'Blue', '#7d3c98': 'Purple', '#7f8c8d': 'Grey' }
const hex = (rgb) => { const m = /(\d+)\D+(\d+)\D+(\d+)/.exec(rgb || ''); return m ? `#${m.slice(1, 4).map((x) => Number(x).toString(16).padStart(2, '0')).join('')}` : '' }
// the toolbar's line icons (Alex, 15 Oct: "every function in notes professional")
import { cleanHtml } from '../notes.js'
import { ICON as TOOL, choice, toolbar } from './tools.js'
const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const ICON = {
  left: svg('<path d="M4 6h16M4 10h10M4 14h16M4 18h10"/>'),
  centre: svg('<path d="M4 6h16M7 10h10M4 14h16M7 18h10"/>'),
  right: svg('<path d="M4 6h16M10 10h10M4 14h16M10 18h10"/>'),
  bullets: svg('<circle cx="5" cy="7" r="1.2" fill="currentColor"/><circle cx="5" cy="12" r="1.2" fill="currentColor"/><circle cx="5" cy="17" r="1.2" fill="currentColor"/><path d="M10 7h10M10 12h10M10 17h10"/>'),
  numbers: svg('<path d="M10 7h10M10 12h10M10 17h10"/><path d="M4 5.5 5.5 5v4M4 9h3M4 14.5c.4-.6 2.6-.8 2.6.5 0 1-2.6 1.8-2.6 3h2.8"/>'),
  check: svg('<rect x="3.5" y="4.5" width="6" height="6" rx="1.5"/><path d="m4.8 7.6 1.3 1.3 2.3-2.4M13 7.5h7.5M13 16.5h7.5"/><rect x="3.5" y="13.5" width="6" height="6" rx="1.5"/>'),
  table: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10M15 9.5v10"/>'),
  picture: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="m4 18 5-5 4 4 2.5-2.5L20 19"/>'),
  undo: svg('<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>'),
  redo: svg('<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>'),
  clear: svg('<path d="M6 5h12M12 5l-3 14M5 19h8M16 15l4 4M20 15l-4 4"/>'),
}
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e }

/* A picture as a data URL no wider than max px, so a phone photo does not make a 10 MB document. */
async function shrink(file, max = 1400) {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * k)
  c.height = Math.round(bmp.height * k)
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height)
  bmp.close?.()
  const png = file.type === 'image/png' && c.width * c.height < 600 * 600
  return { src: c.toDataURL(png ? 'image/png' : 'image/jpeg', 0.85), w: c.width, h: c.height }
}

export function mountDoc(root, html, { onChange, readOnly = false, studio = false } = {}) {
  root.replaceChildren()
  root.classList.add('xd')
  root.classList.toggle('xd-studio', studio)
  const bar = el('div', 'xd-bar')
  const page = el('div', 'xd-page')
  page.contentEditable = readOnly ? 'false' : 'true'
  page.spellcheck = true
  // cleaned on the way in: a document made or uploaded by another member can never carry a script, a handler or a
  // javascript: link (security review, 25 Nov)
  page.innerHTML = cleanHtml(html) || '<p><br></p>'
  try { document.execCommand('defaultParagraphSeparator', false, 'p') } catch {} // new lines as <p>, not <div>
  const wrap = el('div', 'xd-scroll')
  wrap.appendChild(page)
  root.append(bar, wrap)

  let timer = null
  // what is kept: the page, without the invisible characters inline() leaves at the cursor
  const clean = () => page.innerHTML.replace(/\u200B/g, '')
  const changed = () => { count(); clearTimeout(timer); timer = setTimeout(() => onChange?.(clean()), 300) }
  /* Where the cursor was, kept as it moves (Alex, 15 Oct: bullets and text "went elsewhere" on the
     iPhone): a tap on a toolbar button or the ¶ menu takes the focus off the page, and page.focus()
     alone puts the cursor back at the very start, so a list landed on the first line. Every command
     first puts the cursor back where it was. */
  let saved = null
  const keep = () => { const s = window.getSelection(); if (s && s.rangeCount && page.contains(s.anchorNode)) saved = s.getRangeAt(0).cloneRange() }
  const restore = () => {
    // still writing on the page: the cursor is where it is (the kept one can lag behind the last letters)
    if (document.activeElement === page && page.contains(window.getSelection()?.anchorNode)) return
    page.focus()
    if (!saved || !page.contains(saved.startContainer)) return
    const s = window.getSelection()
    s.removeAllRanges()
    s.addRange(saved)
  }
  const exec = (cmd, value = null) => { restore(); document.execCommand(cmd, false, value); tidy(); keep(); changed(); refresh() }
  /* Bold, italic, underline, strike-through and colour with nothing selected (Alex, 15 Oct: strike-through
     would not go off, the text kept coming out struck): at the end of struck text the iPhone keeps typing
     inside it whatever the button says. So an invisible character goes in at the cursor, the command is
     applied to it, and the cursor sits after it: what is typed next carries exactly what the button shows. */
  const inline = (cmd, value = null) => {
    restore()
    const s = window.getSelection()
    if (s && s.rangeCount && s.isCollapsed) {
      const z = document.createTextNode('\u200B')
      s.getRangeAt(0).insertNode(z)
      const r = document.createRange()
      r.selectNodeContents(z)
      s.removeAllRanges()
      s.addRange(r)
      document.execCommand(cmd, false, value)
      const after = window.getSelection()
      if (after.rangeCount) after.collapseToEnd()
    } else document.execCommand(cmd, false, value)
    tidy(); keep(); changed(); refresh()
  }
  /* A list started on a title, a heading or a quote: the browser puts the list inside it (<h1><ul>…),
     and the text scatters. The line becomes a plain paragraph first, then the list. */
  const listCmd = (cmd) => {
    restore()
    const b = currentBlock()
    // the cursor is where the line now is: going through exec would put back the spot kept inside the
    // old heading, which the browser has just replaced
    if (b && /^(H[1-6]|BLOCKQUOTE)$/.test(b.tagName)) document.execCommand('formatBlock', false, '<p>')
    // Chrome leaves the cursor before the first word of the new list: it goes back where it was
    const s = window.getSelection()
    const alone = s?.isCollapsed && s.anchorNode?.nodeType === 3 && s.anchorOffset > 0 // a cursor in words; a selection stays as the browser leaves it
    const n = alone ? lettersBefore(s.anchorNode, s.anchorOffset) : 0
    document.execCommand(cmd, false, null); tidy()
    if (alone) toLetter(n)
    keep(); changed(); refresh()
  }
  // the cursor's place counted in letters, which holds when the browser makes the line anew
  function lettersBefore(node, offset) { const r = document.createRange(); r.selectNodeContents(page); r.setEnd(node, offset); return r.toString().length }
  function toLetter(n) {
    const walk = document.createTreeWalker(page, NodeFilter.SHOW_TEXT)
    for (let t = walk.nextNode(); t; t = walk.nextNode()) { if (n <= t.length) { window.getSelection().collapse(t, n); return } n -= t.length }
  }
  /* The browser's list command can put a list inside a paragraph (<p><ul>…), which a paragraph
     cannot hold: such a paragraph is taken apart into its blocks, loose text in paragraphs of its own. */
  const BLOCKS = /^(UL|OL|TABLE|P|DIV|H[1-6]|BLOCKQUOTE)$/
  function tidy() {
    // moving a line takes the cursor off it (what was typed next went before the first word of a new list): it goes back
    const s = window.getSelection()
    const at = s?.rangeCount ? [s.anchorNode, s.anchorOffset, s.focusNode, s.focusOffset] : null
    let moved = false
    for (const p of [...page.querySelectorAll('p, h1, h2, h3, h4, h5, h6, blockquote')]) {
      if (![...p.children].some((c) => BLOCKS.test(c.tagName))) continue
      const parts = []
      let loose = null
      for (const c of [...p.childNodes]) {
        if (c.nodeType === 1 && BLOCKS.test(c.tagName)) { loose = null; parts.push(c) }
        else if (c.nodeType === 3 && !c.nodeValue.trim() && !loose) continue
        else { if (!loose) { loose = el(p.tagName === 'BLOCKQUOTE' ? 'p' : p.tagName.toLowerCase()); parts.push(loose) } loose.appendChild(c) }
      }
      p.replaceWith(...parts)
      moved = true
    }
    if (moved && at && page.contains(at[0]) && page.contains(at[2])) s.setBaseAndExtent(...at)
  }
  const btn = (label, title, fn, cls = '') => {
    const b = el('button', `xs-btn ${cls}`, label.startsWith('<svg') ? null : label)
    if (label.startsWith('<svg')) b.innerHTML = label
    b.setAttribute('aria-label', title)
    b.type = 'button'
    b.title = title
    b.addEventListener('mousedown', (e) => e.preventDefault()) // keep the text selected
    b.addEventListener('click', fn)
    bar.appendChild(b)
    return b
  }
  let bB, bI, bU, bS, bL, bC, bR, bUl, bOl, bUndo, bRedo, block, bStyle, bAlign, bColor
  const sep = () => bar.appendChild(el('span', 'xs-sep'))

  // the checklist and the table are built by hand: the browser's list command would merge a new
  // list into a list just above it
  const checklist = () => {
    restore()
    const inList = closest('ul')
    if (inList?.classList.contains('checklist')) {
      // off again: only the lines the cursor or the selection is on become text, the rest stay a list
      const r = window.getSelection().getRangeAt(0)
      const items = [...inList.children]
      const off = items.filter((li) => r.intersectsNode(li))
      const at = off[off.length - 1], node = r.endContainer, offset = r.endOffset
      let run = null, last = null
      for (const li of items) {
        if (off.includes(li)) { const p = el('p'); p.append(...li.childNodes); if (!p.firstChild) p.innerHTML = '<br>'; inList.before(p); run = null; if (li === at) last = p }
        else { if (!run) { run = el('ul', 'checklist'); inList.before(run) } run.appendChild(li) }
      }
      inList.remove()
      // the cursor stays where it was in its line
      if (node !== last && last.contains(node)) window.getSelection().collapse(node, offset)
      else caretIn(last, true)
    } else {
      const blockEl = currentBlock()
      const ul = el('ul', 'checklist')
      const li = el('li')
      li.dataset.checked = 'false'
      li.innerHTML = blockEl && (blockEl.tagName === 'P' || blockEl.tagName === 'DIV') ? (blockEl.innerHTML || '<br>') : '<br>'
      ul.appendChild(li)
      if (blockEl && (blockEl.tagName === 'P' || blockEl.tagName === 'DIV')) blockEl.replaceWith(ul)
      else placeAfter(blockEl, ul)
      caretIn(li, true)
    }
    changed(); refresh()
  }
  const insertTable = (cols, rows) => {
    restore()
    const t = el('table')
    const tb = el('tbody')
    for (let r = 0; r < rows; r++) { const tr = el('tr'); for (let c = 0; c < cols; c++) { const td = el('td'); td.innerHTML = '<br>'; tr.appendChild(td) } tb.appendChild(tr) }
    t.appendChild(tb)
    const after = el('p')
    after.innerHTML = '<br>'
    const blockEl = currentBlock()
    if (blockEl && (blockEl.tagName === 'P' || blockEl.tagName === 'DIV') && !blockEl.textContent.trim() && !blockEl.querySelector('img')) blockEl.replaceWith(t)
    else placeAfter(blockEl, t)
    t.after(after)
    caretIn(t.querySelector('td'))
    changed()
  }
  const picker = el('input')
  picker.type = 'file'
  picker.accept = 'image/*'
  picker.hidden = true
  picker.addEventListener('change', async () => {
    const f = picker.files?.[0]
    picker.value = ''
    if (!f) return
    try {
      const { src, w } = await shrink(f)
      exec('insertHTML', `<img src="${src}" width="${Math.min(w, 600)}" alt="">`)
    } catch { alert('Could not read that picture.') }
  })
  root.appendChild(picker)
  /* The Office page's own tools (Alex, 24 Dec 2026): one capsule over the page. Notes keeps the row it had. */
  const STYLES = [['p', 'Text'], ['h1', 'Title'], ['h2', 'Heading'], ['h3', 'Subheading'], ['blockquote', 'Quote']]
  const ALIGN = [['left', 'Left', 'justifyLeft'], ['center', 'Centre', 'justifyCenter'], ['right', 'Right', 'justifyRight']]
  const tools = studio && !readOnly ? toolbar('Text tools') : null
  if (tools) {
    const { group, tool, panel } = tools
    group()
    bStyle = panel(`<span class="ot-word">Text</span>${TOOL.down}`, 'Style of the line', (box, close) => {
      for (const [v, l] of STYLES) choice(box, { text: l, on: bStyle.dataset.v === v, cls: `ot-style-${v}` }, () => { close(); exec('formatBlock', `<${v}>`) })
    }, 'ot-wide')
    group()
    bB = tool(TOOL.bold, 'Bold (Ctrl/Cmd+B)', () => inline('bold'))
    bI = tool(TOOL.italic, 'Italic (Ctrl/Cmd+I)', () => inline('italic'))
    bU = tool(TOOL.underline, 'Underline (Ctrl/Cmd+U)', () => inline('underline'))
    bS = tool(TOOL.strike, 'Strike-through', () => inline('strikeThrough'))
    bColor = panel('<span class="ot-a">A</span>', 'Text colour', (box, close) => {
      box.classList.add('ot-swatches')
      for (const c of COLORS) {
        const b = choice(box, { cls: 'ot-swatch', title: c ? COLOR_NAMES[c] : 'Default colour', on: (bColor.dataset.v || '') === c }, () => { close(); inline('foreColor', c || getComputedStyle(page).color) })
        b.style.setProperty('--sw', c || 'var(--text)')
      }
    })
    group()
    bAlign = panel(TOOL.left, 'Alignment', (box, close) => {
      for (const [k, l, cmd] of ALIGN) choice(box, { html: TOOL[k], text: l, on: bAlign.dataset.v === k }, () => { close(); exec(cmd) })
    })
    bUl = tool(TOOL.bullets, 'Bullets', () => listCmd('insertUnorderedList'))
    bOl = tool(TOOL.numbers, 'Numbers', () => listCmd('insertOrderedList'))
    tool(TOOL.check, 'Checklist', checklist)
    group()
    panel(TOOL.table, 'Table', (box, close) => {
      // the table's size is pointed at on a small grid, no question to type an answer to
      const grid = el('div', 'ot-tgrid'), word = el('div', 'ot-tword', 'Pick a size')
      const light = (c, r) => { [...grid.children].forEach((x, i) => x.classList.toggle('on', i % 8 < c && Math.floor(i / 8) < r)); word.textContent = `${c} × ${r}` }
      for (let i = 0; i < 48; i++) {
        const c = (i % 8) + 1, r = Math.floor(i / 8) + 1
        const b = el('button')
        b.type = 'button'
        b.setAttribute('aria-label', `${c} columns, ${r} rows`)
        b.addEventListener('pointerenter', () => light(c, r))
        b.addEventListener('focus', () => light(c, r))
        b.addEventListener('click', () => { close(); insertTable(c, r) })
        grid.appendChild(b)
      }
      box.append(grid, word)
    })
    tool(TOOL.picture, 'Picture', () => { keep(); picker.click() })
    group()
    bUndo = tool(TOOL.undo, 'Undo (Ctrl/Cmd+Z)', () => exec('undo'))
    bRedo = tool(TOOL.redo, 'Redo', () => exec('redo'))
    tool(TOOL.clear, 'Clear formatting', () => { exec('removeFormat'); exec('formatBlock', '<p>') })
    bar.replaceWith(tools.bar)
  } else if (studio) bar.remove()
  else {
    block = el('select', 'xs-fmt xd-block')
    for (const [v, l] of [['p', 'Paragraph'], ['h1', 'Title'], ['h2', 'Heading'], ['h3', 'Subheading'], ['blockquote', 'Quote']]) { const o = el('option', '', l); o.value = v; block.appendChild(o) }
    block.title = 'Paragraph style'
    block.addEventListener('change', () => exec('formatBlock', `<${block.value}>`))
    // the menu takes the focus when it opens: the cursor is kept right before that
    block.addEventListener('pointerdown', keep)
    block.addEventListener('focus', () => { if (!saved) keep() })
    // a ¶ the menu lies over, see-through, for a phone's round buttons (Alex, 15 Oct: "Paragraph" was cut);
    // elsewhere the wrapper takes no room (display: contents) and the ¶ is not shown
    const blockWrap = el('span', 'xd-block-wrap')
    blockWrap.appendChild(el('span', 'xd-block-ico', '¶'))
    blockWrap.appendChild(block)
    bar.appendChild(blockWrap)
    sep()
    bB = btn('B', 'Bold (Ctrl/Cmd+B)', () => inline('bold'), 'xs-b')
    bI = btn('I', 'Italic (Ctrl/Cmd+I)', () => inline('italic'), 'xs-i')
    bU = btn('U', 'Underline (Ctrl/Cmd+U)', () => inline('underline'), 'xd-u')
    bS = btn('S', 'Strike-through', () => inline('strikeThrough'), 'xd-s')
    const colors = el('span', 'xs-fills')
    for (const c of COLORS) {
      const s = el('button', 'xs-fill xd-color')
      s.type = 'button'
      s.title = c ? 'Text colour' : 'Default colour'
      s.style.background = c || 'transparent'
      if (!c) s.textContent = 'A'
      s.addEventListener('mousedown', (e) => e.preventDefault())
      s.addEventListener('click', () => inline('foreColor', c || getComputedStyle(page).color))
      colors.appendChild(s)
    }
    bar.appendChild(colors)
    sep()
    bL = btn(ICON.left, 'Align left', () => exec('justifyLeft'))
    bC = btn(ICON.centre, 'Centre', () => exec('justifyCenter'))
    bR = btn(ICON.right, 'Align right', () => exec('justifyRight'))
    sep()
    bUl = btn(ICON.bullets, 'Bullets', () => listCmd('insertUnorderedList'))
    bOl = btn(ICON.numbers, 'Numbers', () => listCmd('insertOrderedList'))
    btn(ICON.check, 'Checklist', checklist)
    btn(ICON.table, 'Table', () => {
      const m = /(\d+)\s*[x×*]\s*(\d+)/i.exec(prompt('Table size: columns x rows', '3 x 3') || '')
      if (m) insertTable(Math.max(1, Math.min(12, Number(m[1]))), Math.max(1, Math.min(60, Number(m[2])))); else restore()
    })
    btn(ICON.picture, 'Picture', () => { keep(); picker.click() })
    sep()
    bUndo = btn(ICON.undo, 'Undo (Ctrl/Cmd+Z)', () => exec('undo'))
    bRedo = btn(ICON.redo, 'Redo', () => exec('redo'))
    btn(ICON.clear, 'Clear formatting', () => { exec('removeFormat'); exec('formatBlock', '<p>') })
  }
  // the foot of the page: how many words, and how large the page is drawn (kept on this device; the file does not change)
  let words = null
  if (studio) {
    const foot = el('div', 'ot-foot')
    words = el('span', 'ot-words')
    let zoom = 0
    try { zoom = Number(localStorage.getItem('tml-doc-zoom')) || 0 } catch {}
    if (!zoom) zoom = wrap.clientWidth > 1500 ? 1.2 : 1
    const pct = el('button', 'ot-pct')
    const setZoom = (z, save = true) => {
      zoom = Math.max(0.5, Math.min(2, Math.round(z * 10) / 10))
      page.style.zoom = zoom
      pct.textContent = `${Math.round(zoom * 100)}%`
      if (save) try { localStorage.setItem('tml-doc-zoom', String(zoom)) } catch {}
    }
    const step = (html, title, d) => { const b = el('button'); b.innerHTML = html; b.title = title; b.setAttribute('aria-label', title); b.addEventListener('click', () => setZoom(zoom + d)); return b }
    pct.title = 'Back to 100%'
    pct.addEventListener('click', () => setZoom(1))
    const z = el('span', 'ot-zoom')
    z.append(step(TOOL.minus, 'Smaller', -0.1), pct, step(TOOL.plus, 'Larger', 0.1))
    z.querySelectorAll('button').forEach((b) => { b.type = 'button'; b.addEventListener('mousedown', (e) => e.preventDefault()) })
    foot.append(words, z)
    root.appendChild(foot)
    setZoom(zoom, false)
  }
  const count = () => {
    if (!studio) return
    const n = (page.innerText.replace(/\u200B/g, '').match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}'’-]*/gu) || []).length
    words.textContent = `${n.toLocaleString('en-GB')} ${n === 1 ? 'word' : 'words'}`
    page.classList.toggle('blank', !readOnly && !n && !page.querySelector('img, table, ul, ol') && page.children.length < 3)
  }
  if (readOnly && !studio) bar.querySelectorAll('button, select').forEach((b) => { b.disabled = true })

  // the page's own child that holds the cursor
  function currentBlock() {
    let n = window.getSelection()?.anchorNode
    if (!n || !page.contains(n)) return null
    while (n && n.parentNode !== page) n = n.parentNode
    return n && n.nodeType === 1 ? n : null
  }
  function placeAfter(ref, node) { if (ref) ref.after(node); else page.appendChild(node) }
  function caretIn(node, atEnd = false) {
    if (!node) return
    const r = document.createRange()
    r.selectNodeContents(node)
    r.collapse(!atEnd)
    const s = window.getSelection()
    s.removeAllRanges()
    s.addRange(r)
    page.focus()
  }
  function closest(tag) {
    const s = window.getSelection()
    let n = s && s.anchorNode
    while (n && n !== page) { if (n.nodeType === 1 && n.tagName.toLowerCase() === tag) return n; n = n.parentNode }
    return null
  }
  // the toolbar follows the cursor: B lights up inside bold text, the style list shows the block
  function refresh() {
    if ((studio && readOnly) || !page.contains(window.getSelection()?.anchorNode)) return
    const q = (c) => { try { return document.queryCommandState(c) } catch { return false } }
    bB.classList.toggle('on', q('bold'))
    bI.classList.toggle('on', q('italic'))
    bU.classList.toggle('on', q('underline'))
    bS.classList.toggle('on', q('strikeThrough'))
    if (!studio) {
      bL.classList.toggle('on', q('justifyLeft'))
      bC.classList.toggle('on', q('justifyCenter'))
      bR.classList.toggle('on', q('justifyRight'))
    }
    bUl.classList.toggle('on', q('insertUnorderedList'))
    bOl.classList.toggle('on', q('insertOrderedList'))
    const blk = ['h1', 'h2', 'h3', 'blockquote'].find((t) => closest(t)) || 'p'
    if (!studio) { block.value = blk; return }
    bStyle.dataset.v = blk
    bStyle.firstChild.textContent = STYLES.find(([v]) => v === blk)[1]
    const al = q('justifyCenter') ? 'center' : q('justifyRight') ? 'right' : 'left'
    if (bAlign.dataset.v !== al) { bAlign.dataset.v = al; bAlign.innerHTML = TOOL[al] }
    let c = ''
    try { c = hex(document.queryCommandValue('foreColor')) } catch {}
    bColor.dataset.v = COLORS.includes(c) ? c : ''
    bColor.style.setProperty('--sw', bColor.dataset.v || 'var(--text)')
  }
  const onSel = () => { keep(); refresh() }
  document.addEventListener('selectionchange', onSel)
  page.addEventListener('input', () => {
    tidy()
    // Enter in a ticked item copies its tick to the new, empty one: a new item starts unticked
    page.querySelectorAll('ul.checklist > li').forEach((li) => { if (!li.dataset.checked || (li.dataset.checked === 'true' && !li.textContent.trim())) li.dataset.checked = 'false' })
    changed()
  })
  page.addEventListener('keydown', (e) => {
    const mod = e.metaKey || e.ctrlKey
    if (mod && e.key.toLowerCase() === 's') e.preventDefault() // the page saves; the browser must not
    // Enter at the end of a title or heading starts a plain paragraph under it (Safari kept the title's
    // size for the next line, so the text under a note's title came out as a second title)
    if (e.key === 'Enter' && !e.shiftKey && !mod) {
      const b = currentBlock(), s = window.getSelection()
      // Enter on an empty line of a checklist leaves the list
      const item = closest('li')
      if (item && item.parentElement.classList.contains('checklist') && !item.textContent.replace(/\u200b/g, '').trim() && !item.querySelector('img') && s?.isCollapsed) { e.preventDefault(); checklist(); return }
      if (b && /^H[1-6]$/.test(b.tagName) && s?.isCollapsed) {
        const r = document.createRange(); r.selectNodeContents(b); r.setStart(s.anchorNode, s.anchorOffset)
        if (!r.toString().length) { e.preventDefault(); const p = el('p'); p.innerHTML = '<br>'; b.after(p); caretIn(p); keep(); changed() }
      }
    }
  })
  // a checklist's box: a click in the space left of the text ticks it
  page.addEventListener('click', (e) => {
    const li = e.target.closest?.('ul.checklist > li')
    if (!li || readOnly) return
    // the round box and a little round it (it was 4px wide, too small for a finger)
    const left = li.getBoundingClientRect().left
    if (e.clientX < left + 26) { li.dataset.checked = li.dataset.checked === 'true' ? 'false' : 'true'; changed() }
  })
  // pasting from the web or Word: keep the text and its simple marks, drop their fonts and sizes
  page.addEventListener('paste', (e) => {
    const htmlIn = e.clipboardData?.getData('text/html')
    if (!htmlIn) return
    e.preventDefault()
    const d = new DOMParser().parseFromString(htmlIn, 'text/html')
    d.querySelectorAll('script,style,meta,link,title,xml,o\\:p').forEach((x) => x.remove())
    d.body.querySelectorAll('*').forEach((x) => {
      const keepColor = x.style?.color
      for (const a of [...x.attributes]) if (!['href', 'src', 'colspan', 'rowspan', 'width'].includes(a.name)) x.removeAttribute(a.name)
      if (keepColor && x.tagName === 'SPAN') x.style.color = keepColor
    })
    document.execCommand('insertHTML', false, cleanHtml(d.body.innerHTML))
    changed()
  })

  count()
  return {
    getHtml: () => clean(),
    focus: () => page.focus(),
    destroy: () => { clearTimeout(timer); tools?.destroy(); document.removeEventListener('selectionchange', onSel); root.replaceChildren(); root.classList.remove('xd', 'xd-studio') },
  }
}
