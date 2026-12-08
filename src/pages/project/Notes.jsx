import { useEffect, useState } from 'react'
import { ACT_ICON, Button, Confirm, Field, Input, Modal, Select, Textarea, useToast } from '../../components/ui.jsx'
import { useProject } from '../Project.jsx'
import { uid } from '../../lib/store.jsx'
import { safeUrl } from '../../lib/safeUrl.js'

const LINK_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2" /><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" /></svg>
const KINDS = ['Google Drive', 'Google Doc', 'Google Sheet', 'Frame.io', 'Reference', 'Contract', 'Permit', 'Other']

/* Same bargain as Tasks: on the project Overview a panel with nothing in it is noise, so with
   `hideEmpty` each half draws only once it has something. `startLink` and `startNotes` are
   counters the Overview bumps from its own buttons. Nothing else passes them. */
export default function Notes({ hideEmpty = false, startLink = 0, startNotes = 0 }) {
  const { project, edit, canEdit } = useProject()
  const toast = useToast()
  const [draft, setDraft] = useState(null)
  const [notes, setNotes] = useState(project.productionNotes || '')
  const [writing, setWriting] = useState(false)
  const editable = canEdit('files')
  const links = project.links || []

  useEffect(() => { if (startLink) setDraft({ id: uid(), title: '', url: '', kind: 'Google Drive', note: '' }) }, [startLink])
  useEffect(() => { if (startNotes) setWriting(true) }, [startNotes])

  const showLinks = !hideEmpty || links.length > 0
  const showNotes = !hideEmpty || writing || (project.productionNotes || '').trim() !== ''

  const save = () => {
    if (!draft.title.trim() || !draft.url.trim()) return toast('Title and link are both needed.', 'error')
    edit((p) => {
      p.links = p.links || []
      const i = p.links.findIndex((l) => l.id === draft.id)
      if (i >= 0) p.links[i] = draft
      else p.links.push(draft)
    })
    setDraft(null)
    toast('Link saved', 'ok')
  }

  const modal = (
    <Modal
      open={!!draft}
      title={links.some((l) => l.id === draft?.id) ? 'Edit link' : 'Add link'}
      onClose={() => setDraft(null)}
      footer={
        <>
          <Button variant="ghost" onClick={() => setDraft(null)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={save}>
            Save link
          </Button>
        </>
      }
    >
      {draft && (
        <div className="stack">
          <Field label="Title">
            <Input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} autoFocus />
          </Field>
          <Field label="Link">
            <Input value={draft.url} onChange={(e) => setDraft({ ...draft, url: e.target.value })} placeholder="https://drive.google.com/…" />
          </Field>
          <div className="row-2">
            <Field label="Type">
              <Select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })} options={KINDS} />
            </Field>
            <Field label="Note">
              <Input value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} />
            </Field>
          </div>
        </div>
      )}
    </Modal>
  )

  // Both halves empty and asked to keep quiet: only the form stays, so the Overview's buttons
  // have something to open.
  if (!showLinks && !showNotes) return modal

  /* Notes and links in one box (Alex, 8 Dec: "notes in one window with the links, Add link inside it on the right,
     nicely, but one"): the head's buttons at the right (Add link as a round button, Save while the notes changed),
     the links as slim rows, the notes under them. */
  const dirty = editable && notes !== (project.productionNotes || '')
  return (
    <section className="panel nl-box">
      <div className="toolbar">
        <div className="toolbar-info"><strong>Notes</strong></div>
        <div className="toolbar-actions">
          {dirty && <Button variant="primary" onClick={() => { edit((p) => (p.productionNotes = notes)); toast("Notes saved", "ok") }}>Save</Button>}
          {editable && <button type="button" className="ov-round b-plus nl-add" onClick={() => setDraft({ id: uid(), title: '', url: '', kind: 'Google Drive', note: '' })} aria-label="Add link" title="Add link">{LINK_I}</button>}
        </div>
      </div>
      {links.length > 0 && (
        <div className="nl-links">
          {links.map((l) => (
            <div key={l.id} className="nl-link">
              <a href={safeUrl(l.url)} target="_blank" rel="noreferrer">
                <span className="nl-ico">{LINK_I}</span>
                <strong>{l.title}</strong>
                <span className="nl-kind">{l.kind}</span>
                {l.note && <span className="nl-note">{l.note}</span>}
              </a>
              {editable && <>
                <button type="button" className="row-ico" onClick={() => setDraft({ ...l })} title="Edit" aria-label="Edit">{ACT_ICON.edit}</button>
                <Confirm onConfirm={() => edit((p) => (p.links = (p.links || []).filter((x) => x.id !== l.id)))} label="Delete" className="row-ico danger" title="Delete" aria-label="Delete">{ACT_ICON.trash}</Confirm>
              </>}
            </div>
          ))}
        </div>
      )}
      {(showNotes || editable) && <Textarea className="input textarea nl-text" rows={5} value={notes} onChange={(e) => setNotes(e.target.value)} disabled={!editable} autoFocus={writing} placeholder="Running notes for the whole team: decisions, open questions, vendor quotes, who is chasing what." />}
      {modal}
    </section>
  )
}
