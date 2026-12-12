/* Who is signed in, their studio, its members and its projects, for every screen. Changes show at once and are
   saved behind (data.js). */
import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { api } from './data.js'

const Ctx = createContext(null)
export const useStudio = () => useContext(Ctx)

export function StudioProvider({ children }) {
  const [ready, setReady] = useState(false)
  const [user, setUser] = useState(null)
  const [data, setData] = useState({ studio: null, members: [], projects: [] })

  const reload = useCallback(async (u = user) => {
    if (!u) { setData({ studio: null, members: [], projects: [] }); return }
    setData(await api.load(u))
  }, [user])

  useEffect(() => {
    let live = true
    ;(async () => {
      try {
        const u = await api.session()
        if (!live) return
        setUser(u)
        if (u) setData(await api.load(u))
      } catch { /* signed out */ }
      if (live) setReady(true)
    })()
    return () => { live = false }
  }, [])

  // a sign-in can stop half way for the 6 digits of two-step verification: { needsCode: true }
  const enter = async (u) => { if (!u || u.needsCode) return u; setUser(u); setData(await api.load(u)); return u }
  const value = {
    ready,
    user,
    ...data,
    backend: api.kind,
    me: data.members.find((m) => m.userId === user?.id || m.email === user?.email) || null,
    signIn: async (f) => enter(await api.signIn(f)),
    connectStart: () => api.connectStart(),
    connectPoll: async (c) => { const u = await api.connectPoll(c); return u ? enter(u) : null },
    verifyCode: async (code) => enter(await api.verifyCode(code)),
    signUp: async (f) => enter(await api.signUp(f)),
    signOut: async () => { await api.signOut(); setUser(null); setData({ studio: null, members: [], projects: [] }) },
    reload,
    saveProject: async (p) => {
      const fresh = { ...p, updatedAt: new Date().toISOString() }
      setData((d) => ({ ...d, projects: d.projects.some((x) => x.id === p.id) ? d.projects.map((x) => (x.id === p.id ? fresh : x)) : [...d.projects, fresh] }))
      await api.saveProject(data.studio, fresh)
      return fresh
    },
    deleteProject: async (id) => {
      setData((d) => ({ ...d, projects: d.projects.filter((x) => x.id !== id) }))
      await api.deleteProject(data.studio, id)
    },
    invite: async (email) => { await api.invite(data.studio, email); await reload() },
    removeMember: async (id) => { await api.removeMember(data.studio, id); await reload() },
    setPlan: async (plan) => { await api.setPlan(data.studio, plan); await reload() },
    renameStudio: async (name) => { await api.renameStudio(data.studio, name); await reload() },
  }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
