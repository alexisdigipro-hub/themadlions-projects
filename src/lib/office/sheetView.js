/* The spreadsheet on the Office page (Alex, 8 Oct): plain DOM, no React and no library, so it
   stays quick with a few thousand cells. A formula bar, the grid with sticky column letters and row
   numbers, sheet tabs, and the everyday Excel moves: type to replace, Enter / Tab / arrows,
   double click or F2 to edit, Shift to select a range, drag to select, Delete to clear, copy and
   paste with Excel or Numbers (tab separated), Ctrl/Cmd+Z to undo, B / I, alignment, a fill
   colour, € / % / date formats, wider or narrower columns by dragging their edge. While typing a
   formula, a click on another cell puts its address in. */
import { addr, colName, display, makeEvaluator, parseAddr, readInput } from './formula.js'
import { MAX_COLS, MAX_ROWS, extent } from './xlsx.js'
import { ICON, choice, el, toolbar } from './tools.js'

const FILLS = ['', '#fff2cc', '#fde2e1', '#e2f0d9', '#ddebf7', '#ede4f5', '#f2f2f2']
const DEFAULT_W = 112
const FILL_NAMES = ['No fill', 'Yellow', 'Red', 'Green', 'Blue', 'Purple', 'Grey']
const FORMATS = [['', 'General', '1234.5'], ['eur', 'Euro', '€1,234.50'], ['pct', 'Percent', '12%'], ['date', 'Date', '24/12/2026']]
const ALIGN = [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']]
/* a filled cell's words: ink on a light fill, white on a dark one, whatever the hub wears */
const inkOn = (bg) => { const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(bg || ''); if (!m) return ''; const [r, g, b] = m.slice(1).map((x) => parseInt(x, 16)); return r * 0.3 + g * 0.59 + b * 0.11 > 140 ? '#1b1f27' : '#fff' }
const clone = (x) => JSON.parse(JSON.stringify(x))

export function mountSheet(root, book, { onChange, readOnly = false } = {}) {
  let wb = clone(book)
  let si = 0 // the sheet on show
  let sel = { r: 0, c: 0, r2: 0, c2: 0 }
  let editing = null // { r, c, input }
  const undo = []
  const redo = []
  const sheet = () => wb.sheets[si]
  const changed = () => { onChange?.(wb); }
  const remember = () => { undo.push(JSON.stringify(wb)); if (undo.length > 60) undo.shift(); redo.length = 0 }

  root.replaceChildren()
  root.classList.add('xs')
  // the tools, one capsule over the sheet (Alex, 24 Dec 2026), as the document's
  const { bar, group, tool, panel, destroy: closeTools } = toolbar('Sheet tools')
  const curCell = () => sheet().cells[addr(sel.c, sel.r)] || {}
  group()
  const bFmt = panel(`<span class="ot-word">General</span>${ICON.down}`, 'Number format', (box, close) => {
    for (const [v, l, eg] of FORMATS) choice(box, { text: l, on: (curCell().fmt || '') === v }, () => { close(); style('fmt', v) }).appendChild(el('small', '', eg))
  }, 'ot-wide')
  group()
  const bB = tool(ICON.bold, 'Bold (Ctrl/Cmd+B)', () => style('b'))
  const bI = tool(ICON.italic, 'Italic (Ctrl/Cmd+I)', () => style('i'))
  const bFill = panel(ICON.fill, 'Fill colour', (box, close) => {
    box.classList.add('ot-swatches')
    FILLS.forEach((f, i) => choice(box, { cls: `ot-swatch${f ? '' : ' none'}`, title: FILL_NAMES[i], on: (curCell().bg || '') === f }, () => { close(); style('bg', f) }).style.setProperty('--sw', f || 'transparent'))
  })
  const bAlign = panel(ICON.left, 'Alignment', (box, close) => {
    for (const [k, l] of ALIGN) choice(box, { html: ICON[k], text: l, on: curCell().al === k }, () => { close(); style('al', k) })
  })
  group()
  tool(ICON.sum, 'Sum of the cells above (or to the left)', () => autoSum())
  group()
  const bUndo = tool(ICON.undo, 'Undo (Ctrl/Cmd+Z)', () => doUndo())
  const bRedo = tool(ICON.redo, 'Redo', () => doRedo())
  if (!readOnly) root.appendChild(bar)

  // formula bar
  const fx = el('div', 'xs-fx')
  const nameBox = el('span', 'xs-name')
  const fxLabel = el('span', 'xs-fx-label', 'ƒx')
  const fxInput = el('input', 'xs-fx-input')
  fxInput.readOnly = readOnly
  fxInput.spellcheck = false
  fxInput.setAttribute('autocomplete', 'off')
  fx.append(nameBox, fxLabel, fxInput)
  root.appendChild(fx)

  // grid
  const scroll = el('div', 'xs-scroll')
  scroll.tabIndex = 0
  const table = el('table', 'xs-grid')
  // the chosen cells wear one rounded frame, drawn over them
  const frame = el('div', 'xs-range')
  scroll.append(table, frame)
  root.appendChild(scroll)

  // sheet tabs
  const foot = el('div', 'xs-foot')
  const tabs = el('div', 'xs-tabs')
  const stats = el('div', 'xs-stats')
  foot.append(tabs, stats)
  root.appendChild(foot)

  let rows = 0
  let cols = 0
  let cellEls = [] // [r][c] -> td

  function size() {
    const e = extent(sheet())
    rows = Math.min(MAX_ROWS, Math.max(60, e.rows + 20, sel.r2 + 10, sel.r + 10))
    cols = Math.min(MAX_COLS, Math.max(16, e.cols + 4, sel.c2 + 3, sel.c + 3))
  }
  function build() {
    size()
    table.replaceChildren()
    const cg = el('colgroup')
    const c0 = el('col'); c0.style.width = '44px'; cg.appendChild(c0)
    let total = 44
    for (let c = 0; c < cols; c++) { const w = sheet().cols?.[c] || DEFAULT_W; total += w; const col = el('col'); col.style.width = `${w}px`; cg.appendChild(col) }
    table.style.width = `${total}px` // a fixed table only keeps its column widths with its own width set
    table.appendChild(cg)
    const thead = el('thead')
    const hr = el('tr')
    hr.appendChild(el('th', 'xs-corner'))
    for (let c = 0; c < cols; c++) {
      const th = el('th', 'xs-colh', colName(c))
      th.dataset.c = c
      const grip = el('span', 'xs-grip')
      grip.dataset.c = c
      th.appendChild(grip)
      hr.appendChild(th)
    }
    thead.appendChild(hr)
    table.appendChild(thead)
    const tbody = el('tbody')
    cellEls = []
    for (let r = 0; r < rows; r++) {
      const tr = el('tr')
      const th = el('th', 'xs-rowh', String(r + 1))
      th.dataset.r = r
      tr.appendChild(th)
      const line = []
      for (let c = 0; c < cols; c++) {
        const td = el('td')
        td.dataset.r = r
        td.dataset.c = c
        tr.appendChild(td)
        line.push(td)
      }
      cellEls.push(line)
      tbody.appendChild(tr)
    }
    table.appendChild(tbody)
    paint()
    drawTabs()
  }
  // values and looks of every cell
  function paint() {
    const ev = makeEvaluator(wb)
    const s = sheet()
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const td = cellEls[r][c]
        const a1 = addr(c, r)
        const cell = s.cells[a1]
        if (!cell) { if (td.textContent || td.className) { td.textContent = ''; td.className = ''; td.removeAttribute('style') } continue }
        const v = cell.f != null ? ev.value(s.name, a1) : cell.v
        td.textContent = display(v, cell.fmt)
        const isNum = typeof v === 'number'
        td.className = `${cell.b ? 'b ' : ''}${cell.i ? 'i ' : ''}${typeof v === 'string' && v.startsWith('#') && cell.f != null ? 'err ' : ''}${cell.al ? `al-${cell.al}` : isNum ? 'al-right' : ''}`.trim()
        td.style.background = cell.bg || ''
        td.style.color = inkOn(cell.bg)
      }
    }
    markSelection()
  }
  function markSelection() {
    table.querySelectorAll('.sel, .xs-cur').forEach((x) => x.classList.remove('sel', 'xs-cur'))
    table.querySelectorAll('.hsel').forEach((x) => x.classList.remove('hsel'))
    const [r1, r2] = [Math.min(sel.r, sel.r2), Math.max(sel.r, sel.r2)]
    const [c1, c2] = [Math.min(sel.c, sel.c2), Math.max(sel.c, sel.c2)]
    for (let r = r1; r <= r2 && r < rows; r++) for (let c = c1; c <= c2 && c < cols; c++) cellEls[r][c].classList.add('sel')
    cellEls[sel.r]?.[sel.c]?.classList.add('xs-cur')
    drawFrame()
    for (let c = c1; c <= c2; c++) table.querySelector(`th.xs-colh[data-c="${c}"]`)?.classList.add('hsel')
    for (let r = r1; r <= r2; r++) table.querySelector(`th.xs-rowh[data-r="${r}"]`)?.classList.add('hsel')
    const a1 = addr(sel.c, sel.r)
    nameBox.textContent = r1 === r2 && c1 === c2 ? a1 : `${addr(c1, r1)}:${addr(c2, r2)}`
    const cell = sheet().cells[a1]
    if (document.activeElement !== fxInput) fxInput.value = cell ? (cell.f != null ? `=${cell.f}` : cell.v === true ? 'TRUE' : cell.v === false ? 'FALSE' : String(cell.v ?? '')) : ''
    const cur = cell || {}
    bB.classList.toggle('on', !!cur.b)
    bI.classList.toggle('on', !!cur.i)
    bAlign.innerHTML = ICON[cur.al] || ICON.left
    bAlign.classList.toggle('on', !!cur.al)
    bFill.style.setProperty('--sw', cur.bg || 'transparent')
    bFmt.firstChild.textContent = (FORMATS.find(([v]) => v === (cur.fmt || '')) || FORMATS[0])[1]
    sumUp(r1, r2, c1, c2)
    bUndo.disabled = readOnly || !undo.length
    bRedo.disabled = readOnly || !redo.length
  }
  function drawFrame() {
    const a = cellEls[Math.min(sel.r, sel.r2)]?.[Math.min(sel.c, sel.c2)]
    const z = cellEls[Math.min(rows - 1, Math.max(sel.r, sel.r2))]?.[Math.min(cols - 1, Math.max(sel.c, sel.c2))]
    if (!a || !z) return
    Object.assign(frame.style, { left: `${a.offsetLeft - 1}px`, top: `${a.offsetTop - 1}px`, width: `${z.offsetLeft + z.offsetWidth - a.offsetLeft + 1}px`, height: `${z.offsetTop + z.offsetHeight - a.offsetTop + 1}px` })
  }
  // what the chosen cells come to, at the foot
  function sumUp(r1, r2, c1, c2) {
    stats.replaceChildren()
    if (r1 === r2 && c1 === c2) return
    const ev = makeEvaluator(wb), s = sheet(), nums = []
    let full = 0, euro = 0
    for (const [a1, cell] of Object.entries(s.cells)) {
      const p = parseAddr(a1)
      if (!p || p.r < r1 || p.r > r2 || p.c < c1 || p.c > c2) continue
      const v = cell.f != null ? ev.value(s.name, a1) : cell.v
      if (v === '' || v == null) continue
      full++
      if (typeof v === 'number' && cell.fmt !== 'date') { nums.push(v); if (cell.fmt === 'eur') euro++ }
    }
    const sum = nums.reduce((x, y) => x + y, 0), show = (v) => display(Math.round(v * 100) / 100, euro === nums.length ? 'eur' : '')
    const put = (l, v) => { const x = el('span', '', `${l} `); x.appendChild(el('b', '', v)); stats.appendChild(x) }
    if (nums.length) { put('Sum', show(sum)); put('Average', show(sum / nums.length)) }
    if (full) put('Count', String(full))
  }
  function drawTabs() {
    tabs.replaceChildren()
    wb.sheets.forEach((s, i) => {
      const t = el('button', `xs-tab${i === si ? ' on' : ''}`, s.name)
      t.type = 'button'
      t.title = readOnly ? s.name : 'Double click to rename'
      t.addEventListener('click', () => { if (i !== si) { commitEdit(); si = i; sel = { r: 0, c: 0, r2: 0, c2: 0 }; build() } })
      if (!readOnly) t.addEventListener('dblclick', () => {
        const box = el('input', 'xs-tab-name')
        box.value = s.name
        box.maxLength = 31
        box.setAttribute('aria-label', 'Sheet name')
        let done = false
        const finish = (ok) => {
          if (done) return
          done = true
          const name = box.value.trim()
          if (ok && name && name !== s.name && !wb.sheets.some((x, j) => j !== i && x.name.toLowerCase() === name.toLowerCase())) { remember(); wb.sheets[i].name = name; changed() }
          drawTabs()
        }
        box.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Enter') finish(true); else if (e.key === 'Escape') finish(false) })
        box.addEventListener('blur', () => finish(true))
        t.replaceWith(box)
        box.focus(); box.select()
      })
      tabs.appendChild(t)
    })
    if (readOnly) return
    const add = el('button', 'xs-round')
    add.innerHTML = ICON.plus
    add.setAttribute('aria-label', 'New sheet')
    add.type = 'button'
    add.title = 'New sheet'
    add.addEventListener('click', () => {
      remember()
      let n = wb.sheets.length + 1
      while (wb.sheets.some((x) => x.name === `Sheet${n}`)) n++
      wb.sheets.push({ name: `Sheet${n}`, cells: {}, cols: {} })
      si = wb.sheets.length - 1
      sel = { r: 0, c: 0, r2: 0, c2: 0 }
      build(); changed()
    })
    tabs.appendChild(add)
    if (wb.sheets.length > 1) {
      const del = el('button', 'xs-round del')
      del.innerHTML = ICON.trash
      del.title = 'Delete this sheet'
      del.setAttribute('aria-label', 'Delete this sheet')
      del.type = 'button'
      del.addEventListener('click', () => {
        if (!confirm(`Delete the sheet "${sheet().name}"?`)) return
        remember(); wb.sheets.splice(si, 1); si = Math.max(0, si - 1); build(); changed()
      })
      tabs.appendChild(del)
    }
  }

  // ---------- changing cells ----------
  function setRaw(r, c, raw) {
    const a1 = addr(c, r)
    const old = sheet().cells[a1] || {}
    const parsed = readInput(raw)
    const look = { b: old.b, i: old.i, al: old.al, bg: old.bg, fmt: parsed?.fmt || old.fmt }
    Object.keys(look).forEach((k) => look[k] === undefined && delete look[k])
    if (!parsed && !look.bg && !look.b && !look.i && !look.al) delete sheet().cells[a1]
    else sheet().cells[a1] = { ...look, ...(parsed ? { ...(parsed.f != null ? { f: parsed.f } : { v: parsed.v }) } : { v: '' }) }
  }
  function rangeCells(fn) {
    for (let r = Math.min(sel.r, sel.r2); r <= Math.max(sel.r, sel.r2); r++) for (let c = Math.min(sel.c, sel.c2); c <= Math.max(sel.c, sel.c2); c++) fn(r, c, addr(c, r))
  }
  function style(key, value) {
    if (readOnly) return
    commitEdit()
    remember()
    const cur = sheet().cells[addr(sel.c, sel.r)] || {}
    const next = key === 'b' || key === 'i' ? !cur[key] : key === 'al' && cur.al === value ? '' : value
    rangeCells((r, c, a1) => {
      const cell = sheet().cells[a1] || { v: '' }
      if (next) cell[key] = next; else delete cell[key]
      sheet().cells[a1] = cell
    })
    paint(); changed()
  }
  function clearRange() {
    if (readOnly) return
    remember()
    rangeCells((r, c, a1) => {
      const cell = sheet().cells[a1]
      if (!cell) return
      const keep = { b: cell.b, i: cell.i, al: cell.al, bg: cell.bg, fmt: cell.fmt }
      Object.keys(keep).forEach((k) => !keep[k] && delete keep[k])
      if (Object.keys(keep).length) sheet().cells[a1] = { ...keep, v: '' }
      else delete sheet().cells[a1]
    })
    paint(); changed()
  }
  function autoSum() {
    if (readOnly) return
    commitEdit()
    const { r, c } = sel
    let top = r - 1
    while (top >= 0 && typeof cellValue(top, c) === 'number') top--
    if (top < r - 1) { remember(); setRaw(r, c, `=SUM(${addr(c, top + 1)}:${addr(c, r - 1)})`); paint(); changed(); return }
    let left = c - 1
    while (left >= 0 && typeof cellValue(r, left) === 'number') left--
    if (left < c - 1) { remember(); setRaw(r, c, `=SUM(${addr(left + 1, r)}:${addr(c - 1, r)})`); paint(); changed() }
  }
  function cellValue(r, c) {
    const a1 = addr(c, r)
    const cell = sheet().cells[a1]
    if (!cell) return ''
    return cell.f != null ? makeEvaluator(wb).value(sheet().name, a1) : cell.v
  }
  function doUndo() { if (!undo.length) return; commitEdit(); redo.push(JSON.stringify(wb)); wb = JSON.parse(undo.pop()); si = Math.min(si, wb.sheets.length - 1); build(); changed() }
  function doRedo() { if (!redo.length) return; undo.push(JSON.stringify(wb)); wb = JSON.parse(redo.pop()); si = Math.min(si, wb.sheets.length - 1); build(); changed() }

  // ---------- editing a cell in place ----------
  function startEdit(initial) {
    if (readOnly) return
    const td = cellEls[sel.r]?.[sel.c]
    if (!td) return
    const cell = sheet().cells[addr(sel.c, sel.r)]
    const input = el('input', 'xs-edit')
    input.spellcheck = false
    input.setAttribute('autocomplete', 'off')
    input.value = initial != null ? initial : cell ? (cell.f != null ? `=${cell.f}` : String(cell.v ?? '')) : ''
    const rect = td.getBoundingClientRect()
    const box = scroll.getBoundingClientRect()
    input.style.left = `${rect.left - box.left + scroll.scrollLeft}px`
    input.style.top = `${rect.top - box.top + scroll.scrollTop}px`
    input.style.minWidth = `${rect.width}px`
    input.style.height = `${rect.height}px`
    scroll.appendChild(input)
    editing = { r: sel.r, c: sel.c, input }
    input.focus()
    input.setSelectionRange(input.value.length, input.value.length)
    input.addEventListener('input', () => { fxInput.value = input.value })
    input.addEventListener('keydown', (e) => {
      e.stopPropagation() // the grid's own keys must not act on this key too
      if (e.key === 'Enter') { e.preventDefault(); commitEdit(); move(e.shiftKey ? -1 : 1, 0) }
      else if (e.key === 'Tab') { e.preventDefault(); commitEdit(); move(0, e.shiftKey ? -1 : 1) }
      else if (e.key === 'Escape') { e.preventDefault(); cancelEdit() }
    })
    input.addEventListener('blur', () => setTimeout(() => { if (editing?.input === input && document.activeElement !== fxInput) commitEdit() }, 0))
  }
  function commitEdit() {
    if (!editing) return
    const { r, c, input } = editing
    editing = null
    input.remove()
    const before = sheet().cells[addr(c, r)]
    const now = input.value
    const was = before ? (before.f != null ? `=${before.f}` : String(before.v ?? '')) : ''
    if (now !== was) { remember(); setRaw(r, c, now); size(); if (r >= rows - 5 || c >= cols - 2) build(); else paint(); changed() }
    scroll.focus({ preventScroll: true })
  }
  function cancelEdit() {
    if (!editing) return
    editing.input.remove()
    editing = null
    markSelection()
    scroll.focus({ preventScroll: true })
  }
  const editingFormula = () => { const v = editing ? editing.input.value : document.activeElement === fxInput ? fxInput.value : ''; return v.startsWith('=') ? (editing ? editing.input : fxInput) : null }

  function move(dr, dc, extend = false) {
    const r = Math.max(0, Math.min(MAX_ROWS - 1, (extend ? sel.r2 : sel.r) + dr))
    const c = Math.max(0, Math.min(MAX_COLS - 1, (extend ? sel.c2 : sel.c) + dc))
    if (extend) { sel.r2 = r; sel.c2 = c } else sel = { r, c, r2: r, c2: c }
    if (r >= rows - 3 || c >= cols - 1) build(); else markSelection()
    cellEls[extend ? sel.r2 : sel.r]?.[extend ? sel.c2 : sel.c]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  // ---------- events ----------
  let dragging = false
  table.addEventListener('mousedown', (e) => {
    const td = e.target.closest('td')
    const grip = e.target.closest('.xs-grip')
    if (grip && !readOnly) { resizeCol(e, Number(grip.dataset.c)); return }
    if (!td) {
      const ch = e.target.closest('th.xs-colh')
      const rh = e.target.closest('th.xs-rowh')
      if (ch) { commitEdit(); const c = Number(ch.dataset.c); sel = { r: 0, c, r2: rows - 1, c2: c }; markSelection() }
      if (rh) { commitEdit(); const r = Number(rh.dataset.r); sel = { r, c: 0, r2: r, c2: cols - 1 }; markSelection() }
      return
    }
    const r = Number(td.dataset.r)
    const c = Number(td.dataset.c)
    const f = editingFormula()
    if (f) {
      // a click while typing a formula: put the clicked cell's address into it
      e.preventDefault()
      const ref = addr(c, r)
      f.value += /[=(,+\-*/^&<>:]$/.test(f.value) ? ref : `+${ref}`
      if (f === fxInput) fxInput.focus(); else editing.input.focus()
      if (editing) fxInput.value = editing.input.value
      return
    }
    commitEdit()
    if (e.shiftKey) { sel.r2 = r; sel.c2 = c } else sel = { r, c, r2: r, c2: c }
    dragging = true
    markSelection()
    scroll.focus({ preventScroll: true })
  })
  table.addEventListener('mouseover', (e) => {
    if (!dragging) return
    const td = e.target.closest('td')
    if (!td) return
    sel.r2 = Number(td.dataset.r)
    sel.c2 = Number(td.dataset.c)
    markSelection()
  })
  const stopDrag = () => { dragging = false }
  window.addEventListener('mouseup', stopDrag)
  table.addEventListener('dblclick', (e) => { if (e.target.closest('td')) startEdit() })

  function resizeCol(e, c) {
    e.preventDefault()
    const start = e.clientX
    const startW = sheet().cols?.[c] || DEFAULT_W
    const colEl = table.querySelectorAll('col')[c + 1]
    const startTable = table.offsetWidth
    const moveFn = (ev) => { const w = Math.max(30, Math.min(600, startW + ev.clientX - start)); colEl.style.width = `${w}px`; table.style.width = `${startTable + w - startW}px`; drawFrame() }
    const up = (ev) => {
      window.removeEventListener('mousemove', moveFn)
      window.removeEventListener('mouseup', up)
      const w = Math.max(30, Math.min(600, startW + ev.clientX - start))
      if (w !== startW) { remember(); sheet().cols = { ...(sheet().cols || {}), [c]: w }; changed() }
    }
    window.addEventListener('mousemove', moveFn)
    window.addEventListener('mouseup', up)
  }

  scroll.addEventListener('keydown', (e) => {
    if (editing) return
    const mod = e.metaKey || e.ctrlKey
    if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) doRedo(); else doUndo(); return }
    if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); doRedo(); return }
    if (mod && e.key.toLowerCase() === 'b') { e.preventDefault(); style('b'); return }
    if (mod && e.key.toLowerCase() === 'i') { e.preventDefault(); style('i'); return }
    if (mod && e.key.toLowerCase() === 'a') { e.preventDefault(); sel = { r: 0, c: 0, r2: rows - 1, c2: cols - 1 }; markSelection(); return }
    if (mod) return // copy / paste come as their own events
    const arrows = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }
    if (arrows[e.key]) { e.preventDefault(); move(...arrows[e.key], e.shiftKey); return }
    if (e.key === 'Enter') { e.preventDefault(); move(e.shiftKey ? -1 : 1, 0); return }
    if (e.key === 'Tab') { e.preventDefault(); move(0, e.shiftKey ? -1 : 1); return }
    if (e.key === 'F2') { e.preventDefault(); startEdit(); return }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); clearRange(); return }
    if (e.key.length === 1 && !e.altKey) { e.preventDefault(); startEdit(e.key) }
  })
  scroll.addEventListener('copy', (e) => {
    if (editing) return
    e.preventDefault()
    const ev = makeEvaluator(wb)
    const lines = []
    for (let r = Math.min(sel.r, sel.r2); r <= Math.max(sel.r, sel.r2); r++) {
      const line = []
      for (let c = Math.min(sel.c, sel.c2); c <= Math.max(sel.c, sel.c2); c++) {
        const a1 = addr(c, r)
        const cell = sheet().cells[a1]
        line.push(cell ? display(cell.f != null ? ev.value(sheet().name, a1) : cell.v, cell.fmt) : '')
      }
      lines.push(line.join('\t'))
    }
    e.clipboardData.setData('text/plain', lines.join('\n'))
  })
  scroll.addEventListener('paste', (e) => {
    if (editing || readOnly) return
    const text = e.clipboardData.getData('text/plain')
    if (!text) return
    e.preventDefault()
    remember()
    const lines = text.replace(/\r/g, '').replace(/\n$/, '').split('\n')
    lines.forEach((line, i) => line.split('\t').forEach((v, j) => {
      const r = sel.r + i
      const c = sel.c + j
      if (r < MAX_ROWS && c < MAX_COLS) setRaw(r, c, v)
    }))
    sel.r2 = Math.min(MAX_ROWS - 1, sel.r + lines.length - 1)
    sel.c2 = Math.min(MAX_COLS - 1, sel.c + Math.max(...lines.map((l) => l.split('\t').length)) - 1)
    build(); changed()
  })
  // the formula bar edits the active cell
  fxInput.addEventListener('keydown', (e) => {
    e.stopPropagation()
    if (e.key === 'Enter') {
      e.preventDefault()
      remember(); setRaw(sel.r, sel.c, fxInput.value); paint(); changed()
      scroll.focus({ preventScroll: true }); move(1, 0)
    } else if (e.key === 'Escape') { e.preventDefault(); markSelection(); scroll.focus({ preventScroll: true }) }
  })
  fxInput.addEventListener('focus', () => { if (editing) { const v = editing.input.value; cancelEdit(); fxInput.value = v } })

  build()
  return {
    getBook: () => { commitEdit(); return clone(wb) },
    destroy: () => { closeTools(); window.removeEventListener('mouseup', stopDrag); root.replaceChildren(); root.classList.remove('xs') },
  }
}
export { parseAddr }
