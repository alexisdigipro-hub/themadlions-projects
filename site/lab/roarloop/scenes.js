/* RoarLoop's effects. Each one is the body of a fragment shader that fills `col`.
   THE RULE: an effect is driven by one number, the phase uPh (0 to 1; th = uPh * TAU), and may only move on whole turns
   of it: sin/cos of th times a whole number, lnoise() (two takes of a field, crossfaded), or floor(uPh * whole number)
   for steps. Then the last frame meets the first. Check a new effect by saving it and comparing the last frame with
   the first.
   What a body can use: uv (0..1), p (centred on the Centre, y from -.5 to .5), CA (width / height), SC (the Scale
   slider as a factor, .5 to 2), uScale (0..1), uAmt (Strength 0..1), uAng (Angle, radians), uSeed (Variation),
   img(uv), imgP(p), lum, rot, mir, ss (a smoothstep that also takes its edges the other way round), h21, h22, hash1,
   lnoise(p, seed), flow(p, travel, seed), voro(p, travel) (packed cells; sets vR, vId, vE), gloss(p, normal, dark, th) (dark polished glass that mirrors the picture), chromeE(p, normal, th) (polished chrome), sty(number, p) (ten quick looks of the picture), imgS(uv, slide), blurP(p, radius), edgeP(p, step), bayer(cell), pal(0..1) (five colours of the picture, dark to bright), glyph, ht. */
(() => {
'use strict';

const CATS = [
  ['flow', 'Flow', 'Ροή'], ['shine', 'Shine', 'Γυαλάδα'], ['vj', 'VJ', 'VJ'], ['depth', 'Depth', 'Βάθος'], ['mirror', 'Mirror', 'Καθρέφτες'], ['glitch', 'Glitch', 'Glitch'],
  ['print', 'Print', 'Τύπωμα'], ['light', 'Light', 'Φως'], ['colour', 'Colour', 'Χρώμα'],
  ['club', 'Club', 'Club'], ['shape', 'Shapes', 'Σχήματα'], ['nature', 'Elements', 'Στοιχεία'], ['space', 'Space', 'Διάστημα'], ['tech', 'Tech', 'Tech'], ['art', 'Art', 'Τέχνη'],
  ['lens', 'Lens', 'Φακός'], ['retro', 'Retro', 'Retro'], ['organic', 'Organic', 'Οργανικά'], ['solid', '3D', '3D'], ['op', 'Pattern', 'Μοτίβα'], ['beam', 'Stage light', 'Φώτα σκηνής'], ['warp', 'Warp', 'Παραμόρφωση'], ['motion', 'Motion', 'Κίνηση']
];
/* id, English, Greek, category */
const SCENES = [
  ['liquid', 'Liquid', 'Υγρό', 'flow'], ['breathe', 'Breathe', 'Ανάσα', 'flow'], ['ripple', 'Ripple', 'Κύμα', 'flow'], ['swirl', 'Swirl', 'Δίνη', 'flow'],
  ['wave', 'Flag', 'Σημαία', 'flow'], ['melt', 'Melt', 'Λιώσιμο', 'flow'], ['drift', 'Drift', 'Πλάνο', 'flow'], ['chrome', 'Chrome', 'Χρώμιο', 'flow'],
  ['infinite', 'Infinite', 'Άπειρο', 'depth'], ['tunnel', 'Tunnel', 'Τούνελ', 'depth'], ['zoomblur', 'Burst', 'Έκρηξη', 'depth'], ['sphere', 'Globe', 'Σφαίρα', 'depth'],
  ['cube', 'Cube', 'Κύβος', 'depth'], ['tilt', 'Card', 'Κάρτα', 'depth'], ['fold', 'Folds', 'Πτυχές', 'depth'], ['echo', 'Echo', 'Ηχώ', 'depth'],
  ['kaleido', 'Kaleido', 'Καλειδο', 'mirror'], ['mirror', 'Mirror', 'Καθρέφτης', 'mirror'], ['hex', 'Hive', 'Κυψέλη', 'mirror'], ['polar', 'Planet', 'Πλανήτης', 'mirror'],
  ['fractal', 'Fractal', 'Φράκταλ', 'mirror'], ['tiles', 'Tiles', 'Πλακάκια', 'mirror'],
  ['slices', 'Slices', 'Λωρίδες', 'glitch'], ['prism', 'Prism', 'Πρίσμα', 'glitch'], ['glitch', 'Glitch', 'Glitch', 'glitch'], ['mosh', 'Datamosh', 'Datamosh', 'glitch'],
  ['pixelsort', 'Pixel sort', 'Pixel sort', 'glitch'], ['vhs', 'VHS', 'VHS', 'glitch'], ['crt', 'CRT', 'CRT', 'glitch'], ['pixel', 'Pixels', 'Pixels', 'glitch'],
  ['ascii', 'ASCII', 'ASCII', 'glitch'],
  ['dots', 'Dots', 'Κουκκίδες', 'print'], ['lines', 'Engraving', 'Χαρακτικό', 'print'], ['cmyk', 'CMYK', 'CMYK', 'print'], ['poster', 'Poster', 'Αφίσα', 'print'],
  ['riso', 'Riso', 'Riso', 'print'], ['neon', 'Neon', 'Νέον', 'print'], ['glass', 'Stained glass', 'Βιτρό', 'print'],
  ['halo', 'Halo', 'Άλως', 'light'], ['leak', 'Light leak', 'Διαρροή', 'light'], ['rays', 'Rays', 'Ακτίνες', 'light'], ['bokeh', 'Bokeh', 'Bokeh', 'light'],
  ['sparkle', 'Sparkle', 'Λάμψεις', 'light'], ['caustics', 'Water', 'Νερό', 'light'], ['film', 'Old film', 'Φιλμ', 'light'],
  ['aurora', 'Aurora', 'Σέλας', 'colour'], ['plasma', 'Plasma', 'Πλάσμα', 'colour'], ['lava', 'Lava', 'Λάβα', 'colour'], ['contour', 'Contours', 'Ισοϋψείς', 'colour'],
  ['mesh', 'Gradient', 'Ντεγκραντέ', 'colour'], ['bars', 'Bars', 'Μπάρες', 'colour'],
  ['wiretunnel', 'Wire tunnel', 'Σύρμα', 'club'], ['gridfloor', 'Retro grid', 'Retro πλέγμα', 'club'], ['rings', 'Rings', 'Δαχτυλίδια', 'club'], ['lasers', 'Lasers', 'Laser', 'club'],
  ['strobe', 'Strobe', 'Strobe', 'club'], ['scanbeam', 'Scanner', 'Σαρωτής', 'club'], ['warp', 'Warp', 'Warp', 'club'], ['ledwall', 'LED wall', 'Τοίχος LED', 'club'],
  ['spectrum', 'Spectrum', 'Φάσμα', 'club'], ['mirrorball', 'Mirror ball', 'Ντισκομπάλα', 'club'], ['blinds', 'Blinds', 'Περσίδες', 'club'], ['checker', 'Checker', 'Σκακιέρα', 'club'],
  ['circles', 'Circles', 'Κύκλοι', 'shape'], ['triangles', 'Low poly', 'Τρίγωνα', 'shape'], ['stripes', 'Stripes', 'Ρίγες', 'shape'], ['split', 'Split', 'Σπάσιμο', 'shape'],
  ['onion', 'Onion', 'Κρεμμύδι', 'shape'], ['spiral', 'Spiral', 'Σπείρα', 'shape'], ['frames', 'Frames', 'Κάδρα', 'shape'], ['hexpixel', 'Hexagons', 'Εξάγωνα', 'shape'],
  ['scatter', 'Scatter', 'Σκόρπισμα', 'shape'], ['pizza', 'Wedges', 'Φέτες', 'shape'],
  ['fire', 'Fire', 'Φωτιά', 'nature'], ['smoke', 'Smoke', 'Καπνός', 'nature'], ['rain', 'Rain', 'Βροχή', 'nature'], ['snow', 'Snow', 'Χιόνι', 'nature'],
  ['underwater', 'Underwater', 'Βυθός', 'nature'], ['fog', 'Fog', 'Ομίχλη', 'nature'], ['lightning', 'Lightning', 'Κεραυνός', 'nature'], ['embers', 'Embers', 'Σπίθες', 'nature'],
  ['frost', 'Frost', 'Πάγος', 'nature'],
  ['stars', 'Stars', 'Αστέρια', 'space'], ['dissolve', 'Dissolve', 'Σκόνη', 'space'], ['galaxy', 'Galaxy', 'Γαλαξίας', 'space'], ['blackhole', 'Black hole', 'Μαύρη τρύπα', 'space'],
  ['trails', 'Trails', 'Ουρές', 'space'],
  ['hud', 'HUD', 'HUD', 'tech'], ['circuit', 'Circuit', 'Κύκλωμα', 'tech'], ['truchet', 'Maze', 'Λαβύρινθος', 'tech'], ['hologram', 'Hologram', 'Ολόγραμμα', 'tech'],
  ['thermal', 'Thermal', 'Θερμική', 'tech'], ['nightvision', 'Night vision', 'Νυχτερινή', 'tech'], ['matrix', 'Code rain', 'Βροχή κώδικα', 'tech'], ['datalines', 'Data lines', 'Γραμμές data', 'tech'],
  ['ridges', 'Ridges', 'Κορυφές', 'tech'], ['radar', 'Radar', 'Radar', 'tech'],
  ['watercolor', 'Watercolour', 'Ακουαρέλα', 'art'], ['shatter', 'Shatter', 'Θραύσματα', 'art'], ['fisheye', 'Bulge', 'Φακός', 'art'], ['double', 'Double exposure', 'Διπλή έκθεση', 'art'],
  ['emboss', 'Relief', 'Ανάγλυφο', 'art'],
  ['tiltshift', 'Tilt shift', 'Tilt shift', 'lens'], ['rack', 'Rack focus', 'Εστίαση', 'lens'], ['anamorphic', 'Anamorphic', 'Αναμορφικό', 'lens'], ['flare', 'Lens flare', 'Flare', 'lens'],
  ['halation', 'Halation', 'Άλως φιλμ', 'lens'], ['dreamy', 'Dream', 'Όνειρο', 'lens'], ['ghost', 'Double vision', 'Διπλή όραση', 'lens'], ['spinblur', 'Spin blur', 'Στροβίλισμα', 'lens'],
  ['obsidian', 'Obsidian', 'Οψιδιανός', 'shine'], ['crystal', 'Crystals', 'Κρύσταλλα', 'shine'], ['liquidglass', 'Liquid glass', 'Υγρό γυαλί', 'shine'], ['foil', 'Foil', 'Αλουμινόχαρτο', 'shine'],
  ['pearls', 'Black pearls', 'Μαύρα μαργαριτάρια', 'shine'], ['diamond', 'Diamond', 'Διαμάντι', 'shine'], ['blackwater', 'Black water', 'Μαύρο νερό', 'shine'], ['gem', 'Gem', 'Πετράδι', 'shine'],
  ['chromeliquid', 'Liquid chrome', 'Υγρό χρώμιο', 'shine'], ['blacksilk', 'Black silk', 'Μαύρο μετάξι', 'shine'], ['holo', 'Holographic', 'Ολογραφικό', 'shine'], ['inkmarble', 'Ink marble', 'Μελάνι σε νερό', 'shine'],
  ['chromemirror', 'Chrome mirror', 'Καθρέφτης χρωμίου', 'shine'], ['spikes', 'Spikes', 'Καρφιά', 'shine'], ['chromewaves', 'Chrome waves', 'Κύματα χρωμίου', 'shine'], ['prismburst', 'Prism burst', 'Έκρηξη πρίσματος', 'shine'],
  ['nebula', 'Nebula', 'Νεφέλωμα', 'space'], ['starshower', 'Star shower', 'Αστεράκια', 'space'], ['ocean', 'Night ocean', 'Νυχτερινή θάλασσα', 'space'],
  ['tracker', 'Tracker', 'Ανιχνευτής', 'vj'], ['ignite', 'Ignite', 'Ανάφλεξη', 'vj'], ['goo', 'Goo', 'Γλίτσα', 'vj'], ['styleslice', 'Style slices', 'Φέτες στυλ', 'vj'],
  ['glyphburst', 'Glyph burst', 'Σύμβολα', 'vj'], ['wireroom', 'Wire room', 'Δωμάτιο από σύρμα', 'vj'], ['windowtrail', 'Windows', 'Παράθυρα', 'vj'], ['panels', 'Panel corridor', 'Διάδρομος οθονών', 'vj'],
  ['plexus', 'Plexus', 'Plexus', 'vj'], ['videowall', 'Video wall', 'Τοίχος οθονών', 'vj'], ['hypno', 'Hypno lines', 'Ύπνωση', 'vj'], ['lumablobs', 'Luma blobs', 'Κηλίδες φωτός', 'vj'],
  ['whip', 'Whip pan', 'Whip pan', 'lens'], ['vertigo', 'Vertigo', 'Ίλιγγος', 'lens'], ['handheld', 'Handheld', 'Στο χέρι', 'lens'], ['burn', 'Film burn', 'Κάψιμο', 'lens'],
  ['gameboy', 'Pocket game', 'Παιχνιδομηχανή', 'retro'], ['eightbit', '8-bit', '8-bit', 'retro'], ['vector', 'Vector', 'Vector', 'retro'], ['dither', 'Dither', 'Dither', 'retro'],
  ['comic', 'Comic', 'Κόμικ', 'retro'], ['newsprint', 'Newsprint', 'Εφημερίδα', 'retro'], ['blueprint', 'Blueprint', 'Μπλε σχέδιο', 'retro'], ['chalk', 'Chalk', 'Κιμωλία', 'retro'],
  ['xerox', 'Photocopy', 'Φωτοτυπία', 'retro'], ['stitch', 'Cross stitch', 'Κέντημα', 'retro'], ['bricks', 'Toy bricks', 'Τουβλάκια', 'retro'], ['super8', 'Super 8', 'Super 8', 'retro'],
  ['marble', 'Marble', 'Μάρμαρο', 'organic'], ['oilslick', 'Oil slick', 'Πετρέλαιο', 'organic'], ['droplets', 'Droplets', 'Σταγόνες', 'organic'], ['inkbleed', 'Ink', 'Μελάνι', 'organic'],
  ['drips', 'Drips', 'Στάξιμο', 'organic'], ['bubbles', 'Bubbles', 'Φούσκες', 'organic'], ['tide', 'Tide', 'Παλίρροια', 'organic'], ['veins', 'Veins', 'Φλέβες', 'organic'],
  ['smear', 'Smear', 'Μουτζούρα', 'organic'], ['wind', 'Wind', 'Άνεμος', 'organic'], ['magma', 'Magma', 'Μάγμα', 'organic'], ['cells', 'Cells', 'Κύτταρα', 'organic'],
  ['cylinder', 'Cylinder', 'Κύλινδρος', 'solid'], ['flipcard', 'Flip', 'Γύρισμα', 'solid'], ['carousel', 'Carousel', 'Καρουζέλ', 'solid'], ['floor', 'Floor', 'Πάτωμα', 'solid'],
  ['corridor', 'Corridor', 'Διάδρομος', 'solid'], ['waveplane', 'Wave plane', 'Κυματιστό', 'solid'], ['doors', 'Doors', 'Πόρτες', 'solid'], ['iris', 'Iris', 'Ίριδα', 'solid'],
  ['zigzag', 'Map fold', 'Χάρτης', 'solid'], ['blocks', 'Blocks', 'Όγκοι', 'solid'], ['pagecurl', 'Page', 'Σελίδα', 'solid'], ['ribbon', 'Ribbon', 'Κορδέλα', 'solid'],
  ['moire', 'Moiré', 'Moiré', 'op'], ['zebra', 'Zebra', 'Ζέβρα', 'op'], ['sunburst', 'Sunburst', 'Ήλιος', 'op'], ['weave', 'Weave', 'Ύφανση', 'op'],
  ['hatch', 'Crosshatch', 'Διαγράμμιση', 'op'], ['stipple', 'Stipple', 'Στίξη', 'op'], ['bands', 'Bands', 'Ζώνες', 'op'], ['chevron', 'Chevron', 'Ζιγκ ζαγκ', 'op'],
  ['scales', 'Scales', 'Λέπια', 'op'], ['brick', 'Brickwork', 'Τούβλα', 'op'], ['argyle', 'Diamonds', 'Ρόμβοι', 'op'], ['pluses', 'Plus signs', 'Σταυροί', 'op'],
  ['target', 'Target', 'Στόχος', 'op'], ['circlelines', 'Circle lines', 'Ομόκεντρα', 'op'],
  ['spotlights', 'Spotlights', 'Προβολείς', 'beam'], ['flashlight', 'Torch', 'Φακός χεριού', 'beam'], ['gobo', 'Gobo', 'Gobo', 'beam'], ['uv', 'Blacklight', 'UV', 'beam'],
  ['neonsign', 'Neon sign', 'Επιγραφή νέον', 'beam'], ['windowlight', 'Window light', 'Φως παραθύρου', 'beam'], ['rainbow', 'Rainbow', 'Ουράνιο τόξο', 'beam'], ['curtains', 'Curtains', 'Κουρτίνες', 'beam'],
  ['fireworks', 'Fireworks', 'Πυροτεχνήματα', 'beam'], ['glitter', 'Glitter', 'Γκλίτερ', 'beam'], ['discolights', 'Disco lights', 'Φώτα ντίσκο', 'beam'], ['lightpaint', 'Light painting', 'Ζωγραφική με φως', 'beam'],
  ['twirl', 'Twirl', 'Στρίψιμο', 'warp'], ['pinch', 'Pinch', 'Τσίμπημα', 'warp'], ['stretch', 'Pixel stretch', 'Τέντωμα', 'warp'], ['slitscan', 'Slit scan', 'Slit scan', 'warp'],
  ['glassblocks', 'Glass blocks', 'Υαλότουβλα', 'warp'], ['frosted', 'Frosted glass', 'Αμμοβολή', 'warp'], ['fluted', 'Fluted glass', 'Ραβδωτό γυαλί', 'warp'], ['bend', 'Bend', 'Λύγισμα', 'warp'],
  ['zoomsteps', 'Zoom steps', 'Σκαλιά zoom', 'warp'], ['rollers', 'Rollers', 'Κύλινδροι', 'warp'], ['twiststrips', 'Twist', 'Στρίφωμα', 'warp'], ['flyeye', 'Fly eye', 'Μάτι μύγας', 'warp'],
  ['cellspin', 'Cell spin', 'Γύρισμα κελιών', 'warp'], ['quake', 'Quake', 'Σεισμός', 'warp'],
  ['scroll', 'Scroll', 'Κύλιση', 'motion'], ['spin', 'Spin', 'Περιστροφή', 'motion'], ['pendulum', 'Pendulum', 'Εκκρεμές', 'motion'], ['heartbeat', 'Heartbeat', 'Καρδιά', 'motion'],
  ['bounceball', 'Bounce', 'Μπάλα', 'motion'], ['zoomloop', 'Zoom in', 'Βουτιά', 'motion'], ['clockwipe', 'Clock wipe', 'Ρολόι', 'motion'], ['jumpcut', 'Jump cuts', 'Κοψίματα', 'motion'],
  ['stutter', 'Stutter', 'Τραύλισμα', 'motion'], ['filmroll', 'Film roll', 'Καρούλι', 'motion'], ['rowscroll', 'Rows', 'Σειρές', 'motion'], ['parallax', 'Parallax', 'Παράλλαξη', 'motion']
];

const HEAD = `precision highp float;
uniform sampler2D uTex; uniform vec2 uRes, uCen; uniform float uImgA, uPh, uAmt, uScale, uAng, uSeed, uFlip, uEdge, uMix, uBlend, uMask, uSoft; uniform vec4 uPic; uniform vec3 uPal[5];
varying vec2 vUv;
const float TAU = 6.28318530718;
float CA, SC;
float lum(vec3 c){ return dot(c, vec3(.299,.587,.114)); }
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
float ss(float a, float b, float x){ float t=clamp((x-a)/(b-a),0.,1.); return t*t*(3.-2.*t); }
float hash1(float n){ return fract(sin(n+uSeed*3.71)*43758.5453123); }
float h21(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7))+uSeed*17.3)*43758.5453); }
vec2 h22(vec2 q){ return vec2(h21(q), h21(q+31.7)); }
float hash3(vec3 q){ q=fract(q*.3183099+vec3(.1,.2,.3)); q*=17.; return fract(q.x*q.y*q.z*(q.x+q.y+q.z)); }
float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x), mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x), f.y),
             mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x), mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x), f.y), f.z); }
float fbm(vec3 q){ float a=.5, s=0.; for(int i=0;i<3;i++){ s+=a*vnoise(q); q=q*2.02+vec3(13.1,7.7,3.3); a*=.5; } return s/.875; }
float lnoise(vec2 q, float seed){ const float Z=1.5; float z=uPh*Z+seed+uSeed*7.;
  float n=mix(fbm(vec3(q,z)), fbm(vec3(q,z-Z)), uPh);
  return (n-.5)/sqrt(uPh*uPh+(1.-uPh)*(1.-uPh))+.5; }
/* The same trick for a field that travels: it moves by vel over the loop and still comes back to where it started. */
float flow(vec2 q, vec2 vel, float seed){ float z=seed+uSeed*7.;
  float n=mix(fbm(vec3(q-vel*uPh,z)), fbm(vec3(q-vel*(uPh-1.),z)), uPh);
  return (n-.5)/sqrt(uPh*uPh+(1.-uPh)*(1.-uPh))+.5; }
vec2 mir(vec2 u){ return uEdge>.5 ? fract(u) : 1.-abs(mod(u,2.)-1.); }
vec2 cov(vec2 uv){ vec2 s=vec2(1.); if(CA>uImgA) s.y=uImgA/CA; else s.x=CA/uImgA;
  vec2 q=rot(uPic.w)*((uv-.5)*vec2(CA,1.))/uPic.x; q/=vec2(CA,1.); q.x*=uFlip; return q*s+.5-uPic.yz; }
vec3 img(vec2 uv){ return texture2D(uTex, mir(cov(uv))).rgb; }
vec2 U(vec2 q){ return (q+uCen)/vec2(CA,1.)+.5; }
vec3 imgP(vec2 q){ return img(U(q)); }
/* the picture slid along itself: a slide of 2 brings it back, because it meets its own mirror at the edges */
vec3 imgS(vec2 uv, vec2 sh){ return texture2D(uTex, mir(cov(uv)+sh)).rgb; }
vec3 blurP(vec2 q, float r){ vec3 a=imgP(q);
  for(int i=0;i<8;i++){ float t=float(i)*.7854; a+=imgP(q+vec2(cos(t),sin(t))*r)+imgP(q+vec2(cos(t+.39),sin(t+.39))*r*.5); }
  return a/17.; }
float edgeP(vec2 q, float e){ return abs(lum(imgP(q+vec2(e,0.)))-lum(imgP(q-vec2(e,0.))))+abs(lum(imgP(q+vec2(0.,e)))-lum(imgP(q-vec2(0.,e)))); }
/* Packed cells whose points turn once a loop. Returns the distance to the nearest point and leaves the way to it (vR),
   the cell (vId) and the distance to the cell's wall (vE). */
vec2 vR, vId; float vE;
float voro(vec2 q, float mv){ vec2 i=floor(q), f=fract(q); float md=9., md2=9.; vR=vec2(0.); vId=vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 r=g+.5+mv*sin(uPh*TAU+TAU*h22(i+g))-f; float d=dot(r,r);
    if(d<md){ md2=md; md=d; vR=r; vId=i+g; } else if(d<md2) md2=d; }
  vE=sqrt(md2)-sqrt(md); return sqrt(md); }
/* Dark polished glass with normal n: it mirrors the picture, two lights turn round it once a loop, and the colours
   part a little at the reflections and the highlights. dark 0..1 is how black the glass is. */
vec3 gloss(vec2 q, vec3 n, float dark, float th){
  vec3 r=reflect(vec3(0.,0.,-1.),n); float fres=pow(1.-clamp(n.z,0.,1.),2.);
  vec3 env=vec3(imgP(q*.3+r.xy*.53).r,imgP(q*.3+r.xy*.55).g,imgP(q*.3+r.xy*.57).b);
  env=mix(env,vec3(lum(env)),dark*.85);
  vec3 L1=normalize(vec3(cos(th),sin(th),.9)), L2=normalize(vec3(-sin(th)*.8,cos(th)*.6,.7));
  vec3 sp=vec3(pow(max(dot(r,normalize(L1+vec3(.04,0.,0.))),0.),60.),pow(max(dot(r,L1),0.),60.),pow(max(dot(r,normalize(L1-vec3(.04,0.,0.))),0.),60.))*1.2
    +pow(max(dot(r,L2),0.),120.)*vec3(1.,.9,.8)*1.5;
  return pow(env,vec3(1.4))*mix(.95,.2,dark)*(.5+.9*fres)+sp*(.7+dark); }
/* Polished chrome with normal n: the picture mirrored in it, pushed towards silver with the hard bands of a studio. */
vec3 chromeE(vec2 q, vec3 n, float th){ vec3 r=reflect(vec3(0.,0.,-1.),n);
  vec3 e=vec3(imgP(q*.3+r.xy*.58).r,imgP(q*.3+r.xy*.6).g,imgP(q*.3+r.xy*.62).b); float l=lum(e);
  float v=ss(.12,.88,mix(l,.5+.5*sin(r.y*5.+r.x*2.5+1.+.6*sin(th)),.55));
  return mix(vec3(v),e*v/(l+.25)*1.25,.35)+pow(max(dot(r,normalize(vec3(cos(th),sin(th),.8))),0.),40.)*.9; }
float b2(vec2 a){ a=floor(a); return fract(a.x/2.+a.y*a.y*.75); }
float bayer(vec2 a){ return b2(.5*a)*.25+b2(a); }
vec3 pal(float x){ x=clamp(x,0.,1.); vec3 c=mix(uPal[0],uPal[1],smoothstep(0.,.25,x));
  c=mix(c,uPal[2],smoothstep(.25,.5,x)); c=mix(c,uPal[3],smoothstep(.5,.75,x)); return mix(c,uPal[4],smoothstep(.75,1.,x)); }
/* Ten quick looks of the picture, by number (0..9): cut-out, thermal, outlines, dots, blueprint, solarised, inked,
   three tones, negative, relief. For effects that deal a different look to every piece of the frame. */
vec3 sty(float k, vec2 q){ vec3 c=imgP(q); float l=lum(c);
  if(k<.5) return vec3(step(.5,l));
  if(k<1.5) return l<.33 ? mix(vec3(0.,0.,.3),vec3(.7,0.,.6),l*3.) : l<.66 ? mix(vec3(.7,0.,.6),vec3(1.,.5,0.),(l-.33)*3.) : mix(vec3(1.,.5,0.),vec3(1.,1.,.8),(l-.66)*3.);
  if(k<2.5) return vec3(ss(.05,.3,edgeP(q,.003)));
  if(k<3.5) return ss(0.,.1,.45*sqrt(l)-length(fract(q*60.)-.5))*c*1.4;
  if(k<4.5) return vec3(.05,.2,.5)+vec3(.8,.9,1.)*ss(.05,.25,edgeP(q,.003));
  if(k<5.5) return abs(sin(c*4.712389));
  if(k<6.5) return floor(c*4.+.5)/4.*(1.-ss(.08,.25,edgeP(q,.003)));
  if(k<7.5) return pal(l);
  if(k<8.5) return 1.-c;
  return vec3(.5+(lum(imgP(q+.004))-lum(imgP(q-.004)))*4.); }
float glyph(float n, vec2 q){ q=floor(q*vec2(4.,-4.)+2.5);
  if(clamp(q.x,0.,4.)==q.x && clamp(q.y,0.,4.)==q.y){ if(mod(floor(n/exp2(q.x+5.*q.y)),2.)>=1.) return 1.; } return 0.; }
float ht(vec2 q, float ang, float val, float n){ float r=.72*sqrt(max(val,0.)); return ss(r, r-.12, length(fract(rot(ang)*q*n)-.5)); }
vec3 scene(vec2 uv, vec2 p, float th){ vec3 col;
`;
const TAIL = `
  return col; }
/* What every effect shares: how much of it goes over what was there (Mix), how the two combine (Blend), and where (Mask). */
void main(){ CA=uRes.x/uRes.y; SC=exp2((uScale-.5)*2.); vec2 p=(vUv-.5)*vec2(CA,1.)-uCen;
  vec3 c=clamp(scene(vUv,p,uPh*TAU),0.,1.); vec3 b=img(vUv); vec3 o=c;
  if(uBlend>.5){
    if(uBlend<1.5) o=1.-(1.-b)*(1.-c); else if(uBlend<2.5) o=b*c; else if(uBlend<3.5) o=min(b+c,1.);
    else if(uBlend<4.5) o=mix(2.*b*c,1.-2.*(1.-b)*(1.-c),step(.5,b)); else if(uBlend<5.5) o=abs(b-c);
    else if(uBlend<6.5) o=max(b,c); else o=min(b,c); }
  float m=uMix;
  if(uMask>.5){ float r=length(p)/(.5*min(CA,1.)); float s=uSoft*.5+.01; float k;
    if(uMask<1.5) k=1.-ss(.7-s,.7+s,r); else if(uMask<2.5) k=ss(.7-s,.7+s,r);
    else if(uMask<3.5) k=ss(-s,s,p.y); else if(uMask<4.5) k=1.-ss(-s,s,p.y);
    else if(uMask<5.5) k=1.-ss(-s,s,p.x); else if(uMask<6.5) k=ss(-s,s,p.x);
    else if(uMask<7.5) k=ss(.5-s,.5+s,lum(b)); else k=1.-ss(.5-s,.5+s,lum(b));
    m*=k; }
  gl_FragColor=vec4(mix(b,o,m),1.); }`;

const BODY = {
  /* ---- flow ---- */
  liquid: `
  vec2 q=p*2.1*SC;
  vec2 w=vec2(lnoise(q,0.),lnoise(q+vec2(5.2,1.3),9.))-.5;
  vec2 w2=vec2(lnoise(q*1.8+w*2.,21.),lnoise(q*1.8+w*2.+3.1,33.))-.5;
  col=imgP(p+(w*.75+w2*.45)*uAmt*.26);`,
  breathe: `
  vec2 dir=vec2(cos(th+uAng),sin(th+uAng));
  vec2 u=p*(1.-.07*uAmt-.02*uAmt*sin(th)); float e=.012*SC;
  float h=(lum(imgP(u))*2.+lum(imgP(u+vec2(e,0.)))+lum(imgP(u-vec2(e,0.)))+lum(imgP(u+vec2(0.,e)))+lum(imgP(u-vec2(0.,e))))/6.;
  col=imgP(u+dir*(h-.5)*uAmt*.05);
  col*=1.+.05*uAmt*sin(th+uv.y*3.);`,
  ripple: `
  float r=length(p); float w=sin(r*42.*SC-th*3.); float fall=exp(-r*1.6);
  col=imgP(p+normalize(p+1e-5)*w*uAmt*.03*fall)+w*uAmt*.09*fall;`,
  swirl: `
  float r=length(p); float a=uAmt*3.2*sin(th)*exp(-r*r*6./(SC*SC));
  col=imgP(rot(a)*p);`,
  wave: `
  vec2 d=vec2(cos(uAng),sin(uAng)); vec2 n=vec2(-d.y,d.x); float k=dot(p,d)*9.*SC;
  col=imgP(p+n*sin(k-th)*uAmt*.05+d*sin(k*1.7+th*2.)*uAmt*.015);
  col*=1.+.14*uAmt*cos(k-th);`,
  melt: `
  float n=lnoise(vec2(uv.x*7.*SC,2.),5.), n2=lnoise(vec2(uv.x*23.*SC,5.),9.);
  float d=uAmt*.34*(n*.7+n2*.3)*(.6+.4*sin(th))*ss(1.,.1,uv.y);
  col=img(uv+vec2(0.,d));`,
  drift: `
  vec2 o=vec2(sin(th),sin(th*2.)*.5)*uAmt*.09;
  float z=1.-.1*uAmt-.12*uAmt*(.5+.5*cos(th));
  col=imgP(rot(uAng+.05*uAmt*sin(th))*p*z/mix(.8,1.25,uScale)+o);`,
  chrome: `
  vec2 q=p*2.*SC; float e=.08;
  float h0=lnoise(q,1.), hx=lnoise(q+vec2(e,0.),1.), hy=lnoise(q+vec2(0.,e),1.);
  vec3 n=normalize(vec3(h0-hx,h0-hy,.035/(.25+uAmt)));
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  vec3 c=imgP(p*.4+r.xy*.75);
  c=mix(c,vec3(lum(c)),.45); c=pow(c,vec3(1.35))*1.5;
  col=c+pow(max(dot(n,normalize(vec3(.4,.5,.75))),0.),40.)*.7;`,

  /* ---- depth ---- */
  infinite: `
  float S=mix(3.4,1.9,uScale); float rho=(uAmt-.35)*1.3+uAng;
  vec2 box=vec2(CA,1.)*.5;
  vec2 z=rot(-rho*uPh)*p*exp(-uPh*log(S));
  for(int i=0;i<4;i++){ if(max(abs(z.x)/box.x,abs(z.y)/box.y)>=1.) z=rot(-rho)*z/S; }
  for(int i=0;i<10;i++){ vec2 zz=rot(rho)*z*S; if(max(abs(zz.x)/box.x,abs(zz.y)/box.y)<1.) z=zz; }
  float b=max(abs(z.x)/box.x,abs(z.y)/box.y);
  vec2 zi=rot(rho)*z*S; float bi=max(abs(zi.x)/box.x,abs(zi.y)/box.y);
  col=img(z/(2.*box)+.5);
  col*=mix(.5,1.,ss(1.,1.4,bi));
  col*=mix(.8,1.,ss(1.,.985,b));`,
  tunnel: `
  float r=length(p)+1e-4; float a=atan(p.y,p.x);
  vec2 tc=vec2(a/3.14159265*2.+uAmt*.5*sin(th+.6/r), .32*SC/r+uPh*2.);
  col=texture2D(uTex,mir(tc)).rgb;
  col*=ss(0.,.2,r);
  col+=pal(.8)*.18*uAmt*ss(.25,0.,r);`,
  zoomblur: `
  vec3 a=vec3(0.); float k=uAmt*.42*(.5+.5*sin(th))*SC;
  for(int i=0;i<18;i++){ a+=imgP(p*(1.-k*float(i)/18.)); }
  col=a/18.*(1.+.25*uAmt*(.5+.5*sin(th)));`,
  sphere: `
  float R=.42*min(CA,1.)*mix(.7,1.15,uScale); vec2 q=p/R; float d=dot(q,q);
  vec3 bg=imgP(p*.7)*.2;
  if(d<1.){ float z=sqrt(1.-d); vec3 n=vec3(q,z);
    vec2 tc=vec2((atan(n.x,n.z)+th)/3.14159265, asin(n.y)/3.14159265+.5);
    vec3 c=texture2D(uTex,mir(tc)).rgb*(.3+.8*z);
    c+=pow(max(dot(n,normalize(vec3(-.45,.5,.74))),0.),26.)*.5*uAmt;
    col=mix(c,bg,ss(.985,1.,d)); }
  else col=bg+pal(.85)*.35*uAmt*exp(-(sqrt(d)-1.)*9.);`,
  cube: `
  vec3 ro=vec3(0.,0.,-4.4); vec3 rd=normalize(vec3(p/min(CA,1.),1.7));
  mat2 rx=rot(.5+.3*uAmt*sin(th)), ry=rot(th+uAng);
  ro.yz=rx*ro.yz; rd.yz=rx*rd.yz; ro.xz=ry*ro.xz; rd.xz=ry*rd.xz;
  float hs=.72*mix(.7,1.25,uScale);
  vec3 inv=1./rd; vec3 t0=(-hs-ro)*inv, t1=(hs-ro)*inv; vec3 tmn=min(t0,t1), tmx=max(t0,t1);
  float tn=max(max(tmn.x,tmn.y),tmn.z), tf=min(min(tmx.x,tmx.y),tmx.z);
  col=imgP(p*.7)*.18;
  if(tn<tf && tn>0.){ vec3 h=ro+rd*tn; vec3 a=abs(h); vec2 f; float sh;
    if(a.x>a.y && a.x>a.z){ f=h.zy*vec2(-sign(h.x),1.); sh=.78; }
    else if(a.y>a.z){ f=h.xz*vec2(1.,sign(h.y)); sh=1.05; }
    else { f=h.xy*vec2(sign(h.z)*-1.,1.)*vec2(-1.,1.); sh=.92; }
    vec2 e=abs(f)/hs;
    col=imgP(f/hs*.5*min(CA,1.))*sh*mix(.55,1.,ss(1.,.96,max(e.x,e.y))); }`,
  tilt: `
  float ax=uAmt*.55*sin(th), ay=uAmt*.4*cos(th);
  float w=1.+p.x*ax+p.y*ay; vec2 q=p/w/(.84*mix(.75,1.15,uScale));
  vec2 b=vec2(CA,1.)*.5; vec2 dd=abs(q)-b+.04; float sd=length(max(dd,0.))+min(max(dd.x,dd.y),0.)-.04;
  vec3 bg=imgP(p*.6)*.16;
  vec3 c=imgP(q); c+=ss(.3,0.,abs(q.x+q.y*.5-sin(th)*1.2))*.24*uAmt; c*=1.+(ax*p.x+ay*p.y)*.6;
  bg*=1.-.5*ss(.1,0.,sd);
  col=mix(c,bg,ss(-.003,.003,sd));`,
  fold: `
  float n=floor(mix(4.,16.,uScale)); float x=uv.x*n; float i=floor(x), f=fract(x);
  float dir=mod(i,2.)*2.-1.; float a=uAmt*(.55+.45*sin(th));
  col=img(vec2(uv.x, uv.y+dir*(f-.5)*a*.07))*(1.+dir*(f-.5)*a*.8-a*.12);`,
  echo: `
  vec3 acc=vec3(0.); float tw=0.;
  for(int i=0;i<8;i++){ float k=float(i)+uPh;
    float s=exp((k-3.5)*.2*mix(.5,1.6,uAmt)*SC);
    vec2 q=rot((k-3.5)*(uAng+.1*uAmt))*p*s;
    float w=sin(3.14159265*k/8.); w*=w;
    acc+=imgP(q)*w; tw+=w; }
  col=acc/tw*1.15;`,

  /* ---- mirror ---- */
  kaleido: `
  float n=floor(mix(3.,10.,uScale))*2.; float seg=TAU/n;
  float a=atan(p.y,p.x); float r=length(p);
  a=abs(mod(a+uPh*seg+uAng,seg)-seg*.5);
  vec2 s=r*vec2(cos(a),sin(a))*(1.5+.3*sin(th));
  col=imgP(s*.7+.22*uAmt*vec2(cos(th),sin(th)));
  col*=1.-.35*ss(.2,.9,r);`,
  mirror: `
  vec2 q=rot(uAng+.25*uAmt*sin(th))*p;
  q=abs(q)-.14*uAmt*vec2(1.+sin(th),1.+cos(th));
  col=imgP(q*mix(1.4,.7,uScale));`,
  hex: `
  vec2 q=p*5.*SC; vec2 r2=vec2(1.,1.7320508); vec2 h=r2*.5;
  vec2 a=mod(q,r2)-h; vec2 b=mod(q-h,r2)-h; vec2 g=dot(a,a)<dot(b,b)?a:b;
  float seg=1.0471976; float an=abs(mod(atan(g.y,g.x)+uPh*seg+uAng,seg)-seg*.5); float rr=length(g);
  col=imgP(rr*vec2(cos(an),sin(an))*.9+.25*uAmt*vec2(cos(th),sin(th)));
  vec2 ag=abs(g); col*=ss(.5,.47,max(ag.x,ag.x*.5+ag.y*.8660254));`,
  polar: `
  float r=length(p), a=atan(p.y,p.x);
  vec2 tc=vec2(a/3.14159265+uPh*2., r*1.5/SC+.07*uAmt*sin(th+a*3.));
  col=texture2D(uTex,mir(tc)).rgb;`,
  fractal: `
  vec2 q=p*1.2;
  for(int i=0;i<5;i++){ q=abs(q)-vec2(.3,.18)*mix(.6,1.4,uScale); q=rot(.5+uAng+.5*uAmt*sin(th+float(i)*.7))*q; q*=1.22; }
  col=imgP(q*.45+.2*uAmt*vec2(cos(th),sin(th)));`,
  tiles: `
  float n=floor(mix(2.,8.,uScale)); vec2 g=p*n+.5; vec2 id=floor(g); vec2 f=fract(g)-.5;
  float h=h21(id);
  float zoom=1.-.55*uAmt*(.5+.5*sin(th*(1.+floor(h*2.))+h*TAU));
  col=imgP((id+f*zoom)/n);
  col*=ss(.5,.475,max(abs(f.x),abs(f.y)));`,

  /* ---- glitch ---- */
  slices: `
  float nb=floor(mix(8.,44.,uScale)); float id=floor(uv.y*nb);
  float h=hash1(id*12.9898+1.), h2=hash1(id*78.233+2.);
  float k=floor(h2*3.)+1.;
  float dx=sin(th*k+h*TAU)*uAmt*.2*step(.3,h);
  col=vec3(img(uv+vec2(dx*1.12,0.)).r,img(uv+vec2(dx,0.)).g,img(uv+vec2(dx*.88,0.)).b);
  col*=.94+.06*step(.5,fract(uv.y*nb*.5));`,
  prism: `
  vec2 w=(vec2(lnoise(p*1.6*SC,0.),lnoise(p*1.6*SC+4.,7.))-.5)*uAmt*.09;
  float k=uAmt*.022;
  vec2 o1=vec2(cos(th),sin(th))*k, o2=vec2(cos(th+2.094),sin(th+2.094))*k, o3=vec2(cos(th+4.189),sin(th+4.189))*k;
  vec2 b=p+w;
  col=vec3(imgP(b+o1).r,imgP(b+o2).g,imgP(b+o3).b);
  col+=.25*uAmt*vec3(imgP(b-o1*3.).r,imgP(b-o2*3.).g,imgP(b-o3*3.).b)*ss(.5,1.,lum(imgP(b)));`,
  glitch: `
  float st=floor(uPh*12.); float on=step(.45,hash1(st*3.7));
  vec2 g=floor(uv*vec2(6.,14.)*SC); float h=h21(g+st);
  float bx=(h21(g*1.3+st+5.)-.5)*uAmt*.4*step(.7,h)*on;
  vec2 u=uv+vec2(bx,0.); float sp=uAmt*(.022*on+.004);
  col=vec3(img(u+vec2(sp,0.)).r,img(u).g,img(u-vec2(sp,0.)).b);
  float ln=step(.985,h21(vec2(floor(uv.y*240.),st)))*on;
  col=mix(col,vec3(lum(col))*1.6,ln*.6);`,
  mosh: `
  vec2 g=floor(uv*vec2(CA,1.)*18.*SC);
  vec2 flow=vec2(lnoise(g*.15,1.),lnoise(g*.15+9.,2.))-.5;
  vec2 d=flow*uAmt*.4*step(.3,h21(g));
  vec2 f=fract(uv*vec2(CA,1.)*18.*SC)-.5;
  col=imgP(p+d*(1.+f.x*f.y*2.));
  col=mix(col,imgP(p+d*1.6),.35);`,
  pixelsort: `
  vec2 dir=vec2(sin(uAng),cos(uAng))/vec2(CA,1.);
  float thr=mix(.8,.3,uAmt)+.12*sin(th+uv.x*5.);
  vec3 best=img(uv); float bl=lum(best); float len=.3*SC*uAmt;
  for(int i=1;i<=28;i++){ vec3 c=img(uv-dir*len*float(i)/28.); float l=lum(c); if(l<thr*.55) break; if(l>bl){ best=c; bl=l; } }
  col=best;`,
  vhs: `
  float b=exp(-pow((fract(uv.y+uPh)-.5)*14.,2.));
  float jx=(h21(vec2(floor(uv.y*260.),floor(uPh*90.)))-.5)*.006*uAmt+b*.03*uAmt*sin(uv.y*80.);
  vec2 u=uv+vec2(jx,0.); float sp=.007*uAmt;
  col=vec3(img(u+vec2(sp,0.)).r,img(u).g,img(u-vec2(sp,0.)).b);
  col=mix(col,vec3(lum(col)),.18)*vec3(1.02,1.,.96);
  col*=.88+.12*sin(uv.y*520.*SC);
  col+=(h21(floor(uv*uRes/2.)+floor(uPh*120.))-.5)*.14*uAmt+b*.08;`,
  crt: `
  vec2 q=uv*2.-1.; q*=1.+uAmt*.2*dot(q,q)*.5; vec2 u=q*.5+.5;
  float sp=.0025;
  vec3 c=vec3(img(u+vec2(sp,0.)).r,img(u).g,img(u-vec2(sp,0.)).b);
  c*=.72+.28*sin(u.y*220.*SC*TAU);
  float m=mod(gl_FragCoord.x,3.);
  c*=mix(vec3(1.),m<1.?vec3(1.3,.8,.8):m<2.?vec3(.8,1.3,.8):vec3(.8,.8,1.3),.35);
  c*=1.+.04*sin(th*8.); c*=1.-.1*ss(.2,0.,abs(fract(u.y-uPh)-.5));
  vec2 e=abs(q); c*=ss(1.,.96,max(e.x,e.y)); c*=1.-.25*dot(q,q)*.5;
  col=c*1.25;`,
  pixel: `
  float n=floor(mix(110.,12.,uAmt*(.55+.45*sin(th)))*SC);
  col=imgP((floor(p*n)+.5)/n);
  vec2 f=abs(fract(p*n)-.5); col*=1.-.25*ss(.42,.5,max(f.x,f.y));`,
  ascii: `
  float n=mix(34.,80.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)*2.-1.;
  vec3 c=imgP((id+.5)/n);
  float l=lum(c)+.18*uAmt*sin(th-id.y*.35)+(h21(id+floor(uPh*8.))-.5)*.2*uAmt;
  float ch=4096.; if(l>.2) ch=65600.; if(l>.3) ch=332772.; if(l>.4) ch=15255086.; if(l>.5) ch=23385164.; if(l>.6) ch=15252014.; if(l>.7) ch=13199452.; if(l>.8) ch=11512810.;
  col=mix(uPal[0]*.1, mix(c,pal(.85),.3)*1.15/max(lum(c)+.25,.55), glyph(ch,f));`,

  /* ---- print ---- */
  dots: `
  float n=mix(24.,70.,uScale); vec2 g=p*n; vec2 id=floor(g)+.5; vec2 f=g-id;
  vec3 c=imgP(id/n); float l=lum(c);
  float wave=.5+.5*sin(th*2.-length(id/n)*13.);
  float rad=.52*sqrt(l+.03)*mix(1.,.5+.5*wave,.35+.65*uAmt);
  col=mix(uPal[0]*.12,c*1.2,ss(rad,rad-.09,length(f)));`,
  lines: `
  vec2 d=rot(uAng+.6)*p; float n=mix(50.,130.,uScale);
  float l=lum(imgP(p));
  float w=sin(d.y*n*TAU+sin(d.x*6.+th)*uAmt*1.6);
  col=mix(uPal[0]*.25, mix(vec3(.96,.93,.86),uPal[4],.3), ss(-.15,.15,w*.9+l*2.-1.));`,
  cmyk: `
  float n=mix(40.,110.,uScale); vec3 c=1.-imgP(p); float w=.12*uAmt*sin(th);
  vec2 o=vec2(cos(th),sin(th))*.004*uAmt;
  col=vec3(1.);
  col-=vec3(1.,0.,0.)*ht(p+o,.262+w,c.r,n)*.9;
  col-=vec3(0.,1.,0.)*ht(p-o,1.309+w,c.g,n)*.9;
  col-=vec3(0.,0.,1.)*ht(p+o.yx,w,c.b,n)*.9;
  col=max(col,0.)*vec3(.98,.96,.92);`,
  poster: `
  float lv=floor(mix(3.,8.,uScale));
  float l=lum(imgP(p))+(lnoise(p*2.5,3.)-.5)*uAmt*.5;
  col=pal(floor(clamp(l,0.,.999)*lv)/(lv-1.));`,
  riso: `
  vec2 o=vec2(cos(th),sin(th))*uAmt*.012;
  float a=lum(imgP(p+o)), b=lum(imgP(p-o+vec2(.004,0.)));
  vec2 gq=floor(uv*uRes/(2.*SC)); float g1=h21(gq), g2=h21(gq+9.);
  vec3 c1=mix(uPal[3],vec3(1.,.3,.35),.5), c2=mix(uPal[1],vec3(.1,.25,.7),.5);
  col=vec3(.95,.92,.85);
  col*=mix(vec3(1.),c1,ss(.75,.25,a+(g1-.5)*.35));
  col*=mix(vec3(1.),c2,ss(.55,.1,b+(g2-.5)*.35));`,
  neon: `
  float e=.0025*SC;
  float tl=lum(imgP(p+vec2(-e,e))), tc=lum(imgP(p+vec2(0.,e))), tr=lum(imgP(p+vec2(e,e))), ml=lum(imgP(p+vec2(-e,0.)));
  float mr=lum(imgP(p+vec2(e,0.))), bl=lum(imgP(p+vec2(-e,-e))), bc=lum(imgP(p+vec2(0.,-e))), br=lum(imgP(p+vec2(e,-e)));
  float gx=tr+2.*mr+br-tl-2.*ml-bl, gy=tl+2.*tc+tr-bl-2.*bc-br; float ed=length(vec2(gx,gy));
  vec3 glow=pal(.55+.45*sin(atan(gy,gx)+th)); glow/=max(max(glow.r,glow.g),max(glow.b,.2));
  col=imgP(p)*.14+glow*ss(.06,.45,ed*mix(1.,4.,uAmt))*1.5*(.8+.2*sin(th*2.+p.y*6.));`,
  glass: `
  float n=7.*SC; vec2 q=p*n; vec2 i=floor(q), f=fract(q); float md=9., md2=9.; vec2 mc=vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 o=h22(i+g);
    o=.5+.42*uAmt*sin(th+TAU*o); vec2 r=g+o-f; float d=dot(r,r);
    if(d<md){ md2=md; md=d; mc=i+g+o; } else if(d<md2) md2=d; }
  col=imgP(mc/n)*1.1;
  col*=mix(.12,1.,ss(0.,.07,sqrt(md2)-sqrt(md)));`,

  /* ---- light ---- */
  halo: `
  float r=length(p);
  vec2 w=vec2(lnoise(p*1.2,3.),lnoise(p*1.2+7.,5.))-.5;
  float f=lnoise(p*1.3+w*2.,11.);
  vec3 bg=pal(.5+.5*sin(f*TAU*1.4))*.42*(1.-.5*r);
  float R=.27*mix(.7,1.3,uScale)*(1.+.035*uAmt*sin(th*2.));
  float rings=.5+.5*sin((r-R)*70.-th*3.);
  bg+=pal(.85)*rings*rings*exp(-(r-R)*5.)*.5*uAmt*step(R,r);
  vec2 d=(vec2(lnoise(p*3.,40.),lnoise(p*3.+2.,50.))-.5)*uAmt*.03;
  vec3 pic=imgP((p+d)/(2.*R)*min(CA,1.));
  float px=1.5/uRes.y;
  col=mix(bg,pic,ss(R+px,R-px,r))+pal(.95)*ss(.012,0.,abs(r-R-.012))*.9;`,
  leak: `
  vec3 c=imgP(p);
  vec2 a=vec2(cos(th+uAng),sin(th+uAng))*.5+vec2(-.3,.2); float l1=exp(-dot(p-a,p-a)*3./SC);
  vec2 b=vec2(cos(th*2.+2.),sin(th+4.))*.6; float l2=exp(-dot(p-b,p-b)*5./SC);
  vec3 leak=vec3(1.,.45,.15)*l1+mix(vec3(1.,.2,.5),uPal[3],.5)*l2;
  col=1.-(1.-c)*(1.-leak*uAmt*1.1);
  col=mix(col,col*vec3(1.05,.98,.9)+.03,.5*uAmt);`,
  rays: `
  vec2 o=vec2(cos(th+uAng),sin(th+uAng))*.22; vec3 acc=vec3(0.); vec2 d=p-o;
  for(int i=0;i<24;i++){ float f=float(i)/24.; vec3 s=imgP(o+d*(1.-f*.65*SC)); acc+=s*ss(.5,.95,lum(s))*(1.-f); }
  col=imgP(p)+acc/24.*uAmt*5.*mix(vec3(1.),pal(.9),.4);`,
  bokeh: `
  vec3 b=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; b+=imgP(p+vec2(cos(a),sin(a))*.02); }
  col=b/8.*.72;
  for(int L=0;L<3;L++){ float fl=float(L); vec2 q=p*(2.5+fl*1.5)*SC+fl*7.3; vec2 id=floor(q); vec2 f=fract(q)-.5;
    float h=h21(id+fl*13.);
    vec2 o=(h22(id+fl)-.5)*.3+.08*vec2(sin(th+h*TAU),cos(th*(1.+floor(h*2.))+h*4.));
    float r=.1+.12*h21(id+7.); float d=length(f-o);
    float disc=ss(r,r-.03,d)*(.55+.45*ss(r-.07,r,d));
    col+=pal(.45+.55*h)*disc*(.35+.65*(.5+.5*sin(th*(1.+floor(h*3.))+h*TAU)))*.45*uAmt; }`,
  sparkle: `
  col=imgP(p); float n=16.*SC; vec2 q=p*n; vec2 id=floor(q); vec2 f=fract(q)-.5;
  float h=h21(id); vec2 o=(h22(id+3.)-.5)*.6; vec2 d=rot(.4)*(f-o);
  float L=lum(imgP((id+.5+o)/n));
  float star=exp(-abs(d.x)*70.)*exp(-abs(d.y)*9.)+exp(-abs(d.y)*70.)*exp(-abs(d.x)*9.)+exp(-length(d)*26.);
  float tw=pow(.5+.5*sin(th*(1.+floor(h*3.))+h*TAU),6.);
  col+=star*tw*ss(.5,.9,L)*uAmt*2.2*mix(vec3(1.),pal(.9),.3);`,
  caustics: `
  vec2 q=p*3.*SC; float n1=lnoise(q,1.), n2=lnoise(q*1.7+3.,9.);
  float c=pow(1.-abs(sin((n1+n2)*TAU*1.5)),6.);
  vec2 d=(vec2(n1,lnoise(q+5.,2.))-.5)*uAmt*.05;
  col=imgP(p+d)*mix(1.,.86,uAmt)+c*uAmt*.6*mix(vec3(.8,1.,1.),pal(.9),.3);`,
  film: `
  vec2 off=vec2(lnoise(vec2(1.,2.),3.)-.5,lnoise(vec2(4.,7.),8.)-.5)*uAmt*.014;
  vec3 c=imgP(p+off); c=mix(c,lum(c)*vec3(1.08,.98,.82),.6*uAmt);
  float st=floor(uPh*24.);
  c*=1.+(hash1(st)-.5)*.16*uAmt;
  c+=ss(.0016,0.,abs(uv.x-hash1(st*1.3)))*step(.6,hash1(st*2.1))*.3*uAmt;
  vec2 g=floor(uv*vec2(30.,20.)*SC); vec2 gf=fract(uv*vec2(30.,20.)*SC)-.5;
  c-=step(.988,h21(g+st))*ss(.35,.1,length(gf))*.6*uAmt;
  c+=(h21(floor(uv*uRes/2.)+st)-.5)*.1*uAmt;
  col=c*(1.-.5*dot(uv-.5,uv-.5)*uAmt*2.);`,

  /* ---- colour ---- */
  aurora: `
  vec2 q=p*1.25*SC;
  vec2 w=vec2(lnoise(q,3.),lnoise(q+7.,5.))-.5;
  float f=lnoise(q+w*2.2,11.), g=lnoise(q*2.3-w*1.5,17.);
  col=pal(.5+.5*sin(f*TAU*(.8+uAmt*1.2)+g*2.));
  col*=.75+.5*g; col*=1.-.4*dot(p,p);
  col+=(hash3(vec3(uv*uRes,1.))-.5)*.03;`,
  plasma: `
  vec2 q=p*3.*SC;
  float v=sin(q.x*2.+th)+sin(q.y*3.-th)+sin((q.x+q.y)*1.5+th*2.)+sin(length(q)*4.-th*2.);
  v=v*.125+.5; vec3 c=imgP(p);
  col=pal(.5+.5*sin((v+lum(c)*uAmt*1.2)*TAU));
  col=mix(col,col*c*1.9,.35);`,
  lava: `
  float f=0.;
  for(int i=0;i<6;i++){ float k=float(i);
    vec2 c=vec2(sin(th*(1.+mod(k,2.))+k*1.7+uSeed),cos(th*(1.+mod(k+1.,3.))+k*2.3))*vec2(CA*.38,.38);
    vec2 d=p-c; float r=(.06+.016*k)*min(CA,1.); f+=r*r*SC/dot(d,d); }
  float m=ss(.9,1.15,f);
  col=mix(pal(.12)*.5,imgP(p),m)+pal(.9)*m*ss(1.7,1.15,f)*.7*uAmt;`,
  contour: `
  vec3 c=imgP(p); float h=lum(c)*.6+lnoise(p*1.5,4.)*.9*uAmt;
  float l=abs(fract(h*12.*SC+uPh)-.5);
  col=mix(pal(.08)*.5,c,.3);
  col=mix(col,pal(.3+.7*clamp(h,0.,1.))*1.35,ss(.07,.02,l));`,
  mesh: `
  vec3 acc=vec3(0.); float tw=0.;
  for(int i=0;i<5;i++){ float k=float(i);
    vec2 c=vec2(sin(th+k*1.9+uSeed),cos(th*(1.+mod(k,2.))+k*2.7))*vec2(CA*.45,.45)*(.45+.55*uAmt);
    vec2 d=p-c; float w=1./(dot(d,d)*8./SC+.05); w*=w; acc+=uPal[i]*w; tw+=w; }
  col=acc/tw*1.15;
  col=mix(col,col*(.6+.8*lum(imgP(p))),.35);
  col+=(h21(uv*uRes)-.5)*.03;`,
  bars: `
  float n=floor(mix(16.,64.,uScale)); float i=floor(uv.x*n);
  float h=.08+.75*uAmt*(.5*lnoise(vec2(i*.35,0.),2.)+.5*pow(.5+.5*sin(th*(1.+mod(i,3.))+hash1(i)*TAU),2.));
  float m=step(abs(uv.y-.5),h*.5)*step(.18,fract(uv.x*n));
  vec3 c=imgP(p);
  col=mix(c*.28,c*1.25+pal(.3+.7*uv.x)*.25,m);`,
  /* ---- club: what the VJ packs are made of ---- */
  wiretunnel: `
  vec2 q=rot(uAng+.25*uAmt*sin(th))*p; vec2 a=abs(q); float d=max(a.x,a.y)+1e-4; float z=.28*SC/d;
  float u=a.x>a.y ? q.y/q.x : q.x/q.y;
  float l1=ss(.008*z/d,0.,abs(fract(z+uPh*2.)-.5));
  float l2=ss(.008/d,0.,abs(fract(u*3.+.5)-.5));
  col=texture2D(uTex,mir(vec2(u*.5+.5,z*.5+uPh*2.))).rgb*.4*ss(0.,.35,d);
  col+=pal(.9)*(l1+l2)*(.5+uAmt)*ss(.02,.2,d);`,
  gridfloor: `
  float hz=(uScale-.5)*.4-.08;
  if(p.y>hz) col=imgP(p);
  else { float dy=hz-p.y+1e-4; float z=.12/dy; vec2 g=vec2(p.x*z*3.,z+uPh*4.);
    float lx=ss(.07,0.,abs(fract(g.x)-.5)), ly=ss(.05+.03*z,0.,abs(fract(g.y)-.5));
    col=imgP(vec2(p.x,hz+dy))*.3*exp(-dy*2.)+pal(.85)*max(lx,ly)*exp(-z*.14)*(.6+uAmt);
    col+=pal(.95)*exp(-dy*30.)*.6; }`,
  rings: `
  float r=length(p); float k=r*8.*SC-uPh*2.; float id=floor(k); float f=fract(k);
  float a=(mod(id,2.)*2.-1.)*uAmt*(.35+.3*sin(th));
  col=imgP(rot(a)*p);
  col*=1.-.5*ss(.42,.5,abs(f-.5));`,
  lasers: `
  col=imgP(p)*(1.-.45*uAmt);
  vec2 q=rot(uAng)*p+vec2(0.,.6); float a=atan(q.x,q.y); float r=length(q);
  float n=floor(mix(5.,14.,uScale)); float beams=0.;
  for(int i=0;i<14;i++){ float fi=float(i); if(fi>=n) break;
    float ba=(fi/(n-1.)-.5)*1.6+.5*sin(th*(1.+mod(fi,3.))+fi*1.3);
    beams+=ss(.014,0.,abs(a-ba))+.25*ss(.07,0.,abs(a-ba)); }
  col+=mix(pal(.9),vec3(.3,1.,.5),.3)*beams*uAmt*1.2*ss(0.,.1,r);`,
  strobe: `
  float n=floor(mix(2.,8.,uScale)); float on=step(fract(uPh*n),.12);
  vec3 c=imgP(p*(1.-.04*uAmt*on)); float k=mod(floor(uPh*n),3.);
  vec3 fl=k<1. ? vec3(1.) : k<2. ? 1.-c : pal(.9)*1.4;
  col=mix(c,mix(c,fl,.85),on*uAmt);`,
  scanbeam: `
  float s=dot(p,vec2(sin(uAng),cos(uAng))); float d=s-(uPh*1.8-.9);
  float beam=exp(-abs(d)*60.); float trail=exp(d*6.)*step(d,0.);
  float e=.003*SC;
  float ed=abs(lum(imgP(p+vec2(e,0.)))-lum(imgP(p-vec2(e,0.))))+abs(lum(imgP(p+vec2(0.,e)))-lum(imgP(p-vec2(0.,e))));
  col=imgP(p)*(1.-.6*uAmt*trail)+pal(.9)*(ed*trail*5.+beam)*uAmt*1.3;`,
  warp: `
  float r=length(p), a=atan(p.y,p.x);
  vec3 acc=vec3(0.); for(int i=0;i<12;i++){ acc+=imgP(p*(1.-uAmt*.25*float(i)/12.)); }
  col=acc/12.; float st=0.;
  for(int L=0;L<3;L++){ float fl=float(L); float n=floor((60.+fl*40.)*SC); float x=(a/TAU+.5)*n;
    float h=hash1(floor(x)+fl*100.); float pos=fract(h+uPh*(1.+fl))*.9;
    st+=ss(.14,0.,pos-r)*step(r,pos)*ss(.5,.1,abs(fract(x)-.5))*r*2.5*step(.4,h); }
  col+=mix(vec3(1.),pal(.95),.4)*st*uAmt*1.5;`,
  ledwall: `
  float n=mix(40.,110.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g);
  vec3 c=imgP((id+.5)/n); float sub=floor(f.x*3.);
  vec3 m=sub<1. ? vec3(1.,.15,.15) : sub<2. ? vec3(.15,1.,.15) : vec3(.15,.15,1.);
  float dt=ss(.5,.3,abs(f.y-.5))*ss(.5,.35,abs(fract(f.x*3.)-.5));
  col=c*mix(vec3(1.),m*2.2,.35+.5*uAmt)*dt*(.75+.25*sin(th*2.-id.y*.25))*1.5;`,
  spectrum: `
  float r=length(p), a=atan(p.y,p.x); float R=.22*min(CA,1.)*mix(.7,1.3,uScale)*(1.+.03*sin(th*2.));
  float n=64.; float i=floor((a/TAU+.5)*n); float f=fract((a/TAU+.5)*n);
  float h=.03+.22*uAmt*(.5*lnoise(vec2(i*.3,1.),2.)+.5*pow(.5+.5*sin(th*(1.+mod(i,3.))+hash1(i)*TAU),2.));
  float bar=step(R+.012,r)*step(r,R+.012+h)*step(.2,f)*step(f,.8);
  col=mix(imgP(p)*.25,imgP(p/(2.*R)*min(CA,1.)*.9),ss(R,R-.004,r))+pal(.55+.45*sin(a))*bar*1.3;`,
  mirrorball: `
  float R=.36*min(CA,1.)*mix(.7,1.2,uScale); vec2 q=p/R; float d=dot(q,q); vec3 bg=imgP(p)*.3;
  if(d<1.){ float z=sqrt(1.-d); vec3 n=vec3(q,z);
    vec2 lf=vec2((atan(n.x,n.z)+th)/TAU*24., asin(n.y)/3.14159265*12.);
    vec2 cid=vec2(mod(floor(lf.x),24.),floor(lf.y)); vec2 ff=fract(lf)-.5; float h=h21(cid);
    vec3 c=imgP((h22(cid+3.)-.5)*.8)*(.5+.8*z);
    c+=pow(.5+.5*sin(th*3.+h*TAU),24.)*1.5*uAmt;
    c*=ss(.5,.42,max(abs(ff.x),abs(ff.y)));
    col=mix(c,bg,ss(.98,1.,d)); }
  else { float a=atan(p.y,p.x); col=bg+pal(.9)*pow(.5+.5*sin(a*12.+th),30.)*.3*uAmt*exp(-(sqrt(d)-1.)*1.5); }`,
  blinds: `
  float n=floor(mix(5.,20.,uScale)); vec2 q=rot(uAng)*p; float x=q.x*n; float i=floor(x); float f=fract(x)-.5;
  float c=cos(th+i*.7*uAmt); float ac=max(abs(c),1e-3);
  if(abs(f)<ac*.5) col=imgP(rot(-uAng)*vec2((i+.5+f/c)/n,q.y))*(.45+.55*ac);
  else col=uPal[0]*.08;`,
  checker: `
  float n=floor(mix(3.,10.,uScale)); vec2 g=p*n+.5; vec2 id=floor(g); vec2 f=fract(g)-.5; float par=mod(id.x+id.y,2.);
  vec3 a=imgP(p); vec3 z=imgP((id+f*(1.-.5*uAmt))/n);
  col=par<.5 ? mix(a,z,.5-.5*sin(th)) : mix(a,1.-z,(.5+.5*sin(th))*uAmt);`,

  /* ---- shapes ---- */
  circles: `
  float n=mix(5.,16.,uScale); vec2 g=p*n; vec2 id=floor(g)+.5; vec2 f=g-id;
  float r=.2+.28*(.5+.5*sin(th-length(id/n)*12.*uAmt));
  col=mix(uPal[0]*.15,imgP(p),ss(r,r-.03,length(f)));`,
  triangles: `
  float n=mix(6.,22.,uScale); vec2 q=p*n; q.x+=q.y*.5773; vec2 id=floor(q); vec2 f=fract(q);
  float t2=step(f.x+f.y,1.); vec2 cen=id+(t2>.5 ? vec2(.333) : vec2(.667)); cen.x-=cen.y*.5773;
  float h=h21(id+t2*7.);
  col=imgP(cen/n)*(.85+.3*uAmt*sin(th*(1.+floor(h*2.))+h*TAU));`,
  stripes: `
  vec2 d=vec2(cos(uAng+.785),sin(uAng+.785)); float n=mix(4.,16.,uScale);
  float par=mod(floor(dot(p,d)*n+uPh*2.),2.);
  vec2 off=vec2(-d.y,d.x)*uAmt*.12*sin(th);
  vec3 c=imgP(p+off*(par*2.-1.));
  col=par<.5 ? c : mix(c,c.brg,uAmt*.6);`,
  split: `
  vec2 s=sign(p); float e=uAmt*.12*(.5-.5*cos(th))*SC;
  col=imgP(rot(s.x*s.y*e*.6)*(p-s*e));
  col=mix(col,uPal[0]*.1,min(step(abs(p.x),e)+step(abs(p.y),e),1.));`,
  onion: `
  float r=length(p); float m=mix(4.,14.,uScale); float k=floor(r*m);
  col=imgP(rot(uAmt*1.2*sin(th+k*.7))*p);
  col*=1.-.4*ss(.44,.5,abs(fract(r*m)-.5));`,
  spiral: `
  float r=length(p)+1e-4, a=atan(p.y,p.x); float lr=log(r)*1.2*SC;
  vec2 tc=vec2(a/3.14159265+lr*(.5+uAmt)-uPh*2., lr-uPh*2.);
  col=texture2D(uTex,mir(tc)).rgb*ss(0.,.06,r);`,
  frames: `
  col=imgP(p)*.25;
  for(int i=0;i<6;i++){ float k=float(i); float s=(1.-k*.15)*.94;
    vec2 q=p-vec2(sin(th+k*.6),cos(th+k*.6))*uAmt*.035*k; vec2 dd=abs(q)-vec2(CA,1.)*.5*s; float m=max(dd.x,dd.y);
    if(m<0.) col=imgP(q*(1.+k*.08*SC))*(m>-.006 ? .25 : 1.); }`,
  hexpixel: `
  float n=mix(8.,30.,uScale); vec2 q=p*n; vec2 r2=vec2(1.,1.7320508); vec2 h=r2*.5;
  vec2 a=mod(q,r2)-h; vec2 b=mod(q-h,r2)-h; vec2 g=dot(a,a)<dot(b,b)?a:b; vec2 cen=q-g;
  vec2 ag=abs(g); float d=max(ag.x,ag.x*.5+ag.y*.8660254);
  float e=.44-.25*uAmt*(.5+.5*sin(th*2.-length(cen)*.6));
  col=imgP(cen/n)*ss(e+.06,e,d)*1.1;`,
  scatter: `
  float n=floor(mix(4.,14.,uScale)); float e=uAmt*.5*(.5-.5*cos(th));
  vec2 id=floor(p/(1.+e)*n+.5); vec2 cc=id/n;
  vec2 f=rot((h21(id)-.5)*e*3.)*(p-cc*(1.+e)-(h22(id)-.5)*e*.12);
  col=mix(imgP(p)*.12,imgP(cc+f),ss(.5/n,.5/n-.004,max(abs(f.x),abs(f.y))));`,
  pizza: `
  float n=floor(mix(2.,8.,uScale))*2.; float a=atan(p.y,p.x); float x=(a/TAU+.5)*n;
  col=imgP(p*(1.+(mod(floor(x),2.)*2.-1.)*uAmt*.14*sin(th)));
  col*=1.-.4*ss(.46,.5,abs(fract(x)-.5))*step(.02,length(p));`,

  /* ---- elements ---- */
  fire: `
  vec3 c=imgP(p+vec2(flow(p*4.,vec2(0.,3.),1.)-.5,0.)*uAmt*.02);
  float n=flow(p*vec2(3.5,2.5)*SC,vec2(0.,4.),3.)*.65+flow(p*vec2(8.,5.)*SC,vec2(0.,8.),9.)*.35;
  float f=ss(0.,1.,n*1.5-uv.y*2.4/(.4+uAmt));
  col=c*(1.-.3*f)+mix(vec3(1.,.25,.02),vec3(1.,.9,.4),f)*f*1.4;`,
  smoke: `
  float s=flow(p*2.*SC,vec2(.6,2.),4.)*flow(p*4.*SC,vec2(-.4,3.),8.);
  s=ss(.15,.6,s*1.6)*uAmt;
  col=mix(imgP(p+(s-.3)*.02),mix(vec3(.8),pal(.7),.3),s*.75);`,
  rain: `
  col=imgP(p)*(1.-.25*uAmt)+vec3(.02,.04,.08)*uAmt; vec2 q=rot(.12+uAng)*p;
  for(int L=0;L<3;L++){ float fl=float(L); float n=(30.+fl*25.)*SC; float h=hash1(floor(q.x*n)+fl*91.);
    float y=fract(q.y*(1.5+fl)+uPh*(4.+fl*2.)+h);
    col+=vec3(.6,.75,1.)*ss(.3,0.,y)*ss(.15,0.,abs(fract(q.x*n)-.5))*step(.4,h)*.35*uAmt; }`,
  snow: `
  col=imgP(p)*(1.-.15*uAmt)+.03*uAmt;
  for(int L=0;L<4;L++){ float fl=float(L); float n=(14.+fl*10.)*SC; float ky=(1.+fl*.5)*.8; float h=hash1(floor(p.x*n)+fl*57.);
    float yy=fract(p.y*ky+uPh*(1.+fl)+h);
    vec2 d=vec2(fract(p.x*n)-.5+.25*sin(th+h*TAU+p.y*5.),(yy-.5)*n/ky);
    col+=ss(.22,.05,length(d))*(.5+.5*h)*uAmt*.9*step(.3,h); }`,
  underwater: `
  vec2 q=p*2.5*SC; float n1=lnoise(q,1.), n2=lnoise(q*1.7+3.,9.);
  vec3 c=imgP(p+(vec2(n1,n2)-.5)*uAmt*.06+vec2(sin(p.y*12.+th)*.006*uAmt,0.));
  c=mix(c,c*vec3(.35,.8,1.)+vec3(0.,.05,.1),.55*uAmt);
  c+=pow(1.-abs(sin((n1+n2)*TAU*1.5)),6.)*.35*uAmt*vec3(.7,1.,1.);
  for(int L=0;L<2;L++){ float fl=float(L); float n=8.+fl*6.; float h=hash1(floor(p.x*n)+fl*33.);
    float yy=fract(p.y*.7-uPh*(1.+fl)+h);
    float d=length(vec2(fract(p.x*n)-.5+.2*sin(th*2.+h*TAU),(yy-.5)*n/.7));
    c+=ss(.2,.15,d)*ss(.07,.15,d)*.5*uAmt*step(.55,h); }
  col=c;`,
  fog: `
  float f=flow(p*1.5*SC,vec2(2.,0.),2.)*.6+flow(p*3.*SC,vec2(3.,1.),7.)*.4;
  f=ss(.3,.75,f)*uAmt;
  col=mix(imgP(p),mix(vec3(.85),pal(.8),.25),f*.8*ss(1.3,.2,uv.y));`,
  lightning: `
  float st=floor(uPh*8.); float f=fract(uPh*8.);
  float fl=step(.5,hash1(st*7.3))*exp(-f*5.)*(.6+.4*step(.5,fract(f*6.)));
  vec3 c=imgP(p)*(1.-.45*uAmt);
  float x=(hash1(st*3.1)-.5)*CA*.7+(vnoise(vec3(p.y*6.,st*9.,1.))-.5)*.25*SC+(vnoise(vec3(p.y*25.,st*5.,3.))-.5)*.05;
  float bolt=min(.004/(abs(p.x-x)+.003),3.);
  col=c+(vec3(.75,.85,1.)*bolt*.9+.3+c)*fl*uAmt;`,
  embers: `
  col=imgP(p)*(1.-.2*uAmt);
  for(int L=0;L<3;L++){ float fl=float(L); float n=(16.+fl*12.)*SC; float ky=.6+fl*.2; float h=hash1(floor(p.x*n)+fl*71.);
    float yy=fract(p.y*ky-uPh*(1.+fl)+h);
    vec2 d=vec2(fract(p.x*n)-.5+.3*sin(th*2.+h*TAU+p.y*8.),(yy-.5)*n/ky);
    col+=mix(vec3(1.,.35,.05),vec3(1.,.8,.3),h)*ss(.2,0.,length(d))*(.5+.5*sin(th*3.+h*40.))*step(.45,h)*uAmt*1.3; }`,
  frost: `
  float e=max(abs(uv.x-.5),abs(uv.y-.5))*2.;
  float n=fbm(vec3(p*6.*SC,uSeed))*.6+fbm(vec3(p*22.*SC,uSeed+3.))*.4;
  float grow=uAmt*(.75+.25*sin(th));
  float m=ss(1.1-grow*.75,1.3-grow*.75,e+(n-.5)*.6);
  vec3 c=imgP(p+(vec2(fbm(vec3(p*30.,1.)),fbm(vec3(p*30.,5.)))-.5)*.05*m);
  col=mix(c,c*.7+vec3(.75,.88,1.)*(.28+.4*pow(abs(sin(n*40.)),8.)),m*.8);`,

  /* ---- space ---- */
  stars: `
  col=imgP(p)*(1.-.5*uAmt);
  for(int L=0;L<5;L++){ float fl=float(L); float z=fract(fl/5.+uPh); float s=mix(18.,1.5,z)*SC;
    vec2 q=p*s+fl*17.3; vec2 id=floor(q); vec2 f=fract(q)-.5; float h=h21(id+fl);
    float d=length(f-(h22(id+fl*3.)-.5)*.7);
    col+=mix(vec3(1.),pal(.9),.3)*ss(.03+.05*z,0.,d)*ss(0.,.25,z)*ss(1.,.8,z)*step(.6,h)*uAmt*1.5; }`,
  dissolve: `
  float n=fbm(vec3(p*5.*SC,uSeed))*.7+h21(floor(uv*uRes/3.))*.3;
  float k=uAmt*(.5-.5*cos(th))*1.1; float m=ss(k-.02,k+.02,n);
  vec3 c=imgP(p);
  col=c*m+mix(vec3(1.,.6,.2),pal(.9),.5)*ss(k-.1,k,n)*(1.-m)*1.6;
  col+=c*step(.9,h21(floor((uv+vec2(cos(uAng),sin(uAng)+.6)*k*.1)*uRes/2.)))*(1.-m)*.5;`,
  galaxy: `
  float r=length(p), a=atan(p.y,p.x);
  float arms=sin(a*2.-log(r+.02)*5.*SC+th)*.5+.5;
  vec3 bg=imgP(rot(.6*uAmt*sin(th)*exp(-r*3.))*p)*.35;
  float st=step(.985-.02*arms,h21(floor(uv*uRes/2.)))*arms;
  col=bg+pal(.3+.6*arms)*arms*arms*exp(-r*2.2)*uAmt*1.2+st*exp(-r*1.5)+pal(.95)*exp(-r*r*60.)*1.2*uAmt;`,
  blackhole: `
  float r=length(p)+1e-4; float rs=.09*mix(.6,1.6,uScale)*(1.+.05*sin(th));
  col=imgP(rot(.3*sin(th)*rs/r)*p*(1.-2.2*uAmt*rs*rs/(r*r)));
  float a=atan(p.y,p.x);
  col+=mix(vec3(1.,.7,.3),pal(.9),.4)*exp(-pow((r-rs*1.5)/(rs*.18),2.))*(.6+.4*sin(a*3.+th*2.))*1.2;
  col*=ss(rs*.9,rs*1.15,r);`,
  trails: `
  vec2 d=vec2(cos(uAng),sin(uAng)); vec3 acc=vec3(0.); float tw=0.; float len=uAmt*.25*(.6+.4*sin(th))*SC;
  for(int i=0;i<16;i++){ float f=float(i)/16.; float w=1.-f; acc+=imgP(p-d*len*f)*w; tw+=w; }
  col=max(imgP(p),acc/tw*1.05);`,

  /* ---- tech ---- */
  hud: `
  vec3 c=imgP(p); c=mix(c,vec3(lum(c))*pal(.7)*1.6,.45*uAmt)*(1.-.2*uAmt);
  float r=length(p)/min(CA,1.)/SC, a=atan(p.y,p.x); float g=0.;
  g+=ss(.004,0.,abs(r-.38))*step(0.,sin(a*3.+th));
  g+=ss(.012,0.,abs(r-.44))*step(.5,fract(a/TAU*72.));
  g+=ss(.004,0.,abs(r-.3))*step(0.,sin(a*2.-th*2.));
  g+=ss(.002,0.,abs(r-.2));
  g+=(ss(.002,0.,abs(p.x))+ss(.002,0.,abs(p.y)))*step(r,.12)*step(.03,r);
  g+=ss(.003,0.,abs(p.y-(uPh-.5)))*.5;
  col=c+mix(vec3(.3,1.,.9),pal(.9),.35)*g*(.6+.6*uAmt);`,
  circuit: `
  float n=mix(6.,18.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)-.5; float h=h21(id);
  float d=h<.33 ? abs(f.y) : h<.66 ? abs(f.x) : min(f.x<0. ? abs(f.y) : 9., f.y<0. ? abs(f.x) : 9.);
  float line=ss(.06,.02,d);
  float pulse=ss(.15,0.,abs(fract((f.x+f.y)*.5+uPh*2.+h)-.5));
  col=imgP(p)*.25+pal(.6)*line*.35+pal(.95)*line*pulse*uAmt*1.6+pal(.9)*ss(.14,.1,length(f))*step(.8,h)*.8;`,
  truchet: `
  float n=mix(4.,14.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g); if(h21(id)>.5) f.x=1.-f.x;
  float d=min(abs(length(f)-.5),abs(length(f-1.)-.5)); float w=.14+.06*sin(th);
  col=mix(imgP(p)*.3,imgP(p+(f-.5)/n*uAmt*1.5)*1.15+pal(.85)*.12,ss(w,w-.03,d));`,
  hologram: `
  float jx=(h21(vec2(floor(uv.y*120.),floor(uPh*30.)))-.5)*.02*uAmt*step(.85,h21(vec2(floor(uv.y*14.),floor(uPh*12.))));
  vec2 q=p+vec2(jx,0.); vec3 c=imgP(q); float e=.004;
  float ed=abs(lum(imgP(q+vec2(e,0.)))-lum(imgP(q-vec2(e,0.))))+abs(lum(imgP(q+vec2(0.,e)))-lum(imgP(q-vec2(0.,e))));
  vec3 hc=mix(vec3(.2,.8,1.),pal(.85),.25);
  vec3 o=hc*(lum(c)*.9+ed*3.)*(.75+.25*sin(uv.y*300.*SC+th*4.))*(.85+.15*sin(th*6.));
  o+=hc*.12*ss(.03,0.,abs(fract(uv.y-uPh*2.)-.5));
  col=mix(c,o,.4+.6*uAmt);`,
  thermal: `
  float l=clamp(lum(imgP(p))+(lnoise(p*3.*SC,2.)-.5)*.25*uAmt,0.,1.);
  vec3 a=vec3(0.,0.,.25), b=vec3(.5,0.,.6), c=vec3(1.,.2,0.), d=vec3(1.,.9,0.);
  col=l<.25 ? mix(a,b,l*4.) : l<.5 ? mix(b,c,(l-.25)*4.) : l<.75 ? mix(c,d,(l-.5)*4.) : mix(d,vec3(1.),(l-.75)*4.);`,
  nightvision: `
  float l=lum(imgP(p*(1.+.01*sin(th))))*1.6+.05;
  l+=(h21(floor(uv*uRes/2.)+floor(uPh*60.))-.5)*.35*uAmt;
  col=vec3(.1,1.,.25)*l*(.85+.15*sin(uv.y*400.));
  col*=ss(.5*max(CA,1.)+.12,.22,length((uv-.5)*vec2(CA,1.)));`,
  matrix: `
  float n=mix(30.,70.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)*2.-1.;
  float h=hash1(id.x); float y=fract(id.y/n*.9+uPh*(1.+floor(h*3.))+h);
  float k=floor(h21(id+floor(uPh*6.))*8.);
  float ch=k<1. ? 4096. : k<2. ? 65600. : k<3. ? 332772. : k<4. ? 15255086. : k<5. ? 23385164. : k<6. ? 15252014. : k<7. ? 13199452. : 11512810.;
  vec3 c=imgP((id+.5)/n); float gl=glyph(ch,f);
  col=mix(vec3(.1,1.,.35),pal(.9),.25)*gl*(pow(y,3.)*1.4*(.35+lum(c)*1.2)+.08*lum(c))+gl*step(.97,y)*.6+c*.2*(1.-uAmt);`,
  datalines: `
  float n=floor(mix(14.,60.,uScale)); float i=floor(uv.y*n); float h=hash1(i);
  float x=uv.x+uPh*(floor(h*4.)+1.)*(h>.5 ? 1. : -1.);
  float K=floor(mix(6.,30.,hash1(i+9.)));
  vec3 c=img(vec2(fract(x),(i+.5)/n));
  float seg=step(.35,h21(vec2(mod(floor(x*K),K),i)));
  col=mix(c*.2,c*1.2+pal(.8)*.1,seg*uAmt+(1.-uAmt))*step(.12,fract(uv.y*n));`,
  ridges: `
  float n=floor(mix(24.,70.,uScale)); float ln=0.; float hid=0.; float i0=floor(uv.y*n)-7.;
  for(int j=0;j<9;j++){ float i=i0+float(j); float yb=(i+.5)/n;
    float yl=yb+lum(img(vec2(uv.x,yb)))*uAmt*7./n+.3/n*sin(th+uv.x*8.+i*.3);
    if(hid<.5){ ln=max(ln,ss(2.2/uRes.y,0.,abs(uv.y-yl))); if(uv.y<yl) hid=1.; } }
  col=mix(uPal[0]*.08,mix(vec3(1.),pal(.9),.4),ln);`,
  radar: `
  float a=atan(p.y,p.x), r=length(p); float t2=fract(uPh-(a/TAU+.5));
  vec3 c=imgP(p); vec3 hc=mix(vec3(.1,1.,.4),pal(.9),.25);
  vec3 o=hc*lum(c)*(.15+1.4*exp(-t2*5.))+hc*(ss(.02,0.,abs(fract(r*5.*SC)-.5))*.25+ss(.012,0.,t2)*.8);
  col=mix(c,o,.3+.7*uAmt);`,

  /* ---- art ---- */
  watercolor: `
  vec2 d=(vec2(fbm(vec3(p*8.,1.+uSeed)),fbm(vec3(p*8.,5.+uSeed)))-.5)*.03*(1.+uAmt)+(vec2(lnoise(p*2.,3.),lnoise(p*2.+4.,6.))-.5)*.02*uAmt;
  vec3 c=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.7854; c+=imgP(p+d+vec2(cos(a),sin(a))*.012*SC); } c/=8.;
  c=floor(c*6.+.5)/6.*.35+c*.65;
  float edge=ss(.02,.08,abs(lum(imgP(p+d+vec2(.006,0.)))-lum(imgP(p+d-vec2(.006,0.)))));
  col=mix(vec3(.97,.95,.9),c,.82)*(.92+.16*fbm(vec3(uv*uRes/6.,2.)))*(1.-.25*edge);`,
  shatter: `
  float n=5.*SC; vec2 q=p*n; vec2 i=floor(q), f=fract(q); float md=9., md2=9.; vec2 mid=vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 r=g+h22(i+g)*.8+.1-f; float d=dot(r,r);
    if(d<md){ md2=md; md=d; mid=i+g; } else if(d<md2) md2=d; }
  float h=h21(mid+.5);
  vec2 off=(h22(mid+5.)-.5)*.12*uAmt*(1.+.5*sin(th+h*TAU));
  float ang=(h-.5)*.5*uAmt*(1.+.4*sin(th*(1.+floor(h*2.))+h*9.));
  float edge=ss(0.,.05,sqrt(md2)-sqrt(md));
  col=imgP(rot(ang)*(p+off))*mix(.25,1.,edge)+(1.-edge)*.25*pow(.5+.5*sin(th+h*TAU),8.);`,
  fisheye: `
  float r=length(p); float k=clamp(uAmt*1.4*(.6+.4*sin(th)),0.,1.); float t2=clamp(r/(.5*mix(.6,1.3,uScale)),0.,1.);
  vec2 q=p*mix(1.,.5+.5*t2*t2,k*ss(1.,.7,t2)); float ab=.012*k*t2;
  col=vec3(imgP(q*(1.+ab)).r,imgP(q).g,imgP(q*(1.-ab)).b);`,
  double: `
  vec3 a=imgP(p); vec2 o=vec2(cos(th),sin(th*2.)*.5)*.06*uAmt;
  vec3 b=imgP(rot(uAng)*vec2(-p.x,p.y)*mix(1.4,.7,uScale)+o);
  col=mix(a,mix(1.-(1.-a)*(1.-b),a*b*1.6,.35+.15*sin(th)),.4+.6*uAmt);`,
  emboss: `
  float e=.004*SC; vec2 ld=vec2(cos(th+uAng),sin(th+uAng));
  float gx=lum(imgP(p+vec2(e,0.)))-lum(imgP(p-vec2(e,0.))), gy=lum(imgP(p+vec2(0.,e)))-lum(imgP(p-vec2(0.,e)));
  float s=dot(vec2(gx,gy),ld)*6.*(.5+uAmt); vec3 c=imgP(p);
  col=mix(c*(.7+s*1.5),(vec3(.5+s)+pow(max(s,0.),2.)*2.)*mix(vec3(1.),pal(.7),.3),.35+.5*uAmt);`,
  /* ---- lens: what a camera and its glass do ---- */
  tiltshift: `
  float d=abs(p.y-.25*sin(th)*uAmt)/(.18*SC);
  col=blurP(p,ss(.6,1.8,d)*.03*(.4+uAmt));
  col=mix(vec3(lum(col)),col,1.25);`,
  rack: `
  float b=.03*uAmt*(.5+.5*cos(th))*SC;
  col=blurP(p,b)*.6+blurP(p,b*.5)*.4;
  col+=max(blurP(p,b*1.7)-.72,0.)*1.5*ss(0.,.01,b);`,
  anamorphic: `
  vec2 q=p*vec2(1.-.03*uAmt*sin(th),1.); vec3 st=vec3(0.);
  for(int i=0;i<16;i++){ float o=(float(i)-7.5)/7.5; vec3 s=imgP(q+vec2(o*.35*SC,0.)); st+=s*ss(.6,.95,lum(s))*(1.-abs(o)); }
  col=imgP(q)+st/8.*vec3(.35,.6,1.)*uAmt*1.6*(.7+.3*sin(th));`,
  flare: `
  vec3 c=imgP(p); vec2 L=vec2(cos(th+uAng)*CA,sin(th+uAng))*.3; vec2 d=p-L;
  vec3 f=vec3(1.,.9,.7)*(exp(-dot(d,d)*30.)*1.2+exp(-abs(d.y)*90.)*exp(-abs(d.x)*3.)*.6);
  for(int k=0;k<4;k++){ float fk=float(k); float r=length(p+L*(.4+.45*fk)); float R=(.04+.03*fk)*SC;
    f+=pal(.5+.12*fk)*ss(R,R-.01,r)*(.25+.75*ss(R-.03,R,r))*.3; }
  col=c+f*uAmt;`,
  halation: `
  vec2 o=(vec2(lnoise(vec2(1.,2.),3.),lnoise(vec2(4.,7.),8.))-.5)*.006*uAmt;
  vec3 c=imgP(p+o); vec3 b=blurP(p+o,.02*SC);
  col=c+vec3(1.,.25,.1)*ss(.55,.95,lum(b))*uAmt*.7*(.8+.2*sin(th));
  col=mix(col,col*vec3(1.05,1.,.93),.5);`,
  dreamy: `
  vec3 c=imgP(p*(1.-.02*uAmt*(.5+.5*sin(th)))); vec3 b=blurP(p,.035*SC);
  col=1.-(1.-c)*(1.-b*uAmt*.8*(.75+.25*sin(th)));
  col=mix(vec3(lum(col)),col,1.15)+.04*uAmt;`,
  ghost: `
  vec2 o=vec2(cos(th+uAng),sin(th+uAng))*uAmt*.04*SC;
  vec3 a=imgP(p), b=imgP(p+o), c=imgP(p-o);
  col=mix(a,(b+c)*.5,.5)+(b-c)*vec3(.25,0.,-.25);`,
  spinblur: `
  vec3 a=vec3(0.); float k=uAmt*.35*(.5+.5*sin(th))*SC;
  for(int i=0;i<16;i++){ a+=imgP(rot(k*(float(i)/15.-.5))*p); }
  col=a/16.;`,
  whip: `
  float t=clamp((uPh-.35)/.3,0.,1.); float e=t*t*(3.-2.*t); float len=uAmt*.5*6.*t*(1.-t);
  vec3 a=vec3(0.);
  for(int i=0;i<12;i++){ a+=imgS(uv,vec2(2.*e+(float(i)/11.-.5)*len*.25,0.)); }
  col=a/12.;`,
  vertigo: `
  float k=uAmt*.5*sin(th);
  col=imgP(p*(1.-k*.3)*(1.+k*dot(p,p)*1.6*SC));`,
  handheld: `
  vec2 o=(vec2(lnoise(vec2(.3,1.),1.),lnoise(vec2(2.,.7),5.))-.5)*uAmt*.08;
  col=imgP(rot((lnoise(vec2(5.,5.),9.)-.5)*uAmt*.08)*p*(1.-.06*uAmt)+o);`,
  burn: `
  float n=flow(p*1.5*SC,vec2(1.5,.3),3.);
  float e=ss(.82-.25*uAmt,1.1,n+abs(p.x)/CA*.5)*.85;
  col=1.-(1.-imgP(p))*(1.-clamp(vec3(1.,.45,.1)*e*1.3+vec3(1.,.9,.6)*e*e*.8,0.,1.));`,

  /* ---- retro ---- */
  gameboy: `
  float n=mix(70.,160.,uScale); vec2 g=floor(p*n);
  float l=lum(imgP((g+.5)/n))+(bayer(g)-.5)*.3+.06*uAmt*sin(th-g.y*.2);
  col=mix(vec3(.06,.22,.06),vec3(.61,.74,.06),floor(clamp(l,0.,.999)*4.)/3.);
  vec2 f=fract(p*n); col*=.9+.1*step(.12,f.x)*step(.12,f.y);`,
  eightbit: `
  float n=mix(50.,120.,uScale); vec2 g=floor(p*n);
  vec3 c=imgP((g+.5)/n)+(bayer(g)-.5)*.18+.12*uAmt*sin(th+g.x*.1+g.y*.13);
  col=floor(clamp(c,0.,.999)*3.)/2.;`,
  vector: `
  float e=edgeP(p,.003*SC), e2=edgeP(p,.008*SC);
  col=mix(vec3(.2,1.,.4),pal(.9),.3)*(ss(.08,.3,e*(1.+3.*uAmt))*1.3+ss(.05,.4,e2)*.35)*(.85+.15*sin(th*5.+p.y*20.));
  col+=imgP(p)*.06;`,
  dither: `
  vec2 g=floor(uv*uRes/(2.+floor(uScale*4.)));
  float l=lum(imgP(p))+.2*uAmt*sin(th+p.x*4.-p.y*3.);
  col=mix(uPal[0]*.4,uPal[4]*1.1+.05,step(bayer(g),l));`,
  comic: `
  vec3 c=imgP(p); c=floor(c*4.+.5)/4.; c=mix(vec3(lum(c)),c,1.5);
  float n=mix(50.,110.,uScale);
  float dots=ss(0.,.1,length(fract(rot(.5)*p*n)-.5)-.45*sqrt(max(1.-lum(c),0.))*(1.+.15*uAmt*sin(th)));
  col=c*mix(.72,1.,dots)*(1.-ss(.1,.3,edgeP(p,.003)*2.));`,
  newsprint: `
  float n=mix(50.,120.,uScale); float l=lum(imgP(p));
  float d=length(fract(rot(.785+.1*uAmt*sin(th))*p*n)-.5);
  col=mix(vec3(.1,.09,.08),vec3(.93,.9,.82),ss(0.,.08,d-.45*sqrt(max(1.-l,0.))));
  col*=.95+.08*fbm(vec3(uv*uRes/5.,1.));`,
  blueprint: `
  float e=edgeP(p,.0025*SC); vec2 g=abs(fract(p*10.)-.5); vec2 g2=abs(fract(p*2.)-.5);
  float grid=ss(.47,.5,max(g.x,g.y))*.2+ss(.485,.5,max(g2.x,g2.y))*.25;
  col=vec3(.05,.22,.5)*(.9+.2*fbm(vec3(p*3.,1.)))+vec3(.85,.93,1.)*(ss(.06,.25,e*(1.+2.*uAmt))*(.6+.4*sin(th-p.x*3.))+grid);`,
  chalk: `
  float e=edgeP(p,.003*SC); float n=fbm(vec3(uv*uRes/3.,floor(uPh*8.)+uSeed));
  col=vec3(.09,.13,.11)*(.9+.2*fbm(vec3(p*3.,2.)))+vec3(.95)*ss(.05,.25,e*(1.+2.*uAmt))*ss(.25,.6,n)*1.1+pal(.8)*lum(imgP(p))*.08;`,
  xerox: `
  float l=lum(imgP(p)); float n=h21(floor(uv*uRes/2.)+floor(uPh*12.)); float t=.5+.15*sin(th)*uAmt;
  float streak=ss(.55,.9,fbm(vec3(uv.x*40.,uv.y*.5+floor(uPh*6.),1.)));
  col=vec3(.93,.93,.9)*ss(t-.08,t+.08,l+(n-.5)*.35)*(1.-streak*.6)+.03;`,
  stitch: `
  float n=mix(30.,70.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)-.5;
  vec3 c=imgP((id+.5)/n); c=floor(c*5.+.5)/5.;
  float x=min(abs(f.x-f.y),abs(f.x+f.y));
  float m=ss(.2,.12,x)*ss(.5,.42,max(abs(f.x),abs(f.y)));
  col=mix(vec3(.9,.87,.8)*(.92+.08*h21(id)),c*(.85+.25*ss(.12,0.,x))*(1.+.1*uAmt*sin(th+id.x*.3+id.y*.2)),m);`,
  bricks: `
  float n=mix(14.,40.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)-.5;
  vec3 c=imgP((id+.5)/n); c=floor(c*5.+.5)/5.; float r=length(f);
  c*=1.+ss(.3,.27,r)*((f.y-f.x)*.5+.06)-ss(.27,.31,r)*ss(.36,.31,r)*.25;
  c*=ss(.5,.46,max(abs(f.x),abs(f.y)))*.25+.75;
  col=c*(1.+.15*uAmt*sin(th*2.-length(id/n)*8.));`,
  super8: `
  vec2 q=p*1.12+(vec2(lnoise(vec2(1.,3.),2.),lnoise(vec2(6.,2.),7.))-.5)*.015*uAmt;
  vec3 c=imgP(q); c=mix(c,lum(c)*vec3(1.1,.95,.75),.4); c*=1.+(hash1(floor(uPh*18.))-.5)*.12*uAmt;
  vec2 dd=abs(q)-vec2(CA,1.)*.5*vec2(.86,.92); float sd=length(max(dd,0.))+min(max(dd.x,dd.y),0.)-.02;
  col=c*ss(.004,-.004,sd);
  col=mix(col,vec3(.9,.85,.7),step(abs(p.x+CA*.47)-.016,0.)*step(abs(fract(p.y*2.+.5)-.5)-.12,0.)*.9);
  col+=(h21(floor(uv*uRes/2.)+floor(uPh*24.))-.5)*.08*uAmt;`,

  /* ---- organic ---- */
  marble: `
  vec2 q=p*1.5*SC;
  for(int i=0;i<3;i++){ float fi=float(i)*3.; q+=(vec2(lnoise(q*1.3,fi),lnoise(q*1.3+7.,fi+1.))-.5)*uAmt*.8; }
  col=imgP(q/(1.5*SC));`,
  oilslick: `
  vec3 c=imgP(p); float l=lum(c);
  vec3 ir=.5+.5*cos(TAU*(l*2.+lnoise(p*2.*SC,3.)*1.5*uAmt+uPh+vec3(0.,.33,.67)));
  col=mix(c,ir*(.35+.9*l),.35+.6*uAmt);`,
  droplets: `
  col=blurP(p,.012)*.85;
  for(int L=0;L<2;L++){ float fl=float(L); float n=5.*SC*(1.+fl*.7); vec2 q=p*n+fl*3.7; vec2 id=floor(q); vec2 f=fract(q)-.5;
    float h=h21(id+fl*9.); vec2 o=(h22(id+2.)-.5)*.5; float r=(.12+.2*h)*(.75+.25*sin(th+h*TAU)); float d=length(f-o);
    if(d<r && h>.35){ vec2 nr=(f-o)/r;
      col=imgP(p-nr*r/n*1.6*uAmt)*1.08*(.75+.25*ss(1.,.8,d/r))+pow(max(0.,1.-length(nr-vec2(-.35,.35))),3.)*.5; } }`,
  inkbleed: `
  vec3 c=imgP(p); float n=lnoise(p*4.*SC,2.)*.6+fbm(vec3(p*14.,uSeed))*.4; float k=.35+.3*uAmt*sin(th);
  col=mix(mix(uPal[0],vec3(.05,.05,.12),.5),vec3(.96,.94,.9),ss(k-.06,k+.06,lum(c)+(n-.5)*.7*uAmt));
  col=mix(col,col*c*1.6,.25);`,
  drips: `
  float n=floor(mix(10.,40.,uScale)); float x=uv.x*n; float h=hash1(floor(x)); float w=ss(.5,.2,abs(fract(x)-.5));
  float len=uAmt*.45*(.3+.7*h)*(.5+.5*sin(th*(1.+floor(h*2.))+h*TAU));
  col=img(vec2(uv.x,uv.y+len*w*ss(1.,0.,uv.y)*.8));
  col*=1.-.15*w*ss(len,0.,1.-uv.y);`,
  bubbles: `
  col=imgP(p);
  for(int L=0;L<3;L++){ float fl=float(L); float n=(4.+2.*fl)*SC; float x=p.x*n+fl*.37; float h=hash1(floor(x)+fl*17.);
    float yy=fract(p.y*.6-uPh*(1.+fl)+h);
    vec2 d=vec2(fract(x)-.5+.2*sin(th+h*TAU),(yy-.5)*n/.6); float r=.18+.2*h; float dl=length(d);
    if(dl<r && h>.3){ vec2 nr=d/r; float e=dl/r;
      col=mix(imgP(p-nr*e*e*.05*uAmt),.5+.5*cos(TAU*(e*1.5+h+vec3(0.,.33,.67))),ss(.7,1.,e)*.5*uAmt)+pow(max(0.,1.-length(nr-vec2(-.4,.4))),4.)*.6; } }`,
  tide: `
  float lvl=-.05+.25*sin(th)*uAmt+.02*sin(p.x*10.*SC+th*2.)+.01*sin(p.x*23.-th*3.);
  if(p.y<lvl){ float dp=lvl-p.y;
    col=imgP(vec2(p.x+sin(dp*50.-th*2.)*.01*uAmt,p.y))*vec3(.45,.75,.95)*(1.-dp*.6)+ss(.012,0.,dp)*.5; }
  else col=imgP(p);`,
  veins: `
  float n=abs(lnoise(p*3.*SC,2.)-.5)*2., n2=abs(lnoise(p*7.*SC,6.)-.5)*2.;
  float v=ss(.08,0.,n)+ss(.05,0.,n2)*.6;
  col=imgP(p)*(1.-.35*uAmt)+mix(vec3(1.,.15,.2),pal(.9),.4)*v*uAmt*(.6+.4*sin(th*2.-length(p)*8.))*1.2;`,
  smear: `
  vec2 dir=normalize(vec2(lnoise(p*2.*SC,1.),lnoise(p*2.*SC+5.,3.))-.5+1e-4); vec3 a=vec3(0.);
  for(int i=0;i<14;i++){ a+=imgP(p+dir*(float(i)/13.-.5)*uAmt*.14); }
  col=a/14.;`,
  wind: `
  vec3 a=vec3(0.); float tw=0.; vec2 d=vec2(cos(uAng),sin(uAng));
  float len=uAmt*.2*SC*(.6+.4*lnoise(vec2(p.y*6.,1.),4.));
  for(int i=0;i<16;i++){ float f=float(i)/15.; vec3 s=imgP(p-d*len*f); float w=(1.-f)*(.3+lum(s)); a+=s*w; tw+=w; }
  col=mix(imgP(p),a/tw,.85);`,
  magma: `
  float n=abs(lnoise(p*2.5*SC,3.)-.5)*2., n2=abs(lnoise(p*6.*SC+3.,8.)-.5)*2.;
  float cr=ss(.14,0.,n)+ss(.08,0.,n2)*.5;
  vec3 c=imgP(p); c=mix(c,vec3(lum(c))*vec3(.35,.3,.3),.6*uAmt);
  col=c*(1.-.4*cr*uAmt)+mix(vec3(1.,.3,0.),vec3(1.,.85,.3),clamp(cr,0.,1.))*cr*uAmt*(.8+.2*sin(th*2.))*1.3;`,
  cells: `
  float n=4.*SC; vec2 q=p*n; vec2 i=floor(q), f=fract(q); float md=9., md2=9.; vec2 mc=vec2(0.);
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){ vec2 g=vec2(float(x),float(y)); vec2 o=.5+.4*sin(th+TAU*h22(i+g)); vec2 r=g+o-f; float d=dot(r,r);
    if(d<md){ md2=md; md=d; mc=i+g+o; } else if(d<md2) md2=d; }
  vec2 cc=mc/n; float e=sqrt(md2)-sqrt(md);
  col=imgP(cc+(p-cc)*(1.-.5*uAmt))*mix(.3,1.,ss(0.,.12,e));
  col+=pal(.85)*ss(.12,.04,sqrt(md))*.35+pal(.7)*ss(.1,0.,e)*.25;`,

  /* ---- solid: the picture as a thing in space ---- */
  cylinder: `
  float R=.42*min(CA,1.)*mix(.7,1.2,uScale); float x=p.x/R;
  if(abs(x)<1.){ float a=asin(x); float z=cos(a);
    col=texture2D(uTex,mir(vec2((a+th)/3.14159265,p.y+.5))).rgb*(.35+.75*z)+pow(z,20.)*.12*uAmt; }
  else col=imgP(p)*.15;`,
  flipcard: `
  float c=cos(th), ac=max(abs(c),1e-3); float x=p.x/ac;
  vec2 q=vec2(x,p.y*(1.+x*sin(th)*.5*uAmt))/(.8*mix(.8,1.15,uScale)); vec2 b=vec2(CA,1.)*.5;
  if(abs(q.x)<b.x && abs(q.y)<b.y) col=(c>0. ? imgP(q) : imgP(vec2(-q.x,q.y)).bgr)*(.45+.55*ac);
  else col=imgP(p)*.12;`,
  carousel: `
  col=imgP(p)*.12;
  for(int j=0;j<10;j++){ float k=mod(float(j),5.); float a=th+k*TAU/5.; float z=cos(a);
    if((j<5 && z<0.) || (j>=5 && z>=0.)){ float s=(.55+.25*z)*SC;
      vec2 hf=vec2(.23,.31)*s*min(CA,1.)/.8; vec2 q=(p-vec2(sin(a)*.34*CA,0.))/(hf*2.);
      if(abs(q.x)<.5 && abs(q.y)<.5) col=imgP(q*vec2(.7*min(CA,1.),.95))*(.35+.65*(z*.5+.5)); } }`,
  floor: `
  float hz=.1;
  if(p.y<hz){ float dy=hz-p.y; float z=.25/dy;
    col=texture2D(uTex,mir(vec2(p.x*z*1.2+.5,z*.6*SC+uPh*2.))).rgb*ss(0.,.12,dy); }
  else col=blurP(p,.02)*.5;
  col+=pal(.9)*exp(-abs(p.y-hz)*40.)*.4*uAmt;`,
  corridor: `
  vec2 q=rot(uAng)*p; vec2 a=abs(q)/vec2(max(CA,1.)*.9,1.); float d=max(a.x,a.y)+1e-4; float z=.3*SC/d;
  float u=a.x>a.y ? q.y/q.x : q.x/q.y;
  col=texture2D(uTex,mir(vec2(u*.5+.5,z*.5+uPh*2.))).rgb*ss(0.,.3,d)*(a.x>a.y ? .75 : 1.);
  col=mix(pal(.15)*.4,col,ss(0.,.25,d))+pal(.9)*ss(.12,0.,d)*.3*uAmt;`,
  waveplane: `
  float z=1./(1.25-p.y*1.4); float x=p.x*z; float h=sin(x*6.*SC+th)*sin(z*5.-th)*.06*uAmt;
  col=imgP(vec2(x*.6,(z-1.3)*.5+h))*(.8+h*5.)*ss(4.5,2.,z);`,
  doors: `
  float o=uAmt*.5*(.5-.5*cos(th))*CA*.5; float s=sign(p.x); float x=abs(p.x);
  if(x>o) col=imgP(vec2(p.x-s*o,p.y))*(1.-.4*ss(.03,0.,x-o));
  else col=(blurP(p*.85,.02)*.5+pal(.85)*.25)*(.6+.4*x/max(o,1e-3));`,
  iris: `
  float R=mix(.75,.08,uAmt*(.5-.5*cos(th)))*min(CA,1.)*SC; float a=atan(p.y,p.x)+(1.-R)*1.2;
  float seg=TAU/7.; float aa=mod(a,seg)-seg*.5; float d=length(p)*cos(aa);
  col=mix(pal(.6)*(.1+.14*fract(a/seg)),imgP(p),ss(R,R-.004,d));`,
  zigzag: `
  float n=floor(mix(3.,8.,uScale)); vec2 g=uv*n; vec2 f=fract(g); vec2 dir=mod(floor(g),2.)*2.-1.; float a=uAmt*(.5+.5*sin(th));
  col=img(uv+vec2(dir.y*(f.y-.5),dir.x*(f.x-.5))*a*.02)*(1.+(dir.x*(f.x-.5)+dir.y*(f.y-.5))*a*.7-a*.15);
  col*=1.-.25*a*(ss(.03,0.,f.x)+ss(.03,0.,f.y));`,
  blocks: `
  float n=mix(10.,34.,uScale); vec2 g=p*n; vec2 id=floor(g); float hit=0.; col=vec3(0.);
  for(int jj=0;jj<5;jj++){ vec2 cid=id-vec2(0.,4.-float(jj)); vec3 cc=imgP((cid+.5)/n);
    float hg=lum(cc)*uAmt*4.*(.7+.3*sin(th-cid.x*.3));
    if(hit<.5 && g.y>=cid.y && g.y<cid.y+1.+hg){ col=cc*(g.y>=cid.y+hg ? 1. : .55); hit=1.; } }
  vec2 f=fract(g); col*=1.-.2*ss(.44,.5,abs(f.x-.5));`,
  pagecurl: `
  float t=(.5-.5*cos(th))*uAmt; float cx=mix(CA*.5+.1,-CA*.5-.1,t); float R=.08*SC; float d=p.x-cx;
  if(d<0.) col=imgP(p);
  else if(d<R){ float a=asin(d/R); col=imgP(vec2(cx+a*R,p.y))*(1.-.4*d/R);
    float xb=cx+(3.14159265-a)*R; if(xb<CA*.5) col=mix(col,vec3(lum(imgP(vec2(xb,p.y))))*.5+.45,.92); }
  else col=blurP(p,.01)*.45*(1.-.4*ss(R*2.5,R,d));`,
  ribbon: `
  float y0=.18*sin(p.x*4.*SC+th)*uAmt; float tw=cos(p.x*3.*SC-th); float yy=(p.y-y0)/(.22*max(abs(tw),.08));
  if(abs(yy)<1.){ col=texture2D(uTex,mir(vec2(uv.x+uPh*2.,.5+yy*.35*sign(tw)))).rgb*(.45+.55*abs(tw)); if(tw<0.) col=col.gbr*.8; }
  else col=imgP(p)*.15;`,

  /* ---- op: pattern and optical art ---- */
  moire: `
  float n=mix(40.,110.,uScale);
  float a=sin((rot(.3*sin(th)*uAmt+uAng)*p).y*n*3.14159265);
  float b=sin(length(p-vec2(.1*sin(th),.1*cos(th)))*n*3.14159265);
  vec3 c=imgP(p); col=mix(c*.25,c*1.3,ss(-.2,.2,a*b));`,
  zebra: `
  float l=lum(imgP(p));
  float s=sin((rot(uAng)*p).y*mix(30.,90.,uScale)*3.14159265+(l-.5)*uAmt*12.+th);
  col=mix(uPal[0]*.2,mix(vec3(.96),uPal[4],.4),ss(-.15,.15,s));`,
  sunburst: `
  float a=atan(p.y,p.x); float n=floor(mix(6.,20.,uScale)); float x=(a/TAU+.5)*n+uPh*2.;
  vec3 c=imgP(p);
  col=mod(floor(x),2.)<.5 ? c : mix(c,pal(.85)*lum(c)*1.8+pal(.6)*.15,uAmt);
  col*=1.-.2*ss(.45,.5,abs(fract(x)-.5));`,
  weave: `
  float n=mix(6.,20.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)-.5; float over=mod(id.x+id.y,2.);
  float al=over<.5 ? f.x : f.y; float ac=over<.5 ? f.y : f.x;
  col=imgP(p+vec2(sin(th+id.y),cos(th+id.x))*.006*uAmt)*(.55+.55*cos(al*3.14159265))*ss(.5,.42,abs(ac));`,
  hatch: `
  float l=lum(imgP(p)); float n=mix(50.,120.,uScale)*3.14159265; float w=.12*uAmt*sin(th); float ink=0.;
  ink=max(ink,step(l,.75)*ss(.2,.5,sin((rot(.6+w)*p).y*n)));
  ink=max(ink,step(l,.5)*ss(.2,.5,sin((rot(-.6-w)*p).y*n)));
  ink=max(ink,step(l,.28)*ss(0.,.4,sin(p.y*n)));
  col=mix(vec3(.95,.93,.87),uPal[0]*.35,ink);`,
  stipple: `
  vec2 g=floor(uv*uRes/(1.5+uScale*3.));
  col=mix(vec3(.95,.93,.88),uPal[0]*.3,step(lum(imgP(p))*1.05,h21(g+floor(uPh*8.)*step(.3,uAmt))));`,
  bands: `
  vec3 c=imgP(p); float k=lum(c)*mix(3.,10.,uScale)+uPh*2.;
  col=mod(floor(k),2.)<.5 ? c : mix(c,1.-c,uAmt);
  col*=1.-.3*ss(.46,.5,abs(fract(k)-.5));`,
  chevron: `
  float n=mix(4.,14.,uScale); float k=(p.y+abs(fract(p.x*n)-.5)/n)*n*1.5+uPh*2.;
  col=imgP(p+vec2((mod(floor(k),2.)*2.-1.)*uAmt*.05*sin(th),0.));
  col*=1.-.25*ss(.44,.5,abs(fract(k)-.5));`,
  scales: `
  float n=mix(5.,16.,uScale); vec2 g=p*n; float sh=mod(floor(g.y),2.)*.5; g.x+=sh; vec2 id=floor(g);
  float d=length((fract(g)-vec2(.5,1.))*vec2(1.,.9));
  col=imgP(vec2(id.x+.5-sh,id.y+.5)/n)*(ss(.75,.3,d)*.5+.6)*(1.+.2*uAmt*sin(th*2.-id.y*.6+id.x*.3))*(1.-.5*ss(.7,.8,d));`,
  brick: `
  float n=mix(4.,12.,uScale); vec2 g=p*vec2(n,n*2.); float dirn=mod(floor(g.y),2.)*2.-1.; g.x+=dirn*(.25+uPh);
  vec2 f=fract(g);
  col=mix(vec3(.08),imgP(p+vec2(dirn*.03*uAmt*sin(th),0.))*(.85+.3*(f.y-.5)),ss(0.,.06,f.x)*ss(0.,.1,f.y));`,
  argyle: `
  float n=mix(4.,12.,uScale); vec2 q=rot(.785)*p*n; vec2 id=floor(q); vec2 f=fract(q)-.5; float par=mod(id.x+id.y,2.);
  float s=1.-.5*uAmt*(.5+.5*sin(th+par*3.14159265));
  col=imgP(rot(-.785)*(id+.5+f*s)/n)*(par<.5 ? 1. : .8)*ss(.5,.46,max(abs(f.x),abs(f.y)));`,
  pluses: `
  float n=mix(10.,36.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=abs(fract(g)-.5); vec3 c=imgP((id+.5)/n);
  float sz=.42*sqrt(lum(c)+.05)*(1.-.4*uAmt*(.5+.5*sin(th*2.-length(id/n)*9.)));
  col=mix(uPal[0]*.1,c*1.25,max(step(f.x,.1)*step(f.y,sz),step(f.y,.1)*step(f.x,sz)));`,
  target: `
  float par=mod(floor(length(p)*mix(4.,14.,uScale)-uPh*2.),2.);
  vec3 c=imgP(p*(1.+(par*2.-1.)*uAmt*.1));
  col=par<.5 ? c : mix(c,c.gbr,uAmt*.7);`,
  circlelines: `
  float l=lum(imgP(p));
  float s=sin(length(p)*mix(60.,160.,uScale)*3.14159265-th*2.);
  col=mix(uPal[0]*.15,mix(vec3(.96,.94,.88),uPal[4],.3),ss(-.2,.2,s+l*2.-1.));`,

  /* ---- beam: stage lighting ---- */
  spotlights: `
  vec3 c=imgP(p); vec3 lc=vec3(0.);
  for(int k=0;k<4;k++){ float fk=float(k); vec2 q=rot(.5*sin(th*(1.+mod(fk,2.))+fk*1.7)*(.4+uAmt))*(p-vec2((fk/3.-.5)*CA*.9,.55));
    lc+=mix(pal(.5+.5*fract(fk*.37)),vec3(1.),.3)*ss(.22*SC,0.,abs(q.x)/max(-q.y,1e-3))*step(q.y,0.)*exp(q.y*.6); }
  col=c*(.25+lc*1.4)+lc*.18*uAmt;`,
  flashlight: `
  float d=length(p-vec2(sin(th)*CA*.3,sin(th*2.)*.25)); float m=ss(.3*SC,.12*SC,d);
  col=imgP(p)*(.06+1.2*m*(.6+uAmt*.6))+vec3(1.,.95,.8)*m*.05;`,
  gobo: `
  float r=length(p)/min(CA,1.); float a=atan(p.y,p.x);
  float m=step(0.,sin(a*6.+th))*step(0.,sin(r*40.*SC-th*2.)+.3)*ss(.5,.46,r)*ss(.06,.1,r);
  col=imgP(p)*(.18+1.3*m)+pal(.85)*m*.12*uAmt;`,
  uv: `
  vec3 c=imgP(p); float l=lum(c); float q=floor(l*5.)/4.;
  vec3 neon=q<.25 ? vec3(.05,0.,.2) : q<.5 ? vec3(.5,0.,1.) : q<.75 ? vec3(1.,.1,.7) : q<1. ? vec3(.1,1.,.6) : vec3(1.,1.,.3);
  col=mix(c,neon*(.8+.2*sin(th+l*6.))+vec3(.6,.2,1.)*ss(.1,.4,edgeP(p,.003)),.4+.6*uAmt);`,
  neonsign: `
  float fl=mix(1.,step(.25,hash1(floor(uPh*16.)))*.8+.2,uAmt*.8);
  vec3 g=pal(.55+.45*sin(p.x*3.+th)); g/=max(max(g.r,g.g),max(g.b,.2));
  col=imgP(p)*.08+g*(ss(.07,.3,edgeP(p,.003*SC))*1.6+ss(.02,.3,edgeP(p,.012*SC))*.35)*fl;`,
  windowlight: `
  vec2 q=rot(-.5+uAng)*p;
  float m=ss(.35,.65,.5+.5*sin(q.y*mix(10.,30.,uScale)+sin(th)*1.5))*ss(-.6,.2,q.x+.3*sin(th));
  col=imgP(p)*(.3+1.1*m*(.5+uAmt))*mix(vec3(1.),vec3(1.,.9,.7),m);`,
  rainbow: `
  vec3 c=imgP(p); vec2 q=rot(.5+uAng)*p; float pos=q.x-(uPh*2.4-1.2); float band=ss(.25*SC,0.,abs(pos));
  col=c+(.5+.5*cos(TAU*(pos*2./SC+q.y*.5+vec3(0.,.33,.67))))*band*band*uAmt*.9*(.5+lum(c));`,
  curtains: `
  float x=p.x*3.*SC+lnoise(vec2(p.x*2.,p.y*.5),2.)*2.;
  float f=pow(.5+.5*sin(x*3.+th+lnoise(vec2(p.x*4.,1.),5.)*4.),3.);
  col=imgP(p)*(1.-.35*uAmt)+mix(vec3(.1,1.,.5),pal(.8),.5)*f*ss(-.5,.4,p.y)*uAmt*.9+vec3(.6,.2,1.)*f*f*ss(0.,.5,p.y)*.3*uAmt;`,
  fireworks: `
  col=imgP(p)*(1.-.5*uAmt);
  for(int b=0;b<3;b++){ float fb=float(b); float t=fract(uPh+fb/3.);
    vec2 q=p-vec2((hash1(fb*5.1)-.5)*CA*.6,(hash1(fb*9.7)-.3)*.5-t*t*.1); float R=(1.-exp(-t*5.))*.3*SC;
    float a=atan(q.y,q.x); float ai=floor((a/TAU+.5)*28.); float hh=hash1(ai+fb*31.); float an=(ai+.5)/28.*TAU-3.14159265;
    float d=length(q-R*(.6+.4*hh)*vec2(cos(an),sin(an)));
    col+=mix(pal(.9),.5+.5*cos(TAU*(fb*.33+vec3(0.,.33,.67))),.6)*min(.0008/(d*d+.0002),2.)*(1.-t)*(1.-t)*uAmt; }`,
  glitter: `
  col=imgP(p); vec2 g=floor(uv*uRes/(3.+uScale*5.)); float h=h21(g);
  col+=mix(vec3(1.),pal(.9),.4)*pow(.5+.5*sin(th*(1.+floor(h*4.))+h*TAU),14.)*step(.82-.25*uAmt,h21(g+3.))*(.4+lum(col))*1.6;`,
  discolights: `
  vec3 L=vec3(0.);
  for(int k=0;k<5;k++){ float fk=float(k);
    vec2 o=vec2(sin(th*(1.+mod(fk,2.))+fk*2.1)*CA*.4,cos(th*(1.+mod(fk+1.,3.))+fk*1.3)*.4); vec2 d=p-o;
    L+=(.5+.5*cos(TAU*(fk*.2+vec3(0.,.33,.67))))*exp(-dot(d,d)*10./SC); }
  col=imgP(p)*(.25+L*1.3*(.5+uAmt));`,
  lightpaint: `
  float g=0.;
  for(int i=0;i<48;i++){ float f=float(i)/48.; float s=(uPh+f*.35)*TAU;
    vec2 d=p-vec2(sin(s*3.+uAng)*CA*.38,sin(s*2.)*.38); g+=.00035*SC/(dot(d,d)+.00012)*f; }
  col=imgP(p)*(1.-.5*uAmt)+mix(vec3(1.,.8,.4),pal(.9),.5)*min(g,3.)*uAmt*.6;`,

  /* ---- warp ---- */
  twirl: `
  float r=length(p);
  col=imgP(rot(uAmt*2.5*cos(th)*log(r*4./SC+.3))*p);`,
  pinch: `
  float t=clamp(length(p)/(.5*SC),0.,1.);
  col=imgP(p*mix(pow(t+1e-3,uAmt*.8*sin(th)),1.,ss(.7,1.,t)));`,
  stretch: `
  vec2 d=vec2(cos(uAng),sin(uAng)); float s=dot(p,d); float line=.25*sin(th)*SC;
  col=imgP(p-d*(s-line)*ss(0.,.02,s-line)*uAmt);`,
  slitscan: `
  col=imgP(rot(.3*sin(th-uv.y*4.*uAmt))*p*(1.+.15*sin(th-uv.y*6.*uAmt+1.)));`,
  glassblocks: `
  float n=mix(4.,14.,uScale); vec2 g=p*n; vec2 id=floor(g); vec2 f=fract(g)-.5; float e=max(abs(f.x),abs(f.y));
  col=imgP(p+(h22(id)-.5)*.06*uAmt*(1.+.5*sin(th+h21(id)*TAU))+f*abs(f)*uAmt/n);
  col=col*(1.-.35*ss(.42,.5,e))+ss(.46,.5,e)*.12*(.5+.5*sin(th+id.x+id.y));`,
  frosted: `
  vec2 g=floor(uv*uRes/2.);
  vec2 o=(vec2(h21(g),h21(g+7.))-.5)*.05*uAmt*(.7+.3*sin(th));
  col=imgP(p+o+(vec2(lnoise(p*5.*SC,1.),lnoise(p*5.*SC+3.,4.))-.5)*.03*uAmt)*1.03+.03;`,
  fluted: `
  float n=mix(10.,50.,uScale); vec2 q=rot(uAng)*p; float f=fract(q.x*n)-.5;
  col=imgP(p+rot(-uAng)*vec2(sin(f*3.14159265)*uAmt*1.8/n+.015*uAmt*sin(th+floor(q.x*n)*.4),0.))*(.9+.2*cos(f*TAU));`,
  bend: `
  float k=uAmt*1.2*sin(th); vec2 q=rot(uAng)*p; q.y+=k*q.x*q.x*1.2; q.x*=1.+k*q.y*.4;
  col=imgP(rot(-uAng)*q);`,
  zoomsteps: `
  float m=mix(3.,9.,uScale); float d=max(abs(p.x)/(CA*.5),abs(p.y)/.5)*m; float k=floor(d);
  col=imgP(p*(1.-k*.07*uAmt*(1.+.5*sin(th+k*.8))));
  col*=1.-.3*ss(.46,.5,abs(fract(d)-.5));`,
  rollers: `
  float n=floor(mix(3.,12.,uScale)); float y=uv.y*n; float i=floor(y); float f=fract(y)*2.-1.; float a=asin(clamp(f,-1.,1.));
  vec2 tc=cov(vec2(uv.x,(i+.5)/n)); tc.y+=a/3.14159265*.5/n+(mod(i,2.)*2.-1.)*sin(th)*.1*uAmt;
  col=texture2D(uTex,mir(tc)).rgb*(.35+.75*cos(a));`,
  twiststrips: `
  float n=floor(mix(6.,24.,uScale)); float y=uv.y*n; float i=floor(y); float f=fract(y)-.5;
  float c=cos(th+i*uAmt); float ac=max(abs(c),1e-3);
  if(abs(f)<ac*.5) col=img(vec2(uv.x,(i+.5+f/c)/n))*(.4+.6*ac);
  else col=uPal[0]*.06;`,
  flyeye: `
  float n=floor(mix(3.,10.,uScale)); vec2 g=p*n; vec2 id=floor(g+.5); vec2 f=g-id; float d=length(f);
  col=imgP(f*vec2(max(CA,1.),1.)*(1.+d*d)+id/n*.5*uAmt+vec2(sin(th),cos(th))*.03*uAmt);
  col*=ss(.5,.44,max(abs(f.x),abs(f.y)))*(1.-d*.4);`,
  cellspin: `
  float n=floor(mix(3.,10.,uScale)); vec2 g=p*n+.5; vec2 id=floor(g); vec2 f=fract(g)-.5;
  float a=th*(mod(id.x+id.y,2.)*2.-1.);
  col=imgP((id+rot(a)*f*(1.-.3*abs(sin(a*2.))*uAmt))/n)*ss(.5,.46,max(abs(f.x),abs(f.y)));`,
  quake: `
  float st=floor(uPh*24.);
  vec2 o=(vec2(hash1(st),hash1(st+9.))-.5)*uAmt*.05*(.5+.5*sin(th*2.))*SC;
  col=vec3(imgP(p+o).r,imgP(p+o*.6).g,imgP(p-o*.4).b);`,

  /* ---- motion ---- */
  scroll: `
  vec2 dir=floor(vec2(cos(uAng),sin(uAng))*1.4+.5);
  col=imgS(uv,uPh*2.*dir)*(1.+.08*uAmt*sin(th));`,
  spin: `
  col=imgP(rot(th)*p*mix(1.,.55,uAmt)/mix(.8,1.25,uScale));`,
  pendulum: `
  col=imgP(rot(.5*uAmt*sin(th))*(p*.92-vec2(0.,.5))+vec2(0.,.5));`,
  heartbeat: `
  float f=fract(uPh*(1.+floor(uScale*3.99))); float k=exp(-f*14.)+.7*exp(-pow((f-.22)*14.,2.));
  col=imgP(p*(1.-.08*uAmt*k))*(1.+.15*k*uAmt)+vec3(.2,0.,0.)*k*uAmt*.5;`,
  bounceball: `
  float R=.2*SC*min(CA,1.)/.8;
  vec2 c=vec2((abs(fract(uPh+.25)*2.-1.)-.5)*max(CA-2.*R,0.),abs(sin(th*1.5))*max(1.-2.*R,0.)-.5+R);
  vec2 q=(p-c)/R; float d=dot(q,q);
  col=imgP(p)*.14*(1.-.5*exp(-dot(p-vec2(c.x,-.5),p-vec2(c.x,-.5))*30.));
  if(d<1.){ float z=sqrt(1.-d); col=imgP(q*.5*min(CA,1.)*.9)*(.45+.7*z)+pow(max(0.,1.-length(q-vec2(-.35,.4))),3.)*.35*uAmt; }`,
  zoomloop: `
  float S=1.+2.*uAmt+SC*.5;
  col=mix(imgP(p*exp(-uPh*log(S))),imgP(p*exp(-(uPh-1.)*log(S))),uPh);`,
  clockwipe: `
  float a=fract(atan(p.x,p.y)/TAU+.5); float w=fract(uPh*2.);
  vec3 A=imgP(p); vec3 B=mix(1.-A,pal(lum(A)),.5); float m=step(a,w);
  col=uPh<.5 ? mix(A,B,m*uAmt) : mix(mix(A,B,uAmt),A,m);
  col+=ss(.006,0.,abs(a-w))*.4;`,
  jumpcut: `
  float st=mod(floor(uPh*floor(mix(4.,16.,uScale))),4.);
  vec2 o=st<1. ? vec2(0.) : st<2. ? vec2(.12,.06) : st<3. ? vec2(-.1,.1) : vec2(.05,-.12);
  float z=st<1. ? 1. : st<2. ? .6 : st<3. ? .45 : .75;
  col=imgP(p*mix(1.,z,uAmt)+o*uAmt);`,
  stutter: `
  float n=floor(mix(6.,20.,uScale)); float t=floor(uPh*n)/n*TAU;
  col=imgP(rot(.15*uAmt*sin(t))*p*(1.-.2*uAmt*(.5+.5*cos(t)))+vec2(sin(t),sin(t*2.))*.06*uAmt);`,
  filmroll: `
  vec2 j=vec2((lnoise(vec2(2.,5.),3.)-.5)*.01*uAmt,0.);
  col=imgS(uv+j,vec2(0.,uPh*2.));
  col*=ss(.01,.022,abs(fract(cov(uv).y+uPh*2.+.5)-.5));
  col=mix(col,vec3(.02),step(.47,abs(uv.x-.5))*step(.3,abs(fract(uv.y*6.+uPh*4.)-.5)));
  col*=1.+(hash1(floor(uPh*18.))-.5)*.1*uAmt;`,
  rowscroll: `
  float n=floor(mix(3.,12.,uScale)); float i=floor(uv.y*n);
  col=imgS(uv,vec2((mod(i,2.)*2.-1.)*uPh*2.*floor(1.+uAmt*2.),0.));
  col*=1.-.3*ss(.46,.5,abs(fract(uv.y*n)-.5));`,
  parallax: `
  col=imgP(p);
  for(int k=0;k<5;k++){ float fk=float(k); vec3 s=imgP(p+vec2(sin(th),cos(th)*.4)*uAmt*.03*(fk-2.));
    col=mix(col,s,ss(fk/5.-.02,fk/5.+.05,lum(s))); }`,
  /* ---- shine: black glass, crystal and metal that mirror the picture ---- */
  obsidian: `
  vec2 w=(vec2(lnoise(p*1.5,1.),lnoise(p*1.5+4.,5.))-.5)*.25;
  voro((p+w)*5.*SC,.38); float h=h21(vId);
  vec3 nf=normalize(vec3((h22(vId+3.)-.5)*1.2+.3*vec2(sin(th+h*TAU),cos(th+h*9.)),1.));
  vec3 nb=normalize(vec3(-vR*2.2*(1.+.6*sin(length(vR)*9.+h*6.))+(vec2(lnoise(p*9.*SC,7.),lnoise(p*9.*SC+3.,9.))-.5)*.6,.7));
  vec3 n=h>.6 ? nf : nb;
  col=gloss(p,n,uAmt,th);
  if(h>.6) col+=vec3(.45)*pow(max(dot(nf,normalize(vec3(cos(th),sin(th),.9))),0.),6.)*.6;
  col+=ss(.07,0.,vE)*(.1+.5*pow(1.-clamp(n.z,0.,1.),2.))*vec3(.9,.95,1.);`,
  crystal: `
  voro(p*6.*SC,.3); float h=h21(vId);
  vec3 nf=normalize(vec3((h22(vId+3.)-.5)*1.5+.5*vec2(sin(th+h*TAU),cos(th*(1.+floor(h*2.))+h*9.)),1.));
  col=gloss(p,nf,uAmt*.8,th)+vec3(.6)*pow(max(dot(nf,normalize(vec3(cos(th),sin(th),.9))),0.),10.);
  float e=ss(.05,0.,vE);
  col=col*(1.-e*.6)+(.5+.5*cos(TAU*(vE*10.+h+vec3(0.,.33,.67))))*e*.45;`,
  liquidglass: `
  vec2 q=p*2.5*SC; float e=.06;
  float h0=lnoise(q,1.)+.4*lnoise(q*2.3,5.);
  float hx=lnoise(q+vec2(e,0.),1.)+.4*lnoise((q+vec2(e,0.))*2.3,5.);
  float hy=lnoise(q+vec2(0.,e),1.)+.4*lnoise((q+vec2(0.,e))*2.3,5.);
  col=gloss(p,normalize(vec3(h0-hx,h0-hy,.04)),uAmt,th)+pow(1.-abs(sin(h0*TAU*2.)),10.)*.35*vec3(.9,.95,1.);`,
  foil: `
  vec2 q=p*4.*SC; float e=.03;
  #define FH(a) (abs(fbm(vec3(a,uSeed))-.5)*2.+.5*abs(fbm(vec3((a)*2.7,uSeed+3.))-.5)+.25*lnoise((a)*.6,2.))
  float h0=FH(q), hx=FH(q+vec2(e,0.)), hy=FH(q+vec2(0.,e));
  vec3 n=normalize(vec3(h0-hx,h0-hy,.03)); vec3 r=reflect(vec3(0.,0.,-1.),n);
  vec3 L=normalize(vec3(cos(th),sin(th),.8)); vec3 env=imgP(p*.5+r.xy*.4);
  col=mix(vec3(lum(env)),env,.6)*.5+(.5+.5*cos(TAU*(n.x*1.5+n.y*1.1+uPh+vec3(0.,.33,.67))))*.3*uAmt
    +pow(max(dot(r,L),0.),30.)*1.2+pow(max(dot(n,L),0.),4.)*.25;`,
  pearls: `
  float m=7.*SC; vec2 q=p*m; vec2 r2=vec2(1.,1.7320508); vec2 hh=r2*.5;
  vec2 a=mod(q,r2)-hh; vec2 b=mod(q-hh,r2)-hh; vec2 g=dot(a,a)<dot(b,b)?a:b; vec2 id=q-g;
  float R=.46*(.9+.1*sin(th+h21(floor(id*3.+.5))*TAU)); float d=length(g)/R;
  if(d<1.) col=gloss(id/m+g*.02,vec3(g/R,sqrt(1.-d*d)),uAmt,th)*(ss(1.,.9,d)*.9+.1);
  else col=vec3(.01);`,
  diamond: `
  voro(p*5.*SC,.25); float h=h21(vId);
  vec3 nf=normalize(vec3((h22(vId+3.)-.5)*1.8+.6*vec2(sin(th+h*TAU),cos(th+h*9.)),1.));
  float f=max(dot(nf,normalize(vec3(cos(th),sin(th),.9))),0.);
  vec3 env=imgP(p*.4+reflect(vec3(0.,0.,-1.),nf).xy*.5);
  vec3 rb=.5+.5*cos(TAU*(h+f*2.+vec3(0.,.33,.67))); float e=ss(.04,0.,vE);
  col=(mix(env,vec3(lum(env)),.5)*.8+vec3(pow(f,6.))*1.1+rb*pow(f,3.)*.5*uAmt+.12)*(1.-e*.5)+rb*e*.3*uAmt;`,
  blackwater: `
  vec2 gr=vec2(0.);
  for(int i=0;i<4;i++){ float fi=float(i); vec2 d=p-vec2(sin(fi*2.4+uSeed)*CA*.5,cos(fi*1.7)*.5); float r=length(d)+1e-4;
    gr+=d/r*cos(r*22.*SC-th*(2.+mod(fi,2.))+fi)*exp(-r*1.2); }
  col=gloss(p,normalize(vec3(gr*.35*(.4+uAmt),1.)),uAmt,th);`,
  gem: `
  vec2 q=p*mix(5.,14.,uScale); q.x+=q.y*.5773; vec2 id=floor(q); vec2 f=fract(q); float t2=step(f.x+f.y,1.); float h=h21(id+t2*7.);
  vec3 nf=normalize(vec3((h22(id+t2*3.+1.)-.5)*1.6+.6*vec2(sin(th+h*TAU),cos(th*(1.+floor(h*2.))+h*5.)),1.));
  col=gloss(p,nf,uAmt*.7,th)+vec3(.6)*pow(max(dot(nf,normalize(vec3(cos(th),sin(th),.9))),0.),8.);
  col+=ss(.04,0.,min(min(f.x,f.y),abs(f.x+f.y-1.)))*.2*(.5+.5*cos(TAU*(h+vec3(0.,.33,.67))));`,
  chromeliquid: `
  vec2 q=p*1.6*SC+(vec2(lnoise(p*1.2*SC,3.),lnoise(p*1.2*SC+6.,8.))-.5)*.9*uAmt; float e=.05;
  float h0=lnoise(q,1.), hx=lnoise(q+vec2(e,0.),1.), hy=lnoise(q+vec2(0.,e),1.);
  col=chromeE(p,normalize(vec3(h0-hx,h0-hy,.03)),th);`,
  blacksilk: `
  vec2 w=(vec2(lnoise(p*1.3*SC,3.),lnoise(p*1.3*SC+6.,8.))-.5)*1.2; float h=lnoise(p*1.4*SC+w,1.);
  float l1=pow(1.-abs(sin(h*TAU*5.)),14.), l2=pow(1.-abs(sin(h*TAU*2.5+1.)),4.);
  vec3 c=imgP(p+w*.05);
  col=vec3(.015)+mix(vec3(1.),c/(lum(c)+.2),.3*uAmt)*(l1*.9+l2*.12)+(.5+.5*cos(TAU*(h*3.+vec3(0.,.33,.67))))*l1*.15;`,
  holo: `
  vec2 q=p*2.*SC; float e=.06;
  float h0=lnoise(q,1.)+.5*lnoise(q*2.1,4.);
  float hx=lnoise(q+vec2(e,0.),1.)+.5*lnoise((q+vec2(e,0.))*2.1,4.);
  float hy=lnoise(q+vec2(0.,e),1.)+.5*lnoise((q+vec2(0.,e))*2.1,4.);
  vec3 n=normalize(vec3(h0-hx,h0-hy,.05));
  col=gloss(p,n,.7,th)*.6+(.5+.5*cos(TAU*(h0*2.+n.x*1.5+n.y+uPh+vec3(0.,.33,.67))))*(.2+pow(1.-clamp(n.z,0.,1.),1.5)*1.3)*(.4+uAmt);`,
  inkmarble: `
  vec2 q=p*1.4*SC;
  for(int i=0;i<3;i++){ float fi=float(i)*3.; q+=(vec2(lnoise(q*1.3,fi),lnoise(q*1.3+7.,fi+1.))-.5)*1.1; }
  vec3 c=imgP(p);
  col=mix(mix(vec3(.96),c*.5+.6,.25*uAmt),vec3(.03),ss(.35,.8,sin((q.x+q.y*.6)*9.+lum(c)*4.*uAmt)));`,
  chromemirror: `
  vec2 m=vec2(abs(p.x),p.y); vec2 q=m*vec2(2.2,1.2)*SC; float e=.05; vec2 ex=vec2(e,0.), ey=vec2(0.,e);
  float h0=flow(q,vec2(0.,1.5),1.)+.4*sin(q.x*6.4+flow(q,vec2(0.,1.),5.)*6.);
  float hx=flow(q+ex,vec2(0.,1.5),1.)+.4*sin((q.x+e)*6.4+flow(q+ex,vec2(0.,1.),5.)*6.);
  float hy=flow(q+ey,vec2(0.,1.5),1.)+.4*sin(q.x*6.4+flow(q+ey,vec2(0.,1.),5.)*6.);
  col=chromeE(m,normalize(vec3(h0-hx,h0-hy,.04)),th)*mix(vec3(1.),vec3(1.,.82,.7),uAmt);`,
  spikes: `
  float m=mix(6.,16.,uScale); vec2 q=p*m; q.x+=mod(floor(q.y),2.)*.5; vec2 id=floor(q); vec2 g=fract(q)-.5; float d=length(g)*2.;
  float lean=.35*sin(th-length(id/m)*6.)*uAmt;
  vec3 c=chromeE(id/m,normalize(vec3(g/(length(g)+1e-3)*1.3+vec2(lean,lean*.6),.55)),th)*(1.-.45*d)+pow(max(1.-d*3.,0.),2.)*.6;
  col=mix(c,vec3(.02),ss(.92,1.,d));`,
  chromewaves: `
  vec2 o=p-vec2(0.,-.75); float r=length(o), a=atan(o.x,o.y); vec2 dr=o/(r+1e-4);
  float k=r*26.*SC-th*2., k2=a*36.+sin(th)*2.;
  vec3 n=normalize(vec3(dr*cos(k)*(.6+uAmt)+vec2(dr.y,-dr.x)*cos(k2)*.35,.6));
  col=chromeE(p,n,th)*(.55+.45*ss(-1.,1.,sin(k)+.35*sin(k2)));`,
  prismburst: `
  float r=length(p), a=atan(p.y,p.x);
  vec3 acc=vec3(0.); for(int i=0;i<10;i++){ acc+=imgP(p*(1.-uAmt*.3*float(i)/10.)); }
  col=acc/10.*.55;
  for(int L=0;L<3;L++){ float fl=float(L); float n=floor((26.+fl*14.)*SC); float x=(a/TAU+.5)*n; float h=hash1(floor(x)+fl*77.);
    float pos=fract(h+uPh*(1.+floor(h*2.)))*.8; float w=.02+.05*pos;
    float bit=ss(w,w*.4,abs(r-pos))*ss(.5,.25,abs(fract(x)-.5))*step(.35,h);
    col+=mix(vec3(1.),.5+.5*cos(TAU*(h*3.+pos*2.+fl*.3+vec3(0.,.33,.67))),.7)*bit*(.5+pos*1.6)*uAmt*(.6+.4*sin(th*3.+h*40.)); }
  col+=vec3(1.,.97,.9)*exp(-r*r*40.)*.8*uAmt;`,
  nebula: `
  vec3 c=imgP(p); float n1=flow(p*1.6*SC,vec2(.6,.2),2.), n2=flow(p*3.2*SC+n1,vec2(-.4,.5),7.);
  vec3 neb=mix(vec3(1.,.6,.8),vec3(.5,.8,1.),n1); neb=mix(neb,vec3(.75,1.,.9),ss(.4,.8,n2)); neb=mix(neb,pal(.8),.3);
  col=mix(c,1.-(1.-c)*(1.-neb*ss(.25,.8,n1*.6+n2*.6)),uAmt);
  vec2 g=floor(uv*uRes/3.); float h=h21(g);
  col+=step(.992,h)*pow(.5+.5*sin(th*(1.+floor(h21(g+5.)*3.))+h*900.),4.)*.9*uAmt;`,
  starshower: `
  col=imgP(p)*(1.-.1*uAmt);
  for(int L=0;L<3;L++){ float fl=float(L); vec2 q=p*(5.+fl*3.)*SC+fl*5.3; vec2 id=floor(q); vec2 f=fract(q)-.5; float h=h21(id+fl*11.);
    vec2 d=abs(f-(h22(id+fl)-.5)*.6-.05*vec2(sin(th+h*TAU),cos(th+h*5.)));
    float sz=(.05+.12*h21(id+9.))*(.4+.6*pow(.5+.5*sin(th*(1.+floor(h*3.))+h*TAU),2.));
    float star=ss(1.,.55,(sqrt(d.x)+sqrt(d.y))/sqrt(sz)*.7);
    col+=mix(vec3(1.),.6+.4*cos(TAU*(h+vec3(0.,.33,.67))),.6)*star*step(.3,h)*uAmt*1.2; }`,
  ocean: `
  float hz=.02+(uScale-.5)*.3;
  if(p.y>hz) col=imgP(p);
  else { float dy=hz-p.y; float z=.1/(dy+.02);
    float w=flow(vec2(p.x*z*4.,z*3.),vec2(0.,2.),3.)-.5;
    vec3 c=imgP(vec2(p.x+w*.06*uAmt*(1.+dy*4.),hz+dy*(1.+w*.5*uAmt)));
    col=c*mix(vec3(.25,.4,.75),vec3(.6),.3)*(.75-dy*.4)+pow(max(w*2.+.2,0.),6.)*lum(c)*2.5*uAmt;
    col+=step(.985,h21(floor(vec2(p.x*z*40.,z*30.))))*pow(.5+.5*sin(th*3.+z*5.),6.)*.5*uAmt*ss(0.,.1,dy); }
  col+=pal(.85)*exp(-abs(p.y-hz)*60.)*.35*uAmt;`,
  /* ---- vj: tools of the live-visuals trade, driven by the bright parts and the outlines of the picture ---- */
  tracker: `
  col=imgP(p)*(1.-.35*uAmt); float st=floor(uPh*8.); float n=mix(3.,7.,uScale);
  for(int L=0;L<2;L++){ float fl=float(L); float m=n*(1.+fl*.8); vec2 g=p*m+fl*.37; vec2 id=floor(g); vec2 f=fract(g)-.5;
    float h=h21(id+fl*7.+st*step(.5,h21(id+3.)));
    if(lum(imgP((id+.5-fl*.37)/m))>.42+.3*h21(id+9.)){
      vec2 o=(h22(id+5.)-.5)*.2+.03*vec2(sin(th*2.+h*TAU),cos(th*3.+h*5.)); vec2 sz=vec2(.28)+.18*vec2(h,h21(id+1.));
      vec2 d=abs(f-o)-sz; float box=max(d.x,d.y);
      col=mix(col,sty(floor(h*10.),p),step(box,0.)*uAmt*.9);
      col+=ss(.02,0.,abs(box))*.8+ss(.035,0.,abs(box))*step(-.1,min(d.x,d.y));
      col+=step(abs(f.x-o.x+sz.x-.1),.1)*step(abs(f.y-o.y-sz.y-.035),.015)*.9;
      col+=ss(.012,0.,min(abs(f.x-o.x),abs(f.y-o.y)))*step(length(f-o),.06)*.8; } }`,
  ignite: `
  float look=mod(uSeed,8.); float heat=0.; float w=flow(p*3.,vec2(0.,2.),3.)-.5;
  for(int i=0;i<10;i++){ float k=float(i)/10.; vec2 q=p-vec2(w*.14*k,k*.28*SC);
    heat+=(edgeP(q,.004)+ss(.7,1.,lum(imgP(q)))*.3)*(1.-k)*(1.-k); }
  heat*=uAmt*1.5*(.5+flow(p*5.,vec2(0.,4.),7.));
  vec3 a=vec3(1.,.2,0.), b=vec3(1.,.9,.3);
  if(look>.5){ a=vec3(.5,.05,0.); b=vec3(1.,.4,.1); } if(look>1.5){ a=vec3(.8,.5,.05); b=vec3(1.,.95,.6); }
  if(look>2.5){ a=vec3(.3); b=vec3(1.); } if(look>3.5){ a=vec3(.7,0.,.15); b=vec3(1.,.5,.6); }
  if(look>4.5){ a=vec3(0.,.25,1.); b=vec3(.7,1.,1.); } if(look>5.5){ a=vec3(.5,0.,1.); b=vec3(1.,.5,.9); }
  if(look>6.5){ a=vec3(0.,.8,.5); b=vec3(.6,.5,1.); }
  col=imgP(p)*(1.-.5*uAmt)*(1.-ss(.2,1.,heat)*.5)+mix(a,b,ss(.3,1.2,heat))*ss(.05,.8,heat)*1.3;`,
  goo: `
  vec3 c=imgP(p); float w=flow(p*4.*SC,vec2(.3,-1.),2.);
  float fld=lum(blurP(p,.02))+(w-.5)*.6; float t=.5-.25*uAmt;
  float rid=abs(sin(fld*22.+w*6.));
  vec3 g=mix(pal(.35),pal(.9),rid)*(.5+.6*rid)+pow(1.-rid,3.)*.5;
  col=mix(c*(1.-.6*uAmt),g,ss(t,t+.06,fld));`,
  styleslice: `
  float n=floor(mix(3.,14.,uScale)); vec2 q=rot(uAng)*p; float st=floor(uPh*4.);
  float x=q.x*n+.35*sin(th+q.y*2.)*uAmt; float i=floor(x); float f=fract(x);
  float k=floor(hash1(i*7.3+st*step(.5,hash1(i+2.)))*10.);
  col=sty(k,p+rot(-uAng)*vec2(0.,(hash1(i+st)-.5)*.1*uAmt))*(ss(0.,.03,f)*ss(1.,.97,f)*.3+.7);`,
  glyphburst: `
  col=imgP(p)*(1.-.3*uAmt);
  for(int L=0;L<3;L++){ float fl=float(L); float m=(9.+fl*5.)*SC; vec2 g=p*m+fl*3.1; vec2 id=floor(g); float h=h21(id+fl*5.);
    float t=fract(uPh*(1.+mod(fl,2.))+h); vec2 f=(fract(g)-.5-vec2(cos(h*TAU),sin(h*TAU))*t*.38)/.2;
    float k=floor(h21(id+2.)*8.);
    float ch=k<1. ? 4096. : k<2. ? 65600. : k<3. ? 332772. : k<4. ? 15255086. : k<5. ? 23385164. : k<6. ? 15252014. : k<7. ? 13199452. : 11512810.;
    col+=mix(vec3(.4,1.,.7),pal(.9),.4)*glyph(ch,f)*(1.-t)*ss(.35,.6,lum(imgP((id+.5-fl*3.1)/m)))*uAmt*1.4; }`,
  wireroom: `
  vec2 fr=vec2(CA,1.)*.5; vec2 a=abs(p)/fr; float d=max(a.x,a.y)+1e-4; float bw=.42*mix(.7,1.2,uScale);
  vec3 hc=mix(vec3(.4,1.,.9),pal(.9),.35);
  if(d<bw){ vec2 u=p/(fr*bw); vec2 g=abs(fract(u*2.+.5)-.5);
    col=imgP(u*fr)*.4+hc*ss(.03,0.,min(g.x,g.y))*(.5+uAmt*(.5+.5*sin(th*2.))); }
  else { float z=3.*bw/d; float al=a.x>a.y ? p.y/(fr.y*d) : p.x/(fr.x*d);
    float l1=ss(.02*z/d*.35,0.,abs(fract(z)-.5)), l2=ss(.012/d,0.,abs(fract(al*2.+.5)-.5));
    float pulse=ss(.25,0.,abs(fract(z*.25-uPh*2.)-.5));
    col=hc*(l1+l2)*(.35+1.6*pulse*uAmt)+hc*mod(floor(z)+floor(al*2.+4.),2.)*.1*uAmt*(.4+pulse); }`,
  windowtrail: `
  col=imgP(p)*.1;
  for(int i=0;i<7;i++){ float k=float(6-i); float tt=th-k*.22*(.5+uAmt);
    vec2 c=vec2(sin(tt)*CA*.22,sin(tt*2.)*.16); vec2 hs=vec2(.34*min(CA,1.3),.26)*SC; vec2 d=abs(p-c)-hs;
    if(max(d.x,d.y)<0.){ float dim=k<.5 ? 1. : .55;
      col=p.y-c.y>hs.y-.045 ? mix(vec3(.1,.2,.6),pal(.6),.5)*dim : imgP((p-c)/(hs*2.)*vec2(CA,1.)*.9)*dim;
      col=mix(vec3(.8)*dim,col,ss(0.,.006,min(-d.x,-d.y))); } }`,
  panels: `
  vec2 q=rot(uAng)*p; vec2 a=abs(q)/vec2(max(CA,1.)*.95,1.); float d=max(a.x,a.y)+1e-4; float z=.3/d;
  float u=a.x>a.y ? q.y/q.x : q.x/q.y; float side=a.x>a.y ? (q.x>0. ? 0. : 1.) : (q.y>0. ? 2. : 3.);
  vec2 g=vec2(u*2.*SC+2.,z*1.2+uPh*8.); vec2 id=vec2(floor(g.x),mod(floor(g.y),8.)); vec2 f=fract(g)-.5;
  float h=h21(id+side*13.); float pulse=ss(.3,0.,abs(fract(z*.15-uPh*2.)-.5));
  vec3 c=h>.75 ? imgP(f*.6+(h22(id)-.5)*.6) : pal(.5+.5*h)*.8;
  col=c*step(.4-.25*uAmt,h)*ss(.5,.42,max(abs(f.x),abs(f.y)))*ss(0.,.3,d)*(.6+.9*pulse)+pal(.95)*ss(.15,0.,d)*.6;`,
  plexus: `
  col=imgP(p)*(1.-.55*uAmt); float ln=0., nd=0.;
  for(int i=0;i<10;i++){ float fi=float(i);
    vec2 a=vec2(sin(th*(1.+mod(fi,2.))+fi*2.4)*CA*.42,cos(th*(1.+mod(fi+1.,3.))+fi*1.7)*.42);
    nd+=ss(.014,.006,length(p-a))+ss(.004,0.,abs(max(abs(p.x-a.x-.05),abs(p.y-a.y-.04))-.022))*.7;
    for(int j=0;j<10;j++){ if(j>i){ float fj=float(j);
      vec2 b=vec2(sin(th*(1.+mod(fj,2.))+fj*2.4)*CA*.42,cos(th*(1.+mod(fj+1.,3.))+fj*1.7)*.42);
      vec2 ab=b-a; float len=length(ab);
      if(len<.5*SC){ float t=clamp(dot(p-a,ab)/(len*len),0.,1.); ln+=ss(.004,0.,length(p-a-ab*t))*(1.-len/(.5*SC)); } } } }
  col+=mix(vec3(.3,1.,.7),pal(.9),.35)*(ln*.8+nd*1.2)*(.4+uAmt);`,
  videowall: `
  float n=floor(mix(2.,6.,uScale)); vec2 g=uv*n; vec2 id=floor(g); vec2 f=fract(g); float h=h21(id); float t=th+h*TAU;
  vec2 q=rot(.08*sin(t))*((f-.5)*vec2(CA,1.))*(1.-.25*(.5+.5*sin(t)))+vec2(sin(t),cos(t*2.))*.04;
  col=mix(imgP(q),sty(floor(h21(id+4.)*10.),q),uAmt)*ss(0.,.02,f.x)*ss(0.,.02,f.y)*ss(1.,.98,f.x)*ss(1.,.98,f.y);`,
  hypno: `
  float lp=lum(imgP(p)); col=imgP(p)*.12*(1.-uAmt*.5); float r=length(p), a=atan(p.y,p.x); float n=floor(mix(3.,9.,uScale));
  for(int i=0;i<18;i++){ float k=float(i)/18.;
    float rr=(.06+.5*k)*(1.+.25*sin(a*n+th*(1.+mod(float(i),2.))+k*6.+uAng));
    col+=(.5+.5*cos(TAU*(k+uPh+vec3(0.,.33,.67))))*ss(.004,0.,abs(r-rr))*(.5+.5*k)*mix(1.,lp*2.,.4)*(.5+uAmt); }`,
  lumablobs: `
  float l=lum(blurP(p,.012*SC))+(lnoise(p*3.,2.)-.5)*.2*uAmt; float t=.5+.15*sin(th);
  col=mix(mix(vec3(.02),vec3(.95),ss(t-.01,t+.01,l)),imgP(p),.25*(1.-uAmt));
  col+=pal(.9)*ss(.03,0.,abs(l-t))*1.2+pal(.6)*ss(.02,0.,abs(l-t-.15))*.6;`
};

/* The last pass, over whatever the effects made: beat, colour and finish. Its motion follows the same rule. */
const POST = `precision highp float;
uniform sampler2D uTex; uniform vec2 uRes; uniform float uPh, uScan; uniform vec4 uC1, uC2, uC3, uC4, uC5, uF1, uB, uX1, uX2, uCam; uniform vec3 uPal[5], uCz, uShC, uHiC;
varying vec2 vUv;
const float TAU = 6.28318530718;
float lum(vec3 c){ return dot(c, vec3(.299,.587,.114)); }
float h21(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
vec3 hueRot(vec3 c, float a){ const vec3 k=vec3(.57735); float ca=cos(a), sa=sin(a); return c*ca+cross(k,c)*sa+k*dot(k,c)*(1.-ca); }
vec3 pal(float x){ x=clamp(x,0.,1.); vec3 c=mix(uPal[0],uPal[1],smoothstep(0.,.25,x));
  c=mix(c,uPal[2],smoothstep(.25,.5,x)); c=mix(c,uPal[3],smoothstep(.5,.75,x)); return mix(c,uPal[4],smoothstep(.75,1.,x)); }
void main(){
  float env = uB.x>0. ? exp(-5.*fract(uPh*uB.x)) : 0.;
  vec2 c=vUv-.5; float t=uPh*TAU; float as=uRes.x/uRes.y;
  if(uX1.x>.5){ if(uX1.x<1.5) c.x=-abs(c.x); else if(uX1.x<2.5) c.y=abs(c.y); else c=vec2(-abs(c.x),abs(c.y)); }
  /* the camera over everything: a slow push, a drift, a roll, and a small kick of a turn on the beat */
  float ra=uCam.w*.3*sin(t)+env*uX2.z*.08; float cr=cos(ra), sr=sin(ra);
  vec2 q=c*vec2(as,1.); q=vec2(cr*q.x-sr*q.y,sr*q.x+cr*q.y);
  q*=1.-uCam.x*.25*(.5-.5*cos(t))-.12*max(abs(uCam.y),max(abs(uCam.z),abs(uCam.w)))-.04*uX2.z;
  q+=vec2(uCam.y*sin(t),uCam.z*cos(t))*.1; c=q/vec2(as,1.);
  if(uX1.z>0.){ float n=floor(mix(240.,24.,uX1.z)); vec2 g=vec2(n*as,n); c=(floor(c*g)+.5)/g; }
  c*=1.-env*uB.z*.09-uB.w*.03;
  c+=vec2(sin(t*7.)+sin(t*13.+1.), cos(t*9.)+sin(t*17.+2.))*uB.w*.007;
  vec2 uv=c+.5; vec2 d=c*uF1.y*.035;
  vec3 col=vec3(texture2D(uTex,uv+d).r, texture2D(uTex,uv).g, texture2D(uTex,uv-d).b);
  if(uF1.x>0.){ vec3 g=vec3(0.); float as=uRes.y/uRes.x;
    for(int i=0;i<12;i++){ float a=float(i)*.5236; float r=mod(float(i),2.)<1.?.012:.03;
      g+=max(texture2D(uTex,uv+vec2(cos(a)*as,sin(a))*r).rgb-.55,0.); }
    col+=g/12.*uF1.x*3.2; }
  if(uC5.z>0. || uC5.w>0.){ vec2 px=1.5/uRes; vec3 a=vec3(0.);
    a+=texture2D(uTex,uv+vec2(px.x,0.)).rgb+texture2D(uTex,uv-vec2(px.x,0.)).rgb+texture2D(uTex,uv+vec2(0.,px.y)).rgb+texture2D(uTex,uv-vec2(0.,px.y)).rgb;
    vec2 q2=px*3.; vec3 b=texture2D(uTex,uv+q2).rgb+texture2D(uTex,uv-q2).rgb+texture2D(uTex,uv+vec2(q2.x,-q2.y)).rgb+texture2D(uTex,uv-vec2(q2.x,-q2.y)).rgb;
    col+=(col-a*.25)*uC5.z*1.6;
    col=mix(col,(a+b)*.125,uC5.w); }
  col+=env*uB.y*.5;
  /* the grade, in a colourist's order: light first, then colour, then the tints */
  col*=exp2(uC1.x*1.5);
  col*=vec3(1.+uC2.y*.16,1.,1.-uC2.y*.16);
  col*=vec3(1.-uC4.y*.09,1.+uC4.y*.09,1.-uC4.y*.09);
  col=(col-.5)*(1.+uC1.y)+.5;
  float l0=lum(col);
  col+=uC3.y*.4*smoothstep(.35,1.,l0)+uC3.z*.4*(1.-smoothstep(0.,.65,l0));
  col=pow(max(col,0.),vec3(exp2(-uC4.x)));
  col=mix(vec3(lum(col)),col,1.+uC1.z);
  float mx=max(col.r,max(col.g,col.b)), mn=min(col.r,min(col.g,col.b));
  col=mix(vec3(lum(col)),col,1.+uC3.x*(1.-clamp(mx-mn,0.,1.)));
  col=hueRot(col,uC1.w+uC2.x*t+uX2.x*floor(uPh*uB.x)/max(uB.x,1.)*TAU);
  col=mix(col,vec3(lum(col)),uC4.z);
  col=mix(col,uCz*(lum(col)*1.5+.04),uC4.w);
  float l1=clamp(lum(col),0.,1.);
  col+=((uShC-.5)*(1.-l1)+(uHiC-.5)*l1)*uC5.x*.7;
  col=mix(col,pal(lum(col)),uC2.z);
  col=mix(col,col*.8+.15,uC3.w);
  if(uC5.y>0.){ float n=floor(mix(20.,2.,uC5.y)); col=floor(clamp(col,0.,1.)*n+.5)/n; }
  col=mix(col,1.-col,uC2.w);
  col=mix(col,1.-col,uX2.y*step(fract(uPh*uB.x),.12)*step(.5,uB.x));
  col*=1.+(h21(vec2(floor(uPh*48.),3.))-.5)*uX1.w*.4;
  col*=1.-uScan*.4*(.5+.5*sin(vUv.y*360.*TAU));
  col*=1.-uF1.z*dot(c,c)*1.9;
  col*=smoothstep(uX1.y*.22-.002,uX1.y*.22+.002,.5-abs(vUv.y-.5)+step(uX1.y,0.));
  col+=(h21(vUv*uRes+floor(uPh*600.)*.37)-.5)*uF1.w*.28;
  gl_FragColor=vec4(clamp(col,0.,1.),1.); }`;

window.RL = { CATS, SCENES, HEAD, TAIL, BODY, POST };
})();
