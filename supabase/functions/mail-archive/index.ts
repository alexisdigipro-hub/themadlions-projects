// mail-archive (TML Hub, Alex 8 Dec 2026: "in the hub, a tab in the menu, where I search it easily and manage it").
// The mails RoarMail Archive took off his mail servers live in his pCloud as .eml files under "/RoarMail Archive";
// their index is in RoarMe's table roarmail_archive. This function, for hub administrators only, asks RoarMe's
// roarmail-archive for the index (with the shared Vault secret roarmail_archive_key) and reads the mails straight from
// pCloud with the hub's own token. Actions: jobs · years · list · senders · get (a mail, parsed) · file (one attachment) ·
// eml (the whole file) · remove (the file from pCloud and its line from the index; the page asks twice) ·
// mark (read / starred) · move (files to another folder of the same account, the index follows) · removeMany.
// deno-lint-ignore-file no-explicit-any
import { createClient } from 'npm:@supabase/supabase-js@2'
import PostalMime from 'npm:postal-mime@2.4.4'

const HOST = Deno.env.get('PCLOUD_HOST') || 'eapi.pcloud.com'
const TOKEN = Deno.env.get('PCLOUD_FULL_TOKEN') || ''
const ROOT = '/RoarMail Archive'
const ROARME = 'https://bzmjhbnwhdwmncxkqkdl.supabase.co/functions/v1/roarmail-archive'
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Expose-Headers': 'x-name' }
const json = (b: any, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } })
const svc = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
let KEY = ''
const key = async () => { if (!KEY) { const { data } = await svc.rpc('roarmail_archive_key'); KEY = String(data || '') } return KEY }

async function pc(method: string, params: Record<string, any> = {}) {
  const url = new URL(`https://${HOST}/${method}`)
  url.searchParams.set('access_token', TOKEN)
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null) url.searchParams.set(k, String(v))
  const d = await (await fetch(url)).json().catch(() => ({ result: -1 }))
  if (d.result !== 0) throw new Error(d.error ? `pCloud: ${d.error}` : `pCloud error ${d.result}`)
  return d
}
async function inRoot(fileid: number) {
  const s = await pc('stat', { fileid })
  let path = String(s.metadata?.path || '')
  if (!path) {
    let pid = s.metadata?.parentfolderid; const names: string[] = []
    for (let i = 0; i < 12 && pid; i++) { const f = await pc('listfolder', { folderid: pid, nofiles: 1 }); names.unshift(f.metadata?.name || ''); pid = f.metadata?.parentfolderid }
    path = '/' + names.filter(Boolean).join('/') + '/'
  }
  if (!path.startsWith(ROOT + '/')) throw new Error('This file is not in the archive.')
  return s.metadata
}
async function bytesOf(fileid: number) {
  await inRoot(fileid)
  const l = await pc('getfilelink', { fileid, forcedownload: 1 })
  const r = await fetch(`https://${l.hosts[0]}${l.path}`)
  if (!r.ok) throw new Error(`pCloud answered ${r.status}`)
  return new Uint8Array(await r.arrayBuffer())
}
async function roarme(body: any) {
  const r = await fetch(ROARME, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-archive-key': await key() }, body: JSON.stringify(body) })
  const j = await r.json().catch(() => ({}))
  if (!r.ok || j.error) throw new Error(j.error || `RoarMe answered ${r.status}`)
  return j
}
const seg = (x: any) => String(x || '').replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'Untitled'
const made = new Map<string, number>()
async function folderId(parts: string[]) {
  let p = ROOT
  if (!made.has(p)) made.set(p, (await pc('createfolderifnotexists', { path: p })).metadata.folderid)
  for (const x of parts.map(seg)) { p += '/' + x; if (!made.has(p)) made.set(p, (await pc('createfolderifnotexists', { path: p })).metadata.folderid) }
  return { id: made.get(p)!, path: p }
}
const b64 = (u: Uint8Array) => { let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000)); return btoa(s) }

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'POST only' }, 405)
  const auth = req.headers.get('Authorization') || ''
  const db = createClient(Deno.env.get('SUPABASE_URL')!, req.headers.get('apikey') || Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } }, auth: { persistSession: false } })
  const { data: u } = await db.auth.getUser(auth.replace(/^Bearer\s+/i, ''))
  if (!u?.user?.id) return json({ error: 'Not signed in.' }, 401)
  const { data: adm } = await db.rpc('is_admin')
  if (!adm) return json({ error: 'Administrators only.' }, 403)
  let b: any = {}
  try { b = await req.json() } catch { return json({ error: 'Bad request' }, 400) }
  try {
    if (b.action === 'jobs' || b.action === 'years' || b.action === 'list' || b.action === 'senders') return json(await roarme(b))
    const fileid = Number(b.fileid)
    if (b.action === 'eml') {
      const src = await bytesOf(fileid)
      return new Response(src, { headers: { ...cors, 'Content-Type': 'message/rfc822' } })
    }
    if (b.action === 'get' || b.action === 'file') {
      const p = await PostalMime.parse(await bytesOf(fileid))
      if (b.action === 'file') {
        const a = (p.attachments || [])[Number(b.i)]
        if (!a) return json({ error: 'This file is not there.' }, 404)
        return new Response(new Uint8Array(a.content as ArrayBuffer), { headers: { ...cors, 'Content-Type': a.mimeType || 'application/octet-stream', 'x-name': encodeURIComponent(a.filename || 'attachment') } })
      }
      let html = p.html || '', budget = 3e6
      const files: any[] = []
      ;(p.attachments || []).forEach((a: any, i: number) => {
        const size = a.content?.byteLength || 0, cid = (a.contentId || '').replace(/^<|>$/g, '')
        if (cid && html.includes(`cid:${cid}`) && size < budget && /^image\//.test(a.mimeType)) { budget -= size; html = html.split(`cid:${cid}`).join(`data:${a.mimeType};base64,${b64(new Uint8Array(a.content))}`) }
        else files.push({ i, name: a.filename || 'attachment', mime: a.mimeType || 'application/octet-stream', size })
      })
      const ads = (l: any[]) => (l || []).map((a: any) => ({ name: a.name || '', address: a.address || '' }))
      return json({ subject: p.subject || '', date: p.date || null, from: p.from ? { name: p.from.name || '', address: p.from.address || '' } : null, to: ads(p.to as any), cc: ads(p.cc as any), html, text: p.text || '', files })
    }
    if (b.action === 'mark') return json(await roarme({ action: 'mark', ids: b.ids, seen: b.seen, flagged: b.flagged }))
    if (b.action === 'move') {
      // the files go to the new folder in pCloud and the index follows (only where it is shown: the server's own folder,
      // which deleting from the server needs, stays as it was)
      const to = String(b.folder || '').trim()
      if (!to) return json({ error: 'No folder.' }, 400)
      const { rows } = await roarme({ action: 'rowsOf', ids: (b.ids || []).slice(0, 40) })
      const done: any[] = [], failed: number[] = []
      for (const r of rows) {
        try {
          const y = r.sent_at ? String(new Date(r.sent_at).getUTCFullYear()) : 'Undated'
          const dest = await folderId([r.email, to.replace(/\//g, ' › '), y])
          await inRoot(r.pc_fileid)
          const mv = await pc('renamefile', { fileid: r.pc_fileid, tofolderid: dest.id })
          done.push({ id: r.id, folder: to, pc_path: `${dest.path}/${mv.metadata?.name || ''}` })
        } catch { failed.push(r.id) }
      }
      if (done.length) await roarme({ action: 'moved', items: done })
      return json({ moved: done.map((d) => d.id), failed })
    }
    if (b.action === 'removeMany') {
      const { rows } = await roarme({ action: 'rowsOf', ids: (b.ids || []).slice(0, 40) })
      const gone: number[] = []
      for (const r of rows) {
        try {
          if (r.pc_fileid) { await inRoot(r.pc_fileid); await pc('deletefile', { fileid: r.pc_fileid }).catch((e) => { if (!/not exist|2009/i.test(String(e.message))) throw e }) }
          await roarme({ action: 'remove', id: r.id }); gone.push(r.id)
        } catch { /* stays */ }
      }
      return json({ gone })
    }
    if (b.action === 'remove') {
      const { row } = await roarme({ action: 'row', id: Number(b.id) })
      if (!row) return json({ error: 'This mail is not in the archive.' }, 404)
      if (row.pc_fileid) { await inRoot(row.pc_fileid); await pc('deletefile', { fileid: row.pc_fileid }).catch((e) => { if (!/not exist|2009/i.test(String(e.message))) throw e }) }
      await roarme({ action: 'remove', id: row.id })
      return json({ ok: true })
    }
    return json({ error: 'unknown action' }, 400)
  } catch (e) { return json({ error: String((e as Error).message || e).slice(0, 300) }, 502) }
})
