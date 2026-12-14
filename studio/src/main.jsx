/* RoarSet: the filmmaking studio, sold by seats. Its own app and its own database; it borrows only the hub's look
   (styles.css, the glass dark skin, the sliding glass lens) so the projects home is the hub's, one to one. */
import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import '../../src/styles.css'
import './studio.css'
import { applyThemeChoice, DEFAULT_THEME } from '../../src/lib/skin.js'
import { installGlassTabs } from '../../src/lib/glide.js'
import { ToastProvider, useIsMobile } from './ui.jsx'
import { StudioProvider, useStudio } from './store.jsx'
import Login from './Login.jsx'
import Home from './Home.jsx'
import Project from './Project.jsx'
import Sidebar from './Sidebar.jsx'

try {
  applyThemeChoice(DEFAULT_THEME)
  document.documentElement.dataset.accent = 'amber'
  document.documentElement.dataset.textSize = 'normal'
  document.documentElement.classList.add('roarset')
} catch { /* old browser */ }
try {
  const vv = window.visualViewport
  if (vv) {
    const root = document.documentElement
    const set = () => {
      root.style.setProperty('--vvh', `${Math.round(vv.height)}px`)
      root.style.setProperty('--vvt', `${Math.round(vv.offsetTop)}px`)
      root.classList.toggle('kb-up', window.innerHeight - vv.height > 120)
    }
    set()
    vv.addEventListener('resize', set)
    vv.addEventListener('scroll', set)
  }
} catch { /* no visual viewport */ }
installGlassTabs()

function Gate({ children }) {
  const { ready, user } = useStudio()
  if (!ready) return <div className="rs-boot"><span className="rs-mark">ROAR<b>SET</b></span></div>
  if (!user) return <Navigate to="/login" replace />
  return children
}

function Shell({ children }) {
  const mobile = useIsMobile()
  return (
    <div className={`shell rs-shell${mobile ? '' : ' rs-with-side'}`}>
      {!mobile && <Sidebar />}
      <main className="content rs-content">{children}</main>
    </div>
  )
}

function App() {
  return (
    <ToastProvider>
      <StudioProvider>
        <HashRouter>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={<Gate><Shell><Home /></Shell></Gate>} />
              <Route path="/p/:id" element={<Gate><Shell><Project /></Shell></Gate>} />
              <Route path="/p/:id/:tab" element={<Gate><Shell><Project /></Shell></Gate>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </HashRouter>
      </StudioProvider>
    </ToastProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
