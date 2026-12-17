import { useLayoutEffect, useRef } from 'react'
import { useIsPresent, useReducedMotion } from 'motion/react'
import { timing } from './story'

type Playback = {
  step: number
  paused: boolean
  automatic: boolean
  letterOpen: boolean
  advance: () => void
}

export function usePlayback({ step, paused, automatic, letterOpen, advance }: Playback) {
  const root = useRef<HTMLDivElement>(null)
  const present = useIsPresent()
  const reduced = useReducedMotion()
  const controls = useRef({ paused, automatic, advance })
  useLayoutEffect(() => {
    controls.current = { paused, automatic, advance }
  }, [paused, automatic, advance])

  useLayoutEffect(() => {
    const scene = root.current
    if (!scene || !present) return
    const section = scene.closest('section')
    section?.focus({ preventScroll: true })
    window.scrollTo(0, 0)

    // El sufijo invisible reserva el espacio de la frase desde el primer fotograma.
    const lines = Array.from(scene.querySelectorAll<HTMLElement>('[data-writing]'), el => ({
      el, text: el.dataset.writing ?? '',
    }))
    const length = lines.reduce((total, line) => total + line.text.length, 0)
    const seconds = step === 2 ? timing.beforeReveal : timing.readingSeconds(length)
    let remaining = seconds * 1000
    let line = 0
    let count = 0
    let timer = 0
    const skip = scene.querySelector<HTMLButtonElement>('[data-skip]')

    function write(index: number, end: number) {
      const { el, text } = lines[index]
      el.children[0].textContent = text.slice(0, end)
      el.children[1].textContent = text.slice(end)
      el.toggleAttribute('data-visible', end > 0)
    }

    function complete() {
      for (; line < lines.length; line++) write(line, Infinity)
      if (skip === document.activeElement) section?.focus({ preventScroll: true })
      if (skip) skip.hidden = true
      if (letterOpen || step === 6) window.clearTimeout(timer)
    }

    function tick() {
      const state = controls.current
      const writing = line < lines.length
      const interval = writing ? timing.character : 100
      if (!state.paused && !document.hidden && !scene?.querySelector('dialog[open]')) {
        if (writing) {
          const text = lines[line].text
          count += (text.codePointAt(count) ?? 0) > 0xffff ? 2 : 1
          write(line, count)
          if (count >= text.length) {
            count = 0
            line++
          }
          if (line === lines.length) complete()
        } else if (state.automatic) {
          remaining -= interval
          if (remaining <= 0) {
            state.advance()
            return
          }
        }
      }
      if (line < lines.length || (!letterOpen && step !== 6)) {
        timer = window.setTimeout(tick, interval)
      }
    }

    function tap(event: MouseEvent) {
      if (event.target instanceof Element && !event.target.closest('button, dialog') && !window.getSelection()?.toString()) complete()
    }

    function key(event: KeyboardEvent) {
      if (event.target === section && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        complete()
      }
    }

    lines.forEach((_, i) => write(i, 0))
    if (skip) skip.hidden = false
    if (reduced) complete()
    tick()
    skip?.addEventListener('click', complete)
    scene.addEventListener('click', tap)
    section?.addEventListener('keydown', key)
    return () => {
      window.clearTimeout(timer)
      skip?.removeEventListener('click', complete)
      scene.removeEventListener('click', tap)
      section?.removeEventListener('keydown', key)
    }
  }, [step, letterOpen, reduced, present])

  return root
}
