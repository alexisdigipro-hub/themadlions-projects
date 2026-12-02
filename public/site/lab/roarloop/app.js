/* RoarLoop: a picture in, a seamless loop out.
   Every scene is a fragment shader driven by one number, the phase (0 to 1). Whatever moves, moves on whole turns of
   the phase, so the last frame always meets the first. Saving renders the frames one by one (never in real time),
   so the file loops exactly. Nothing is uploaded. */
(() => {
'use strict';
const $ = s => document.querySelector(s);

/* ---------- text ---------- */
const T = {
  en: { tag: 'A picture in, a loop out.', open: 'Choose a picture', hint: 'Drop a picture here, or choose one', drop: 'Drop the picture',
    scene: 'Scene', strength: 'Strength', length: 'Loop length', format: 'Format', save: 'Save', export: 'Save the loop as MP4',
    again: 'Download again', foot: 'Everything happens in this browser. The picture is never uploaded.', original: 'Original',
    working: 'Rendering frame {a} of {b}', recording: 'Recording, {a} s left', cancel: 'Cancel', done: 'Saved: {f}', cancelled: 'Cancelled.',
    badfile: 'This file is not a picture this browser can open. Try a JPG or PNG.', nogl: 'This browser cannot draw the scenes (WebGL is off).',
    failed: 'Saving did not work in this browser. Try Chrome, Edge or Safari on a computer.', webm: 'This browser cannot write MP4, so the file is a WebM.',
    plays: 'plays {n}×' },
  el: { tag: 'Μπαίνει εικόνα, βγαίνει loop.', open: 'Διάλεξε εικόνα', hint: 'Ρίξε εδώ μια εικόνα, ή διάλεξε μία', drop: 'Άφησε την εικόνα',
    scene: 'Σκηνή', strength: 'Ένταση', length: 'Διάρκεια loop', format: 'Κάδρο', save: 'Αποθήκευση', export: 'Αποθήκευση του loop σε MP4',
    again: 'Κατέβασέ το ξανά', foot: 'Όλα γίνονται μέσα σε αυτόν τον browser. Η εικόνα δεν ανεβαίνει πουθενά.', original: 'Αρχικό',
    working: 'Καρέ {a} από {b}', recording: 'Γράφει, ακόμα {a} s', cancel: 'Ακύρωση', done: 'Αποθηκεύτηκε: {f}', cancelled: 'Ακυρώθηκε.',
    badfile: 'Αυτό το αρχείο δεν είναι εικόνα που ανοίγει ο browser. Δοκίμασε JPG ή PNG.', nogl: 'Ο browser δεν μπορεί να σχεδιάσει τις σκηνές (το WebGL είναι κλειστό).',
    failed: 'Η αποθήκευση δεν δούλεψε σε αυτόν τον browser. Δοκίμασε Chrome, Edge ή Safari σε υπολογιστή.', webm: 'Αυτός ο browser δεν γράφει MP4, οπότε το αρχείο είναι WebM.',
    plays: 'παίζει {n}×' }
};
let lang = 'en';
try { lang = localStorage.getItem('roarloop.lang') || ((navigator.language || '').toLowerCase().startsWith('el') ? 'el' : 'en'); } catch (e) {}
const t = (k, v) => { let s = (T[lang] && T[lang][k]) || T.en[k] || k; if (v) for (const n in v) s = s.replace('{' + n + '}', v[n]); return s; };

/* ---------- scenes ---------- */
const SCENES = [
  ['liquid', 'Liquid', 'Υγρό'], ['breathe', 'Breathe', 'Ανάσα'], ['infinite', 'Infinite', 'Άπειρο'], ['kaleido', 'Kaleido', 'Καλειδο'],
  ['tunnel', 'Tunnel', 'Τούνελ'], ['ripple', 'Ripple', 'Κύμα'], ['prism', 'Prism', 'Πρίσμα'], ['slices', 'Slices', 'Λωρίδες'],
  ['tiles', 'Tiles', 'Πλακάκια'], ['dots', 'Dots', 'Κουκκίδες'], ['aurora', 'Aurora', 'Σέλας'], ['halo', 'Halo', 'Άλως']
];

const HEAD = `precision highp float;
uniform sampler2D uTex; uniform vec2 uRes; uniform float uImgA, uPh, uAmt; uniform vec3 uPal[5];
varying vec2 vUv;
const float TAU = 6.28318530718;
float lum(vec3 c){ return dot(c, vec3(.299,.587,.114)); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float hash1(float n){ return fract(sin(n)*43758.5453123); }
float hash3(vec3 p){ p=fract(p*.3183099+vec3(.1,.2,.3)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x), mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x), f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x), mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x), f.y), f.z); }
float fbm(vec3 p){ float a=.5, s=0.; for(int i=0;i<3;i++){ s+=a*vnoise(p); p=p*2.02+vec3(13.1,7.7,3.3); a*=.5; } return s/.875; }
/* Noise that comes back to where it started: two takes of the same field, one a whole loop behind, crossfaded. */
float lnoise(vec2 p, float seed){ const float Z=1.5; float z=uPh*Z+seed;
  float n=mix(fbm(vec3(p,z)), fbm(vec3(p,z-Z)), uPh);
  return (n-.5)/sqrt(uPh*uPh+(1.-uPh)*(1.-uPh))+.5; }
vec2 mir(vec2 u){ return 1.-abs(mod(u,2.)-1.); }
vec2 cov(vec2 uv){ float ca=uRes.x/uRes.y; vec2 s=vec2(1.); if(ca>uImgA) s.y=uImgA/ca; else s.x=ca/uImgA; return (uv-.5)*s+.5; }
vec3 img(vec2 uv){ return texture2D(uTex, mir(cov(uv))).rgb; }
vec3 imgSq(vec2 u){ vec2 s = uImgA>1. ? vec2(1./uImgA,1.) : vec2(1.,uImgA); return texture2D(uTex, mir((u-.5)*s+.5)).rgb; }
vec3 pal(float x){ x=clamp(x,0.,1.); vec3 c=mix(uPal[0],uPal[1],smoothstep(0.,.25,x));
  c=mix(c,uPal[2],smoothstep(.25,.5,x)); c=mix(c,uPal[3],smoothstep(.5,.75,x)); return mix(c,uPal[4],smoothstep(.75,1.,x)); }
vec3 scene(vec2 uv, vec2 p, float ca, float th){ vec3 col;
`;
const TAIL = `
  return col; }
void main(){ float ca=uRes.x/uRes.y; vec2 p=(vUv-.5)*vec2(ca,1.);
  gl_FragColor=vec4(clamp(scene(vUv,p,ca,uPh*TAU),0.,1.),1.); }`;

const BODY = {
  liquid: `
  vec2 q=p*2.1;
  vec2 w=vec2(lnoise(q,0.),lnoise(q+vec2(5.2,1.3),9.))-.5;
  vec2 w2=vec2(lnoise(q*1.8+w*2.,21.),lnoise(q*1.8+w*2.+3.1,33.))-.5;
  vec2 d=(w*.75+w2*.45)*uAmt*.26;
  col=img(uv+d/vec2(ca,1.));`,
  breathe: `
  vec2 dir=vec2(cos(th),sin(th))/vec2(ca,1.);
  vec2 u=(uv-.5)*(1.-.07*uAmt-.02*uAmt*sin(th))+.5;
  vec2 e=vec2(.012/ca,.012);
  float h=(lum(img(u))*2.+lum(img(u+vec2(e.x,0.)))+lum(img(u-vec2(e.x,0.)))+lum(img(u+vec2(0.,e.y)))+lum(img(u-vec2(0.,e.y)))
    +lum(img(u+e*2.))+lum(img(u-e*2.))+lum(img(u+vec2(e.x,-e.y)*2.))+lum(img(u-vec2(e.x,-e.y)*2.)))/10.;
  col=img(u+dir*(h-.5)*uAmt*.045);
  col*=1.+.05*uAmt*sin(th+uv.y*3.);`,
  infinite: `
  const float S=2.4; float rho=(uAmt-.35)*1.3;
  vec2 box=vec2(ca,1.)*.5;
  vec2 z=rot(-rho*uPh)*p*exp(-uPh*log(S));
  for(int i=0;i<3;i++){ if(max(abs(z.x)/box.x,abs(z.y)/box.y)>=1.) z=rot(-rho)*z/S; }
  for(int i=0;i<10;i++){ vec2 zz=rot(rho)*z*S; if(max(abs(zz.x)/box.x,abs(zz.y)/box.y)<1.) z=zz; }
  float b=max(abs(z.x)/box.x,abs(z.y)/box.y);
  vec2 zi=rot(rho)*z*S; float bi=max(abs(zi.x)/box.x,abs(zi.y)/box.y);
  col=img(z/(2.*box)+.5);
  col*=mix(.5,1.,smoothstep(1.,1.4,bi));
  col*=mix(.8,1.,smoothstep(1.,.985,b));`,
  kaleido: `
  float n=floor(mix(3.,8.,uAmt))*2.; float seg=TAU/n;
  float a=atan(p.y,p.x); float r=length(p);
  a=abs(mod(a+uPh*seg,seg)-seg*.5);
  vec2 s=r*vec2(cos(a),sin(a))*(1.5+.3*sin(th));
  col=imgSq(s+.5+.22*vec2(cos(th),sin(th)));
  col*=1.-.35*smoothstep(.2,.9,r);`,
  tunnel: `
  float r=length(p)+1e-4; float a=atan(p.y,p.x);
  vec2 tc=vec2(a/3.14159265*2.+uAmt*.5*sin(th+.6/r), .32/r+uPh*2.);
  col=texture2D(uTex,mir(tc)).rgb;
  col*=smoothstep(.0,.2,r);
  col+=pal(.8)*.18*uAmt*smoothstep(.25,0.,r);`,
  ripple: `
  float r=length(p); float w=sin(r*42.-th*3.);
  float fall=exp(-r*1.6);
  vec2 d=normalize(p+1e-5)*w*uAmt*.03*fall;
  col=img(uv+d/vec2(ca,1.));
  col+=w*uAmt*.09*fall;`,
  prism: `
  vec2 w=(vec2(lnoise(p*1.6,0.),lnoise(p*1.6+4.,7.))-.5)*uAmt*.09;
  float k=uAmt*.022;
  vec2 o1=vec2(cos(th),sin(th))*k, o2=vec2(cos(th+2.094),sin(th+2.094))*k, o3=vec2(cos(th+4.189),sin(th+4.189))*k;
  vec2 b=uv+w/vec2(ca,1.);
  col=vec3(img(b+o1).r,img(b+o2).g,img(b+o3).b);
  col+=.25*uAmt*vec3(img(b-o1*3.).r,img(b-o2*3.).g,img(b-o3*3.).b)*smoothstep(.5,1.,lum(img(b)));`,
  slices: `
  float nb=22.; float id=floor(uv.y*nb);
  float h=hash1(id*12.9898+1.), h2=hash1(id*78.233+2.);
  float k=floor(h2*3.)+1.;
  float dx=sin(th*k+h*TAU)*uAmt*.2*step(.3,h);
  col=vec3(img(uv+vec2(dx*1.12,0.)).r,img(uv+vec2(dx,0.)).g,img(uv+vec2(dx*.88,0.)).b);
  col*=.94+.06*step(.5,fract(uv.y*nb*.5));`,
  tiles: `
  float n=4.; vec2 g=p*n+.5*vec2(mod(floor(ca*n+.5),2.),0.); vec2 id=floor(g); vec2 f=fract(g)-.5;
  float h=hash1(id.x*37.+id.y*91.3+5.);
  float zoom=1.-.55*uAmt*(.5+.5*sin(th*(1.+floor(h*2.))+h*TAU));
  vec2 P=(id+.5+f*zoom-.5*vec2(mod(floor(ca*n+.5),2.),0.))/n;
  col=img(P/vec2(ca,1.)+.5);
  float e=max(abs(f.x),abs(f.y));
  col*=smoothstep(.5,.475,e);`,
  dots: `
  float n=mix(34.,58.,uAmt); vec2 g=p*n; vec2 id=floor(g)+.5; vec2 f=g-id;
  vec3 c=img(id/n/vec2(ca,1.)+.5); float l=lum(c);
  float wave=.5+.5*sin(th*2.-length(id/n)*13.);
  float rad=.52*sqrt(l+.03)*mix(1.,.5+.5*wave,.35+.65*uAmt);
  float m=smoothstep(rad,rad-.09,length(f));
  col=mix(uPal[0]*.12,c*1.2,m);`,
  aurora: `
  vec2 q=p*1.25;
  vec2 w=vec2(lnoise(q,3.),lnoise(q+7.,5.))-.5;
  float f=lnoise(q+w*2.2,11.);
  float g=lnoise(q*2.3-w*1.5,17.);
  float x=.5+.5*sin(f*TAU*(.8+uAmt*1.2)+g*2.);
  col=pal(x);
  col*=.75+.5*g;
  col*=1.-.4*dot(p,p);
  col+=(hash3(vec3(uv*uRes,1.))-.5)*.03;`,
  halo: `
  float r=length(p);
  vec2 w=vec2(lnoise(p*1.2,3.),lnoise(p*1.2+7.,5.))-.5;
  float f=lnoise(p*1.3+w*2.,11.);
  vec3 bg=pal(.5+.5*sin(f*TAU*1.4))*.42*(1.-.5*r);
  float R=.27*(1.+.035*uAmt*sin(th*2.));
  float rings=.5+.5*sin((r-R)*70.-th*3.);
  bg+=pal(.85)*rings*rings*exp(-(r-R)*5.)*.5*uAmt*step(R,r);
  vec2 d=(vec2(lnoise(p*3.,40.),lnoise(p*3.+2.,50.))-.5)*uAmt*.03;
  vec3 pic=imgSq((p+d)/(2.*R)+.5);
  float px=1.5/uRes.y;
  float m=smoothstep(R+px,R-px,r);
  float rim=smoothstep(.012,0.,abs(r-R-.012));
  col=mix(bg,pic,m)+pal(.95)*rim*.9;`
};

/* ---------- state ---------- */
const state = { scene: 'liquid', amt: .6, len: 6, fmt: 'orig', q: 1080, rep: 4, playing: true, imgA: .8, demo: true };
const FMTS = { orig: 0, '1:1': 1, '4:5': .8, '9:16': .5625, '16:9': 16 / 9 };
let phase = 0, lastNow = 0, busy = false, cancelled = false, lastUrl = '';

/* ---------- gl ---------- */
const cv = $('#view');
const gl = cv.getContext('webgl', { antialias: false, alpha: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
const progs = {};
let pal = [[.1, .1, .12], [.3, .3, .35], [.5, .5, .55], [.75, .75, .8], [1, 1, 1]];

function compile(type, src) {
  const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
  return s;
}
function program(id) {
  if (progs[id]) return progs[id];
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl.VERTEX_SHADER, 'attribute vec2 a; varying vec2 vUv; void main(){ vUv=a*.5+.5; gl_Position=vec4(a,0.,1.); }'));
  gl.attachShader(p, compile(gl.FRAGMENT_SHADER, HEAD + BODY[id] + TAIL));
  gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
  const u = {}; for (const n of ['uTex', 'uRes', 'uImgA', 'uPh', 'uAmt', 'uPal[0]']) u[n] = gl.getUniformLocation(p, n);
  return (progs[id] = { p, u });
}
function initGl() {
  const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
}
function draw(ph, id, amt) {
  const { p, u } = program(id || state.scene);
  gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(p);
  gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uRes, cv.width, cv.height); gl.uniform1f(u.uImgA, state.imgA);
  gl.uniform1f(u.uPh, ph); gl.uniform1f(u.uAmt, amt == null ? state.amt : amt);
  gl.uniform3fv(u['uPal[0]'], new Float32Array(pal.flat()));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

/* ---------- the picture ---------- */
function setPicture(src, w, h) {
  const max = Math.min(2048, gl.getParameter(gl.MAX_TEXTURE_SIZE)), k = Math.min(1, max / Math.max(w, h));
  const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
  c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c);
  state.imgA = c.width / c.height;
  pal = palette(c);
  layout(); thumbs();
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
    state.demo = false; $('#hint').hidden = true;
    setPicture(src, w, h); say('');
  } catch (e) { say(t('badfile'), true); }
}
/* What the stage shows before any picture: a small poster drawn here, so nothing has to be fetched. */
function demoPicture() {
  const c = document.createElement('canvas'); c.width = 960; c.height = 1200; const x = c.getContext('2d');
  let g = x.createLinearGradient(0, 0, 0, 1200);
  g.addColorStop(0, '#1b1140'); g.addColorStop(.45, '#c2305a'); g.addColorStop(.72, '#ff9a3d'); g.addColorStop(1, '#ffe08a');
  x.fillStyle = g; x.fillRect(0, 0, 960, 1200);
  g = x.createRadialGradient(480, 640, 20, 480, 640, 300); g.addColorStop(0, '#fff6d0'); g.addColorStop(.55, '#ffc24a'); g.addColorStop(1, 'rgba(255,150,60,0)');
  x.fillStyle = g; x.beginPath(); x.arc(480, 640, 300, 0, 7); x.fill();
  x.fillStyle = '#fff3c4'; x.beginPath(); x.arc(480, 640, 150, 0, 7); x.fill();
  const hills = [['#5a1f5c', 820, 70], ['#34133f', 900, 55], ['#150a20', 990, 40]];
  hills.forEach(([col, y, a], i) => {
    x.fillStyle = col; x.beginPath(); x.moveTo(0, 1200);
    for (let px = 0; px <= 960; px += 12) x.lineTo(px, y + Math.sin(px / 150 + i * 2.1) * a + Math.sin(px / 47 + i) * a * .25);
    x.lineTo(960, 1200); x.fill();
  });
  x.fillStyle = 'rgba(255,255,255,.85)';
  for (let i = 0; i < 70; i++) { const r = hash(i) * 1.8 + .4; x.beginPath(); x.arc(hash(i + 100) * 960, hash(i + 200) * 420, r, 0, 7); x.fill(); }
  setPicture(c, c.width, c.height);
}
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

/* ---------- layout ---------- */
const aspect = () => FMTS[state.fmt] || state.imgA;
function layout() {
  if (busy) return;
  const fr = $('#frame'), a = aspect(), W = fr.clientWidth, H = fr.clientHeight;
  if (!W || !H) return;
  let w = W, h = W / a; if (h > H) { h = H; w = H * a; }
  w = Math.max(2, Math.floor(w)); h = Math.max(2, Math.floor(h));
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  const dpr = Math.min(2, window.devicePixelRatio || 1), k = Math.min(1, 1440 / (Math.max(w, h) * dpr));
  cv.width = Math.round(w * dpr * k); cv.height = Math.round(h * dpr * k);
  draw(phase); note();
}
function outSize() {
  const a = aspect(), q = state.q; let w, h;
  if (a >= 1) { h = q; w = q * a; } else { w = q; h = q / a; }
  return [Math.round(w / 2) * 2, Math.round(h / 2) * 2];
}
function note() {
  const [w, h] = outSize(), s = state.len * state.rep;
  $('#outNote').textContent = w + ' × ' + h + ' · 30 fps · ' + s + ' s (' + t('plays', { n: state.rep }) + ')';
}
/* One small still per scene, drawn with the picture itself. One scene per frame, so the page never stalls. */
let thumbRun = 0;
function thumbs() {
  const run = ++thumbRun; let i = 0;
  const step = () => {
    if (run !== thumbRun) return;
    if (busy) { requestAnimationFrame(step); return; }
    const [id] = SCENES[i], w = cv.width, h = cv.height;
    cv.width = cv.height = 132;
    try { draw(.3, id, .7); const b = document.querySelector('.sc[data-id="' + id + '"]'); if (b) b.style.backgroundImage = 'url(' + cv.toDataURL('image/jpeg', .72) + ')'; } catch (e) {}
    cv.width = w; cv.height = h; draw(phase);
    if (++i < SCENES.length) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- the loop on screen ---------- */
function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(.1, (now - lastNow) / 1000 || 0); lastNow = now;
  if (busy) return;
  if (state.playing) { phase = (phase + dt / state.len) % 1; draw(phase); showTime(); }
}
function showTime() {
  $('#fill').style.width = (phase * 100).toFixed(2) + '%';
  $('#time').textContent = (phase * state.len).toFixed(1) + ' / ' + state.len.toFixed(1) + ' s';
  $('#track').setAttribute('aria-valuenow', Math.round(phase * 100));
}
function setPlaying(on) { state.playing = on; $('#icoPause').hidden = !on; $('#icoPlay').hidden = on; }

/* ---------- saving ---------- */
function say(s, err) { const el = $('#status'); el.textContent = s; el.classList.toggle('err', !!err); }
function progress(v) { $('#prog').hidden = v == null; if (v != null) $('#progFill').style.width = (v * 100).toFixed(1) + '%'; }
const sleep = ms => new Promise(r => setTimeout(r, ms));
function fileName(ext) { return 'roarloop-' + state.scene + '-' + state.len + 's.' + ext; }
function deliver(blob, ext) {
  if (lastUrl) URL.revokeObjectURL(lastUrl);
  lastUrl = URL.createObjectURL(blob);
  const a = $('#again'); a.href = lastUrl; a.download = fileName(ext); a.hidden = false; a.click();
  say(t('done', { f: a.download }) + (ext === 'webm' ? ' ' + t('webm') : ''));
}
async function pickCodec(w, h, fps, bitrate) {
  if (!('VideoEncoder' in window) || !window.Mp4Muxer) return null;
  const list = [['avc1.640033', 'avc'], ['avc1.64002a', 'avc'], ['avc1.4d002a', 'avc'], ['avc1.42002a', 'avc'], ['vp09.00.40.08', 'vp9']];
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
  const fps = 30, n = Math.round(state.len * fps), total = n * state.rep, [w, h] = outSize();
  const bitrate = Math.round(w * h * fps * .17);
  const btn = $('#export'), keepW = cv.width, keepH = cv.height;
  busy = true; cancelled = false; btn.textContent = t('cancel'); $('#again').hidden = true; progress(0);
  let ok = false;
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
    if (out && !cancelled) { deliver(out.blob, 'mp4'); ok = true; }
    else if (!cancelled) ok = await saveRecorded(fps, total);
    if (cancelled) say(t('cancelled'));
  } catch (e) { console.error(e); say(t('failed'), true); }
  cv.width = keepW; cv.height = keepH; busy = false;
  btn.textContent = t('export'); progress(null);
  draw(phase);
  return ok;
}
/* Frame by frame: each frame is drawn at its exact place in the loop and handed to the encoder. */
async function saveFrames(pick, w, h, fps, n, total) {
  const M = window.Mp4Muxer;
  const muxer = new M.Muxer({ target: new M.ArrayBufferTarget(), video: { codec: pick.mux, width: w, height: h, frameRate: fps }, fastStart: 'in-memory' });
  let fail = null, frames = 0;
  const q = pick.mode === 'quantizer' ? (pick.mux === 'avc' ? { avc: { quantizer: 21 } } : { vp9: { quantizer: 26 } }) : {};
  const enc = new VideoEncoder({ output: (chunk, meta) => { frames++; muxer.addVideoChunk(chunk, meta); }, error: e => { fail = e; } });
  enc.configure(pick.cfg);
  for (let i = 0; i < total && !cancelled && !fail; i++) {
    draw((i % n) / n);
    const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / fps), duration: Math.round(1e6 / fps) });
    enc.encode(f, Object.assign({ keyFrame: i % n === 0 }, q)); f.close();
    while (enc.encodeQueueSize > 4 && !fail) await sleep(2);
    if (i % 6 === 0) { progress(i / total); say(t('working', { a: i + 1, b: total })); await sleep(0); }
  }
  if (fail) { try { enc.close(); } catch (e) {} throw fail; }
  if (cancelled) { try { enc.close(); } catch (e) {} return null; }
  await enc.flush(); enc.close(); if (fail) throw fail;
  muxer.finalize();
  return { blob: new Blob([muxer.target.buffer], { type: 'video/mp4' }), frames };
}
/* For a browser with no encoder of its own: record the canvas while it plays. */
async function saveRecorded(fps, total) {
  if (!window.MediaRecorder || !cv.captureStream) throw new Error('no recorder');
  const type = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
  if (!type) throw new Error('no type');
  const stream = cv.captureStream(fps), rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 12e6 }), parts = [];
  rec.ondataavailable = e => { if (e.data.size) parts.push(e.data); };
  const stopped = new Promise(r => { rec.onstop = r; });
  const secs = total / fps, t0 = performance.now(); draw(0); rec.start();
  await new Promise(done => {
    const f = () => {
      const s = (performance.now() - t0) / 1000;
      if (s >= secs || cancelled) return done();
      draw((s / state.len) % 1); progress(s / secs); say(t('recording', { a: Math.ceil(secs - s) }));
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  });
  rec.stop(); await stopped; stream.getTracks().forEach(tr => tr.stop());
  if (cancelled) return false;
  deliver(new Blob(parts, { type }), type.startsWith('video/mp4') ? 'mp4' : 'webm');
  return true;
}

/* ---------- controls ---------- */
function seg(el, items, key, after) {
  el.textContent = '';
  for (const [val, label] of items) {
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.textContent = label;
    b.setAttribute('aria-checked', String(state[key] === val));
    b.onclick = () => { state[key] = val; for (const o of el.children) o.setAttribute('aria-checked', String(o === b)); after && after(); };
    el.appendChild(b);
  }
}
function buildScenes() {
  const box = $('#scenes'); const old = {};
  for (const b of box.children) old[b.dataset.id] = b.style.backgroundImage;
  box.textContent = '';
  for (const [id, en, el] of SCENES) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'sc'; b.dataset.id = id;
    b.setAttribute('aria-pressed', String(state.scene === id));
    if (old[id]) b.style.backgroundImage = old[id];
    const s = document.createElement('span'); s.textContent = lang === 'el' ? el : en; b.appendChild(s);
    b.onclick = () => { state.scene = id; for (const o of box.children) o.setAttribute('aria-pressed', String(o === b)); if (!busy) draw(phase); };
    box.appendChild(b);
  }
}
function texts() {
  document.documentElement.lang = lang;
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = t(el.dataset.t);
  $('#lang').textContent = lang === 'el' ? 'EN' : 'EL';
  if (busy) $('#export').textContent = t('cancel');
  buildScenes();
  seg($('#len'), [2, 4, 6, 8, 12].map(v => [v, v + ' s']), 'len', () => { showTime(); note(); });
  seg($('#fmt'), [['orig', t('original')], ['1:1', '1:1'], ['4:5', '4:5'], ['9:16', '9:16'], ['16:9', '16:9']], 'fmt', () => { layout(); });
  seg($('#q'), [[720, '720p'], [1080, '1080p']], 'q', note);
  seg($('#rep'), [[1, '1×'], [2, '2×'], [4, '4×'], [8, '8×']], 'rep', note);
  note(); showTime();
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
  $('#amt').oninput = e => { state.amt = e.target.value / 100; $('#amtOut').textContent = e.target.value; if (!busy && !state.playing) draw(phase); };
  $('#play').onclick = () => setPlaying(!state.playing);
  $('#export').onclick = save;

  const track = $('#track');
  const seek = e => { const r = track.getBoundingClientRect(); phase = Math.min(.9999, Math.max(0, (e.clientX - r.left) / r.width)); if (!busy) draw(phase); showTime(); };
  track.onpointerdown = e => { track.setPointerCapture(e.pointerId); setPlaying(false); seek(e); track.onpointermove = seek; };
  track.onpointerup = track.onpointercancel = () => { track.onpointermove = null; };
  track.onkeydown = e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    e.preventDefault(); setPlaying(false); phase = (phase + d / (state.len * 30) + 1) % 1; if (!busy) draw(phase); showTime();
  };
  window.addEventListener('keydown', e => {
    if (e.code !== 'Space' || /^(INPUT|BUTTON|A)$/.test(e.target.tagName)) return;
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
