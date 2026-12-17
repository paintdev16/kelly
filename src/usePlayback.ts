import { useRef, useLayoutEffect, type RefObject } from 'react'
import { useIsPresent, useReducedMotion } from 'motion/react'
import { timing } from './story'

export function usePlayback(
  root: RefObject<HTMLElement | null>, step: number, revealed: boolean, auto: boolean,
) {
  const enabled = useRef(auto)
  useLayoutEffect(() => { enabled.current = auto }, [auto])
  const reduced = useReducedMotion()
  const present = useIsPresent()
  useLayoutEffect(() => {
    const section = root.current
    if (!section || !present) return
    if (step > 0) section.closest("section")?.focus({ preventScroll: true })
    const lines = section.querySelectorAll<HTMLElement>('[data-writing]')
    const waiting = !revealed && (step === 2 || step === 5)
    const seconds = waiting ? timing.beforeReveal : timing.reading[step]
    let remaining = (seconds ?? 0) * 1000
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
      if (line < lines.length) {
        const el = lines[line]
        write(el, ++count)
        if (count >= (el.dataset.writing ?? '').length) {
          line++
          count = 0
        }
        return
      }
      if (seconds === undefined) return window.clearInterval(timer)
      remaining -= timing.character
      if (remaining <= 0) {
        window.clearInterval(timer)
        section.querySelector<HTMLButtonElement>('.action, [data-envelope]')?.click()
      }
    }, timing.character)
    return () => window.clearInterval(timer)
  }, [root, step, revealed, present, reduced])
}
