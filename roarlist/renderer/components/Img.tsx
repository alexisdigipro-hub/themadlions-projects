// A shot's picture: on the desktop its address is known at once, on the web it is read from the browser's storage first.
// A picture is fetched only when it comes near the screen (a long storyboard does not download every frame at once).
import { useEffect, useRef, useState } from 'react'
import { api } from '../api'

let io: IntersectionObserver | null = null
const waiting = new Map<Element, () => void>()
function whenNear(el: Element, fn: () => void) {
  if (typeof IntersectionObserver === 'undefined') { fn(); return () => {} }
  io ||= new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    const go = waiting.get(e.target)
    waiting.delete(e.target); io!.unobserve(e.target)
    go?.()
  }), { rootMargin: '600px 0px' })
  waiting.set(el, fn); io.observe(el)
  return () => { waiting.delete(el); io?.unobserve(el) }
}

export function Img({ projectId, file, ...rest }: { projectId: string; file: string } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [src, setSrc] = useState(() => api.imageNow(projectId, file))
  const spot = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    let live = true
    const now = api.imageNow(projectId, file)
    if (now) { setSrc(now); return undefined }
    setSrc('')
    const fetchIt = () => { Promise.resolve(api.imageSrc(projectId, file)).then((v) => { if (live) setSrc(v) }) }
    const off = spot.current ? whenNear(spot.current, fetchIt) : (fetchIt(), () => {})
    return () => { live = false; off() }
  }, [projectId, file])
  return src ? <Pic key={src} src={src} {...rest} /> : <span ref={spot} className="pic-spot" />
}

// pictures sharpen in as they arrive (RoarMe's .pic-img); one already decoded (a cached or inline picture) shows at once
function Pic({ src, ...rest }: { src: string } & React.ImgHTMLAttributes<HTMLImageElement>) {
  const [ready, setReady] = useState(false)
  return (
    <img src={src} alt="" decoding="async" {...rest} className={`pic${ready ? ' ready' : ''}`} onLoad={() => setReady(true)}
      ref={(el) => { if (el?.complete && el.naturalWidth && !ready) setReady(true) }} />
  )
}
