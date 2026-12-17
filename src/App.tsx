import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, Heart, Pause, Play, Headphones, ArrowRight } from 'lucide-react'
import Scene from './Scene'
import { story } from './story'
import './App.css'

function Invitation({ start }: { start: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="welcome" onCancel={event => event.preventDefault()}
      className="invitation m-auto text-center">
      <img src="/invitation.png" width="1672" height="941" alt="" className="mx-auto"/>
      <h2 id="welcome">{story.invitationTitle}</h2>
      <div className="flourish" aria-hidden="true"><Heart size={14} fill="currentColor"/></div>
      <p className="mx-auto max-w-72 text-balance leading-relaxed">{story.invitationText}</p>
      <button className="action mx-auto mt-7 flex items-center gap-4 rounded-full px-9 py-4 font-medium text-white" onClick={start}>
        <Play size={16} fill="currentColor"/>Comenzar<ArrowRight size={17}/>
      </button>
      <p className="mt-5 flex items-center justify-center gap-2 text-sm text-[#835567]">
        <Headphones size={16}/> Mejor con audífonos
      </p>
    </dialog>
  )
}

export default function App() {
  const [step, setStep] = useState(0)
  const [started, setStarted] = useState(false)
  const [auto, setAuto] = useState(true)
  const audio = useRef<HTMLAudioElement>(null)
  const reduce = useReducedMotion()

  function resume() {
    if (audio.current) {
      audio.current.volume = 0.4
      void audio.current.play().catch(() => console.warn('No se pudo reproducir la música.'))
    }
    setAuto(true)
    setStarted(true)
  }

  return <MotionConfig reducedMotion="user">
    <main data-paused={!auto} className={'relative isolate flex flex-col min-h-dvh chapter-'+step+(step===5?' night':'')}>
      <div className="sky fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {Array.from({length:42},(_,i)=><i key={i} style={{left:(i*37%101)+'%',top:(i*53%97)+'%',animationDelay:-i*.73+'s'}}/>)}
      </div>
      {!started && <Invitation start={resume}/>}
      <header hidden={!started} className="flex justify-between items-center p-5 sm:px-10 sm:py-7 z-10">
        {step>0 ? <button aria-label="Anterior" className="glass rounded-full p-3" onClick={()=>setStep(step-1)}><ArrowLeft size={20}/></button> : <span/>}
        <audio ref={audio} loop preload="auto" src={story.music}/>
      </header>
      {started && <>
        <AnimatePresence mode="wait">
          <motion.section key={step} initial={{opacity:0,y:24,scale:.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-14,scale:1.025}}
            transition={{duration:reduce?0:.6,ease:[.22,1,.36,1]}} tabIndex={-1}
            className="m-auto flex w-full flex-col items-center gap-5 px-5 py-6 text-center outline-none">
            <Scene auto={auto} step={step} next={()=>setStep((step+1)%7)}/>
          </motion.section>
        </AnimatePresence>
        <footer aria-label={`Escena ${step+1} de 7`} className="glass mx-auto my-6 flex items-center gap-3 rounded-full px-5 py-2">
          <button className="grid size-10 place-items-center rounded-full hover:bg-white/60"
            aria-label={auto ? 'Pausar música e historia' : 'Reanudar música e historia'}
            onClick={() => {
              if (!auto) return resume()
              audio.current?.pause()
              setAuto(false)
            }}>
            {auto ? <Pause size={16}/> : <Play size={16}/>}
          </button>
          {Array.from({length:7},(_,i)=>i===step?<motion.span key={i} initial={{scale:0}} animate={{scale:1}}><Heart size={16} fill="currentColor"/></motion.span>:<span key={i} className={'size-1.5 bg-current rounded-full '+(i>step?'opacity-30':'')}/>)}
        </footer>
      </>}
    </main>
  </MotionConfig>
}
