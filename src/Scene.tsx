import { usePlayback } from './usePlayback'
import { useRef, useState } from 'react'
import { ArrowRight, Heart, RotateCcw, Stars, Gift, Moon, Flower2, Sun } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import Gallery from './Gallery'
import { Writing } from './Writing'
import { Envelope } from './Envelope'
import { story as s } from './story'

export default function Scene({step,next,auto}:{auto:boolean,step:number,next:()=>void}) {
  const [revealed, reveal] = useState(false)
  const reduce = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  usePlayback(root, step, revealed, auto)
  return <div ref={root} className="contents">{content()}</div>

  function action(label='Continuar', click=next) {
    return <motion.button whileHover={{scale:1.045}} whileTap={{scale:.96}} className="action mt-4 flex items-center gap-3 rounded-full px-8 py-4 font-medium text-white" onClick={click}>
      {step===0 && <Heart size={18} fill="currentColor"/>}{label}{step===6 ? <RotateCcw size={17}/> : <ArrowRight size={18}/>}
    </motion.button>
  }
  function content() {
    switch(step) {
    case 0: return <>
      <div className="flourish"><Heart fill="currentColor" size={24}/></div>
      <h1><Writing>{s.welcome}</Writing></h1>
      <p><Writing>{s.subtitle}</Writing></p>
      {action('Descubrir')}
    </>
    case 1: return <>
      <Stars size={54} strokeWidth={1} className="float text-rose-500"/>
      <h2><Writing>{s.intro}</Writing></h2><p><Writing>{s.thought}</Writing></p>{action('Leer mi carta')}
    </>
    case 2: return revealed ? <>
      <article className="paper max-w-lg rounded-sm p-6 sm:p-10 text-left">
        <h2><Writing>{s.greeting}</Writing></h2>
        {s.letter.map(line=><p key={line} className="my-4"><Writing>{line}</Writing></p>)}
        <div className="script text-right text-3xl"><Writing>{s.signature + " ♡"}</Writing></div>
      </article>{action()}
    </> : <><h2><Writing>{s.heading}</Writing></h2><Envelope paused={!auto} open={()=>reveal(true)}/><p><Writing>Toca el sobre para abrirlo</Writing></p></>
    case 3: return <><h2><Writing>{s.gallery}</Writing></h2><Gallery/>{action()}</>
    case 4: return <><h2><Writing>{s.reasonsTitle}</Writing></h2>
      <div className="grid sm:grid-cols-3 gap-4 max-w-3xl">
        {s.reasons.map((reason,i)=>{
          const Icon=[Sun,Flower2,Moon][i%3]
          return <motion.div key={reason} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:reduce?0:i*.28}} className="flex sm:flex-col gap-3 items-center justify-center keepsake rounded-xl bg-white/70 p-5 sm:py-10 shadow-sm">
            <Icon className="shrink-0 text-rose-500" strokeWidth={1.4}/><Writing>{reason}</Writing>
          </motion.div>
        })}
      </div>{action()}
    </>
    case 5: return revealed ? <>
      <motion.div initial={{scale:0}} animate={{scale:1}}><Heart size={64} fill="currentColor" className="glow pulse"/></motion.div>
      <h2><Writing>{s.surprise}</Writing></h2><p><Writing>{s.invitation}</Writing></p>{action()}
    </> : <><Gift className="float glow" size={68} strokeWidth={1}/><h2><Writing>{s.question}</Writing></h2>{action('Descubrir la sorpresa',()=>reveal(true))}</>
    default: return <><Flower2 size={52} strokeWidth={1}/><h2><Writing>{s.ending}</Writing></h2><p><Writing>{s.dedication}</Writing></p><div className="script text-4xl"><Writing>{s.signature + " ♡"}</Writing></div>{action('Volver al inicio')}</>
  }
}
}
