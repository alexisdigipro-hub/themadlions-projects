import { useCallback, useEffect, useRef, useState } from 'react'

/* A long list drawn as it is scrolled (Alex, 22 Dec 2026: "14"): the first `step` rows at once, the next ones as the foot
   comes near. key: when it changes (another list, another search) it starts again from the top.
   Gives [how many rows to draw, the ref of the empty element that stands after the last one]. */
export function useGrow(total, key, step = 40) {
  const [n, setN] = useState(step)
  const was = useRef(key)
  let now = n
  if (was.current !== key) { was.current = key; now = step }
  useEffect(() => { setN(step) }, [key, step])
  const seen = useRef(null)
  const more = now < total
  const foot = useCallback((el) => {
    seen.current?.disconnect()
    seen.current = null
    if (!el || !more) return
    // the box that scrolls, so the next rows are there before the foot is reached
    let root = el.parentElement
    while (root && !(/(auto|scroll)/.test(getComputedStyle(root).overflowY) && root.scrollHeight > root.clientHeight + 1)) root = root.parentElement
    if (root === document.body || root === document.documentElement) root = null
    seen.current = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setN((x) => x + step) }, { root, rootMargin: '900px 0px' })
    seen.current.observe(el)
  }, [more, now, step]) // eslint-disable-line react-hooks/exhaustive-deps
  return [Math.min(now, total), foot]
}
