import './sky.css'

// Posiciones fijas para que los destellos conserven su trayectoria al cambiar de escena.
const lights = Array.from({ length: 22 }, (_, i) => ({
  left: (i % 2 ? 97 - i * 11 % 28 : 3 + i * 9 % 27) + '%',
  top: (6 + i * 37 % 90) + '%',
  animationDelay: -i * 1.3 + 's',
  animationDuration: 5 + i % 6 + 's',
}))

const petals = [4, 13, 22, 29, 68, 78, 89, 98].map((x, i) => ({
  left: x + '%',
  animationDelay: -i * 4.3 + 's',
  animationDuration: 14 + i % 5 * 2 + 's',
}))

function NightGarden() {
  return (
    <svg className="night-garden" viewBox="0 0 280 190">
      <defs>
        <linearGradient id="moon-petal" x2="0" y2="1">
          <stop stopColor="#ffefea"/>
          <stop offset="1" stopColor="#cb8dca"/>
        </linearGradient>
        <g id="moon-flower">
          {[0, 72, 144, 216, 288].map(angle => (
            <path key={angle} transform={`rotate(${angle})`} fill="url(#moon-petal)"
              d="M0 0 Q-16 -13 -6 -23 Q-4 -25 0 -21 Q4 -25 6 -23 Q16 -13 0 0"/>
          ))}
          <circle r="4" fill="#ffdf96"/>
        </g>
        <g id="moon-sprig">
          <path d="M0 0 Q4 -50 -12 -98" stroke="#a4a7cf" fill="none" strokeWidth="2"/>
          <path d="M0 -12 Q-25 -20 -28 -51 Q-4 -44 0 -12 M-3 -45 Q0 -65 20 -72 Q18 -54 -3 -45" fill="#787cac"/>
          <use href="#moon-flower" transform="translate(-12 -98) rotate(23)"/>
        </g>
      </defs>
      <g id="moon-flowers" transform="translate(0 198)">
        <use href="#moon-sprig" transform="translate(35 0) scale(1.45)"/>
        <use href="#moon-sprig" transform="translate(62 0) rotate(23) scale(.96)"/>
        <use href="#moon-sprig" transform="translate(83 0) rotate(53) scale(.85)"/>
        <use href="#moon-sprig" transform="translate(40 0) rotate(35) scale(.55)"/>
        <use href="#moon-sprig" transform="translate(126 0) rotate(29) scale(.65)"/>
      </g>
    </svg>
  )
}

export default function Sky({ step }: { step: number }) {
  return (
    <div aria-hidden="true" data-scene={step}
      className="story-sky pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
      <div className="sky-landscape"/>
      <div className="sky-haze"/>
      <div className="sky-dawn"/>
      <div className="sky-evening"/>
      <div className="sky-night">
        <div className="sky-moon"/>
        <NightGarden/>
        <svg className="night-garden night-garden-right" viewBox="0 0 280 190">
          <use href="#moon-flowers"/>
        </svg>
      </div>
      <div className="sky-petals">
        {petals.map((style, i) => <i key={i} style={style}/>)}
      </div>
      <div className="sky-lights">
        {lights.map((style, i) => <i key={i} style={style}/>)}
      </div>
    </div>
  )
}
