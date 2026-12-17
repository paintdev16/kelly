import { Heart } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from 'motion/react'

export function Envelope({ open, paused, resume }: { resume: () => void; open?: () => void; paused: boolean }) {
  const ref = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()
  const timeline = useRef<gsap.core.Timeline | null>(null)
  useLayoutEffect(() => { timeline.current?.paused(paused) }, [paused])
  useLayoutEffect(() => () => { timeline.current?.kill() }, [])

  function unfold() {
    const el = ref.current
    if (!open || !el) return
    if (paused) resume()
    if (reduce) return open()
    el.disabled = true
    timeline.current = gsap.timeline({ onComplete: open })
      .to(el, { rotation: 0, scale: 1.12, duration: .35 })
      .to('.seal', { scale: 0, duration: .25 })
      .to('.flap', { rotateX: 180, duration: .6, ease: 'power2.inOut' })
      .to('.note', { yPercent: -65, duration: .5 })
      .to(el, { opacity: 0, y: 40, duration: .35 })
  }
  const art = <span aria-hidden="true" className="mail block relative">
    <span className="note absolute inset-2 rounded bg-amber-50"/>
    <span className="pocket absolute inset-0"/>
    <span className="flap absolute inset-0 origin-top"/>
    <span className="seal absolute grid place-items-center"><Heart fill="currentColor" strokeWidth={1} className="w-1/2 h-1/2"/></span>
    <span className="absolute -left-9 top-2 text-3xl text-amber-500">✧</span>
    <span className="absolute -right-7 -top-6 text-2xl text-amber-500">✦</span>
  </span>
  return open ? <button data-envelope ref={ref} onClick={unfold} aria-label="Abrir el sobre" className="my-10 rotate-[-7deg]">{art}</button> : <div className="float mb-3">{art}</div>
}
