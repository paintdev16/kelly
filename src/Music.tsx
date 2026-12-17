import { useRef, useState, useImperativeHandle, type Ref } from 'react'
import { ChevronDown, Music2, Pause } from 'lucide-react'

export type MusicControl = { play: () => void }

export default function Music({ src, ref }: { src: string; ref: Ref<MusicControl> }) {

  const audio = useRef<HTMLAudioElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.4)
  const [expanded, setExpanded] = useState(false)
  const [failed, setFailed] = useState(false)

  async function toggleMusic() {
    const player = audio.current
    if (!player) return
    if (!player.paused) return player.pause()
    setFailed(false)
    player.volume = volume
    try {
      await player.play()
    } catch {
      if (player.error || player.paused) setFailed(true)
    }
  }

  useImperativeHandle(ref, () => ({ play: () => { if (audio.current?.paused) void toggleMusic() } }))

  const Icon = playing ? Pause : Music2

  return (
    <div
      className="glass relative flex w-fit items-center rounded-full border border-white/80 bg-white/60 text-sm font-medium text-[#764355] shadow-sm backdrop-blur-md"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false)
      }}
      onKeyDown={event => {
        if (expanded && event.key === 'Escape') {
          setExpanded(false)
          toggle.current?.focus()
        }
      }}
    >
      <audio ref={audio} loop preload="auto" src={src}
        onPlaying={() => { setPlaying(true); setFailed(false) }}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true) }}
      />
      <button type="button" onClick={toggleMusic}
        aria-label={playing ? 'Pausar música' : 'Reproducir música'}
        className="flex h-11 items-center gap-2 rounded-full pl-4 pr-1 hover:text-rose-800"
      >
        <Icon aria-hidden size={16} /> Música {playing && <span aria-hidden className="bars"><i/><i/><i/></span>}
      </button>
      <button type="button" ref={toggle} aria-label="Volumen" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="grid size-11 place-items-center rounded-full hover:bg-white/50"
      >
        <ChevronDown size={15} aria-hidden className={expanded ? 'rotate-180' : ''} />
      </button>
      {expanded && (
        <input type="range" aria-label="Volumen de la música" min="0" max="1" step="0.01"
          value={volume} onChange={event => {
            const next = event.currentTarget.valueAsNumber
            setVolume(next)
            if (audio.current) audio.current.volume = next
          }}
          className="absolute top-full right-0 mt-2 h-11 w-full rounded-full bg-white px-3 shadow-sm accent-[#ad546d]"
        />
      )}
      {failed && <p role="status" className={`absolute right-0 w-48 rounded-xl bg-white p-3 text-center text-xs ${expanded ? 'top-26' : 'top-13'}`}>No se pudo reproducir la música.</p>}
    </div>
  )
}
