import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AVATARS } from '../../game/avatars'

export type GameSettings = { avatarCount: number; durationMin: number }

const COUNTS = [2, 3, 4, 5, 6]

const DURATIONS = [
  ...(import.meta.env.DEV ? [{ min: 1, title: 'Prova veloce', subtitle: 'solo in sviluppo' }] : []),
  { min: 5, title: 'Riscaldamento', subtitle: 'per scaldare i neuroni' },
  { min: 10, title: 'Seduta classica', subtitle: 'come un vero gruppo' },
  { min: 15, title: 'Maratona', subtitle: 'per memorie d\'acciaio' },
]

export default function Setup({ onStart }: { onStart: (settings: GameSettings) => void }) {
  const [count, setCount] = useState<number | null>(null)
  const [duration, setDuration] = useState<number | null>(null)
  const step = count === null ? 1 : 2

  return (
    <main className="screen ng ng-setup">
      <header className="page-header">
        {step === 1 ? (
          <Link to="/" className="back-btn" aria-label="Torna all'inizio">
            ‹
          </Link>
        ) : (
          <button type="button" className="back-btn" aria-label="Indietro" onClick={() => setCount(null)}>
            ‹
          </button>
        )}
        <h1>Nuova Partita</h1>
      </header>

      <p className="ng-setup__step">Passo {step} di 2</p>

      {step === 1 ? (
        <section className="ng-setup__section" key="count">
          <h2>Quante persone ci sono nel gruppo?</h2>
          <div className="ng-setup__counts">
            {COUNTS.map((n) => (
              <button key={n} type="button" className="ng-choice ng-count" onClick={() => setCount(n)}>
                <strong>{n}</strong>
                <span className="ng-count__dots">
                  {AVATARS.slice(0, n).map((a) => (
                    <i key={a.id} style={{ background: a.color }} />
                  ))}
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section className="ng-setup__section" key="duration">
          <h2>Quanto dura la seduta?</h2>
          <div className="ng-setup__durations">
            {DURATIONS.map((d) => (
              <button
                key={d.min}
                type="button"
                className={`ng-choice ng-duration ${duration === d.min ? 'ng-choice--on' : ''}`}
                aria-pressed={duration === d.min}
                onClick={() => setDuration(d.min)}
              >
                <strong>{d.min} min</strong>
                <span>
                  <b>{d.title}</b> · {d.subtitle}
                </span>
              </button>
            ))}
          </div>

          <p className="ng-setup__tip">
            👥 {count} persone · 🔊 Alza il volume e niente appunti!
          </p>

          <button
            type="button"
            className="btn btn-primary"
            disabled={duration === null}
            onClick={() => duration !== null && onStart({ avatarCount: count!, durationMin: duration })}
          >
            Inizia la partita
          </button>
        </section>
      )}
    </main>
  )
}
