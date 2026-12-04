import { useState } from 'react'
import { Link } from 'react-router-dom'
import GameDetailsDialog from '../../components/GameDetailsDialog'
import { formatScore, scoreColor } from '../../data/format'
import type { GameRecord } from '../../data/types'

type Props = {
  game: GameRecord
  gameNumber: number
  onReplay: () => void
}

function verdict(score: number) {
  if (score >= 9) return "Memoria d'elefante! 🐘"
  if (score >= 7) return 'Brava! Quasi tutto 🎉'
  if (score >= 5) return 'Niente male 🙂'
  if (score >= 3) return 'Irenesia colpisce ancora 🙈'
  return 'Ehm... chi eri tu? 🐟'
}

export default function Result({ game, gameNumber, onReplay }: Props) {
  const [showDetails, setShowDetails] = useState(false)
  const remembered = game.turnsTotal - game.errors.filter((e) => e.kind === 'missed').length

  return (
    <main className="screen ng ng-result">
      <p className="ng-result__label">Partita {gameNumber} conclusa</p>
      <div className="ng-result__score" style={{ background: scoreColor(game.score) }}>
        <strong>{formatScore(game.score)}</strong>
        <span>su 10</span>
      </div>
      <h1>{verdict(game.score)}</h1>

      <ul className="ng-result__facts">
        <li>
          <strong>
            {remembered}/{game.turnsTotal}
          </strong>
          <span>interventi ricordati</span>
        </li>
        <li>
          <strong>{game.errors.length}</strong>
          <span>{game.errors.length === 1 ? 'errore' : 'errori'}</span>
        </li>
      </ul>

      <div className="ng-result__actions">
        <button type="button" className="btn btn-secondary" onClick={() => setShowDetails(true)}>
          {game.errors.length ? 'Vedi gli errori' : 'Vedi i dettagli'}
        </button>
        <button type="button" className="btn btn-primary" onClick={onReplay}>
          Gioca ancora
        </button>
        <Link to="/" className="ng-result__home">
          Torna all'inizio
        </Link>
      </div>

      <GameDetailsDialog game={showDetails ? game : null} gameNumber={gameNumber} onClose={() => setShowDetails(false)} />
    </main>
  )
}
