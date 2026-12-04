import './DinoBackground.css'

type Kind = 'rex' | 'brachio' | 'stego' | 'cat'

function Dino({ kind }: { kind: Kind }) {
  switch (kind) {
    case 'rex':
      return (
        <svg viewBox="0 0 100 100">
          <path d="M40 31 Q41 13 61 12 L81 14 Q91 16 88 26 L86 33 L69 34 Q66 41 68 48 Q73 61 66 72 L69 88 L60 89 L58 77 L46 78 L47 88 L38 89 L38 76 Q21 72 7 81 Q17 64 31 58 Q36 44 40 31 Z" />
          <path className="dino__line" d="M68 34 l3 -3 l3 3 l3 -3 l3 3 l3 -3" />
          <path className="dino__line" d="M67 50 l8 1 M66 56 l7 2" />
          <circle className="dino__eye" cx="72" cy="21" r="2.6" />
        </svg>
      )
    case 'brachio':
      return (
        <svg viewBox="0 0 120 80">
          <path d="M21 55 Q23 35 50 34 Q72 34 80 45 Q86 30 88 15 Q90 7 97 8 Q105 9 103 17 Q99 21 94 20 Q93 35 90 50 Q88 58 78 61 L79 71 L72 72 L71 62 L43 62 L42 72 L35 71 L34 61 Q20 62 5 55 Q15 58 21 55 Z" />
          <path className="dino__line" d="M40 40 q4 -4 8 0 M55 38 q4 -4 8 0" />
          <circle className="dino__eye" cx="97" cy="13" r="2.2" />
        </svg>
      )
    case 'stego':
      return (
        <svg viewBox="0 0 120 80">
          <path d="M41 44 L45 30 L51 38 L57 25 L64 35 L72 25 L76 38 L84 31 L86 44" />
          <path d="M9 60 Q30 58 40 45 Q60 28 85 42 Q95 48 100 50 Q110 47 112 54 Q113 61 104 61 L90 61 L91 72 L84 73 L83 63 L52 63 L52 72 L45 73 L44 63 Q28 67 9 60 Z" />
          <circle className="dino__eye" cx="106" cy="53" r="2" />
        </svg>
      )
    case 'cat':
      return (
        <svg viewBox="0 0 80 100">
          <path className="dino__line" d="M55 90 Q73 86 68 70" />
          <path d="M25 93 Q20 72 30 63 L50 63 Q60 72 55 93 Z" />
          <path d="M22 52 L20 29 L32 38 Q40 35 48 38 L60 29 L58 52 Q58 67 40 67 Q22 67 22 52 Z" />
          <circle className="dino__eye" cx="33" cy="50" r="2.2" />
          <circle className="dino__eye" cx="47" cy="50" r="2.2" />
          <path className="dino__line" d="M37 56 q3 3 6 0 M22 56 l-10 -2 M22 60 l-10 2 M58 56 l10 -2 M58 60 l10 2" />
          {/* cappellino di compleanno */}
          <path d="M32 37 L44 9 L53 35 Q42 32 32 37 Z" />
          <path className="dino__line" d="M37 26 l11 -2 M40 18 l7 -1" />
          <circle className="dino__eye" cx="44" cy="8" r="3.4" />
        </svg>
      )
  }
}

// top/left in %, size in px, rotate in gradi, flip = guarda a sinistra
const DINOS: { kind: Kind; top: number; left: number; size: number; rotate: number; flip?: boolean }[] = [
  { kind: 'rex', top: 4, left: 4, size: 58, rotate: -10 },
  { kind: 'brachio', top: 7, left: 76, size: 76, rotate: 6, flip: true },
  { kind: 'stego', top: 27, left: -4, size: 70, rotate: 8 },
  { kind: 'rex', top: 33, left: 84, size: 52, rotate: 12, flip: true },
  { kind: 'brachio', top: 52, left: 2, size: 64, rotate: -6 },
  { kind: 'stego', top: 58, left: 80, size: 66, rotate: -8, flip: true },
  { kind: 'rex', top: 76, left: 8, size: 50, rotate: 6 },
  { kind: 'brachio', top: 82, left: 70, size: 72, rotate: -4, flip: true },
  { kind: 'stego', top: 92, left: 34, size: 56, rotate: 4 },
  { kind: 'cat', top: 14, left: 18, size: 40, rotate: 10 },
  { kind: 'cat', top: 20, left: 87, size: 44, rotate: -8 },
  { kind: 'cat', top: 40, left: 1, size: 46, rotate: -6 },
  { kind: 'cat', top: 45, left: 88, size: 42, rotate: 9 },
  { kind: 'cat', top: 66, left: 1, size: 44, rotate: 7 },
  { kind: 'cat', top: 70, left: 87, size: 46, rotate: -10 },
  // zona centrale, sparpagliati a mano
  { kind: 'cat', top: 2, left: 58, size: 36, rotate: -8 },
  { kind: 'stego', top: 21, left: 47, size: 52, rotate: 6, flip: true },
  { kind: 'rex', top: 30, left: 24, size: 44, rotate: -9 },
  { kind: 'cat', top: 36, left: 63, size: 38, rotate: 11, flip: true },
  { kind: 'brachio', top: 55, left: 26, size: 56, rotate: 5 },
  { kind: 'cat', top: 63, left: 56, size: 36, rotate: -6 },
]

/** Dinosauri e gattini stilizzati "disegnati da un bambino", solo decorativi sullo sfondo. */
export default function DinoBackground() {
  return (
    <div className="dino-bg" aria-hidden="true">
      {DINOS.map((d, i) => (
        <div
          key={i}
          className="dino"
          style={{
            top: `${d.top}%`,
            left: `${d.left}%`,
            width: d.size,
            transform: `rotate(${d.rotate}deg) scaleX(${d.flip ? -1 : 1})`,
          }}
        >
          <Dino kind={d.kind} />
        </div>
      ))}
    </div>
  )
}
