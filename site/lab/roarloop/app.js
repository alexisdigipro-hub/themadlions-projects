/* RoarLoop: a picture in, a seamless loop out.
   The effects live in scenes.js (window.RL), each a fragment shader driven by one number, the phase (0 to 1).
   A frame is drawn in passes: up to three effects, each working on what the one before it made, then a last pass
   for the beat, the colour and the finish. Saving draws the frames one by one (never in real time), so the file
   loops exactly. Nothing is uploaded. */
(() => {
'use strict';
const $ = s => document.querySelector(s);
const { CATS, SCENES, HEAD, TAIL, BODY, POST } = window.RL;

/* ---------- text ---------- */
const T = {
  en: { tag: 'A picture in, a loop out.', open: 'Choose a picture', hint: 'Drop a picture here, or choose one', drop: 'Drop the picture',
    find: 'Find an effect by name', surprise: 'Surprise me', reset: 'Reset', stack: 'Effects, one on top of the other', none: 'Empty', off: 'Take this one off',
    mix: 'Mix', off: 'Start point', soft: 'Mask softness', blend: 'Blend with what is under it', mask: 'Where it shows', mod: 'Strength over the loop',
    b0: 'Normal', b1: 'Screen', b2: 'Multiply', b3: 'Add', b4: 'Overlay', b5: 'Difference', b6: 'Lighten', b7: 'Darken',
    k0: 'Everywhere', k1: 'Centre', k2: 'Edges', k3: 'Top', k4: 'Bottom', k5: 'Left', k6: 'Right', k7: 'Bright parts', k8: 'Dark parts',
    m0: 'Steady', m1: 'Breathing', m2: 'On the beat',
    cam: 'Camera', czoom: 'Push in', cpx: 'Drift across', cpy: 'Drift up', croll: 'Roll',
    edge: 'Past the edges', e0: 'Mirror', e1: 'Tile', sym: 'Symmetry', s0: 'Off', s1: 'Left, right', s2: 'Up, down', s3: 'Four ways',
    bars: 'Cinema bars', pix: 'Pixels', flicker: 'Flicker', spin: 'Kick turn', bhue: 'New hue on every beat', binv: 'Negative on every beat', hq: 'Higher quality, bigger file',
    fx: 'Effect', fxset: 'This effect', amt: 'Strength', scale: 'Scale', ang: 'Angle', seed: 'Variation', speed: 'Speed', rev: 'Backwards',
    pic: 'Picture', zoom: 'Zoom', px: 'Move across', py: 'Move up', prot: 'Turn', flip: 'Mirror it',
    cen: 'Centre', cx: 'Across', cy: 'Up', cenhint: 'Or drag on the picture to move the centre of the effect.',
    col: 'Colour', bri: 'Exposure', con: 'Contrast', sat: 'Saturation', hue: 'Hue', cyc: 'Hue turns per loop', temp: 'Warmth', tint: 'The picture\'s own colours', inv: 'Negative',
    hi: 'Highlights', sh: 'Shadows', gam: 'Midtones', fade: 'Fade', vib: 'Vibrance', gm: 'Green or magenta', bw: 'Black and white',
    tone: 'Tint', cz: 'Colourise', czc: 'Colour', st: 'Tint the shadows and highlights', shc: 'Shadows', hic: 'Highlights', poster: 'Fewer colours',
    grades: 'Ready grades', sharp: 'Sharpen', soft: 'Soften',
    fin: 'Finish', glow: 'Glow', split: 'Colour split', vig: 'Vignette', grain: 'Grain', scan: 'Scan lines',
    beat: 'Beat', bn: 'Beats per loop', flash: 'Flash', punch: 'Punch in', shake: 'Shake',
    loop: 'Loop', secs: 'Seconds', bpm: 'BPM', beats: 'Beats', bpmhint: 'With a BPM the loop lasts exactly that many beats of your track.', bounce: 'Forward, then back',
    format: 'Format', original: 'Original', save: 'Save', export: 'Save the loop as MP4', still: 'Save this frame',
    again: 'Download again', foot: 'Everything happens in this browser. The picture is never uploaded.',
    looks: 'Looks', keep: 'Keep this look', look: 'Look', del: 'Delete',
    working: 'Rendering frame {a} of {b}', recording: 'Recording, {a} s left', cancel: 'Cancel', done: 'Saved: {f}', cancelled: 'Cancelled.',
    badfile: 'This file is not a picture this browser can open. Try a JPG or PNG.', nogl: 'This browser cannot draw the effects (WebGL is off).',
    failed: 'Saving did not work in this browser. Try Chrome, Edge or Safari on a computer.', webm: 'This browser cannot write MP4, so the file is a WebM.',
    plays: 'plays {n}×' },
  el: { tag: 'Μπαίνει εικόνα, βγαίνει loop.', open: 'Διάλεξε εικόνα', hint: 'Ρίξε εδώ μια εικόνα, ή διάλεξε μία', drop: 'Άφησε την εικόνα',
    find: 'Βρες εφέ με το όνομά του', surprise: 'Τυχαίο', reset: 'Από την αρχή', stack: 'Εφέ, το ένα πάνω στο άλλο', none: 'Κενό', off: 'Βγάλε αυτό το εφέ',
    mix: 'Ανάμειξη', off: 'Σημείο εκκίνησης', soft: 'Απαλότητα μάσκας', blend: 'Ανάμειξη με το από κάτω', mask: 'Πού φαίνεται', mod: 'Ένταση μέσα στο loop',
    b0: 'Κανονικό', b1: 'Screen', b2: 'Multiply', b3: 'Πρόσθεση', b4: 'Overlay', b5: 'Διαφορά', b6: 'Πιο φωτεινό', b7: 'Πιο σκούρο',
    k0: 'Παντού', k1: 'Κέντρο', k2: 'Άκρες', k3: 'Πάνω', k4: 'Κάτω', k5: 'Αριστερά', k6: 'Δεξιά', k7: 'Φωτεινά', k8: 'Σκούρα',
    m0: 'Σταθερή', m1: 'Ανασαίνει', m2: 'Στον ρυθμό',
    cam: 'Κάμερα', czoom: 'Πλησίασμα', cpx: 'Οριζόντια κίνηση', cpy: 'Κάθετη κίνηση', croll: 'Κλίση',
    edge: 'Έξω από τις άκρες', e0: 'Καθρέφτης', e1: 'Πλακάκι', sym: 'Συμμετρία', s0: 'Όχι', s1: 'Δεξιά, αριστερά', s2: 'Πάνω, κάτω', s3: 'Τετραπλή',
    bars: 'Μπάρες σινεμά', pix: 'Pixels', flicker: 'Τρεμόπαιγμα', spin: 'Στροφή στον χτύπο', bhue: 'Νέα απόχρωση σε κάθε χτύπο', binv: 'Αρνητικό σε κάθε χτύπο', hq: 'Υψηλότερη ποιότητα, μεγαλύτερο αρχείο',
    fx: 'Εφέ', fxset: 'Αυτό το εφέ', amt: 'Ένταση', scale: 'Κλίμακα', ang: 'Γωνία', seed: 'Παραλλαγή', speed: 'Ταχύτητα', rev: 'Ανάποδα',
    pic: 'Εικόνα', zoom: 'Zoom', px: 'Δεξιά, αριστερά', py: 'Πάνω, κάτω', prot: 'Στροφή', flip: 'Καθρέφτισμα',
    cen: 'Κέντρο', cx: 'Οριζόντια', cy: 'Κάθετα', cenhint: 'Ή σύρε πάνω στην εικόνα για να μετακινήσεις το κέντρο του εφέ.',
    col: 'Χρώμα', bri: 'Έκθεση', con: 'Κοντράστ', sat: 'Κορεσμός', hue: 'Απόχρωση', cyc: 'Γύροι απόχρωσης ανά loop', temp: 'Θερμοκρασία', tint: 'Τα χρώματα της ίδιας της εικόνας', inv: 'Αρνητικό',
    hi: 'Φωτεινά', sh: 'Σκιές', gam: 'Μεσαίοι τόνοι', fade: 'Ξεθώριασμα', vib: 'Ζωντάνια', gm: 'Πράσινο ή ματζέντα', bw: 'Ασπρόμαυρο',
    tone: 'Βάψιμο', cz: 'Ένα χρώμα παντού', czc: 'Χρώμα', st: 'Χρώμα σε σκιές και φωτεινά', shc: 'Σκιές', hic: 'Φωτεινά', poster: 'Λιγότερα χρώματα',
    grades: 'Έτοιμα χρώματα', sharp: 'Όξυνση', soft: 'Απάλυνση',
    fin: 'Φινίρισμα', glow: 'Λάμψη', split: 'Διαχωρισμός χρωμάτων', vig: 'Βινιέτα', grain: 'Κόκκος', scan: 'Γραμμές οθόνης',
    beat: 'Ρυθμός', bn: 'Χτύποι ανά loop', flash: 'Αστραπή', punch: 'Punch in', shake: 'Τράνταγμα',
    loop: 'Loop', secs: 'Δευτερόλεπτα', bpm: 'BPM', beats: 'Χτύποι', bpmhint: 'Με BPM το loop κρατάει ακριβώς τόσους χτύπους του κομματιού σου.', bounce: 'Μπρος και πίσω',
    format: 'Κάδρο', original: 'Αρχικό', save: 'Αποθήκευση', export: 'Αποθήκευση του loop σε MP4', still: 'Αποθήκευση αυτού του καρέ',
    again: 'Κατέβασέ το ξανά', foot: 'Όλα γίνονται μέσα σε αυτόν τον browser. Η εικόνα δεν ανεβαίνει πουθενά.',
    looks: 'Looks', keep: 'Κράτα αυτό το look', look: 'Look', del: 'Διαγραφή',
    working: 'Καρέ {a} από {b}', recording: 'Γράφει, ακόμα {a} s', cancel: 'Ακύρωση', done: 'Αποθηκεύτηκε: {f}', cancelled: 'Ακυρώθηκε.',
    badfile: 'Αυτό το αρχείο δεν είναι εικόνα που ανοίγει ο browser. Δοκίμασε JPG ή PNG.', nogl: 'Ο browser δεν μπορεί να σχεδιάσει τα εφέ (το WebGL είναι κλειστό).',
    failed: 'Η αποθήκευση δεν δούλεψε σε αυτόν τον browser. Δοκίμασε Chrome, Edge ή Safari σε υπολογιστή.', webm: 'Αυτός ο browser δεν γράφει MP4, οπότε το αρχείο είναι WebM.',
    plays: 'παίζει {n}×' }
};
let lang = 'en';
try { lang = localStorage.getItem('roarloop.lang') || ((navigator.language || '').toLowerCase().startsWith('el') ? 'el' : 'en'); } catch (e) {}
const t = (k, v) => { let s = (T[lang] && T[lang][k]) || T.en[k] || k; if (v) for (const n in v) s = s.replace('{' + n + '}', v[n]); return s; };
const ORDER = SCENES.reduce((o, s, i) => (o[s[0]] = i, o), {});
const sceneName = id => { const s = SCENES.find(x => x[0] === id); return s ? (lang === 'el' ? s[2] : s[1]) : t('none'); };

/* ---------- state ---------- */
const layer = (scene, o) => Object.assign({ scene: scene || '', amt: .6, scale: .5, speed: 1, ang: 0, seed: 0, rev: false, mix: 1, blend: 0, mask: 0, soft: .3, off: 0, mod: 0 }, o);
const fresh = () => ({
  layers: [layer('liquid'), layer(''), layer('')],
  pic: { zoom: 1, x: 0, y: 0, rot: 0, flip: false }, cen: { x: 0, y: 0 },
  col: { bri: 0, con: 0, hi: 0, sh: 0, gam: 0, fade: 0, sat: 0, vib: 0, hue: 0, cyc: 0, temp: 0, gm: 0, bw: 0, inv: false,
    cz: 0, czc: '#ff3d9a', st: 0, shc: '#12507a', hic: '#ffab4a', tint: 0, poster: 0 },
  fin: { glow: 0, split: 0, vig: 0, grain: 0, scan: 0, sharp: 0, soft: 0, bars: 0, pix: 0, flicker: 0 },
  beat: { n: 0, flash: .5, punch: .5, shake: 0, spin: 0, hue: false, inv: false },
  cam: { zoom: 0, x: 0, y: 0, roll: 0 },
  len: 6, bpm: 0, beats: 8, bounce: false, fmt: 'orig', sym: 0, edge: 0
});
const state = Object.assign(fresh(), { cur: 0, cat: 'flow', q: 1080, fps: 30, rep: 4, hq: false, playing: true, imgA: .8 });
const LOOK_KEYS = ['layers', 'pic', 'cen', 'col', 'fin', 'beat', 'cam', 'len', 'bpm', 'beats', 'bounce', 'fmt', 'sym', 'edge'];
const FMTS = { orig: 0, '1:1': 1, '4:5': .8, '9:16': .5625, '16:9': 16 / 9 };
const loopLen = () => state.bpm > 0 ? state.beats * 60 / state.bpm : state.len;
let phase = 0, lastNow = 0, busy = false, cancelled = false, lastUrl = '';

/* ---------- gl ---------- */
const cv = $('#view');
const gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
const progs = {}, F = [];
let picTex = null, post = null, fw = 0, fh = 0;
let pal = [[.1, .1, .12], [.3, .3, .35], [.5, .5, .55], [.75, .75, .8], [1, 1, 1]];
const VS = 'attribute vec2 a; varying vec2 vUv; void main(){ vUv=a*.5+.5; gl_Position=vec4(a,0.,1.); }';

function build(fs, names) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
    gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
  const u = {}; for (const n of names) u[n] = gl.getUniformLocation(p, n);
  return { p, u };
}
function program(id) {
  if (!(id in progs)) {
    try { progs[id] = build(HEAD + BODY[id] + TAIL, ['uTex', 'uRes', 'uCen', 'uImgA', 'uPh', 'uAmt', 'uScale', 'uAng', 'uSeed', 'uFlip', 'uPic', 'uEdge', 'uMix', 'uBlend', 'uMask', 'uSoft', 'uPal[0]']); }
    catch (e) { console.error('roarloop', id, e.message); progs[id] = null; }
  }
  return progs[id];
}
function tex() {
  const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  return x;
}
function initGl() {
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  picTex = tex();
  for (let i = 0; i < 2; i++) { const x = tex(), fb = gl.createFramebuffer(); F.push({ tex: x, fb }); }
  post = build(POST, ['uTex', 'uRes', 'uPh', 'uScan', 'uC1', 'uC2', 'uC3', 'uC4', 'uC5', 'uCz', 'uShC', 'uHiC', 'uF1', 'uB', 'uX1', 'uX2', 'uCam', 'uPal[0]']);
}
function targets(w, h) {
  if (w === fw && h === fh) return;
  fw = w; fh = h;
  for (const f of F) {
    gl.bindTexture(gl.TEXTURE_2D, f.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, f.tex, 0);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
const DEG = Math.PI / 180;
const rgb = h => { const n = parseInt(String(h).slice(1), 16) || 0; return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
/* One whole frame at a place in the loop. o.layers and o.plain are for the small stills of the effects. */
function frame(ph, o) {
  o = o || {};
  const w = cv.width, h = cv.height, ca = w / h, palF = new Float32Array(pal.flat());
  const g = state.bounce && !o.plain ? .5 - .5 * Math.cos(2 * Math.PI * ph) : ph;
  let Ls = (o.layers || state.layers).filter(l => l.scene && program(l.scene));
  /* with no effect at all the picture still has to reach the last pass: the gentlest effect at zero strength */
  if (!Ls.length && program('drift')) Ls = [layer('drift', { amt: 0, scale: .444 })];
  targets(w, h); gl.viewport(0, 0, w, h); gl.activeTexture(gl.TEXTURE0);
  let src = picTex, first = true;
  Ls.forEach((L, i) => {
    const { p, u } = program(L.scene);
    gl.bindFramebuffer(gl.FRAMEBUFFER, F[i % 2].fb); gl.useProgram(p); gl.bindTexture(gl.TEXTURE_2D, src);
    let lp = (g * L.speed + (L.off || 0)) % 1; if (L.rev) lp = (1 - lp) % 1;
    /* the strength may breathe once a loop or hit on every beat: whole turns again, so the loop still closes */
    const bn = state.beat.n || 4, amt = L.amt * (o.plain || !L.mod ? 1 : L.mod === 1 ? .5 - .5 * Math.cos(2 * Math.PI * ph) : Math.exp(-4 * ((ph * bn) % 1)));
    gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uRes, w, h); gl.uniform1f(u.uPh, lp);
    gl.uniform1f(u.uEdge, o.plain ? 0 : state.edge); gl.uniform1f(u.uMix, o.plain ? 1 : L.mix); gl.uniform1f(u.uBlend, o.plain ? 0 : L.blend); gl.uniform1f(u.uMask, o.plain ? 0 : L.mask); gl.uniform1f(u.uSoft, L.soft);
    gl.uniform1f(u.uAmt, amt); gl.uniform1f(u.uScale, L.scale); gl.uniform1f(u.uAng, L.ang * DEG); gl.uniform1f(u.uSeed, L.seed);
    gl.uniform2f(u.uCen, o.plain ? 0 : state.cen.x * ca * .5, o.plain ? 0 : state.cen.y * .5);
    if (first && !o.plain) { const P = state.pic; gl.uniform1f(u.uImgA, state.imgA); gl.uniform4f(u.uPic, P.zoom, P.x * .5, P.y * .5, P.rot * DEG); gl.uniform1f(u.uFlip, P.flip ? -1 : 1); }
    else { gl.uniform1f(u.uImgA, first ? state.imgA : ca); gl.uniform4f(u.uPic, 1, 0, 0, 0); gl.uniform1f(u.uFlip, 1); }
    gl.uniform3fv(u['uPal[0]'], palF);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    src = F[i % 2].tex; first = false;
  });
  const u = post.u, C = state.col, N = state.fin, B = state.beat, z = o.plain;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(post.p); gl.bindTexture(gl.TEXTURE_2D, src);
  gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uRes, w, h); gl.uniform1f(u.uPh, ph); gl.uniform1f(u.uScan, z ? 0 : N.scan);
  gl.uniform4f(u.uC1, z ? 0 : C.bri, z ? 0 : C.con, z ? 0 : C.sat, z ? 0 : C.hue * DEG);
  gl.uniform4f(u.uC2, z ? 0 : C.cyc, z ? 0 : C.temp, z ? 0 : C.tint, z || !C.inv ? 0 : 1);
  gl.uniform4f(u.uC3, z ? 0 : C.vib, z ? 0 : C.hi, z ? 0 : C.sh, z ? 0 : C.fade);
  gl.uniform4f(u.uC4, z ? 0 : C.gam, z ? 0 : C.gm, z ? 0 : C.bw, z ? 0 : C.cz);
  gl.uniform4f(u.uC5, z ? 0 : C.st, z ? 0 : C.poster, z ? 0 : N.sharp, z ? 0 : N.soft);
  gl.uniform3fv(u.uCz, rgb(C.czc)); gl.uniform3fv(u.uShC, rgb(C.shc)); gl.uniform3fv(u.uHiC, rgb(C.hic));
  gl.uniform4f(u.uF1, z ? 0 : N.glow, z ? 0 : N.split, z ? 0 : N.vig, z ? 0 : N.grain);
  gl.uniform4f(u.uB, z ? 0 : B.n, B.flash, B.punch, z ? 0 : B.shake);
  gl.uniform4f(u.uX1, z ? 0 : state.sym, z ? 0 : N.bars, z ? 0 : N.pix, z ? 0 : N.flicker);
  gl.uniform4f(u.uX2, z || !B.hue ? 0 : 1, z || !B.inv ? 0 : 1, z ? 0 : B.spin, 0);
  const K = state.cam; gl.uniform4f(u.uCam, z ? 0 : K.zoom, z ? 0 : K.x, z ? 0 : K.y, z ? 0 : K.roll);
  gl.uniform3fv(u['uPal[0]'], palF);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
const draw = () => { if (!busy) frame(phase); };

/* ---------- the picture ---------- */
function setPicture(src, w, h) {
  const max = Math.min(2048, gl.getParameter(gl.MAX_TEXTURE_SIZE)), k = Math.min(1, max / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
  gl.bindTexture(gl.TEXTURE_2D, picTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  state.imgA = c.width / c.height;
  pal = palette(c);
  thumbDone = {}; buildScenes(); layout(); thumbs();
}
/* Five colours of the picture, dark to bright: a small k-means on a 40 px copy. */
function palette(src) {
  const n = 40, c = document.createElement('canvas'); c.width = c.height = n;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(src, 0, 0, n, n);
  const d = x.getImageData(0, 0, n, n).data, px = [];
  for (let i = 0; i < d.length; i += 4) px.push([d[i] / 255, d[i + 1] / 255, d[i + 2] / 255]);
  const L = c => .299 * c[0] + .587 * c[1] + .114 * c[2];
  px.sort((a, b) => L(a) - L(b));
  let cen = [0, 1, 2, 3, 4].map(i => px[Math.floor((i + .5) / 5 * px.length)].slice());
  for (let it = 0; it < 8; it++) {
    const sum = cen.map(() => [0, 0, 0, 0]);
    for (const p of px) {
      let bi = 0, bd = 9;
      for (let i = 0; i < 5; i++) { const q = cen[i], e = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (e < bd) { bd = e; bi = i; } }
      const s = sum[bi]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++;
    }
    cen = cen.map((q, i) => sum[i][3] ? [sum[i][0] / sum[i][3], sum[i][1] / sum[i][3], sum[i][2] / sum[i][3]] : q);
  }
  return cen.sort((a, b) => L(a) - L(b));
}
async function openFile(f) {
  if (!f) return;
  try {
    let src, w, h;
    if (window.createImageBitmap) { src = await createImageBitmap(f); w = src.width; h = src.height; }
    else {
      src = new Image(); const url = URL.createObjectURL(f);
      await new Promise((ok, no) => { src.onload = ok; src.onerror = no; src.src = url; });
      w = src.naturalWidth; h = src.naturalHeight; URL.revokeObjectURL(url);
    }
    if (!w || !h) throw new Error('empty');
    $('#hint').hidden = true;
    setPicture(src, w, h); say('');
  } catch (e) { say(t('badfile'), true); }
}
/* What the stage shows before any picture: a small poster drawn here, so nothing has to be fetched. */
const rnd = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function demoPicture() {
  const c = document.createElement('canvas'); c.width = 960; c.height = 1200; const x = c.getContext('2d');
  let g = x.createLinearGradient(0, 0, 0, 1200);
  g.addColorStop(0, '#1b1140'); g.addColorStop(.45, '#c2305a'); g.addColorStop(.72, '#ff9a3d'); g.addColorStop(1, '#ffe08a');
  x.fillStyle = g; x.fillRect(0, 0, 960, 1200);
  g = x.createRadialGradient(480, 640, 20, 480, 640, 300); g.addColorStop(0, '#fff6d0'); g.addColorStop(.55, '#ffc24a'); g.addColorStop(1, 'rgba(255,150,60,0)');
  x.fillStyle = g; x.beginPath(); x.arc(480, 640, 300, 0, 7); x.fill();
  x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(480, 640, 150, 0, 7); x.fill();
  [['#5a1f5c', 820, 70], ['#34133f', 900, 55], ['#150a20', 990, 40]].forEach(([col, y, a], i) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(0, 1200);
    for (let px = 0; px <= 960; px += 12) x.lineTo(px, y + Math.sin(px / 150 + i * 2.1) * a + Math.sin(px / 47 + i) * a * .25);
    x.lineTo(960, 1200); x.fill();
  });
  x.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 70; i++) { x.beginPath(); x.arc(rnd(i + 100) * 960, rnd(i + 200) * 420, rnd(i) * 1.8 + .4, 0, 7); x.fill(); }
  setPicture(c, c.width, c.height);
}

/* ---------- layout ---------- */
const aspect = () => FMTS[state.fmt] || state.imgA;
function layout() {
  if (busy) return;
  const fr = $('#frame'), a = aspect(), W = fr.clientWidth, H = fr.clientHeight;
  if (!W || !H) return;
  let w = W, h = W / a; if (h > H) { h = H; w = H * a; }
  w = Math.max(2, Math.floor(w)); h = Math.max(2, Math.floor(h));
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  /* the picture on screen is drawn smaller when the computer cannot keep up (pscale); the saved file never is */
  const dpr = Math.min(1.5, window.devicePixelRatio || 1), k = Math.min(1, 1080 / (Math.max(w, h) * dpr)) * pscale;
  cv.width = Math.round(w * dpr * k); cv.height = Math.round(h * dpr * k);
  draw(); note();
}
function outSize() {
  const a = aspect(), q = state.q; let w, h;
  if (a >= 1) { h = q; w = q * a; } else { w = q; h = q / a; }
  return [Math.round(w / 2) * 2, Math.round(h / 2) * 2];
}
const frames = () => Math.max(2, Math.round(loopLen() * state.fps));
function note() {
  const [w, h] = outSize(), s = frames() / state.fps * state.rep;
  $('#outNote').textContent = w + ' × ' + h + ' · ' + state.fps + ' fps · ' + (Math.round(s * 10) / 10) + ' s (' + t('plays', { n: state.rep }) + ')';
}
/* The small stills of the effects come ready-made in thumbs.jpg (17 across, in the order of SCENES), so opening a
   family compiles nothing: an effect is compiled only when it is chosen. With ?thumbs=1 in the address the page draws
   them itself, from the picture: that is how thumbs.jpg is made again after effects are added (see HANDOVER). */
const LIVE_THUMBS = /[?&]thumbs=1/.test(location.search), TCOLS = 17, TROWS = Math.ceil(SCENES.length / TCOLS);
let thumbDone = {}, thumbRun = 0, pscale = 1, tAcc = 0, tCnt = 0, tCalm = 0;
function thumbs() {
  if (!LIVE_THUMBS) return;
  const run = ++thumbRun, list = SCENES.filter(s => s[3] === state.cat && !thumbDone[s[0]]); let i = 0;
  const step = () => {
    if (run !== thumbRun || i >= list.length) return;
    if (busy) { requestAnimationFrame(step); return; }
    const id = list[i++][0], w = cv.width, h = cv.height;
    cv.width = cv.height = 120;
    try {
      frame(.3, { layers: [layer(id, { amt: .7 })], plain: true });
      thumbDone[id] = cv.toDataURL('image/jpeg', .7);
      const b = document.querySelector('.sc[data-id="' + id + '"]'); if (b) b.style.backgroundImage = 'url(' + thumbDone[id] + ')';
    } catch (e) { thumbDone[id] = 'x'; }
    cv.width = w; cv.height = h; frame(phase);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- the loop on screen ---------- */
function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(.1, (now - lastNow) / 1000 || 0); lastNow = now;
  if (busy) return;
  if (state.playing) {
    phase = (phase + dt / loopLen()) % 1; frame(phase); showTime();
    /* too slow for a while: draw the preview smaller. Comfortable for a long while: try a little bigger again. */
    if (dt < .1 && !LIVE_THUMBS) { tAcc += dt; tCnt++; }
    if (tCnt >= 24) {
      const avg = tAcc / tCnt; tAcc = tCnt = 0;
      if (avg > .026 && pscale > .5) { pscale = Math.max(.5, pscale * .8); tCalm = 0; layout(); }
      else if (avg < .0175 && pscale < 1) { if (++tCalm >= 20) { pscale = Math.min(1, pscale * 1.15); tCalm = 0; layout(); } }
      else tCalm = 0;
    }
  }
}
function showTime() {
  const L = loopLen();
  $('#fill').style.width = (phase * 100).toFixed(2) + '%';
  $('#time').textContent = (phase * L).toFixed(1) + ' / ' + L.toFixed(1) + ' s';
  $('#track').setAttribute('aria-valuenow', Math.round(phase * 100));
}
function setPlaying(on) { state.playing = on; $('#icoPause').hidden = !on; $('#icoPlay').hidden = on; }

/* ---------- saving ---------- */
function say(s, err) { const e = $('#status'); e.textContent = s; e.classList.toggle('err', !!err); }
function progress(v) { $('#prog').hidden = v == null; if (v != null) $('#progFill').style.width = (v * 100).toFixed(1) + '%'; }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const fileName = ext => 'roarloop-' + (state.layers.filter(l => l.scene).map(l => l.scene).join('-') || 'picture') + '.' + ext;
function download(blob, name) {
  if (lastUrl) URL.revokeObjectURL(lastUrl);
  lastUrl = URL.createObjectURL(blob);
  const a = $('#again'); a.href = lastUrl; a.download = name; a.hidden = false; a.click();
}
function deliver(blob, ext) { download(blob, fileName(ext)); say(t('done', { f: fileName(ext) }) + (ext === 'webm' ? ' ' + t('webm') : '')); }
async function pickCodec(w, h, fps, bitrate) {
  if (!('VideoEncoder' in window) || !window.Mp4Muxer) return null;
  const list = [['avc1.640034', 'avc'], ['avc1.640033', 'avc'], ['avc1.64002a', 'avc'], ['avc1.4d002a', 'avc'], ['avc1.42002a', 'avc'], ['vp09.00.51.08', 'vp9'], ['vp09.00.40.08', 'vp9']];
  /* H.264 first, because everything plays it. Within a codec a fixed quality per frame comes first: an encoder given
     a bitrate may skip frames to keep to it, and a loop cannot lose one. save() keeps the first file with every frame. */
  const picks = [], seen = {};
  for (const [codec, mux] of list) for (const [mode, rate] of [['quantizer', 0], ['variable', bitrate], ['variable', bitrate * 3]]) {
    const key = mux + mode + rate; if (seen[key]) continue;
    const cfg = { codec, width: w, height: h, framerate: fps, bitrateMode: mode, latencyMode: 'quality' };
    if (rate) cfg.bitrate = rate;
    if (mux === 'avc') cfg.avc = { format: 'avc' };
    try { if ((await VideoEncoder.isConfigSupported(cfg)).supported) { seen[key] = 1; picks.push({ cfg, mux, mode }); } } catch (e) {}
  }
  return picks;
}
async function save() {
  if (busy) { cancelled = true; return; }
  const fps = state.fps, n = frames(), total = n * state.rep, [w, h] = outSize();
  const bitrate = Math.round(w * h * fps * (state.hq ? .32 : .17));
  const btn = $('#export'), keepW = cv.width, keepH = cv.height;
  busy = true; cancelled = false; btn.textContent = t('cancel'); $('#again').hidden = true; progress(0);
  try {
    cv.width = w; cv.height = h;
    const picks = await pickCodec(w, h, fps, bitrate) || [];
    let out = null;
    for (const pick of picks) {
      let r = null; try { r = await saveFrames(pick, w, h, fps, n, total); } catch (e) { console.warn(e); }
      if (cancelled) break;
      if (r) console.info('roarloop', pick.cfg.codec, pick.mode, pick.cfg.bitrate || '', r.frames + '/' + total);
      if (r && (!out || r.frames > out.frames)) out = r;
      if (out && out.frames === total) break;
    }
    if (out && !cancelled) deliver(out.blob, 'mp4');
    else if (!cancelled) await saveRecorded(fps, total);
    if (cancelled) say(t('cancelled'));
  } catch (e) { console.error(e); say(t('failed'), true); }
  cv.width = keepW; cv.height = keepH; busy = false;
  btn.textContent = t('export'); progress(null);
  draw();
}
/* Frame by frame: each frame is drawn at its exact place in the loop and handed to the encoder. */
async function saveFrames(pick, w, h, fps, n, total) {
  const M = window.Mp4Muxer;
  const muxer = new M.Muxer({ target: new M.ArrayBufferTarget(), video: { codec: pick.mux, width: w, height: h, frameRate: fps }, fastStart: 'in-memory' });
  let fail = null, count = 0;
  const q = pick.mode === 'quantizer' ? (pick.mux === 'avc' ? { avc: { quantizer: state.hq ? 16 : 21 } } : { vp9: { quantizer: state.hq ? 20 : 26 } }) : {};
  const enc = new VideoEncoder({ output: (chunk, meta) => { count++; muxer.addVideoChunk(chunk, meta); }, error: e => { fail = e; } });
  enc.configure(pick.cfg);
  for (let i = 0; i < total && !cancelled && !fail; i++) {
    frame((i % n) / n);
    const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
    enc.encode(f, Object.assign({ keyFrame: i % n === 0 }, q)); f.close();
    while (enc.encodeQueueSize > 4 && !fail) await sleep(2);
    if (i % 6 === 0) { progress(i / total); say(t('working', { a: i + 1, b: total })); await sleep(0); }
  }
  if (fail) { try { enc.close(); } catch (e) {} throw fail; }
  if (cancelled) { try { enc.close(); } catch (e) {} return null; }
  await enc.flush(); enc.close(); if (fail) throw fail;
  muxer.finalize();
  return { blob: new Blob([muxer.target.buffer], { type: 'video/mp4' }), frames: count };
}
/* For a browser with no encoder of its own: record the canvas while it plays. */
async function saveRecorded(fps, total) {
  if (!window.MediaRecorder || !cv.captureStream) throw new Error('no recorder');
  const type = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
  if (!type) throw new Error('no type');
  const stream = cv.captureStream(fps), rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 12e6 }), parts = [];
  rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
  const stopped = new Promise(r => { rec.onstop = r; });
  const secs = total / fps, L = loopLen(), t0 = performance.now(); frame(0); rec.start();
  await new Promise(done => {
    const f = () => {
      const s = (performance.now() - t0) / 1000;
      if (s >= secs || cancelled) return done();
      frame((s / L) % 1); progress(s / secs); say(t('recording', { a: Math.ceil(secs - s) }));
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  });
  rec.stop(); await stopped; stream.getTracks().forEach(tr => tr.stop());
  if (cancelled) return;
  deliver(new Blob(parts, { type }), type.startsWith('video/mp4') ? 'mp4' : 'webm');
}
function saveStill() {
  if (busy) return;
  const [w, h] = outSize(), keepW = cv.width, keepH = cv.height;
  cv.width = w; cv.height = h; frame(phase);
  cv.toBlob(b => { if (b) { download(b, fileName('png')); say(t('done', { f: fileName('png') })); } }, 'image/png');
  cv.width = keepW; cv.height = keepH; frame(phase);
}

/* ---------- controls ---------- */
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const changed = () => { if (!state.playing) draw(); };
/* the sliders of each group: key, from, to, step, how the value reads, and its label when that is not the key */
const SLIDERS = {
  fx: [['amt', 0, 1, .01, 'pct'], ['scale', 0, 1, .01, 'pct'], ['ang', -180, 180, 1, 'deg'], ['seed', 0, 24, 1, 'int'], ['off', 0, 1, .01, 'pct'], ['mix', 0, 1, .01, 'pct']],
  fxm: [['soft', 0, 1, .01, 'pct']],
  cam: [['zoom', 0, 1, .01, 'pct', 'czoom'], ['x', -1, 1, .01, 'pct', 'cpx'], ['y', -1, 1, .01, 'pct', 'cpy'], ['roll', -1, 1, .01, 'pct', 'croll']],
  pic: [['zoom', .5, 3, .01, 'x', 'zoom'], ['x', -1, 1, .01, 'pct', 'px'], ['y', -1, 1, .01, 'pct', 'py'], ['rot', -180, 180, 1, 'deg', 'prot']],
  cen: [['x', -1, 1, .01, 'pct', 'cx'], ['y', -1, 1, .01, 'pct', 'cy']],
  col: [['bri', -1, 1, .01, 'pct'], ['con', -1, 1, .01, 'pct'], ['hi', -1, 1, .01, 'pct'], ['sh', -1, 1, .01, 'pct'], ['gam', -1, 1, .01, 'pct'], ['fade', 0, 1, .01, 'pct'],
    ['sat', -1, 1, .01, 'pct'], ['vib', -1, 1, .01, 'pct'], ['hue', -180, 180, 1, 'deg'], ['temp', -1, 1, .01, 'pct'], ['gm', -1, 1, .01, 'pct'], ['bw', 0, 1, .01, 'pct']],
  tone: [['cz', 0, 1, .01, 'pct'], ['st', 0, 1, .01, 'pct'], ['tint', 0, 1, .01, 'pct'], ['poster', 0, 1, .01, 'pct']],
  fin: [['glow', 0, 1, .01, 'pct'], ['split', 0, 1, .01, 'pct'], ['sharp', 0, 1, .01, 'pct'], ['soft', 0, 1, .01, 'pct'], ['vig', 0, 1, .01, 'pct'], ['grain', 0, 1, .01, 'pct'], ['scan', 0, 1, .01, 'pct'], ['bars', 0, 1, .01, 'pct'], ['pix', 0, 1, .01, 'pct'], ['flicker', 0, 1, .01, 'pct']],
  beat: [['flash', 0, 1, .01, 'pct'], ['punch', 0, 1, .01, 'pct'], ['shake', 0, 1, .01, 'pct'], ['spin', 0, 1, .01, 'pct']]
};
const obj = g => g === 'fx' || g === 'fxm' ? state.layers[state.cur] : state[g === 'tone' ? 'col' : g];
const show = (v, f) => f === 'pct' ? String(Math.round(v * 100)) : f === 'deg' ? Math.round(v) + '°' : f === 'x' ? v.toFixed(2) + '×' : String(v);
const syncs = [];
function sliders(group) {
  const box = $('#g-' + group); if (!box) return;
  const base = group === 'fx' || group === 'fxm' ? layer('') : fresh()[group === 'tone' ? 'col' : group];
  for (const [key, min, max, step, fmt, label] of SLIDERS[group]) {
    const row = el('label', 'sl'), name = el('span', 'sl-n', t(label || key)), out = el('output', null), r = el('input', 'range');
    r.type = 'range'; r.min = min; r.max = max; r.step = step;
    const sync = () => { const v = obj(group)[key]; r.value = v; out.textContent = show(v, fmt); };
    r.oninput = () => { obj(group)[key] = +r.value; out.textContent = show(+r.value, fmt); changed(); };
    r.ondblclick = () => { obj(group)[key] = base[key]; sync(); changed(); };
    row.append(name, out, r); box.appendChild(row); sync(); syncs.push(sync);
  }
}
function seg(box, items, get, set, small) {
  box.textContent = ''; box.className = 'seg' + (small ? ' small' : ''); box.setAttribute('role', 'radiogroup');
  const sync = () => { [...box.children].forEach((b, i) => b.setAttribute('aria-checked', String(items[i][0] === get()))); };
  for (const [val, label] of items) {
    const b = el('button', null, label); b.type = 'button'; b.setAttribute('role', 'radio');
    b.onclick = () => { set(val); sync(); };
    box.appendChild(b);
  }
  sync(); syncs.push(sync);
}
function toggle(box, labelKey, get, set) {
  box.textContent = ''; box.className = 'tg';
  const b = el('button', 'sw'); b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-label', t(labelKey));
  const sync = () => b.setAttribute('aria-checked', String(!!get()));
  b.onclick = () => { set(!get()); sync(); changed(); };
  box.append(el('span', null, t(labelKey)), b); sync(); syncs.push(sync);
}
/* a handful of choices as buttons that wrap onto rows */
function chips(box, items, get, set) {
  box.textContent = ''; box.className = 'cats grades pick'; box.setAttribute('role', 'radiogroup');
  const sync = () => { [...box.children].forEach((b, i) => b.setAttribute('aria-pressed', String(items[i][0] === get()))); };
  for (const [val, label] of items) { const b = el('button', null, label); b.type = 'button'; b.onclick = () => { set(val); sync(); changed(); }; box.appendChild(b); }
  sync(); syncs.push(sync);
}
/* a colour to pick, beside its name */
function swatch(box, key, labelKey) {
  box.textContent = ''; box.className = 'tg';
  const i = el('input', 'cw'); i.type = 'color'; i.setAttribute('aria-label', t(labelKey));
  const sync = () => { i.value = state.col[key]; };
  i.oninput = () => { state.col[key] = i.value; changed(); };
  box.append(el('span', null, t(labelKey)), i); sync(); syncs.push(sync);
}
/* ready grades: each one starts from a clean Colour and sets a few things */
const GRADES = [
  ['none', 'None', 'Κανένα', {}], ['bw', 'Black & white', 'Ασπρόμαυρο', { bw: 1, con: .2 }], ['noir', 'Noir', 'Νουάρ', { bw: 1, con: .5, sh: -.3, fade: .1 }],
  ['sepia', 'Sepia', 'Σέπια', { cz: .75, czc: '#c8a06a', con: .1, fade: .25 }], ['teal', 'Teal & orange', 'Teal & orange', { st: .8, shc: '#0f5a66', hic: '#ff9a3c', sat: .15, con: .15 }],
  ['film', 'Faded film', 'Φιλμ', { fade: .45, sat: -.2, temp: .25, con: .05 }], ['cyber', 'Cyber', 'Cyber', { st: .9, shc: '#2a0a8f', hic: '#ff2bd6', sat: .3, con: .2 }],
  ['warm', 'Warm', 'Ζεστό', { temp: .6, sat: .1, hi: .1 }], ['cold', 'Cold', 'Ψυχρό', { temp: -.6, sat: -.05, sh: .05 }], ['vivid', 'Vivid', 'Έντονο', { sat: .2, vib: .6, con: .25 }],
  ['pastel', 'Pastel', 'Παστέλ', { fade: .5, sat: -.15, bri: .12, con: -.2 }], ['infra', 'Infrared', 'Υπέρυθρο', { hue: 150, sat: .3, con: .15 }], ['acid', 'Acid', 'Acid', { cyc: 1, sat: .4 }]
];
function buildGrades() {
  const box = $('#grades'); box.textContent = '';
  for (const [, en, gr, set] of GRADES) {
    const b = el('button', null, lang === 'el' ? gr : en); b.type = 'button';
    b.onclick = () => { state.col = Object.assign(fresh().col, set); syncs.forEach(f => f()); changed(); };
    box.appendChild(b);
  }
}
function buildStack() {
  const box = $('#stack'); box.textContent = '';
  state.layers.forEach((L, i) => {
    const b = el('button', 'lay'); b.type = 'button'; b.setAttribute('aria-pressed', String(i === state.cur));
    if (!L.scene) b.classList.add('empty');
    b.append(el('b', null, String(i + 1)), el('span', null, sceneName(L.scene)));
    b.onclick = () => { state.cur = i; buildStack(); buildScenes(); syncs.forEach(f => f()); };
    box.appendChild(b);
  });
  $('#layOff').hidden = state.cur === 0 || !state.layers[state.cur].scene;
}
function buildCats() {
  const box = $('#cats'); box.textContent = '';
  for (const [id, en, gr] of CATS) {
    const b = el('button', null, lang === 'el' ? gr : en); b.type = 'button'; b.setAttribute('aria-pressed', String(id === state.cat));
    b.onclick = () => { state.cat = id; buildCats(); buildScenes(); thumbs(); };
    box.appendChild(b);
  }
}
function buildScenes() {
  const box = $('#scenes'); box.textContent = '';
  const find = (state.find || '').trim().toLowerCase();
  for (const [id, en, gr, cat] of SCENES) {
    if (find ? !(en.toLowerCase().includes(find) || gr.toLowerCase().includes(find)) : cat !== state.cat) continue;
    const b = el('button', 'sc'); b.type = 'button'; b.dataset.id = id;
    b.setAttribute('aria-pressed', String(state.layers[state.cur].scene === id));
    if (thumbDone[id] && thumbDone[id] !== 'x') b.style.backgroundImage = 'url(' + thumbDone[id] + ')';
    else if (!LIVE_THUMBS) { const k = ORDER[id]; b.classList.add('ready'); b.style.backgroundSize = TCOLS * 100 + '% ' + TROWS * 100 + '%'; b.style.backgroundPosition = (k % TCOLS) / (TCOLS - 1) * 100 + '% ' + Math.floor(k / TCOLS) / Math.max(1, TROWS - 1) * 100 + '%'; }
    b.appendChild(el('span', null, sceneName(id)));
    b.onclick = () => { state.layers[state.cur].scene = id; buildStack(); buildScenes(); changed(); };
    box.appendChild(b);
  }
}

/* ---------- looks ---------- */
const snapshot = () => JSON.parse(JSON.stringify(LOOK_KEYS.reduce((o, k) => (o[k] = state[k], o), {})));
function apply(s) {
  const base = fresh();
  for (const k of LOOK_KEYS) {
    if (!(k in s)) { state[k] = base[k]; continue; }
    if (k === 'layers') state.layers = [0, 1, 2].map(i => layer('', s.layers[i] && BODY[s.layers[i].scene] ? s.layers[i] : {}));
    else state[k] = typeof base[k] === 'object' ? Object.assign(base[k], s[k]) : s[k];
  }
  if (!state.layers[0].scene) state.layers[0].scene = 'liquid';
  state.cur = 0; const first = SCENES.find(x => x[0] === state.layers[0].scene); if (first) state.cat = first[3];
  refresh();
}
function refresh() {
  buildStack(); buildCats(); buildScenes(); syncs.forEach(f => f());
  $('#secs').value = Math.round(loopLen() * 100) / 100; $('#bpm').value = state.bpm || '';
  layout(); showTime(); note(); thumbs(); draw();
}
function loadLooks() { try { return JSON.parse(localStorage.getItem('roarloop.looks') || '[]'); } catch (e) { return []; } }
function storeLooks(a) { try { localStorage.setItem('roarloop.looks', JSON.stringify(a)); } catch (e) {} }
function buildLooks() {
  const box = $('#looks'), list = loadLooks(); box.textContent = '';
  list.forEach((k, i) => {
    const w = el('span', 'lk'), b = el('button', null, k.n), x = el('button', 'x', '×'); b.type = x.type = 'button';
    x.setAttribute('aria-label', t('del'));
    b.onclick = () => apply(k.s);
    x.onclick = () => { const a = loadLooks(); a.splice(i, 1); storeLooks(a); buildLooks(); };
    w.append(b, x); box.appendChild(w);
  });
}
function surprise() {
  const R = Math.random, pick = a => a[Math.floor(R() * a.length)], ids = SCENES.map(s => s[0]).filter(id => id !== 'strobe');
  const s = fresh();
  s.layers[0] = layer(pick(ids), { amt: .35 + .5 * R(), scale: .25 + .5 * R(), seed: Math.floor(R() * 24), speed: R() < .75 ? 1 : 2 });
  if (R() < .5) s.layers[1] = layer(pick(SCENES.filter(x => ['light', 'glitch', 'print', 'flow', 'nature', 'tech'].includes(x[3]) && x[0] !== 'strobe').map(x => x[0])), { amt: .3 + .4 * R(), scale: .3 + .4 * R(), seed: Math.floor(R() * 24) });
  s.col.sat = (R() - .4) * .4; s.col.con = R() * .25; if (R() < .15) s.col.cyc = 1;
  if (R() < .5) s.fin.grain = .15 + .2 * R();
  s.fin.vig = R() * .4; if (R() < .4) s.fin.glow = .2 + .4 * R(); if (R() < .3) s.fin.split = .2 + .4 * R();
  if (R() < .35) { s.beat.n = pick([2, 4, 8]); s.beat.flash = R() * .5; s.beat.punch = .3 + .5 * R(); }
  s.len = state.len; s.bpm = state.bpm; s.beats = state.beats; s.fmt = state.fmt;
  apply(s);
}

function texts() {
  document.documentElement.lang = lang;
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t);
  $('#lang').textContent = lang === 'el' ? 'EN' : 'EL';
  $('#find').placeholder = t('find'); $('#find').setAttribute('aria-label', t('find'));
  if (busy) $('#export').textContent = t('cancel');
  syncs.length = 0;
  for (const g in SLIDERS) { const b = $('#g-' + g); if (b) b.textContent = ''; sliders(g); }
  const L = () => state.layers[state.cur];
  const lenSync = () => { $('#secs').value = Math.round(loopLen() * 100) / 100; showTime(); note(); };
  seg($('#speed'), [1, 2, 3, 4].map(v => [v, v + '×']), () => L().speed, v => { L().speed = v; changed(); });
  toggle($('#rev'), 'rev', () => L().rev, v => { L().rev = v; });
  toggle($('#flip'), 'flip', () => state.pic.flip, v => { state.pic.flip = v; });
  toggle($('#inv'), 'inv', () => state.col.inv, v => { state.col.inv = v; });
  chips($('#blend'), [0, 1, 2, 3, 4, 5, 6, 7].map(v => [v, t('b' + v)]), () => L().blend, v => { L().blend = v; });
  chips($('#mask'), [0, 1, 2, 3, 4, 5, 6, 7, 8].map(v => [v, t('k' + v)]), () => L().mask, v => { L().mask = v; });
  seg($('#mod'), [0, 1, 2].map(v => [v, t('m' + v)]), () => L().mod, v => { L().mod = v; changed(); });
  seg($('#edge'), [0, 1].map(v => [v, t('e' + v)]), () => state.edge, v => { state.edge = v; changed(); });
  seg($('#sym'), [0, 1, 2, 3].map(v => [v, t('s' + v)]), () => state.sym, v => { state.sym = v; changed(); }, true);
  toggle($('#bhue'), 'bhue', () => state.beat.hue, v => { state.beat.hue = v; });
  toggle($('#binv'), 'binv', () => state.beat.inv, v => { state.beat.inv = v; });
  toggle($('#hq'), 'hq', () => state.hq, v => { state.hq = v; });
  swatch($('#czc'), 'czc', 'czc'); swatch($('#shc'), 'shc', 'shc'); swatch($('#hic'), 'hic', 'hic'); buildGrades();
  toggle($('#bounce'), 'bounce', () => state.bounce, v => { state.bounce = v; });
  seg($('#cyc'), [0, 1, 2, 3].map(v => [v, String(v)]), () => state.col.cyc, v => { state.col.cyc = v; changed(); });
  seg($('#bn'), [0, 1, 2, 4, 8, 16].map(v => [v, String(v)]), () => state.beat.n, v => { state.beat.n = v; changed(); });
  seg($('#len'), [2, 4, 6, 8, 12].map(v => [v, v + ' s']), () => state.bpm > 0 ? -1 : state.len, v => { state.len = v; state.bpm = 0; $('#bpm').value = ''; lenSync(); });
  seg($('#beatsN'), [4, 8, 16, 32].map(v => [v, String(v)]), () => state.beats, v => { state.beats = v; lenSync(); }, true);
  seg($('#fmt'), [['orig', t('original')], ['1:1', '1:1'], ['4:5', '4:5'], ['9:16', '9:16'], ['16:9', '16:9']], () => state.fmt, v => { state.fmt = v; layout(); });
  seg($('#q'), [[720, '720p'], [1080, '1080p'], [1440, '1440p'], [2160, '4K']], () => state.q, v => { state.q = v; note(); }, true);
  seg($('#fps'), [24, 25, 30, 60].map(v => [v, String(v)]), () => state.fps, v => { state.fps = v; note(); }, true);
  seg($('#rep'), [[1, '1×'], [2, '2×'], [4, '4×'], [8, '8×']], () => state.rep, v => { state.rep = v; note(); }, true);
  buildStack(); buildCats(); buildScenes(); buildLooks(); note(); showTime();
}

function start() {
  if (!gl) { say(t('nogl'), true); texts(); return; }
  initGl(); texts(); demoPicture();
  new ResizeObserver(layout).observe($('#frame'));
  requestAnimationFrame(tick);

  const file = $('#file');
  $('#open').onclick = $('#hint').onclick = () => file.click();
  file.onchange = () => { openFile(file.files[0]); file.value = ''; };
  $('#lang').onclick = () => { lang = lang === 'el' ? 'en' : 'el'; try { localStorage.setItem('roarloop.lang', lang); } catch (e) {} texts(); };
  $('#play').onclick = () => setPlaying(!state.playing);
  $('#export').onclick = save;
  $('#still').onclick = saveStill;
  $('#find').oninput = e => { state.find = e.target.value; $('#cats').classList.toggle('dim', !!state.find.trim()); buildScenes(); thumbs(); };
  $('#surprise').onclick = surprise;
  $('#reset').onclick = () => apply(fresh());
  $('#layOff').onclick = () => { state.layers[state.cur] = layer(''); state.cur = 0; refresh(); };
  $('#keep').onclick = () => { const a = loadLooks(); a.push({ n: t('look') + ' ' + (a.length + 1), s: snapshot() }); storeLooks(a.slice(-24)); buildLooks(); };
  $('#secs').onchange = e => { const v = Math.min(30, Math.max(.5, +e.target.value || 6)); state.len = v; state.bpm = 0; $('#bpm').value = ''; e.target.value = v; syncs.forEach(f => f()); showTime(); note(); };
  $('#bpm').onchange = e => { const v = +e.target.value; state.bpm = v >= 40 && v <= 240 ? v : 0; if (!state.bpm) e.target.value = ''; $('#secs').value = Math.round(loopLen() * 100) / 100; syncs.forEach(f => f()); showTime(); note(); };

  const track = $('#track');
  const seek = e => { const r = track.getBoundingClientRect(); phase = Math.min(.9999, Math.max(0, (e.clientX - r.left) / r.width)); draw(); showTime(); };
  track.onpointerdown = e => { track.setPointerCapture(e.pointerId); setPlaying(false); seek(e); track.onpointermove = seek; };
  track.onpointerup = track.onpointercancel = () => { track.onpointermove = null; };
  track.onkeydown = e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); setPlaying(false); phase = (phase + d / frames() + 1) % 1; draw(); showTime();
  };
  /* dragging on the picture moves the centre of the effect; a double click puts it back in the middle */
  const aim = e => {
    const r = cv.getBoundingClientRect();
    state.cen.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
    state.cen.y = Math.max(-1, Math.min(1, (.5 - (e.clientY - r.top) / r.height) * 2));
    syncs.forEach(f => f()); changed();
  };
  cv.onpointerdown = e => { if (busy) return; cv.setPointerCapture(e.pointerId); aim(e); cv.onpointermove = aim; };
  cv.onpointerup = cv.onpointercancel = () => { cv.onpointermove = null; };
  cv.ondblclick = () => { state.cen.x = state.cen.y = 0; syncs.forEach(f => f()); changed(); };
  window.addEventListener('keydown', e => {
    if (e.code !== 'Space' || /^(INPUT|BUTTON|A|SUMMARY)$/.test(e.target.tagName)) return;
    e.preventDefault(); setPlaying(!state.playing);
  });

  let depth = 0; const drop = $('#drop');
  const hasFile = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  window.addEventListener('dragenter', e => { if (!hasFile(e)) return; e.preventDefault(); depth++; drop.hidden = false; });
  window.addEventListener('dragover', e => { if (hasFile(e)) e.preventDefault(); });
  window.addEventListener('dragleave', e => { if (!hasFile(e)) return; if (--depth <= 0) { depth = 0; drop.hidden = true; } });
  window.addEventListener('drop', e => { if (!hasFile(e)) return; e.preventDefault(); depth = 0; drop.hidden = true; openFile([...e.dataTransfer.files].find(f => f.type.startsWith('image/')) || e.dataTransfer.files[0]); });
  window.addEventListener('paste', e => { const f = [...(e.clipboardData ? e.clipboardData.files : [])].find(f => f.type.startsWith('image/')); if (f) openFile(f); });
}
start();
})();
