import { useImperativeHandle, useRef, useState, type Ref } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { story } from './story'

export type MusicControl = { play: () => void }

export default function Music({ ref }: { ref: Ref<MusicControl> }) {
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const label = playing ? story.controls.mute : story.controls.sound

  async function play() {
    const player = audio.current
    if (!player) return
    setFailed(false)
    player.volume = 0.4
    try {
      await player.play()
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') setFailed(true)
    }
  }

  useImperativeHandle(ref, () => ({ play }), [])

  return (
    <>
      <audio ref={audio} src={story.music} loop preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setFailed(true) }}
      />
      <button className="icon-button" aria-label={label} title={label}
        onClick={() => audio.current?.paused ? play() : audio.current?.pause()}>
        {playing ? <Volume2 size={19}/> : <VolumeX size={19}/>}
      </button>
      {failed && <p className="glass absolute bottom-full mb-2 rounded-xl p-3 text-sm" role="status">{story.controls.audioError}</p>}
    </>
  )
}
