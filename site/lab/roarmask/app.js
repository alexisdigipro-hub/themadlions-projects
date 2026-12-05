(() => {
'use strict';
const $ = s => document.querySelector(s);
const uid = () => Math.random().toString(36).slice(2, 10);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let LIB = 'roarmask-lib', CUR = 'roarmask-cur';
const OLD_LIB = 'roarmask-lib';
/* Roar Account (Alex, 24 Nov: "with the cloud, like RoarRef; wherever I sign in, I see my masks"): on themadlions.com the masks
   live in the account (table roarmask_masks, supabase/roarmask.sql) and a copy stays in this browser for speed and offline;
   anywhere else (a preview, a file on the disk) RoarMask works in this browser alone. */
const SB_URL = 'https://bzmjhbnwhdwmncxkqkdl.supabase.co', SB_KEY = 'sb_publishable_7mQ3e0NH5lCmdoIKx2-FUA_EgCoXx9X';
const CLOUD = /(^|\.)themadlions\.com$/.test(location.hostname) || /[?&]cloud=1/.test(location.search);
let sb = null;
const SB_JS = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js', SB_SRI = 'sha384-GFr3yTh5lJznCbZfpTtXnwboFsxqtTQoeTZCRHhE0579KrRmlCzen5AA8ohaB5ug';
function loadSb() {
  return new Promise(res => {
    if (window.supabase) return res(true);
    const t = document.createElement('script'); t.src = SB_JS; t.integrity = SB_SRI; t.crossOrigin = 'anonymous'; t.referrerPolicy = 'no-referrer';
    t.onload = () => res(!!window.supabase); t.onerror = () => res(false); document.head.appendChild(t);
  }).then(ok => { if (ok) sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: 'roar-account' } }); return !!sb; });
}
let me = null, cloudState = '';

const PRESETS = [
  ['1920 × 1080 · Full HD', 1920, 1080], ['3840 × 2160 · 4K UHD', 3840, 2160], ['1280 × 720 · HD', 1280, 720],
  ['2560 × 1440 · QHD', 2560, 1440], ['1080 × 1920 · Portrait', 1080, 1920], ['3840 × 1080 · Wide 32:9', 3840, 1080],
  ['7680 × 1080 · Wide 64:9', 7680, 1080], ['2000 × 800', 2000, 800], ['1024 × 1024 · Square', 1024, 1024]
];
const TYPE_NAME = { rect: 'Box', ellipse: 'Round', line: 'Line', arc: 'Arc', poly: 'Shape', combo: 'Combined' };
const TOOL_NAME = { rect: 'Box', pill: 'Rounded box', ellipse: 'Round', polygon: 'Polygon', line: 'Line', arc: 'Arc' };
const ICON = {
  eye: '<svg class="i" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg class="i" viewBox="0 0 24 24"><path d="M4 4l16 16M10 6a10 10 0 0 1 2-.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.5 7.6C4 9.4 2.5 12 2.5 12S6 18.5 12 18.5c1.6 0 3-.4 4.2-1"/></svg>',
  lock: '<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  unlock: '<svg class="i" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
  trash: '<svg class="i" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></svg>',
  dup: '<svg class="i" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  front: '<svg class="i" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/><path d="M5 3h14"/></svg>',
  fwd: '<svg class="i" viewBox="0 0 24 24"><path d="M12 19V6M6 12l6-6 6 6"/></svg>',
  bwd: '<svg class="i" viewBox="0 0 24 24"><path d="M12 5v13M6 12l6 6 6-6"/></svg>',
  back: '<svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/><path d="M5 21h14"/></svg>',
  aL: '<svg class="i" viewBox="0 0 24 24"><path d="M4 3v18"/><rect x="7" y="6" width="10" height="4" rx="1"/><rect x="7" y="14" width="6" height="4" rx="1"/></svg>',
  aC: '<svg class="i" viewBox="0 0 24 24"><path d="M12 3v18"/><rect x="6" y="6" width="12" height="4" rx="1"/><rect x="8" y="14" width="8" height="4" rx="1"/></svg>',
  aR: '<svg class="i" viewBox="0 0 24 24"><path d="M20 3v18"/><rect x="7" y="6" width="10" height="4" rx="1"/><rect x="11" y="14" width="6" height="4" rx="1"/></svg>',
  aT: '<svg class="i" viewBox="0 0 24 24"><path d="M3 4h18"/><rect x="6" y="7" width="4" height="10" rx="1"/><rect x="14" y="7" width="4" height="6" rx="1"/></svg>',
  aM: '<svg class="i" viewBox="0 0 24 24"><path d="M3 12h18"/><rect x="6" y="6" width="4" height="12" rx="1"/><rect x="14" y="8" width="4" height="8" rx="1"/></svg>',
  aB: '<svg class="i" viewBox="0 0 24 24"><path d="M3 20h18"/><rect x="6" y="7" width="4" height="10" rx="1"/><rect x="14" y="11" width="4" height="6" rx="1"/></svg>',
  dH: '<svg class="i" viewBox="0 0 24 24"><path d="M3 4v16M21 4v16"/><rect x="9.5" y="7" width="5" height="10" rx="1"/></svg>',
  dV: '<svg class="i" viewBox="0 0 24 24"><path d="M4 3h16M4 21h16"/><rect x="7" y="9.5" width="10" height="5" rx="1"/></svg>'
};

/* ---------- state ---------- */
const S = { doc: null, shapes: [], sel: [], tool: 'select', z: 1, ox: 0, oy: 0, hover: null, guidesSnap: [], cursor: null, dragging: false };
let hist = [], hi = -1, clip = null;

function newDoc(name, w, h, bg) {
  return { id: uid(), name, w, h, bg: bg === 'transparent' ? '#000000' : bg, bgOn: bg !== 'transparent',
    grid: 10, showGrid: true, snapGrid: true, snapObj: true, pxGrid: true, hard: true, guides: { v: [], h: [] },
    groups: [], cab: { on: false, w: 192, h: 192, labels: true }, invert: false, ref: null };
}
function mkShape(type, x, y, w, h, o = {}) {
  const base = { id: uid(), type, name: '', x, y, w, h, r: 0, rot: 0, a0: 135, a1: 225, g: null,
    fill: { m: 'color', c: '#ffffff', o: 100 }, stroke: { m: 'none', c: '#ffffff', o: 100, w: 1, al: 'in' }, vis: true, lock: false };
  if (type === 'line') { base.fill.m = 'none'; base.stroke.m = 'color'; base.stroke.al = 'center'; }
  if (type === 'arc') { base.fill.m = 'none'; base.stroke.m = 'color'; base.stroke.w = 20; }
  return Object.assign(base, o, { fill: Object.assign(base.fill, o.fill || {}), stroke: Object.assign(base.stroke, o.stroke || {}) });
}
function blank() { return { doc: newDoc('LED mask', 1920, 1080, '#000000'), shapes: [] }; }
function nameFor(type) {
  const base = TYPE_NAME[type]; let n = 1;
  const used = new Set(S.shapes.map(s => s.name));
  while (used.has(base + ' ' + n)) n++;
  return base + ' ' + n;
}

/* ---------- cleaning what comes in (a .json file, the account, this browser) ----------
   Nothing from outside reaches the page as it is: numbers become numbers in a range, colours #rrggbb, kinds from a fixed list,
   ids letters and digits, pictures only base64 PNG / JPEG / WebP data. Security check of 24 Nov. */
const NUM = (v, d = 0, lo = -1e6, hi = 1e6) => { v = Number(v); return isFinite(v) ? clamp(v, lo, hi) : d; };
const COL = (v, d = '#ffffff') => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : d;
const SID = (v, d) => { const t = String(v == null ? '' : v).replace(/[^A-Za-z0-9_-]/g, '').slice(0, 40); return t || d; };
const STR = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, '').slice(0, n);
const IMG = v => typeof v === 'string' && v.length < 8e6 && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v) ? v : '';
function cleanPart(p, def) {
  p = p && typeof p === 'object' ? p : {};
  return { m: ['none', 'color', 'cut'].includes(p.m) ? p.m : def.m, c: COL(p.c, def.c), o: NUM(p.o, 100, 0, 100), w: NUM(p.w, def.w, 0, 10000), al: ['in', 'center', 'out'].includes(p.al) ? p.al : def.al };
}
function cleanShape(s, depth) {
  s = s && typeof s === 'object' ? s : {};
  const type = ['rect', 'ellipse', 'line', 'arc', 'poly', 'combo'].includes(s.type) ? s.type : 'rect';
  const base = mkShape(type, 0, 0, 0, 0);
  const o = { id: SID(s.id, uid()), type, name: STR(s.name, 80), x: NUM(s.x), y: NUM(s.y), w: NUM(s.w, 1), h: NUM(s.h, 1), r: NUM(s.r, 0, 0, 1e6), rot: NUM(s.rot, 0, -360, 360),
    a0: NUM(s.a0, 135, -3600, 3600), a1: NUM(s.a1, 225, -3600, 3600), g: s.g ? SID(s.g, null) : null, vis: s.vis !== false, lock: !!s.lock,
    fill: cleanPart(s.fill, base.fill), stroke: cleanPart(s.stroke, base.stroke) };
  { const mir = SID(s.mir, ''); if (mir) o.mir = mir; } // Resolve: which screen this one mirrors
  if (type === 'poly') { o.pts = Array.isArray(s.pts) ? s.pts.slice(0, 4000).map(p => [NUM(p && p[0], 0, -10, 10), NUM(p && p[1], 0, -10, 10)]) : []; if (s.reg && typeof s.reg === 'object') o.reg = { n: NUM(s.reg.n, 6, 3, 24), star: NUM(s.reg.star, 0, 0, .9) }; }
  if (type === 'combo') { o.op = ['unite', 'subtract', 'intersect', 'exclude'].includes(s.op) ? s.op : 'unite'; o.kids = (depth || 0) < 4 && Array.isArray(s.kids) ? s.kids.slice(0, 1000).map(k => { const c = cleanShape(k, (depth || 0) + 1); c.u = NUM(k && k.u, 0, -100, 100); c.v = NUM(k && k.v, 0, -100, 100); c.uw = NUM(k && k.uw, 1, -100, 100); c.vh = NUM(k && k.vh, 1, -100, 100); return c; }) : []; }
  return o;
}
function cleanDoc(d) {
  d = d && typeof d === 'object' ? d : {};
  const nums = a => Array.isArray(a) ? a.slice(0, 1000).map(v => NUM(v)).filter(v => isFinite(v)) : [];
  const cab = d.cab && typeof d.cab === 'object' ? d.cab : {}, ref = d.ref && typeof d.ref === 'object' ? d.ref : null;
  return { id: SID(d.id, uid()), name: STR(d.name, 120) || 'LED mask', w: Math.round(NUM(d.w, 1920, 1, 16384)), h: Math.round(NUM(d.h, 1080, 1, 16384)),
    bg: COL(d.bg, '#000000'), bgOn: d.bgOn !== false, grid: Math.round(NUM(d.grid, 10, 1, 10000)),
    showGrid: d.showGrid !== false, snapGrid: d.snapGrid !== false, snapObj: d.snapObj !== false, pxGrid: d.pxGrid !== false, hard: d.hard !== false, invert: !!d.invert,
    guides: { v: nums(d.guides && d.guides.v), h: nums(d.guides && d.guides.h) },
    groups: Array.isArray(d.groups) ? d.groups.slice(0, 1000).map(g => ({ id: SID(g && g.id, uid()), name: STR(g && g.name, 80) || 'Group', vis: !(g && g.vis === false), lock: !!(g && g.lock), open: !(g && g.open === false) })) : [],
    cab: { on: !!cab.on, w: Math.round(NUM(cab.w, 192, 1, 16384)), h: Math.round(NUM(cab.h, 192, 1, 16384)), labels: cab.labels !== false },
    ref: ref ? { x: NUM(ref.x), y: NUM(ref.y), w: NUM(ref.w, 1, 1, 1e6), h: NUM(ref.h, 1, 1, 1e6), op: NUM(ref.op, 50, 5, 100), show: ref.show !== false } : null };
}
function cleanEntry(p) {
  if (!p || typeof p !== 'object' || !p.doc) return null;
  return { doc: cleanDoc(p.doc), shapes: Array.isArray(p.shapes) ? p.shapes.slice(0, 20000).map(x => cleanShape(x, 0)) : [], t: NUM(p.t, 0, 0, 1e14), thumb: IMG(p.thumb) };
}

/* ---------- storage ---------- */
/* each mask under its own key (LIB#id) and a list of ids (LIB#ids), read once into memory:
   a change writes only that mask, never the whole library (lighter, and no quota trouble as the masks grow) */
const LCACHE = {};
function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }
function libLoad(key) {
  if (LCACHE[key]) return LCACHE[key];
  const lib = {}, old = lsGet(key);
  if (old) { // the older one-blob form: split it once
    try { const o = JSON.parse(old) || {}; Object.keys(o).forEach(id => { const e = cleanEntry(o[id]); if (e) { lib[e.doc.id] = e; lsSet(key + '#' + e.doc.id, JSON.stringify(e)); } }); } catch (e) {}
    lsSet(key + '#ids', JSON.stringify(Object.keys(lib))); lsDel(key);
  } else {
    let ids = []; try { ids = JSON.parse(lsGet(key + '#ids') || '[]') || []; } catch (e) {}
    ids.forEach(id => { try { const e = cleanEntry(JSON.parse(lsGet(key + '#' + id) || 'null')); if (e) lib[e.doc.id] = e; } catch (er) {} });
  }
  LCACHE[key] = lib; return lib;
}
function libIds(key) { lsSet(key + '#ids', JSON.stringify(Object.keys(LCACHE[key] || {}))); }
function libRead() { return libLoad(LIB); }
function libSet(id, e) { const lib = libLoad(LIB), had = !!lib[id]; lib[id] = e; const ok = lsSet(LIB + '#' + id, JSON.stringify(e)); if (!had) libIds(LIB); return ok; }
function libDel(id) { const lib = libLoad(LIB); delete lib[id]; lsDel(LIB + '#' + id); libIds(LIB); }
function libWrite(lib) { // bulk: write what changed
  const cur = libLoad(LIB);
  Object.keys(cur).forEach(id => { if (!lib[id]) { lsDel(LIB + '#' + id); delete cur[id]; } });
  Object.keys(lib).forEach(id => { if (cur[id] !== lib[id] || !lsGet(LIB + '#' + id)) { cur[id] = lib[id]; lsSet(LIB + '#' + id, JSON.stringify(lib[id])); } });
  libIds(LIB); return true;
}
function libClear(key) { const lib = libLoad(key); Object.keys(lib).forEach(id => lsDel(key + '#' + id)); lsDel(key + '#ids'); lsDel(key); delete LCACHE[key]; }
let thumbT = 0;
function makeThumb() {
  const k = Math.min(1, 320 / Math.max(S.doc.w, S.doc.h));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(S.doc.w * k)); c.height = Math.max(1, Math.round(S.doc.h * k));
  const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.drawImage(docCv, 0, 0, c.width, c.height);
  return c.toDataURL('image/png');
}
function saveThumbNow() { if (S.ghost) return; const l = libRead(), e = l[S.doc.id]; if (!e) return; clearTimeout(thumbT); renderDoc(); const th = makeThumb(); if (th === e.thumb) return; e.thumb = th; libSet(S.doc.id, e); cloudSoon(); }
function persist() {
  if (S.ghost) return;
  const prev = libRead()[S.doc.id] || {};
  const e = { doc: JSON.parse(JSON.stringify(S.doc)), shapes: JSON.parse(JSON.stringify(S.shapes)), t: Date.now(), thumb: prev.thumb || '' }; S.loadedT = e.t;
  libSet(S.doc.id, e);
  try { localStorage.setItem(CUR, S.doc.id); } catch (e) {}
  clearTimeout(thumbT);
  thumbT = setTimeout(saveThumbNow, 1200);
  cloudSoon();
}

/* ---------- history ---------- */
function snap() { return JSON.stringify({ doc: S.doc, shapes: S.shapes }); }
function commit(label) {
  if (S.doc.groups) S.doc.groups = S.doc.groups.filter(g => S.shapes.some(x => x.g === g.id));
  const s = snap();
  if (hist[hi] && hist[hi].s === s) return;
  hist = hist.slice(0, hi + 1); hist.push({ s, label: hist.length ? (label || 'Change') : 'Open' });
  if (hist.length > 200) hist.shift();
  hi = hist.length - 1;
  if (S.ghost && hist.length > 1) S.ghost = false;
  persist(); refreshUndo();
}
function restore(h) {
  const o = JSON.parse(h.s); S.doc = o.doc; S.shapes = o.shapes;
  S.sel = S.sel.filter(id => S.shapes.some(x => x.id === id));
  persist(); renderDoc(); renderAll();
}
function undo() { if (hi > 0) { hi--; restore(hist[hi]); refreshUndo(); } }
function redo() { if (hi < hist.length - 1) { hi++; restore(hist[hi]); refreshUndo(); } }
function refreshUndo() { $('#undoBtn').disabled = hi <= 0; $('#redoBtn').disabled = hi >= hist.length - 1; renderHistory(); }
function goHist(i) { if (i < 0 || i >= hist.length || i === hi) return; hi = i; restore(hist[hi]); refreshUndo(); }
function renderHistory() {
  const el = $('#hlist'); if (!el) return;
  $('#histCount').textContent = hist.length > 1 ? (hist.length - 1) + '' : '';
  el.innerHTML = '';
  hist.forEach((h, i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.className = 'hrow' + (i === hi ? ' cur' : i > hi ? ' fut' : '');
    b.innerHTML = '<span class="hn"></span><span class="ht"></span>';
    b.querySelector('.hn').textContent = i ? i : '';
    b.querySelector('.ht').textContent = h.label;
    b.title = i > hi ? 'Redo to this step' : 'Go back to this step';
    b.addEventListener('click', () => goHist(i));
    el.appendChild(b);
  });
  const cur = el.querySelector('.cur'); if (cur) cur.scrollIntoView({ block: 'nearest' });
}

/* ---------- geometry ---------- */
const byId = id => S.shapes.find(s => s.id === id);
const selShapes = () => S.sel.map(byId).filter(Boolean);
const rad = d => d * Math.PI / 180;
function rotPt(x, y, cx, cy, a) { const c = Math.cos(a), n = Math.sin(a), dx = x - cx, dy = y - cy; return { x: cx + dx * c - dy * n, y: cy + dx * n + dy * c }; }
const canRot = s => s.type !== 'line' && s.type !== 'combo';
const isRot = s => canRot(s) && !!s.rot && s.rot % 360 !== 0;
const ctr = s => ({ x: s.x + s.w / 2, y: s.y + s.h / 2 });
function corners(s) { const c = ctr(s), a = rad(s.rot || 0); return [[s.x, s.y], [s.x + s.w, s.y], [s.x + s.w, s.y + s.h], [s.x, s.y + s.h]].map(([x, y]) => rotPt(x, y, c.x, c.y, a)); }
/* groups (layer folders): a shape's g is its group's id in doc.groups */
const grpOf = s => s && s.g && S.doc.groups ? S.doc.groups.find(g => g.id === s.g) || null : null;
const shown = s => s.vis && !(grpOf(s) && !grpOf(s).vis);
const locked = s => s.lock || !!(grpOf(s) && grpOf(s).lock);
/* a part of a combined shape, at its real place: kids keep their geometry as fractions of the combined box */
function kidAbs(c, k) { const a = JSON.parse(JSON.stringify(k)); a.x = c.x + k.u * c.w; a.y = c.y + k.v * c.h; a.w = k.uw * c.w; a.h = k.vh * c.h; a.vis = true; a.lock = false; a.g = null; return a; }
function polyPts(s) { return (s.pts || []).map(([u, v]) => [s.x + u * s.w, s.y + v * s.h]); }
function bbox(s) {
  if (s.type === 'line') return { x: Math.min(s.x, s.x + s.w), y: Math.min(s.y, s.y + s.h), w: Math.abs(s.w), h: Math.abs(s.h) };
  if (isRot(s)) { const c = corners(s), xs = c.map(p => p.x), ys = c.map(p => p.y), x0 = Math.floor(Math.min(...xs) + 1e-6), y0 = Math.floor(Math.min(...ys) + 1e-6); return { x: x0, y: y0, w: Math.ceil(Math.max(...xs) - 1e-6) - x0, h: Math.ceil(Math.max(...ys) - 1e-6) - y0 }; }
  return { x: s.x, y: s.y, w: s.w, h: s.h };
}
function groupBox(list) {
  if (!list.length) return null;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  list.forEach(s => { const b = bbox(s); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h); });
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
const strokeOn = s => s.stroke.m !== 'none' && s.stroke.w > 0;
function strokeOff(sw, al) { return al === 'in' ? -sw / 2 : al === 'out' ? sw / 2 : 0; }
function paintBounds(s) {
  const sw = strokeOn(s) ? s.stroke.w : 0;
  let ext = s.type === 'line' ? sw + 2 : s.type === 'poly' ? sw / 2 + 2 : (s.stroke.al === 'out' ? sw : s.stroke.al === 'center' ? sw / 2 : 0) + 2;
  if (s.type === 'combo') ext = 2 + Math.max(0, ...(s.kids || []).map(k => k.type === 'line' || k.type === 'arc' ? (k.stroke.w || 0) + 1 : (k.rot ? 0 : 0)));
  const b = bbox(s);
  const x0 = Math.floor(b.x - ext), y0 = Math.floor(b.y - ext), x1 = Math.ceil(b.x + b.w + ext), y1 = Math.ceil(b.y + b.h + ext);
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
function angIn(a, a0, a1) {
  const n = x => ((x % 360) + 360) % 360;
  let span = n(a1 - a0); if (span === 0 && a1 !== a0) span = 360;
  return n(a - a0) <= span;
}
function distSeg(p, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy;
  let t = L ? ((p.x - x1) * dx + (p.y - y1) * dy) / L : 0; t = clamp(t, 0, 1);
  return Math.hypot(p.x - (x1 + t * dx), p.y - (y1 + t * dy));
}
function inPoly(p, pts) { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > p.y) !== (yj > p.y) && p.x < (xj - xi) * (p.y - yi) / (yj - yi) + xi) c = !c; } return c; }
function hit(s, p, tol, raw) {
  if (!raw && (!shown(s) || locked(s))) return false;
  if (s.type === 'combo') return (s.kids || []).some(k => hit(kidAbs(s, k), p, tol, true));
  if (isRot(s)) { const c = ctr(s); p = rotPt(p.x, p.y, c.x, c.y, -rad(s.rot)); }
  if (s.type === 'poly') { const pts = polyPts(s); if (inPoly(p, pts)) return true; for (let i = 0; i < pts.length; i++) { const a = pts[i], b2 = pts[(i + 1) % pts.length]; if (distSeg(p, a[0], a[1], b2[0], b2[1]) <= Math.max(tol, (strokeOn(s) ? s.stroke.w / 2 : 0))) return true; } return false; }
  const b = { x: s.x, y: s.y, w: s.w, h: s.h };
  if (s.type === 'line') return distSeg(p, s.x + .5, s.y + .5, s.x + s.w + .5, s.y + s.h + .5) <= Math.max(tol, s.stroke.w / 2 + .5);
  if (s.type === 'rect') return p.x >= b.x - tol && p.x <= b.x + b.w + tol && p.y >= b.y - tol && p.y <= b.y + b.h + tol;
  const cx = s.x + s.w / 2, cy = s.y + s.h / 2, rx = Math.max(s.w / 2, .5), ry = Math.max(s.h / 2, .5), m = Math.min(rx, ry);
  const nx = (p.x - cx) / rx, ny = (p.y - cy) / ry, d = Math.hypot(nx, ny);
  if (s.type === 'ellipse') return d <= 1 + tol / m;
  const sw = s.stroke.w, mid = 1 + strokeOff(sw, s.stroke.al) / m;
  if (Math.abs(d - mid) > (sw / 2 + tol) / m) return false;
  return angIn(Math.atan2(ny, nx) * 180 / Math.PI, s.a0, s.a1);
}
function hitTop(p) {
  const tol = 4 / S.z;
  for (let i = S.shapes.length - 1; i >= 0; i--) if (hit(S.shapes[i], p, tol)) return S.shapes[i];
  return null;
}

/* ---------- document render (exact pixels) ---------- */
const docCv = document.createElement('canvas');
const dctx = docCv.getContext('2d', { willReadFrequently: false });
const scr = document.createElement('canvas');
const sctx = scr.getContext('2d', { willReadFrequently: true });
const scr2 = document.createElement('canvas');
const sctx2 = scr2.getContext('2d', { willReadFrequently: true });
function withRot(x, s, fn) { if (!isRot(s)) return fn(); const c = ctr(s); x.save(); x.translate(c.x, c.y); x.rotate(rad(s.rot)); x.translate(-c.x, -c.y); fn(); x.restore(); }
function hardAlpha(c, w, h) { const im = c.getImageData(0, 0, w, h), a = im.data; for (let i = 3; i < a.length; i += 4) a[i] = a[i] >= 128 ? 255 : 0; c.putImageData(im, 0, 0); }
const OPS = { unite: 'source-over', subtract: 'destination-out', intersect: 'destination-in', exclude: 'xor' };
function kidRegion(x, a) {
  withRot(x, a, () => {
    if (a.type === 'line' || a.type === 'arc') { geomPath(x, a, a.type === 'line' ? 0 : strokeOff(a.stroke.w, a.stroke.al)); x.lineWidth = Math.max(1, a.stroke.w); x.lineCap = a.type === 'line' ? 'square' : 'butt'; x.strokeStyle = '#000'; x.stroke(); }
    else { geomPath(x, a, 0); x.fillStyle = '#000'; x.fill(); }
  });
}
function drawCombo(c, s) {
  const st = partStyle(s.fill); if (!st || !(s.kids || []).length) return;
  const pb = paintBounds(s);
  const x0 = Math.max(0, pb.x), y0 = Math.max(0, pb.y), x1 = Math.min(S.doc.w, pb.x + pb.w), y1 = Math.min(S.doc.h, pb.y + pb.h);
  const w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return;
  if (scr2.width < w) scr2.width = w; if (scr2.height < h) scr2.height = h;
  const x = sctx2; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, scr2.width, scr2.height);
  x.save(); x.beginPath(); x.rect(0, 0, w, h); x.clip(); x.setTransform(1, 0, 0, 1, -x0, -y0);
  s.kids.forEach((k, i) => { x.globalCompositeOperation = i ? OPS[s.op] || 'source-over' : 'source-over'; kidRegion(x, kidAbs(s, k)); });
  x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
  x.globalCompositeOperation = 'source-in'; x.fillStyle = st.color; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over';
  if (S.doc.hard && !S.dragging) hardAlpha(x, w, h);
  withMode(c, st, () => c.drawImage(scr2, 0, 0, w, h, x0, y0, w, h));
}

function rr(c, x, y, w, h, r) {
  c.beginPath();
  if (w <= 0 || h <= 0) return;
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  if (r <= 0) { c.rect(x, y, w, h); return; }
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function geomPath(c, s, off) {
  if (s.type === 'poly') { c.beginPath(); polyPts(s).forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); return; }
  if (s.type === 'rect') return rr(c, s.x - off, s.y - off, s.w + 2 * off, s.h + 2 * off, s.r > 0 ? Math.max(0, s.r + off) : 0);
  c.beginPath();
  if (s.type === 'line') {
    const o = (s.stroke.w % 2 === 1) ? .5 : 0;
    c.moveTo(s.x + o, s.y + o); c.lineTo(s.x + s.w + o, s.y + s.h + o); return;
  }
  const rx = s.w / 2 + off, ry = s.h / 2 + off; if (rx <= 0 || ry <= 0) return;
  const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
  if (s.type === 'ellipse') { c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); return; }
  let a0 = s.a0, a1 = s.a1; while (a1 <= a0) a1 += 360; if (a1 - a0 > 360) a1 = a0 + 360;
  c.ellipse(cx, cy, rx, ry, 0, a0 * Math.PI / 180, a1 * Math.PI / 180);
}
function partStyle(p) { return p.m === 'none' ? null : { color: p.m === 'cut' ? '#000000' : p.c, a: clamp(p.o, 0, 100) / 100, cut: p.m === 'cut' }; }
function withMode(c, st, fn) {
  c.save(); c.globalAlpha = st.a; c.globalCompositeOperation = st.cut ? 'destination-out' : 'source-over'; fn(); c.restore();
}
function part(c, s, st, fn) {
  if (!S.doc.hard || S.dragging) { withMode(c, st, () => fn(c)); return; }
  const pb = paintBounds(s);
  const x0 = Math.max(0, pb.x), y0 = Math.max(0, pb.y), x1 = Math.min(S.doc.w, pb.x + pb.w), y1 = Math.min(S.doc.h, pb.y + pb.h);
  const w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return;
  if (scr.width < w) scr.width = w; if (scr.height < h) scr.height = h;
  sctx.setTransform(1, 0, 0, 1, 0, 0); sctx.clearRect(0, 0, w, h);
  sctx.setTransform(1, 0, 0, 1, -x0, -y0); fn(sctx);
  sctx.setTransform(1, 0, 0, 1, 0, 0);
  hardAlpha(sctx, w, h);
  withMode(c, st, () => c.drawImage(scr, 0, 0, w, h, x0, y0, w, h));
}
function drawShape(c, s) {
  if (!shown(s)) return;
  if (s.type === 'combo') return drawCombo(c, s);
  const f = (s.type === 'line' || s.type === 'arc') ? null : partStyle(s.fill);
  const st = strokeOn(s) ? partStyle(s.stroke) : null, sw = s.stroke.w;
  if (s.type === 'rect' && !(s.r > 0) && !isRot(s)) {
    if (f && s.w > 0 && s.h > 0) withMode(c, f, () => { c.fillStyle = f.color; c.fillRect(s.x, s.y, s.w, s.h); });
    if (st) withMode(c, st, () => {
      const o = s.stroke.al === 'out' ? sw : s.stroke.al === 'in' ? 0 : Math.floor(sw / 2), i = sw - o;
      c.beginPath(); c.rect(s.x - o, s.y - o, s.w + 2 * o, s.h + 2 * o);
      if (s.w - 2 * i > 0 && s.h - 2 * i > 0) c.rect(s.x + i, s.y + i, s.w - 2 * i, s.h - 2 * i);
      c.fillStyle = st.color; c.fill('evenodd');
    });
    return;
  }
  if (f) part(c, s, f, x => withRot(x, s, () => { geomPath(x, s, 0); x.fillStyle = f.color; x.fill(); }));
  if (st) part(c, s, st, x => withRot(x, s, () => {
    geomPath(x, s, s.type === 'line' || s.type === 'poly' ? 0 : strokeOff(sw, s.stroke.al));
    x.lineWidth = sw; x.strokeStyle = st.color; x.lineCap = s.type === 'line' ? 'square' : 'butt'; x.lineJoin = 'miter'; x.miterLimit = 10; x.stroke();
  }));
}
function renderDoc() {
  const d = S.doc;
  if (docCv.width !== d.w || docCv.height !== d.h) { docCv.width = d.w; docCv.height = d.h; }
  dctx.setTransform(1, 0, 0, 1, 0, 0); dctx.globalAlpha = 1; dctx.globalCompositeOperation = 'source-over';
  dctx.clearRect(0, 0, d.w, d.h);
  if (d.bgOn) { dctx.fillStyle = d.bg; dctx.fillRect(0, 0, d.w, d.h); }
  for (const s of S.shapes) drawShape(dctx, s);
  if (d.invert) invertDoc();
}
/* invert the colours and keep the see-through parts see-through */
const invCv = document.createElement('canvas');
function invertDoc() {
  const d = S.doc; invCv.width = d.w; invCv.height = d.h;
  const t = invCv.getContext('2d'); t.clearRect(0, 0, d.w, d.h); t.drawImage(docCv, 0, 0);
  dctx.save(); dctx.globalCompositeOperation = 'difference'; dctx.fillStyle = '#ffffff'; dctx.fillRect(0, 0, d.w, d.h);
  dctx.globalCompositeOperation = 'destination-in'; dctx.drawImage(invCv, 0, 0); dctx.restore();
}
/* the reference picture: kept apart from the mask, never exported */
const REF = { id: null, img: null, src: '', cv: null };
function setRefImage(id, src, cb) {
  src = IMG(src); REF.id = id; REF.src = src || ''; REF.img = null; REF.cv = null;
  if (!src) { if (cb) cb(); draw(); return; }
  const im = new Image(); im.onload = () => { if (REF.id !== id) return; REF.img = im; if (cb) cb(); draw(); renderRefPanel(); }; im.src = src;
}
function refKey(id) { return 'roarmask-ref-' + id; }
function loadRefFor(doc) {
  let src = ''; try { src = localStorage.getItem(refKey(doc.id)) || ''; } catch (e) {}
  setRefImage(doc.id, doc.ref ? src : '');
  if (doc.ref && !src && sb && me) sb.from('roarmask_masks').select('ref').eq('id', doc.id).maybeSingle().then(({ data }) => {
    if (!data || !IMG(data.ref) || S.doc.id !== doc.id) return; try { localStorage.setItem(refKey(doc.id), data.ref); } catch (e) {} setRefImage(doc.id, data.ref);
  });
}
function refPixel(x, y) {
  const r = S.doc.ref; if (!r || !REF.img) return null;
  if (!REF.cv) { REF.cv = document.createElement('canvas'); REF.cv.width = REF.img.naturalWidth; REF.cv.height = REF.img.naturalHeight; REF.cv.getContext('2d', { willReadFrequently: true }).drawImage(REF.img, 0, 0); }
  const u = (x - r.x) / r.w, v = (y - r.y) / r.h; if (u < 0 || v < 0 || u >= 1 || v >= 1) return null;
  const d = REF.cv.getContext('2d', { willReadFrequently: true }).getImageData(Math.floor(u * REF.cv.width), Math.floor(v * REF.cv.height), 1, 1).data;
  return d[3] < 10 ? null : d;
}

/* ---------- stage ---------- */
const stage = $('#stage'), ctx = stage.getContext('2d');
const rT = $('#rulerTop'), rL = $('#rulerLeft'), tctx = rT.getContext('2d'), lctx = rL.getContext('2d');
let W = 0, H = 0, dpr = 1, checker = null;
function sizeCanvases() {
  dpr = window.devicePixelRatio || 1;
  const b = $('#stageBox').getBoundingClientRect(); W = b.width; H = b.height;
  for (const [cv, w, h] of [[stage, W, H], [rT, W, 24], [rL, 24, H]]) { cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr)); }
  const p = document.createElement('canvas'); p.width = p.height = 16;
  const pc = p.getContext('2d'); pc.fillStyle = '#2b2d31'; pc.fillRect(0, 0, 16, 16); pc.fillStyle = '#3a3d42'; pc.fillRect(0, 0, 8, 8); pc.fillRect(8, 8, 8, 8);
  checker = ctx.createPattern(p, 'repeat');
}
const sx = x => S.ox + x * S.z, sy = y => S.oy + y * S.z;
const px = v => Math.round(v * dpr) / dpr + .5 / dpr;
let raf = 0;
function draw() { if (!raf) raf = requestAnimationFrame(() => { raf = 0; drawNow(); }); }
function drawNow() {
  const d = S.doc, z = S.z;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#0a0b0d'; ctx.fillRect(0, 0, W, H);
  const X = sx(0), Y = sy(0), DW = d.w * z, DH = d.h * z;
  ctx.save(); ctx.beginPath(); ctx.rect(X, Y, DW, DH); ctx.clip();
  if (!d.bgOn) { ctx.fillStyle = checker; ctx.fillRect(X, Y, DW, DH); }
  else { ctx.fillStyle = checker; ctx.fillRect(X, Y, DW, DH); }
  ctx.imageSmoothingEnabled = z < 1; ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(docCv, X, Y, DW, DH);
  ctx.restore();
  // reference picture, over the mask, see-through
  const rf = d.ref;
  if (rf && rf.show && REF.img) { ctx.save(); ctx.globalAlpha = clamp(rf.op, 5, 100) / 100; ctx.imageSmoothingEnabled = true; ctx.drawImage(REF.img, sx(rf.x), sy(rf.y), rf.w * z, rf.h * z); ctx.restore();
    if (S.refEdit) { ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = '#ffb224'; ctx.lineWidth = 1.5; ctx.strokeRect(sx(rf.x), sy(rf.y), rf.w * z, rf.h * z); ctx.restore(); } }
  ctx.save(); ctx.beginPath(); ctx.rect(X, Y, DW, DH); ctx.clip();
  // grid
  const x0 = Math.max(0, Math.floor(-S.ox / z)), x1 = Math.min(d.w, Math.ceil((W - S.ox) / z));
  const y0 = Math.max(0, Math.floor(-S.oy / z)), y1 = Math.min(d.h, Math.ceil((H - S.oy) / z));
  ctx.lineWidth = 1 / dpr;
  if (d.pxGrid && z >= 12) {
    ctx.strokeStyle = 'rgba(128,140,160,.22)'; ctx.beginPath();
    for (let x = x0; x <= x1; x++) { const v = px(sx(x)); ctx.moveTo(v, Y); ctx.lineTo(v, Y + DH); }
    for (let y = y0; y <= y1; y++) { const v = px(sy(y)); ctx.moveTo(X, v); ctx.lineTo(X + DW, v); }
    ctx.stroke();
  }
  const g = d.grid, gs = gridShown();
  if (d.showGrid && g > 0) {
    const maj = gs >= g * 10 ? gs * 5 : g * 10;
    for (const major of [false, true]) {
      ctx.strokeStyle = major ? 'rgba(58,167,232,.6)' : 'rgba(58,167,232,.3)'; ctx.beginPath();
      const step = major ? maj : gs;
      for (let x = Math.floor(x0 / step) * step; x <= x1; x += step) { if (!major && x % maj === 0) continue; const v = px(sx(x)); ctx.moveTo(v, Y); ctx.lineTo(v, Y + DH); }
      for (let y = Math.floor(y0 / step) * step; y <= y1; y += step) { if (!major && y % maj === 0) continue; const v = px(sy(y)); ctx.moveTo(X, v); ctx.lineTo(X + DW, v); }
      ctx.stroke();
    }
  }
  // LED cabinets
  const cb = d.cab;
  if (cb && cb.on && cb.w > 0 && cb.h > 0 && cb.w * z >= 3 && cb.h * z >= 3) {
    ctx.lineWidth = Math.max(1, 1.5 / dpr * dpr) / dpr * (z >= 1 ? 1.5 : 1); ctx.strokeStyle = 'rgba(255,159,10,.9)'; ctx.beginPath();
    for (let x = 0; x <= d.w; x += cb.w) { const v = px(sx(x)); ctx.moveTo(v, Y); ctx.lineTo(v, Y + DH); }
    for (let y = 0; y <= d.h; y += cb.h) { const v = px(sy(y)); ctx.moveTo(X, v); ctx.lineTo(X + DW, v); }
    ctx.stroke();
    if (cb.labels && cb.w * z >= 34 && cb.h * z >= 20) {
      ctx.font = '600 10.5px ui-monospace, "SF Mono", Menlo, Consolas, monospace'; ctx.textBaseline = 'top'; ctx.textAlign = 'left';
      const c0 = Math.max(0, Math.floor(x0 / cb.w)), c1 = Math.ceil(x1 / cb.w), r0 = Math.max(0, Math.floor(y0 / cb.h)), r1 = Math.ceil(y1 / cb.h);
      for (let r = r0; r < r1; r++) for (let cc = c0; cc < c1; cc++) {
        const t = colName(cc) + (r + 1), tx = sx(cc * cb.w) + 4, ty = sy(r * cb.h) + 4, tw = ctx.measureText(t).width + 8;
        ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(tx - 2, ty - 2, tw, 15); ctx.fillStyle = '#ffb224'; ctx.fillText(t, tx + 2, ty);
      }
    }
  }
  ctx.restore();
  // frame
  ctx.lineWidth = 1 / dpr; ctx.strokeStyle = 'rgba(255,255,255,.35)';
  ctx.strokeRect(px(X) - 1 / dpr, px(Y) - 1 / dpr, DW + 1 / dpr, DH + 1 / dpr);
  // guides
  ctx.strokeStyle = '#22d3ee'; ctx.beginPath();
  d.guides.v.forEach(x => { const v = px(sx(x)); ctx.moveTo(v, 0); ctx.lineTo(v, H); });
  d.guides.h.forEach(y => { const v = px(sy(y)); ctx.moveTo(0, v); ctx.lineTo(W, v); });
  ctx.stroke();
  // hover
  if (S.hover && !S.sel.includes(S.hover) && byId(S.hover)) outline(byId(S.hover), 'rgba(58,167,232,.7)');
  // selection
  const ss = selShapes();
  ss.forEach(s => outline(s, '#3aa7e8'));
  if (ss.length) {
    const hs = handles();
    if (ss.length > 1) { const b = groupBox(ss); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#3aa7e8'; ctx.strokeRect(px(sx(b.x)), px(sy(b.y)), b.w * z, b.h * z); ctx.setLineDash([]); }
    hs.forEach(h => {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#3aa7e8'; ctx.lineWidth = 1.5; ctx.beginPath();
      if (h.k === 'rot') { ctx.moveTo(h.from.x, h.from.y); ctx.lineTo(h.x, h.y); ctx.stroke(); ctx.beginPath(); ctx.arc(h.x, h.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); return; }
      ctx.rect(Math.round(h.x) - 4, Math.round(h.y) - 4, 8, 8); ctx.fill(); ctx.stroke();
    });
    // size chip
    const b = groupBox(ss); const one = ss.length === 1 ? ss[0] : null;
    const txt = one && one.type === 'line' ? `${Math.round(Math.hypot(one.w, one.h))} px` : D && D.mode === 'rotate' && one ? `${Math.round(one.rot || 0)}°` : one && isRot(one) ? `${one.w} × ${one.h} · ${Math.round(one.rot)}°` : `${b.w} × ${b.h}`;
    ctx.font = '500 11px ui-monospace, "SF Mono", Menlo, Consolas, monospace';
    const tw = ctx.measureText(txt).width + 12, cx = sx(b.x + b.w / 2), cy = sy(b.y + b.h) + 18;
    ctx.fillStyle = '#3aa7e8'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(cx - tw / 2, cy - 9, tw, 18, 9) : ctx.rect(cx - tw / 2, cy - 9, tw, 18); ctx.fill();
    ctx.fillStyle = '#04131d'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, cx, cy + .5);
  }
  // distances to the neighbours while moving
  if (S.dist && S.dist.length) {
    ctx.save(); ctx.strokeStyle = '#ff4fd8'; ctx.fillStyle = '#ff4fd8'; ctx.lineWidth = 1; ctx.font = '600 10.5px ui-monospace, "SF Mono", Menlo, Consolas, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    S.dist.forEach(q => {
      const a = { x: sx(q.x1), y: sy(q.y1) }, b2 = { x: sx(q.x2), y: sy(q.y2) };
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b2.x, b2.y); ctx.stroke();
      const hz = q.y1 === q.y2; ctx.beginPath();
      if (hz) { ctx.moveTo(a.x, a.y - 4); ctx.lineTo(a.x, a.y + 4); ctx.moveTo(b2.x, b2.y - 4); ctx.lineTo(b2.x, b2.y + 4); } else { ctx.moveTo(a.x - 4, a.y); ctx.lineTo(a.x + 4, a.y); ctx.moveTo(b2.x - 4, b2.y); ctx.lineTo(b2.x + 4, b2.y); }
      ctx.stroke();
      const t = String(q.v), tw = ctx.measureText(t).width + 10, mx = (a.x + b2.x) / 2, my = (a.y + b2.y) / 2;
      ctx.fillStyle = '#ff4fd8'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(mx - tw / 2, my - 8, tw, 16, 8) : ctx.rect(mx - tw / 2, my - 8, tw, 16); ctx.fill();
      ctx.fillStyle = '#1a0216'; ctx.fillText(t, mx, my + .5); ctx.fillStyle = '#ff4fd8';
    });
    ctx.restore();
  }
  // the pen's points
  if (S.pen && S.pen.pts.length) {
    ctx.save(); ctx.strokeStyle = '#3aa7e8'; ctx.lineWidth = 1.5; ctx.beginPath();
    S.pen.pts.forEach(([x, y], i) => i ? ctx.lineTo(sx(x), sy(y)) : ctx.moveTo(sx(x), sy(y)));
    if (S.pen.hover) ctx.lineTo(sx(S.pen.hover.x), sy(S.pen.hover.y));
    ctx.stroke();
    S.pen.pts.forEach(([x, y], i) => { ctx.fillStyle = i ? '#fff' : '#3aa7e8'; ctx.strokeStyle = '#3aa7e8'; ctx.beginPath(); ctx.arc(sx(x), sy(y), i ? 4 : 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    ctx.restore();
  }
  // the eyedropper's colour
  if (S.tool === 'pick' && S.pickCol && S.cursor) {
    const c = { x: sx(S.cursor.x) + 18, y: sy(S.cursor.y) - 18 };
    ctx.save(); ctx.fillStyle = S.pickCol; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(c.x, c.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  // snap guides
  ctx.lineWidth = 1 / dpr; ctx.strokeStyle = '#ff4fd8'; ctx.beginPath();
  S.guidesSnap.forEach(gd => { if (gd.axis === 'x') { const v = px(sx(gd.t)); ctx.moveTo(v, 0); ctx.lineTo(v, H); } else { const v = px(sy(gd.t)); ctx.moveTo(0, v); ctx.lineTo(W, v); } });
  ctx.stroke();
  // marquee
  if (D && D.mode === 'marquee' && D.r) { const r = D.r; ctx.fillStyle = 'rgba(58,167,232,.12)'; ctx.strokeStyle = '#3aa7e8'; ctx.fillRect(sx(r.x), sy(r.y), r.w * z, r.h * z); ctx.strokeRect(px(sx(r.x)), px(sy(r.y)), r.w * z, r.h * z); }
  drawRulers();
  status();
}
/* the grid as drawn: the grid's own step, or a multiple of it while zoomed out, so it never disappears (Alex, 24 Nov) */
function gridShown() { const g = S.doc.grid; if (!(g > 0)) return 0; for (const k of [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000]) if (g * k * S.z >= 6) return g * k; return g * 1000; }
function outline(s, col) {
  const z = S.z; ctx.strokeStyle = col; ctx.lineWidth = 1 / dpr;
  if (s.type === 'poly' || isRot(s)) {
    ctx.lineWidth = 1;
    if (isRot(s)) { const c = corners(s); ctx.beginPath(); c.forEach((p, i) => i ? ctx.lineTo(sx(p.x), sy(p.y)) : ctx.moveTo(sx(p.x), sy(p.y))); ctx.closePath(); ctx.stroke(); }
    if (s.type === 'poly') { const c = ctr(s), a = rad(s.rot || 0); ctx.beginPath(); polyPts(s).forEach(([x, y], i) => { const p = rotPt(x, y, c.x, c.y, a); i ? ctx.lineTo(sx(p.x), sy(p.y)) : ctx.moveTo(sx(p.x), sy(p.y)); }); ctx.closePath(); ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); if (!isRot(s)) ctx.strokeRect(px(sx(s.x)), px(sy(s.y)), s.w * z, s.h * z); }
    return;
  }
  if (s.type === 'line') { ctx.beginPath(); ctx.moveTo(sx(s.x + .5), sy(s.y + .5)); ctx.lineTo(sx(s.x + s.w + .5), sy(s.y + s.h + .5)); ctx.lineWidth = 1.5; ctx.stroke(); return; }
  ctx.strokeRect(px(sx(s.x)), px(sy(s.y)), s.w * z, s.h * z);
}
function handles() {
  const ss = selShapes(); if (!ss.length) return [];
  if (ss.length === 1 && ss[0].type === 'line') { const s = ss[0]; return [{ k: 'p1', x: sx(s.x + .5), y: sy(s.y + .5) }, { k: 'p2', x: sx(s.x + s.w + .5), y: sy(s.y + s.h + .5) }]; }
  if (ss.some(s => locked(s))) return [];
  if (ss.length === 1 && canRot(ss[0])) {
    const s = ss[0], c = ctr(s), a = rad(s.rot || 0), P = (x, y) => { const q = rotPt(x, y, c.x, c.y, a); return { x: sx(q.x), y: sy(q.y) }; };
    const L = s.x, T = s.y, R = s.x + s.w, B = s.y + s.h, CX = c.x, CY = c.y;
    const top = P(CX, T), up = { x: Math.sin(a), y: -Math.cos(a) };
    return [['nw', L, T], ['n', CX, T], ['ne', R, T], ['e', R, CY], ['se', R, B], ['s', CX, B], ['sw', L, B], ['w', L, CY]].map(([k, x, y]) => Object.assign({ k }, P(x, y)))
      .concat([{ k: 'rot', x: top.x + up.x * 26, y: top.y + up.y * 26, from: top }]);
  }
  const b = groupBox(ss), L = sx(b.x), T = sy(b.y), R = sx(b.x + b.w), B = sy(b.y + b.h), CX = (L + R) / 2, CY = (T + B) / 2;
  return [{ k: 'nw', x: L, y: T }, { k: 'n', x: CX, y: T }, { k: 'ne', x: R, y: T }, { k: 'e', x: R, y: CY }, { k: 'se', x: R, y: B }, { k: 's', x: CX, y: B }, { k: 'sw', x: L, y: B }, { k: 'w', x: L, y: CY }];
}
function colName(i) { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
function niceStep(z) {
  const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 5000, 10000];
  return steps.find(s => s * z >= 64) || 10000;
}
function drawRulers() {
  const z = S.z, maj = niceStep(z);
  let minor = maj % 5 === 0 ? maj / 5 : maj / 2; if (minor * z < 6 || minor < 1) minor = 0;
  const ss = selShapes(), b = ss.length ? groupBox(ss) : null;
  for (const [c, horiz, len] of [[tctx, true, W], [lctx, false, H]]) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.fillStyle = '#16171b'; c.fillRect(0, 0, horiz ? len : 24, horiz ? 24 : len);
    const o = horiz ? S.ox : S.oy, dmax = horiz ? S.doc.w : S.doc.h;
    // doc extent band
    c.fillStyle = 'rgba(255,255,255,.035)'; const a = o, e = o + dmax * z;
    horiz ? c.fillRect(a, 0, e - a, 24) : c.fillRect(0, a, 24, e - a);
    if (b) { c.fillStyle = 'rgba(58,167,232,.22)'; const s0 = o + (horiz ? b.x : b.y) * z, s1 = o + (horiz ? b.x + b.w : b.y + b.h) * z; horiz ? c.fillRect(s0, 0, Math.max(1, s1 - s0), 24) : c.fillRect(0, s0, 24, Math.max(1, s1 - s0)); }
    c.strokeStyle = 'rgba(200,205,215,.45)'; c.lineWidth = 1 / dpr; c.beginPath();
    const v0 = Math.floor((-o / z) / maj) * maj, v1 = (len - o) / z;
    if (minor) for (let v = v0; v <= v1; v += minor) { if (v % maj === 0) continue; const p = px(o + v * z); horiz ? (c.moveTo(p, 18), c.lineTo(p, 24)) : (c.moveTo(18, p), c.lineTo(24, p)); }
    for (let v = v0; v <= v1; v += maj) { const p = px(o + v * z); horiz ? (c.moveTo(p, 8), c.lineTo(p, 24)) : (c.moveTo(8, p), c.lineTo(24, p)); }
    c.stroke();
    c.fillStyle = '#9aa0aa'; c.font = '500 9.5px ui-monospace, "SF Mono", Menlo, Consolas, monospace'; c.textBaseline = 'top'; c.textAlign = 'left';
    for (let v = v0; v <= v1; v += maj) {
      const p = o + v * z;
      if (horiz) c.fillText(String(v), p + 3, 3);
      else { c.save(); c.translate(3, p + 3); c.rotate(Math.PI / 2); c.fillText(String(v), 0, -9); c.restore(); }
    }
    if (S.cursor) { c.strokeStyle = '#3aa7e8'; c.lineWidth = 1; c.beginPath(); const p = px(o + (horiz ? S.cursor.x : S.cursor.y) * z); horiz ? (c.moveTo(p, 0), c.lineTo(p, 24)) : (c.moveTo(0, p), c.lineTo(24, p)); c.stroke(); }
  }
}
function status() {
  const ss = selShapes(), b = ss.length ? groupBox(ss) : null, c = S.cursor;
  $('#status').innerHTML =
    `<span>Cursor <b>${c ? `${Math.floor(c.x)}, ${Math.floor(c.y)}` : '–'}</b></span>` +
    `<span>Selection <b>${b ? `${b.w} × ${b.h} at ${b.x}, ${b.y}` : 'none'}</b></span>` +
    `<span>Zoom <b>${fmtZoom()}</b></span><span>Grid <b>${S.doc.grid} px${S.doc.showGrid && gridShown() > S.doc.grid? ` (shown every ${gridShown()})` : ''}${S.doc.snapGrid ? ' · snap' : ''}</b></span>` +
    (me ? `<span style="margin-left:auto">${{ saving: 'Saving to your account…', saved: 'Saved to your account', off: 'Offline: saved on this computer, sent when back online' }[cloudState] || ''}</span>` : '');
  $('#zoomVal').textContent = fmtZoom();
}
const fmtZoom = () => (S.z >= 10 ? Math.round(S.z * 100) : Math.round(S.z * 1000) / 10) + '%';

/* ---------- view ---------- */
function zoomAt(f, x, y) { const nz = clamp(S.z * f, .02, 64); S.ox = x - (x - S.ox) * nz / S.z; S.oy = y - (y - S.oy) * nz / S.z; S.z = nz; draw(); }
function fit() {
  const pad = Math.min(60, W * .08);
  S.z = Math.max(.02, Math.min((W - pad * 2) / S.doc.w, (H - pad * 2) / S.doc.h));
  S.ox = (W - S.doc.w * S.z) / 2; S.oy = (H - S.doc.h * S.z) / 2; draw();
}
function actual() { const cx = W / 2, cy = H / 2; zoomAt(1 / S.z, cx, cy); }

/* ---------- snapping ---------- */
let targets = { x: [], y: [] };
function buildTargets(exclude) {
  const d = S.doc, ex = new Set(exclude);
  const t = { x: [0, d.w / 2, d.w, ...d.guides.v], y: [0, d.h / 2, d.h, ...d.guides.h] };
  if (d.cab && d.cab.on && d.cab.w > 0 && d.cab.h > 0) { for (let x = d.cab.w; x < d.w; x += d.cab.w) t.x.push(x); for (let y = d.cab.h; y < d.h; y += d.cab.h) t.y.push(y); }
  if (d.snapObj) S.shapes.forEach(s => { if (ex.has(s.id) || !shown(s)) return; const b = bbox(s); t.x.push(b.x, b.x + b.w / 2, b.x + b.w); t.y.push(b.y, b.y + b.h / 2, b.y + b.h); });
  targets = t;
}
function snapAxis(axis, vals, primary, noGrid) {
  const tol = 6 / S.z; let best = null;
  for (const v of vals) for (const t of targets[axis]) { const dd = t - v; if (Math.abs(dd) <= tol && (!best || Math.abs(dd) < Math.abs(best.d))) best = { d: dd, t }; }
  if (best) return { d: best.d, guide: { axis, t: best.t } };
  if (S.doc.snapGrid && !noGrid) { const g = S.doc.grid; return { d: Math.round(primary / g) * g - primary }; }
  return { d: 0 };
}
function snapPoint(p, alt) {
  if (alt) return { x: Math.round(p.x), y: Math.round(p.y) };
  const a = snapAxis('x', [p.x], p.x), b = snapAxis('y', [p.y], p.y);
  S.guidesSnap = [a.guide, b.guide].filter(Boolean);
  return { x: Math.round(p.x + a.d), y: Math.round(p.y + b.d) };
}

/* ---------- pointer ---------- */
let D = null, spaceDown = false;
const pointers = new Map(); let pinch = null;
function toDoc(e) { const r = stage.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top; return { sx: x, sy: y, x: (x - S.ox) / S.z, y: (y - S.oy) / S.z }; }
function guideAt(p) {
  const tol = 4 / S.z, g = S.doc.guides;
  for (let i = 0; i < g.v.length; i++) if (Math.abs(p.x - g.v[i]) <= tol) return { axis: 'v', i };
  for (let i = 0; i < g.h.length; i++) if (Math.abs(p.y - g.h[i]) <= tol) return { axis: 'h', i };
  return null;
}
function pickIds(top, e) {
  const g = grpOf(top);
  if (!g || e.metaKey || e.ctrlKey) return [top.id];
  return S.shapes.filter(s => s.g === g.id && !locked(s)).map(s => s.id);
}
function regPts(s) {
  const n = clamp(Math.round(s.reg.n || 6), 3, 24), st = clamp(s.reg.star || 0, 0, .9), pts = [];
  const k = st > 0 ? 2 * n : n;
  for (let i = 0; i < k; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / k, r = st > 0 && i % 2 ? .5 * (1 - st) : .5; pts.push([.5 + r * Math.cos(a), .5 + r * Math.sin(a)]); }
  s.pts = pts;
}
function finishPen() {
  const P = S.pen; S.pen = null;
  if (!P || P.pts.length < 3) { draw(); return; }
  const xs = P.pts.map(p => p[0]), ys = P.pts.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(1, Math.max(...xs) - x0), h = Math.max(1, Math.max(...ys) - y0);
  const sh = mkShape('poly', x0, y0, w, h); sh.name = nameFor('poly'); sh.pts = P.pts.map(([x, y]) => [(x - x0) / w, (y - y0) / h]);
  S.shapes.push(sh); S.sel = [sh.id]; setTool('select'); renderDoc(); commit('Draw shape'); renderAll(); draw();
}
function pickAt(x, y) {
  let d = S.doc.ref && S.doc.ref.show ? refPixel(x, y) : null;
  if (!d && x >= 0 && y >= 0 && x < S.doc.w && y < S.doc.h) d = dctx.getImageData(Math.floor(x), Math.floor(y), 1, 1).data;
  if (!d) return null;
  return '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('');
}
function computeDist(b) {
  const d = S.doc, others = S.shapes.filter(s => shown(s) && !S.sel.includes(s.id)).map(bbox), out = [];
  const cy = Math.round(b.y + b.h / 2), cx = Math.round(b.x + b.w / 2);
  let L = { v: b.x, e: 0 }, R = { v: d.w - b.x - b.w, e: d.w }, T = { v: b.y, e: 0 }, B = { v: d.h - b.y - b.h, e: d.h };
  others.forEach(o => {
    const vy = o.y < b.y + b.h && o.y + o.h > b.y, vx = o.x < b.x + b.w && o.x + o.w > b.x;
    if (vy && o.x + o.w <= b.x && b.x - (o.x + o.w) < L.v) L = { v: b.x - (o.x + o.w), e: o.x + o.w };
    if (vy && o.x >= b.x + b.w && o.x - (b.x + b.w) < R.v) R = { v: o.x - (b.x + b.w), e: o.x };
    if (vx && o.y + o.h <= b.y && b.y - (o.y + o.h) < T.v) T = { v: b.y - (o.y + o.h), e: o.y + o.h };
    if (vx && o.y >= b.y + b.h && o.y - (b.y + b.h) < B.v) B = { v: o.y - (b.y + b.h), e: o.y };
  });
  if (L.v > 0) out.push({ x1: L.e, y1: cy, x2: b.x, y2: cy, v: L.v });
  if (R.v > 0) out.push({ x1: b.x + b.w, y1: cy, x2: R.e, y2: cy, v: R.v });
  if (T.v > 0) out.push({ x1: cx, y1: T.e, x2: cx, y2: b.y, v: T.v });
  if (B.v > 0) out.push({ x1: cx, y1: b.y + b.h, x2: cx, y2: B.e, v: B.v });
  return out;
}
function handleAt(p) { return handles().find(h => Math.abs(h.x - p.sx) <= (h.k === 'rot' ? 9 : 7) && Math.abs(h.y - p.sy) <= (h.k === 'rot' ? 9 : 7)) || null; }
const CURSORS = { rot: 'grab', nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize', n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize', p1: 'crosshair', p2: 'crosshair' };

stage.addEventListener('pointerdown', e => {
  stage.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; if (D && D.mode === 'create') { S.shapes = S.shapes.filter(s => s.id !== D.id); S.sel = []; } D = null; S.dragging = false; renderDoc(); draw(); return; }
  const p = toDoc(e);
  if (e.button === 1 || spaceDown || S.tool === 'hand') { D = { mode: 'pan', sx: p.sx, sy: p.sy, ox: S.ox, oy: S.oy }; stage.style.cursor = 'grabbing'; return; }
  if (e.button !== 0) return;
  if (S.tool === 'pick') {
    const c = pickAt(p.x, p.y);
    if (!c) { toast('Nothing to pick there'); return; }
    const ss = selShapes().filter(x => !locked(x));
    if (ss.length) { ss.forEach(x => { if (x.type === 'line' || x.type === 'arc') { x.stroke.c = c; x.stroke.m = 'color'; } else { x.fill.c = c; x.fill.m = 'color'; } }); renderDoc(); commit('Pick colour'); renderAll(); toast('Colour ' + c); }
    else { try { navigator.clipboard.writeText(c).catch(() => {}); } catch (er) {} toast(c + ' · select a shape first to give it this colour'); }
    setTool('select'); draw(); return;
  }
  if (S.tool === 'pen') {
    buildTargets([]); let q = snapPoint(p, e.altKey);
    if (!S.pen) S.pen = { pts: [] };
    const P = S.pen, f = P.pts[0];
    if (f && P.pts.length >= 3 && Math.hypot(sx(f[0]) - p.sx, sy(f[1]) - p.sy) <= 9) { finishPen(); return; }
    if (e.shiftKey && P.pts.length) { const l = P.pts[P.pts.length - 1], w = q.x - l[0], h = q.y - l[1], a = Math.round(Math.atan2(h, w) / (Math.PI / 4)) * Math.PI / 4, L2 = Math.hypot(w, h); q = { x: l[0] + Math.round(Math.cos(a) * L2), y: l[1] + Math.round(Math.sin(a) * L2) }; }
    if (e.detail >= 2 && P.pts.length >= 3) { finishPen(); return; }
    P.pts.push([q.x, q.y]); S.guidesSnap = []; draw(); return;
  }
  if (S.tool === 'select') {
    const h = handleAt(p);
    if (h && h.k === 'rot') { const s0 = selShapes()[0], c = ctr(s0); D = { mode: 'rotate', id: s0.id, c, a0: s0.rot || 0, p0: Math.atan2(p.y - c.y, p.x - c.x) * 180 / Math.PI }; S.dragging = true; return; }
    if (h) { startResize(h.k, p, e); return; }
    const rf = S.doc.ref;
    if (S.refEdit && rf && rf.show && p.x >= rf.x && p.y >= rf.y && p.x <= rf.x + rf.w && p.y <= rf.y + rf.h) { D = { mode: 'ref', p0: p, x: rf.x, y: rf.y }; return; }
    const top = hitTop(p);
    if (!top) { const g = guideAt(p); if (g) { D = { mode: 'guide', axis: g.axis, i: g.i }; return; } }
    if (top) {
      const ids = pickIds(top, e);
      if (e.shiftKey) { const has = S.sel.includes(top.id); S.sel = has ? S.sel.filter(i => !ids.includes(i)) : [...new Set([...S.sel, ...ids])]; renderAll(); draw(); if (has) return; }
      else if (!S.sel.includes(top.id) || (S.sel.length !== ids.length && !(e.metaKey || e.ctrlKey) && grpOf(top))) { S.sel = ids; renderAll(); }
      if (e.altKey) duplicateSel(0, true);
      startMove(p);
      return;
    }
    D = { mode: 'marquee', p0: p, add: e.shiftKey ? [...S.sel] : [] };
    if (!e.shiftKey) { S.sel = []; renderAll(); }
    draw(); return;
  }
  // create
  buildTargets([]);
  const q = snapPoint(p, e.altKey);
  const type = S.tool === 'pill' ? 'rect' : S.tool === 'polygon' ? 'poly' : S.tool;
  const s = mkShape(type, q.x, q.y, 0, 0); s.name = nameFor(type);
  if (S.tool === 'polygon') { s.reg = { n: 6, star: 0 }; regPts(s); s.name = s.name.replace('Shape', 'Polygon'); }
  if (S.tool === 'pill') s.r = 9999;
  S.shapes.push(s); S.sel = [s.id];
  D = { mode: 'create', id: s.id, p0: q, pill: S.tool === 'pill', tool: S.tool };
  S.dragging = true; renderDoc(); renderAll(); draw();
});
stage.addEventListener('pointermove', e => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) {
    const [a, b] = [...pointers.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const r = stage.getBoundingClientRect();
    S.ox += mx - pinch.mx; S.oy += my - pinch.my; zoomAt(d / pinch.d, mx - r.left, my - r.top);
    pinch = { d, mx, my }; return;
  }
  const p = toDoc(e); S.cursor = { x: p.x, y: p.y };
  if (!D && S.tool === 'pen' && S.pen) { S.pen.hover = { x: Math.round(p.x), y: Math.round(p.y) }; stage.style.cursor = 'crosshair'; draw(); return; }
  if (!D && S.tool === 'pick') { S.pickCol = pickAt(p.x, p.y); stage.style.cursor = 'crosshair'; draw(); return; }
  if (!D) {
    if (S.tool === 'select' && !spaceDown) {
      const h = handleAt(p);
      if (h) stage.style.cursor = CURSORS[h.k];
      else { const t = hitTop(p); const nh = t ? t.id : null; if (nh !== S.hover) S.hover = nh; stage.style.cursor = t ? 'move' : (guideAt(p) ? (guideAt(p).axis === 'v' ? 'ew-resize' : 'ns-resize') : 'default'); }
    } else stage.style.cursor = (spaceDown || S.tool === 'hand') ? 'grab' : 'crosshair';
    draw(); return;
  }
  dragMove(p, e);
});
function endPointer(e) {
  pointers.delete(e.pointerId);
  if (pinch) { if (pointers.size < 2) pinch = null; return; }
  if (!D) return;
  const d = D; D = null; S.guidesSnap = []; S.dist = [];
  if (d.mode === 'ref') { commit('Move reference'); renderRefPanel(); draw(); return; }
  if (d.mode === 'rotate') { S.dragging = false; renderDoc(); commit('Rotate'); renderAll(); draw(); return; }
  if (d.mode === 'pan') { stage.style.cursor = (spaceDown || S.tool === 'hand') ? 'grab' : 'default'; draw(); return; }
  if (d.mode === 'marquee') { draw(); renderAll(); return; }
  if (d.mode === 'guide') {
    const r = stage.getBoundingClientRect();
    if (d.axis === 'v' ? e.clientX < r.left : e.clientY < r.top) S.doc.guides[d.axis].splice(d.i, 1);
    commit('Guide'); draw(); return;
  }
  if (d.mode === 'create') {
    const s = byId(d.id);
    if (s) {
      if (s.type === 'line') { if (!s.w && !s.h) { s.w = 200; } }
      else if (s.w < 1 || s.h < 1) { if (s.w < 1 && s.h < 1) { s.w = 200; s.h = s.type === 'arc' ? 400 : 200; } else { s.w = Math.max(1, s.w); s.h = Math.max(1, s.h); } }
    }
    setTool('select');
  }
  S.dragging = false; renderDoc(); commit(d.mode === 'create' ? 'Draw ' + (TOOL_NAME[d.tool] || TYPE_NAME[(byId(d.id) || {}).type || 'rect']).toLowerCase() : d.mode === 'resize' ? 'Resize' : 'Move'); renderAll(); draw();
}
stage.addEventListener('pointerup', endPointer);
stage.addEventListener('pointercancel', endPointer);
stage.addEventListener('pointerleave', () => { if (!D) { S.cursor = null; S.hover = null; draw(); } });

function startMove(p) {
  const ss = selShapes().filter(s => !locked(s)); if (!ss.length) return;
  buildTargets(S.sel);
  D = { mode: 'move', p0: p, bb: groupBox(ss), start: ss.map(s => ({ id: s.id, x: s.x, y: s.y })), moved: false };
  S.dragging = true;
}
function startResize(k, p) {
  const ss = selShapes();
  buildTargets(S.sel);
  D = { mode: 'resize', k, p0: p, bb: groupBox(ss), start: ss.map(s => JSON.parse(JSON.stringify(s))) };
  S.dragging = true;
}
function dragMove(p, e) {
  const d = D;
  if (d.mode === 'pan') { S.ox = d.ox + p.sx - d.sx; S.oy = d.oy + p.sy - d.sy; draw(); return; }
  if (d.mode === 'guide') { S.doc.guides[d.axis][d.i] = Math.round(d.axis === 'v' ? p.x : p.y); draw(); return; }
  if (d.mode === 'ref') { const r = S.doc.ref; r.x = Math.round(d.x + p.x - d.p0.x); r.y = Math.round(d.y + p.y - d.p0.y); draw(); return; }
  if (d.mode === 'rotate') {
    const s = byId(d.id); let a = d.a0 + Math.atan2(p.y - d.c.y, p.x - d.c.x) * 180 / Math.PI - d.p0;
    a = e.shiftKey ? Math.round(a / 15) * 15 : Math.round(a);
    a = ((a % 360) + 540) % 360 - 180; s.rot = a;
    renderDoc(); syncGeom(); draw(); return;
  }
  if (d.mode === 'marquee') {
    const r = { x: Math.min(d.p0.x, p.x), y: Math.min(d.p0.y, p.y), w: Math.abs(p.x - d.p0.x), h: Math.abs(p.y - d.p0.y) }; d.r = r;
    const inside = S.shapes.filter(s => { if (!shown(s) || locked(s)) return false; const b = bbox(s); return b.x <= r.x + r.w && b.x + b.w >= r.x && b.y <= r.y + r.h && b.y + b.h >= r.y; }).map(s => s.id);
    S.sel = [...new Set([...d.add, ...inside])]; draw(); return;
  }
  if (d.mode === 'move') {
    let dx = p.x - d.p0.x, dy = p.y - d.p0.y;
    if (e.shiftKey) { if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0; }
    dx = Math.round(dx); dy = Math.round(dy);
    const nb = { x: d.bb.x + dx, y: d.bb.y + dy, w: d.bb.w, h: d.bb.h };
    S.guidesSnap = [];
    if (!e.altKey || !e.metaKey) {
      const a = (e.shiftKey && dx === 0) ? { d: 0 } : snapAxis('x', [nb.x, nb.x + nb.w / 2, nb.x + nb.w], nb.x);
      const b = (e.shiftKey && dy === 0) ? { d: 0 } : snapAxis('y', [nb.y, nb.y + nb.h / 2, nb.y + nb.h], nb.y);
      dx = Math.round(dx + a.d); dy = Math.round(dy + b.d);
      S.guidesSnap = [a.guide, b.guide].filter(Boolean);
    }
    d.start.forEach(o => { const s = byId(o.id); s.x = o.x + dx; s.y = o.y + dy; });
    S.dist = computeDist({ x: d.bb.x + dx, y: d.bb.y + dy, w: d.bb.w, h: d.bb.h });
    renderDoc(); syncGeom(); draw(); return;
  }
  if (d.mode === 'resize') { doResize(d, p, e); renderDoc(); syncGeom(); draw(); return; }
  if (d.mode === 'create') {
    const s = byId(d.id), q = snapPoint(p, e.altKey);
    if (s.type === 'line') {
      let w = q.x - d.p0.x, h = q.y - d.p0.y;
      if (e.shiftKey) { const a = Math.round(Math.atan2(h, w) / (Math.PI / 4)) * Math.PI / 4, L = Math.hypot(w, h); w = Math.round(Math.cos(a) * L); h = Math.round(Math.sin(a) * L); }
      s.w = w; s.h = h;
    } else {
      let w = q.x - d.p0.x, h = q.y - d.p0.y;
      if (e.shiftKey) { const m = Math.max(Math.abs(w), Math.abs(h)); w = Math.sign(w || 1) * m; h = Math.sign(h || 1) * m; }
      s.x = Math.min(d.p0.x, d.p0.x + w); s.y = Math.min(d.p0.y, d.p0.y + h); s.w = Math.abs(w); s.h = Math.abs(h);
    }
    renderDoc(); syncGeom(); draw();
  }
}
function doResize(d, p, e) {
  const k = d.k;
  if (k === 'p1' || k === 'p2') {
    const s0 = d.start[0], s = byId(s0.id);
    const fx = k === 'p1' ? s0.x + s0.w : s0.x, fy = k === 'p1' ? s0.y + s0.h : s0.y;
    let q = snapPoint({ x: p.x - .5, y: p.y - .5 }, e.altKey);
    if (e.shiftKey) { let w = q.x - fx, h = q.y - fy; const a = Math.round(Math.atan2(h, w) / (Math.PI / 4)) * Math.PI / 4, L = Math.hypot(w, h); q = { x: fx + Math.round(Math.cos(a) * L), y: fy + Math.round(Math.sin(a) * L) }; }
    if (k === 'p1') { s.x = q.x; s.y = q.y; s.w = fx - q.x; s.h = fy - q.y; } else { s.w = q.x - fx; s.h = q.y - fy; }
    return;
  }
  if (d.start.length === 1 && isRot(d.start[0])) {
    const s0 = d.start[0], s = byId(s0.id), c0 = ctr(s0), a = rad(s0.rot), lp = rotPt(p.x, p.y, c0.x, c0.y, -a);
    let L = s0.x, T = s0.y, R = s0.x + s0.w, B = s0.y + s0.h;
    if (k.includes('w')) L = lp.x; if (k.includes('e')) R = lp.x; if (k.includes('n')) T = lp.y; if (k.includes('s')) B = lp.y;
    if (e.shiftKey && s0.w > 0 && s0.h > 0 && k.length === 2) { const ratio = s0.w / s0.h, w = Math.abs(R - L), h = Math.abs(B - T); if (w / ratio > h) { const nh = w / ratio; if (k.includes('n')) T = B - nh; else B = T + nh; } else { const nw = h * ratio; if (k.includes('w')) L = R - nw; else R = L + nw; } }
    const w = Math.max(1, Math.round(Math.abs(R - L))), h = Math.max(1, Math.round(Math.abs(B - T)));
    const wc = rotPt((L + R) / 2, (T + B) / 2, c0.x, c0.y, a);
    s.w = w; s.h = h; s.x = Math.round(wc.x - w / 2); s.y = Math.round(wc.y - h / 2);
    return;
  }
  const b = d.bb; let L = b.x, T = b.y, R = b.x + b.w, B = b.y + b.h;
  S.guidesSnap = [];
  const sn = (axis, v) => { if (e.altKey) return Math.round(v); const r = snapAxis(axis, [v], v); if (r.guide) S.guidesSnap.push(r.guide); return Math.round(v + r.d); };
  if (k.includes('w')) L = sn('x', p.x); if (k.includes('e')) R = sn('x', p.x);
  if (k.includes('n')) T = sn('y', p.y); if (k.includes('s')) B = sn('y', p.y);
  if (e.shiftKey && b.w > 0 && b.h > 0) {
    const ratio = b.w / b.h;
    if (k.length === 2) {
      const w = Math.abs(R - L), h = Math.abs(B - T);
      if (w / ratio > h) { const nh = Math.round(w / ratio); if (k.includes('n')) T = B - nh * Math.sign(B - T || 1); else B = T + nh * Math.sign(B - T || 1); }
      else { const nw = Math.round(h * ratio); if (k.includes('w')) L = R - nw * Math.sign(R - L || 1); else R = L + nw * Math.sign(R - L || 1); }
    } else if (k === 'e' || k === 'w') { const nh = Math.round(Math.abs(R - L) / ratio); const cy = b.y + b.h / 2; T = Math.round(cy - nh / 2); B = T + nh; }
    else { const nw = Math.round(Math.abs(B - T) * ratio); const cx = b.x + b.w / 2; L = Math.round(cx - nw / 2); R = L + nw; }
  }
  const nb = { x: Math.min(L, R), y: Math.min(T, B), w: Math.max(1, Math.abs(R - L)), h: Math.max(1, Math.abs(B - T)) };
  applyBox(d.start, b, nb);
}
function applyBox(starts, b, nb) {
  starts.forEach(s0 => {
    const s = byId(s0.id); if (!s) return;
    if (starts.length === 1 && s.type !== 'line' && !isRot(s0)) { s.x = nb.x; s.y = nb.y; s.w = nb.w; s.h = nb.h; return; }
    if (isRot(s0)) { const kx = b.w ? nb.w / b.w : 1, ky = b.h ? nb.h / b.h : 1, c = ctr(s0), ncx = nb.x + (c.x - b.x) * kx, ncy = nb.y + (c.y - b.y) * ky; s.w = Math.max(1, Math.round(s0.w * kx)); s.h = Math.max(1, Math.round(s0.h * ky)); s.x = Math.round(ncx - s.w / 2); s.y = Math.round(ncy - s.h / 2); return; }
    const kx = b.w ? nb.w / b.w : 1, ky = b.h ? nb.h / b.h : 1;
    s.x = Math.round(nb.x + (s0.x - b.x) * kx); s.y = Math.round(nb.y + (s0.y - b.y) * ky);
    s.w = Math.round(s0.w * kx); s.h = Math.round(s0.h * ky);
    if (s.type !== 'line') { s.w = Math.max(1, s.w); s.h = Math.max(1, s.h); }
  });
}

stage.addEventListener('wheel', e => {
  e.preventDefault();
  const r = stage.getBoundingClientRect();
  if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0025) * (e.ctrlKey && !e.metaKey && Math.abs(e.deltaY) < 50 ? 4 : 1)), e.clientX - r.left, e.clientY - r.top);
  else { const k = e.deltaMode ? 30 : 1; S.ox -= (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) * k; S.oy -= (e.shiftKey && !e.deltaX ? 0 : e.deltaY) * k; draw(); }
}, { passive: false });

/* guides from rulers */
for (const [cv, axis] of [[rT, 'h'], [rL, 'v']]) {
  cv.addEventListener('pointerdown', e => {
    cv.setPointerCapture(e.pointerId);
    S.doc.guides[axis].push(0); const i = S.doc.guides[axis].length - 1;
    const move = ev => { const p = toDoc(ev); S.doc.guides[axis][i] = Math.round(axis === 'v' ? p.x : p.y); draw(); };
    move(e);
    const up = ev => {
      cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up);
      const r = stage.getBoundingClientRect();
      if (axis === 'v' ? ev.clientX < r.left : ev.clientY < r.top) S.doc.guides[axis].splice(i, 1);
      commit('Guide'); draw();
    };
    cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', up);
  });
}

/* ---------- actions ---------- */
function setTool(t) { if (t !== 'pen' && S.pen) { S.pen = null; } S.pickCol = null; S.tool = t; document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t)); stage.style.cursor = t === 'select' ? 'default' : t === 'hand' ? 'grab' : 'crosshair'; }
function nudge(dx, dy) { selShapes().filter(s => !locked(s)).forEach(s => { s.x += dx; s.y += dy; }); renderDoc(); commit('Nudge'); syncGeom(); draw(); }
function deleteSel() { if (!S.sel.length) return; S.shapes = S.shapes.filter(s => !S.sel.includes(s.id)); S.sel = []; renderDoc(); commit('Delete'); renderAll(); draw(); }
function cloneShape(s, dx, dy) { const c = JSON.parse(JSON.stringify(s)); c.id = uid(); c.x += dx; c.y += dy; c.lock = false; c.name = copyName(s.name); return c; }
function copyName(n) { const m = /^(.*?)(?: (\d+))?$/.exec(n); const base = m[1]; let k = 2; const used = new Set([...S.shapes.map(s => s.name), ...((S.doc.groups || []).map(g => g.name))]); while (used.has(base + ' ' + k)) k++; return base + ' ' + k; }
function newGroupFrom(ss) {
  if (!ss.length) return null;
  S.doc.groups = S.doc.groups || [];
  let n = 1; const used = new Set(S.doc.groups.map(g => g.name)); while (used.has('Group ' + n)) n++;
  const g = { id: uid(), name: 'Group ' + n, vis: true, lock: false, open: true };
  S.doc.groups.push(g);
  const ids = new Set(ss.map(x => x.id)), idx = Math.max(...ss.map(x => S.shapes.indexOf(x)));
  const members = S.shapes.filter(x => ids.has(x.id)), at = S.shapes.slice(0, idx + 1).filter(x => !ids.has(x.id)).length;
  const rest = S.shapes.filter(x => !ids.has(x.id)); rest.splice(at, 0, ...members); S.shapes = rest;
  members.forEach(x => x.g = g.id);
  return g;
}
function flipInBox(s, ax) {
  const H = ax === 'x';
  if (s.type !== 'line' && s.type !== 'combo') s.rot = -(s.rot || 0);
  if (s.type === 'arc') { const a0 = s.a0, a1 = s.a1; if (H) { s.a0 = 180 - a1; s.a1 = 180 - a0; } else { s.a0 = -a1; s.a1 = -a0; } }
  if (s.type === 'poly' && s.pts) s.pts = s.pts.map(([u, v]) => H ? [1 - u, v] : [u, 1 - v]);
  if (s.type === 'combo') s.kids.forEach(k => {
    if (H) { if (k.type === 'line') { k.u = 1 - k.u; k.uw = -k.uw; } else k.u = 1 - k.u - k.uw; }
    else { if (k.type === 'line') { k.v = 1 - k.v; k.vh = -k.vh; } else k.v = 1 - k.v - k.vh; }
    flipInBox(k, ax);
  });
}
function flipShapes(list, ax, b) {
  list.forEach(s => {
    if (ax === 'x') { if (s.type === 'line') { s.x = 2 * b.x + b.w - s.x; s.w = -s.w; } else s.x = 2 * b.x + b.w - s.x - s.w; }
    else { if (s.type === 'line') { s.y = 2 * b.y + b.h - s.y; s.h = -s.h; } else s.y = 2 * b.y + b.h - s.y - s.h; }
    if (s.type !== 'line') flipInBox(s, ax);
  });
}
function flipSel(ax) { const ss = selShapes().filter(x => !locked(x)); if (!ss.length) return; flipShapes(ss, ax, groupBox(ss)); renderDoc(); commit(ax === 'x' ? 'Flip ↔' : 'Flip ↕'); renderAll(); draw(); }
function mirrorCopy(ax) {
  const ss = selShapes(); if (!ss.length) return;
  const b = groupBox(ss); duplicateSel(0, true);
  const cs = selShapes(); flipShapes(cs, ax, b);
  const d = ax === 'x' ? (S.doc.w - b.x - b.w) - b.x : (S.doc.h - b.y - b.h) - b.y;
  cs.forEach(s => { if (ax === 'x') s.x += d; else s.y += d; });
  renderDoc(); commit('Mirror copy'); renderAll(); draw(); toast('A mirrored copy is on the other side');
}
function fillScreen() {
  const ss = selShapes().filter(x => !locked(x)); if (!ss.length) return;
  if (ss.length === 1 && ss[0].type !== 'line') { const s = ss[0]; s.rot = 0; s.x = 0; s.y = 0; s.w = S.doc.w; s.h = S.doc.h; }
  else { const b = groupBox(ss); applyBox(ss.map(x => JSON.parse(JSON.stringify(x))), b, { x: 0, y: 0, w: S.doc.w, h: S.doc.h }); }
  renderDoc(); commit('Fill the screen'); renderAll(); draw();
}
function groupSel() { const ss = selShapes(); if (ss.length < 1) return; newGroupFrom(ss); renderDoc(); commit('Group'); renderAll(); draw(); toast('Grouped · Ctrl/Cmd+Shift+G to ungroup'); }
function ungroupSel() {
  const gs = new Set(selShapes().map(x => x.g).filter(Boolean)); if (!gs.size) return;
  S.shapes.forEach(x => { if (gs.has(x.g)) x.g = null; });
  renderDoc(); commit('Ungroup'); renderAll(); draw();
}
function combineSel(op) {
  const ss = S.shapes.filter(x => S.sel.includes(x.id) && !locked(x)); if (ss.length < 2) return;
  const b = groupBox(ss), bw = Math.max(1, b.w), bh = Math.max(1, b.h);
  const kids = ss.map(x => { const k = JSON.parse(JSON.stringify(x)); delete k.id; delete k.g; k.u = (x.x - b.x) / bw; k.v = (x.y - b.y) / bh; k.uw = x.w / bw; k.vh = x.h / bh; return k; });
  const base = ss.find(x => x.type !== 'line' && x.type !== 'arc' && x.fill.m === 'color') || ss.find(x => x.stroke.m === 'color') || ss[0];
  const c = mkShape('combo', b.x, b.y, bw, bh, { op, kids, fill: { m: 'color', c: base.type === 'line' || base.type === 'arc' ? base.stroke.c : base.fill.c, o: 100 } });
  c.name = nameFor('combo'); c.g = ss[ss.length - 1].g || null;
  const idx = S.shapes.indexOf(ss[ss.length - 1]); const rest = S.shapes.filter(x => !ss.includes(x)), at = S.shapes.slice(0, idx + 1).filter(x => !ss.includes(x)).length;
  rest.splice(at, 0, c); S.shapes = rest; S.sel = [c.id];
  renderDoc(); commit('Combine'); renderAll(); draw();
}
function releaseCombo(c) {
  const used = new Set(S.shapes.map(x => x.name));
  const parts = c.kids.map(k => { const a = kidAbs(c, k); a.id = uid(); let nm = k.name && !used.has(k.name) ? k.name : ''; if (!nm) { let n = 1; while (used.has(TYPE_NAME[a.type] + ' ' + n)) n++; nm = TYPE_NAME[a.type] + ' ' + n; } used.add(nm); a.name = nm; a.g = c.g; a.x = Math.round(a.x); a.y = Math.round(a.y); a.w = Math.round(a.w); a.h = Math.round(a.h); delete a.u; delete a.v; delete a.uw; delete a.vh; return a; });
  const i = S.shapes.indexOf(c); S.shapes.splice(i, 1, ...parts); S.sel = parts.map(x => x.id);
  renderDoc(); commit('Release'); renderAll(); draw();
}
function duplicateSel(off = 10, silent) {
  const ss = selShapes(); if (!ss.length) return;
  const copies = ss.map(s => cloneShape(s, off, off));
  // a whole group copied becomes a new group
  const gmap = {}; [...new Set(ss.map(x => x.g).filter(Boolean))].forEach(gid => { if (S.shapes.filter(x => x.g === gid).every(x => S.sel.includes(x.id))) { const og = S.doc.groups.find(g => g.id === gid); if (og) { const ng = Object.assign({}, og, { id: uid(), name: copyName(og.name) }); S.doc.groups.push(ng); gmap[gid] = ng.id; } } });
  copies.forEach(c => { if (gmap[c.g]) c.g = gmap[c.g]; });
  const top = Math.max(...ss.map(s => S.shapes.indexOf(s)));
  S.shapes.splice(top + 1, 0, ...copies); S.sel = copies.map(c => c.id);
  if (!silent) { renderDoc(); commit('Duplicate'); renderAll(); draw(); }
}
function selectAll() { S.sel = S.shapes.filter(s => shown(s) && !locked(s)).map(s => s.id); renderAll(); draw(); }
function order(where) {
  const ids = new Set(S.sel); if (!ids.size) return;
  const arr = S.shapes;
  if (where === 'front') S.shapes = [...arr.filter(s => !ids.has(s.id)), ...arr.filter(s => ids.has(s.id))];
  else if (where === 'back') S.shapes = [...arr.filter(s => ids.has(s.id)), ...arr.filter(s => !ids.has(s.id))];
  else if (where === 'fwd') { for (let i = arr.length - 2; i >= 0; i--) if (ids.has(arr[i].id) && !ids.has(arr[i + 1].id)) [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]; }
  else if (where === 'bwd') { for (let i = 1; i < arr.length; i++) if (ids.has(arr[i].id) && !ids.has(arr[i - 1].id)) [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]]; }
  renderDoc(); commit('Order'); renderAll(); draw();
}
function align(how) {
  const ss = selShapes().filter(s => !locked(s)); if (!ss.length) return;
  const ref = ss.length === 1 ? { x: 0, y: 0, w: S.doc.w, h: S.doc.h } : groupBox(ss);
  ss.forEach(s => {
    const b = bbox(s); let dx = 0, dy = 0;
    if (how === 'L') dx = ref.x - b.x; if (how === 'R') dx = ref.x + ref.w - (b.x + b.w); if (how === 'C') dx = Math.round(ref.x + ref.w / 2 - b.w / 2) - b.x;
    if (how === 'T') dy = ref.y - b.y; if (how === 'B') dy = ref.y + ref.h - (b.y + b.h); if (how === 'M') dy = Math.round(ref.y + ref.h / 2 - b.h / 2) - b.y;
    s.x += dx; s.y += dy;
  });
  renderDoc(); commit('Align'); renderAll(); draw();
}
function distribute(axis) {
  const ss = selShapes().filter(s => !locked(s)); if (ss.length < 3) return;
  const k = axis === 'x' ? ['x', 'w'] : ['y', 'h'];
  const list = ss.map(s => ({ s, b: bbox(s) })).sort((a, b) => a.b[k[0]] - b.b[k[0]]);
  const first = list[0].b, last = list[list.length - 1].b;
  const total = list.reduce((a, o) => a + o.b[k[1]], 0), span = last[k[0]] + last[k[1]] - first[k[0]];
  const gap = (span - total) / (list.length - 1);
  let pos = first[k[0]];
  list.forEach(o => { const t = Math.round(pos); o.s[k[0]] += t - o.b[k[0]]; pos += o.b[k[1]] + gap; });
  renderDoc(); commit('Space evenly'); renderAll(); draw();
}
function repeatSel(nx, ny, gx, gy) {
  const ss = selShapes(); if (!ss.length) return;
  const b = groupBox(ss); const out = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (!i && !j) continue;
    ss.forEach(s => out.push(cloneShape(s, i * (b.w + gx), j * (b.h + gy))));
  }
  S.shapes.push(...out); S.sel = [...S.sel, ...out.map(c => c.id)];
  renderDoc(); commit('Repeat'); renderAll(); draw(); toast(`Made ${out.length} copies`);
}

/* ---------- panels ---------- */
let geomRefs = {};
const FOLD = 'roarmask-fold';
let folds = {}; try { folds = JSON.parse(localStorage.getItem(FOLD) || '{}') || {}; } catch (e) {}
const saveFolds = () => { try { localStorage.setItem(FOLD, JSON.stringify(folds)); } catch (e) {} };
const CHEV = '<svg class="chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';
const SUBI = {
  geo: ['<path d="M5 9V5h4M15 5h4v4M19 15v4h-4M9 19H5v-4"/>', 'rgba(58,167,232,.16)', '#3aa7e8'],
  fill: ['<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>', 'rgba(255,255,255,.1)', '#e8eaee'],
  outline: ['<rect x="4" y="4" width="16" height="16" rx="3"/>', 'rgba(255,255,255,.1)', '#e8eaee'],
  combine: ['<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>', 'rgba(191,90,242,.18)', '#c98cf5'],
  arrange: ['<path d="M4 6h16M4 12h10M4 18h6"/>', 'rgba(50,215,75,.15)', '#5bd47a'],
  repeat: ['<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>', 'rgba(255,178,36,.16)', '#ffb224'],
  size: ['<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M8 21h8M12 17v4"/>', 'rgba(58,167,232,.16)', '#3aa7e8'],
  bg: ['<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 15l5-5 4 4 2-2 5 5"/>', 'rgba(255,255,255,.1)', '#e8eaee'],
  cab: ['<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M9 5v14M15 5v14M3 12h18"/>', 'rgba(255,159,10,.16)', '#ffa31a'],
  grid: ['<path d="M4 9h16M4 15h16M9 4v16M15 4v16"/>', 'rgba(58,167,232,.16)', '#3aa7e8'],
  ref: ['<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>', 'rgba(255,79,216,.15)', '#ff6fe0'],
  out: ['<path d="M12 4v11M7 10l5 5 5-5M5 19h14"/>', 'rgba(50,215,75,.15)', '#5bd47a']
};
function sub(key, title, html, ic) {
  const k = SUBI[ic || key] || SUBI.geo;
  return `<div class="sub ${folds['s:' + key] ? 'folded' : ''}" data-sub="${key}"><button class="sub-head" type="button"><span class="si" style="--c:${k[1]};--ci:${k[2]}"><svg viewBox="0 0 24 24">${k[0]}</svg></span>${esc(title)}${CHEV}</button><div class="sub-body">${html}</div></div>`;
}
document.addEventListener('click', e => {
  const sh = e.target.closest('.sub-head');
  if (sh) { const g = sh.parentElement, k = 's:' + g.dataset.sub; g.classList.toggle('folded'); folds[k] = g.classList.contains('folded'); saveFolds(); return; }
  const hd = e.target.closest('.sec-head');
  if (hd) { const g = hd.parentElement, k = g.dataset.fold; g.classList.toggle('folded'); folds[k] = g.classList.contains('folded'); saveFolds(); }
});
const PANE = 'roarmask-pane';
let panes = { l: 'layers', r: 'design' }; try { panes = Object.assign(panes, JSON.parse(localStorage.getItem(PANE) || '{}')); } catch (e) {}
function setPane(side, name) {
  panes[side] = name; try { localStorage.setItem(PANE, JSON.stringify(panes)); } catch (e) {}
  document.querySelectorAll(`.ptabs[data-side="${side}"] .ptab`).forEach(b => b.classList.toggle('on', b.dataset.pane === name));
  const host = side === 'l' ? '.lpanel' : '.side';
  document.querySelectorAll(host + ' .pane').forEach(p => p.hidden = p.dataset.pane !== name);
}
document.querySelectorAll('.ptab').forEach(b => b.addEventListener('click', () => setPane(b.parentElement.dataset.side, b.dataset.pane)));
function setSide(on) { $('.body').classList.toggle('no-side', !on); $('#sideBtn').classList.toggle('on', on); folds._side = !on; saveFolds(); }
function applyFolds() {}
function fld(label, id, val, attrs = '') { return `<label class="fld"><span>${label}</span><input id="${id}" type="number" step="1" value="${esc(val)}" ${attrs}></label>`; }
function seg(id, opts, cur) { return `<div class="seg" data-seg="${id}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${v === cur ? 'on' : ''}">${t}</button>`).join('')}</div>`; }
function colourRow(key, p) {
  const sw = p.m === 'cut' ? 'transparent' : p.c;
  return `<div class="row"><div class="colour" style="flex:1;min-width:0">
      <label class="sw" title="Pick a colour"><i style="background:${esc(sw)};opacity:${p.o / 100}"></i><input type="color" id="${key}C" value="${esc(p.c)}"></label>
      <label class="fld wide"><span>#</span><input id="${key}Hex" type="text" value="${esc(p.c.replace('#', ''))}" maxlength="6" spellcheck="false"></label>
      <label class="fld" style="width:88px"><span>%</span><input id="${key}O" type="number" min="0" max="100" step="1" value="${p.o}"></label></div></div>
    <div class="row"><div class="dots">${['#ffffff', '#000000', '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#00ffff', '#ff00ff'].map(c => `<button type="button" class="dot" data-dot="${key}" data-c="${c}" style="background:${c}" title="${c}"></button>`).join('')}</div></div>`;
}
let lastSelN = 0;
const QUICK = [['rect', 'Box', '<rect x="4" y="6" width="16" height="12" rx="1.5"/>'], ['pill', 'Rounded', '<rect x="3" y="7" width="18" height="10" rx="5"/>'], ['ellipse', 'Round', '<ellipse cx="12" cy="12" rx="8.5" ry="6.5"/>'], ['polygon', 'Polygon', '<path d="M12 3l8.5 6.2-3.2 10H6.7l-3.2-10z"/>'], ['line', 'Line', '<path d="M5 19L19 5"/>'], ['arc', 'Arc', '<path d="M9 4a10 10 0 0 0 0 16"/>'], ['pen', 'Pen', '<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/>'], ['pick', 'Picker', '<path d="M14.5 4.5l5 5M12 7l5 5-8.5 8.5H4v-4.5z"/>']];
function renderSel() {
  const ss = selShapes(), el = $('#selSec');
  if (ss.length && !lastSelN && panes.r !== 'design') setPane('r', 'design');
  lastSelN = ss.length;
  if (!ss.length) {
    el.innerHTML = `<div class="empty-sel"><b>Nothing selected</b>Pick a tool and drag on the screen, or click a shape.</div>
      <div class="quick">${QUICK.map(([t, l, ic]) => `<button type="button" data-quick="${t}"><svg class="i" viewBox="0 0 24 24">${ic}</svg>${l}</button>`).join('')}</div>
      <p class="hint" style="text-align:center">Press <kbd>?</kbd> for every shortcut.</p>`;
    el.querySelectorAll('[data-quick]').forEach(b => b.addEventListener('click', () => setTool(b.dataset.quick)));
    geomRefs = {}; return;
  }
  const s = ss[0], one = ss.length === 1, b0 = groupBox(ss), b = one && s.type !== 'line' ? { x: s.x, y: s.y, w: s.w, h: s.h } : b0;
  const isLine = one && s.type === 'line', isArc = one && s.type === 'arc', isRect = ss.every(x => x.type === 'rect'), isCombo = one && s.type === 'combo', isReg = one && s.type === 'poly' && s.reg;
  const hasFill = ss.some(x => x.type === 'rect' || x.type === 'ellipse' || x.type === 'poly' || x.type === 'combo');
  const kind = one ? (isReg ? (s.reg.star ? 'Star' : 'Polygon') : TYPE_NAME[s.type]) : ss.length + ' shapes';
  let h = `<div class="selhead"><span class="chip">${kind}</span>${one ? `<label class="fld"><input id="sName" type="text" value="${esc(s.name)}" spellcheck="false" aria-label="Name" style="font-family:var(--f-ui)"></label>` : '<span style="flex:1"></span>'}
    <button class="round sm" id="aDup" title="Duplicate (Ctrl/Cmd+D)">${ICON.dup}</button><button class="round sm danger" id="aDel" title="Delete (Del)">${ICON.trash}</button></div>`;
  // 1 Position and size
  let g = '';
  if (isLine) g += `<div class="g2">${fld('X1', 'gX1', s.x)}${fld('Y1', 'gY1', s.y)}${fld('X2', 'gX2', s.x + s.w)}${fld('Y2', 'gY2', s.y + s.h)}</div>
      <div class="row"><span class="readout" id="lenOut">Length ${Math.round(Math.hypot(s.w, s.h))} px</span></div>`;
  else g += `<div class="g2">${fld('X', 'gX', b.x)}${fld('Y', 'gY', b.y)}${fld('W', 'gW', b.w, 'min="1"')}${fld('H', 'gH', b.h, 'min="1"')}</div>`;
  if (one && canRot(s)) g += `<div class="row"><label class="fld" style="width:112px"><span>Angle°</span><input id="gRot" type="number" step="1" value="${Math.round(s.rot || 0)}"></label>${[0, 45, 90, -45].map(v => `<button class="pill sm" data-rot="${v}" style="padding:0 8px">${v}°</button>`).join('')}</div>`;
  if (isRect) g += `<div class="row"><label class="fld wide"><span>Corner</span><input id="gR" type="number" min="0" step="1" value="${Math.min(s.r, Math.floor(Math.min(s.w, s.h) / 2))}"></label><button class="pill sm" id="rMax" title="Fully rounded ends">Pill</button><button class="pill sm" id="r0">Square</button></div>`;
  if (isArc) g += `<div class="g2">${fld('From°', 'gA0', s.a0)}${fld('To°', 'gA1', s.a1)}</div>
    <div class="row">${[['Left', 135, 225], ['Right', 315, 45], ['Top', 225, 315], ['Bottom', 45, 135], ['Half', 180, 360]].map(([t, a, c]) => `<button class="pill sm" data-arc="${a},${c}" style="padding:0 8px">${t}</button>`).join('')}</div>`;
  if (isReg) g += `<div class="row"><label class="fld" style="width:112px"><span>Sides</span><input id="gN" type="number" min="3" max="24" step="1" value="${s.reg.n}"></label>${[3, 5, 6, 8].map(v => `<button class="pill sm" data-sides="${v}" style="padding:0 9px">${v}</button>`).join('')}</div>
    <div class="row"><span class="lbl">Star</span><input class="rng" type="range" id="gStar" min="0" max="90" value="${Math.round((s.reg.star || 0) * 100)}" aria-label="Star depth"><span class="readout" id="gStarV" style="min-width:36px;text-align:right">${Math.round((s.reg.star || 0) * 100)}%</span></div>`;
  if (isCombo) g += `<div class="row">${seg('cOp', [['unite', 'Unite'], ['subtract', 'Subtract'], ['intersect', 'Intersect'], ['exclude', 'Exclude']], s.op)}</div>
    <div class="row"><button class="pill sm" id="cRel" title="Back to the separate shapes">Release</button><span class="readout">${s.kids.length} shapes inside</span></div>`;
  g += `<div class="row"><button class="pill sm" id="aFill" title="Make it exactly as big as the screen">${one ? 'Fill the screen' : 'Fit to the screen'}</button></div>`;
  h += sub('geo', 'Position and size', g, 'geo');
  // 2 Fill / 3 Outline
  if (hasFill) h += sub('fill', 'Fill', `<div class="row">${seg('fillM', [['none', 'None'], ['color', 'Colour'], ['cut', 'Transparent']], s.fill.m)}</div>${s.fill.m === 'color' ? colourRow('f', s.fill) : s.fill.m === 'cut' ? `<p class="hint">Cuts a see-through hole in everything under it. <label class="fld" style="width:96px;display:inline-flex;margin-left:6px;vertical-align:middle"><span>%</span><input id="fO" type="number" min="0" max="100" step="1" value="${s.fill.o}"></label></p>` : ''}`, 'fill');
  let o = `<div class="row">${seg('strokeM', [['none', 'None'], ['color', 'Colour'], ['cut', 'Transparent']], s.stroke.m)}</div>`;
  if (s.stroke.m !== 'none') {
    o += `<div class="row"><label class="fld" style="width:112px"><span>Width</span><input id="sW" type="number" min="1" step="1" value="${s.stroke.w}"></label>
      ${!isLine && s.type !== 'poly' ? seg('strokeAl', [['in', 'Inside'], ['center', 'Center'], ['out', 'Outside']], s.stroke.al) : ''}</div>
      <div class="row">${[1, 2, 4, 8, 16, 32].map(v => `<button class="pill sm" data-sw="${v}" style="padding:0 9px">${v}</button>`).join('')}</div>`;
    o += s.stroke.m === 'color' ? colourRow('s', s.stroke) : `<p class="hint">The line cuts a see-through gap. <label class="fld" style="width:96px;display:inline-flex;margin-left:6px;vertical-align:middle"><span>%</span><input id="sO" type="number" min="0" max="100" step="1" value="${s.stroke.o}"></label></p>`;
  }
  if (!isCombo) h += sub('outline', isLine || isArc ? 'Line' : 'Outline', o, 'outline');
  // 4 Combine
  if (ss.length >= 2) h += sub('combine', 'Combine into one', `<div class="cmb">${[['unite', 'Unite', '<path d="M4 4h10v6h6v10H10v-6H4z"/>'], ['subtract', 'Subtract', '<path d="M4 4h10v6h-4v4H4z"/><path d="M10 10h10v10H10z" stroke-dasharray="2 2"/>'], ['intersect', 'Intersect', '<path d="M4 4h10v10H4z" stroke-dasharray="2 2"/><path d="M10 10h10v10H10z" stroke-dasharray="2 2"/><path d="M10 10h4v4h-4z" fill="currentColor"/>'], ['exclude', 'Exclude', '<path d="M4 4h10v6h-4v4H4zM14 10h6v10H10v-6h4z"/>']].map(([k, t, ic]) => `<button class="pill" data-comb="${k}" title="${t}: the bottom shape ${k === 'subtract' ? 'minus the ones above it' : k === 'intersect' ? 'only where all overlap' : k === 'exclude' ? 'without where they overlap' : 'joined with the others'}"><svg class="i" viewBox="0 0 24 24">${ic}</svg>${t}</button>`).join('')}</div>
    <p class="hint" style="margin-top:8px">They become one shape with the bottom one's colour. Release brings them back.</p>`, 'combine');
  // DaVinci Resolve: the RoarMask plugin reads names, mirror pairs and folders (flash groups)
  if (one && hasFill && s.type !== 'line' && s.type !== 'arc') {
    const others = S.shapes.filter(x => x.id !== s.id && ['rect', 'ellipse', 'poly', 'combo'].includes(x.type)), gp = grpOf(s);
    h += sub('resolve', 'DaVinci Resolve', `<div class="row"><label class="fld wide"><span>Mirror of</span><select id="sMir" aria-label="Mirror of">
      <option value="">Auto (same size, other side)</option>${others.map(x => `<option value="${esc(x.id)}"${s.mir === x.id ? ' selected' : ''}>${esc(x.name || TYPE_NAME[x.type])}</option>`).join('')}</select></label></div>
      <p class="hint">In Resolve this screen is <b>${esc(s.name || TYPE_NAME[s.type])}</b>${gp ? `, flash group <b>${esc(gp.name)}</b>` : ''}. Folders become flash groups. Export › DaVinci Resolve for the plugin.</p>`, 'arrange');
  }
  // 5 Arrange: align, flip, mirror, order, folders
  h += sub('arrange', 'Arrange', `<div class="lbl" style="margin-bottom:6px">Align ${one ? 'to the screen' : 'to each other'}</div>
    <div class="row">${[['L', 'aL', 'Left'], ['C', 'aC', 'Centre'], ['R', 'aR', 'Right'], ['T', 'aT', 'Top'], ['M', 'aM', 'Middle'], ['B', 'aB', 'Bottom']].map(([k, ic, t]) => `<button class="round sm" data-align="${k}" title="${t}">${ICON[ic]}</button>`).join('')}
    ${ss.length >= 3 ? `<button class="round sm" data-dist="x" title="Space evenly across">${ICON.dH}</button><button class="round sm" data-dist="y" title="Space evenly down">${ICON.dV}</button>` : ''}</div>
    <div class="lbl" style="margin:10px 0 6px">Flip and mirror</div>
    <div class="row"><button class="pill sm" data-flip="x" title="Flip left to right (Shift+H)">${I2('<path d="M12 3v18M8 7l-5 5 5 5V7zM16 7l5 5-5 5V7z"/>')}Flip ↔</button><button class="pill sm" data-flip="y" title="Flip top to bottom (Shift+V)">${I2('<path d="M3 12h18M7 8l5-5 5 5H7zM7 16l5 5 5-5H7z"/>')}Flip ↕</button></div>
    <div class="row"><button class="pill sm" data-mirror="x" title="A mirrored copy on the other side of the screen's centre">Mirror copy ↔</button><button class="pill sm" data-mirror="y" title="A mirrored copy above or below the screen's centre">Mirror copy ↕</button></div>
    <div class="lbl" style="margin:10px 0 6px">Order and folders</div>
    <div class="row"><button class="round sm" data-order="front" title="To front">${ICON.front}</button><button class="round sm" data-order="fwd" title="Forward">${ICON.fwd}</button><button class="round sm" data-order="bwd" title="Backward">${ICON.bwd}</button><button class="round sm" data-order="back" title="To back">${ICON.back}</button>
      <button class="pill sm" id="aGrp" title="Put these in a folder (Ctrl/Cmd+G)">Group</button>${ss.some(x => x.g) ? '<button class="pill sm" id="aUngrp" title="Take them out of their folder (Ctrl/Cmd+Shift+G)">Ungroup</button>' : ''}</div>`, 'arrange');
  // 6 Repeat
  h += sub('repeat', 'Repeat in rows', `<div class="g2">${fld('Across', 'rpX', 4, 'min="1"')}${fld('Down', 'rpY', 1, 'min="1"')}${fld('Gap X', 'rpGX', 10)}${fld('Gap Y', 'rpGY', 10)}</div>
    <div class="row"><button class="pill sm" id="rpGo">Make copies</button><span class="readout">gaps in px</span></div>`, 'repeat');
  el.innerHTML = h;
  wireSel(ss);
}
const I2 = d => `<svg class="i" viewBox="0 0 24 24" style="width:15px;height:15px">${d}</svg>`;
const FIELD = { gN: 'sides', gRot: 'angle', sName: 'name', gX: 'position', gY: 'position', gW: 'size', gH: 'size', gX1: 'line', gY1: 'line', gX2: 'line', gY2: 'line', gR: 'corner', gA0: 'arc', gA1: 'arc', fC: 'fill colour', fHex: 'fill colour', fO: 'fill opacity', sC: 'outline colour', sHex: 'outline colour', sO: 'outline opacity', sW: 'outline width' };
function wireSel(ss) {
  const el = $('#selSec'), q = id => el.querySelector('#' + id);
  const live = () => { renderDoc(); draw(); renderLayers(); };
  const on = (id, fn) => { const i = q(id); if (!i) return; i.addEventListener('input', () => { fn(i.value); live(); }); i.addEventListener('change', () => { commit('Edit ' + (FIELD[id] || 'shape')); renderSel(); }); };
  const num = v => { const n = Math.round(parseFloat(v)); return isFinite(n) ? n : null; };
  geomRefs = { gX: q('gX'), gY: q('gY'), gW: q('gW'), gH: q('gH'), gX1: q('gX1'), gY1: q('gY1'), gX2: q('gX2'), gY2: q('gY2'), len: q('lenOut') };
  on('sName', v => { ss[0].name = v; });
  const setBox = (k, v) => {
    const n = num(v); if (n === null) return;
    const list = ss.filter(s => !locked(s));
    if (list.length === 1 && list[0].type !== 'line') { const s1 = list[0]; if (k === 'w' || k === 'h') { const c = ctr(s1); s1[k] = Math.max(1, n); if (isRot(s1)) { s1.x = Math.round(c.x - s1.w / 2); s1.y = Math.round(c.y - s1.h / 2); } } else s1[k] = n; return; }
    const b = groupBox(list), nb = { ...b };
    if (k === 'w' || k === 'h') nb[k] = Math.max(1, n); else nb[k] = n;
    applyBox(list.map(s => JSON.parse(JSON.stringify(s))), b, nb);
  };
  ['X', 'Y', 'W', 'H'].forEach(k => on('g' + k, v => setBox(k.toLowerCase(), v)));
  on('gX1', v => { const n = num(v), s = ss[0]; if (n === null) return; const x2 = s.x + s.w; s.x = n; s.w = x2 - n; });
  on('gY1', v => { const n = num(v), s = ss[0]; if (n === null) return; const y2 = s.y + s.h; s.y = n; s.h = y2 - n; });
  on('gX2', v => { const n = num(v), s = ss[0]; if (n !== null) s.w = n - s.x; });
  on('gY2', v => { const n = num(v), s = ss[0]; if (n !== null) s.h = n - s.y; });
  on('gR', v => { const n = num(v); if (n !== null) ss.forEach(s => s.r = Math.max(0, n)); });
  q('rMax') && q('rMax').addEventListener('click', () => { ss.forEach(s => s.r = Math.floor(Math.min(s.w, s.h) / 2)); renderDoc(); commit('Edit shape'); renderSel(); draw(); });
  q('r0') && q('r0').addEventListener('click', () => { ss.forEach(s => s.r = 0); renderDoc(); commit('Edit shape'); renderSel(); draw(); });
  on('gRot', v => { const n = num(v); if (n !== null) ss[0].rot = ((n % 360) + 540) % 360 - 180; });
  el.querySelectorAll('[data-rot]').forEach(b => b.addEventListener('click', () => { ss[0].rot = +b.dataset.rot; renderDoc(); commit('Rotate'); renderSel(); draw(); }));
  el.querySelectorAll('[data-comb]').forEach(b => b.addEventListener('click', () => combineSel(b.dataset.comb)));
  q('cRel') && q('cRel').addEventListener('click', () => releaseCombo(ss[0]));
  q('aGrp') && q('aGrp').addEventListener('click', groupSel);
  const mi = q('sMir'); if (mi) mi.addEventListener('change', () => {
    const a = ss[0], was = a.mir && S.shapes.find(x => x.id === a.mir);
    if (was && was.mir === a.id) delete was.mir;
    if (mi.value) { a.mir = mi.value; const b = S.shapes.find(x => x.id === mi.value); if (b) { if (b.mir) { const c = S.shapes.find(x => x.id === b.mir); if (c && c.mir === b.id) delete c.mir; } b.mir = a.id; } }
    else delete a.mir;
    commit('Mirror pair'); renderSel();
  });
  q('aFill') && q('aFill').addEventListener('click', fillScreen);
  el.querySelectorAll('[data-flip]').forEach(b => b.addEventListener('click', () => flipSel(b.dataset.flip)));
  el.querySelectorAll('[data-mirror]').forEach(b => b.addEventListener('click', () => mirrorCopy(b.dataset.mirror)));
  el.querySelectorAll('[data-sides]').forEach(b => b.addEventListener('click', () => { ss[0].reg.n = +b.dataset.sides; regPts(ss[0]); renderDoc(); commit('Sides'); renderSel(); draw(); }));
  on('gN', v => { const n = num(v); if (n !== null) { ss[0].reg.n = clamp(n, 3, 24); regPts(ss[0]); } });
  const st = q('gStar'); if (st) { st.addEventListener('input', () => { ss[0].reg.star = +st.value / 100; q('gStarV').textContent = st.value + '%'; regPts(ss[0]); renderDoc(); draw(); }); st.addEventListener('change', () => commit('Star')); }
  q('aUngrp') && q('aUngrp').addEventListener('click', ungroupSel);
  on('gA0', v => { const n = num(v); if (n !== null) ss[0].a0 = n; });
  on('gA1', v => { const n = num(v); if (n !== null) ss[0].a1 = n; });
  el.querySelectorAll('[data-arc]').forEach(b => b.addEventListener('click', () => { const [a, c] = b.dataset.arc.split(',').map(Number); ss[0].a0 = a; ss[0].a1 = c; renderDoc(); commit(); renderSel(); draw(); }));
  el.querySelectorAll('[data-seg]').forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    const v = b.dataset.v, k = g.dataset.seg;
    if (k === 'cOp') { ss[0].op = v; renderDoc(); commit('Combine'); renderSel(); draw(); return; }
    ss.forEach(s => { if (k === 'fillM') { if (s.type !== 'line' && s.type !== 'arc') s.fill.m = v; } else if (k === 'strokeM') { s.stroke.m = v; if (v !== 'none' && !(s.stroke.w > 0)) s.stroke.w = 1; } else if (k === 'strokeAl') s.stroke.al = v; });
    renderDoc(); commit('Edit shape'); renderSel(); renderLayers(); draw();
  })));
  for (const [key, part] of [['f', 'fill'], ['s', 'stroke']]) {
    const setC = c => ss.forEach(s => { if (part === 'fill' && (s.type === 'line' || s.type === 'arc')) return; s[part].c = c; });
    on(key + 'C', v => { setC(v); const hx = q(key + 'Hex'); if (hx) hx.value = v.slice(1); const swi = q(key + 'C').previousElementSibling; if (swi) swi.style.background = v; });
    on(key + 'Hex', v => { const t = v.replace(/[^0-9a-f]/gi, ''); if (t.length === 6 || t.length === 3) { const c = '#' + (t.length === 3 ? t.split('').map(x => x + x).join('') : t).toLowerCase(); setC(c); const ci = q(key + 'C'); if (ci) ci.value = c; ci.previousElementSibling.style.background = c; } });
    on(key + 'O', v => { const n = num(v); if (n !== null) ss.forEach(s => { s[part].o = clamp(n, 0, 100); }); });
  }
  el.querySelectorAll('[data-dot]').forEach(b => b.addEventListener('click', () => { const part = b.dataset.dot === 'f' ? 'fill' : 'stroke'; ss.forEach(s => { if (part === 'fill' && (s.type === 'line' || s.type === 'arc')) return; s[part].c = b.dataset.c; }); renderDoc(); commit('Edit shape'); renderSel(); renderLayers(); draw(); }));
  on('sW', v => { const n = num(v); if (n !== null) ss.forEach(s => s.stroke.w = Math.max(1, n)); });
  el.querySelectorAll('[data-sw]').forEach(b => b.addEventListener('click', () => { ss.forEach(s => s.stroke.w = +b.dataset.sw); renderDoc(); commit(); renderSel(); draw(); }));
  el.querySelectorAll('[data-align]').forEach(b => b.addEventListener('click', () => align(b.dataset.align)));
  el.querySelectorAll('[data-dist]').forEach(b => b.addEventListener('click', () => distribute(b.dataset.dist)));
  el.querySelectorAll('[data-order]').forEach(b => b.addEventListener('click', () => order(b.dataset.order)));
  q('aDup').addEventListener('click', () => duplicateSel());
  q('aDel').addEventListener('click', deleteSel);
  q('rpGo').addEventListener('click', () => { const g = id => Math.round(+q(id).value) || 0; repeatSel(Math.max(1, g('rpX')), Math.max(1, g('rpY')), g('rpGX'), g('rpGY')); });
}
function syncGeom() {
  const ss = selShapes(); if (!ss.length) return;
  const set = (el, v) => { if (el && document.activeElement !== el) el.value = v; };
  const r = geomRefs;
  if (r.gX1) { const s = ss[0]; set(r.gX1, s.x); set(r.gY1, s.y); set(r.gX2, s.x + s.w); set(r.gY2, s.y + s.h); if (r.len) r.len.textContent = `Length ${Math.round(Math.hypot(s.w, s.h))} px`; }
  else { const b = ss.length === 1 ? ss[0] : groupBox(ss); set(r.gX, b.x); set(r.gY, b.y); set(r.gW, b.w); set(r.gH, b.h); }
  const rt = document.querySelector('#gRot'); if (rt && ss.length === 1 && document.activeElement !== rt) rt.value = Math.round(ss[0].rot || 0);
}
function renderDocPanel() {
  const d = S.doc, el = $('#docSec');
  const pre = PRESETS.findIndex(p => p[1] === d.w && p[2] === d.h);
  el.innerHTML = `
    ${sub('size', 'Screen size', `<div class="g2">${fld('W', 'dW', d.w, 'min="1" max="16384"')}${fld('H', 'dH', d.h, 'min="1" max="16384"')}</div>
    <div class="row"><select class="sel" id="dPre" aria-label="Screen size preset"><option value="-1">Custom size</option>${PRESETS.map((p, i) => `<option value="${i}" ${i === pre ? 'selected' : ''}>${p[0]}</option>`).join('')}</select></div>`, 'size')}
    ${sub('bg', 'Background', `<div class="row">${seg('bg', [['color', 'Colour'], ['none', 'Transparent']], d.bgOn ? 'color' : 'none')}</div>
    ${d.bgOn ? `<div class="row"><div class="colour" style="flex:1"><label class="sw"><i style="background:${esc(d.bg)}"></i><input type="color" id="dBg" value="${esc(d.bg)}"></label>
      <div class="dots">${['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff'].map(c => `<button type="button" class="dot" data-bgdot="${c}" style="background:${c}" title="${c}"></button>`).join('')}</div></div></div>` : ''}`, 'bg')}
    ${sub('out', 'Output', `<div class="chk"><span>Invert the mask (white ↔ black)</span><button class="tg ${d.invert ? 'on' : ''}" data-tg="invert" role="switch" aria-checked="${!!d.invert}" aria-label="Invert the mask"></button></div>
    <div class="chk"><span>Hard pixel edges (no smoothing)</span><button class="tg ${d.hard ? 'on' : ''}" data-tg="hard" role="switch" aria-checked="${d.hard}" aria-label="Hard pixel edges"></button></div>`, 'out')}
    ${sub('ref', 'Reference picture', '<div id="refSec"></div>', 'ref')}
    ${sub('cab', 'LED cabinets', `<div class="chk"><span>Show the cabinets</span><button class="tg ${d.cab.on ? 'on' : ''}" data-cab="on" role="switch" aria-checked="${d.cab.on}" aria-label="Show the cabinets"></button></div>
      <div class="g2">${fld('W', 'cW', d.cab.w, 'min="1"')}${fld('H', 'cH', d.cab.h, 'min="1"')}</div>
      <div class="row">${[128, 160, 168, 192, 200, 256].map(v => `<button class="pill sm" data-cabsz="${v}" style="padding:0 8px">${v}</button>`).join('')}</div>
      <div class="chk"><span>Name each cabinet (A1, B1…)</span><button class="tg ${d.cab.labels ? 'on' : ''}" data-cab="labels" role="switch" aria-checked="${d.cab.labels}" aria-label="Name each cabinet"></button></div>
      <p class="hint" style="margin-top:6px">${Math.ceil(d.w / d.cab.w)} × ${Math.ceil(d.h / d.cab.h)} = ${Math.ceil(d.w / d.cab.w) * Math.ceil(d.h / d.cab.h)} cabinets${d.w % d.cab.w || d.h % d.cab.h ? ` · the last ones are cut: ${d.w % d.cab.w ? (d.w % d.cab.w) + ' px wide' : ''}${d.w % d.cab.w && d.h % d.cab.h ? ', ' : ''}${d.h % d.cab.h ? (d.h % d.cab.h) + ' px high' : ''}` : ' · they fit exactly'}. Shapes snap to their edges.</p>`)}
    ${sub('grid', 'Grid and snapping', `<div class="row"><label class="fld" style="width:130px"><span>Grid</span><input id="dGrid" type="number" min="1" step="1" value="${d.grid}"></label>
      <div class="dots" style="gap:4px">${[1, 5, 10, 16, 32, 64].map(v => `<button class="pill sm" data-grid="${v}" style="padding:0 8px">${v}</button>`).join('')}</div></div>
    ${[['showGrid', 'Show grid'], ['snapGrid', 'Snap to grid'], ['snapObj', 'Snap to shapes, edges and guides'], ['pxGrid', 'Pixel grid when zoomed in']].map(([k, t]) => `<div class="chk"><span>${t}</span><button class="tg ${d[k] ? 'on' : ''}" data-tg="${k}" role="switch" aria-checked="${d[k]}" aria-label="${t}"></button></div>`).join('')}
    <div class="row" style="margin-top:8px"><button class="pill sm" id="clrGuides" ${d.guides.v.length + d.guides.h.length ? '' : 'disabled'}>Clear guides</button><span class="readout">${d.guides.v.length + d.guides.h.length} guides</span></div>`)}`;
  const q = id => el.querySelector('#' + id);
  const resize = () => { const w = clamp(Math.round(+q('dW').value) || 1, 1, 16384), h = clamp(Math.round(+q('dH').value) || 1, 1, 16384); if (w === d.w && h === d.h) return; d.w = w; d.h = h; renderDoc(); commit('Screen'); renderAll(); fit(); };
  q('dW').addEventListener('change', resize); q('dH').addEventListener('change', resize);
  q('dPre').addEventListener('change', e => { const p = PRESETS[+e.target.value]; if (!p) return; d.w = p[1]; d.h = p[2]; renderDoc(); commit('Screen'); renderAll(); fit(); });
  el.querySelectorAll('[data-seg="bg"] button').forEach(b => b.addEventListener('click', () => { d.bgOn = b.dataset.v === 'color'; renderDoc(); commit('Screen'); renderDocPanel(); draw(); }));
  const bg = q('dBg'); if (bg) { bg.addEventListener('input', () => { d.bg = bg.value; bg.previousElementSibling.style.background = bg.value; renderDoc(); draw(); }); bg.addEventListener('change', () => commit('Screen')); }
  el.querySelectorAll('[data-bgdot]').forEach(b => b.addEventListener('click', () => { d.bg = b.dataset.bgdot; renderDoc(); commit('Screen'); renderDocPanel(); draw(); }));
  q('dGrid').addEventListener('change', () => { d.grid = Math.max(1, Math.round(+q('dGrid').value) || 1); commit('Screen'); renderDocPanel(); draw(); });
  el.querySelectorAll('[data-grid]').forEach(b => b.addEventListener('click', () => { d.grid = +b.dataset.grid; commit('Screen'); renderDocPanel(); draw(); }));
  el.querySelectorAll('[data-tg]').forEach(b => b.addEventListener('click', () => toggle(b.dataset.tg)));
  el.querySelectorAll('[data-cab]').forEach(b => b.addEventListener('click', () => { d.cab[b.dataset.cab] = !d.cab[b.dataset.cab]; commit('Cabinets'); renderDocPanel(); draw(); }));
  el.querySelectorAll('[data-cabsz]').forEach(b => b.addEventListener('click', () => { d.cab.w = d.cab.h = +b.dataset.cabsz; d.cab.on = true; commit('Cabinets'); renderDocPanel(); draw(); }));
  for (const k of ['W', 'H']) q('c' + k) && q('c' + k).addEventListener('change', e => { d.cab[k.toLowerCase()] = Math.max(1, Math.round(+e.target.value) || 1); d.cab.on = true; commit('Cabinets'); renderDocPanel(); draw(); });
  q('clrGuides').addEventListener('click', () => { d.guides = { v: [], h: [] }; commit('Screen'); renderDocPanel(); draw(); });
  renderRefPanel();
}
function renderRefPanel() {
  const el = $('#refSec'); if (!el || !S.doc) return;
  const r = S.doc.ref;
  if (!r) { el.innerHTML = `<p class="hint">Put a photo or drawing of the stage under your work, see-through, and draw the mask over it. It is never part of the export.</p><div class="row"><button class="pill sm" id="rAdd"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Add a picture</button></div>`; el.querySelector('#rAdd').addEventListener('click', () => $('#refIn').click()); return; }
  el.innerHTML = `${IMG(REF.src) ? `<img class="reft" alt="Reference picture" src="${IMG(REF.src)}">` : '<p class="hint">The picture is still loading.</p>'}
    <div class="chk"><span>Show it</span><button class="tg ${r.show ? 'on' : ''}" id="rShow" role="switch" aria-checked="${r.show}" aria-label="Show the reference picture"></button></div>
    <div class="row"><span class="lbl">See-through</span><input class="rng" type="range" id="rOp" min="5" max="100" value="${r.op}" aria-label="Opacity"><span class="readout" id="rOpV" style="min-width:36px;text-align:right">${r.op}%</span></div>
    <div class="row"><button class="pill sm" data-rfit="fit">Fit</button><button class="pill sm" data-rfit="fill">Fill</button><button class="pill sm" data-rfit="px">1:1</button><button class="pill sm ${S.refEdit ? 'main' : ''}" id="rMove" title="Drag the picture on the screen">${S.refEdit ? 'Done moving' : 'Move it'}</button></div>
    <div class="g2">${fld('X', 'rX', r.x)}${fld('Y', 'rY', r.y)}${fld('W', 'rW', r.w, 'min="1"')}${fld('H', 'rH', r.h, 'min="1"')}</div>
    <div class="row"><button class="pill sm" id="rRep">Change picture</button><button class="round sm danger" id="rDel" title="Remove the picture">${ICON.trash}</button></div>`;
  const q = id => el.querySelector('#' + id);
  q('rShow').addEventListener('click', () => { r.show = !r.show; commit('Reference'); renderRefPanel(); draw(); });
  q('rOp').addEventListener('input', e => { r.op = +e.target.value; q('rOpV').textContent = r.op + '%'; draw(); });
  q('rOp').addEventListener('change', () => commit('Reference'));
  el.querySelectorAll('[data-rfit]').forEach(b => b.addEventListener('click', () => { refFit(b.dataset.rfit); commit('Reference'); renderRefPanel(); draw(); }));
  q('rMove').addEventListener('click', () => { S.refEdit = !S.refEdit; if (S.refEdit) { r.show = true; setTool('select'); } renderRefPanel(); draw(); });
  for (const k of ['X', 'Y', 'W', 'H']) q('r' + k).addEventListener('change', e => { const n = Math.round(+e.target.value); if (!isFinite(n)) return; const kk = k.toLowerCase(); if (kk === 'w' && REF.img) { r.h = Math.round(Math.max(1, n) * REF.img.naturalHeight / REF.img.naturalWidth); } if (kk === 'h' && REF.img) { r.w = Math.round(Math.max(1, n) * REF.img.naturalWidth / REF.img.naturalHeight); } r[kk] = kk === 'w' || kk === 'h' ? Math.max(1, n) : n; commit('Reference'); renderRefPanel(); draw(); });
  q('rRep').addEventListener('click', () => $('#refIn').click());
  q('rDel').addEventListener('click', () => { S.doc.ref = null; S.refEdit = false; try { localStorage.removeItem(refKey(S.doc.id)); } catch (e) {} setRefImage(S.doc.id, ''); commit('Remove reference'); cloudSoon(true); renderRefPanel(); });
}
function refFit(how) {
  const r = S.doc.ref, d = S.doc; if (!r || !REF.img) return;
  const iw = REF.img.naturalWidth, ih = REF.img.naturalHeight;
  const k = how === 'px' ? 1 : how === 'fill' ? Math.max(d.w / iw, d.h / ih) : Math.min(d.w / iw, d.h / ih);
  r.w = Math.round(iw * k); r.h = Math.round(ih * k); r.x = Math.round((d.w - r.w) / 2); r.y = Math.round((d.h - r.h) / 2);
}
$('#refIn').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const url = URL.createObjectURL(f), im = new Image();
  im.onload = () => {
    const k = Math.min(1, 2400 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    const src = f.type === 'image/png' && c.width * c.height < 1.2e6 ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', .86);
    try { localStorage.setItem(refKey(S.doc.id), src); } catch (er) { toast('The picture is too big to keep in this browser; it stays for this visit and in your account.'); }
    const had = S.doc.ref; S.doc.ref = had || { x: 0, y: 0, w: c.width, h: c.height, op: 50, show: true };
    setRefImage(S.doc.id, src, () => { if (!had) refFit('fit'); S.doc.ref.show = true; commit('Reference picture'); cloudSoon(true); renderRefPanel(); draw(); });
  };
  im.onerror = () => { URL.revokeObjectURL(url); toast('That picture could not be opened.'); };
  im.src = url;
});
function toggle(k) { S.doc[k] = !S.doc[k]; if (k === 'hard' || k === 'invert') renderDoc(); commit({ showGrid: 'Grid', snapGrid: 'Snap', snapObj: 'Snap', pxGrid: 'Pixel grid', hard: 'Hard edges', invert: 'Invert' }[k] || 'Settings'); renderDocPanel(); refreshRail(); draw(); }
function refreshRail() { $('#tgGrid').classList.toggle('on', S.doc.showGrid); $('#tgSnap').classList.toggle('on', S.doc.snapGrid); $('#tgPx').classList.toggle('on', S.doc.pxGrid); $('#tgCab').classList.toggle('on', !!(S.doc.cab && S.doc.cab.on)); }
let dragId = null;
function startRename(id) {
  const s = byId(id), row = document.querySelector('#layers .layer[data-id="' + id + '"]'); if (!s || !row) return;
  const nm = row.querySelector('.nm'), inp = document.createElement('input');
  inp.value = s.name; nm.textContent = ''; nm.appendChild(inp); inp.focus(); inp.select(); row.draggable = false;
  let over = false;
  const done = ok => { if (over) return; over = true; if (ok && inp.value.trim() && inp.value.trim() !== s.name) { s.name = inp.value.trim(); commit('Rename layer'); } renderAll(); };
  inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') done(true); if (ev.key === 'Escape') done(false); ev.stopPropagation(); });
  inp.addEventListener('blur', () => done(true));
  inp.addEventListener('click', ev => ev.stopPropagation());
}
function layerRow(s, inGroup) {
  const row = document.createElement('div');
  row.className = 'layer' + (S.sel.includes(s.id) ? ' on' : '') + (s.vis ? '' : ' off') + (inGroup ? ' in' : '');
  const col = s.type === 'line' || s.type === 'arc' ? (s.stroke.m === 'color' ? s.stroke.c : 'transparent') : (s.fill.m === 'color' ? s.fill.c : s.stroke.m === 'color' ? s.stroke.c : 'transparent');
  row.innerHTML = `<span class="tic" style="background:${esc(col)};${s.type === 'ellipse' ? 'border-radius:50%' : s.type === 'rect' && s.r > 0 ? 'border-radius:6px' : s.type === 'poly' ? 'clip-path:polygon(50% 0,100% 100%,0 100%)' : s.type === 'combo' ? 'border-radius:3px 9px' : ''}"></span><span class="nm"></span>
    <button class="round" data-k="vis" title="${s.vis ? 'Hide' : 'Show'}">${s.vis ? ICON.eye : ICON.eyeOff}</button>
    <button class="round" data-k="lock" title="${s.lock ? 'Unlock' : 'Lock'}" style="${s.lock ? 'opacity:1;color:var(--accent)' : ''}">${s.lock ? ICON.lock : ICON.unlock}</button>`;
  row.querySelector('.nm').textContent = s.name || TYPE_NAME[s.type];
  row.draggable = true; row.dataset.id = s.id;
  row.addEventListener('dragstart', e => { dragId = s.id; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', s.id); } catch (er) {} });
  row.addEventListener('dragover', e => { if (!dragId || dragId === s.id) return; e.preventDefault(); const r = row.getBoundingClientRect(), above = e.clientY < r.top + r.height / 2; row.classList.toggle('drop-above', above); row.classList.toggle('drop-below', !above); });
  row.addEventListener('dragleave', () => row.classList.remove('drop-above', 'drop-below'));
  row.addEventListener('drop', e => {
    e.preventDefault(); const above = row.classList.contains('drop-above'); row.classList.remove('drop-above', 'drop-below');
    if (!dragId || dragId === s.id) return;
    const moving = dragId.startsWith('g:') ? S.shapes.filter(x => x.g === dragId.slice(2)) : S.sel.includes(dragId) ? S.shapes.filter(x => S.sel.includes(x.id)) : [byId(dragId)];
    if (!moving.length || moving.some(x => x.id === s.id)) return;
    if (!dragId.startsWith('g:')) moving.forEach(x => x.g = s.g || null);
    const rest = S.shapes.filter(x => !moving.includes(x)), at = rest.indexOf(s);
    rest.splice(above ? at + 1 : at, 0, ...moving); S.shapes = rest; dragId = null;
    renderDoc(); commit('Reorder layers'); renderAll(); draw();
  });
  row.addEventListener('dragend', () => { dragId = null; });
  row.addEventListener('click', e => {
    const k = e.target.closest('button') && e.target.closest('button').dataset.k;
    if (k) { s[k] = !s[k]; if (k === 'lock' && s.lock) S.sel = S.sel.filter(i => i !== s.id); renderDoc(); commit(k === 'vis' ? (s.vis ? 'Show ' : 'Hide ') + s.name : (s.lock ? 'Lock ' : 'Unlock ') + s.name); renderAll(); draw(); return; }
    if (e.detail >= 2 && e.target.closest('.nm')) { startRename(s.id); return; }
    const before = S.sel.join();
    if (e.shiftKey || e.metaKey || e.ctrlKey) S.sel = S.sel.includes(s.id) ? S.sel.filter(i => i !== s.id) : [...S.sel, s.id];
    else S.sel = [s.id];
    if (S.sel.join() !== before) { renderAll(); draw(); }
  });
  return row;
}
function groupRow(g, members) {
  const row = document.createElement('div');
  const allSel = members.length && members.every(x => S.sel.includes(x.id));
  row.className = 'layer grp-row' + (allSel ? ' on' : '') + (g.vis ? '' : ' off') + (g.open ? '' : ' closed');
  row.innerHTML = `<button class="fold" data-k="open" title="${g.open ? 'Fold' : 'Unfold'}">${CHEV}</button><svg class="i" viewBox="0 0 24 24" style="width:15px;height:15px;flex:none;opacity:.8"><path d="M3.5 7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/></svg><span class="nm"></span>
    <button class="round" data-k="ungroup" title="Ungroup"><svg class="i" viewBox="0 0 24 24"><path d="M3.5 7a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><path d="M9 13h6"/></svg></button>
    <button class="round" data-k="vis" title="${g.vis ? 'Hide' : 'Show'}">${g.vis ? ICON.eye : ICON.eyeOff}</button>
    <button class="round" data-k="lock" title="${g.lock ? 'Unlock' : 'Lock'}" style="${g.lock ? 'opacity:1;color:var(--accent)' : ''}">${g.lock ? ICON.lock : ICON.unlock}</button>`;
  row.querySelector('.nm').textContent = g.name; row.dataset.gid = g.id;
  row.draggable = true;
  row.addEventListener('dragstart', e => { dragId = 'g:' + g.id; e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', g.id); } catch (er) {} });
  row.addEventListener('dragover', e => { if (!dragId || dragId === 'g:' + g.id) return; e.preventDefault(); row.classList.add('drop-below'); });
  row.addEventListener('dragleave', () => row.classList.remove('drop-below'));
  row.addEventListener('drop', e => {
    e.preventDefault(); row.classList.remove('drop-below'); if (!dragId || dragId.startsWith('g:')) { dragId = null; return; }
    const moving = S.sel.includes(dragId) ? S.shapes.filter(x => S.sel.includes(x.id)) : [byId(dragId)];
    moving.forEach(x => x.g = g.id);
    const rest = S.shapes.filter(x => !moving.includes(x)), last = rest.filter(x => x.g === g.id).pop(), at = last ? rest.indexOf(last) + 1 : rest.length;
    rest.splice(at, 0, ...moving); S.shapes = rest; dragId = null;
    renderDoc(); commit('Move into ' + g.name); renderAll(); draw();
  });
  row.addEventListener('dragend', () => { dragId = null; });
  row.addEventListener('click', e => {
    const k = e.target.closest('button') && e.target.closest('button').dataset.k;
    if (k === 'open') { g.open = !g.open; renderLayers(); return; }
    if (k === 'ungroup') { members.forEach(x => x.g = null); renderDoc(); commit('Ungroup'); renderAll(); draw(); return; }
    if (k) { g[k] = !g[k]; if (k === 'lock' && g.lock) S.sel = S.sel.filter(i => !members.some(x => x.id === i)); renderDoc(); commit((k === 'vis' ? (g.vis ? 'Show ' : 'Hide ') : (g.lock ? 'Lock ' : 'Unlock ')) + g.name); renderAll(); draw(); return; }
    if (e.detail >= 2 && e.target.closest('.nm')) {
      const nm = row.querySelector('.nm'), inp = document.createElement('input'); inp.value = g.name; nm.textContent = ''; nm.appendChild(inp); inp.focus(); inp.select(); row.draggable = false; let over = false;
      const done = ok => { if (over) return; over = true; if (ok && inp.value.trim()) { g.name = inp.value.trim(); commit('Rename group'); } renderAll(); };
      inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') done(true); if (ev.key === 'Escape') done(false); });
      inp.addEventListener('blur', () => done(true)); inp.addEventListener('click', ev => ev.stopPropagation()); return;
    }
    const ids = members.filter(x => !locked(x)).map(x => x.id);
    S.sel = e.shiftKey || e.metaKey || e.ctrlKey ? [...new Set([...S.sel, ...ids])] : ids; renderAll(); draw();
  });
  return row;
}
function renderLayers() {
  const el = $('#layers');
  $('#layerCount').textContent = S.shapes.length ? S.shapes.length + '' : '';
  const none = !S.sel.length; ['lDup', 'lUp', 'lDown', 'lDel', 'lGrp'].forEach(id => { const b = $('#' + id); if (b) b.disabled = none; });
  if (!S.shapes.length) { el.innerHTML = '<div class="empty">No shapes yet. Draw one with the tools on the left.</div>'; return; }
  el.innerHTML = '';
  const done = new Set();
  [...S.shapes].reverse().forEach(s => {
    const g = grpOf(s);
    if (!g) { el.appendChild(layerRow(s, false)); return; }
    if (done.has(g.id)) return; done.add(g.id);
    const members = S.shapes.filter(x => x.g === g.id);
    el.appendChild(groupRow(g, members));
    if (g.open) [...members].reverse().forEach(m => el.appendChild(layerRow(m, true)));
  });
}
function renderAll() {
  $('#docName').value = S.doc.name;
  $('#docSize').textContent = `${S.doc.w} × ${S.doc.h} px`;
  renderSel(); renderDocPanel(); renderLayers(); refreshRail(); refreshUndo();
}

/* ---------- keyboard ---------- */
window.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'select' || tag === 'textarea') { if (e.key === 'Escape') e.target.blur(); return; }
  if ($('.modal-back')) { if (e.key === 'Escape') closeModal(); return; }
  if ($('.home') || !$('#gate').hidden) return;
  const mod = e.metaKey || e.ctrlKey, k = e.key;
  if (k === ' ') { if (!spaceDown) { spaceDown = true; stage.style.cursor = 'grab'; } e.preventDefault(); return; }
  if (mod && k.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
  if (mod && k.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
  if (S.pen) {
    if (k === 'Enter') { e.preventDefault(); finishPen(); return; }
    if (k === 'Escape') { S.pen = null; draw(); return; }
    if (k === 'Backspace' || k === 'Delete') { e.preventDefault(); S.pen.pts.pop(); if (!S.pen.pts.length) S.pen = null; draw(); return; }
  }
  if (mod && k.toLowerCase() === 'g') { e.preventDefault(); e.shiftKey ? ungroupSel() : groupSel(); return; }
  if (mod && (k.toLowerCase() === 'd' || k.toLowerCase() === 'j')) { e.preventDefault(); duplicateSel(); return; }
  if (k === 'Tab' && !mod) { e.preventDefault(); setSide($('.body').classList.contains('no-side')); return; }
  if (mod && k.toLowerCase() === 'a') { e.preventDefault(); selectAll(); return; }
  if (mod && k.toLowerCase() === 'c') { const ss = selShapes(); if (ss.length) { clip = JSON.parse(JSON.stringify(ss)); toast(`Copied ${ss.length}`); } return; }
  if (mod && k.toLowerCase() === 'v') { if (clip) { const c = clip.map(s => cloneShape(s, 10, 10)); clip = c.map(x => JSON.parse(JSON.stringify(x))); S.shapes.push(...c); S.sel = c.map(x => x.id); renderDoc(); commit('Paste'); renderAll(); draw(); } return; }
  if (mod && k.toLowerCase() === 's') { e.preventDefault(); saveJson(); return; }
  if (mod && (k === '=' || k === '+')) { e.preventDefault(); zoomAt(1.25, W / 2, H / 2); return; }
  if (mod && k === '-') { e.preventDefault(); zoomAt(.8, W / 2, H / 2); return; }
  if (mod) return;
  if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); deleteSel(); return; }
  if (k === 'Escape') { if (D && D.mode === 'create') return; S.refEdit = false; S.sel = []; setTool('select'); renderAll(); draw(); return; }
  const arrows = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  if (arrows[k]) { e.preventDefault(); const m = e.shiftKey ? 10 : 1; nudge(arrows[k][0] * m, arrows[k][1] * m); return; }
  if (k === '?') { showKeys(); return; }
  if (e.shiftKey && k.toLowerCase() === 'h' && S.sel.length) { flipSel('x'); return; }
  if (e.shiftKey && k.toLowerCase() === 'v' && S.sel.length) { flipSel('y'); return; }
  const tools = { v: 'select', h: 'hand', r: 'rect', u: 'pill', e: 'ellipse', o: 'polygon', l: 'line', a: 'arc', p: 'pen', i: 'pick' };
  if (tools[k.toLowerCase()]) { setTool(tools[k.toLowerCase()]); return; }
  if (k.toLowerCase() === 'g') { toggle('showGrid'); return; }
  if (k.toLowerCase() === 's') { toggle('snapGrid'); return; }
  if (k === '0') { fit(); return; }
  if (k === '1') { actual(); return; }
  if (k === '+' || k === '=') { zoomAt(1.25, W / 2, H / 2); return; }
  if (k === '-') { zoomAt(.8, W / 2, H / 2); return; }
});
window.addEventListener('keyup', e => { if (e.key === ' ') { spaceDown = false; stage.style.cursor = S.tool === 'hand' ? 'grab' : 'default'; } });

/* ---------- files ---------- */
let dl;
async function getDl() { if (dl === undefined) { try { dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { dl = null; } } return dl; }
getDl();
const safe = n => (n || 'mask').replace(/[\\/:*?"<>|]+/g, '').trim().slice(0, 80) || 'mask';
async function offer(filename, blob, label) {
  const d = await getDl();
  if (d) {
    try { await d.save({ filename, data: blob }); toast('Saved ' + filename); return; }
    catch (err) { if (err && err.code === 'declined') return; if (err && err.code === 'rate_limited') { toast('Another save is still waiting. Try again in a moment.'); return; } }
  }
  const url = URL.createObjectURL(blob);
  if (!window.claude) { const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast('Saved ' + filename); return; }
  openModal(`<h2>${esc(label)}<button class="round sm" data-close title="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></h2>
    ${blob.type === 'image/png' ? `<img class="preview-img" src="${url}" alt="Exported mask">` : ''}
    <p class="hint">This view cannot save files by itself. ${blob.type === 'image/png' ? 'Right-click the picture (or press and hold on a phone) and choose Save Image.' : 'Open the link below in a new tab and save it.'}</p>
    ${blob.type !== 'image/png' ? `<p><a href="${url}" target="_blank" rel="noopener" class="pill" style="text-decoration:none">${esc(filename)}</a></p>` : ''}`);
}
function exportMap() {
  S.dragging = false; renderDoc();
  const d = S.doc, cb = d.cab, c = document.createElement('canvas'); c.width = d.w; c.height = d.h;
  const x = c.getContext('2d'); x.drawImage(docCv, 0, 0);
  if (!cb || !cb.w || !cb.h) { toast('Set the cabinets first, in Screen'); return; }
  const lw = Math.max(2, Math.round(Math.min(cb.w, cb.h) / 64)), fs = Math.max(12, Math.round(Math.min(cb.w, cb.h) / 7));
  x.strokeStyle = '#ff9f0a'; x.lineWidth = lw; x.beginPath();
  for (let X = 0; X <= d.w; X += cb.w) { const v = Math.min(d.w - lw / 2, Math.max(lw / 2, X)); x.moveTo(v, 0); x.lineTo(v, d.h); }
  for (let Y = 0; Y <= d.h; Y += cb.h) { const v = Math.min(d.h - lw / 2, Math.max(lw / 2, Y)); x.moveTo(0, v); x.lineTo(d.w, v); }
  x.stroke();
  x.font = `700 ${fs}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`; x.textBaseline = 'top';
  for (let r = 0; r * cb.h < d.h; r++) for (let k = 0; k * cb.w < d.w; k++) {
    const t = colName(k) + (r + 1), tw = x.measureText(t).width, px0 = k * cb.w + lw * 2, py0 = r * cb.h + lw * 2;
    x.fillStyle = 'rgba(0,0,0,.6)'; x.fillRect(px0, py0, tw + fs * .5, fs * 1.25); x.fillStyle = '#ffb224'; x.fillText(t, px0 + fs * .25, py0 + fs * .12);
  }
  c.toBlob(b2 => { if (b2) offer(`${safe(d.name)}_${d.w}x${d.h}_cabinets.png`, b2, 'Cabinet map'); }, 'image/png');
}
function showKeys() {
  const K = (k, t) => `<div><span>${t}</span><kbd>${k}</kbd></div>`;
  openModal(`<h2>Keyboard shortcuts<button class="round sm" data-close title="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></h2><div class="keys">
    <h5>Tools</h5>${K('V', 'Move')}${K('H / Space', 'Hand')}${K('R', 'Box')}${K('U', 'Rounded box')}${K('E', 'Round')}${K('O', 'Polygon')}${K('L', 'Line')}${K('A', 'Arc')}${K('P', 'Pen')}${K('I', 'Eyedropper')}
    <h5>Edit</h5>${K('Ctrl/Cmd+Z', 'Undo')}${K('Shift+Ctrl/Cmd+Z', 'Redo')}${K('Ctrl/Cmd+D or J', 'Duplicate')}${K('Ctrl/Cmd+C / V', 'Copy / paste')}${K('Del', 'Delete')}${K('Ctrl/Cmd+A', 'Select all')}${K('Ctrl/Cmd+G', 'Group')}${K('Shift+Ctrl/Cmd+G', 'Ungroup')}${K('Shift+H / Shift+V', 'Flip ↔ / ↕')}${K('Arrows', 'Move 1 px')}${K('Shift+arrows', 'Move 10 px')}${K('Alt+drag', 'Copy while moving')}${K('Shift+drag', 'Keep straight / square')}${K('Ctrl/Cmd+click', 'One shape inside a folder')}
    <h5>View</h5>${K('0', 'Fit the screen')}${K('1', 'Actual pixels')}${K('+ / -', 'Zoom')}${K('Ctrl/Cmd+wheel', 'Zoom at the pointer')}${K('G', 'Grid')}${K('S', 'Snap')}${K('Tab', 'Hide the panels')}${K('?', 'This list')}
  </div>`);
}
function exportPng() {
  S.dragging = false; renderDoc();
  docCv.toBlob(b => { if (b) offer(`${safe(S.doc.name)}_${S.doc.w}x${S.doc.h}.png`, b, 'Export PNG'); }, 'image/png');
}
function svgExport() {
  const d = S.doc, f = n => Math.round(n * 100) / 100, a = v => esc(String(v));
  let defs = '', body = d.bgOn ? `<rect width="${d.w}" height="${d.h}" fill="${a(d.bg)}"/>` : '', mid = 0;
  const tf = s => isRot(s) ? ` transform="rotate(${f(s.rot)} ${f(s.x + s.w / 2)} ${f(s.y + s.h / 2)})"` : '';
  const geo = (s, off) => {
    if (s.type === 'rect') { const r = s.r > 0 ? Math.max(0, Math.min(s.r + off, (s.w + 2 * off) / 2, (s.h + 2 * off) / 2)) : 0; return `<rect x="${f(s.x - off)}" y="${f(s.y - off)}" width="${f(s.w + 2 * off)}" height="${f(s.h + 2 * off)}"${r ? ` rx="${f(r)}"` : ''}`; }
    if (s.type === 'ellipse') return `<ellipse cx="${f(s.x + s.w / 2)}" cy="${f(s.y + s.h / 2)}" rx="${f(s.w / 2 + off)}" ry="${f(s.h / 2 + off)}"`;
    if (s.type === 'poly') return `<polygon points="${polyPts(s).map(([x, y]) => f(x) + ',' + f(y)).join(' ')}"`;
    if (s.type === 'line') { const o = s.stroke.w % 2 === 1 ? .5 : 0; return `<line x1="${f(s.x + o)}" y1="${f(s.y + o)}" x2="${f(s.x + s.w + o)}" y2="${f(s.y + s.h + o)}" stroke-linecap="square"`; }
    const cx = s.x + s.w / 2, cy = s.y + s.h / 2, rx = s.w / 2 + off, ry = s.h / 2 + off; let a0 = s.a0, a1 = s.a1; while (a1 <= a0) a1 += 360; if (a1 - a0 >= 360) a1 = a0 + 359.99;
    const P = t => [cx + rx * Math.cos(rad(t)), cy + ry * Math.sin(rad(t))], [x0, y0] = P(a0), [x1, y1] = P(a1);
    return `<path d="M${f(x0)} ${f(y0)}A${f(rx)} ${f(ry)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}" fill="none"`;
  };
  const put = (el, st) => {
    if (!st.cut) { body += el.replace('<FILL>', `"${a(st.color)}"`).replace('<OP>', st.a < 1 ? ` opacity="${st.a}"` : ''); return; }
    const id = 'cut' + (++mid);
    defs += `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${d.w}" height="${d.h}"><rect width="${d.w}" height="${d.h}" fill="#fff"/>${el.replace('<FILL>', '"#000"').replace('<OP>', st.a < 1 ? ` opacity="${st.a}"` : '')}</mask>`;
    body = `<g mask="url(#${id})">${body}</g>`;
  };
  S.shapes.forEach(s => {
    if (!shown(s)) return;
    if (s.type === 'combo') {
      const st = partStyle(s.fill); if (!st) return;
      const pb = paintBounds(s), c = document.createElement('canvas'); c.width = Math.max(1, pb.w); c.height = Math.max(1, pb.h);
      const keep = { x: s.x, y: s.y }; const t = Object.assign({}, s, { x: s.x - pb.x, y: s.y - pb.y, fill: Object.assign({}, s.fill, { m: 'color', o: 100 }), g: null, vis: true });
      const sd = S.doc; S.doc = Object.assign({}, sd, { w: c.width, h: c.height }); drawCombo(c.getContext('2d'), t); S.doc = sd; void keep;
      put(`<image x="${pb.x}" y="${pb.y}" width="${pb.w}" height="${pb.h}" href="${c.toDataURL('image/png')}"<OP>${st.cut ? ' style="filter:brightness(0)"' : ''}/>`.replace('<FILL>', ''), st);
      return;
    }
    const fl = s.type === 'line' || s.type === 'arc' ? null : partStyle(s.fill), sk = strokeOn(s) ? partStyle(s.stroke) : null;
    if (fl) put(`${geo(s, 0)} fill=<FILL><OP>${tf(s)}/>`, fl);
    if (sk) put(`${geo(s, s.type === 'line' || s.type === 'poly' ? 0 : strokeOff(s.stroke.w, s.stroke.al)).replace(' fill="none"', '')} fill="none" stroke=<FILL> stroke-width="${s.stroke.w}"<OP>${tf(s)}/>`, sk);
  });
  if (d.invert) { defs += '<filter id="inv"><feColorMatrix type="matrix" values="-1 0 0 0 1 0 -1 0 0 1 0 0 -1 0 1 0 0 0 1 0"/></filter>'; body = `<g filter="url(#inv)">${body}</g>`; }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${d.w}" height="${d.h}" viewBox="0 0 ${d.w} ${d.h}"${d.hard ? ' shape-rendering="crispEdges"' : ''}><title>${a(d.name)}</title>${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>\n`;
}
function exportSvg() { offer(`${safe(S.doc.name)}_${S.doc.w}x${S.doc.h}.svg`, new Blob([svgExport()], { type: 'image/svg+xml' }), 'Export SVG'); }
function showResolve() {
  S.sel = []; renderAll(); draw();
  const d = S.doc, n = S.shapes.filter(x => ['rect', 'ellipse', 'poly', 'combo'].includes(x.type) && x.vis !== false && x.fill && x.fill.m !== 'none').length;
  openModal(`<h2>DaVinci Resolve<button class="round sm" data-close title="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></h2>
    <p class="hint" style="font-size:14px;line-height:1.5">The RoarMask plugin puts a video into each screen of your mask, mirrors it to the other side and flashes the screens on the beat, all in Resolve's Edit page.</p>
    <ol class="rsteps"><li><b>Get the plugin</b> below, unzip it and double-click <i>Install Mac</i> or <i>Install Windows</i>.</li>
      <li>In Resolve: <b>Workspace › Scripts › RoarMask</b>, sign in with this same Roar Account. Your masks are all there.</li>
      <li>Pick <b>${esc(d.name)}</b> (${d.w} × ${d.h}, ${n} screen${n === 1 ? '' : 's'}) and press <b>«Φτιάξε τα effects»</b>. Set the timeline to ${d.w} × ${d.h}.</li></ol>
    <p class="hint">Screen names, <b>Mirror of</b> and folders (flash groups) are read from here, so name your screens first.</p>
    <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px"><a class="pill main" href="resolve/RoarMask_Resolve.zip" download>Get the plugin (.zip)</a>
      <a class="pill" href="resolve/Egkatastasi.png" target="_blank" rel="noopener">How to install</a><a class="pill" href="resolve/Odigies.png" target="_blank" rel="noopener">How to use</a></div>
    <p class="hint" style="margin-top:10px">DaVinci Resolve 18 or newer, Mac or Windows. Not signed in? Save the Project file (.json) and use «Από αρχείο» in the plugin.</p>`);
}
function saveJson() {
  const blob = new Blob([JSON.stringify({ app: 'RoarMask', v: 2, doc: S.doc, shapes: S.shapes, refSrc: S.doc.ref ? REF.src : undefined }, null, 1)], { type: 'application/json' });
  offer(`${safe(S.doc.name)}.json`, blob, 'Save project');
}
function loadProject(o, keepId) {
  if (!o || !o.doc || !Array.isArray(o.shapes)) throw new Error('bad');
  o = { doc: cleanDoc(o.doc), shapes: o.shapes.slice(0, 20000).map(x => cleanShape(x, 0)), refSrc: IMG(o.refSrc) };
  const base = newDoc('Mask', 1920, 1080, '#000000');
  S.doc = Object.assign(base, o.doc, { guides: Object.assign({ v: [], h: [] }, o.doc.guides || {}), groups: Array.isArray(o.doc.groups) ? o.doc.groups : [], cab: Object.assign({ on: false, w: 192, h: 192, labels: true }, o.doc.cab || {}) });
  if (!keepId) S.doc.id = uid();
  S.shapes = o.shapes.map(s => { const m = mkShape(s.type in TYPE_NAME ? s.type : 'rect', 0, 0, 0, 0); return Object.assign(m, s, { fill: Object.assign(m.fill, s.fill || {}), stroke: Object.assign(m.stroke, s.stroke || {}) }); });
  S.sel = []; hist = []; hi = -1; S.pen = null; S.refEdit = false;
  if (o.refSrc && S.doc.ref) { try { localStorage.setItem(refKey(S.doc.id), o.refSrc); } catch (e) {} setRefImage(S.doc.id, o.refSrc); } else loadRefFor(S.doc);
  renderDoc(); commit(); renderAll(); fit();
}
$('#fileIn').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  f.text().then(t => { try { S.ghost = false; loadProject(JSON.parse(t)); closeModal(); const hm = $('.home'); if (hm) hm.remove(); toast('Opened ' + f.name); } catch (err) { toast('That file is not a RoarMask project.'); } });
});

/* ---------- projects ---------- */
function openModal(html) {
  closeModal();
  const b = document.createElement('div'); b.className = 'modal-back';
  b.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
  b.addEventListener('click', e => { if (e.target === b || e.target.closest('[data-close]')) closeModal(); });
  document.body.appendChild(b); return b;
}
function closeModal() { const m = $('.modal-back'); if (m) m.remove(); }
const HOMEV = 'roarmask-home';
function whenText(t) { try { const d = new Date(t), days = Math.floor((Date.now() - d) / 864e5); return days < 1 ? 'today' : days < 2 ? 'yesterday' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } }
function openHome() {
  if ($('.home')) return;
  closeModal();
  if (!S.ghost) saveThumbNow();
  let pv = { view: 'grid', sort: 'recent' }; try { pv = Object.assign(pv, JSON.parse(localStorage.getItem(HOMEV) || '{}')); } catch (e) {}
  const keep = () => { try { localStorage.setItem(HOMEV, JSON.stringify(pv)); } catch (e) {} };
  let q = '';
  const m = document.createElement('div'); m.className = 'home'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Your masks');
  const close = () => { m.remove(); draw(); };
  m.innerHTML = `<header class="hhead">
      <div class="hl">${S.ghost ? '' : `<button class="pill" id="hBack" title="Back to the mask you were on"><svg class="i" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span class="w">Back</span></button>`}</div>
      <a class="brand" href="../" title="The Mad Lions Lab" style="color:inherit;text-decoration:none">ROAR<b>MASK</b></a>
      <div class="hr">${me ? `<button class="acct" id="hAcct" title="${esc(me.email || '')}" aria-label="Your Roar Account">${esc((me.email || '?')[0].toUpperCase())}</button>` : ''}<button class="round" id="hOpen" title="Open a project file (.json)"><svg class="i" viewBox="0 0 24 24"><path d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/></svg></button></div>
    </header>
    <div class="hwrap">
      <div class="htools">
        <label class="hsearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="hQ" placeholder="Search your masks" aria-label="Search" autocomplete="off"></label>
        <div class="seg" data-k="sort">${['recent', 'name', 'size'].map(v => `<button type="button" data-v="${v}" class="${pv.sort === v ? 'on' : ''}">${{ recent: 'Recent', name: 'Name', size: 'Size' }[v]}</button>`).join('')}</div>
        <div class="seg" data-k="view">${[['grid', '<svg class="i" viewBox="0 0 24 24" style="width:15px;height:15px"><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></svg>', 'Tiles'], ['list', '<svg class="i" viewBox="0 0 24 24" style="width:15px;height:15px"><path d="M4 6h16M4 12h16M4 18h16"/></svg>', 'List']].map(([v, ic, t]) => `<button type="button" data-v="${v}" title="${t}" aria-label="${t}" class="${pv.view === v ? 'on' : ''}">${ic}</button>`).join('')}</div>
        <button class="pill main" id="hNew"><svg class="i" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><span class="w">New mask</span></button>
      </div>
      <div id="hList"></div>
    </div>`;
  let painted = '';
  const paint = force => {
    const lib = libRead(), qq = q.trim().toLowerCase();
    const sig = JSON.stringify([qq, pv, Object.values(lib).map(p => p && p.doc ? [p.doc.id, p.doc.name, p.t, (p.thumb || '').length] : 0)]);
    if (!force && sig === painted) return; painted = sig;
    let list = Object.values(lib).filter(p => p && p.doc && (!qq || (p.doc.name || '').toLowerCase().includes(qq)));
    if (pv.sort === 'name') list.sort((a, b) => (a.doc.name || '').localeCompare(b.doc.name || '', undefined, { numeric: true, sensitivity: 'base' }));
    else if (pv.sort === 'size') list.sort((a, b) => b.doc.w * b.doc.h - a.doc.w * a.doc.h);
    else list.sort((a, b) => b.t - a.t);
    const box = m.querySelector('#hList'); box.className = pv.view === 'list' ? 'hlist2' : 'hgrid'; box.innerHTML = '';
    if (qq && !list.length) box.innerHTML = '<p class="hnone">No mask is called like that.</p>';
    list.forEach(p => {
      const c = document.createElement('div'); const isCur = !S.ghost && p.doc.id === S.doc.id;
      c.className = 'hcard' + (isCur ? ' cur' : ''); c.tabIndex = 0;
      const n = (p.shapes || []).length;
      c.innerHTML = `<div class="hthumb">${IMG(p.thumb) ? `<img alt="" src="${IMG(p.thumb)}">` : `<span class="hblank">${esc(p.doc.w)} × ${esc(p.doc.h)}</span>`}${isCur ? '<i class="hnow">Last opened</i>' : ''}</div>
        <div class="hmeta"><div class="t"><b></b><small>${esc(p.doc.w)} × ${esc(p.doc.h)} · ${n} shape${n === 1 ? '' : 's'} · ${whenText(p.t)}</small></div>
          <button class="round" data-a="ren" title="Rename"><svg class="i" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button>
          <button class="round" data-a="dup" title="Duplicate">${ICON.dup}</button>
          <button class="round danger" data-a="del" title="Delete">${ICON.trash}</button></div>`;
      c.querySelector('b').textContent = p.doc.name || 'Mask';
      c.addEventListener('click', e => {
        const btn = e.target.closest('button'), a = btn && btn.dataset.a;
        if (e.target.closest('input')) return;
        if (a === 'ren') {
          const b = c.querySelector('b'), inp = document.createElement('input'); inp.className = 'hrename'; inp.value = p.doc.name || '';
          b.replaceWith(inp); inp.focus(); inp.select(); let over = false;
          const done = ok => { if (over) return; over = true; const v = inp.value.trim(); if (ok && v) { const l = libRead(); if (l[p.doc.id]) { l[p.doc.id].doc.name = v; l[p.doc.id].t = Date.now(); libSet(p.doc.id, l[p.doc.id]); cloudMark(p.doc.id); } if (isCur) { S.doc.name = v; $('#docName').value = v; } } paint(true); };
          inp.addEventListener('keydown', ev => { ev.stopPropagation(); if (ev.key === 'Enter') done(true); if (ev.key === 'Escape') done(false); });
          inp.addEventListener('blur', () => done(true)); return;
        }
        if (a === 'dup') { const o = JSON.parse(JSON.stringify(p)); o.doc.id = uid(); o.doc.name = (o.doc.name || 'Mask') + ' copy'; o.t = Date.now(); libSet(o.doc.id, o); try { const rs = localStorage.getItem(refKey(p.doc.id)); if (rs) localStorage.setItem(refKey(o.doc.id), rs); } catch (er) {} cloudMark(o.doc.id, true); paint(); toast('Duplicated'); return; }
        if (a === 'del') {
          if (!btn.dataset.sure) { btn.dataset.sure = '1'; btn.title = 'Tap again to delete'; btn.style.opacity = 1; btn.style.background = 'rgba(255,95,87,.18)'; toast('Tap the bin again to delete'); setTimeout(() => { if (btn.isConnected) { delete btn.dataset.sure; btn.style.background = ''; btn.style.opacity = ''; } }, 3000); return; }
          libDel(p.doc.id); try { localStorage.removeItem(refKey(p.doc.id)); } catch (er) {} cloudDelete(p.doc.id);
          if (isCur) { const b = blank(); S.ghost = true; loadProject(b, true); try { localStorage.removeItem(CUR); } catch (er) {} }
          m.remove(); openHome(); return;
        }
        if (isCur) { close(); return; }
        S.ghost = false; loadProject({ doc: p.doc, shapes: p.shapes }, true); S.loadedT = p.t || 0; close();
      });
      c.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target === c) c.click(); });
      box.appendChild(c);
    });
    if (!qq) {
      const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'hcard hnew';
      nb.innerHTML = '<span class="plus"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span><b>New mask</b><small>Set the LED screen\'s size</small>';
      nb.addEventListener('click', newMaskWindow); box.appendChild(nb);
    }
  };
  m.querySelector('#hQ').addEventListener('input', e => { q = e.target.value; paint(); });
  m.querySelectorAll('.seg[data-k]').forEach(g => g.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
    pv[g.dataset.k] = b.dataset.v; keep(); g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); paint();
  })));
  m.querySelector('#hNew').addEventListener('click', newMaskWindow);
  m.querySelector('#hOpen').addEventListener('click', () => $('#fileIn').click());
  const back = m.querySelector('#hBack'); if (back) back.addEventListener('click', close);
  const ac = m.querySelector('#hAcct'); if (ac) ac.addEventListener('click', () => {
    const w = openModal(`<h2>Your Roar Account<button class="round sm" data-close title="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></h2>
      <p class="hint" id="acMail"></p><p class="hint">Your masks are kept in this account: sign in anywhere and they are there. Signing out also takes them off this browser.</p>
      <div class="row" style="justify-content:flex-end;margin-top:12px"><button class="pill" data-close>Close</button><button class="pill danger" id="acOut">Sign out</button></div>`);
    w.querySelector('#acMail').textContent = me.email || '';
    w.querySelector('#acOut').addEventListener('click', async () => {
      await cloudFlush();
      if (Object.keys(dirtyRead()).length) { toast('Some changes are not in your account yet. Check the connection, then sign out.'); return; }
      const id = me.id, lib = libRead(); Object.keys(lib).forEach(k => lsDel(refKey(k)));
      libClear('roarmask-lib-' + id); lsDel('roarmask-cur-' + id); lsDel('roarmask-dirty-' + id);
      closeModal(); await sb.auth.signOut();
    });
  });
  if (me) cloudSync().then(() => { if (m.isConnected) paint(); });
  m.addEventListener('keydown', e => { if (e.key === 'Escape' && !S.ghost && !$('.modal-back')) { e.stopPropagation(); close(); } });
  document.body.appendChild(m); paint(); booted();
}
function newMaskWindow() {
  const m = openModal(`<h2>New mask<button class="round sm" data-close title="Close"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></h2>
    <div class="row"><label class="fld wide"><span>Name</span><input id="nName" type="text" value="LED mask" spellcheck="false"></label></div>
    <div class="row"><select class="sel" id="nPre">${PRESETS.map((p, i) => `<option value="${i}">${p[0]}</option>`).join('')}<option value="-1">Custom size</option></select></div>
    <div class="g2">${fld('W', 'nW', 1920, 'min="1" max="16384"')}${fld('H', 'nH', 1080, 'min="1" max="16384"')}</div>
    <div class="row"><span class="lbl">Background</span>${seg('nBg', [['#000000', 'Black'], ['#ffffff', 'White'], ['transparent', 'Transparent']], '#000000')}</div>
    <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="pill" data-close>Cancel</button><button class="pill main" id="nGo">Create</button></div>`);
  const q = id => m.querySelector('#' + id);
  let bg = '#000000';
  q('nPre').addEventListener('change', () => { const p = PRESETS[+q('nPre').value]; if (p) { q('nW').value = p[1]; q('nH').value = p[2]; } });
  const custom = () => { q('nPre').value = String(PRESETS.findIndex(p => p[1] === +q('nW').value && p[2] === +q('nH').value)); };
  q('nW').addEventListener('input', custom); q('nH').addEventListener('input', custom);
  m.querySelectorAll('[data-seg="nBg"] button').forEach(b => b.addEventListener('click', () => { bg = b.dataset.v; m.querySelectorAll('[data-seg="nBg"] button').forEach(x => x.classList.toggle('on', x === b)); }));
  q('nName').select(); q('nName').focus();
  q('nGo').addEventListener('click', () => {
    const w = clamp(Math.round(+q('nW').value) || 1920, 1, 16384), h = clamp(Math.round(+q('nH').value) || 1080, 1, 16384);
    if (!S.ghost) { persist(); saveThumbNow(); }
    S.ghost = false;
    S.doc = newDoc(q('nName').value.trim() || 'LED mask', w, h, bg); S.shapes = []; S.sel = []; hist = []; hi = -1;
    renderDoc(); commit(); renderAll(); closeModal(); const hm = $('.home'); if (hm) hm.remove(); fit(); saveThumbNow();
  });
}

/* ---------- the cloud ---------- */
const dirtyKey = () => 'roarmask-dirty-' + (me ? me.id : '');
function dirtyRead() { try { return JSON.parse(localStorage.getItem(dirtyKey()) || '{}') || {}; } catch (e) { return {}; } }
function dirtyWrite(d) { try { localStorage.setItem(dirtyKey(), JSON.stringify(d)); } catch (e) {} }
function cloudMark(id, ref) { if (!me) return; const d = dirtyRead(); d[id] = d[id] || {}; if (ref) d[id].ref = true; dirtyWrite(d); clearTimeout(cloudT); cloudT = setTimeout(cloudFlush, 1200); }
let cloudT = 0, flushing = null;
function cloudSoon(withRef) { if (!me || S.ghost || !S.doc) return; cloudMark(S.doc.id, withRef); }
async function pushOne(id, withRef) {
  const l = libRead()[id]; if (!l) return true;
  const row = { owner: me.id, id, name: (l.doc.name || 'LED mask').slice(0, 120), data: { doc: Object.assign({}, l.doc), shapes: l.shapes }, thumb: l.thumb || null, updated_at: new Date(l.t || Date.now()).toISOString() };
  if (withRef) { let src = ''; try { src = localStorage.getItem(refKey(id)) || ''; } catch (e) {} if (!src && REF.id === id) src = REF.src; row.ref = l.doc.ref && src ? src : null; }
  const { error } = await sb.from('roarmask_masks').upsert(row, { onConflict: 'owner,id' });
  if (error && /roarmask_limit/.test(error.message || '')) toast('Your account holds up to 500 masks. Delete some to save more.');
  return !error;
}
async function cloudFlush() {
  if (!me || !sb) return; if (flushing) return flushing;
  flushing = (async () => {
    const d = dirtyRead(), ids = Object.keys(d); if (!ids.length) return;
    cloudState = 'saving'; draw();
    for (const id of ids) {
      let ok = false; try { ok = await pushOne(id, d[id].ref); } catch (e) { ok = false; }
      if (!ok) { cloudState = 'off'; draw(); return; }
      const now = dirtyRead(); if (now[id] && JSON.stringify(now[id]) === JSON.stringify(d[id])) { delete now[id]; dirtyWrite(now); }
    }
    cloudState = 'saved'; draw();
    if (Object.keys(dirtyRead()).length) { clearTimeout(cloudT); cloudT = setTimeout(cloudFlush, 400); }
  })().finally(() => { flushing = null; });
  return flushing;
}
async function cloudDelete(id) {
  if (!me || !sb) return; const d = dirtyRead(); delete d[id]; dirtyWrite(d);
  const { error } = await sb.from('roarmask_masks').delete().eq('id', id);
  if (error) toast('It could not be deleted from your account. Check the connection.');
}
let syncing = null;
async function cloudSync() {
  if (!me || !sb) return; if (syncing) return syncing;
  syncing = (async () => {
    try {
      // masks made in this browser before signing in go into the account, once
      const old = LIB !== OLD_LIB ? libLoad(OLD_LIB) : {};
      if (Object.keys(old).length) { Object.values(old).forEach(p => { if (p && p.doc && !libRead()[p.doc.id]) { libSet(p.doc.id, p); cloudMark(p.doc.id, true); } }); libClear(OLD_LIB); }
      const { data, error } = await sb.from('roarmask_masks').select('id,name,data,thumb,updated_at').order('updated_at', { ascending: false });
      if (error) { cloudState = 'off'; draw(); return; }
      const lib = Object.assign({}, libRead()), dirty = dirtyRead(), seen = new Set();
      (data || []).forEach(r => {
        seen.add(r.id); const t = Date.parse(r.updated_at) || 0, loc = lib[r.id];
        if (dirty[r.id] && loc) return;
        if (!loc || t > (loc.t || 0)) { const e = cleanEntry({ doc: Object.assign({}, (r.data && r.data.doc) || {}, { id: r.id, name: r.name }), shapes: (r.data && r.data.shapes) || [], t, thumb: r.thumb || '' }); if (e) lib[r.id] = e; }
      });
      Object.keys(lib).forEach(id => { if (!seen.has(id) && !dirty[id]) delete lib[id]; }); // deleted on another computer
      libWrite(lib);
      // the mask open here is never reloaded under your hands; a newer copy from another computer opens the next time you open it from Home
      cloudState = cloudState === 'off' ? '' : cloudState; await cloudFlush();
    } catch (e) { cloudState = 'off'; draw(); }
  })().finally(() => { syncing = null; });
  return syncing;
}
window.addEventListener('online', () => { if (me) cloudSync(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && me) cloudFlush(); });

/* the door: on themadlions.com RoarMask opens with a Roar Account (the same as RoarMe, RoarRef and every Roar app) */
let gateMode = 'in', mfaFactor = null;
/* computer only (Alex, 24 Nov: "from a phone it says, in a fun tone, that it works only on a desktop"):
   a phone or a tablet (no mouse or trackpad, or a small screen) gets a card instead of the editor */
function onPhone() {
  if (/[?&]desktop=1/.test(location.search)) return false;
  const fine = matchMedia('(any-pointer: fine)').matches, small = Math.min(screen.width, screen.height) < 600;
  return !fine || small;
}
function phoneCard() {
  const link = 'https://themadlions.com/lab/roarmask/';
  booted();
  const g = $('#gate'); g.hidden = false;
  g.innerHTML = `<div class="gate-card phone-card">
    <svg class="pc-art" viewBox="0 0 220 150" aria-hidden="true">
      <rect x="62" y="14" width="146" height="94" rx="9" fill="#1d1f24" stroke="#3aa7e8" stroke-width="3"/>
      <rect x="74" y="26" width="122" height="70" rx="3" fill="#000"/>
      <rect x="84" y="36" width="10" height="50" rx="5" fill="#fff"/><rect x="99" y="36" width="10" height="50" rx="5" fill="#fff"/><circle cx="135" cy="61" r="19" fill="#fff"/><rect x="116" y="59" width="38" height="4" fill="#000"/><rect x="161" y="36" width="10" height="50" rx="5" fill="#fff"/><rect x="176" y="36" width="10" height="50" rx="5" fill="#fff"/>
      <path d="M120 108h30l6 18h-42z" fill="#2a2d33"/><rect x="104" y="126" width="62" height="6" rx="3" fill="#2a2d33"/>
      <g class="pc-phone"><rect x="10" y="58" width="44" height="82" rx="9" fill="#16171b" stroke="#e9ebef" stroke-width="3"/>
      <rect x="25" y="64" width="14" height="3" rx="1.5" fill="#e9ebef"/>
      <circle cx="25" cy="96" r="3.2" fill="#e9ebef"/><circle cx="39" cy="96" r="3.2" fill="#e9ebef"/>
      <path d="M24 112q8-7 16 0" fill="none" stroke="#e9ebef" stroke-width="3" stroke-linecap="round"/>
      <path d="M33 80l-2 5" stroke="#3aa7e8" stroke-width="2.5" stroke-linecap="round" class="pc-drop"/></g>
    </svg>
    <div class="brand">ROAR<b>MASK</b></div>
    <h2>This one needs a big screen</h2>
    <p>LED masks are drawn to the exact pixel, with a mouse, a keyboard, rulers and a lot of room. Your phone is great at many things; this is not one of them. It tried, it really did.</p>
    <p class="pc-note">Open RoarMask on a computer and everything is waiting for you there, your masks included.</p>
    <div class="pc-link" id="pcLink">${link}</div>
    <button type="button" class="pill main" id="pcCopy">Copy the link</button>
    <a class="pill" href="../" style="text-decoration:none;color:var(--fg)">Back to the Lab</a>
  </div>`;
  $('#pcCopy').addEventListener('click', () => {
    const done = () => { $('#pcCopy').textContent = 'Copied. Send it to your computer'; };
    try { navigator.clipboard.writeText(link).then(done, () => sel()); } catch (e) { sel(); }
    function sel() { const r = document.createRange(); r.selectNodeContents($('#pcLink')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('#pcCopy').textContent = 'Selected: copy it'; }
  });
}
function booted() { document.documentElement.classList.remove('booting'); }
function drawGate(msg, err) {
  const g = $('#gate'); g.hidden = false; booted();
  const keep = $('#gEmail') ? $('#gEmail').value : '';
  const T = { in: ['Sign in to RoarMask', 'Use your Roar Account: the same one as RoarMe, RoarRef and every Roar app. Your masks wait for you on any computer.'], up: ['Create your Roar Account', 'Free. One account for RoarMask and every Roar app.'], mfa: ['One more step', 'Type the 6-digit code from your authenticator app.'] }[gateMode];
  g.innerHTML = `<form class="gate-card" id="gateForm" novalidate>
    <div class="brand">ROAR<b>MASK</b></div><h2>${T[0]}</h2><p>${T[1]}</p>
    ${gateMode === 'mfa' ? `<input class="field" id="gCode" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123 456" aria-label="Code">`
      : `<input class="field" id="gEmail" type="email" autocomplete="email" placeholder="Email" aria-label="Email">
         <input class="field" id="gPass" type="password" autocomplete="${gateMode === 'up' ? 'new-password' : 'current-password'}" placeholder="Password${gateMode === 'up' ? ' (at least 8 characters)' : ''}" aria-label="Password">`}
    ${msg ? `<p class="${err ? 'gerr' : ''}" id="gMsg"></p>` : ''}
    <button type="submit" class="pill main" id="gGo">${gateMode === 'up' ? 'Create account' : gateMode === 'mfa' ? 'Verify' : 'Sign in'}</button>
    <div class="grow">${gateMode === 'in' ? `<button type="button" class="pill" data-g="up">Create an account</button><a class="pill" href="../../account/" target="_blank" rel="noopener" style="text-decoration:none">Forgot password?</a>` : `<button type="button" class="pill" data-g="in">I have an account</button>`}</div>
  </form>`;
  if (msg) $('#gMsg').textContent = msg;
  if ($('#gEmail') && keep) $('#gEmail').value = keep;
  g.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { gateMode = b.dataset.g; drawGate(); });
  $('#gateForm').onsubmit = async e => {
    e.preventDefault(); const go = $('#gGo'); go.disabled = true;
    try {
      if (gateMode === 'mfa') { const { error } = await sb.auth.mfa.challengeAndVerify({ factorId: mfaFactor, code: ($('#gCode').value || '').replace(/\s/g, '') }); if (error) return drawGate('Wrong code. Try the next one.', true); return afterSignIn(); }
      const email = ($('#gEmail').value || '').trim(), password = $('#gPass').value || '';
      if (!email || !password) return drawGate('Type your email and password.', true);
      if (gateMode === 'up') {
        if (password.length < 8) return drawGate('The password needs at least 8 characters.', true);
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: 'https://themadlions.com/lab/roarmask/' } });
        if (error) return drawGate(error.message, true);
        if (data.session) return afterSignIn();
        gateMode = 'in'; return drawGate('Almost there: open the link we sent to your email, then sign in here.');
      }
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return drawGate('Wrong email or password.', true);
      afterSignIn();
    } catch (er) { drawGate('No connection. Check the internet and try again.', true); } finally { const b = $('#gGo'); if (b) b.disabled = false; }
  };
  setTimeout(() => { const i = $('#gCode') || ($('#gEmail') && $('#gEmail').value ? $('#gPass') : $('#gEmail')); if (i) i.focus(); }, 30);
}
let signing = false;
async function afterSignIn() {
  if (signing) return; signing = true;
  try { await afterSignIn2(); } finally { signing = false; }
}
async function afterSignIn2() {
  const aal = await sb.auth.mfa.getAuthenticatorAssuranceLevel();
  if (aal.data && aal.data.nextLevel === 'aal2' && aal.data.currentLevel !== 'aal2') {
    const f = await sb.auth.mfa.listFactors(); const t = f.data && f.data.totp && f.data.totp.find(x => x.status === 'verified');
    if (t) { mfaFactor = t.id; gateMode = 'mfa'; return drawGate(); }
  }
  const { data } = await sb.auth.getUser(); if (!data || !data.user) { gateMode = 'in'; return drawGate(); }
  if (me && me.id === data.user.id) { $('#gate').hidden = true; return; }
  me = data.user; LIB = 'roarmask-lib-' + me.id; CUR = 'roarmask-cur-' + me.id;
  $('#gate').hidden = true; $('#gate').innerHTML = '';
  await cloudSync();
  openStart();
}
function openStart() {
  let start = null;
  try { const lib = libRead(), cur = localStorage.getItem(CUR); if (cur && lib[cur]) start = lib[cur]; } catch (e) {}
  S.ghost = !start; const st = start || blank();
  try { loadProject({ doc: st.doc, shapes: st.shapes }, true); } catch (e) { S.ghost = true; loadProject(blank(), true); }
  S.loadedT = start ? start.t || 0 : 0;
  const hm = $('.home'); if (hm) hm.remove(); openHome();
}

/* ---------- toast ---------- */
let toastT = 0;
function toast(t) { const old = $('.toast'); if (old) old.remove(); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); clearTimeout(toastT); toastT = setTimeout(() => d.remove(), 2200); }

/* ---------- wire ---------- */
document.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', () => setTool(b.dataset.tool)));
$('#tgGrid').addEventListener('click', () => toggle('showGrid'));
$('#tgSnap').addEventListener('click', () => toggle('snapGrid'));
$('#tgPx').addEventListener('click', () => toggle('pxGrid'));
$('#tgCab').addEventListener('click', () => { S.doc.cab.on = !S.doc.cab.on; commit('Cabinets'); renderDocPanel(); refreshRail(); draw(); if (S.doc.cab.on) toast('Cabinets ' + S.doc.cab.w + ' × ' + S.doc.cab.h + ' px · change them in Screen'); });
const xMenu = $('#xMenu');
$('#exportBtn').addEventListener('click', e => { e.stopPropagation(); xMenu.hidden = !xMenu.hidden; });
document.addEventListener('click', e => { if (!xMenu.hidden && !e.target.closest('.xwrap')) xMenu.hidden = true; });
xMenu.addEventListener('click', () => { setTimeout(() => { xMenu.hidden = true; }, 0); });
$('#openJson').addEventListener('click', () => $('#fileIn').click());
$('#exportMap').addEventListener('click', exportMap);
$('#keysBtn').addEventListener('click', showKeys);
$('#zoomIn').addEventListener('click', () => zoomAt(1.25, W / 2, H / 2));
$('#zoomOut').addEventListener('click', () => zoomAt(.8, W / 2, H / 2));
$('#zoomVal').addEventListener('click', actual);
$('#fitBtn').addEventListener('click', fit);
$('#undoBtn').addEventListener('click', undo);
$('#redoBtn').addEventListener('click', redo);
$('#sideBtn').addEventListener('click', () => setSide($('.body').classList.contains('no-side')));
$('#lDup').addEventListener('click', () => duplicateSel());
$('#lDel').addEventListener('click', deleteSel);
$('#lGrp').addEventListener('click', groupSel);
$('#exportSvg').addEventListener('click', exportSvg);
$('#lUp').addEventListener('click', () => order('fwd'));
$('#lDown').addEventListener('click', () => order('bwd'));
setPane('l', panes.l); setPane('r', panes.r); if (folds._side) setSide(false);
$('#exportPng').addEventListener('click', exportPng);
$('#saveJson').addEventListener('click', saveJson);
$('#resolveBtn').addEventListener('click', showResolve);
$('#btnProjects').addEventListener('click', openHome);
$('#docName').addEventListener('input', e => { S.doc.name = e.target.value; });
$('#docName').addEventListener('change', () => commit('Rename mask'));

/* ---------- boot ---------- */
(function boot() {
  try { const lib = libRead(); Object.keys(lib).forEach(k => { if (lib[k] && lib[k].doc && lib[k].doc.name === 'Sample · Stage mask') libDel(k); }); } catch (e) {}
  S.ghost = true; loadProject(blank(), true);
  setTool('select');
  sizeCanvases(); fit();
  new ResizeObserver(() => { const keep = W && H; const cx = keep ? (W / 2 - S.ox) / S.z : 0, cy = keep ? (H / 2 - S.oy) / S.z : 0; sizeCanvases(); if (keep) { S.ox = W / 2 - cx * S.z; S.oy = H / 2 - cy * S.z; draw(); } else fit(); }).observe($('#stageBox'));
  if (document.fonts) document.fonts.ready.then(draw);
  if (onPhone()) { phoneCard(); return; }
  if (!CLOUD) { openStart(); return; }
  // never inside someone else's frame (a sign-in page must not be clickjacked)
  if (window.top !== window.self) { booted(); const g = $('#gate'); g.hidden = false; g.innerHTML = '<div class="gate-card"><div class="brand">ROAR<b>MASK</b></div><h2>Open RoarMask in its own tab</h2><p><a class="pill main" href="https://themadlions.com/lab/roarmask/" target="_blank" rel="noopener" style="text-decoration:none">Open RoarMask</a></p></div>'; return; }
  loadSb().then(startCloud);
})();
function startCloud() {
  if (!sb) { booted(); const g = $('#gate'); g.hidden = false; g.innerHTML = '<div class="gate-card"><div class="brand">ROAR<b>MASK</b></div><h2>RoarMask could not start</h2><p>The sign-in could not load. Check the connection and reload the page.</p></div>'; return; }
  sb.auth.getSession().then(({ data }) => { if (data && data.session) afterSignIn(); else drawGate(); }).catch(() => drawGate('No connection. Check the internet and try again.', true));
  sb.auth.onAuthStateChange(ev => {
    if (ev === 'SIGNED_OUT') { me = null; LIB = OLD_LIB; CUR = 'roarmask-cur'; cloudState = ''; const hm = $('.home'); if (hm) hm.remove(); closeModal(); S.ghost = true; loadProject(blank(), true); gateMode = 'in'; drawGate(); }
  });
  setInterval(() => { if (me && document.visibilityState === 'visible') cloudSync(); }, 60000);
}
})();
