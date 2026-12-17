import { Grip, Palm } from './GivingHand'
import { story } from './story'
import './bouquet.css'

// Orden de profundidad, desde las flores del fondo a las del primer plano.
const flowers = [
  [271, 104, 87, 'rose', -13],
  [148, 150, 69, 'cream', -31],
  [395, 142, 65, 'lilac', 27],
  [83, 244, 53, 'lilac', -38],
  [466, 223, 55, 'rose', 32],
  [316, 208, 70, 'cream', 16],
  [198, 244, 85, 'rose', -8],
  [389, 282, 58, 'lilac', 12],
  [283, 312, 43, 'cream', -20],
] as const

const petals = {
  rose: ['#86143d', '#e84e79', '#ff9cab', '#ffe0dd'],
  cream: ['#9e5a24', '#efb466', '#ffedbc', '#fffefa'],
  lilac: ['#512263', '#9964b2', '#ddbcf8', '#fff1ff'],
}

function Materials() {
  return (
    <defs>
      {Object.entries(petals).map(([name, [base, mid, light, tip]]) => (
        <radialGradient key={name} id={name} cx=".44" cy=".98" r="1.02">
          <stop stopColor={base}/>
          <stop offset=".36" stopColor={base}/>
          <stop offset=".65" stopColor={mid}/>
          <stop offset=".9" stopColor={light}/>
          <stop offset="1" stopColor={tip}/>
        </radialGradient>
      ))}
      <linearGradient id="fold">
        <stop stopColor="#650e40" stopOpacity=".35"/>
        <stop offset=".28" stopColor="white" stopOpacity=".22"/>
        <stop offset=".63" stopColor="white" stopOpacity="0"/>
        <stop offset="1" stopColor="#660b31" stopOpacity=".42"/>
      </linearGradient>
      <linearGradient id="daylight" x2=".38" y2="1">
        <stop stopColor="#fff6db" stopOpacity=".56"/>
        <stop offset=".52" stopColor="#fff5fb" stopOpacity="0"/>
        <stop offset="1" stopColor="#6d1533" stopOpacity=".27"/>
      </linearGradient>
      <radialGradient id="shade">
        <stop offset=".68" stopColor="#351332" stopOpacity=".65"/>
        <stop offset="1" stopColor="#351332" stopOpacity="0"/>
      </radialGradient>
      <linearGradient id="jade" x2=".83" y2=".34">
        <stop stopColor="#a6c78e"/>
        <stop offset=".48" stopColor="#568979"/>
        <stop offset=".52" stopColor="#326461"/>
        <stop offset="1" stopColor="#1c403f"/>
      </linearGradient>
      <linearGradient id="silk" x2=".25" y2="1">
        <stop stopColor="#8a1f4b"/>
        <stop offset=".24" stopColor="#f47b98"/>
        <stop offset=".39" stopColor="#ffd2d1"/>
        <stop offset=".54" stopColor="#e95a80"/>
        <stop offset=".78" stopColor="#911f47"/>
        <stop offset="1" stopColor="#ff92a5"/>
      </linearGradient>
      <path id="petal" d="M0 4 C-18 -12 -66 -53 -44 -85 Q-36 -99 -20 -96 C-4 -93 -2 -107 17 -98 C66 -89 43 -34 0 4Z"/>
      <g id="petal-detail">
        <use href="#petal" fill="url(#fold)"/>
        <path d="M-46 -77 Q-37 -101 -19 -94 C-3 -91 4 -106 22 -94 Q5 -100 -9 -89 C-25 -80 -32 -99 -46 -77Z" fill="#fff9ef" opacity=".58"/>
        <path d="M-34 -82 Q-31 -55 -10 -33 Q-32 -48 -34 -82 M3 -90 Q18 -73 5 -50 Q14 -73 3 -90" fill="#fff" opacity=".19"/>
      </g>
      <g id="pollen">
        {Array.from({ length: 19 }, (_, i) => (
          <ellipse key={i} transform={`rotate(${i * 137.5})`} cy={-4 * Math.sqrt(i)}
            rx="3" ry="4.2" fill={i % 3 ? '#ffce51' : '#fff4ae'}/>
        ))}
      </g>
      <g id="leaf">
        <path fill="url(#jade)" d="M0 0 C-27 -18 -23 -50 -5 -75 C12 -65 35 -30 0 0"/>
        <path d="M0 0 Q4 -32 -5 -72" stroke="#d8ecb4" opacity=".55" fill="none"/>
      </g>
      <g id="sprig">
        <path d="M0 0 Q-10 -51 0 -127 M-4 -40 L-37 -80 M-3 -72 L30 -109" fill="none" stroke="#8aaf83" strokeWidth="2"/>
        {[[0,-112],[-30,-77],[25,-99],[-5,-62]].map(([x,y]) => (
          <g key={x} transform={`translate(${x} ${y})`} fill="#fff3dd">
            <circle cy="-9" r="5"/><circle cx="6" cy="-15" r="4"/>
            <circle cx="-6" cy="-15" r="4"/><circle cy="-20" r="4"/>
            <circle cy="-14" r="2.5" fill="#ebb451"/>
          </g>
        ))}
      </g>
    </defs>
  )
}

type Kind = keyof typeof petals

function Blossom({ kind, delay }: { kind: Kind; delay: number }) {
  const layers = kind === 'lilac' ? [6, 5] : kind === 'cream' ? [9, 8, 7, 6, 5] : [8, 7, 6, 5]
  const shrink = kind === 'lilac' ? .71 : .76
  return (
    <g className="blossom" style={{ animationDelay: `${delay}ms` }}>
      <ellipse cy="10" rx="117" ry="112" fill="url(#shade)"/>
      {layers.map((count, layer) => (
        <g key={layer} transform={`rotate(${layer * 79}) scale(${shrink ** layer})`}>
          <g className="petal-layer" style={{ animationDelay: `${delay + layer * 95}ms` }}>
            {Array.from({ length: count }, (_, i) => (
              <g key={i} transform={`rotate(${i * 360 / count}) scale(${8 / count} ${.95 + .06 * Math.sin(i * 5 + layer)})`}>
                <use href="#petal" fill={`url(#${kind})`}/>
                <use href="#petal-detail"/>
              </g>
            ))}
          </g>
        </g>
      ))}
      <g className="flower-center" style={{ animationDelay: `${delay + 380}ms` }}>
        <circle r="18" fill={petals[kind][0]}/>
        <use href="#pollen"/>
      </g>
      <circle r="95" fill="url(#daylight)"/>
    </g>
  )
}

function Greenery() {
  return (
    <g>
      {flowers.map(([x,y], i) => (
        <path key={x} d={`M${x} ${y} Q${x} 296 ${276 + i} 404 L${351 - x / 4} ${473 + i % 3 * 7}`}
          stroke={i % 2 ? '#51826a' : '#85a872'} strokeWidth="8" fill="none" strokeLinecap="round"/>
      ))}
      {[1, -1].map(side => (
        <g key={side} transform={`translate(280 0) scale(${side} 1)`}>
          <path d="M0 404 Q-155 343 -222 195 Q-246 143 -171 112 Q-105 51 0 80" fill="url(#jade)"/>
          {[18,32,48,64].map(angle => (
            <use key={angle} href="#leaf" transform={`translate(0 397) rotate(${angle}) scale(1.15 2.3)`}/>
          ))}
          <g className="leaf-fan" style={{ animationDelay: side === 1 ? '.7s' : '.9s' }}>
            {[[70,115,26],[135,139,17],[165,156,52],[203,214,26],[203,217,65],
              [192,265,95],[155,289,112],[110,312,136],[72,324,108],[44,336,149]].map(([x,y,angle]) => (
              <use key={y} href="#leaf" transform={`translate(${x} ${y}) rotate(${angle})`}/>
            ))}
            <use href="#sprig" transform="translate(90 185) rotate(16)"/>
            <use href="#sprig" transform="translate(142 235) rotate(46)"/>
            <use href="#sprig" transform="translate(94 343) rotate(78) scale(.8)"/>
          </g>
        </g>
      ))}
    </g>
  )
}

function Ribbon() {
  return (
    <g transform="translate(280 401)" fill="url(#silk)">
      {[1, -1].map(side => (
        <g key={side} transform={`scale(${side} 1) rotate(${side * 4})`}>
          <path className="ribbon-tail" d="M-7 1 C35 15 25 64 119 84 L83 89 78 111 Q17 72 -7 1" stroke="#ffc9cc" strokeWidth=".8"/>
          <g className="ribbon-loop">
            <path d="M0 0 C77 -74 131 -45 106 10 Q90 38 0 7Z" stroke="#ffb8c0"/>
            <path d="M11 6 Q126 -35 101 13 Q83 32 11 6" fill="#74183e"/>
            <path d="M11 6 Q108 -13 101 13 Q75 28 11 6"/>
            <path d="M8 0 Q72 -42 102 -39 Q70 -37 8 0" fill="#ffe4df"/>
          </g>
        </g>
      ))}
      <rect x="-17" y="-17" width="34" height="37" rx="12" transform="rotate(-9)" stroke="#ffc8c6"/>
    </g>
  )
}

export default function Bouquet() {
  return (
    <svg role="img" aria-label={story.bouquetAlt}
      viewBox="0 0 560 530" className="bouquet pointer-events-none aspect-[56/53] w-[min(87vw,37dvh,412px)] max-w-full shrink-0 overflow-visible">
      <Materials/>
      <Palm/>
      <g className="bouquet-stems drop-shadow-xl">
        <g className="bouquet-growth">
          <Greenery/>
          {flowers.map(([x,y,radius,kind,angle], i) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(${radius / 100} ${radius / 108})`}>
              <Blossom kind={kind} delay={1050 + i * 145}/>
            </g>
          ))}
        </g>
        <Ribbon/>
      </g>
      <Grip/>
      <g transform="translate(440 242)">
        <use className="loose-petal" href="#petal" fill="url(#rose)"/>
      </g>
      <g transform="translate(108 158) scale(-1 1)">
        <use className="loose-petal" style={{ animationDelay: '4.25s' }} href="#petal" fill="url(#cream)"/>
      </g>
    </svg>
  )
}
