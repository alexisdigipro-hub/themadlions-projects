// The tabs a project workspace can show. One list, used by the tab bar itself and by the
// "Tabs" picker in the project form, so the two never drift apart.
//
// A project stores the tabs it does NOT want in `hiddenTabs` (route names). Hide-list, not a
// show-list, on purpose: old projects have nothing stored and keep every tab, and a tab added to
// the app later shows up everywhere without a migration. Overview cannot be hidden.

export function projectTabs(project) {
  const cat = project?.category
  return [
    // Overview carries the project's own Tasks, and the song player for a Music Video, so both
    // modules stay reachable (gated on their own permission) without a tab of their own.
    { to: '', label: 'Overview', end: true, key: 'projects', icon: 'overview', fixed: true },
    // the project is one page since 7 Dec (Alex: "all of the project on one page; Budget on it, only the admin sees it"):
    // Budget and the Event's Run of show are sections of Overview (onOverview), so the top row has no tabs left
    // second, right after Overview (Alex, 9 Oct). Someone without Budget sees it as "Add Receipt" (Project.jsx)
    { to: 'budget', label: 'Budget', key: 'budget', icon: 'budget', onOverview: true },
    // Breakdown is framed inside Script now (its own permission still gates that section)
    ...(cat === 'Event' ? [] : [
      { to: 'script', label: 'Script & Breakdown', key: 'script', icon: 'script', onOverview: true },
      // the Shotlist tab is gone (Alex, 27 Oct): shot lists are made in RoarList (side menu)
    ]),
    // the Ordino tab is gone (Alex, 23 Oct): the ordino is made in Roardino (side menu) and shows on the
    // Overview's Ordino button; an Event keeps the tab for its Run of show
    ...(cat === 'Event' ? [{ to: 'schedule', label: 'Run of show', key: 'schedule', icon: 'schedule', onOverview: true }] : []),
    // Script & Breakdown and Project Database are sections of Overview since 27 Oct (Alex: "put them in Overview and
    // drop those tabs"): onOverview keeps them in Edit details > Tabs (switch the section on or off) but out of the bar
    { to: 'people', label: 'Project Database', key: ['contacts', 'locations', 'gear'], icon: 'people', onOverview: true },
    // Presentation left the projects (Alex, 24 Oct): it is in Organizer > Office > Presentations now
    // Files & notes is framed on Overview now (its own permission still gates that section)
  ]
}

const OPT_IN = new Set([]) // no opt-in tab since Presentation moved to the Organizer (24 Oct)
export function tabHidden(project, to) {
  if (Array.isArray(project?.hiddenTabs) && project.hiddenTabs.includes(to)) return true
  // an opt-in tab is hidden unless the project lists it in `shownTabs`, so it never appears unasked
  if (OPT_IN.has(to)) return !(Array.isArray(project?.shownTabs) && project.shownTabs.includes(to))
  return false
}

/* The change to store when a tab chip is toggled: opt-in tabs live in shownTabs, the rest in hiddenTabs. */
export function toggleTab(project, to) {
  if (OPT_IN.has(to)) {
    const shown = Array.isArray(project?.shownTabs) ? project.shownTabs : []
    return { shownTabs: shown.includes(to) ? shown.filter((t) => t !== to) : [...shown, to] }
  }
  const hidden = Array.isArray(project?.hiddenTabs) ? project.hiddenTabs : []
  return { hiddenTabs: hidden.includes(to) ? hidden.filter((t) => t !== to) : [...hidden, to] }
}

/* Every tab a project of this category could hide: all but Overview. A new project starts with
   this list, so it opens with Overview alone and the rest are switched on one by one. */
export function allHideable(project) {
  return projectTabs(project).filter((t) => !t.fixed && !t.optIn).map((t) => t.to)
}

/* When the category changes, tabs that only exist in the new category (Script for anything but an
   event) start hidden too, so nothing appears unasked. */
export function hiddenAfterCategory(project, nextCategory) {
  const before = new Set(projectTabs(project).map((t) => t.to))
  const hidden = new Set(Array.isArray(project?.hiddenTabs) ? project.hiddenTabs : [])
  for (const t of projectTabs({ ...project, category: nextCategory })) if (!before.has(t.to) && !t.fixed && !t.optIn) hidden.add(t.to)
  return [...hidden]
}
