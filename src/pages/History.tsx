import { useState } from 'react'
import { Link } from 'react-router-dom'
import GameDetailsDialog from '../components/GameDetailsDialog'
import ScoreChart from '../components/ScoreChart'
import { DEMO_GAMES } from '../data/demoGames'
import { formatScore } from '../data/format'
import { loadGames } from '../data/storage'
import type { GameRecord } from '../data/types'
import './History.css'

export default function History() {
  const [saved] = useState(loadGames)
  // In sviluppo, senza partite salvate, mostriamo dati finti per vedere il grafico
  const isDemo = saved.length === 0 && import.meta.env.DEV
  const games = isDemo ? DEMO_GAMES : saved
  const [selected, setSelected] = useState<GameRecord | null>(null)

  const average = games.reduce((sum, g) => sum + g.score, 0) / (games.length || 1)
  const best = Math.max(0, ...games.map((g) => g.score))

  return (
    <main className="screen history">
      <header className="history__header">
        <Link className="back-btn" to="/" aria-label="Torna all'inizio">
          ‹
        </Link>
        <h1>Storico Partite</h1>
      </header>

      {games.length === 0 ? (
        <section className="history__empty">
          <p className="history__empty-emoji">🦕</p>
          <p>
            Ancora nessuna partita...
            <br />
            <em>o te ne sei già dimenticata? 😜</em>
          </p>
          <Link className="btn btn-primary" to="/nuova-partita">
            Nuova Partita
          </Link>
        </section>
      ) : (
        <>
          {isDemo && <p className="history__demo">Dati di esempio (solo in sviluppo)</p>}

          <section className="history__stats">
            <div>
              <strong>{games.length}</strong>
              <span>partite</span>
            </div>
            <div>
              <strong>{formatScore(Math.round(average * 10) / 10)}</strong>
              <span>media</span>
            </div>
            <div>
              <strong>{formatScore(best)}</strong>
              <span>record</span>
            </div>
          </section>

          <section className="history__card">
            <ScoreChart games={games} onSelect={setSelected} />
            <p className="history__hint">Tocca una partita per vedere gli errori</p>
          </section>
        </>
      )}

      <GameDetailsDialog
        game={selected}
        gameNumber={selected ? games.indexOf(selected) + 1 : 0}
        onClose={() => setSelected(null)}
      />
    </main>
  )
}
