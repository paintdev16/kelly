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
  if (!photo) return <p>No hay ilustraciones disponibles.</p>

  function move(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  return (
    <>
      <div className="grid w-full max-w-md gap-3 md:max-w-3xl md:grid-cols-3 md:gap-5 md:py-3">
        {photos.map(({ src, alt, caption }, i) => (
          <motion.button
            key={src}
            aria-haspopup="dialog"
            aria-label={'Ampliar ilustración. ' + caption}
            className="flex cursor-zoom-in items-center gap-3 rounded-sm bg-white p-2 text-left shadow-xl shadow-rose-950/15 md:flex-col md:p-3 md:text-center"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, rotate: reduced ? 0 : [-2, 1, -1][i % 3] }}
            transition={{ duration: reduced ? 0 : 0.5 }}
            whileHover={reduced ? undefined : { scale: 1.04, rotate: 0 }}
            onClick={() => {
              setIndex(i)
              dialog.current?.showModal()
            }}
          >
            <img className="size-[clamp(4rem,11dvh,6rem)] shrink-0 object-cover md:size-[min(26dvh,24vw,13rem)]" src={src} alt={alt} />
            <span className="text-balance px-1 font-serif text-base leading-snug italic md:text-lg"><Writing>{caption}</Writing></span>
          </motion.button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Ilustración ampliada"
        className="m-auto w-fit max-w-[94vw] text-center rounded-lg bg-white p-2 text-stone-800 backdrop:bg-purple-950/60"
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}
      >
        <button className="absolute top-3 right-3 z-10 rounded-full bg-white/90 p-3" aria-label="Cerrar" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <motion.img key={photo.src} initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: reduced ? 0 : 0.35 }}
          className="mx-auto h-[min(68dvh,86vw)] w-[min(68dvh,86vw)] object-contain" src={photo.src} alt={photo.alt} />
        <div className="mx-auto flex w-[min(86vw,max(20rem,68dvh))] items-center justify-between text-base leading-snug">
          <button className="p-3" aria-label="Foto anterior" onClick={() => move(-1)}><ChevronLeft /></button>
          <span aria-live="polite" aria-atomic="true" className="text-balance">{photo.caption}</span>
          <button className="p-3" aria-label="Foto siguiente" onClick={() => move(1)}><ChevronRight /></button>
        </div>
      </dialog>
    </>
  )
}
