/* A link someone typed (a file, a website, a document) is only ever opened as a web, mail or phone address. React 18
   still renders href="javascript:…", so a teammate's link could run code in the browser of whoever clicks it, the
   administrator included (full service, 2 Dec 2026). Anything else becomes "#". A bare "example.com" gets https://. */
export function safeUrl(u) {
  const v = String(u || '').trim()
  if (!v) return '#'
  const scheme = v.replace(/[\u0000- \u007f-\u009f]+/g, '').match(/^([a-z][a-z0-9+.-]*):/i)
  if (!scheme) return /^[\w.-]+\.[a-z]{2,}(\/|$)/i.test(v) ? `https://${v}` : '#'
  return /^(https?|mailto|tel)$/i.test(scheme[1]) ? v : '#'
}
