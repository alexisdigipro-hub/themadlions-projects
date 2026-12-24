// The frame of the hub's light emails (the invoice's and the payment reminder's): one file, read by the app
// (src/lib/deliveryEmail.js) and by the Edge Function beside it, so both always look the same.

export const HUB = 'https://hub.themadlions.com/'
export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export const lines = (s) => esc(s).replace(/\r?\n/g, '<br>')
// capitals the Greek way, without accents (text-transform would write ΠΑΡΑΣΤΑΤΙΚΌ)
export const caps = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().normalize('NFC')

/* The hub's look (Alex, 28 Oct: "the colours and the feel of the hub as it is now", everything centred): graphite with
   a warm glow, one glassy card, soft rounded tiles, the coral accent as a pill. Gradients where the mail program draws
   them (Apple Mail, iOS, Outlook.com), the plain colour under them everywhere else. */
// light since 24 Nov (Alex: "when I send the emails I want them in light mode, not dark; brighter, minimal")
export const C = { bg: '#f3f4f6', card: '#ffffff', tile: '#f6f7f9', line: '#e6e8ec', text: '#17181c', muted: '#6b7079', accent: '#17181c' }
export const FONT = "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', Helvetica, Arial, sans-serif"
const BG = `background-color:${C.bg};`
const CARD = `background-color:${C.card};border:1px solid ${C.line};border-radius:24px;box-shadow:0 18px 50px rgba(20,24,32,.08);`
const TILE = `background-color:${C.tile};border:1px solid ${C.line};border-radius:16px;`
export const td = (style, inner) => `<tr><td align="center" style="font-family:${FONT};text-align:center;${style}">${inner}</td></tr>`

export const btnOf = (href, label, big = true) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;"><tr><td align="center" bgcolor="#17181c" style="border-radius:999px;background-color:#17181c;box-shadow:0 8px 22px rgba(23,24,28,.18);"><a href="${esc(href)}" target="_blank" style="display:inline-block;padding:${big ? '15px 38px' : '10px 24px'};font-family:${FONT};font-size:${big ? 14 : 13}px;font-weight:700;letter-spacing:.8px;color:#ffffff;text-decoration:none;border-radius:999px;">${esc(label)}</a></td></tr></table>`
export const tileOf = (inner, pad = '18px 20px') => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.tile}" style="${TILE}"><tr><td align="center" style="padding:${pad};text-align:center;">${inner}</td></tr></table>`

/* the frame every email shares: graphite, one glass card 600 wide, the wordmark on top, the company at the foot */
export function wrap(subject, rows, company) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background-color:${C.bg};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.bg}" style="${BG}">
<tr><td align="center" style="padding:64px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.card}" style="max-width:600px;width:100%;${CARD}">
<tr><td align="center" style="padding:34px 26px 30px;text-align:center;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr><td align="center" style="padding:0 0 28px;"><img src="${HUB}site/wordmark.png" width="190" alt="${esc(company)}" style="display:block;margin:0 auto;width:190px;max-width:58%;height:auto;border:0;color:${C.text};font-family:${FONT};font-size:20px;font-weight:700;"></td></tr>
${rows}
</table>
</td></tr>
</table>
<p style="margin:44px 0 0;font-family:${FONT};font-size:11px;letter-spacing:1.5px;color:${C.muted};text-align:center;">${esc(caps(company))} · <a href="https://themadlions.com/" target="_blank" style="color:${C.muted};text-decoration:none;">themadlions.com</a></p>
</td></tr>
</table>
</body></html>`
}
