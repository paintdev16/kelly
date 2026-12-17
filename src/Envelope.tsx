import { Flower2 } from 'lucide-react'
import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from 'motion/react'
import { story } from './story'

type EnvelopeProps = {
  opening: boolean
  paused: boolean
  onOpen: () => void
  onComplete: () => void
}

export function Envelope({ opening, paused, onOpen, onComplete }: EnvelopeProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const reduced = useReducedMotion()
  const complete = useRef(onComplete)
  useLayoutEffect(() => { complete.current = onComplete }, [onComplete])

  useLayoutEffect(() => {
    const el = ref.current
    if (!opening || !el) return
    const ctx = gsap.context(() => {
      timeline.current = gsap.timeline({ onComplete: () => complete.current() })
      if (reduced) {
        timeline.current.to(el, { duration: 0, opacity: 0 })
        return
      }
      timeline.current
        .to(el, { rotation: 0, scale: 1.06, duration: .36 })
        .to('.seal', { scale: 0, opacity: 0, duration: .26 })
        .to('.flap', { rotateX: 180, duration: .64, ease: 'power2.inOut' })
        .to('.note', { yPercent: -68, duration: .58, ease: 'power2.out' })
        .to(el, { opacity: 0, y: 30, duration: .32 })
    }, el)
    return () => {
      ctx.revert()
      timeline.current = null
    }
  }, [opening, reduced])

  useLayoutEffect(() => { timeline.current?.paused(paused) }, [paused, opening, reduced])

  return (
    <button data-envelope ref={ref} onClick={onOpen} disabled={opening} aria-label={story.open}
      className="relative my-8 rounded-lg">
      <span aria-hidden="true" className="mail relative block">
        <span className="note absolute inset-2 rounded"/>
        <span className="pocket absolute inset-0"/>
        <span className="flap absolute inset-0 origin-top"/>
        <span className="seal absolute grid place-items-center">
          <Flower2 className="size-3/5" strokeWidth={1.5}/>
        </span>
      </span>
    </button>
  )
}
