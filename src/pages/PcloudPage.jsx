import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useIsMobile } from '../components/ui.jsx'
import { useCurrentUser } from '../lib/store.jsx'
import PcloudFiles from './PcloudFiles.jsx'

/* pCloud as a page of its own in the side menu, for administrators only (Alex, 1 Dec: "put pCloud in the side
   column, on its own, and nobody but the admins sees it"); it was a tab of the Database. On a computer its tools
   stand in the top row beside the title, as the Database tabs' did. */
export default function PcloudPage() {
  const user = useCurrentUser()
  const mobile = useIsMobile()
  const [slot, setSlot] = useState(null)
  if (user?.role !== 'admin') return <Navigate to="/" replace />
  return (
    <div className="db-page pcloud-page">
      <div className="db-top">
        <h1 className="pcp-title">pCloud</h1>
        {!mobile && <div className="db-slot" ref={setSlot} />}
      </div>
      <div className="tab-body">
        <PcloudFiles slot={mobile ? null : slot} />
      </div>
    </div>
  )
}
