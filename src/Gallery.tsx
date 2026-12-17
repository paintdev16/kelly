import { Writing } from './Writing'
import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { photos } from './photos'

export default function Gallery() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const reduced = useReducedMotion()
  const photo = photos[index]
  if (!photo) return <p>Hay un lugar aquí para nuestros recuerdos.</p>

  function move(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  return (
    <>
      <div className="flex max-w-full flex-wrap justify-center gap-2 py-5 sm:gap-5">
        {photos.map(({ src, alt, caption }, i) => (
          <motion.button
            key={src}
            aria-label={'Ampliar ' + caption}
            className="w-[37vw] max-w-56 cursor-zoom-in bg-white p-2 pb-3 shadow-xl shadow-rose-950/15 sm:w-[26vw] sm:p-3"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, rotate: [-5, 3, -2][i % 3] }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            whileHover={reduced ? undefined : { scale: 1.04, rotate: 0 }}
            onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
            }}
          >
            <img className="mb-2 aspect-square w-full object-cover" src={src} alt={alt} />
            <span className="font-serif text-base italic sm:text-xl"><Writing>{caption}</Writing></span>
          </motion.button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Recuerdos ampliados"
        className="m-auto max-w-[94vw] rounded-lg bg-white p-2 text-stone-800 backdrop:bg-purple-950/60"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
      >
        <button className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-3" aria-label="Cerrar" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <motion.img key={photo.src} initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }}
          className="h-[min(72dvh,86vw)] w-[min(72dvh,86vw)] object-contain" src={photo.src} alt={photo.alt} />
        <div className="flex items-center justify-between">
          <button className="p-3" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft /></button>
          <span aria-live="polite">{photo.caption}</span>
          <button className="p-3" aria-label="Foto siguiente" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </>
  )
}
