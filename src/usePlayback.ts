import { useRef, useLayoutEffect, type RefObject } from 'react'
import { useIsPresent, useReducedMotion } from 'motion/react'
import { timing } from './story'

export function usePlayback(
  root: RefObject<HTMLElement | null>, step: number, revealed: boolean, auto: boolean, onFinish: () => void,
) {
  const enabled = useRef(auto)
  useLayoutEffect(() => { enabled.current = auto }, [auto])
  const reduced = useReducedMotion()
  const present = useIsPresent()
  useLayoutEffect(() => {
    const section = root.current
    if (!section || !present) return
    section.closest('section')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
    const lines = section.querySelectorAll<HTMLElement>('[data-writing]')
    const waiting = !revealed && (step === 2 || step === 5)
    const length = Array.from(lines).reduce((sum, el) => sum + (el.dataset.writing?.length ?? 0), 0)
    const seconds = waiting ? timing.beforeReveal : timing.readingSeconds(length)
    let remaining = seconds * 1000
    let delay = step === 5 && revealed && !reduced ? timing.bouquetDeliveryMs : 0
    let line = 0
    let count = 0
    function write(el: HTMLElement, length: number) {
      const text = el.dataset.writing ?? ''
      el.children[0].textContent = text.slice(0, length)
      el.children[1].textContent = text.slice(length)
    }
    lines.forEach(el => write(el, reduced ? Infinity : 0))
    if (reduced) line = lines.length
    const timer = window.setInterval(() => {
      if (!enabled.current || document.hidden || section.querySelector('dialog[open]')) return
      if (delay > 0) {
        delay -= timing.character
        return
      }
      if (line < lines.length) {
        const el = lines[line]
        count += (el.dataset.writing?.codePointAt(count) ?? 0) > 0xffff ? 2 : 1
        write(el, count)
        if (count >= (el.dataset.writing ?? '').length) {
          line++
          count = 0
        }
        return
      }
      if (step === 6) {
        window.clearInterval(timer)
        onFinish()
        return
      }
      remaining -= timing.character
      if (remaining <= 0) {
        window.clearInterval(timer)
        section.querySelector<HTMLButtonElement>('.action, [data-envelope]')?.click()
      }
    }, timing.character)
    return () => window.clearInterval(timer)
  }, [root, step, revealed, present, reduced, onFinish])
}
