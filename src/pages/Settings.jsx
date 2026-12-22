import { useEffect, useRef, useState } from 'react'
import { trashBack, trashDrop, trashList } from '../lib/projectRows.js'
import { useKept } from '../lib/kept.js'
import ScreenInfo from '../components/ScreenInfo.jsx'
import { Button, Confirm, Field, Input, Select, Textarea, useIsMobile, useToast } from '../components/ui.jsx'
import { CATEGORIES, DEFAULT_DEPARTMENTS, DEFAULT_GEAR_CATS, STORAGE_KEY, departmentsOf, emptyProject, eventTypesOf, FIXED_EVENT_TYPES, gearCategoriesOf, sampleProject, today, uid, useCurrentUser, useLive, useStore, visibleProjects } from '../lib/store.jsx'
import { projectProgress } from '../lib/progress.js'
import { expenseCats } from '../lib/finance.js'
import { budgetGroups, categoryUses, moveLines, renameCategory } from '../lib/budgetCats.js'
import { fmtBytes, snapshotSummary, snapshotToState } from '../lib/backups.js'
import { authorizeUrl, clearOauth, pcloudBackup, pcloudPing, redirectUri, takeOauth } from '../lib/pcloud.js'
import { authorizeUrl as gcalAuthorizeUrl, clearOauthCode, gcalCalendars, gcalConnect, redirectUri as gcalRedirectUri, takeOauthCode } from '../lib/googleCalendar.js'
import { FEED_COLOR, feedsAreOff, feedsOf, fetchFeedText, parseIcs } from '../lib/ical.js'
import Team from './Team.jsx'
import Profile from './Profile.jsx'
import SignIns from '../components/SignIns.jsx'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { applyFont, currentFont } from '../lib/fonts.js'
import FontPicker from '../components/FontPicker.jsx'
import Usage from '../components/Usage.jsx'
import { dirIn, useSlide } from '../lib/glide.js'
import { remote, supabase } from '../lib/supabase.js'

import { testKey } from '../lib/ai.js'
import { checkOpenAIKey } from '../lib/transcribe.js'
import { buildICS, download } from '../lib/dates.js'
import { DEFAULT_THEME, SKINS, applyThemeChoice, isSoft, liveTheme, setSoftMode, softMode } from '../lib/skin.js'
import { localLook } from '../lib/teamLook.js'
import { ICON_SETS, IconPreview, applyIconSet } from '../components/icons.jsx'
import { Grip, moveItem, useDragSort } from '../components/DragSort.jsx'
import { useArrowTabs } from '../lib/arrowTabs.js'

export default function Settings() {
  const { state, update, replaceState, logout, mode, localBackup } = useStore()
  const { syncError, saving } = useLive()
  const me = useCurrentUser()
  const toast = useToast()
  const fileRef = useRef()
  const [ws, setWs] = useState(state.workspace)
  const [ai, setAi] = useState(state.settings)
  const [testing, setTesting] = useState(false)
  const [textSize, setTextSize] = useState(() => ({ large: '110' })[localStorage.getItem('tml_text_size')] || localStorage.getItem('tml_text_size') || 'normal')
  const [theme, setTheme] = useState(() => localStorage.getItem('tml_theme') || DEFAULT_THEME)
  const [accent, setAccent] = useState(() => localStorage.getItem('tml_accent') || 'amber')
  const [font, setFont] = useState(currentFont)
  const [icons, setIcons] = useState(() => document.documentElement.dataset.icons || 'lucide')
  // the look is the administrator's, kept for the whole team (Alex, 22 Oct; lib/teamLook.js): each change is saved
  // there too, and everyone's app takes it when it opens
  const keepLook = () => update((s) => { s.settings = { ...s.settings, look: localLook() }; return s })
  const pickFont = (id) => { setFont(applyFont(id)); keepLook() }
  const [dark, setDark] = useState(softMode)
  const applyTheme = (v) => {
    setTheme(v); try { localStorage.setItem('tml_theme', v) } catch { /* storage full or blocked */ } applyThemeChoice(v)
    keepLook()
  }
  const applyAccent = (v) => { setAccent(v); try { localStorage.setItem('tml_accent', v) } catch { /* storage full or blocked */ } document.documentElement.dataset.accent = v; keepLook() }
  const pickIcons = (v) => { setIcons(applyIconSet(v)); keepLook() }
  const applyTextSize = (v) => {
    setTextSize(v)
    try { localStorage.setItem('tml_text_size', v) } catch { /* storage full or blocked */ }
    document.documentElement.dataset.textSize = v
  }
  const isAdmin = me?.role === 'admin'
  const nav = useNavigate()
  const mobile = useIsMobile()
  const tabsRow = useRef(null) // ← / → step through these tabs on a computer (Alex, 27 Oct)
  useArrowTabs(tabsRow)
  // My profile came off the side menu into Settings, as its first tab (Alex, 10 Oct)
  const TABS = [
    ['profile', 'My profile', false],
    ['company', 'Company', true], ['team', 'Team', true], ['calendar', 'Calendar & projects', true], ['budget', 'Budget', true],
    ['display', 'Display', false], ['integrations', 'Integrations', true], ['data', 'Data', false], ['usage', 'Usage', true],
  ].filter(([, , admin]) => !admin || isAdmin)
  // ?tab=<key>: a link may open Settings on one tab
  const [params] = useSearchParams()
  const askedTab = params.get('tab') || ''
  const [tab, setTab] = useKept('tml_set_tab', 'profile', (k) => TABS.some(([t]) => t === k))
  useEffect(() => { if (askedTab && TABS.some(([k]) => k === askedTab)) setTab(askedTab) }, [askedTab]) // eslint-disable-line react-hooks/exhaustive-deps
  const { boxRef, slideTo, inClass } = useSlide()
  const logoRef = useRef()
  const [depts, setDepts] = useState(() => departmentsOf(state).join('\n'))
  const [gearCats, setGearCats] = useState(() => gearCategoriesOf(state).join('\n'))
  const setSetting = (k, v) => update((s) => { s.settings = { ...s.settings, [k]: v }; return s })
  const pickLogo = async (file) => {
    if (!file) return
    try {
      const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file) })
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url })
      const max = 320, k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      setSetting('logo', c.toDataURL(file.type === 'image/png' || file.type === 'image/svg+xml' ? 'image/png' : 'image/jpeg', 0.9))
      toast('Logo saved. It shows in the sidebar, the login page, call sheets and shared links.', 'ok')
    } catch { toast('Could not read that image.', 'error') }
    finally { if (logoRef.current) logoRef.current.value = '' }
  }
  const saveDepts = () => {
    const list = [...new Set(depts.split('\n').map((x) => x.trim()).filter(Boolean))]
    if (!list.length) return toast('Keep at least one department.', 'error')
    setSetting('departments', list); toast(`${list.length} departments saved`, 'ok')
  }
  const saveGearCats = () => {
    const list = [...new Set(gearCats.split('\n').map((x) => x.trim()).filter(Boolean))]
    if (!list.length) return toast('Keep at least one category.', 'error')
    setSetting('gearCategories', list); toast(`${list.length} equipment categories saved`, 'ok')
  }

  const saveWs = () => {
    update((s) => {
      s.workspace = { ...s.workspace, ...ws }
      return s
    })
    toast('Workspace saved', 'ok')
  }
  const saveAi = () => {
    update((s) => {
      s.settings = { ...s.settings, ...ai }
      return s
    })
    toast('Settings saved', 'ok')
  }
  const runTest = async () => {
    setTesting(true)
    try {
      const ok = await testKey(ai)
      toast(ok ? 'Key works' : 'Unexpected reply from the API', ok ? 'ok' : 'error')
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setTesting(false)
    }
  }

  const localData = mode === 'remote' ? localBackup() : null
  const importLocal = () => {
    if (!localData) return
    replaceState({ ...state, projects: [...state.projects.filter((p) => !localData.projects.some((q) => q.id === p.id)), ...localData.projects], events: [...state.events.filter((e) => !localData.events.some((q) => q.id === e.id)), ...localData.events] })
    toast(`Imported ${localData.projects.length} projects from this browser`, 'ok')
  }
  const backup = () => download(`themadlions-backup-${today()}.json`, JSON.stringify(state, null, 2), 'application/json')
  const restore = async (file) => {
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      if (!data.projects || !data.users) throw new Error('Not a THEMADLIONS backup file.')
      replaceState(data)
      toast('Backup restored. Sign in again if your user changed.', 'ok')
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <>
      {/* no page title (Alex, 15 Oct: more room). On a phone the tabs are chips like Home's categories, one
          line each, sliding sideways, with the same glass lens moving between them (Alex, 10 Oct); on a
          computer the Organizer's glass capsule (Alex, 15 Oct) */}
      {mobile ? (
        <nav className="chips settings-chips">
          {TABS.map(([k, l]) => <button key={k} className={`chip${tab === k ? ' on' : ''}`} onClick={(e) => { if (tab !== k) slideTo(dirIn(e.currentTarget.parentNode, e.currentTarget)); setTab(k) }}>{l}</button>)}
        </nav>
      ) : (
        <div className="db-top set-top">
          <nav className="tabs db-tabs" ref={tabsRow}>
            {TABS.map(([k, l]) => <button key={k} type="button" className={tab === k ? 'active' : ''} onClick={(e) => { if (tab !== k) slideTo(dirIn(e.currentTarget.parentNode, e.currentTarget)); setTab(k) }}>{l}</button>)}
          </nav>
        </div>
      )}
      {/* the panel slides over when another tab is picked (lib/glide.js); nothing is keyed, so nothing remounts */}
      <div className="glide-box" ref={boxRef}>
      <div className={inClass}>
      <div className="cols settings-cols" data-active={tab}>
        {isAdmin && (
          <section className="panel" data-tab="company" data-k="company">
            <h2>Company</h2>
            <Field label="Logo" hint="PNG or JPG, square works best. Shown in the sidebar, on the login page, on call sheets and on shared call sheet links.">
              <div className="logo-row">
                {state.settings.logo ? <img className="logo-preview" src={state.settings.logo} alt="" /> : <span className="logo-mark logo-preview-mark" />}
                <input ref={logoRef} type="file" accept="image/*" hidden onChange={(e) => pickLogo(e.target.files?.[0])} />
                <Button variant="ghost" onClick={() => logoRef.current?.click()}>{state.settings.logo ? 'Change' : 'Upload logo'}</Button>
                {state.settings.logo && <button className="link small" onClick={() => setSetting('logo', '')}>Remove</button>}
              </div>
            </Field>
            <Field label="Address on call sheets" hint="Shown under the company name on every call sheet.">
              <Input value={state.settings.companyAddress || ''} onChange={(e) => update((s) => { s.settings.companyAddress = e.target.value; return s })} placeholder="Πειραιώς 260, Ταύρος 177 78 · +30 210 000 0000" />
            </Field>
          </section>
        )}

        {/* The Ordino tab (defaults, link expiry and code) went with the old ordino: Roardino took it over (Alex, 23 Oct) */}

        {/* The Team list used to be its own page in the sidebar; it is the first thing on this
            tab now (Alex), with the rules that govern it underneath. */}
        {isAdmin && <Team embedded />}

        {isAdmin && (
          <section className="panel" data-tab="team" data-k="rules">
            <h2>Team rules</h2>
            <div className="stack">
              <Field label="Default access for a new teammate" hint="What every part of the app starts at when you add someone. Drives, Share, Roardino and RoarList always start at none. Notices are always administrators only; call sheet share links are open to everyone who can see call sheets.">
                <Select value={state.settings.newMemberLevel || 'view'} onChange={(e) => setSetting('newMemberLevel', e.target.value)} options={[['none', 'Nothing until you set it'], ['view', 'Can view'], ['edit', 'Can edit']]} />
              </Field>
              <Field label="Who sees phone numbers and emails of cast and crew" hint="Applies inside the app (project Cast & crew, Database). Call sheets and shared links keep showing the numbers they need.">
                <Select value={state.settings.phoneVisibility || 'everyone'} onChange={(e) => setSetting('phoneVisibility', e.target.value)} options={[['everyone', 'Everyone in the team'], ['admins', 'Administrators only']]} />
              </Field>
            </div>
          </section>
        )}

        {/* the pop-up notices, apart from who can do what (Alex, 10 Oct: the Team tab reorganised) */}
        {isAdmin && (
          <section className="panel" data-tab="team" data-k="notices">
            <h2>Notices</h2>
            <div className="stack">
              <Field label="Pop up a notice when a task is assigned to me" hint="The person who assigns it is the sender, so they see the confirmation. Nothing is sent when you assign a task to yourself.">
                <Select value={state.settings.autoNotice?.taskAssigned === false ? 'no' : 'yes'} onChange={(e) => setSetting('autoNotice', { ...(state.settings.autoNotice || {}), taskAssigned: e.target.value === 'yes' })} options={[['yes', 'Yes'], ['no', 'No']]} />
              </Field>
              <Field label="Notices vibrate on phones">
                <Select value={state.settings.noticeVibrate === false ? 'no' : 'yes'} onChange={(e) => setSetting('noticeVibrate', e.target.value === 'yes')} options={[['yes', 'Yes'], ['no', 'No']]} />
              </Field>
              <div className="row-actions">
                <Button variant="ghost" onClick={() => { update((s) => { s.notices = [...(s.notices || []), { id: uid(), title: 'Test notice', body: 'This is how a notice looks on your screen. Tap Got it to close it.', fromId: '', fromName: me?.name || 'Settings', to: [me?.id], acks: {}, createdAt: new Date().toISOString() }]; return s }) }}>Send myself a test notice</Button>
              </div>
            </div>
          </section>
        )}

        {isAdmin && (
          <section className="panel wide" data-tab="team" data-k="depts">
            <h2>Departments</h2>
            <p className="small muted">One per line, in the order you want them in menus. Used for crew, the contacts database and tasks. Existing people keep their department even if you remove it from the list.</p>
            <Textarea rows={8} value={depts} onChange={(e) => setDepts(e.target.value)} />
            <div className="row-actions">
              <Button variant="primary" onClick={saveDepts}>Save departments</Button>
              <button className="link small" onClick={() => setDepts(DEFAULT_DEPARTMENTS.join('\n'))}>Reset to standard list</button>
            </div>
          </section>
        )}

        {isAdmin && (
          <section className="panel" data-tab="calendar" data-k="cal">
            <h2>Calendar</h2>
            <Field label="Show Greek public holidays" hint="New Year, Epiphany, Clean Monday, 25 March, Good Friday, Easter, Easter Monday, 1 May, Holy Spirit Monday, 15 August, 28 October, Christmas and 26 December. The movable ones follow Orthodox Easter.">
              <Select value={state.settings.greekHolidays === false ? 'no' : 'yes'} onChange={(e) => setSetting('greekHolidays', e.target.value === 'yes')} options={[['yes', 'Yes'], ['no', 'No']]} />
            </Field>
            <Field label="Week starts on">
              <Select value={state.settings.weekStart || 'monday'} onChange={(e) => setSetting('weekStart', e.target.value)} options={[['monday', 'Monday'], ['sunday', 'Sunday']]} />
            </Field>
            <Field label="Export" hint="Every event on every project you can see, plus days off, as one .ics file for your phone or desktop calendar app.">
              <Button
                variant="ghost"
                onClick={() => {
                  const ids = new Set(visibleProjects(state, me).map((p) => p.id))
                  const events = state.events.filter((e) => !e.projectId || ids.has(e.projectId))
                  download(`${state.workspace.name || 'calendar'}.ics`, buildICS(events, state.workspace.name), 'text/calendar')
                }}
              >
                Export .ics
              </Button>
            </Field>
          </section>
        )}
        {isAdmin && (
          <section className="panel" data-tab="calendar" data-k="types">
            <h2>Event types</h2>
            <p className="small muted">The kinds of event on the Calendar, in the order of its type list. Tap a colour to change it, rename a type in place, drag ⋮⋮ to reorder, × to remove. Events already of a removed type keep its name and colour; bring a removed type back from the list under the types.</p>
            <EventTypesSettings state={state} update={update} toast={toast} />
          </section>
        )}
        {isAdmin && (
          <section className="panel" data-tab="calendar" data-k="who">
            <h2>Who sees which calendar</h2>
            <p className="small muted">Each type of event and each calendar feed, seen by everyone or only by the people you light up. Administrators see every calendar, and everyone always sees their own days off.</p>
            <CalendarAccessSettings state={state} update={update} />
          </section>
        )}
        {isAdmin && (
          <section className="panel" data-tab="calendar" data-k="proj">
            <h2>Projects</h2>
            <div className="stack">
              <Field label="Category for a new project" hint="What New project is set to before you change it.">
                <Select value={state.settings.defaultCategory || 'Music Video'} onChange={(e) => setSetting('defaultCategory', e.target.value)} options={CATEGORIES} />
              </Field>
            </div>
          </section>
        )}
        {isAdmin && (
          <section className="panel" data-tab="calendar" data-k="equip">
            <h2>Equipment categories</h2>
            <p className="small muted">One per line, in the order you want them in a project's Equipment tab. Existing items keep their category even if you remove it from the list.</p>
            <Textarea rows={8} value={gearCats} onChange={(e) => setGearCats(e.target.value)} />
            <div className="row-actions">
              <Button variant="primary" onClick={saveGearCats}>Save equipment categories</Button>
              <button className="link small" onClick={() => setGearCats(DEFAULT_GEAR_CATS.join('\n'))}>Reset to standard list</button>
            </div>
          </section>
        )}
        {isAdmin && (
          <section className="panel" data-tab="calendar" data-k="stages">
            <h2>Progress stages</h2>
            <p className="small muted">What counts towards the "% done" of a project, per category. Untick a stage you never do, change its weight, or add your own manual stages that get ticked on the project Overview.</p>
            <ProgressSettings state={state} setSetting={setSetting} />
          </section>
        )}

        {isAdmin && (
          <section className="panel wide" data-tab="budget" data-k="budget">
            <h2>Budget categories</h2>
            <p className="small muted">What a budget line can be filed under, in groups, the same for every project. Click a name to rename it: every line already filed under it follows. A category with lines on it cannot be removed until you say where those lines go. The Finance column is where a payment on that category lands in Finance.</p>
            <BudgetCategoriesSettings state={state} update={update} toast={toast} />
          </section>
        )}

        <section className="panel wide" data-tab="display" data-k="display">
          <h2>Display</h2>
          {/* only the administrator picks the look, for everyone (Alex, 22 Oct) */}
          {isAdmin ? (
            <>
          <Field label="Theme">
            <div className="segmented small wrap">
              {SKINS.filter((k) => !k[3]).map(([v, l]) => (
                <button key={v} className={liveTheme(theme) === v || (v === 'soft' && theme === 'softlight') ? 'on' : ''} onClick={() => applyTheme(v)}>{l}</button>
              ))}
            </div>
          </Field>
          <Field label="Accent colour">
            <div className="accent-swatches">
              {[['theme', 'var(--accent)', "Theme's own"], ['amber', '#e4c47c', 'Champagne gold'], ['red', '#ff5d52', 'Lion red'], ['slate', '#a9bcd6', 'Titanium'], ['lilac', '#b8a7ff', 'Iris chrome'], ['green', '#7fe8c2', 'Mint'], ['teal', '#72e3f0', 'Aqua chrome'], ['blue', '#86b8ff', 'Electric blue'], ['rose', '#f2ad9e', 'Rose gold'], ['orange', '#f59f68', 'Copper'], ['ink', '#e7eaf0', 'Platinum']].map(([v, c, l]) => (
                <button key={v} className={`swatch ${v === 'theme' ? 'theme-own' : ''} ${accent === v ? 'on' : ''}`} style={{ '--sw': c }} onClick={() => applyAccent(v)} title={l}><span className="dot" />{l}</button>
              ))}
            </div>
          </Field>
          <div className="field">
            <span className="field-label">Typeface</span>
            {/* every Greek font on Google Fonts, in the one picker the whole Hub uses (Alex, 19 Oct) */}
            <FontPicker value={font} onChange={pickFont} title="Typeface" />
          </div>
          <div className="field">
            <span className="field-label">Icons</span>
            <div className="icon-sets">
              {ICON_SETS.map(([v, l]) => (
                <button key={v} type="button" className={`icon-set ${icons === v ? 'on' : ''}`} onClick={() => pickIcons(v)} aria-pressed={icons === v}>
                  <IconPreview set={v} keys={['home', 'calendar', 'chat', 'projects', 'settings']} />
                  <span>{l}</span>
                </button>
              ))}
            </div>
            <span className="field-hint">The icons in the menu, the bottom bar and a project's tabs.</span>
          </div>
            </>
          ) : (
            <p className="muted small">The theme, colours, typeface and icons of the hub are set by the administrator for the whole team.</p>
          )}
          {/* Soft aurora's dark mode, each person's own (Alex, 29 Oct) */}
          {isSoft(liveTheme(theme)) && (
            <Field label="Dark mode" hint="Your own, on this device: Auto turns dark when your phone or computer does.">
              <div className="segmented small">
                {[['', "Team's"], ['light', 'Light'], ['dark', 'Dark'], ['auto', 'Auto']].map(([v, l]) => (
                  <button key={v || 'team'} className={dark === v ? 'on' : ''} onClick={() => { setSoftMode(v); setDark(v) }}>{l}</button>
                ))}
              </div>
            </Field>
          )}
          <Field label="Text size" hint={isAdmin ? "The look above is the whole team's. Text size is saved on this device only." : "Saved on this device only."}>
            <div className="segmented small">
              {[['compact', '92%'], ['normal', '100%'], ['105', '105%'], ['110', '110%'], ['115', '115%'], ['120', '120%']].map(([v, l]) => (
                <button key={v} className={textSize === v ? 'on' : ''} onClick={() => applyTextSize(v)}>{l}</button>
              ))}
            </div>
          </Field>
        </section>

        {/* Users do not need to know where the data lives (Alex), so Storage is for administrators. */}
        {isAdmin && (
        <section className="panel" data-tab="data" data-k="storage">
          <h2>Storage</h2>
          {mode === 'remote' ? (
            <>
              <p className="muted small">Connected to Supabase. Everything you change is saved to the team database within a second and appears live for everyone who is signed in.</p>
              {(saving?.error || syncError) && <div className="error">Last save failed: {saving?.error || syncError}</div>}
              {saving?.count > 0 && <p className="small">{saving.count} not on the server yet, kept on this device and tried again by itself.</p>}
              {isAdmin && localData?.projects?.length > 0 && (
                <div className="stack">
                  <p className="small">This browser still holds {localData.projects.length} project{localData.projects.length === 1 ? '' : 's'} from local mode.</p>
                  <div className="row-actions">
                    <Button onClick={importLocal}>Import them into the team workspace</Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <p className="muted small">Local mode: everything lives in this browser. Use Backup below before clearing browser data or switching devices.</p>
          )}
        </section>
        )}
        {isAdmin && (
          <section className="panel" data-tab="company" data-k="workspace">
            <h2>Workspace</h2>
            <div className="stack">
              <Field label="Name">
                <Input value={ws.name} onChange={(e) => setWs({ ...ws, name: e.target.value })} />
              </Field>
              <Field label="Subtitle">
                <Input value={ws.subtitle} onChange={(e) => setWs({ ...ws, subtitle: e.target.value })} />
              </Field>
              <div className="row-actions">
                <Button variant="primary" onClick={saveWs}>
                  Save workspace
                </Button>
              </div>
            </div>
          </section>
        )}

        {isAdmin && (
          <section className="panel" data-tab="integrations" data-k="ai">
            <h2>AI breakdown</h2>
            <p className="muted small">
              Phase 1 calls Anthropic directly from this browser with your key. The key is saved only in this browser. When the Supabase backend is connected the key moves to the server.
            </p>
            <div className="stack">
              <Field label="Anthropic API key">
                <Input type="password" value={ai.aiKey} onChange={(e) => setAi({ ...ai, aiKey: e.target.value })} placeholder="sk-ant-…" autoComplete="off" />
              </Field>
              <Field label="Language the AI writes in" hint="Applies to the scene breakdown and the treatment breakdown: synopses, headings, element names and flags. Character and brand names are always kept as written.">
                <Select value={state.settings.aiLanguage === 'english' ? 'english' : 'greek'} onChange={(e) => setSetting('aiLanguage', e.target.value)} options={[['greek', 'Greek'], ['english', 'English']]} />
              </Field>
              <Field label="Model" hint="Any current Claude model id works. Sonnet is the sweet spot for cost and quality on breakdowns.">
                <Input value={ai.aiModel} onChange={(e) => setAi({ ...ai, aiModel: e.target.value })} />
              </Field>
              <div className="row-actions">
                <Button variant="primary" onClick={saveAi}>
                  Save
                </Button>
                <Button onClick={runTest} disabled={!ai.aiKey || testing}>
                  {testing ? 'Testing…' : 'Test key'}
                </Button>
              </div>
            </div>
          </section>
        )}

        {isAdmin && (
        <section className="panel" data-tab="integrations" data-k="trans">
          <h2>Transcription</h2>
          <p className="muted small">Lyrics and timings from the song file with OpenAI Whisper, in the Music tab of music video projects. About $0.006 per minute of audio. The key stays in this browser.</p>
          <Field label="OpenAI API key">
            <div className="row-actions">
              <Input type="password" value={state.settings.openaiKey || ''} onChange={(e) => update((s) => { s.settings.openaiKey = e.target.value.trim(); return s })} placeholder="sk-…" autoComplete="off" />
              <Button onClick={() => checkOpenAIKey(state.settings.openaiKey).then((m) => toast(m, 'ok')).catch((e) => toast(e.message, 'error'))} disabled={!state.settings.openaiKey}>Test key</Button>
            </div>
          </Field>
          {state.settings.openaiKey && <p className="small under">Key saved on this device.</p>}
        </section>
        )}

        {isAdmin && remote && (
          <section className="panel" data-tab="integrations" data-k="files">
            <h2>File storage</h2>
            <p className="muted small">Where the files people upload go: photos (locations, cast and crew, equipment, presentations, the Database page), songs in the Music tab, the original of a project cover, and chat attachments. The built-in storage is 1 GB on the free plan. Your own pCloud has no such limit, keeps everything in folders you can open from the Finder, and stays private: the app asks a small function inside Supabase, which holds the pCloud key and checks the same permissions the database enforces.</p>
            <PcloudPanel toast={toast} />
          </section>
        )}

        {isAdmin && remote && (
          <section className="panel" data-tab="integrations" data-k="feeds">
            <h2>Calendar feeds</h2>
            <p className="muted small">Other calendars shown on the Calendar page, read only: a Google Calendar of another account, a shared one, a festival's. Each keeps its own colour and can be switched off without losing the address. Nothing from here is ever written back, and the app's own events are not sent there. Needs the <code>ical</code> function deployed in Supabase (Edge Functions &rarr; Deploy a new function &rarr; via Editor, name <code>ical</code>, paste <code>supabase/functions/ical/index.ts</code>).</p>
            <CalendarFeedsPanel toast={toast} />
          </section>
        )}

        {isAdmin && remote && (
          <section className="panel" data-tab="integrations" data-k="gcal">
            <h2>Google Calendar</h2>
            <p className="muted small">Connects one specific Google Calendar to this workspace: events made here (shoot days, prep, everything on the Calendar page) are pushed there, and events made straight in that Google Calendar show up here too. One shared connection for everyone, the same shape as pCloud: a small function inside Supabase holds the credential, no browser ever sees it except once, when you first connect.</p>
            <GoogleCalendarPanel toast={toast} />
          </section>
        )}

        {isAdmin && remote && (
          <section className="panel" data-tab="integrations" data-k="apps">
            <h2>Connected apps</h2>
            <p className="muted small">A key lets another app write into this hub. Put it in a RoarMe project (Project Settings, TML Hub) and every place in that project&rsquo;s Location Scout goes into Locations here by itself, with its photos. Remove a key and the app can write no more.</p>
            <ConnectedAppsPanel toast={toast} />
          </section>
        )}

        {isAdmin && (
          <section className="panel" data-tab="integrations" data-k="maps">
            <h2>Google Maps</h2>
            <p className="muted small">Maps work without a key using the public embed. Add a Maps Embed API key for a cleaner map with no watermark; restrict it to your GitHub Pages domain.</p>
            <div className="stack">
              <Field label="Maps Embed API key (optional)">
                <Input value={ai.mapsKey || ''} onChange={(e) => setAi({ ...ai, mapsKey: e.target.value })} autoComplete="off" />
              </Field>
              <div className="row-actions">
                <Button variant="primary" onClick={saveAi}>
                  Save
                </Button>
              </div>
            </div>
          </section>
        )}

        {isAdmin && (
          <section className="panel" data-tab="data" data-k="activity">
            <h2>Activity</h2>
            <p className="small muted">Who changed what, newest first. Project edits are grouped per person and project every few seconds. Kept for 180 days.</p>
            {tab === 'data' && <ActivityLog />}
          </section>
        )}
        {isAdmin && remote && (
          <section className="panel" data-tab="data" data-k="errors">
            <h2>App errors</h2>
            <p className="small muted">What went wrong on someone's screen, newest first. Tap one for the page, the device and where in the code.</p>
            {tab === 'data' && <AppErrors />}
          </section>
        )}
        {isAdmin && remote && (
          <section className="panel" data-tab="data" data-k="trash">
            <h2>Deleted projects</h2>
            <p className="small muted">A deleted project waits here for 30 days with its calendar entries, payments and jobs. Restore puts it all back.</p>
            {tab === 'data' && <DeletedProjects toast={toast} />}
          </section>
        )}
        {isAdmin && remote && (
          <section className="panel" data-tab="data" data-k="backups">
            <h2>Weekly backups</h2>
            <p className="muted small">The database takes a snapshot of the whole workspace every Monday at 06:00 and keeps the last twelve. Download one to keep a copy on your own disk; the Restore button below reads it. Needs <code>supabase/backups.sql</code> run once.</p>
            <BackupsPanel toast={toast} />
          </section>
        )}
        {isAdmin && remote && (
          <section className="panel" data-tab="data" data-k="pcloud">
            <h2>Backup to pCloud</h2>
            <p className="muted small">A full copy into your pCloud, in <b>Backups</b>, a folder per date: all the app's data (projects, calendar, people, locations, tasks, finance, chat, settings) and the site's code. If anything happens to the site, the data goes back with Restore backup below, and the code can be put back on GitHub from the zip.</p>
            <PcloudBackup state={state} update={update} toast={toast} />
          </section>
        )}
        <section className="panel wide" data-tab="data" data-k="yourdata">
          <h2>Your data</h2>
          <p className="muted small">
            Everything is stored in this browser under <code>{STORAGE_KEY}</code>. Download a backup before clearing browser data, and use it to move to the online database later.
          </p>
          <div className="row-actions wrap">
            <Button onClick={backup}>Download backup</Button>
            {isAdmin && (
              <>
                <input ref={fileRef} type="file" accept=".json" hidden onChange={(e) => restore(e.target.files?.[0])} />
                <Button variant="ghost" onClick={() => fileRef.current?.click()}>
                  Restore backup
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => {
                    update((s) => {
                      s.projects.push(sampleProject())
                      return s
                    })
                    toast('Sample project added', 'ok')
                  }}
                >
                  Add sample project
                </Button>
                <Confirm
                  label="Reset workspace"
                  onConfirm={() => {
                    localStorage.removeItem(STORAGE_KEY)
                    logout()
                    window.location.hash = '#/login'
                    window.location.reload()
                  }}
                >
                  Reset everything
                </Confirm>
              </>
            )}
          </div>
        </section>
      </div>
      {isAdmin && tab === 'usage' && <Usage state={state} setSetting={setSetting} />}
      {tab === 'profile' && (
        <>
          <Profile mine embedded />
          {/* every device signed in to this account (Alex, 26 Nov); administrators also see the team's */}
          {remote && <SignIns isAdmin={isAdmin} />}
          {/* on a phone there is no side menu any more, so signing out lives here too */}
          <div className="row-actions settings-signout"><Button variant="ghost" onClick={() => { logout(); nav('/login') }}>Sign out</Button></div>
        </>
      )}
      </div>
      </div>
      <ScreenInfo />
    </>
  )
}


/* Settings > Data > Backup to pCloud: Back up now, and Every day (the app does it on its own when an
   administrator opens it and the last one is a day old, Layout.jsx). */
function PcloudBackup({ state, update, toast }) {
  const [busy, setBusy] = useState(false)
  const [last, setLast] = useState(null)
  const at = state.settings?.pcloudBackupAt
  const run = async () => {
    setBusy(true)
    try {
      const r = await pcloudBackup(state)
      setLast(r)
      update((s) => { s.settings = { ...s.settings, pcloudBackupAt: new Date().toISOString() }; return s })
      toast(r.codeError ? `Data saved to pCloud; the code could not be fetched (${r.codeError}).` : 'Backup saved to pCloud', r.codeError ? 'error' : 'ok')
    } catch (e) {
      toast(/Unknown action/.test(e.message) ? 'Deploy the new pcloud function first (Supabase > Edge Functions > pcloud).' : e.message, 'error')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="stack">
      <div className="row-actions wrap">
        <Button variant="primary" onClick={run} disabled={busy}>{busy ? 'Backing up…' : 'Back up to pCloud now'}</Button>
        {/* the backup on its own is off (8 Dec): only by hand */}
      </div>
      <p className="small muted">{at ? `Last backup: ${new Date(at).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}` : 'No backup in pCloud yet.'}</p>
      {last && <p className="small">Saved in <code>{last.folder}</code>: {(last.files || []).map((f) => `${f.name} (${fmtBytes(f.size)})`).join(', ')}</p>}
    </div>
  )
}

/* Settings > Data > Weekly backups: the snapshots supabase/backups.sql keeps, with Back up now
   and a Download per row. The download is converted to the app's own backup shape, so the
   Restore button next to it accepts it. */
function BackupsPanel({ toast }) {
  const [list, setList] = useState(undefined) // undefined = loading, null = table missing
  const [busy, setBusy] = useState('')
  const load = async () => {
    const { data, error } = await supabase.from('backups').select('id, taken_at, note, bytes').order('taken_at', { ascending: false }).limit(12)
    if (error) { setList(null); return }
    setList(data || [])
  }
  useEffect(() => { load() }, [])
  const now = async () => {
    setBusy('now')
    try {
      const { error } = await supabase.rpc('make_backup_now')
      if (error) throw new Error(error.code === 'PGRST202' || error.code === '42883' ? 'Run supabase/backups.sql first.' : error.message)
      await load()
      toast('Snapshot taken', 'ok')
    } catch (e) { toast(e.message, 'error') } finally { setBusy('') }
  }
  const get = async (row) => {
    setBusy(String(row.id))
    try {
      const { data, error } = await supabase.from('backups').select('data').eq('id', row.id).single()
      if (error) throw new Error(error.message)
      const state = snapshotToState(data.data)
      download(`themadlions-backup-${(row.taken_at || '').slice(0, 10)}.json`, JSON.stringify(state, null, 2), 'application/json')
      toast(`Downloaded: ${snapshotSummary(data.data)}`, 'ok')
    } catch (e) { toast(e.message, 'error') } finally { setBusy('') }
  }
  if (list === undefined) return <p className="muted small">Loading…</p>
  if (list === null) return <p className="notice">No backups table yet. Run <code>supabase/backups.sql</code> in the Supabase SQL editor once; it also takes the first snapshot.</p>
  return (
    <div className="stack">
      <div className="row-actions wrap">
        <Button onClick={now} disabled={!!busy}>{busy === 'now' ? 'Taking a snapshot…' : 'Back up now'}</Button>
      </div>
      {list.length === 0 ? (
        <p className="muted small">No snapshots yet. The first one comes Monday, or press Back up now.</p>
      ) : (
        <ul className="plain bk-list">
          {list.map((b) => (
            <li key={b.id} className="bk-row">
              <span className="bk-when">{new Date(b.taken_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
              <span className="muted small">{b.note === 'manual' ? 'by hand' : b.note} · {fmtBytes(b.bytes)}</span>
              <span className="grow" />
              <Button size="sm" variant="ghost" onClick={() => get(b)} disabled={!!busy}>{busy === String(b.id) ? 'Preparing…' : 'Download'}</Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* Settings > Budget: the groups and categories a budget line is filed under. Renames migrate every
   project's lines (renameCategory); a removal with lines on it first asks where they go (moveLines). */
function BudgetCategoriesSettings({ state, update, toast }) {
  const groups = budgetGroups(state.settings)
  const all = groups.flatMap((g) => g.cats.map((c) => c.name))
  const [newCat, setNewCat] = useState({}) // group index -> text
  const [newGroup, setNewGroup] = useState('')
  const [moving, setMoving] = useState(null) // { cat, to, uses }
  const save = (next) => update((s) => { s.settings = { ...s.settings, budgetCategories: next }; return s })
  const taken = (name, except) => all.some((c) => c !== except && c.toLowerCase() === name.toLowerCase())
  // drag a group, or a category inside its group, by its ⋮⋮ (Alex, 10 Oct: no more arrows)
  const sort = useDragSort((from, to, group) => {
    if (group === 'groups') return save(moveItem(groups, from, to))
    const gi = Number(String(group).slice(5))
    save(groups.map((g, i) => (i === gi ? { ...g, cats: moveItem(g.cats, from, to) } : g)))
  })

  const renameGroup = (gi, name) => {
    const v = name.trim()
    if (!v || v === groups[gi].name) return
    if (groups.some((g, i) => i !== gi && g.name.toLowerCase() === v.toLowerCase())) return toast('There is already a group with that name.', 'error')
    save(groups.map((g, i) => (i === gi ? { ...g, name: v } : g)))
  }
  const removeGroup = (gi) => {
    if (groups[gi].cats.length) return toast('Empty the group first: move or remove its categories.', 'error')
    save(groups.filter((_, i) => i !== gi))
  }
  const addGroup = () => {
    const v = newGroup.trim()
    if (!v) return
    if (groups.some((g) => g.name.toLowerCase() === v.toLowerCase())) return toast('There is already a group with that name.', 'error')
    save([...groups, { name: v, cats: [] }]); setNewGroup('')
  }
  const renameCat = (from, to) => {
    const v = to.trim()
    if (!v || v === from) return
    if (taken(v, from)) return toast(`"${v}" already exists.`, 'error')
    let n = 0
    update((s) => { n = renameCategory(s, from, v); return s })
    toast(n ? `Renamed, and ${n} budget line${n === 1 ? '' : 's'} moved with it` : 'Renamed', 'ok')
  }
  const setFin = (gi, ci, fin) => save(groups.map((g, i) => (i === gi ? { ...g, cats: g.cats.map((c, j) => (j === ci ? { ...c, fin } : c)) } : g)))
  const addCat = (gi) => {
    const v = (newCat[gi] || '').trim()
    if (!v) return
    if (taken(v)) return toast(`"${v}" already exists.`, 'error')
    save(groups.map((g, i) => (i === gi ? { ...g, cats: [...g.cats, { name: v, fin: 'Other expense' }] } : g)))
    setNewCat({ ...newCat, [gi]: '' })
  }
  const askRemove = (cat) => {
    const uses = categoryUses(state, cat)
    if (!uses.lines) return removeCat(cat)
    const other = all.filter((c) => c !== cat)
    if (!other.length) return toast('Add another category first, so the lines have somewhere to go.', 'error')
    setMoving({ cat, to: other[0], uses })
  }
  const removeCat = (cat, to) => {
    let n = 0
    update((s) => {
      if (to) n = moveLines(s, cat, to)
      s.settings = { ...s.settings, budgetCategories: budgetGroups(s.settings).map((g) => ({ ...g, cats: g.cats.filter((c) => c.name !== cat) })) }
      return s
    })
    setMoving(null)
    toast(n ? `Removed, ${n} line${n === 1 ? '' : 's'} moved to ${to}` : 'Removed', 'ok')
  }
  const reset = () => { save(null); toast('Standard categories are back. Lines under a category that no longer exists show as Unlisted in the budget.', 'ok') }

  return (
    <div className="bcat">
      {groups.map((g, gi) => (
        <div key={g.name} {...sort.row('groups', gi)} className={`bcat-group ${sort.cls('groups', gi)}`}>
          <div className="bcat-head">
            <Grip {...sort.grip('groups', gi)} />
            <input className="input bcat-name" defaultValue={g.name} onBlur={(e) => renameGroup(gi, e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.target.blur()} aria-label="Group name" />
            <button className="bcat-btn bcat-x" title={g.cats.length ? 'Empty the group first' : 'Remove group'} disabled={!!g.cats.length} onClick={() => removeGroup(gi)}>×</button>
          </div>
          <ul className="plain bcat-list">
            {g.cats.map((c, ci) => (
              <li key={c.name} {...sort.row(`cats-${gi}`, ci)} className={`bcat-row ${sort.cls(`cats-${gi}`, ci)}`}>
                <Grip {...sort.grip(`cats-${gi}`, ci)} />
                <input className="input" defaultValue={c.name} onBlur={(e) => { if (e.target.value.trim() !== c.name) { const v = e.target.value; e.target.value = c.name; renameCat(c.name, v) } }} onKeyDown={(e) => e.key === 'Enter' && e.target.blur()} aria-label="Category name" />
                <Select value={c.fin || 'Other expense'} onChange={(e) => setFin(gi, ci, e.target.value)} options={[...new Set([...expenseCats(state.finance?.settings), ...(c.fin ? [c.fin] : [])])]} aria-label="Finance column" />
                <button className="bcat-btn bcat-x" title="Remove" onClick={() => askRemove(c.name)}>×</button>
                {moving?.cat === c.name && (
                  <div className="bcat-move">
                    <span>{moving.uses.lines} line{moving.uses.lines === 1 ? '' : 's'} in {moving.uses.projects} project{moving.uses.projects === 1 ? '' : 's'} use it. Move them to</span>
                    <Select value={moving.to} onChange={(e) => setMoving({ ...moving, to: e.target.value })} options={all.filter((x) => x !== c.name)} />
                    <Button size="sm" variant="primary" onClick={() => removeCat(c.name, moving.to)}>Move and remove</Button>
                    <Button size="sm" variant="ghost" onClick={() => setMoving(null)}>Cancel</Button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="bcat-add">
            <Input value={newCat[gi] || ''} onChange={(e) => setNewCat({ ...newCat, [gi]: e.target.value })} onKeyDown={(e) => e.key === 'Enter' && addCat(gi)} placeholder={`New category in ${g.name}`} />
            <Button size="sm" variant="ghost" onClick={() => addCat(gi)}>Add</Button>
          </div>
        </div>
      ))}
      <div className="bcat-add bcat-add-group">
        <Input value={newGroup} onChange={(e) => setNewGroup(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addGroup()} placeholder="New group" />
        <Button size="sm" variant="ghost" onClick={addGroup}>Add group</Button>
        <span className="grow" />
        <Confirm onConfirm={reset} label="Reset to standard">Reset to standard</Confirm>
      </div>
    </div>
  )
}

/* Settings > Calendar > Event types (Alex, 11 Oct). A type removed while events still use it is
   kept as removed (see eventTypesOf), so those events keep their name and colour. */
const NEW_TYPE_COLOURS = ['#E0679A', '#7C8CE0', '#3FA796', '#C99A2E', '#A8754F', '#8E6FD8']
/* Who sees which calendar (Alex, 11 Oct). settings.calendarAccess: key -> ids of the people who see it,
   no entry = everyone (canSeeCalendar in store.jsx; the events table follows it through
   supabase/calendar_access.sql). Chosen people starts with everyone lit, so nothing vanishes for anyone
   until a face is switched off. */
function CalendarAccessSettings({ state, update }) {
  const access = state.settings.calendarAccess || {}
  const people = (state.users || []).filter((u) => u.active !== false && u.role !== 'admin')
  const calendars = [
    ...eventTypesOf(state.settings).filter((t) => !t.removed).map((t) => ({ key: t.key, label: t.label, color: t.color })),
    ...feedsOf(state.settings).map((f) => ({ key: `feed:${f.id}`, label: f.name || 'Calendar feed', color: f.color || FEED_COLOR, feed: true })),
  ]
  const save = (key, list) => update((s) => {
    const next = { ...(s.settings.calendarAccess || {}) }
    if (list === null) delete next[key]
    else next[key] = list
    s.settings = { ...s.settings, calendarAccess: next }
    return s
  })
  const first = (n) => (n || '').split(' ')[0]
  if (!people.length) return <p className="small muted">Everyone on the team is an administrator, so everyone sees every calendar.</p>
  return (
    <ul className="calacc">
      {calendars.map((c) => {
        const list = Array.isArray(access[c.key]) ? access[c.key] : null
        const count = list ? people.filter((u) => list.includes(u.id)).length : people.length
        return (
          <li key={c.key} className="calacc-row">
            <div className="calacc-head">
              <span className="calacc-name"><i style={{ background: c.color }} />{c.label}{c.feed && <small>feed</small>}</span>
              <span className="calacc-count small muted">{list ? `${count} of ${people.length}` : 'Everyone'}</span>
              <span className="segmented calacc-mode">
                <button type="button" className={list ? '' : 'on'} onClick={() => save(c.key, null)}>Everyone</button>
                <button type="button" className={list ? 'on' : ''} onClick={() => !list && save(c.key, people.map((u) => u.id))}>Chosen people</button>
              </span>
            </div>
            {list && (
              <div className="calacc-people">
                {people.map((u) => {
                  const on = list.includes(u.id)
                  return (
                    <button
                      key={u.id}
                      type="button"
                      className={`calacc-person${on ? ' on' : ''}`}
                      aria-pressed={on}
                      title={`${u.name}: ${on ? 'sees' : 'does not see'} ${c.label}`}
                      onClick={() => save(c.key, on ? list.filter((id) => id !== u.id) : [...list, u.id])}
                    >
                      {(u.profile?.thumb || u.profile?.photo) ? <img src={u.profile.thumb || u.profile.photo} alt="" /> : <span className="calacc-initials">{(u.name || '?').split(/\s+/).map((x) => x[0]).slice(0, 2).join('').toUpperCase()}</span>}
                      {first(u.name)}
                    </button>
                  )
                })}
              </div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

function EventTypesSettings({ state, update, toast }) {
  const all = eventTypesOf(state.settings)
  const shown = all.filter((t) => !t.removed)
  const [name, setName] = useState('')
  const save = (next) => update((s) => { s.settings = { ...s.settings, eventTypes: next }; return s })
  const patch = (key, p) => save(all.map((t) => (t.key === key ? { ...t, ...p } : t)))
  const sort = useDragSort((from, to) => save([...moveItem(shown, from, to), ...all.filter((t) => t.removed)]))
  const taken = (v, except) => shown.some((t) => t.key !== except && t.label.toLowerCase() === v.toLowerCase())
  const rename = (t, v) => {
    const x = v.trim()
    if (!x || x === t.label) return
    if (taken(x, t.key)) return toast(`"${x}" already exists.`, 'error')
    patch(t.key, { label: x })
  }
  const remove = (t) => {
    const n = (state.events || []).filter((e) => e.type === t.key).length
    // the app's own kinds (shoot days, Google, days off) are only ever hidden, never dropped
    save(n || FIXED_EVENT_TYPES.includes(t.key) ? all.map((x) => (x.key === t.key ? { ...x, removed: true } : x)) : all.filter((x) => x.key !== t.key))
    toast(n ? `Removed. The ${n} event${n === 1 ? '' : 's'} already of this type keep${n === 1 ? 's' : ''} it.` : 'Removed', 'ok')
  }
  const restore = (t) => save([...shown, { ...t, removed: false }, ...all.filter((x) => x.removed && x.key !== t.key)])
  const add = () => {
    const x = name.trim()
    if (!x) return
    const old = all.find((t) => t.removed && t.label.toLowerCase() === x.toLowerCase())
    if (old) { restore(old); setName(''); return }
    if (taken(x)) return toast(`"${x}" already exists.`, 'error')
    const colour = NEW_TYPE_COLOURS[all.length % NEW_TYPE_COLOURS.length]
    // a new type goes before From Google Calendar and Not available, which close the list
    const at = shown.findIndex((t) => t.key === 'google' || t.key === 'unavailable')
    const next = [...shown]
    next.splice(at < 0 ? next.length : at, 0, { key: `t-${uid()}`, label: x, color: colour })
    save([...next, ...all.filter((t) => t.removed)])
    setName('')
  }
  return (
    <div className="stack">
      <ul className="plain evtype-list">
        {shown.map((t, i) => (
          <li key={t.key} {...sort.row('evtypes', i)} className={`evtype-row ${sort.cls('evtypes', i)}`}>
            <Grip {...sort.grip('evtypes', i)} />
            <label className="evtype-colour" style={{ background: t.color }} title="Colour">
              <input type="color" value={t.color} onChange={(e) => patch(t.key, { color: e.target.value })} aria-label={`Colour of ${t.label}`} />
            </label>
            <input className="input" defaultValue={t.label} key={t.label} onBlur={(e) => rename(t, e.target.value)} onKeyDown={(e) => e.key === 'Enter' && e.target.blur()} aria-label="Type name" />
            <button className="bcat-btn bcat-x" title="Remove" onClick={() => remove(t)}>×</button>
          </li>
        ))}
      </ul>
      {all.some((t) => t.removed) && (
        <div className="evtype-removed">
          <span className="small muted">Removed:</span>
          {all.filter((t) => t.removed).map((t) => (
            <button key={t.key} type="button" className="evtype-back" onClick={() => restore(t)} title="Bring it back">
              <i style={{ background: t.color }} />{t.label}<b>+</b>
            </button>
          ))}
        </div>
      )}
      <div className="bcat-add">
        <Input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} placeholder="New type, e.g. Fitting" />
        <Button size="sm" variant="ghost" onClick={add}>Add</Button>
      </div>
      <div className="evtype-reset">
        <Confirm onConfirm={() => { save(null); toast('The standard event types are back.', 'ok') }} label="Reset to standard">Reset to standard</Confirm>
      </div>
    </div>
  )
}

function ProgressSettings({ state, setSetting }) {
  const [cat, setCat] = useState(CATEGORIES[0])
  const conf = state.settings.progress?.[cat] || {}
  const sample = { ...emptyProject(), category: cat, scenes: [], shootingDays: [], contacts: [], locations: [] }
  const base = projectProgress(sample, {}).stages
  const save = (next) => setSetting('progress', { ...(state.settings.progress || {}), [cat]: next })
  const toggle = (key) => { const off = new Set(conf.off || []); off.has(key) ? off.delete(key) : off.add(key); save({ ...conf, off: [...off] }) }
  const weight = (key, w) => save({ ...conf, weights: { ...(conf.weights || {}), [key]: Number(w) || 0 } })
  const [label, setLabel] = useState('')
  const addCustom = () => { if (!label.trim()) return; save({ ...conf, custom: [...(conf.custom || []), { key: uid(), label: label.trim(), weight: 10 }] }); setLabel('') }
  const removeCustom = (k) => save({ ...conf, custom: (conf.custom || []).filter((c) => c.key !== k) })
  const customWeight = (k, w) => save({ ...conf, custom: (conf.custom || []).map((c) => (c.key === k ? { ...c, weight: Number(w) || 0 } : c)) })
  return (
    <div className="stack">
      <div className="segmented small wrap">{CATEGORIES.map((c) => <button key={c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <ul className="plain prog-list">
        {base.map((st) => (
          <li key={st.key}>
            <label className="prog-row"><input type="checkbox" checked={!(conf.off || []).includes(st.key)} onChange={() => toggle(st.key)} /><span className="grow">{st.label}</span><input className="input sm" type="number" min={0} max={100} value={conf.weights?.[st.key] ?? st.weight} onChange={(e) => weight(st.key, e.target.value)} title="Weight" /></label>
          </li>
        ))}
        {(conf.custom || []).map((c) => (
          <li key={c.key}>
            <div className="prog-row"><span className="badge">manual</span><span className="grow">{c.label}</span><input className="input sm" type="number" min={0} max={100} value={c.weight} onChange={(e) => customWeight(c.key, e.target.value)} /><button className="link small" onClick={() => removeCustom(c.key)}>×</button></div>
          </li>
        ))}
      </ul>
      <div className="row-actions">
        <Input className="input" value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Add a manual stage, e.g. Client sign-off" onKeyDown={(e) => e.key === 'Enter' && addCustom()} />
        <Button variant="ghost" onClick={addCustom}>Add</Button>
      </div>
      <p className="small muted">Weights are relative: a stage weighing 25 counts 2.5 times a stage weighing 10.</p>
    </div>
  )
}


/* Settings > Data > Deleted projects (supabase/project_trash.sql) */
function DeletedProjects({ toast }) {
  const [rows, setRows] = useState(undefined) // null: not set up
  const [busy, setBusy] = useState('')
  const load = () => trashList().then(setRows, (e) => { setRows([]); toast(e.message, 'error') })
  useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps
  if (rows === undefined) return <p className="muted small">Loading…</p>
  if (rows === null) return <p className="muted small">Not on yet: supabase/project_trash.sql has to run once.</p>
  if (!rows.length) return <p className="muted small">Nothing deleted.</p>
  const run = async (r, fn, done) => { setBusy(r.id); try { await fn(r.id); toast(done, 'ok') } catch (e) { toast(e.message, 'error') } setBusy(''); load() }
  const left = (r) => Math.max(0, 30 - Math.floor((Date.now() - Date.parse(r.deleted_at)) / 86400000))
  return (
    <ul className="plain trash-list">
      {rows.map((r) => (
        <li key={r.id}>
          <span className="grow"><strong>{r.title || 'Untitled'}</strong><small className="muted">{[r.deleted_name, `${left(r)} days left`].filter(Boolean).join(' · ')}</small></span>
          <Button size="sm" disabled={!!busy} onClick={() => run(r, trashBack, 'Project restored')}>{busy === r.id ? '…' : 'Restore'}</Button>
          <Confirm label="Delete for good" disabled={!!busy} onConfirm={() => run(r, trashDrop, 'Deleted for good')}>Delete</Confirm>
        </li>
      ))}
    </ul>
  )
}

/* Settings > Data > App errors: what went wrong on people's screens (lib/errlog.js), the same error once, with how many
   times and for how many people. */
function AppErrors() {
  const { state } = useStore()
  const [rows, setRows] = useState(null)
  useEffect(() => {
    if (!remote) { setRows([]); return }
    supabase.from('activity').select('*').eq('workspace_id', state.workspace.id).eq('action', 'error').order('created_at', { ascending: false }).limit(300).then(({ data }) => setRows(data || []), () => setRows([]))
  }, [state.workspace.id])
  if (!rows) return <p className="muted small">Loading…</p>
  const groups = new Map()
  for (const r of rows) { const g = groups.get(r.target_name) || { last: r, n: 0, who: new Set() }; g.n += 1; g.who.add(r.user_name); groups.set(r.target_name, g) }
  if (!groups.size) return <p className="muted small">No errors on anyone's screen.</p>
  return (
    <ul className="plain act-list">
      {[...groups.values()].map(({ last, n, who }) => (
        <li key={last.id}>
          <span className="act-when muted small">{new Date(last.created_at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
          <details className="act-text"><summary><strong>{last.target_name}</strong><span className="muted"> · {n === 1 ? 'once' : `${n} times`} · {[...who].filter(Boolean).join(', ')}</span></summary><pre className="err-detail">{last.detail}</pre></details>
        </li>
      ))}
    </ul>
  )
}

function ActivityLog() {
  const { state } = useStore()
  const [rows, setRows] = useState(null)
  const [err, setErr] = useState('')
  const [filter, setFilter] = useState('')
  useEffect(() => {
    if (!remote) { setRows([]); return }
    supabase.from('activity').select('*').eq('workspace_id', state.workspace.id).neq('action', 'error').order('created_at', { ascending: false }).limit(200).then(({ data, error }) => {
      if (error) setErr(error.code === '42P01' ? 'Run supabase/activity.sql in the Supabase SQL editor to start logging.' : error.message)
      setRows(data || [])
    })
  }, [state.workspace.id])
  if (!remote) return <p className="muted small">Available with the team workspace on Supabase.</p>
  if (err) return <p className="error small">{err}</p>
  if (!rows) return <p className="muted small">Loading…</p>
  const list = rows.filter((r) => !filter.trim() || [r.user_name, r.target_name, r.detail, r.action].join(' ').toLowerCase().includes(filter.trim().toLowerCase()))
  const verb = (r) => ({ created: 'created', updated: 'edited', deleted: 'deleted', locked: 'locked', unlocked: 'unlocked', removed: 'removed' })[r.action] || r.action
  const when = (iso) => new Date(iso).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  return (
    <div className="stack">
      <Input className="input" value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter by person, project or section" />
      {!list.length ? <p className="muted small">Nothing logged yet.</p> : (
        <ul className="plain act-list">
          {list.map((r) => (
            <li key={r.id}>
              <span className="act-when muted small">{when(r.created_at)}</span>
              <span className="act-text"><strong>{r.user_name || 'Someone'}</strong> {verb(r)} {r.target} <strong>{r.target_name}</strong>{r.detail ? <span className="muted"> · {r.detail}</span> : null}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}



/* Settings > Integrations > File storage: the switch, the pCloud connection and its test. */
function PcloudPanel({ toast }) {
  const { state, update } = useStore()
  const [oauth, setOauth] = useState(takeOauth)
  const [testing, setTesting] = useState(false)
  const [result, setResult] = useState(null)
  const set = (k, v) => update((s) => { s.settings = { ...s.settings, [k]: v }; return s })
  const clientId = state.settings.pcloudClientId || ''
  const copy = async () => {
    try { await navigator.clipboard.writeText(oauth.token); toast('Token copied', 'ok') } catch { toast('Select the token and copy it by hand.', 'error') }
  }
  const test = async () => {
    setTesting(true)
    setResult(null)
    try {
      const r = await pcloudPing()
      setResult(r)
      toast(`Connected as ${r.email}`, 'ok')
    } catch (e) {
      setResult({ error: e.message })
    }
    setTesting(false)
  }
  const gb = (n) => `${(n / 1073741824).toFixed(1)} GB`
  return (
    <div className="stack">
      <Field label="Uploaded files go to">
        <Select value={state.settings.storage === 'pcloud' ? 'pcloud' : 'supabase'} onChange={(e) => set('storage', e.target.value)} options={[['supabase', 'Built-in storage (Supabase)'], ['pcloud', 'The company pCloud (through the pcloud function)']]} />
      </Field>
      <p className="small muted">Files already uploaded stay where they are and keep opening. Switch to pCloud only after the test below says Connected.</p>
      <ol className="small muted pc-steps">
        <li>At <a href="https://docs.pcloud.com/my_apps/" target="_blank" rel="noreferrer">docs.pcloud.com/my_apps</a> make an app named TML HUB with this redirect URI: <code>{redirectUri()}</code>. Copy its Client ID here.</li>
        <li>Connect pCloud below, allow, and you come back here with a token. Copy it.</li>
        <li>In Supabase: Edge Functions → Secrets → add <code>PCLOUD_TOKEN</code> (the token), <code>PCLOUD_HOST</code> (eapi.pcloud.com for a European account) and <code>PCLOUD_ROOT</code> (/TML HUB).</li>
        <li>In Supabase: Edge Functions → Deploy a new function → via Editor, name <code>pcloud</code>, paste <code>supabase/functions/pcloud/index.ts</code>, Deploy.</li>
        <li>Test connection, then switch the setting above to pCloud.</li>
      </ol>
      <Field label="pCloud Client ID">
        <div className="row-actions">
          <Input value={clientId} onChange={(e) => set('pcloudClientId', e.target.value.trim())} placeholder="From docs.pcloud.com/my_apps" autoComplete="off" />
          <a className={`btn btn-primary ${clientId ? '' : 'disabled'}`} href={clientId ? authorizeUrl(clientId) : undefined} onClick={(e) => { if (!clientId) e.preventDefault() }}>Connect pCloud</a>
        </div>
      </Field>
      {oauth?.token && (
        <div className="pc-token">
          <p className="small"><b>pCloud sent back a token.</b> Copy it into the function's secrets as <code>PCLOUD_TOKEN</code>{oauth.locationid === '2' ? <>, with <code>PCLOUD_HOST</code> = eapi.pcloud.com (European account)</> : oauth.locationid === '1' ? <>, with <code>PCLOUD_HOST</code> = api.pcloud.com (US account)</> : null}. It is shown once and is not saved anywhere in the app.</p>
          <div className="row-actions">
            <Input value={oauth.token} readOnly onFocus={(e) => e.target.select()} />
            <Button variant="primary" onClick={copy}>Copy</Button>
            <Button variant="ghost" onClick={() => { clearOauth(); setOauth(null) }}>Done, hide it</Button>
          </div>
        </div>
      )}
      <div className="row-actions">
        <Button onClick={test} disabled={testing}>{testing ? 'Testing…' : 'Test connection'}</Button>
        {result?.ok && <span className="small under">Connected as {result.email} · {result.host} · folder {result.root} · {gb(result.used)} of {gb(result.quota)} used</span>}
        {result?.error && <span className="small" style={{ color: 'var(--danger)' }}>{result.error}</span>}
      </div>
    </div>
  )
}

/* Settings > Integrations > Google Calendar: connect once (code exchanged for a refresh token,
   shown once for copying into the function's secrets, same spirit as pCloud's token), then pick
   which of that account's calendars this workspace talks to. */
/* Settings > Integrations > Calendar feeds: published .ics addresses the Calendar page reads. */
const PALETTE = ['#6C9BD1', '#5B9E7A', '#B07FD1', '#E08A5A', '#4FB3BF', '#C8503F', '#D9A441', '#9AA0A6']
function CalendarFeedsPanel({ toast }) {
  const { state, update } = useStore()
  const feeds = feedsOf(state.settings)
  const off = feedsAreOff(state.settings)
  const [draft, setDraft] = useState(null)
  const [testing, setTesting] = useState(false)
  const save = (list) => update((s) => { s.settings = { ...s.settings, calendarFeeds: list }; return s })
  const setOff = (v) => update((s) => { s.settings = { ...s.settings, calendarFeedsOff: v }; return s })
  const patch = (id, change) => save(feeds.map((f) => (f.id === id ? { ...f, ...change } : f)))
  const add = () => {
    const url = (draft.url || '').trim()
    if (!url) return toast('Paste the calendar address.', 'error')
    if (feeds.some((f) => f.url === url)) return toast('That calendar is already on the list.', 'error')
    save([...feeds, { id: uid(), name: (draft.name || '').trim() || 'Calendar', url, color: draft.color }])
    setDraft(null)
    toast('Calendar added', 'ok')
  }
  // Reading it once here says whether the address works before it is saved, and how many events
  // are in it, rather than finding out from an empty Calendar page.
  const test = async (url, name) => {
    setTesting(true)
    try {
      const text = await fetchFeedText((url || '').trim())
      const year = new Date().getFullYear()
      const events = parseIcs(text, { from: `${year}-01-01`, to: `${year + 1}-12-31` })
      toast(`${name || 'That calendar'} works: ${events.length} events this year and next.`, 'ok')
    } catch (e) {
      toast(e.message, 'error')
    }
    setTesting(false)
  }
  return (
    <div className="stack">
      <Field label="Show these calendars on the Calendar page" hint="Off hides all of them at once and stops the app reading them. The addresses below stay as they are, so turning it back on needs nothing else.">
        <Select value={off ? 'no' : 'yes'} onChange={(e) => setOff(e.target.value === 'no')} options={[['yes', 'Yes'], ['no', 'No']]} />
      </Field>
      {off && !!feeds.length && <p className="small muted">{feeds.length === 1 ? 'The calendar below is' : `All ${feeds.length} calendars below are`} switched off right now. Test still works, so you can check one without turning them back on.</p>}
      <ol className="small muted pc-steps">
        <li>In Google Calendar on a computer, hover the calendar in the left list &rarr; &#8942; &rarr; <b>Settings and sharing</b>.</li>
        <li>Scroll to <b>Integrate calendar</b> and copy the <b>Secret address in iCal format</b> (the one ending in <code>/basic.ics</code>).</li>
        <li>Paste it below, name it, give it a colour. Repeat for each calendar of that account.</li>
      </ol>
      {!!feeds.length && (
        <ul className="plain gcal-list">
          {feeds.map((f) => (
            <li key={f.id}>
              <input type="color" value={f.color || FEED_COLOR} onChange={(e) => patch(f.id, { color: e.target.value })} aria-label={`Colour of ${f.name}`} title="Colour on the Calendar page" />
              <Input className="grow" value={f.name || ''} onChange={(e) => patch(f.id, { name: e.target.value })} aria-label="Name" />
              <label className="check" title="Show it on the Calendar page">
                <input type="checkbox" checked={!f.off} onChange={(e) => patch(f.id, { off: !e.target.checked })} />
                <span className="small">Show</span>
              </label>
              <button className="link small" onClick={() => test(f.url, f.name)} disabled={testing}>Test</button>
              <Confirm onConfirm={() => save(feeds.filter((x) => x.id !== f.id))} label="Remove">×</Confirm>
            </li>
          ))}
        </ul>
      )}
      {draft ? (
        <>
          <div className="row-2">
            <Field label="Name" hint="What it is called in the legend."><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="Personal" autoFocus /></Field>
            <Field label="Colour"><input type="color" value={draft.color} onChange={(e) => setDraft({ ...draft, color: e.target.value })} /></Field>
          </div>
          <Field label="Secret address in iCal format" hint="Anyone with this address can read that calendar, so treat it like a password.">
            <Input value={draft.url} onChange={(e) => setDraft({ ...draft, url: e.target.value })} placeholder="https://calendar.google.com/calendar/ical/…/basic.ics" autoComplete="off" />
          </Field>
          <div className="row-actions">
            <Button variant="ghost" onClick={() => setDraft(null)}>Cancel</Button>
            <Button onClick={() => test(draft.url, draft.name)} disabled={testing || !draft.url.trim()}>{testing ? 'Reading…' : 'Test it'}</Button>
            <Button variant="primary" onClick={add}>Add calendar</Button>
          </div>
        </>
      ) : (
        <div className="row-actions"><Button variant="primary" onClick={() => setDraft({ name: '', url: '', color: PALETTE[feeds.length % PALETTE.length] })}>Add a calendar</Button></div>
      )}
    </div>
  )
}

/* Keys for apps that write into the hub (Alex, 22 Nov 2026; supabase/roarme-bridge.sql, Edge Function hub-bridge).
   A new key is shown once, here, with Copy; the hub keeps only its SHA-256. */
function ConnectedAppsPanel({ toast }) {
  const [keys, setKeys] = useState(null)
  const [label, setLabel] = useState('RoarMe')
  const [fresh, setFresh] = useState('')
  const [busy, setBusy] = useState(false)
  const load = async () => {
    const { data, error } = await supabase.from('hub_keys').select('id, label, last4, created_at, last_used_at').is('revoked_at', null).order('created_at', { ascending: false })
    setKeys(error ? [] : data || [])
  }
  useEffect(() => { load() }, [])
  const make = async () => {
    setBusy(true)
    const { data, error } = await supabase.rpc('hub_key_create', { p_label: label })
    setBusy(false)
    if (error) { toast(error.message, 'error'); return }
    setFresh(data); load()
  }
  const remove = async (id) => {
    const { error } = await supabase.rpc('hub_key_revoke', { p_id: id })
    if (error) toast(error.message, 'error'); else { toast('Key removed', 'ok'); load() }
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(fresh); toast('Copied', 'ok') } catch { toast('Select it and copy by hand.', 'error') }
  }
  const when = (d) => (d ? new Date(d).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' }) : '')
  return (
    <div className="stack">
      {fresh && (
        <div className="hubkey-fresh">
          <span className="small">Your new key. Copy it now: it is not shown again.</span>
          <code className="hubkey-code">{fresh}</code>
          <div className="row-actions">
            <Button variant="primary" onClick={copy}>Copy</Button>
            <Button variant="ghost" onClick={() => setFresh('')}>Done</Button>
          </div>
        </div>
      )}
      {keys === null ? <p className="muted small">Loading…</p> : keys.length > 0 && (
        <ul className="hubkey-list">
          {keys.map((k) => (
            <li key={k.id}>
              <span className="grow"><b>{k.label}</b><span className="muted small"> · ends {k.last4} · made {when(k.created_at)}{k.last_used_at ? ` · last used ${when(k.last_used_at)}` : ' · not used yet'}</span></span>
              <Confirm onConfirm={() => remove(k.id)} label="Remove">Remove</Confirm>
            </li>
          ))}
        </ul>
      )}
      <Field label="Name of the new key">
        <Input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="RoarMe" maxLength={60} />
      </Field>
      <div className="row-actions">
        <Button variant="primary" onClick={make} disabled={busy}>{busy ? 'Making…' : 'Make a Key'}</Button>
      </div>
    </div>
  )
}

function GoogleCalendarPanel({ toast }) {
  const { state, update } = useStore()
  const [code] = useState(takeOauthCode)
  const [exchanging, setExchanging] = useState(false)
  const [refreshToken, setRefreshToken] = useState('')
  const [testing, setTesting] = useState(false)
  const [calendars, setCalendars] = useState(null)
  const [error, setError] = useState('')
  const set = (k, v) => update((s) => { s.settings = { ...s.settings, [k]: v }; return s })
  const clientId = state.settings.googleClientId || ''
  const calendarId = state.settings.googleCalendarId || ''

  useEffect(() => {
    if (!code?.code) return
    setExchanging(true)
    gcalConnect(code.code, gcalRedirectUri())
      .then((r) => setRefreshToken(r.refreshToken))
      .catch((e) => toast(e.message, 'error'))
      .finally(() => { setExchanging(false); clearOauthCode() })
    // once, for the code this page loaded with
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const copy = async (text) => {
    try { await navigator.clipboard.writeText(text); toast('Copied', 'ok') } catch { toast('Select it and copy by hand.', 'error') }
  }
  const test = async () => {
    setTesting(true)
    setError('')
    try {
      const r = await gcalCalendars()
      setCalendars(r.calendars)
      toast(`${r.calendars.length} calendars found`, 'ok')
    } catch (e) {
      setError(e.message)
      setCalendars(null)
    }
    setTesting(false)
  }

  return (
    <div className="stack">
      <ol className="small muted pc-steps">
        <li>At <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noreferrer">console.cloud.google.com/apis/credentials</a>, make a project if you don't have one, enable the <b>Google Calendar API</b>, then create an OAuth Client ID of type <b>Web application</b> with this authorized redirect URI: <code>{gcalRedirectUri()}</code>. Copy its Client ID here.</li>
        <li>On the <b>OAuth consent screen</b> for that project, add your own Google account under Test users. Google will warn "unverified app" when you connect below — expected for an app only you use, click Advanced → Go to (app name) to carry on.</li>
        <li>In Supabase: Edge Functions → Secrets → add <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code> (both from the same credential).</li>
        <li>In Supabase: Edge Functions → Deploy a new function → via Editor, name <code>google-calendar</code>, paste <code>supabase/functions/google-calendar/index.ts</code>, Deploy.</li>
        <li>Connect below, allow access, and you come back here with a refresh token. Copy it into the function's secrets as <code>GOOGLE_REFRESH_TOKEN</code>.</li>
        <li>Test connection, pick which calendar below, and that's it — events start syncing both ways.</li>
      </ol>
      <Field label="Google Client ID">
        <div className="row-actions">
          <Input value={clientId} onChange={(e) => set('googleClientId', e.target.value.trim())} placeholder="…apps.googleusercontent.com" autoComplete="off" />
          <a className={`btn btn-primary ${clientId ? '' : 'disabled'}`} href={clientId ? gcalAuthorizeUrl(clientId) : undefined} onClick={(e) => { if (!clientId) e.preventDefault() }}>Connect Google Calendar</a>
        </div>
      </Field>
      {exchanging && <p className="small muted">Exchanging the code with Google…</p>}
      {refreshToken && (
        <div className="pc-token">
          <p className="small"><b>Google sent back a refresh token.</b> Copy it into the function's secrets as <code>GOOGLE_REFRESH_TOKEN</code>. It is shown once and is not saved anywhere in the app.</p>
          <div className="row-actions">
            <Input value={refreshToken} readOnly onFocus={(e) => e.target.select()} />
            <Button variant="primary" onClick={() => copy(refreshToken)}>Copy</Button>
            <Button variant="ghost" onClick={() => setRefreshToken('')}>Done, hide it</Button>
          </div>
        </div>
      )}
      <div className="row-actions">
        <Button onClick={test} disabled={testing}>{testing ? 'Testing…' : 'Test connection'}</Button>
        {error && <span className="small" style={{ color: 'var(--danger)' }}>{error}</span>}
      </div>
      {calendars && (
        <Field label="Calendar" hint="Which of that account's calendars this workspace reads from and writes to.">
          <Select value={calendarId} onChange={(e) => set('googleCalendarId', e.target.value)} options={[['', 'Pick a calendar'], ...calendars.map((c) => [c.id, c.summary + (c.primary ? ' (primary)' : '')])]} />
        </Field>
      )}
      {calendarId && !calendars && <p className="small under">Connected to a calendar already. Test connection to change it.</p>}
    </div>
  )
}

