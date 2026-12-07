import { useEffect, useState } from 'react'

/* A choice inside a page (its tab, its view) kept on this device, so a refresh or the next visit comes back to it (Alex, 7 Dec). `ok` says whether a kept value still makes sense. */
export function useKept(key, start, ok) {
  const [v, setV] = useState(() => {
    try {
      const k = localStorage.getItem(key)
      if (k != null && (!ok || ok(k))) return k
    } catch { /* private window */ }
    return typeof start === 'function' ? start() : start
  })
  useEffect(() => { try { localStorage.setItem(key, v) } catch { /* private window */ } }, [key, v])
  return [v, setV]
}
