import Fold from '../../components/Fold.jsx'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { ACT_ICON, Button, Confirm, Empty, Field, Input, Modal, Select, useToast } from '../../components/ui.jsx'
import { useProject } from '../Project.jsx'
import { DbBar } from '../../components/DbTools.jsx'
import { callsheetDefaults, can, canSeeContacts, departmentsOf, uid, useCurrentUser, useStore } from '../../lib/store.jsx'
import PhotoGrid from '../../components/PhotoGrid.jsx'
import { InfoCard, QuickLinks } from '../../components/InfoCard.jsx'
import { contactToLibrary, matchText, sharedContact } from '../../lib/library.js'
import { waLink } from '../../lib/share.js'
import { payeeOf } from '../../lib/budget.js'
import Locations from './Locations.jsx'
import Gear from './Gear.jsx'

const WA = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8z" /><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.6-2-1-1 .8c-1-.4-1.8-1.2-2.2-2.2l.8-1-1-2z" /></svg>
const initials = (n) => (n || '').split(/\s+/).filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase()

/* Project Database: one page, three sections in order (Crew, Locations, Cast) instead of tabs
   you switch between — Alex wanted everything visible at once, just grouped. Crew and Cast share
   one Add/Edit modal and one "from library" modal, told apart by draft.kind / pick.kind rather
   than a single page-wide tab, since both sections are on screen together now. */
// the add pills' line icons, as Overview's Add task (Alex, 27 Oct: the Project Database's buttons join that row)
const PILL_ICONS = {
  person: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" /></svg>,
  library: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4.5h4v15H5zM10 4.5h4v15h-4z" /><path d="m15.5 5.2 3.6-.9 3 14.6-3.6.8z" /></svg>,
  location: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>,
  gear: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="7.5" width="12" height="10" rx="2.5" /><path d="m15.5 11 5-2.5v8l-5-2.5" /></svg>,
  export: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11" /><path d="m7.5 10.5 4.5 4.5 4.5-4.5" /><path d="M5 16v2.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V16" /></svg>,
}
const pillIcon = (k) => (k === 'crew' || k === 'cast' ? PILL_ICONS.person : /Lib$/.test(k) ? PILL_ICONS.library : k === 'location' ? PILL_ICONS.location : PILL_ICONS.gear)

/* On Overview (Alex, 27 Oct) `pillSlot` is a place in Overview's row of add pills: the Add crew / Add cast / Add item /
   Export CSV buttons go there as the same pills as Add task, instead of the project's top row. */
export default function People({ onOverview = false, pillSlot = null }) {
  const { project, edit, canEdit, library, editLibrary, user, slot } = useProject()
  const { state } = useStore()
  const DEPTS = departmentsOf(state)
  const csd = callsheetDefaults(state)
  const showContacts = canSeeContacts(state, useCurrentUser())
  const toast = useToast()
  const [draft, setDraft] = useState(null) // the contact being added/edited; draft.kind is 'cast' | 'crew'
  const [pick, setPick] = useState(null) // { kind, q, sel, character }
  const [photosFor, setPhotosFor] = useState(null) // contact id
  const editable = canEdit('contacts')
  const photoTarget = project.contacts.find((c) => c.id === photosFor)
  const setPhotos = (id, photos) => {
    const c = project.contacts.find((x) => x.id === id)
    if (c?.libraryId) editLibrary((lib) => { const l = lib.contacts.find((x) => x.id === c.libraryId); if (l) l.photos = photos })
    else edit((p) => { const x = p.contacts.find((y) => y.id === id); if (x) x.photos = photos })
  }
  const inLibrary = new Set(project.contacts.map((c) => c.libraryId).filter(Boolean))
  const libChoices = pick ? (library?.contacts || []).filter((c) => c.kind === pick.kind && !inLibrary.has(c.id)).filter((c) => matchText(pick.q, c.name, c.role, c.dept, c.phone, c.email, (c.tags || []).join(' '))) : []
  const addFromLibrary = () => {
    const chosen = libChoices.filter((c) => pick.sel.includes(c.id))
    if (!chosen.length) return
    const kind = pick.kind
    edit((p) => {
      chosen.forEach((c) => p.contacts.push({ id: uid(), kind, libraryId: c.id, ...sharedContact(c), character: chosen.length === 1 && kind === 'cast' ? (pick.character || '').toUpperCase() : '', dept: kind === 'cast' ? 'Cast' : c.dept, role: c.role || '', callOffset: Number(csd[kind === 'cast' ? 'castOffset' : 'crewOffset'] || 0) }))
    })
    setPick(null)
    toast(`${chosen.length} added from the library`, 'ok')
  }

  const characters = [...new Set(project.scenes.flatMap((s) => s.characters))]
  const uncast = characters.filter((c) => !project.contacts.some((x) => x.kind === 'cast' && x.character?.toUpperCase() === c.toUpperCase()))

  // Alex: the same as the Overview. A card with nothing in it is not drawn, and its button sits
  // in one row at the top. Locations and Gear watch a counter rather than take a callback,
  // because the form that button opens belongs to them, not to this page.
  const crew = project.contacts.filter((c) => c.kind === 'crew')
  const cast = project.contacts.filter((c) => c.kind === 'cast')
  const [start, setStart] = useState({ location: 0, gear: 0, locationLib: 0 })
  // Crew and Cast share this page's own form, so those two open it directly; Locations and Gear
  // get a nudge instead.
  const begin = (k) => (k === 'crew' || k === 'cast' ? startDraft(k)
    : k === 'crewLib' || k === 'castLib' ? setPick({ kind: k.slice(0, 4), q: '', sel: [], character: uncast[0] || '' })
    : setStart((s0) => ({ ...s0, [k]: (s0[k] || 0) + 1 })))
  const inLib = (kind) => (library?.contacts || []).some((c) => c.kind === kind)
  const adds = [
    !onOverview && can(user, 'contacts') && editable && !crew.length && ['crew', 'Add crew'],
    // the library pickers live in the cards, which stay hidden while empty: their way in is up here too (Alex, 9 Oct)
    !onOverview && can(user, 'contacts') && editable && !crew.length && inLib('crew') && ['crewLib', 'Crew from library'],
    can(user, 'contacts') && editable && !cast.length && ['cast', project.category === 'Event' ? 'Add talent' : 'Add cast'],
    can(user, 'contacts') && editable && !cast.length && inLib('cast') && ['castLib', project.category === 'Event' ? 'Talent from library' : 'Cast from library'],
    can(user, 'locations') && canEdit('locations') && !project.locations.length && ['location', 'Add location'],
    can(user, 'locations') && canEdit('locations') && !project.locations.length && (library?.locations || []).length > 0 && ['locationLib', 'Location from library'],
    // Add item (gear) taken out (Alex, 29 Oct: "I don't need it"); a project that has gear still shows its card
    // release forms were taken out (Alex, 10 Oct: "I don't need them at all")
  ].filter(Boolean)

  const save = () => {
    if (!draft.name.trim()) return toast('Add a name.', 'error')
    const { saveToLibrary, ...c } = draft
    let libraryId = c.libraryId
    if (libraryId) {
      // shared fields live in the library
      editLibrary((lib) => { const l = lib.contacts.find((x) => x.id === libraryId); if (l) Object.assign(l, sharedContact(c)) })
    } else if (saveToLibrary) {
      const entry = contactToLibrary(c)
      libraryId = entry.id
      editLibrary((lib) => lib.contacts.push(entry))
    }
    edit((p) => {
      const item = { ...c, libraryId }
      const i = p.contacts.findIndex((x) => x.id === c.id)
      if (i >= 0) p.contacts[i] = item
      else p.contacts.push(item)
    })
    setDraft(null)
    toast(libraryId ? 'Saved (shared in the company library)' : 'Saved', 'ok')
  }

  const startDraft = (kind) => setDraft({ id: uid(), kind, name: '', character: kind === 'cast' ? (uncast[0] || '') : '', dept: kind === 'cast' ? 'Cast' : 'Production', role: '', phone: '', email: '', callOffset: Number(csd[kind === 'cast' ? 'castOffset' : 'crewOffset'] || 0), saveToLibrary: true })

  const group = (kind) => {
    const list = project.contacts.filter((c) => c.kind === kind)
    const label = kind === 'cast' ? (project.category === 'Event' ? 'Talent' : 'Cast') : 'Crew'
    // Nothing in it yet: its button is up in the row at the top of the page instead of a card
    // whose only content is a line saying it is empty. The forms below are shared by all four
    // cards and stay mounted either way, so that button has something to open.
    if (!list.length) return null
    return (
      <Fold k={onOverview ? `db-${kind}` : ''} title={label} off={!onOverview}>
      <section className="panel db-card" data-stage={kind}>
        <div className="toolbar">
          <div className="toolbar-info">
            <strong>{label}</strong> <span className="muted">{list.length}</span>
          </div>
          {editable && (
            <div className="toolbar-actions">
              {(library?.contacts || []).some((c) => c.kind === kind) && (
                <Button variant="ghost" onClick={() => setPick({ kind, q: '', sel: [], character: uncast[0] || '' })}>From library</Button>
              )}
              <Button variant="primary" onClick={() => startDraft(kind)}>
                Add {kind === 'cast' && project.category === 'Event' ? 'talent' : kind}
              </Button>
            </div>
          )}
        </div>

        {kind === 'cast' && uncast.length > 0 && (
          <p className="notice">
            Not cast yet: {uncast.join(', ')}.{' '}
            {editable && (
              <button className="link" onClick={() => setDraft({ id: uid(), kind: 'cast', name: '', character: uncast[0], dept: 'Cast', role: '', phone: '', email: '', callOffset: 0, saveToLibrary: true })}>
                Cast {uncast[0]}
              </button>
            )}
          </p>
        )}

        {list.length === 0 ? (
          <Empty title={kind === 'cast' ? 'No cast yet' : 'No crew yet'}>
            {kind === 'cast' ? 'Link actors to the characters from the breakdown so call sheets fill themselves.' : 'Add heads of department first. They appear on every call sheet.'}
          </Empty>
        ) : (
          // the rows of Contacts, List only (Alex, 27 Oct): picture (a tap opens the photos), name, character or
          // department as a chip with the role, phone, email, round WhatsApp; Edit and × for an editor
          <div className="ab-rows">
            {list.map((c) => (
              <article key={c.id} className="ab-row lib-row proj-row" onClick={() => setPhotosFor(c.id)} role="button" tabIndex={0}>
                <button type="button" className="ab-ava sm" onClick={(e) => { e.stopPropagation(); setPhotosFor(c.id) }} aria-label="Photos" title="Photos">
                  {c.photos?.[0]?.thumb ? <img src={c.photos[0].thumb} alt="" /> : initials(c.name)}
                </button>
                <strong className="ab-name">{c.name}{c.libraryId && <span className="lib-badge" title="Shared in the company library">library</span>}{c.agent && <span className="muted small"> · Agent: {c.agent}</span>}</strong>
                <span className="ab-cell">
                  {kind === 'cast'
                    ? (c.character ? <span className="ab-chip"><i />{c.character}</span> : <span className="muted small">No character</span>)
                    : c.dept && <span className="ab-chip"><i />{c.dept}</span>}
                  {c.role && <span className="muted small"> {c.role}</span>}
                </span>
                <span className="ab-cell" onClick={(e) => e.stopPropagation()}>{showContacts && c.phone && <a href={`tel:${c.phone}`}>{c.phone}</a>}</span>
                <span className="ab-cell muted" onClick={(e) => e.stopPropagation()}>{showContacts && c.email && <a href={`mailto:${c.email}`}>{c.email}</a>}</span>
                <span className="ab-acts" onClick={(e) => e.stopPropagation()}>
                  {showContacts && c.phone && <a className="ab-q" href={waLink(c.phone, `Hi ${c.name.split(' ')[0]}, `)} target="_blank" rel="noreferrer" title="WhatsApp" aria-label="WhatsApp">{WA}</a>}
                  {editable && <button type="button" className="row-ico" onClick={() => setDraft({ ...c })} title="Edit" aria-label="Edit">{ACT_ICON.edit}</button>}
                  {editable && <Confirm onConfirm={() => edit((p) => (p.contacts = p.contacts.filter((x) => x.id !== c.id)))} label="Delete" className="ab-del row-ico danger" title="Delete" aria-label="Delete">{ACT_ICON.trash}</Confirm>}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>
      </Fold>
    )
  }

  return (
    <div className="people-db">
      {onOverview ? null && pillSlot && createPortal(<>
        {adds.map(([k, label]) => <button key={k} type="button" className="add-pill" onClick={() => begin(k)}>{pillIcon(k)}<span>{label}</span></button>)}
      </>, pillSlot) : <>
      <DbBar slot={slot}>
        {!slot && <div className="toolbar-info">
          <strong>Project Database</strong>
        </div>}
        <div className="toolbar-actions">
          {/* on a computer the Add buttons sit in the project's top row too */}
          {slot && adds.map(([k, label]) => <Button key={k} variant="ghost" onClick={() => begin(k)}>{label}</Button>)}
        </div>
      </DbBar>

      {!slot && adds.length > 0 && (
        <div className="add-bar">
          {adds.map(([k, label]) => (
            <Button key={k} variant="ghost" onClick={() => begin(k)}>{label}</Button>
          ))}
        </div>
      )}
      </>}

      {onOverview && <TeamBox project={project} crew={can(user, 'contacts') ? crew.filter((c) => c.dept !== 'Client') : []} cast={can(user, 'contacts') ? cast : []} locs={can(user, 'locations') ? project.locations : []} showContacts={showContacts} onPerson={setPhotosFor} />}
      {!onOverview && can(user, 'contacts') && crew.length + cast.length > 0 && (
        <div className={`cols db-grid${crew.length && cast.length && !onOverview ? '' : ' one'}`}>
          {/* on the project's page the crew live in the Budget (Alex, 7 Dec): no Crew box there */}
          {!onOverview && group('crew')}
          {group('cast')}
        </div>
      )}
      {!onOverview && can(user, 'locations') && (project.locations.length > 0
        ? <Fold k="db-locations" title="Locations" off={!onOverview}><section className="panel db-card" data-stage="locations"><Locations hideEmpty startSignal={start.location} librarySignal={start.locationLib} /></section></Fold>
        : <Locations hideEmpty startSignal={start.location} librarySignal={start.locationLib} />)}
      {!onOverview && can(user, 'gear') && ((project.gear || []).length > 0
        ? <Fold k="db-gear" title="Gear" off={!onOverview}><section className="panel db-card"><Gear hideEmpty startSignal={start.gear} /></section></Fold>
        : <Gear hideEmpty startSignal={start.gear} />)}

      <Modal
        open={!!draft}
        title={project.contacts.some((c) => c.id === draft?.id) ? `Edit ${draft?.kind}` : `Add ${draft?.kind}`}
        onClose={() => setDraft(null)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setDraft(null)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={save}>
              Save
            </Button>
          </>
        }
      >
        {draft && (
          <div className="stack">
            <Field label="Name">
              <Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} autoFocus />
            </Field>
            {draft.kind === 'cast' ? (
              <Field label="Character" hint="Type or pick a character from the breakdown.">
                <Input list="chars" value={draft.character} onChange={(e) => setDraft({ ...draft, character: e.target.value.toUpperCase() })} />
                <datalist id="chars">
                  {characters.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </Field>
            ) : (
              <Field label="Department">
                <Select value={draft.dept} onChange={(e) => setDraft({ ...draft, dept: e.target.value })} options={DEPTS} />
              </Field>
            )}
            <Field label="Role">
              <Input value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} placeholder={draft.kind === 'cast' ? 'Lead, Supporting, Day player' : 'Director of Photography, 1st AD, Gaffer'} />
            </Field>
            <div className="row-2">
              <Field label="Phone">
                <Input value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
              </Field>
              <Field label="Email">
                <Input type="email" value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
              </Field>
            </div>
            <Field label="Call time offset (minutes from general call)" hint="Negative for earlier, e.g. -60 for makeup.">
              <Input type="number" value={draft.callOffset ?? 0} onChange={(e) => setDraft({ ...draft, callOffset: Number(e.target.value) || 0 })} />
            </Field>
            {draft.kind === 'cast' && (
              <div className="row-2">
                <Field label="Agent / agency">
                  <Input value={draft.agent || ''} onChange={(e) => setDraft({ ...draft, agent: e.target.value })} />
                </Field>
                <Field label="Agent phone">
                  <Input value={draft.agentPhone || ''} onChange={(e) => setDraft({ ...draft, agentPhone: e.target.value })} />
                </Field>
              </div>
            )}
            <Field label="Notes" hint={draft.kind === 'cast' ? 'Sizes, allergies, availability, dietary needs.' : 'Availability, own gear, dietary needs.'}>
              <Input value={draft.notes || ''} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} />
            </Field>
            {draft.libraryId ? (
              <p className="fineprint">Name, phone, email, agent, photos and notes are shared from the company library. Changing them here updates every project. Character, role and call offset belong to this project only.</p>
            ) : (
              <label className="check">
                <input type="checkbox" checked={draft.saveToLibrary !== false} onChange={(e) => setDraft({ ...draft, saveToLibrary: e.target.checked })} />
                Also keep in the company library for future projects
              </label>
            )}
          </div>
        )}
      </Modal>

      <Modal open={!!pick} title={`Add ${pick?.kind || ''} from the library`} onClose={() => setPick(null)}
        footer={<><Button variant="ghost" onClick={() => setPick(null)}>Cancel</Button><Button variant="primary" disabled={!pick?.sel.length} onClick={addFromLibrary}>Add {pick?.sel.length || ''}</Button></>}>
        {pick && (
          <div className="stack">
            <Input autoFocus value={pick.q} onChange={(e) => setPick({ ...pick, q: e.target.value })} placeholder="Search…" />
            {pick.kind === 'cast' && pick.sel.length === 1 && (
              <Field label="Character" hint="For the selected actor.">
                <Input list="chars" value={pick.character} onChange={(e) => setPick({ ...pick, character: e.target.value.toUpperCase() })} />
              </Field>
            )}
            <ul className="lib-pick">
              {libChoices.map((c) => {
                const on = pick.sel.includes(c.id)
                return (
                  <li key={c.id} className={on ? 'on' : ''} onClick={() => setPick({ ...pick, sel: on ? pick.sel.filter((x) => x !== c.id) : [...pick.sel, c.id] })}>
                    <span className="avatar">{c.photos?.[0]?.thumb ? <img src={c.photos[0].thumb} alt="" /> : initials(c.name)}</span>
                    <span className="grow">
                      <strong>{c.name}</strong>
                      <div className="muted small">{[c.kind === 'cast' ? c.role : `${c.dept}${c.role ? ` · ${c.role}` : ''}`, c.phone].filter(Boolean).join(' · ')}</div>
                    </span>
                    <input type="checkbox" checked={on} readOnly />
                  </li>
                )
              })}
              {!libChoices.length && <li className="muted">Everyone matching is already in this project.</li>}
            </ul>
          </div>
        )}
      </Modal>

      {/* the person's card, as Contacts' (Alex, 27 Oct): a tap on a row opens it, Edit opens the form */}
      <InfoCard open={!!photoTarget} onClose={() => setPhotosFor(null)} wide
        photo={photoTarget?.photos?.[0]?.thumb} name={photoTarget?.name}
        tags={photoTarget && <>
          {photoTarget.kind === 'cast'
            ? (photoTarget.character ? <span className="ab-chip"><i />{photoTarget.character}</span> : <span className="muted">No character</span>)
            : photoTarget.dept && <span className="ab-chip"><i />{photoTarget.dept}</span>}
          {photoTarget.role && <span className="muted">{photoTarget.role}</span>}
          {photoTarget.libraryId && <span className="ab-card-in">In the library</span>}
        </>}
        quick={photoTarget && showContacts && <QuickLinks phone={photoTarget.phone} email={photoTarget.email} />}
        rows={photoTarget ? [
          ['Phone', showContacts && photoTarget.phone && <a href={`tel:${photoTarget.phone}`}>{photoTarget.phone}</a>],
          ['Email', showContacts && photoTarget.email && <a href={`mailto:${photoTarget.email}`}>{photoTarget.email}</a>],
          ['Call', photoTarget.callOffset ? `${photoTarget.callOffset > 0 ? '+' : ''}${photoTarget.callOffset} min from the general call` : 'General call'],
          ['Agent', photoTarget.agent && `${photoTarget.agent}${photoTarget.agentPhone ? ` · ${photoTarget.agentPhone}` : ''}`],
        ] : []}
        notes={photoTarget?.notes}
        footer={photoTarget && editable && !onOverview && <>
          <Confirm onConfirm={() => { edit((p) => (p.contacts = p.contacts.filter((x) => x.id !== photoTarget.id))); setPhotosFor(null) }} label="Delete" className="ab-del">Delete</Confirm>
          <span className="grow" />
          <Button variant="primary" onClick={() => { const d = photoTarget; setPhotosFor(null); setDraft({ ...d }) }}>Edit</Button>
        </>}>
        {photoTarget && (
          <PhotoGrid
            title={photoTarget.kind === 'cast' ? 'Headshots & looks' : 'Photos'}
            photos={photoTarget.photos || []}
            projectId={photoTarget.libraryId ? 'library' : project.id}
            ownerId={photoTarget.libraryId || photoTarget.id}
            editable={editable && !onOverview}
            onChange={(photos) => setPhotos(photoTarget.id, photos)}
          />
        )}
      </InfoCard>
    </div>
  )
}

/* The project's people and places in one box on the Overview (Alex, 8 Dec: "cast, crew and locations in one frame,
   grouped, not many lines in height; they are only entered from the budget's Add line, here only to be seen"): one slim
   row each, crew then cast then locations, a tap on a person opens their card, a tap on a place opens it on the map. */
const MAP_I = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>
const mapHref = (l) => (l.lat && l.lon ? `https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lon}` : l.address ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(l.address)}` : '')
function TeamBox({ project, crew, cast, locs, showContacts, onPerson }) {
  // only who and what a budget line pays (Alex, 8 Dec: people deleted from the budget stayed here)
  const lines = project.budget?.lines || []
  const nm = (x) => String(x || '').trim().toLowerCase()
  const paid = (c) => lines.some((l) => l.contactId === c.id || (c.memberId && l.memberId === c.memberId) || (nm(payeeOf(l)) && nm(payeeOf(l)) === nm(c.name)))
  const placed = (x) => lines.some((l) => l.locationId === x.id || (nm(payeeOf(l)) && nm(payeeOf(l)) === nm(x.name)))
  const rows = [
    ...crew.filter(paid).map((c) => ({ k: 'crew', c })),
    ...cast.filter(paid).map((c) => ({ k: 'cast', c })),
    ...locs.filter(placed).map((l) => ({ k: 'loc', l })),
  ]
  if (!rows.length) return null
  const castWord = project.category === 'Event' ? 'Talent' : 'Cast'
  return (
    <Fold k="db-team" title="Team & Locations">
      <section className="panel db-card tm-box" data-stage="cast">
        <div className="toolbar">
          <div className="toolbar-info"><strong>Team & Locations</strong></div>
          <div className="toolbar-actions" />
        </div>
        <div className="tm-rows">
          {rows.map((r) => r.k === 'loc' ? (() => {
            const l = r.l, href = mapHref(l)
            return (
              <a key={'l' + l.id} className={`tm-row${href ? '' : ' still'}`} href={href || undefined} target="_blank" rel="noreferrer" onClick={(e) => { if (!href) e.preventDefault() }}>
                <span className="tm-ava sq">{l.photos?.[0]?.thumb ? <img src={l.photos[0].thumb} alt="" /> : MAP_I}</span>
                <strong className="tm-name">{l.name}</strong>
                <span className="tm-chip loc">Location</span>
                <span className="tm-what">{[l.type, l.address].filter(Boolean).join(' · ')}</span>
                <span className="tm-tel">{showContacts ? [l.contact, l.phone].filter(Boolean).join(' · ') : ''}</span>
              </a>
            )
          })() : (
            <button key={r.c.id} type="button" className="tm-row" onClick={() => onPerson(r.c.id)}>
              <span className="tm-ava">{r.c.photos?.[0]?.thumb ? <img src={r.c.photos[0].thumb} alt="" /> : initials(r.c.name)}</span>
              <strong className="tm-name">{r.c.name}</strong>
              <span className={`tm-chip ${r.k}`}>{r.k === 'cast' ? castWord : 'Crew'}</span>
              <span className="tm-what">{r.k === 'cast' ? [r.c.character, r.c.role].filter(Boolean).join(' · ') : r.c.role || r.c.dept}</span>
              <span className="tm-tel">{showContacts ? r.c.phone || '' : ''}</span>
            </button>
          ))}
        </div>
      </section>
    </Fold>
  )
}
