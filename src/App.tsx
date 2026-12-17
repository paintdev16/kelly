import { useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, Flower2, Pause, Play, Music2, ArrowRight, VolumeX } from 'lucide-react'
import Music, { type MusicControl } from './Music'
import Scene from './Scene'
import Sky from './Sky'
import { chapters, story } from './story'
import './App.css'

const ui = story.controls

function Invitation({ start }: { start: (music: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    return () => modal.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="welcome" aria-describedby="invitation-text"
      onCancel={event => event.preventDefault()} className="invitation m-auto text-center">
      <img src="/envelope.png" width="768" height="432" alt="" className="mx-auto" fetchPriority="high"/>
      <h1 id="welcome">{story.invitationTitle}</h1>
      <div className="flourish" aria-hidden="true"><Flower2 size={18}/></div>
      <p id="invitation-text" className="mx-auto max-w-72 text-balance leading-relaxed">{story.invitationText}</p>
      <button className="action mx-auto mt-6" onClick={() => start(true)}>
        <Music2 size={17}/>{ui.start}<ArrowRight size={17}/>
      </button>
      <button className="silent mx-auto mt-2 flex min-h-11 items-center gap-2 rounded-full px-4 text-sm" onClick={() => start(false)}>
        <VolumeX size={16}/>{ui.silent}
      </button>
    </dialog>
  )
}

export default function App() {
  const [step, setStep] = useState(-1)
  const [paused, setPaused] = useState(false)
  const [automatic, setAutomatic] = useState(true)
  const music = useRef<MusicControl>(null)
  const reduced = useReducedMotion()
  const started = step >= 0

  function navigate(target: number) {
    if (target === step || target < 0 || target >= chapters.length) return
    setPaused(false)
    setStep(target)
  }

  function start(withMusic: boolean) {
    if (withMusic) music.current?.play()
    navigate(0)
  }

  return (
    <MotionConfig reducedMotion="user">
      <main data-paused={paused} className="relative isolate flex min-h-dvh flex-col">
        <Sky step={step}/>
        {!started && <Invitation start={start}/>}
        {started && (
          <header className="flex items-center justify-between">
            <button className="glass icon-button disabled:invisible" disabled={step === 0}
              aria-label={ui.previous} title={ui.previous} onClick={() => navigate(step - 1)}>
              <ArrowLeft size={19}/>
            </button>
            <button className="glass flex min-h-11 items-center gap-2 rounded-full px-4 text-sm"
              role="switch" aria-label={ui.mode} aria-checked={automatic} title={ui.mode}
              onClick={() => setAutomatic(!automatic)}>
              <span className="switch-track" aria-hidden="true"/>
              {automatic ? ui.auto : ui.manual}
            </button>
          </header>
        )}
        <AnimatePresence mode="wait">
          {started && (
            <motion.section key={step} tabIndex={-1} aria-label={chapters[step]}
              className={`chapter-${step} m-auto w-full text-center outline-none ${step >= 5 ? 'night' : ''}`}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : .52, ease: [.22,1,.36,1] }}>
              <Scene step={step} paused={paused} automatic={automatic}
                resume={() => setPaused(false)} next={() => navigate((step + 1) % chapters.length)}/>
            </motion.section>
          )}
        </AnimatePresence>
        <nav hidden={!started} aria-label={ui.navigation}
          className="controls glass relative mx-auto flex shrink-0 items-center justify-center rounded-full">
          <button className="icon-button" aria-label={paused ? ui.resume : ui.pause}
            title={paused ? ui.resume : ui.pause} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={17}/> : <Pause size={17}/>}
          </button>
          {chapters.map((title, index) => (
            <button key={title} className="marker" aria-label={`${ui.scene} ${index + 1} · ${title}`}
              title={title} aria-current={step === index ? 'step' : undefined}
              onClick={() => navigate(index)}>
              {index === step ? <Flower2 size={19}/> : <span className={index > step ? 'opacity-40' : ''}/>}
            </button>
          ))}
          <Music ref={music}/>
        </nav>
      </main>
    </MotionConfig>
  )
}
