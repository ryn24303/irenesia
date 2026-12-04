import { useEffect, useRef } from 'react'
import type { GameRecord } from '../data/types'
import { formatScore, scoreColor } from '../data/format'
import './ScoreChart.css'

const STEP = 56
const PAD_X = 32
const HEIGHT = 280
const PAD_TOP = 44
const PAD_BOTTOM = 34
const PLOT_H = HEIGHT - PAD_TOP - PAD_BOTTOM
const LEVELS = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]

const y = (score: number) => PAD_TOP + ((10 - score) / 9) * PLOT_H
const x = (index: number) => PAD_X + index * STEP

type Props = {
  games: GameRecord[]
  onSelect: (game: GameRecord) => void
}

/** Ascisse: partite in ordine. Ordinate: punteggio 1–10. Ogni partita è un'icona cliccabile. */
export default function ScoreChart({ games, onSelect }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const width = x(games.length - 1) + PAD_X
  const best = Math.max(...games.map((g) => g.score))
  const bestIndex = games.findLastIndex((g) => g.score === best)

  // Parte mostrando le partite più recenti
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollLeft = el.scrollWidth
  }, [games.length])

  return (
    <div className="chart" style={{ height: HEIGHT }}>
      <div className="chart__y-axis">
        {LEVELS.map((s) => (
          <span key={s} style={{ top: y(s) }}>
            {s}
          </span>
        ))}
      </div>

      <div className="chart__scroll" ref={scrollRef}>
        <div className="chart__plot" style={{ width }}>
          <svg className="chart__grid" width="100%" height={HEIGHT}>
            {LEVELS.map((s) => (
              <line key={s} x1="0" x2="100%" y1={y(s)} y2={y(s)} className={s === 1 ? 'chart__baseline' : ''} />
            ))}
            <polyline className="chart__trend" points={games.map((g, i) => `${x(i)},${y(g.score)}`).join(' ')} />
          </svg>

          {games.map((g, i) => (
            <button
              key={g.id}
              type="button"
              className="chart__point"
              style={{ left: x(i), top: y(g.score), background: scoreColor(g.score) }}
              onClick={() => onSelect(g)}
              aria-label={`Partita ${i + 1}, punteggio ${formatScore(g.score)}`}
            >
              {formatScore(g.score)}
              {i === bestIndex && <span className="chart__crown">👑</span>}
            </button>
          ))}

          {games.map((g, i) => (
            <span key={g.id} className="chart__x-label" style={{ left: x(i), top: HEIGHT - PAD_BOTTOM + 14 }}>
              {i + 1}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
