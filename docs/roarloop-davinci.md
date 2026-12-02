# RoarLoop for DaVinci Resolve: brief for the session on Alex's own computer

Written on 2 Dec 2026 by the cloud session that built RoarLoop, for the local session that will carry on where
DaVinci Resolve is installed. The cloud has no Resolve, so nothing below about Resolve has been run. Read
HANDOVER.md first (the entries of 2 Dec 2026 about RoarLoop), then this.

## What Alex asked for

"Αυτό που έχουμε φτιάξει μπορεί να γίνει και plugin για το DaVinci; Με όλα αυτά τα εφέ, να τα πετάμε σε ένα
βίντεο πάνω στο DaVinci και να τα περνάει εκείνη τη στιγμή." He wants RoarLoop's effects as effects he can drag
onto a clip in DaVinci Resolve and see on the video at once. Then: "φέρε όλη τη συζήτηση σε κάποιο αρχείο, να το
κάνω σε τοπικό chat για να μπορεί να δουλέψει και το DaVinci που έχω εδώ στο PC μου."

Still to ask him (he was asked and had not answered): Resolve **Studio** or the free one, which version, and which
computer (he said "PC"; the RoarMask plugin ships installers for both Mac and Windows).

## What RoarLoop is today

A web app in the Lab: https://themadlions.com/lab/roarloop/ . Source: `public/site/lab/roarloop/` in this
repository (copied to alexisdigipro-hub/themadlions-site, see CLAUDE.md > Deploy). A picture goes in, an animated
loop that closes without a seam comes out as an MP4.

- `scenes.js`: the effects. 233 of them in 23 families. `CATS`, `SCENES` (id, English, Greek, family), `HEAD`
  (the shared shader code and helpers), one `BODY` per effect (GLSL ES 1.0, fills `col`), `TAIL` (mix, blend and
  mask, shared by all), `POST` (the last pass: beat, colour grade, finish, camera).
- `app.js`: the page. `frame()` draws up to three effects in a chain (each one's output is the next one's picture)
  and then the POST pass. Saving renders frame by frame with WebCodecs.
- THE RULE of every effect (top of scenes.js): it is driven by one number, the phase `uPh` (0 to 1), and moves
  only on whole turns of it, so the loop closes. In Resolve this rule is no longer needed for correctness (a clip is
  not a loop), but keeping the phase gives every effect a period Alex can set.
- What a body gets: `uv`, `p` (centred, y from -.5 to .5), `th` (= uPh * TAU), `CA` (aspect), `SC` and `uScale`
  (Scale), `uAmt` (Strength), `uAng` (Angle), `uSeed` (Variation), `uPal[5]` (five colours taken from the picture),
  and the helpers `img`, `imgP`, `imgS`, `blurP`, `edgeP`, `lum`, `rot`, `mir`, `ss`, `h21`, `h22`, `hash1`,
  `vnoise`, `fbm`, `lnoise`, `flow`, `pal`, `glyph`, `ht`, `bayer`, `voro`, `gloss`, `chromeE`, `sty`.

## The plan the cloud session proposed, and Alex heard

1. Effects for Resolve as **Fusion effects that show in the Edit page's Effects library**, dragged onto a clip, with
   sliders in the Inspector (Strength, Scale, Angle, Variation, Speed, and the length of one cycle in seconds or
   beats). This is the way the existing **RoarMask** plugin for Resolve is delivered.
2. A **pilot of five** first: Liquid, Obsidian, VHS, Tracker, Kaleido. Alex tries them on his own timeline. Only
   if they play well do the rest follow, one family at a time.
3. Not ported, because Resolve already does them: the stack of three (he drops several effects on one clip), the
   colour grade (Color page), the beat (RoarMask's Beat Sync). Saving is Resolve's own render.

## The precedent to read before writing anything

The RoarMask plugin: `lab/roarmask/resolve/RoarMask_Resolve.zip` in alexisdigipro-hub/themadlions-site (also under
`public/site/lab/roarmask/resolve/` here). It holds `Install Mac.command`, `Install Windows.bat`, `Effects/*.setting`,
`Generators/*.setting`, Python scripts and their `source/`. **Open it and copy its way of installing and its folder
paths; do not guess them.** It was made by another session and is not described in HANDOVER.md.

## What is known, what is only remembered, what is unknown

Known:
- The effects are per-pixel GPU shaders with a handful of uniforms and one input picture. That is the kind of code
  Resolve runs on the GPU.
- It is a translation, not a copy. The bodies are GLSL; Resolve's language for this is DCTL (C-like: `float2`,
  `float3`, `_fabs`, `_sinf`, `_mix`, `_fmod`, and so on). HEAD's helpers have to be rewritten once; each body after.

Remembered by the cloud session, NOT checked, verify before relying on it:
- A Fusion **Fuse** (a Lua file) can run a DCTL kernel on the GPU and take the clip as a texture. The open-source
  "Shaderfuse" collection of Shadertoy shaders turned into Fuses is the nearest thing to what we need and worth
  reading for the pattern.
- Resolve ships developer notes inside the application (Help > Documentation > Developer) covering Fusion Fuses
  and DCTL. Read those rather than trusting memory.
- A plain .dctl file used on the Color page needs Resolve Studio. Whether a Fuse with a DCTL kernel runs in the
  free version is not known here.

Unknown, to find out with the pilot on Alex's computer:
- Whether the heavy effects (Obsidian, Holographic, Liquid chrome, Chrome mirror: many noise lookups per pixel)
  play in real time at his timeline's size, or need a render or the cache.
- How an effect reads the time of the clip, so the phase can be worked out (clip time over the cycle length).
- How many sliders one effect may show, and whether a colour (the five colours of the picture, `uPal`) can be
  worked out per frame or has to become five colour pickers. The web app takes them from the picture with a small
  k-means in JavaScript (`palette()` in app.js); a shader cannot do that. Simplest: sample five fixed spots of the
  frame, or give five pickers.
- Mirrored edges: the effects read outside the picture and expect it mirrored (`mir`). Check what Resolve gives
  outside the frame and add the mirror in the shader if needed.

## Where the result should live

Follow RoarMask: source in this repository, the installable zip under `public/site/lab/roarloop/resolve/`, a
download button and a "How it works" picture in the Lab page's RoarLoop article (`public/site/lab/index.html`,
keys `lp.*`, English in the HTML and Greek in the EL table), then the usual copy to themadlions-site (CLAUDE.md).
Alex said on 2 Dec, for this app, that RoarLoop's changes go live without asking once the build is green.

## What Alex has shown he likes, for choosing what to port first

- The look of a Pinterest pin of black glossy glass with travelling highlights (the Shine family was made for it),
  and what sits around it: liquid chrome, black liquid with thin lines of light, holographic liquid.
- The plugins of a VJ's Gumroad shop that follow movement in video: tracking boxes, fire, liquid, slices of
  styles, plexus. In the web app these follow the bright parts of a still picture. **In Resolve there is real
  video**, so the VJ family (Tracker, Ignite, Goo, Glyph burst) can follow real movement if the effect can read
  the frame before. That is the most valuable thing Resolve adds, and worth trying in the pilot with Tracker.
- He asked twice for "many more" effects and "more settings": he values breadth. He also noticed when the app
  got heavy: keep an eye on speed.

## How to talk to him

CLAUDE.md, "Who you work with": Greek, friendly, concrete, no em dashes, one thing to do per answer, anything he
must paste goes in the reply as a ready block. He is a film director, not a developer.
