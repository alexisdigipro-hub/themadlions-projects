/* The hub's looks (Alex, 22 Dec 2026: "keep these two"): Cairn, the one the team wears (since 24 Dec in light too), and Glass dark, which Cairn is
   built on. Eight more had been tried since October (Coral, Glass, Glass light, Glass capsule, Black glass, Liquid
   glass, RoarList, Soft aurora) and before them Light, Dark, Violet night, Teal slate and Ember; all are gone, and a
   device, a team look or a shared page still holding one of them shows Glass dark. A skin sits on the Dark theme
   (html[data-theme]) with html[data-skin]; the choice is kept in localStorage tml_theme. Shared estimates and
   deliveries, which force the look the production picked, take the skin off while they are open. */
export const SKINS = [
  // Cairn (Alex, 7 Dec, from Uiverse's Cairn kit, turned dark): matte, no glass; flat graphite panels with a hairline
  // edge and a long soft shadow, capsules, the chosen thing and the main button a white pill with ink words. It wears
  // data-skin 'glassdark' plus data-cairn, so every Glass dark rule holds under it
  ['cairn', 'Cairn'],
  // the same build in light tones (Alex, 24 Dec): data-cairn 'light' on the light theme
  ['cairnlight', 'Cairn light'],
  ['glassdark', 'Glass dark'],
]
/* what every device starts on (main.jsx switches each device to it once); the team's look replaces it at once */
export const DEFAULT_THEME = 'glassdark'
const COLORS = { glassdark: '#0b1018', cairn: '#0e1013', cairnlight: '#eceef1' }

export const liveTheme = (v) => (COLORS[v] ? v : DEFAULT_THEME)
export function applyThemeChoice(v) {
  v = liveTheme(v)
  const html = document.documentElement
  const light = v === 'cairnlight'
  if (v === 'cairn' || light) { html.dataset.cairn = light ? 'light' : '1' } else { delete html.dataset.cairn }
  html.dataset.theme = light ? 'light' : 'dark'
  html.dataset.skin = 'glassdark'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[v])
}
