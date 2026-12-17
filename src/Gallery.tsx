import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Writing } from './Writing'
import { photos } from './photos'
import { story } from './story'

const ui = story.galleryUI
const tilts = [-1.9, 1.2, -1]
const captionStyle = "font-['Cormorant_Garamond'] text-lg leading-tight font-semibold text-balance md:text-xl"

export default function Gallery({ onZoom }: { onZoom: (open: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const photo = photos[index]
  if (!photo) return <p>{ui.empty}</p>

  function move(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  return (
    <>
      <div className="grid w-full max-w-md gap-3 md:max-w-3xl md:grid-cols-3 md:gap-5 md:py-2">
        {photos.map(({ src, alt, caption }, i) => (
          <motion.button
            key={src}
            type="button"
            aria-haspopup="dialog"
            aria-label={`${ui.enlarge} · ${alt}. ${caption}`}
            className="flex min-w-0 cursor-zoom-in items-center gap-3 rounded-sm bg-[#fffcf6] p-2 text-left text-[#583349] shadow-lg shadow-rose-950/15 md:flex-col md:p-3 md:text-center"
            initial={reduced ? false : { opacity: 0, y: 18, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: reduced ? 0 : tilts[i % tilts.length] }}
            transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : i * 0.14, ease: 'easeOut' }}
            whileHover={reduced ? undefined : { scale: 1.035, rotate: 0, transition: { duration: 0.25 } }}
            onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
              onZoom(true)
            }}
          >
            <span className="relative size-[clamp(3.75rem,10dvh,6rem)] shrink-0 md:size-[min(24dvh,23vw,13rem)]">
              <img width="500" height="500" className="size-full object-cover" src={src} alt={alt} />
              <ZoomIn aria-hidden size={24} className="absolute right-1 bottom-1 rounded-full bg-white/80 p-1"/>
            </span>
            <span className={captionStyle}>
              <Writing>{caption}</Writing>
            </span>
          </motion.button>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label={ui.title}
        className="m-auto max-h-[94dvh] w-fit max-w-[94vw] overscroll-contain rounded-lg bg-transparent p-0 text-[#583349] backdrop:bg-[#2d173b]/75 backdrop:backdrop-blur-sm"
        onClick={event => {
          event.stopPropagation()
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
        onKeyDown={event => {
          event.stopPropagation()
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
        onClose={() => { swipe.current = null; onZoom(false) }}
      >
        <div className="relative bg-[#fffcf6] p-2">
          <button type="button" aria-label={ui.close} onClick={() => dialog.current?.close()}
            className="absolute top-4 right-4 z-10 rounded-full bg-white/95 p-3 shadow-sm">
            <X size={20} aria-hidden />
          </button>
          <div
            className="relative mx-auto size-[min(86vw,calc(91dvh-7rem))] touch-pan-y touch-pinch-zoom overflow-hidden"
            onTouchStart={({ touches }) => {
              swipe.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null
            }}
            onTouchCancel={() => { swipe.current = null }}
            onTouchEnd={({ changedTouches }) => {
              const start = swipe.current
              swipe.current = null
              if (!start) return
              const dx = changedTouches[0].clientX - start.x
              const dy = changedTouches[0].clientY - start.y
              if (Math.abs(dx) > Math.max(40, Math.abs(dy))) move(dx < 0 ? 1 : -1)
            }}
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={photo.src}
                className="absolute inset-0 size-full object-contain"
                src={photo.src}
                alt={photo.alt}
                initial={{ opacity: 0, scale: reduced ? 1 : 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.32 }}
              />
            </AnimatePresence>
          </div>
          <div className="mx-auto flex min-h-20 w-[min(86vw,max(20rem,calc(91dvh-7rem)))] items-center justify-between text-center">
            <button type="button" className="rounded-full p-3 hover:bg-rose-100" aria-label={ui.previous} onClick={() => move(-1)}>
              <ChevronLeft aria-hidden />
            </button>
            <span aria-live="polite" aria-atomic="true" className={captionStyle}>
              {photo.caption}
            </span>
            <button type="button" className="rounded-full p-3 hover:bg-rose-100" aria-label={ui.next} onClick={() => move(1)}>
              <ChevronRight aria-hidden />
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}
