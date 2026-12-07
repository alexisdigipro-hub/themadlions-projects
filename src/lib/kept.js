import { useEffect, useState } from 'react'

/* A choice inside a page (its tab, its view) kept for the visit, so a refresh comes back to it (Alex, 7 Dec).
   sessionStorage: this window only, gone when it closes. `ok` says whether a kept value still makes sense. */
export function useKept(key, start, ok) {
  const [v, setV] = useState(() => {
    try {
      const k = sessionStorage.getItem(key)
      if (k != null && (!ok || ok(k))) return k
    } catch { /* private window */ }
    return typeof start === 'function' ? start() : start
  })
  useEffect(() => { try { sessionStorage.setItem(key, v) } catch { /* private window */ } }, [key, v])
  return [v, setV]
}
