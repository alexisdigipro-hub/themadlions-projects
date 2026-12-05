import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useParams } from 'react-router-dom'
import { PinGate, ShareProblem, usePublicShare } from '../components/PublicGate.jsx'
import { stageAction, stageLabel } from './Deliveries.jsx'
import { SUPABASE_KEY, SUPABASE_URL } from '../lib/supabaseConfig.js'
import { LOOK_DEFAULT, loadFont, lookProps } from '../lib/estimateLook.js'
import { upper } from '../lib/estimate.js'
import { copyText, youtubeCredits } from '../lib/deliveryCredits.js'
import { readDelivery } from '../lib/deliveryNames.js'

const fmt = (d) => (d ? new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '')

/* Save to Photos on a phone (Alex, 12 Oct). A web page cannot write into the Photos app itself; what an
   iPhone allows is its share sheet with a file in it, which offers Save Video / Save Image. So: the
   first tap fetches the file through our pcloud function (see below) with a progress count; the second tap opens the share sheet with it (the iPhone wants
   that tap to come straight from a finger, not after a long download). A file too big for a phone's
   memory opens the file itself instead, to save from Share. */
// a link on this public page goes only to the web (security review, 25 Oct: no javascript: from share data)
const safe = (u) => (/^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : '#')
const PHOTO_EXT = /\.(mov|mp4|m4v|jpe?g|png|heic|heif|gif|webp)$/i
const BIG = 6e8 // the bytes come through the function, which has a time limit
const mimeOf = (name) => {
  const ext = (name.split('.').pop() || '').toLowerCase()
  return { mov: 'video/quicktime', mp4: 'video/mp4', m4v: 'video/x-m4v', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', heic: 'image/heic', heif: 'image/heif', gif: 'image/gif', webp: 'image/webp' }[ext] || 'application/octet-stream'
}
// thumbnails in even rows of at most five (Alex, 4 Dec): 5 is one row, 6 is 3 + 3, 8 is 4 + 4, 10 is 5 + 5
const thumbCols = (n) => { const rows = Math.ceil(n / 5); return Math.max(1, Math.ceil(n / Math.max(1, rows))) }
// a thumbnail's download address with its real name (the stored one came out encoded twice: "%28" in the file's name)
const thumbDl = (t) => (t.url ? `${t.url}${t.url.includes('?') ? '&' : '?'}download=${encodeURIComponent(String(t.name || 'thumbnail.jpg').normalize('NFC'))}` : t.dl || '')
const canShareFiles = () => typeof navigator !== 'undefined' && !!navigator.canShare && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent || '')
/* A direct pCloud address works only for the connection that asked for it (410 Gone from anywhere
   else, checked 12 Oct), so the page asks pCloud's public API itself (it allows any page) for
   downloads. Save to Photos has to read the bytes in the page, which pCloud's file servers refuse,
   so those come through the production's pcloud function, which answers only for its own links. */
const codeOf = (link) => { const c = new URL(link).searchParams.get('code'); if (!c) throw new Error('Not a pCloud link'); return c }
async function directUrl(link, download = true) {
  const host = /(^|\.)e\.pcloud\.link$|eapi/.test(new URL(link).hostname) ? 'eapi.pcloud.com' : 'api.pcloud.com'
  // without the page's address: pCloud answers "Invalid link referer" to a link asked from another site (checked 12 Oct)
  const r = await (await fetch(`https://${host}/getpublinkdownload?code=${encodeURIComponent(codeOf(link))}${download ? '&forcedownload=1' : ''}`, { referrerPolicy: 'no-referrer' })).json()
  if (r.result !== 0 || !r.hosts?.length) throw new Error(r.error || 'pCloud did not give the file')
  return `https://${r.hosts[0]}${r.path}`
}
const fileThroughFunction = (link) => fetch(`${SUPABASE_URL}/functions/v1/pcloud`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY },
  body: JSON.stringify({ action: 'publicFile', code: codeOf(link) }),
})

/* Download straight away (Alex, 12 Oct: "Download all should download both at once"): each file's
   direct address from pCloud, saved as a download, one after the other a moment apart (a browser may
   ask once to allow several downloads). If pCloud does not answer, its own page opens instead. */
const fire = (url) => {
  const a = document.createElement('a')
  a.href = url
  a.rel = 'noreferrer'
  a.setAttribute('download', '')
  document.body.appendChild(a)
  a.click()
  a.remove()
}
// plays the file in the browser (its address without forcedownload); pCloud's own page if that fails
async function previewFile(f) {
  try {
    const a = document.createElement('a')
    a.href = safe(await directUrl(f.url, false))
    a.rel = 'noreferrer'
    document.body.appendChild(a)
    a.click()
    a.remove()
  } catch { window.location.href = safe(f.url) }
}
async function downloadFiles(files, fallback) {
  try {
    const urls = await Promise.all(files.map((f) => directUrl(f.url)))
    urls.forEach((u, i) => setTimeout(() => fire(u), i * 900))
  } catch {
    // after a wait a new tab would be blocked as a pop-up, so this one goes there
    window.location.href = safe(fallback || files[0]?.url)
  }
}
/* Download all as one zip (Alex, 4 Dec: "all together as a zip, not one by one"): pCloud's getpubzip sends the folder
   link's files as one zip as it reads them (checked 4 Dec: 200, a zip, its full length; getpubziplink hangs and then
   fails, so it is not used). It is a plain download started by the tap itself, so no browser blocks it. A link that
   is not a pCloud one gets the files one by one as before. */
function downloadAll(files, link, name) {
  try {
    const host = /(^|\.)e\.pcloud\.link$|eapi/.test(new URL(link).hostname) ? 'eapi.pcloud.com' : 'api.pcloud.com'
    const stem = String(name || 'Files').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() || 'Files'
    fire(`https://${host}/getpubzip?code=${encodeURIComponent(codeOf(link))}&forcedownload=1&filename=${encodeURIComponent(stem + '.zip')}`)
  } catch { downloadFiles(files, link) }
}
const sizeText = (n) => (n > 1e9 ? `${(n / 1e9).toFixed(1)} GB` : `${Math.max(1, Math.round(n / 1e6))} MB`)
/* the sign of each version (Alex, 4 Dec): the screen it is for, drawn as fine lines */
const FILE_SIGN = {
  youtube: <svg viewBox="0 0 24 24"><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none" /></svg>,
  tv: <svg viewBox="0 0 24 24"><rect x="2.5" y="4.5" width="19" height="12.5" rx="2" /><path d="M8.5 20.5h7M12 17v3.5" /></svg>,
  spotify: <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5" /><path d="M7.2 9.6c3.3-1 6.9-.7 9.8.9M7.8 12.6c2.7-.8 5.6-.5 8 .8M8.4 15.4c2.1-.6 4.3-.4 6.2.6" /></svg>,
  square: <svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 15.5l2.8-3 2.2 2.2 1.6-1.6 2.4 2.4" /></svg>,
  upright: <svg viewBox="0 0 24 24"><rect x="7" y="2.5" width="10" height="19" rx="2.6" /><path d="M10.6 5h2.8" /></svg>,
  file: <svg viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /></svg>,
}
function FileActs({ f }) {
  return (
    <span className="dlv-each-acts">
      <SaveToPhotos file={f} />
      {/* on a phone the file goes to Photos with the button beside it, so this one plays it (Alex, 12 Oct) */}
      {canShareFiles() && PHOTO_EXT.test(f.name || '')
        ? <button type="button" className="dlv-btn ghost dlv-each-btn" onClick={() => previewFile(f)}>Preview</button>
        : <button type="button" className="dlv-btn ghost dlv-each-btn" onClick={() => downloadFiles([f], f.url)}>Download</button>}
    </span>
  )
}
/* several files: one song in versions shows the song once and each file as its version with its sign, in groups
   Video / Out Now / Trailer (lib/deliveryNames.js); anything else keeps its full names */
function FileList({ files, title }) {
  const read = readDelivery(files)
  if (!read) {
    return (
      <ul className="plain dlv-each">
        {files.map((f) => (
          <li key={f.url}>
            <span className="dlv-each-text">
              <span className="dlv-each-name">{f.name}</span>
              {f.size > 0 && <span className="dlv-each-size">{sizeText(f.size)}</span>}
            </span>
            <FileActs f={f} />
          </li>
        ))}
      </ul>
    )
  }
  const fold = (x) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const showTitle = !fold(read.title).endsWith(fold(title)) || !fold(title)
  return (
    <div className="dlv-vers">
      {showTitle && <p className="dlv-vers-title">{read.title}</p>}
      {read.groups.map((g) => (
        <div className="dlv-vers-group" key={g.key || 'video'}>
          <ul className="plain dlv-each dlv-each-vers">
            {g.rows.map((r) => (
              <li key={r.f.url} title={r.f.name}>
                <span className={`dlv-sign s-${r.screen}`} aria-hidden="true">{FILE_SIGN[r.screen]}</span>
                <span className="dlv-each-text">
                  <span className="dlv-each-name">{r.label}</span>
                  <span className="dlv-each-size">{[r.ext, r.f.size > 0 && sizeText(r.f.size)].filter(Boolean).join(' · ')}</span>
                </span>
                <FileActs f={r.f} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
function SaveToPhotos({ file, direct }) {
  const [state, setState] = useState({ step: 'idle', p: 0, ready: null, err: '' })
  if (!canShareFiles() || !PHOTO_EXT.test(file.name || '')) return null
  // too big to pass through the page into Photos (Alex, 5 Dec: "the big ones, not even to Files?"): a plain download,
  // which an iPhone keeps in Files > Downloads
  if (!direct && file.size > BIG) return <button type="button" className="dlv-btn ghost dlv-each-btn dlv-photos" onClick={() => downloadFiles([file], file.url)}>Save to Files</button>
  const fetchIt = async () => {
    setState({ step: 'loading', p: 0, ready: null, err: '' })
    try {
      if (!direct && file.size > BIG) { window.location.href = safe(await directUrl(file.url, false)); setState({ step: 'idle', p: 0, ready: null, err: '' }); return }
      // a thumbnail is in our own storage and is read straight from it; a pCloud file comes through the function
      const res = direct ? await fetch(safe(file.url)) : await fileThroughFunction(file.url)
      if (!res.ok || !res.body) throw new Error('No file')
      const total = Number(res.headers.get('content-length')) || file.size || 0
      // a plain Latin name for the share sheet (Photos keeps no file name anyway). The download and Save to Files keep
      // the real name.
      const ext = (file.name.split('.').pop() || 'mp4').toLowerCase()
      const stem = (file.name.match(/\(([^)]*)/)?.[1] || (direct ? 'thumbnail' : 'video')).normalize('NFKD').replace(/[^A-Za-z0-9 _-]+/g, '').trim() || (direct ? 'thumbnail' : 'video')
      const plain = `${stem}.${ext}`
      /* The bytes go to a file in the browser's own private storage as they come, not into memory (5 Dec: Safari 27
         answered "Abort due to error while reading files" in 28 ms for a 137 MB video held in memory). The share
         sheet then gets a real file on disk. A browser without that storage keeps them in memory as before. */
      let disk = null
      try {
        const dir = await (await navigator.storage.getDirectory()).getDirectoryHandle('delivery', { create: true })
        if (!SaveToPhotos.swept) { SaveToPhotos.swept = true; for await (const name of dir.keys()) await dir.removeEntry(name).catch(() => {}) }
        const handle = await dir.getFileHandle(plain, { create: true })
        disk = { handle, w: await handle.createWritable() }
      } catch { disk = null }
      const reader = res.body.getReader()
      const parts = []
      let got = 0
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        if (disk) await disk.w.write(value)
        else parts.push(value)
        got += value.length
        if (total) setState((s) => ({ ...s, p: got / total }))
      }
      let f
      if (disk) {
        await disk.w.close()
        const onDisk = await disk.handle.getFile()
        f = onDisk.type ? onDisk : new File([onDisk], plain, { type: mimeOf(file.name) })
      } else f = new File([new Blob(parts, { type: mimeOf(file.name) })], plain, { type: mimeOf(file.name) })
      f.how = disk ? 'disk' : 'memory'
      // no more opening the file instead (Alex, 12 Oct: "it does the same as Open"): the share sheet is tried anyway
      setState({ step: 'ready', p: 1, ready: f, err: '' })
    } catch (e) {
      // say what went wrong right here instead of leaving for pCloud's own page
      setState({ step: 'idle', p: 0, ready: null, err: e?.message || 'It could not be prepared.' })
    }
  }
  const share = async () => {
    // the file alone: with a title next to it the iPhone may offer to share the text instead of Save Video
    const data = { files: [state.ready] }
    // a phone that will not share this file gets other ways to keep it (Alex, 4 Dec: Tap to save did nothing)
    const fallback = (why) => setState((s) => ({ ...s, stuck: true, err: why || s.err }))
    if (navigator.canShare && !navigator.canShare(data)) { fallback('this iPhone does not share this kind of file'); return }
    const t0 = Date.now()
    const wait = setTimeout(() => fallback(''), 2500)
    try { await navigator.share(data) } catch (e) {
      // Safari answers "aborted" both when the person closes the sheet and when it could not make the sheet at all;
      // an abort inside a second and a half is the second: nobody closes a sheet that fast
      const ms = Date.now() - t0
      if (e?.name !== 'AbortError') fallback(`${e?.name || 'Error'}: ${e?.message || 'the phone refused'}`)
      else if (ms < 1500) fallback(`the iPhone did not open its Share sheet (${e?.message || 'no reason given'} · ${ms} ms · ${Math.round((state.ready?.size || 0) / 1e6)} MB · ${state.ready?.how || ''})`)
    } finally { clearTimeout(wait) }
  }
  // the bytes are already here: saved as a file (Files > Downloads), or played by Safari
  const saveFile = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(state.ready)
    a.download = file.name
    document.body.appendChild(a)
    a.click()
    a.remove()
  }
  const openVideo = () => { window.location.href = URL.createObjectURL(state.ready) }
  if (state.step === 'ready') return (
    <>
      <button type="button" className="dlv-btn dlv-each-btn dlv-photos ready" onClick={share}>Tap to save</button>
      {state.stuck && (
        <span className="dlv-photos-err dlv-photos-alt">
          <span>Did not save? Keep it another way:</span>
          <button type="button" className="dlv-btn ghost dlv-each-btn" onClick={saveFile}>Save to Files</button>
          <button type="button" className="dlv-btn ghost dlv-each-btn" onClick={openVideo}>Open</button>
        </span>
      )}
      {state.err && <span className="dlv-photos-err">Could not save: {state.err}</span>}
    </>
  )
  return (
    <>
      <button type="button" className="dlv-btn ghost dlv-each-btn dlv-photos" onClick={fetchIt} disabled={state.step === 'loading'}>{state.step === 'loading' ? `${Math.round(state.p * 100)}%` : state.err ? 'Try again' : 'Save to Photos'}</button>
      {state.err && <span className="dlv-photos-err">Could not save: {state.err}</span>}
    </>
  )
}

export default function PublicDelivery() {
  const { token } = useParams()
  const { share, tryPin, pinErr } = usePublicShare(token)

  // The client's page in the company site's look (Alex, 22 Oct: "like our page on themadlions.com"), the same as a
  // cost estimate's: near-black, cream letters, the red accent, whatever the app's own theme or skin is
  useEffect(() => {
    const html = document.documentElement
    const before = html.dataset.theme
    const skin = html.dataset.skin
    html.dataset.theme = 'dark'
    html.classList.add('pub-est-page')
    delete html.dataset.skin
    loadFont(LOOK_DEFAULT.font)
    html.style.setProperty('--est-page-bg', LOOK_DEFAULT.bg)
    return () => { html.dataset.theme = before; html.classList.remove('pub-est-page'); html.style.removeProperty('--est-page-bg'); if (skin) html.dataset.skin = skin }
  }, [])

  if (share === undefined) return <div className="pub"><p className="pub-loading">Loading…</p></div>
  if (share?.closed) {
    return <div className="pub"><div className="pub-card"><h1>This link is closed</h1><p className="muted">The production has closed this page. Ask them for a fresh one.</p></div></div>
  }
  if (share?.locked) return <PinGate onTry={tryPin} err={pinErr} what="this page" />
  if (share?.error) return <ShareProblem error={share.error} />
  if (!share || share.kind !== 'delivery') {
    return <div className="pub"><div className="pub-card"><h1>This link has expired</h1><p className="muted">Ask the production for a fresh one.</p></div></div>
  }

  const d = share.data
  const held = !!d.payLock
  const look = lookProps(LOOK_DEFAULT)

  return (
    <div className={`pub dlv dlv-estimate dlv-site ${look.className}`} style={look.style}>
      <div className="dlv-sheet">
        {/* the company site's own head (Alex, 22 Oct): THE MAD LIONS as the site's wordmark, MAD bold, instead of the
            small logo and the name in small letters (Film production house under it came out again, to save height) */}
        <header className="dlv-band dlv-top dlv-brand">
          <img className="dlv-wordmark" src="./site/wordmark.png" alt={d.company?.name || 'THEMADLIONS'} />
        </header>

        <section className="dlv-band dlv-hero">
          <div className="dlv-stage">{stageLabel(d.stage)}{d.version ? ` · ${d.version}` : ''}</div>
          <h1 className="dlv-title">{d.title}</h1>
          {d.client && <p className="dlv-client">{upper(d.client)}</p>}
          {d.recipient?.name && <p className="dlv-for">For {d.recipient.name}</p>}

          {/* Final Deliverables' message to the client (Alex, 22 Oct), where the big button was */}
          {d.message && <p className="dlv-message" lang="el">{d.message}</p>}

          {/* held until paid (Alex, 10 Nov): the page carries no link at all (Deliveries.jsx holdLinks), only the files'
              names and a kind word that they open as soon as the payment is settled */}
          {held && <PayHold files={d.files || []} />}

          {/* one file or a bare link: the big button here; several files (Alex, 12 Oct) get one button per file and
              Download all under them, as wide as the files' tiles (Alex, 22 Oct) */}
          {!held && !(d.files?.length > 1) && (d.files?.length === 1 ? (
            <button type="button" className="dlv-btn" onClick={() => downloadFiles(d.files, d.link)}>{stageAction(d.stage)}</button>
          ) : (
            <a className="dlv-btn" href={safe(d.link)} target="_blank" rel="noreferrer">{stageAction(d.stage)}</a>
          ))}
          {!held && d.files?.length > 1 && <FileList files={d.files} title={d.title} />}
          {/* not on a phone (Alex, 5 Dec): a zip of gigabytes has no use there, each file has its own button */}
          {!held && d.files?.length > 1 && !canShareFiles() && (
            <button type="button" className="dlv-btn dlv-all" onClick={() => downloadAll(d.files, d.link, (d.title || '').includes(d.client || '\u0000') ? d.title : [d.client, d.title].filter(Boolean).join(' - '))}>Download all {d.files.length} files</button>
          )}
          {/* one file uploaded to pCloud: Save to Photos under the big button, on a phone */}
          {!held && !(d.files?.length > 1) && d.files?.length === 1 && (
            <div className="dlv-one-photos"><SaveToPhotos file={d.files[0]} /></div>
          )}
          {/* one line with dots instead of three stacked greys */}
          <p className="dlv-meta">
            {[
              // the host's name (pCloud) is not shown (Alex, 4 Dec: "not needed")
              /^\s*pcloud\s*$/i.test(d.linkLabel || '') ? '' : d.linkLabel,
              d.linkExpires ? `Until ${fmt(d.linkExpires)}` : '',
            ].filter(Boolean).map((t, i) => <span key={i}>{t}</span>)}
            {d.password && <span>Password <b className="dlv-pass">{d.password}</b></span>}
          </p>
          {/* thumbnails (Alex, 22 Oct): each shown as it is, with its own Download */}
          {d.thumbs?.length > 0 && (
            <div className="dlv-thumbs" style={{ '--tcols': thumbCols(d.thumbs.length) }} data-cols={thumbCols(d.thumbs.length)}>
              <h2>{d.thumbs.length > 1 ? 'Thumbnails' : 'Thumbnail'}</h2>
              <ul className="dlv-thumb-grid">
                {d.thumbs.map((t) => (
                  <li key={t.url}>
                    {held
                      ? <span className="dlv-thumb-img"><img src={t.url} alt={t.name} loading="lazy" draggable="false" onContextMenu={(e) => e.preventDefault()} style={t.w && t.h ? { aspectRatio: `${t.w} / ${t.h}` } : undefined} /></span>
                      : <a className="dlv-thumb-img" href={safe(t.url)} target="_blank" rel="noreferrer" title={t.name}>
                          <img src={t.url} alt={t.name} loading="lazy" style={t.w && t.h ? { aspectRatio: `${t.w} / ${t.h}` } : undefined} />
                        </a>}
                    <div className="dlv-thumb-foot">
                      <span className="dlv-thumb-meta">{t.w && t.h ? `${t.w} × ${t.h}` : t.name}</span>
                      {/* a phone saves the picture to Photos (Alex, 4 Dec: Download left ".download" files in Files) */}
                      {!held && (canShareFiles()
                        ? <SaveToPhotos file={{ ...t, url: t.url }} direct />
                        : <a className="dlv-btn ghost dlv-each-btn" href={safe(thumbDl(t))} download={t.name}>Download</a>)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {/* Final Deliverables' credits (Alex, 23 Oct): after the pictures, before the fine print */}
          {d.stage === 'deliverables' && d.credits?.length > 0 && <Credits list={d.credits} />}
          {/* Final Deliverables' fine print (Alex, 22 Oct): small and quiet, under the files */}
          {d.fine && <p className="dlv-fine" lang="el">{d.fine}</p>}
        </section>

        {(d.note || d.feedbackBy) && (
          <section className="dlv-band dlv-say">
            {d.note && <p className="dlv-note">{d.note}</p>}
            {d.feedbackBy && <p className="dlv-by">Your notes by <b>{fmt(d.feedbackBy)}</b></p>}
          </section>
        )}

        {d.stage !== 'deliverables' && d.credits?.length > 0 && (
          <section className="dlv-block">
            <Credits list={d.credits} />
          </section>
        )}

        {d.deliverables?.length > 0 && (
          <section className="dlv-block">
            <h2>What is included</h2>
            <ul className="plain dlv-files">
              {d.deliverables.map((x, i) => (
                <li key={i}><b>{x.name}</b>{[x.format, x.notes].filter(Boolean).length ? <span className="muted">{[x.format, x.notes].filter(Boolean).join(' · ')}</span> : null}</li>
              ))}
            </ul>
          </section>
        )}

        {/* no answer form on the client's page any more (Alex, 22 Oct): no Approve or Ask for changes, as on an estimate */}

        <footer className="dlv-band dlv-end">
          {(d.contact?.name || d.contact?.email || d.contact?.phone) && (
            <p className="dlv-contact">
              {d.contact.name}
              {d.contact.email && <> · <a href={`mailto:${d.contact.email}`}>{d.contact.email}</a></>}
              {d.contact.phone && <> · <a href={`tel:${d.contact.phone}`}>{d.contact.phone}</a></>}
            </p>
          )}
          {d.company?.footer && <p className="dlv-foot">{d.company.footer}</p>}
          {/* the company's site, small, at the very foot (Alex, 4 Dec) */}
          <p className="dlv-site-link"><a href="https://themadlions.com/" target="_blank" rel="noreferrer">themadlions.com</a></p>
        </footer>
      </div>
    </div>
  )
}

// role on the left, name on the right; a line typed with no role stands on its own across both. Copy under them
// puts them on the clipboard as plain lines for a YouTube description (Alex, 23 Oct).
function Credits({ list }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    if (!(await copyText(youtubeCredits(list)))) return
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }
  return (
    <div className="dlv-credits-wrap">
      <h2>Credits</h2>
      <dl className="dlv-credits">
        {list.map((c, i) => (c.role
          ? <div key={i}><dt>{c.role}</dt><dd>{c.name}</dd></div>
          : <div key={i} className="solo"><dd>{c.name}</dd></div>))}
      </dl>
      <button type="button" className={`dlv-btn ghost dlv-each-btn dlv-credits-copy${copied ? ' done' : ''}`} onClick={copy} title="Copy the credits for a YouTube description">
        {copied ? 'Copied' : 'Copy Credits'}
      </button>
    </div>
  )
}

/* Held until paid (Alex, 10 Nov: "very sweetly, that the payment has to be settled for the links to open"): the files
   by name, each with a small lock, and a warm note in Greek with the same in English under it. */
const LOCK = <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>
const sizeOf = (n) => (n > 1e9 ? `${(n / 1e9).toFixed(1)} GB` : `${Math.max(1, Math.round(n / 1e6))} MB`)
const HEART = (
  <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 20.6s-7.4-4.6-9.6-9C.9 8.3 2.8 4.6 6.5 4.6c2.1 0 3.6 1.2 5.5 3.4 1.9-2.2 3.4-3.4 5.5-3.4 3.7 0 5.6 3.7 4.1 7-2.2 4.4-9.6 9-9.6 9z" /></svg>
)
/* The note itself, the same in the pop-up and in the page */
function HoldNote({ onClose }) {
  return (
    <>
      {onClose && (
        <button type="button" className="dlv-hold-x" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>
        </button>
      )}
      <span className="dlv-hold-ico">{HEART}</span>
      <h2 lang="el">Τα αρχεία σας είναι έτοιμα!</h2>
      {/* short (Alex, 10 Nov: "make it smaller, it is long") */}
      <p lang="el">Ήταν χαρά μας να δουλέψουμε μαζί σας. Μόλις τακτοποιηθεί η εξόφληση, τα links θα ανοίξουν εδώ για να τα κατεβάσετε.</p>
      <p className="dlv-hold-thanks" lang="el">Σας ευχαριστούμε θερμά!</p>
      <p className="dlv-hold-en">Your files are ready and open right here once the payment is settled. Thank you!</p>
      {onClose && <button type="button" className="dlv-btn dlv-hold-ok" onClick={onClose}>Εντάξει</button>}
    </>
  )
}

/* The note opens as a glass pop-up over the blurred page (Alex, 10 Nov: "a pop-up glass, the page blurred behind,
   and when you close it, it goes and becomes as it is now"): on close it flies into its place in the page, shrinking
   to the card there, while the blur fades; the card in the page shows once it lands. */
function PayHold({ files }) {
  const [pop, setPop] = useState(true)
  const [leaving, setLeaving] = useState(false)
  const box = useRef(null)
  const spot = useRef(null)
  // the pop-up goes into the page's own .pub.dlv (its colours and styles), found once the page is on screen; until
  // then, and if it cannot be found, the card in the page simply shows (Alex, 10 Nov: before, it went unstyled to
  // the foot of the page while the card waited hidden, and nothing showed)
  const [host, setHost] = useState(null)
  useLayoutEffect(() => { setHost(spot.current?.closest('.pub.dlv') || null) }, []) // before the first paint, so the card does not flash
  const popping = pop && !!host
  /* The pop-up hangs straight off the body, over the whole screen, in a frame that carries the page's own classes and
     colours (display: contents, so it takes no room), so nothing in the page can clip or move it. The card in the page
     hides only once the pop-up is really on screen, fixed and visible; if it is not, the pop-up is dropped and the
     card simply shows (Alex, 10 Nov: "the window does not come up", the card's place empty). */
  const [up, setUp] = useState(false)
  useLayoutEffect(() => {
    if (!popping) { setUp(false); return }
    const el = box.current, layer = el?.parentElement
    const ok = !!el && !!layer && getComputedStyle(layer).position === 'fixed' && el.getBoundingClientRect().height > 40
    if (ok) setUp(true); else setPop(false)
  }, [popping])
  const frameRef = (el) => { if (el && host) el.setAttribute('style', `${host.getAttribute('style') || ''};display:contents`) }
  useEffect(() => {
    if (!pop || !host) return
    const onKey = (e) => { if (e.key === 'Escape') close() }
    window.addEventListener('keydown', onKey)
    document.documentElement.classList.add('dlv-hold-open')
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('dlv-hold-open') }
  }, [pop, host]) // eslint-disable-line react-hooks/exhaustive-deps
  const close = () => {
    if (leaving) return
    const from = box.current, to = spot.current
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!from || !to || !from.animate || still) { setPop(false); return }
    to.scrollIntoView({ block: 'center', behavior: 'instant' })
    const a = from.getBoundingClientRect(), b = to.getBoundingClientRect()
    setLeaving(true)
    const fly = from.animate([
      { transform: 'none', borderRadius: getComputedStyle(from).borderRadius },
      { transform: `translate(${b.left - a.left}px, ${b.top - a.top}px) scale(${b.width / a.width}, ${b.height / a.height})`, borderRadius: getComputedStyle(to).borderRadius },
    ], { duration: 560, easing: 'cubic-bezier(.65, 0, .25, 1)', fill: 'forwards' })
    fly.onfinish = () => { setPop(false); setLeaving(false) }
  }
  return (
    <div className="dlv-hold">
      <div ref={spot} className={`dlv-hold-card${popping && up ? ' waiting' : !pop ? ' landed' : ''}`}><HoldNote /></div>
      {files.length > 0 && (
        <ul className="plain dlv-hold-files">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`}>
              <span className="dlv-hold-lock">{LOCK}</span>
              <span className="dlv-each-name">{f.name}</span>
              {f.size > 0 && <span className="dlv-each-size">{sizeOf(f.size)}</span>}
            </li>
          ))}
        </ul>
      )}
      {popping && createPortal(
        <div ref={frameRef} className={host.className} data-hold-frame="">
          <div className={`dlv-hold-pop${leaving ? ' leaving' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) close() }}>
            <div ref={box} className="dlv-hold-card dlv-hold-glass" role="dialog" aria-modal="true" aria-label="Your files are ready"><HoldNote onClose={close} /></div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
