// THEMADLIONS Projects · pCloud storage door (Supabase Edge Function "pcloud")
//
// The app hands files to this function and it puts them in Alex's pCloud, under one root
// folder, in a folder per project or chat room. The pCloud token lives only here, as a
// secret; no browser ever sees it. Every call carries the signed-in member's Supabase token,
// and the same database rules the app uses (can_view_project, can_read_chat, my_perm,
// is_admin) decide what that member may upload, open or delete.
//
// Deploy: Supabase > Edge Functions > Deploy a new function > via Editor, name "pcloud",
// paste this file, Deploy. Secrets (Edge Functions > Secrets):
//   PCLOUD_TOKEN   the access token from Settings > Integrations > pCloud > Connect
//   PCLOUD_HOST    eapi.pcloud.com for a European account (default), api.pcloud.com for a US one
//   PCLOUD_ROOT    the folder everything goes under, default "/TML HUB"
//
//   PCLOUD_FULL_TOKEN  (27 Oct, optional) a token of the app "TML HUB Library", which sees all of Alex's pCloud,
//                  not only this app's own folder. With it the deliveries go into Alex's own folders (below).
//
// Actions (POST, JSON or multipart): ping · upload · link · links · raw · delete · backup ·
// deliveryStart · deliveryChunk · deliveryFinish · deliveryFolderLink · deliveryRemove · deliveryLabels ·
// uploadStart · uploadChunk · uploadFinish (a big file, e.g. a song kept as its WAV, 29 Oct) ·
// filesList · filesLink · filesShare · filesMkdir · filesRename · filesMove · filesTrash · filesUploadStart · filesChunk ·
// filesUploadFinish · filesDupes (Database > pCloud, the whole pCloud with PCLOUD_FULL_TOKEN, 29 Oct) · filesInfo · filesCopy ·
// filesZip · filesTreeLink · filesMakeZip · filesExtract(Progress) · filesTrashList · filesRestore · filesPurge · filesLinks ·
// filesLinkChange · filesLinkDelete · filesUploadLink · filesRevisions · filesRevert · filesFetch · filesShares ·
// filesShareFolder · filesUnshare (full management, 29 Oct). See src/lib/pcloud.js.
// Where a delivery goes (Alex, 27 Oct): with PCLOUD_FULL_TOKEN, RoughCut and PreFinal Cut straight into
// "/Projects - RoughCuts" (no folder of their own, so they can be emptied together), Final Deliverables into
// "/Projects - FinalCuts/<label>/<project>" (the record label, picked from that folder's own folders: deliveryLabels).
// Without it, ROOT/Deliveries/<stage>/<project>. No dated folder under the project any more: the delivery's one link
// is a pCloud link to exactly its own files (gettreepublink), not to the folder. Deliveries made before keep their
// folders and their links; anything under ROOT goes on through PCLOUD_TOKEN.
// deliveryRemove (27 Oct): one file of a delivery taken off it, or replaced, goes to pCloud's trash too, so the
// delivery's Download all (the folder's link) no longer holds it; only a file inside ROOT/Deliveries.
// deliveryStart / deliveryChunk / deliveryFinish (Share = edit, or administrators): a cut for a client
// goes into ROOT/Deliveries/<stage>/<title> in pieces of a few MB through pCloud's upload session
// (upload_create, upload_write in order, upload_save; the calls pCloud's own apps use), so a file of
// any size fits in this function's limits and the token never leaves it; then a public pCloud link
// for the delivery page. (A pCloud upload link was tried first; pCloud answered "Log in required" to
// a browser sending to it, 12 Oct.) Several files for one delivery go into a folder of their own
// (ROOT/Deliveries/<stage>/<title>/<version or date>) and deliveryFolderLink makes one public link for
// that folder, so the client gets them all on one page.
// publicDirect / publicFile (no account: the client's delivery page): for a public link this pCloud
// account made, its file's direct download address, or the file's bytes themselves (Save to Photos on a
// phone needs them in the page, and pCloud's servers do not let a page fetch them). A browser cannot
// ask pCloud's API itself; it is refused. Any other public link is refused here too. Deployed with
// verify_jwt off for this reason; every other action checks the caller's own sign-in below.
// backup (administrators): the files the app sends (the workspace's data) and the site's code as
// GitHub keeps it (a zip of the main branch) go into ROOT/Backups/<date time>, so the whole thing
// can be put back if anything happens to the site. The newest 30 are kept, older dated folders go to the trash.
// Scopes: a project (its files, photos and songs), a chat room, the company library (the
// people and locations of the Database page, shared by every project), or ids: Database > ID sheets,
// the permission "idsheets" (view to open, edit to upload or delete), files only into ROOT/ID sheets/<name>
// and only those recorded in the id_sheets table (supabase/id_sheets.sql).

// deno-lint-ignore-file no-explicit-any
import { createClient } from 'npm:@supabase/supabase-js@2'

const HOST = Deno.env.get('PCLOUD_HOST') || 'eapi.pcloud.com'
const TOKEN = Deno.env.get('PCLOUD_TOKEN') || ''
const ROOT = '/' + (Deno.env.get('PCLOUD_ROOT') || '/TML HUB').replace(/^\/+|\/+$/g, '')
const FULL = Deno.env.get('PCLOUD_FULL_TOKEN') || ''
const ROUGH = '/Projects - RoughCuts'
const FINAL = '/Projects - FinalCuts'
const REPO = 'alexisdigipro-hub/themadlions-projects'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (body: any, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } })

/* One pCloud API call. The token goes as a parameter, which is what pCloud's own SDK does. */
async function pc(method: string, params: Record<string, any> = {}, body?: BodyInit, token = TOKEN) {
  const url = new URL(`https://${HOST}/${method}`)
  url.searchParams.set('access_token', token)
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) url.searchParams.set(k, String(v))
  const res = await fetch(url, body ? { method: 'POST', body } : undefined)
  const data = await res.json().catch(() => ({ result: -1, error: `pCloud answered ${res.status}` }))
  if (data.result !== 0) throw new Error(data.error ? `pCloud: ${data.error}` : `pCloud error ${data.result}`)
  return data
}

/* A folder name pCloud accepts: no slashes or other path characters, not too long. */
const segment = (s: any) => String(s || '').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'Untitled'

/* ROOT/a/b/c, each level created if missing (pCloud creates one level at a time). */
async function ensureFolder(parts: string[]) {
  let path = ROOT
  await pc('createfolderifnotexists', { path })
  for (const p of parts.map(segment)) {
    path += '/' + p
    await pc('createfolderifnotexists', { path })
  }
  return path
}

/* A delivery's folder: under ROOT/Deliveries (the app's own folder), or with the full token Alex's own two folders.
   Nothing climbing out of them. */
const inFull = (path: string) => !!FULL && (path === ROUGH || path.startsWith(`${ROUGH}/`) || path.startsWith(`${FINAL}/`))
const isDelivery = (path: string) => !path.includes('..') && (path.startsWith(`${ROOT}/Deliveries/`) || inFull(path))
const tokenFor = (path: string) => (inFull(path) ? FULL : TOKEN)

/* base/a/b, each level created if missing, with the token that folder belongs to. */
async function ensureAt(base: string, parts: string[], token: string) {
  let path = base
  let meta = (await pc('createfolderifnotexists', { path }, undefined, token)).metadata
  for (const p of parts.map(segment)) {
    path += '/' + p
    meta = (await pc('createfolderifnotexists', { path }, undefined, token)).metadata
  }
  return { path, folderid: Number(meta?.folderid) }
}

/* Is this a public link either token made? */
async function ownLink(code: string) {
  for (const token of [TOKEN, FULL].filter(Boolean)) {
    const mine = await pc('listpublinks', {}, undefined, token)
    const hit = (mine.publinks || []).find((p: any) => p.code === code)
    if (hit) return { hit, token }
  }
  return null
}

type Scope = { kind: 'project' | 'chat' | 'library' | 'ids' | 'logos'; id: string }

/* Is this pCloud file recorded anywhere in this piece of data? Every record the app keeps for a
   pCloud file (a project file, a photo, a song, a chat attachment) carries "fileid": <n>. */
const mentions = (data: any, fileid: number) => new RegExp(`"fileid":${fileid}(?![0-9])`).test(JSON.stringify(data ?? null))

/* The library rows the caller can read (people, locations), for photos kept there. */
async function inLibrary(db: any, fileid: number) {
  const { data } = await db.from('library').select('data').in('kind', ['contact', 'location'])
  return mentions(data, fileid)
}

/* Where an upload into the app's folders goes, after the same checks for upload, uploadStart and uploadFinish;
   null when the person may not put a file there. */
async function uploadPlace(db: any, uid: string, body: any): Promise<string | null> {
  if (!(await allowed(db, uid, body.scope, undefined, false, true))) return null
  // into a project: the project must be the person's to change, or they have Files = edit (security check, 27 Oct)
  if (body.scope?.kind === 'project') {
    const [{ data: perm }, { data: canEdit }] = await Promise.all([db.rpc('my_perm', { p_module: 'files' }), db.rpc('can_edit_project', { pid: body.scope.id })])
    if (perm !== 'edit' && !canEdit) return null
  }
  // ID sheets only ever go under ROOT/ID sheets; the folders the server keeps (Backups, Deliveries, ID sheets, and
  // Library for anything but the library) never take an upload from here, and two levels at most
  const parts = (Array.isArray(body.folder) ? body.folder : []).slice(0, 2)
  const top = segment(parts[0]).toLowerCase()
  const reserved = ['backups', 'deliveries', 'id sheets', 'logos', ...(body.scope?.kind === 'library' ? [] : ['library'])]
  const ownFolder = body.scope?.kind === 'ids' || body.scope?.kind === 'logos'
  if (!ownFolder && reserved.includes(top)) return null
  // logos in a folder a brand (Alex, 28 Oct: "they have different versions for different uses")
  return ensureFolder(body.scope?.kind === 'ids' ? ['ID sheets', ...parts.slice(-1)] : body.scope?.kind === 'logos' ? ['Logos', ...parts.slice(-1)] : parts)
}

/* What the caller may do, asked of the database with the caller's own token, so the answer is
   exactly what Row Level Security would say. With a fileid the file must also be recorded in
   that project or that room, so a member cannot fetch another project's file by guessing ids. */
// a project as this caller may read it: through project_docs (supabase/budget_privacy.sql), which leaves the amounts out
// for someone without Budget; before that file has run the function is missing and the table answers
async function projectOf(db: any, id: string): Promise<any[] | null> {
  const r = await db.rpc('project_docs', { p_ids: [id] })
  if (!r.error) return r.data
  return (await db.from('projects').select('data').eq('id', id)).data
}

async function allowed(db: any, uid: string, scope: Scope, fileid?: number, forDelete = false, forUpload = false) {
  if (!scope || !scope.id) return false
  // an ID sheet's picture only ever through its own scope, whatever a project or the library says (security review, 25 Oct)
  if (fileid && scope.kind !== 'ids' && scope.kind !== 'logos') {
    const { data: isId } = await db.rpc('is_id_sheet_file', { p_fileid: fileid })
    if (isId) return false
  }
  if (scope.kind === 'project') {
    const { data: ok } = await db.rpc('can_view_project', { pid: scope.id })
    if (!ok) return false
    if (forDelete) {
      // files need Files & notes = edit; photos and songs need the project itself editable
      const [{ data: perm }, { data: canEdit }] = await Promise.all([db.rpc('my_perm', { p_module: 'files' }), db.rpc('can_edit_project', { pid: scope.id })])
      if (perm !== 'edit' && !canEdit) return false
    }
    if (fileid) {
      // recorded anywhere in this project, or in the library when it is a person's or a
      // location's photo shown inside the project
      const data = await projectOf(db, scope.id)
      if (!data?.length) return false
      if (!mentions(data[0].data, fileid) && !(await inLibrary(db, fileid))) return false
    }
    return true
  }
  if (scope.kind === 'library') {
    const { data: ws } = await db.rpc('my_ws')
    if (!ws) return false
    if (forDelete || forUpload) {
      const { data: canEdit } = await db.rpc('can_edit_any')
      if (!canEdit) return false
    }
    if (fileid && !(await inLibrary(db, fileid))) return false
    return true
  }
  if (scope.kind === 'ids') {
    const { data: perm } = await db.rpc('my_perm', { p_module: 'idsheets' })
    if (perm !== 'view' && perm !== 'edit') return false
    if ((forDelete || forUpload) && perm !== 'edit') return false
    if (fileid) {
      const { data } = await db.from('id_sheets').select('id').eq('fileid', fileid).limit(1)
      if (!data?.length) return false
    }
    return true
  }
  // Database > Logos (Alex, 28 Oct): the permission "logos" (view to open, edit to upload or delete), files only into
  // ROOT/Logos/<brand> and only those recorded in the logos table (supabase/logos.sql)
  if (scope.kind === 'logos') {
    const { data: perm } = await db.rpc('my_perm', { p_module: 'logos' })
    if (perm !== 'view' && perm !== 'edit') return false
    if ((forDelete || forUpload) && perm !== 'edit') return false
    if (fileid) {
      const { data } = await db.from('logos').select('id').eq('fileid', fileid).limit(1)
      if (!data?.length) return false
    }
    return true
  }
  if (scope.kind === 'chat') {
    const { data: ok } = await db.rpc('can_read_chat', { p_chat: scope.id })
    if (!ok) return false
    if (fileid) {
      // the JSON goes as text: .contains() with an array writes a Postgres array literal
      // ({[object Object]}), which never matched, so every chat file was refused (Alex, 8 Oct)
      const { data } = await db.from('messages').select('id, user_id').eq('chat_id', scope.id).filter('attachments', 'cs', JSON.stringify([{ fileid }]))
      if (!data?.length) return false
      if (forDelete && data[0].user_id !== uid) {
        const { data: adm } = await db.rpc('is_admin')
        if (!adm) return false
      }
    }
    return true
  }
  return false
}

/* Database > pCloud's pictures, videos and downloads (Alex, 29 Oct: "neither videos nor photos"): a link pCloud makes
   works only from the address that asked for it, which is this function, never the person's browser. So the page gets
   an address of this function, signed and good for a few hours, and the function fetches the file from pCloud and
   passes it on, with Range so a video can be played and moved through. The key is made from the full token and never
   leaves the function. */
const enc = new TextEncoder()
let signKey: CryptoKey | null = null
async function sig(text: string) {
  signKey ||= await crypto.subtle.importKey('raw', await crypto.subtle.digest('SHA-256', enc.encode('pcloud-stream:' + FULL)), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const b = new Uint8Array(await crypto.subtle.sign('HMAC', signKey, enc.encode(text)))
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '').slice(0, 32)
}
const SELF = (Deno.env.get('SUPABASE_URL') || '') + '/functions/v1/pcloud'
async function signed(kind: string, fileid: number | string, name = '', hours = 6) {
  const t = `${kind}.${fileid}.${Math.floor(Date.now() / 1000) + hours * 3600}`
  return `${SELF}?s=${t}.${await sig(t)}${name ? `&n=${encodeURIComponent(name)}` : ''}`
}
async function stream(req: Request) {
  const u = new URL(req.url)
  const m = (u.searchParams.get('s') || '').match(/^(thumb|file|video|dl|zip)\.([0-9fd-]+)\.(\d+)\.([\w-]{32})$/)
  const plain = (t: string, status: number) => new Response(t, { status, headers: { ...CORS, 'Content-Type': 'text/plain; charset=utf-8' } })
  if (!m || !FULL) return plain('Not found.', 404)
  const [, kind, id, exp, given] = m
  if (Number(exp) < Date.now() / 1000 || (await sig(`${kind}.${id}.${exp}`)) !== given) return plain('This link has run out. Open the file again.', 403)
  const fileid = Number(id)
  try {
    let link: any = null
    // several files and folders as one zip (f<id>-d<id>-...), made by pCloud as it is read
    if (kind === 'zip') {
      const ids = id.split('-')
      const num = (c: string) => ids.filter((x) => x[0] === c).map((x) => Number(x.slice(1))).filter(Boolean).join(',')
      link = await pc('getziplink', { fileids: num('f') || undefined, folderids: num('d') || undefined, forcedownload: 1, filename: (u.searchParams.get('n') || 'pCloud') + '.zip' }, undefined, FULL)
    } else if (kind === 'thumb') link = await pc('getthumblink', { fileid, size: '320x180', crop: 0 }, undefined, FULL)
    else if (kind === 'video') {
      // pCloud's own web copy (H.264, 720p) when it has one, else the original
      try { link = await pc('getvideolink', { fileid, resolution: '1280x720', vbitrate: 3000, abitrate: 192, skipfilename: 1 }, undefined, FULL) } catch { link = null }
      if (!link?.path) link = await pc('getfilelink', { fileid }, undefined, FULL)
    } else link = await pc('getfilelink', { fileid, forcedownload: kind === 'dl' ? 1 : 0 }, undefined, FULL)
    const range = req.headers.get('range')
    const get = (l: any) => fetch(`https://${(l.hosts || [HOST])[0]}${l.path}`, { method: req.method === 'HEAD' ? 'HEAD' : 'GET', headers: range ? { Range: range } : {} })
    let up = await get(link)
    // the web copy not there after all: the original
    if (kind === 'video' && !up.ok && up.status !== 206) { await up.body?.cancel(); up = await get(await pc('getfilelink', { fileid }, undefined, FULL)) }
    if (!up.ok && up.status !== 206) return plain(`pCloud answered ${up.status}.`, 502)
    const h = new Headers({ ...CORS, 'Accept-Ranges': 'bytes', 'Cache-Control': kind === 'thumb' ? 'private, max-age=21600' : 'private, max-age=3600', 'Access-Control-Expose-Headers': 'Content-Length, Content-Range' })
    for (const k of ['content-type', 'content-length', 'content-range', 'last-modified', 'etag']) { const v = up.headers.get(k); if (v) h.set(k, v) }
    if (kind === 'dl' || kind === 'zip') h.set('Content-Disposition', `attachment; filename*=UTF-8''${encodeURIComponent((u.searchParams.get('n') || 'file') + (kind === 'zip' ? '.zip' : ''))}`)
    return new Response(req.method === 'HEAD' ? null : up.body, { status: up.status, headers: h })
  } catch (e) {
    console.error('pcloud stream', (e as Error).message)
    return plain((e as Error).message || 'pCloud did not give the file.', 502)
  }
}

// One piece written to a pCloud upload. pCloud sometimes leaves the first write of a new upload hanging (2 Dec 2026:
// two minutes, then "connection closed before message completed", so the page stood at 0% and looked dead); a write
// that has not answered in 25 s is dropped and sent again, up to three times. Writing the same bytes at the same
// place twice is harmless.
async function writePiece(url: URL, bytes: ArrayBuffer): Promise<{ result: number; error?: string }> {
  let last = 'pCloud did not answer'
  for (let t = 0; t < 3; t++) {
    try {
      const res = await fetch(url, { method: 'PUT', body: bytes, signal: AbortSignal.timeout(25000) })
      return await res.json().catch(() => ({ result: -1, error: `pCloud answered ${res.status}` }))
    } catch (e) {
      last = (e as Error)?.name === 'TimeoutError' ? 'pCloud did not answer in time' : 'pCloud dropped the connection'
    }
  }
  return { result: -1, error: last }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: { ...CORS, 'Access-Control-Allow-Headers': CORS['Access-Control-Allow-Headers'] + ', range', 'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS' } })
  // a signed picture, video or download for Database > pCloud (no sign-in: the signature is the permission)
  if (req.method === 'GET' || req.method === 'HEAD') return stream(req)
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  if (!TOKEN) return json({ error: 'PCLOUD_TOKEN is not set in the function secrets.' }, 500)

  // the client's delivery page, signed in to nothing: only public links of this account
  if (!(req.headers.get('content-type') || '').includes('multipart/form-data')) {
    const pre = await req.clone().json().catch(() => ({}))
    if (pre.action === 'publicDirect' || pre.action === 'publicFile') {
      try {
        const code = String(pre.code || '')
        if (!/^[A-Za-z0-9]{8,80}$/.test(code)) return json({ error: 'No link.' }, 400)
        const own = await ownLink(code)
        if (!own) return json({ error: 'Not a link of this production.' }, 403)
        const r = await pc('getpublinkdownload', { code, forcedownload: pre.action === 'publicDirect' ? 1 : 0 }, undefined, own.token)
        const url = `https://${Array.isArray(r.hosts) && r.hosts.length ? r.hosts[0] : HOST}${r.path}`
        if (pre.action === 'publicDirect') return json({ ok: true, url })
        const file = await fetch(url)
        if (!file.ok) return json({ error: `pCloud answered ${file.status}` }, 502)
        const headers: Record<string, string> = { ...CORS, 'Content-Type': file.headers.get('content-type') || 'application/octet-stream', 'Access-Control-Expose-Headers': 'Content-Length' }
        const len = file.headers.get('content-length')
        if (len) headers['Content-Length'] = len
        return new Response(file.body, { headers })
      } catch (e) {
        return json({ error: (e as Error).message || String(e) }, 502)
      }
    }
  }

  const auth = req.headers.get('Authorization') || ''
  const apikey = req.headers.get('apikey') || Deno.env.get('SUPABASE_ANON_KEY') || ''
  const db = createClient(Deno.env.get('SUPABASE_URL') || '', apikey, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } })
  const { data: userData } = await db.auth.getUser(auth.replace(/^Bearer\s+/i, ''))
  const uid = userData?.user?.id
  if (!uid) return json({ error: 'Not signed in.' }, 401)

  try {
    let action = ''
    let body: any = {}
    let file: File | null = null
    let files: File[] = []
    if ((req.headers.get('content-type') || '').includes('multipart/form-data')) {
      const fd = await req.formData()
      action = String(fd.get('action') || '')
      files = fd.getAll('file').filter((f) => f instanceof File) as File[]
      file = files[0] || null
      body = { folder: JSON.parse(String(fd.get('folder') || '[]')), scope: JSON.parse(String(fd.get('scope') || 'null')), uploadid: fd.get('uploadid'), offset: fd.get('offset'), path: String(fd.get('path') || '') }
    } else {
      body = await req.json().catch(() => ({}))
      action = String(body.action || '')
    }

    if (action === 'ping') {
      const { data: adm } = await db.rpc('is_admin')
      if (!adm) return json({ error: 'Administrators only.' }, 403)
      const me = await pc('userinfo')
      await pc('createfolderifnotexists', { path: ROOT })
      return json({ ok: true, email: me.email, host: HOST, root: ROOT, quota: me.quota, used: me.usedquota })
    }

    if (action === 'upload') {
      if (!file) return json({ error: 'No file.' }, 400)
      const path = await uploadPlace(db, uid, body)
      if (!path) return json({ error: 'You cannot upload there.' }, 403)
      const fd = new FormData()
      fd.append('file', file, file.name)
      const up = await pc('uploadfile', { path, filename: file.name, nopartial: 1, renameifexists: 1 }, fd)
      const meta = up.metadata?.[0]
      if (!meta?.fileid) return json({ error: 'pCloud did not return the file.' }, 502)
      return json({ ok: true, fileid: meta.fileid, name: meta.name, size: meta.size, folder: path })
    }

    // A big file into the same places as upload (Alex, 29 Oct: a song kept as its WAV, not made an MP3): an upload
    // session, the pieces through uploadChunk (8 MB each, in order), then uploadFinish saves it. Both ends check
    // the place again, so a session cannot be saved anywhere upload itself would refuse.
    if (action === 'uploadStart') {
      const path = await uploadPlace(db, uid, body)
      if (!path) return json({ error: 'You cannot upload there.' }, 403)
      const up = await pc('upload_create', {})
      if (!up.uploadid) return json({ error: 'pCloud did not open the upload.' }, 502)
      return json({ ok: true, uploadid: up.uploadid, path })
    }
    // one piece of it, in order (deliveryChunk is for people who may send deliveries; this one is for any upload)
    if (action === 'uploadChunk') {
      const uploadid = Number(body.uploadid)
      const offset = Number(body.offset)
      if (!uploadid || !file || !(offset >= 0)) return json({ error: 'No piece to write.' }, 400)
      const url = new URL(`https://${HOST}/upload_write`)
      url.searchParams.set('access_token', TOKEN)
      url.searchParams.set('uploadid', String(uploadid))
      url.searchParams.set('uploadoffset', String(offset))
      const out = await writePiece(url, await file.arrayBuffer())
      if (out.result !== 0) return json({ error: out.error ? `pCloud: ${out.error}` : `pCloud error ${out.result}`, code: out.result }, 502)
      return json({ ok: true })
    }
    if (action === 'uploadFinish') {
      const path = await uploadPlace(db, uid, body)
      if (!path) return json({ error: 'You cannot upload there.' }, 403)
      const folderid = Number((await pc('createfolderifnotexists', { path })).metadata?.folderid)
      const saved = await pc('upload_save', { uploadid: Number(body.uploadid), folderid, name: segment(body.name || 'file') || 'file', renameifexists: 1 })
      const meta = saved.metadata?.[0] || saved.metadata
      if (!meta?.fileid) return json({ error: 'pCloud did not keep the file.' }, 502)
      return json({ ok: true, fileid: meta.fileid, name: meta.name, size: meta.size, folder: path })
    }

    if (action === 'backup') {
      const { data: adm } = await db.rpc('is_admin')
      if (!adm) return json({ error: 'Administrators only.' }, 403)
      if (!files.length) return json({ error: 'No backup file.' }, 400)
      const stamp = Array.isArray(body.folder) && body.folder.length ? body.folder[body.folder.length - 1] : new Date().toISOString().slice(0, 16).replace('T', ' ').replace(':', '.')
      const path = await ensureFolder(['Backups', stamp])
      const put = async (f: File) => {
        const fd = new FormData()
        fd.append('file', f, f.name)
        const up = await pc('uploadfile', { path, filename: f.name, nopartial: 1, renameifexists: 1 }, fd)
        return up.metadata?.[0]
      }
      const saved: any[] = []
      for (const f of files) saved.push(await put(f))
      // the code: the main branch of the site's repository, as a zip
      let codeError = ''
      try {
        const res = await fetch(`https://codeload.github.com/${REPO}/zip/refs/heads/main`)
        if (!res.ok) throw new Error(`GitHub answered ${res.status}`)
        saved.push(await put(new File([await res.blob()], 'themadlions-projects-code.zip', { type: 'application/zip' })))
      } catch (e) {
        codeError = (e as Error).message
      }
      // keep the newest 30 backups (one a day since 27 Oct); older dated folders go to pCloud's trash
      let pruned = 0
      try {
        const list = await pc('listfolder', { path: ROOT + '/Backups' })
        const dated = (list.metadata?.contents || []).filter((m: any) => m.isfolder && /^\d{4}-\d{2}-\d{2} \d{2}\.\d{2}$/.test(m.name))
        dated.sort((a: any, b: any) => (a.name < b.name ? 1 : -1))
        for (const old of dated.slice(30)) { await pc('deletefolderrecursive', { folderid: old.folderid }); pruned++ }
      } catch { /* keeping more than 30 for a while is harmless */ }
      return json({ ok: true, folder: path, files: saved.filter(Boolean).map((m: any) => ({ name: m.name, size: m.size })), codeError, pruned })
    }

    if (action === 'link') {
      const fileid = Number(body.fileid)
      if (!fileid) return json({ error: 'No file id.' }, 400)
      if (!(await allowed(db, uid, body.scope, fileid))) return json({ error: 'You cannot open this file.' }, 403)
      const r = await pc('getfilelink', { fileid, forcedownload: body.download ? 1 : 0 })
      const host = Array.isArray(r.hosts) && r.hosts.length ? r.hosts[0] : HOST
      return json({ ok: true, url: `https://${host}${r.path}`, expires: r.expires })
    }

    // several links at once, for a gallery or a slide: one permission check for the lot
    if (action === 'links') {
      const ids = (Array.isArray(body.fileids) ? body.fileids : []).map(Number).filter(Boolean).slice(0, 200)
      if (!ids.length) return json({ ok: true, urls: {} })
      const scope = body.scope
      if (!(await allowed(db, uid, scope))) return json({ error: 'You cannot open these files.' }, 403)
      let lib: any = null
      let proj: any = null
      if (scope?.kind === 'project') proj = (await projectOf(db, scope.id))?.[0]?.data
      const ids_ = scope?.kind === 'ids' ? new Set(((await db.from('id_sheets').select('fileid').in('fileid', ids)).data || []).map((r: any) => Number(r.fileid)))
        : scope?.kind === 'logos' ? new Set(((await db.from('logos').select('fileid').in('fileid', ids)).data || []).map((r: any) => Number(r.fileid))) : null
      const known = async (id: number) => {
        if (ids_) return ids_.has(id)
        if ((await db.rpc('is_id_sheet_file', { p_fileid: id })).data) return false
        if (proj && mentions(proj, id)) return true
        if (lib === null) lib = (await db.from('library').select('data').in('kind', ['contact', 'location'])).data || []
        return mentions(lib, id)
      }
      const urls: Record<string, string> = {}
      await Promise.all(ids.map(async (id: number) => {
        if (!(await known(id))) return
        try {
          const r = await pc('getfilelink', { fileid: id })
          const host = Array.isArray(r.hosts) && r.hosts.length ? r.hosts[0] : HOST
          urls[id] = `https://${host}${r.path}`
        } catch { /* gone from pCloud: the app shows the small picture it keeps */ }
      }))
      return json({ ok: true, urls })
    }

    // the file's bytes themselves, for the presentation's slides, which are drawn in the browser
    // and need the picture from this same address
    if (action === 'raw') {
      const fileid = Number(body.fileid)
      if (!fileid) return json({ error: 'No file id.' }, 400)
      if (!(await allowed(db, uid, body.scope, fileid))) return json({ error: 'You cannot open this file.' }, 403)
      const r = await pc('getfilelink', { fileid })
      const host = Array.isArray(r.hosts) && r.hosts.length ? r.hosts[0] : HOST
      const file = await fetch(`https://${host}${r.path}`)
      if (!file.ok) return json({ error: `pCloud answered ${file.status}` }, 502)
      return new Response(file.body, { headers: { ...CORS, 'Content-Type': file.headers.get('content-type') || 'application/octet-stream', 'Cache-Control': 'private, max-age=3600' } })
    }

    if (action === 'delete') {
      const fileid = Number(body.fileid)
      if (!fileid) return json({ error: 'No file id.' }, 400)
      if (!(await allowed(db, uid, body.scope, fileid, true))) return json({ error: 'You cannot delete this file.' }, 403)
      await pc('deletefile', { fileid })
      return json({ ok: true })
    }

    // Database > pCloud (Alex, 29 Oct: "a section where we see and manage the pCloud's files, all the final videos"):
    // the whole pCloud through the TML HUB Library app (PCLOUD_FULL_TOKEN), for the permission "pCloud" (view to look
    // and play, edit to upload, make folders, rename, move, share and put files in pCloud's trash; administrators also
    // folders and the duplicates scan). Nothing is deleted for good: pCloud keeps its trash for a while.
    if (action.startsWith('files')) {
      if (!FULL) return json({ ok: true, ready: false })
      const { data: perm } = await db.rpc('my_perm', { p_module: 'pcloud' })
      const { data: adm } = await db.rpc('is_admin')
      if (perm !== 'view' && perm !== 'edit') return json({ error: 'You do not have the pCloud section.' }, 403)
      const edit = perm === 'edit'
      const P = (method: string, params: Record<string, any> = {}, b?: BodyInit) => pc(method, params, b, FULL)
      // a path in the pCloud: from its root, no climbing up
      const clean = (x: any) => {
        // names are kept as they are (a folder whose name ends in a space is still found, Alex 29 Oct)
        const parts = String(x || '').split('/').filter((t) => t !== '')
        if (parts.some((t) => t === '..' || t === '.')) return ''
        return '/' + parts.join('/')
      }
      // the folders the hub itself writes into stay where they are
      const KEPT = new Set([ROOT.toLowerCase(), ROUGH.toLowerCase(), FINAL.toLowerCase(), '/'])
      const kept = (path: string) => KEPT.has(path.toLowerCase())
      const item = (m: any, base: string) => {
        const path = base === '/' ? `/${m.name}` : `${base}/${m.name}`
        return m.isfolder
          ? { folder: true, name: String(m.name), path, folderid: Number(m.folderid), modified: m.modified }
          : { folder: false, name: String(m.name), path, fileid: Number(m.fileid), size: Number(m.size) || 0, modified: m.modified, created: m.created, type: String(m.contenttype || ''), category: Number(m.category) || 0, thumb: !!m.thumb, hash: String(m.hash || '') }
      }
      const needEdit = () => (edit ? null : json({ error: 'You can only look in the pCloud section.' }, 403))

      if (action === 'filesList') {
        const path = clean(body.path)
        if (!path) return json({ error: 'No such folder.' }, 400)
        // by its number when the page has it: a name pCloud reads differently cannot lose the folder
        const r = await P('listfolder', Number(body.folderid) ? { folderid: Number(body.folderid) } : path === '/' ? { folderid: 0 } : { path })
        // a Mac's hidden files (.DS_Store, ._name) are not shown
        const items = (r.metadata?.contents || []).filter((m: any) => !String(m.name).startsWith('.')).map((m: any) => item(m, path))
        // the small pictures of the videos and photos: signed addresses of this function (pCloud's own thumbnail links
        // work only from here)
        const withThumb = body.nothumbs ? [] : items.filter((i: any) => !i.folder && i.thumb).slice(0, 400)
        const thumbs: Record<string, string> = {}
        for (const i of withThumb) thumbs[i.fileid] = await signed('thumb', i.fileid)
        return json({ ok: true, ready: true, path, folderid: Number(r.metadata?.folderid) || 0, edit, admin: !!adm, items: items.map((i: any) => (thumbs[i.fileid] ? { ...i, thumbUrl: thumbs[i.fileid] } : i)) })
      }
      if (action === 'filesLink') {
        const fileid = Number(body.fileid)
        if (!fileid) return json({ error: 'No file.' }, 400)
        // a big file to download goes through pCloud's own page (a download through here could be cut off after a few
        // minutes); everything else through a signed address of this function
        if (body.download && Number(body.size) > 400e6) return json({ ok: true, url: (await P('getfilepublink', { fileid })).link, page: true })
        const kind = body.download ? 'dl' : body.preview === 'video' ? 'video' : 'file'
        // a video: the original (most mp4s play as they are) and pCloud's 720p web copy, the page tries one then the other
        if (kind === 'video') return json({ ok: true, url: await signed('file', fileid), web: await signed('video', fileid) })
        return json({ ok: true, url: await signed(kind, fileid, String(body.name || '')) })
      }
      if (action === 'filesShare') {
        const no = needEdit(); if (no) return no
        if (Number(body.fileid)) return json({ ok: true, url: (await P('getfilepublink', { fileid: Number(body.fileid) })).link })
        if (Number(body.folderid)) return json({ ok: true, url: (await P('getfolderpublink', { folderid: Number(body.folderid) })).link })
        return json({ error: 'Nothing to share.' }, 400)
      }
      if (action === 'filesMkdir') {
        const no = needEdit(); if (no) return no
        const path = clean(body.path)
        if (!path) return json({ error: 'No such folder.' }, 400)
        const r = await P('createfolderifnotexists', { path: (path === '/' ? '' : path) + '/' + segment(body.name) })
        return json({ ok: true, folderid: Number(r.metadata?.folderid) })
      }
      if (action === 'filesRename' || action === 'filesMove') {
        const no = needEdit(); if (no) return no
        const fileid = Number(body.fileid), folderid = Number(body.folderid)
        const from = clean(body.from)
        if (folderid && kept(from)) return json({ error: 'The hub writes into this folder; it stays where it is, with its name.' }, 403)
        const to: Record<string, any> = {}
        if (action === 'filesRename') to.toname = segment(body.name).slice(0, 200)
        else {
          const dest = clean(body.to)
          if (!dest) return json({ error: 'No such folder.' }, 400)
          if (folderid && (dest + '/').toLowerCase().startsWith((from + '/').toLowerCase())) return json({ error: 'A folder cannot go inside itself.' }, 400)
          to.topath = dest === '/' ? '/' : dest + '/'
        }
        if (fileid) await P('renamefile', { fileid, ...to })
        else if (folderid) await P('renamefolder', { folderid, ...to })
        else return json({ error: 'Nothing to change.' }, 400)
        return json({ ok: true })
      }
      if (action === 'filesTrash') {
        const no = needEdit(); if (no) return no
        const fileid = Number(body.fileid), folderid = Number(body.folderid)
        if (fileid) { await P('deletefile', { fileid }); return json({ ok: true }) }
        if (folderid) {
          if (!adm) return json({ error: 'Only an administrator puts a whole folder in the trash.' }, 403)
          if (kept(clean(body.from))) return json({ error: 'The hub writes into this folder; it stays.' }, 403)
          await P('deletefolderrecursive', { folderid })
          return json({ ok: true })
        }
        return json({ error: 'Nothing to put in the trash.' }, 400)
      }
      // an upload into any folder: a session, the pieces in order, then saved there
      if (action === 'filesUploadStart') {
        const no = needEdit(); if (no) return no
        const up = await P('upload_create', {})
        return json({ ok: true, uploadid: up.uploadid })
      }
      if (action === 'filesChunk') {
        const no = needEdit(); if (no) return no
        const uploadid = Number(body.uploadid), offset = Number(body.offset)
        if (!uploadid || !file || !(offset >= 0)) return json({ error: 'No piece to write.' }, 400)
        const url = new URL(`https://${HOST}/upload_write`)
        url.searchParams.set('access_token', FULL)
        url.searchParams.set('uploadid', String(uploadid))
        url.searchParams.set('uploadoffset', String(offset))
        const out = await writePiece(url, await file.arrayBuffer())
        if (out.result !== 0) return json({ error: out.error ? `pCloud: ${out.error}` : `pCloud error ${out.result}` }, 502)
        return json({ ok: true })
      }
      if (action === 'filesUploadFinish') {
        const no = needEdit(); if (no) return no
        const path = clean(body.path)
        if (!path) return json({ error: 'No such folder.' }, 400)
        const folderid = path === '/' ? 0 : Number((await P('createfolderifnotexists', { path })).metadata?.folderid)
        const saved = await P('upload_save', { uploadid: Number(body.uploadid), folderid, name: segment(body.name || 'file').slice(0, 200) || 'file', renameifexists: 1 })
        const meta = saved.metadata?.[0] || saved.metadata
        if (!meta?.fileid) return json({ error: 'pCloud did not keep the file.' }, 502)
        return json({ ok: true, item: item(meta, path) })
      }
      // --- full management (Alex, 29 Oct: "everything pCloud can do, we do in the hub too") ---
      const ids = (x: any) => (Array.isArray(x) ? x : []).map(Number).filter((n: number) => n > 0).slice(0, 500)
      const stamp = (t: any) => (t ? new Date(t).toISOString() : '')
      // the account: space used, of how much
      if (action === 'filesInfo') {
        const me = await P('userinfo')
        return json({ ok: true, email: me.email, quota: Number(me.quota) || 0, used: Number(me.usedquota) || 0, premium: !!(me.premium || me.business) })
      }
      // a copy into another folder (a folder with all it holds); a name already there gets a number
      if (action === 'filesCopy') {
        const no = needEdit(); if (no) return no
        const dest = clean(body.to)
        if (!dest) return json({ error: 'No such folder.' }, 400)
        const tofolderid = dest === '/' ? 0 : Number((await P('createfolderifnotexists', { path: dest })).metadata?.folderid)
        const fileid = Number(body.fileid), folderid = Number(body.folderid)
        if (fileid) {
          const r = await P('copyfile', { fileid, tofolderid, noover: 1 }).catch(async (e) => {
            if (!/exist/i.test(e.message)) throw e
            const name = String(body.name || '').replace(/(\.[^.]+)?$/, (x) => ` copy${x}`)
            return P('copyfile', { fileid, tofolderid, toname: name })
          })
          return json({ ok: true, item: item(r.metadata, dest) })
        }
        if (folderid) {
          if ((dest + '/').toLowerCase().startsWith((clean(body.from) + '/').toLowerCase())) return json({ error: 'A folder cannot be copied inside itself.' }, 400)
          await P('copyfolder', { folderid, tofolderid, skipexisting: 1 })
          return json({ ok: true })
        }
        return json({ error: 'Nothing to copy.' }, 400)
      }
      // several things as one zip to download (signed, through this function), or one public link to just them
      if (action === 'filesZip') {
        const f = ids(body.fileids), d = ids(body.folderids)
        if (!f.length && !d.length) return json({ error: 'Nothing chosen.' }, 400)
        const key = [...f.map((n) => `f${n}`), ...d.map((n) => `d${n}`)].join('-')
        if (key.length > 1800) return json({ error: 'Too many for one zip: choose fewer, or a folder.' }, 400)
        return json({ ok: true, url: await signed('zip', key, segment(body.name || 'pCloud')) })
      }
      if (action === 'filesTreeLink') {
        const no = needEdit(); if (no) return no
        const f = ids(body.fileids), d = ids(body.folderids)
        if (!f.length && !d.length) return json({ error: 'Nothing chosen.' }, 400)
        const r = await P('gettreepublink', { name: segment(body.name || 'Files'), fileids: f.join(',') || undefined, folderids: d.join(',') || undefined })
        return json({ ok: true, url: r.link })
      }
      // a zip made inside pCloud, next to the files
      if (action === 'filesMakeZip') {
        const no = needEdit(); if (no) return no
        const dest = clean(body.to)
        if (!dest) return json({ error: 'No such folder.' }, 400)
        const tofolderid = dest === '/' ? 0 : Number((await P('createfolderifnotexists', { path: dest })).metadata?.folderid)
        const f = ids(body.fileids), d = ids(body.folderids)
        const r = await P('savezip', { fileids: f.join(',') || undefined, folderids: d.join(',') || undefined, tofolderid, toname: segment(body.name || 'Archive').replace(/(\.zip)?$/i, '.zip') })
        return json({ ok: true, item: r.metadata ? item(r.metadata, dest) : null })
      }
      // a zip (or rar, 7z) opened into a folder; pCloud does it in the background, the page asks how far it got
      if (action === 'filesExtract') {
        const no = needEdit(); if (no) return no
        const dest = clean(body.to)
        if (!dest) return json({ error: 'No such folder.' }, 400)
        const r = await P('extractarchive', { fileid: Number(body.fileid), topath: dest, overwrite: 'rename', ...(body.password ? { password: String(body.password) } : {}) })
        return json({ ok: true, progresshash: r.progresshash || '', finished: !!r.finished })
      }
      if (action === 'filesExtractProgress') {
        const r = await P('extractarchiveprogress', { progresshash: String(body.progresshash || ''), lines: 0 })
        return json({ ok: true, finished: !!r.finished, errors: (r.output || []).filter((l: any) => l.error).map((l: any) => String(l.error)).slice(0, 5) })
      }
      // pCloud's trash: what is in it, put back, gone for good (administrators), emptied (administrators)
      if (action === 'filesTrashList') {
        const no = needEdit(); if (no) return no
        const r = await P('trash_list', { folderid: 0 })
        const list = (r.metadata?.contents || []).map((m: any) => ({ ...item(m, '/'), path: String(m.origpath || m.path || m.name), deleted: stamp(m.deletetime || m.modified), purge: stamp(m.purgetime || '') }))
        return json({ ok: true, items: list })
      }
      if (action === 'filesRestore') {
        const no = needEdit(); if (no) return no
        const fileid = Number(body.fileid), folderid = Number(body.folderid)
        if (!fileid && !folderid) return json({ error: 'Nothing to put back.' }, 400)
        const r = await P('trash_restore', fileid ? { fileid } : { folderid })
        return json({ ok: true, to: String(r.metadata?.path || r.destination?.path || '') })
      }
      if (action === 'filesPurge') {
        if (!adm) return json({ error: 'Only an administrator deletes for good.' }, 403)
        const fileid = Number(body.fileid), folderid = Number(body.folderid)
        if (body.all) await P('trash_clear', { folderid: 0 })
        else if (fileid) await P('trash_clear', { fileid })
        else if (folderid) await P('trash_clear', { folderid })
        else return json({ error: 'Nothing to delete.' }, 400)
        return json({ ok: true })
      }
      // every public link and upload link of the account: who opened it, how often, until when
      if (action === 'filesLinks') {
        const no = needEdit(); if (no) return no
        const [pub, upl] = await Promise.all([P('listpublinks'), P('listuploadlinks').catch(() => ({ uploadlinks: [] }))])
        const where = (m: any) => (m ? { name: String(m.name || ''), folder: !!m.isfolder, fileid: Number(m.fileid) || 0, folderid: Number(m.folderid) || 0 } : { name: '' })
        return json({
          ok: true,
          links: (pub.publinks || []).map((l: any) => ({ id: Number(l.linkid), code: String(l.code), url: String(l.link), created: stamp(l.created), expires: stamp(l.expires), downloads: Number(l.downloads) || 0, views: Number(l.views) || 0, traffic: Number(l.traffic) || 0, maxdownloads: Number(l.maxdownloads) || 0, password: !!l.haspassword, ...where(l.metadata) })),
          uploads: (upl.uploadlinks || []).map((l: any) => ({ id: Number(l.uploadlinkid || l.id), code: String(l.code), url: String(l.link), comment: String(l.comment || ''), created: stamp(l.created), expires: stamp(l.expires), files: Number(l.files) || 0, space: Number(l.space) || 0, maxfiles: Number(l.maxfiles) || 0, ...where(l.metadata) })),
        })
      }
      if (action === 'filesLinkChange') {
        const no = needEdit(); if (no) return no
        const linkid = Number(body.id)
        if (!linkid) return json({ error: 'No link.' }, 400)
        const set: Record<string, any> = { linkid }
        if (body.expires === '') set.deleteexpire = 1
        else if (body.expires) set.expire = new Date(body.expires).toISOString()
        if (body.maxdownloads !== undefined) set.maxdownloads = Math.max(0, Number(body.maxdownloads) || 0)
        if (body.password === '') set.deletepassword = 1
        else if (body.password) set.linkpassword = String(body.password)
        await P('changepublink', set)
        return json({ ok: true })
      }
      if (action === 'filesLinkDelete') {
        const no = needEdit(); if (no) return no
        if (body.upload) await P('deleteuploadlink', { uploadlinkid: Number(body.id) })
        else await P('deletepublink', { linkid: Number(body.id) })
        return json({ ok: true })
      }
      // a link a client uploads into this folder with (Request files), with a note and limits
      if (action === 'filesUploadLink') {
        const no = needEdit(); if (no) return no
        const folderid = Number(body.folderid)
        if (!folderid) return json({ error: 'Open a folder first.' }, 400)
        const r = await P('createuploadlink', { folderid, comment: String(body.comment || 'Upload your files here').slice(0, 300), ...(body.expires ? { expire: new Date(body.expires).toISOString() } : {}), ...(Number(body.maxfiles) ? { maxfiles: Number(body.maxfiles) } : {}), ...(Number(body.maxspace) ? { maxspace: Number(body.maxspace) } : {}) })
        return json({ ok: true, url: String(r.link), code: String(r.code || '') })
      }
      // the earlier versions pCloud keeps of a file, and putting one back
      if (action === 'filesRevisions') {
        const r = await P('listrevisions', { fileid: Number(body.fileid) })
        return json({ ok: true, revisions: (r.revisions || []).map((v: any) => ({ id: Number(v.revisionid), size: Number(v.size) || 0, created: stamp(v.created) })) })
      }
      if (action === 'filesRevert') {
        const no = needEdit(); if (no) return no
        await P('revertrevision', { fileid: Number(body.fileid), revisionid: Number(body.revisionid) })
        return json({ ok: true })
      }
      // a file from a web address straight into this folder (pCloud fetches it, nothing goes through the computer)
      if (action === 'filesFetch') {
        const no = needEdit(); if (no) return no
        const path = clean(body.path)
        const url = String(body.url || '').trim()
        if (!path || !/^https?:\/\/\S+$/i.test(url)) return json({ error: 'Paste a web address that starts with http.' }, 400)
        const folderid = path === '/' ? 0 : Number((await P('createfolderifnotexists', { path })).metadata?.folderid)
        const r = await P('downloadfileasync', { url, folderid, ...(body.name ? { target: segment(body.name).slice(0, 200) } : {}) }).catch(() => P('downloadfile', { url, folderid }))
        return json({ ok: true, metadata: !!(r.metadata?.length) })
      }
      // a folder shared with someone's own pCloud account (administrators): who has what, add, take away
      if (action === 'filesShares') {
        if (!adm) return json({ error: 'Administrators only.' }, 403)
        const r = await P('listshares')
        const out = (r.shares?.outgoing || []).map((x: any) => ({ id: Number(x.shareid), mail: String(x.tomail || ''), name: String(x.sharename || x.foldername || ''), folderid: Number(x.folderid), edit: !!(x.canmodify || x.cancreate || x.candelete || (Number(x.permissions) & 7)), pending: false }))
        const req2 = (r.requests?.outgoing || []).map((x: any) => ({ id: Number(x.sharerequestid), mail: String(x.tomail || ''), name: String(x.sharename || x.foldername || ''), folderid: Number(x.folderid), edit: !!(x.canmodify || x.cancreate || x.candelete || (Number(x.permissions) & 7)), pending: true }))
        return json({ ok: true, shares: [...out, ...req2] })
      }
      if (action === 'filesShareFolder') {
        if (!adm) return json({ error: 'Administrators only.' }, 403)
        const folderid = Number(body.folderid), mail = String(body.mail || '').trim()
        if (!folderid || !/^\S+@\S+\.\S+$/.test(mail)) return json({ error: 'Write the person\'s email.' }, 400)
        if (kept(clean(body.from)) && body.edit) return json({ error: 'The hub writes into this folder: share it to look only.' }, 403)
        const e = body.edit ? 1 : 0
        await P('sharefolder', { folderid, mail, permissions: e ? 7 : 0, canread: 1, cancreate: e, canmodify: e, candelete: e, name: segment(body.name || 'Shared'), ...(body.message ? { message: String(body.message).slice(0, 500) } : {}) })
        return json({ ok: true })
      }
      if (action === 'filesUnshare') {
        if (!adm) return json({ error: 'Administrators only.' }, 403)
        if (body.pending) await P('cancelsharerequest', { sharerequestid: Number(body.id) })
        else await P('removeshare', { shareid: Number(body.id) })
        return json({ ok: true })
      }
      // the same file in more than one place, by pCloud's own fingerprint of its content (hash) and size, from 1 MB up
      if (action === 'filesDupes') {
        if (!adm) return json({ error: 'Administrators only.' }, 403)
        const path = clean(body.path || '/')
        if (!path) return json({ error: 'No such folder.' }, 400)
        const r = await P('listfolder', path === '/' ? { folderid: 0, recursive: 1 } : { path, recursive: 1 })
        const by = new Map<string, any[]>()
        let scanned = 0
        const walk = (m: any, base: string) => {
          for (const c of m.contents || []) {
            if (c.isfolder) { walk(c, base === '/' ? `/${c.name}` : `${base}/${c.name}`); continue }
            scanned++
            const f = item(c, base)
            if ((f.size || 0) < 1048576 || !f.hash) continue
            const k = `${f.hash}|${f.size}`
            const g = by.get(k)
            if (g) g.push(f)
            else by.set(k, [f])
          }
        }
        walk(r.metadata, path)
        const groups = [...by.values()].filter((g) => g.length > 1)
          .map((g) => ({ size: g[0].size, waste: g[0].size * (g.length - 1), files: g.sort((a, b) => (Date.parse(a.created || a.modified) || 0) - (Date.parse(b.created || b.modified) || 0)) }))
          .sort((a, b) => b.waste - a.waste)
        return json({ ok: true, path, scanned, count: groups.length, waste: groups.reduce((n, g) => n + g.waste, 0), groups: groups.slice(0, 300) })
      }
      return json({ error: `Unknown action "${action}".` }, 400)
    }

    // deliveries: who may send cuts to clients (Share = edit), administrators always
    if (action.startsWith('delivery')) {
      const [{ data: adm }, { data: perm }] = await Promise.all([db.rpc('is_admin'), db.rpc('my_perm', { p_module: 'share' })])
      if (!adm && perm !== 'edit') return json({ error: 'Only people who can send deliveries may upload them.' }, 403)
    }

    // the record labels a Final Deliverables can go under: the folders inside "/Projects - FinalCuts"
    if (action === 'deliveryLabels') {
      if (!FULL) return json({ ok: true, ready: false, labels: [] })
      const list = await pc('listfolder', { path: FINAL }, undefined, FULL)
      const labels = (list.metadata?.contents || []).filter((m: any) => m.isfolder).map((m: any) => String(m.name)).sort((a: string, b: string) => a.localeCompare(b))
      return json({ ok: true, ready: true, labels })
    }

    if (action === 'deliveryStart') {
      const stage = String(body.stage || 'RoughCut')
      const into = String(body.into || '')
      let at: { path: string; folderid: number }
      // more files for a delivery that has some: next to them
      if (into && isDelivery(into)) at = await ensureAt(into, [], tokenFor(into))
      else if (FULL && /rough|prefinal/i.test(stage)) at = await ensureAt(ROUGH, [], FULL)
      else if (FULL && /deliverables/i.test(stage)) {
        if (!String(body.label || '').trim()) return json({ error: 'Pick the label first.' }, 400)
        at = await ensureAt(FINAL, [body.label, body.title || 'Untitled'], FULL)
      } else at = await ensureAt(ROOT, ['Deliveries', stage, body.title || 'Untitled'], TOKEN)
      if (!at.folderid) return json({ error: 'pCloud did not return the folder.' }, 502)
      const up = await pc('upload_create', {}, undefined, tokenFor(at.path))
      if (!up.uploadid) return json({ error: 'pCloud did not open the upload.' }, 502)
      return json({ ok: true, uploadid: up.uploadid, path: at.path })
    }

    // one piece of the file, written at its place; the pieces come in order
    if (action === 'deliveryChunk') {
      const uploadid = Number(body.uploadid)
      const offset = Number(body.offset)
      if (!uploadid || !file || !(offset >= 0)) return json({ error: 'No piece to write.' }, 400)
      const url = new URL(`https://${HOST}/upload_write`)
      url.searchParams.set('access_token', tokenFor(String(body.path || '')))
      url.searchParams.set('uploadid', String(uploadid))
      url.searchParams.set('uploadoffset', String(offset))
      const out = await writePiece(url, await file.arrayBuffer())
      if (out.result !== 0) return json({ error: out.error ? `pCloud: ${out.error}` : `pCloud error ${out.result}`, code: out.result }, 502)
      return json({ ok: true })
    }

    if (action === 'deliveryFinish') {
      const path = String(body.path || '')
      // only a folder deliveryStart made
      if (!isDelivery(path)) return json({ error: 'Not a delivery folder.' }, 400)
      const token = tokenFor(path)
      const folderid = Number((await pc('createfolderifnotexists', { path }, undefined, token)).metadata?.folderid)
      const saved = await pc('upload_save', { uploadid: Number(body.uploadid), folderid, name: segment(body.name || 'delivery').replace(/ +/g, ' ') || 'delivery', renameifexists: 1 }, undefined, token)
      const meta = saved.metadata?.[0] || saved.metadata
      if (!meta?.fileid) return json({ error: 'pCloud did not keep the file.' }, 502)
      // one of several: the folder gets the link at the end (deliveryFolderLink)
      if (body.nolink) return json({ ok: true, fileid: meta.fileid, name: meta.name, size: meta.size, folder: path })
      const pub = await pc('getfilepublink', { fileid: meta.fileid }, undefined, token)
      return json({ ok: true, url: pub.link, fileid: meta.fileid, name: meta.name, size: meta.size, folder: path })
    }

    // one public link for a whole delivery: with fileids, a link to exactly those files (they share the project's
    // folder, or RoughCuts, with other deliveries); without, the folder's (a delivery made before 27 Oct, in a
    // folder of its own)
    if (action === 'deliveryFolderLink') {
      const path = String(body.path || '')
      if (!isDelivery(path)) return json({ error: 'Not a delivery folder.' }, 400)
      const token = tokenFor(path)
      const ids = (Array.isArray(body.fileids) ? body.fileids : []).map(Number).filter((n: number) => n > 0)
      if (ids.length) {
        const list = await pc('listfolder', { path }, undefined, token)
        const here = new Set((list.metadata?.contents || []).map((m: any) => Number(m.fileid)))
        if (!ids.every((id: number) => here.has(id))) return json({ error: 'Those files are not in this delivery.' }, 403)
        const pub = await pc('gettreepublink', { name: segment(body.name || path.split('/').pop()), fileids: ids.join(',') }, undefined, token)
        return json({ ok: true, url: pub.link, folder: path })
      }
      if (inFull(path)) return json({ error: 'No files for the link.' }, 400)
      const folderid = Number((await pc('createfolderifnotexists', { path })).metadata?.folderid)
      const pub = await pc('getfolderpublink', { folderid })
      return json({ ok: true, url: pub.link, folder: path })
    }

    // one file off a delivery (Alex, 27 Oct: "delete a link, replace it, keep the same page link"): by its fileid, or
    // for a file uploaded before fileids were kept, by the code of its public link; it must sit in the delivery's
    // folder under ROOT/Deliveries, and it goes to pCloud's trash (it can be restored there)
    if (action === 'deliveryRemove') {
      const path = String(body.path || '')
      if (!isDelivery(path)) return json({ error: 'Not a delivery folder.' }, 400)
      const token = tokenFor(path)
      let fileid = Number(body.fileid) || 0
      if (!fileid && body.code) {
        const mine = await pc('listpublinks', {}, undefined, token)
        fileid = Number((mine.publinks || []).find((p: any) => p.code === String(body.code))?.metadata?.fileid) || 0
      }
      if (!fileid) return json({ ok: true, kept: true }) // nothing to find: it only leaves the page
      const list = await pc('listfolder', { path }, undefined, token)
      if (!(list.metadata?.contents || []).some((m: any) => Number(m.fileid) === fileid)) return json({ error: 'That file is not in this delivery.' }, 403)
      await pc('deletefile', { fileid }, undefined, token)
      return json({ ok: true })
    }

    return json({ error: `Unknown action "${action}".` }, 400)
  } catch (e) {
    // in the function's logs too, so a refusal from pCloud can be read there
    console.error('pcloud', (e as Error).message || String(e))
    return json({ error: (e as Error).message || String(e) }, 500)
  }
})
