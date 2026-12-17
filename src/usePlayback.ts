import { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { timing } from './story'

type Playback = {
  step: number
  paused: boolean
  automatic: boolean
  letterOpen: boolean
  present: boolean
  advance: () => void
}

export function usePlayback({ step, paused, automatic, letterOpen, present, advance }: Playback) {
  const root = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const controls = useRef({ paused, automatic })
  const schedule = useRef<(() => void) | null>(null)
  const onAdvance = useRef(advance)
  useLayoutEffect(() => { onAdvance.current = advance }, [advance])
  useLayoutEffect(() => {
    controls.current = { paused, automatic }
    schedule.current?.()
  }, [paused, automatic])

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
    const skip = scene.querySelector<HTMLButtonElement>('[data-skip]')
    const length = lines.reduce((total, line) => total + line.text.length, 0)
    const seconds = step === 2 ? timing.beforeReveal : timing.readingSeconds(length)
    let remaining = seconds * 1000
    let readingSince: number | null = null
    let line = 0
    let count = 0
    let timer = 0

    function write(index: number, end: number) {
      const { el, text } = lines[index]
      el.children[0].textContent = text.slice(0, end)
      el.children[1].textContent = text.slice(end)
      el.toggleAttribute('data-visible', end > 0)
    }

    function typeCharacter() {
      const text = lines[line].text
      count += (text.codePointAt(count) ?? 0) > 0xffff ? 2 : 1
      write(line, count)
      if (count >= text.length) {
        count = 0
        line++
      }
      planNext()
    }

    // Un solo reloj para escritura y lectura. La pausa conserva el tiempo restante.
    function planNext() {
      window.clearTimeout(timer)
      if (readingSince !== null) {
        remaining -= performance.now() - readingSince
        readingSince = null
      }
      const writing = line < lines.length
      if (!writing && skip === document.activeElement) section?.focus({ preventScroll: true })
      if (skip) skip.hidden = !writing
      if (document.hidden || controls.current.paused) return
      if (writing) {
        timer = window.setTimeout(typeCharacter, timing.character)
      } else if (controls.current.automatic && !letterOpen && step !== 6) {
        readingSince = performance.now()
        timer = window.setTimeout(() => onAdvance.current(), Math.max(0, remaining))
      }
    }

    function complete() {
      if (line >= lines.length) return
      for (; line < lines.length; line++) write(line, Infinity)
      planNext()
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

    lines.forEach((_, i) => write(i, reduced ? Infinity : 0))
    if (reduced) line = lines.length
    schedule.current = planNext
    planNext()
    document.addEventListener('visibilitychange', planNext)
    skip?.addEventListener('click', complete)
    scene.addEventListener('click', tap)
    section?.addEventListener('keydown', key)
    return () => {
      window.clearTimeout(timer)
      schedule.current = null
      document.removeEventListener('visibilitychange', planNext)
      skip?.removeEventListener('click', complete)
      scene.removeEventListener('click', tap)
      section?.removeEventListener('keydown', key)
    }
  }, [step, letterOpen, reduced, present])

  return root
}
