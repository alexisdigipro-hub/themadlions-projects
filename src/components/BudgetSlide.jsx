import { Suspense, lazy, useCallback, useEffect, useState } from 'react'
import { Modal } from './ui.jsx'
import { useStore } from '../lib/store.jsx'
import { ProjectScope } from '../pages/Project.jsx'

const Budget = lazy(() => import('../pages/project/Budget.jsx'))

/* One project's Budget, and only that, sliding in from the right over the page one is on (Alex, 24 Dec: "show only the
   budget, slide, and with the × stay in the same Finance"). It is the project's own Budget, so whatever is changed or
   paid here is changed there; its windows (a line, Pay, a receipt) open over it. */
export default function BudgetSlide({ id, onClosed }) {
  const { state } = useStore()
  const [slot, setSlot] = useState(null)
  const [leaving, setLeaving] = useState(false)
  const close = useCallback(() => setLeaving(true), [])
  useEffect(() => {
    if (!leaving) return undefined
    const t = setTimeout(onClosed, 240) // as long as budget-slide-out in styles.css
    return () => clearTimeout(t)
  }, [leaving, onClosed])
  const project = state.projects.find((p) => p.id === id)
  if (!project) return null
  return (
    <Modal open title={project.title} onClose={close} className={`budget-slide${leaving ? ' leaving' : ''}`} headSlot={setSlot}>
      <ProjectScope id={id} slot={slot}>
        <Suspense fallback={null}>{slot && <Budget />}</Suspense>
      </ProjectScope>
    </Modal>
  )
}
