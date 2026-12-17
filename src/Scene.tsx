import { useState } from 'react'
import { ArrowRight, FastForward, Flower2, MoonStar, RotateCcw, Sparkles, Sun, Sunrise } from 'lucide-react'
import { motion, useIsPresent, useReducedMotion } from 'motion/react'
import Bouquet from './Bouquet'
import Gallery from './Gallery'
import { Writing } from './Writing'
import { Envelope } from './Envelope'
import { story as s } from './story'
import { usePlayback } from './usePlayback'

type SceneProps = {
  step: number
  paused: boolean
  automatic: boolean
  resume: () => void
  next: () => void
}

const illustrations = [Sun, Flower2, MoonStar]

function Admiration() {
  return (
    <ul className="admiration flex flex-col text-left">
      {s.reasons.map((reason, index) => {
        const Icon = illustrations[index]
        return (
          <li key={reason} className="relative flex items-center gap-4 sm:gap-6">
            <Icon aria-hidden size={32} strokeWidth={1.35} className="shrink-0"/>
            <Writing>{reason}</Writing>
          </li>
        )
      })}
    </ul>
  )
}

export default function Scene({ step, paused, automatic, resume, next }: SceneProps) {
  const present = useIsPresent()
  const [zoomed, setZoomed] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [opening, setOpening] = useState(false)
  const reduced = useReducedMotion()
  const closed = step === 2 && !letterOpen
  const advance = closed ? () => setOpening(true) : next
  const root = usePlayback({
    step, paused: paused || zoomed || (opening && !letterOpen),
    automatic, letterOpen, present, advance,
  })
  const label = step === 6 ? s.controls.restart : step === 1 ? s.controls.read : s.controls.next

  function content() {
    switch (step) {
      case 0: return <>
        <div className="flourish"><Sunrise size={32} strokeWidth={1.3}/></div>
        <h1><Writing>{s.welcome}</Writing></h1>
        <p><Writing>{s.subtitle}</Writing></p>
      </>
      case 1: return <>
        <Sparkles className="float" size={44} strokeWidth={1.25}/>
        <h2><Writing>{s.intro}</Writing></h2>
        <p><Writing>{s.thought}</Writing></p>
      </>
      case 2: return letterOpen ? (
        <article className="paper text-left">
          <h2><Writing>{s.greeting}</Writing></h2>
          {s.letter.map(line => <p key={line}><Writing>{line}</Writing></p>)}
          <div className="script text-right"><Writing>{s.letterSignature}</Writing></div>
        </article>
      ) : <>
        <h2><Writing>{s.heading}</Writing></h2>
        <Envelope paused={paused} opening={opening} onOpen={() => { resume(); setOpening(true) }}
          onComplete={() => setLetterOpen(true)}/>
        <p><Writing>{s.open}</Writing></p>
      </>
      case 3: return <>
        <h2><Writing>{s.gallery}</Writing></h2>
        <Gallery onZoom={setZoomed}/>
      </>
      case 4: return <>
        <h2><Writing>{s.reasonsTitle}</Writing></h2>
        <Admiration/>
      </>
      case 5: return <>
        <h2><Writing>{s.surprise}</Writing></h2>
        <Bouquet/>
        <p className="flowers"><Writing>{s.flowers}</Writing></p>
      </>
      default: return <>
        <h2><Writing>{s.ending}</Writing></h2>
        <p><Writing>{s.dedication}</Writing></p>
        <p><Writing>{s.farewell}</Writing></p>
        <div className="script"><Writing>{s.signature}</Writing></div>
      </>
    }
  }

  return (
    <div ref={root} inert={!present} className="scene-body flex flex-col items-center">
      {content()}
      <div className="relative flex items-center justify-center">
        {!closed && (
          <motion.button whileHover={reduced ? undefined : { scale: 1.035 }}
            whileTap={reduced ? undefined : { scale: .97 }} className="action" onClick={next}>
            {label}{step === 6 ? <RotateCcw size={17}/> : <ArrowRight size={18}/>}
          </motion.button>
        )}
        <button data-skip aria-label={s.controls.skip} title={s.controls.skip}
          className={`icon-button skip ${closed ? '' : 'absolute left-full ml-1'}`}>
          <FastForward size={17}/>
        </button>
      </div>
    </div>
  )
}
