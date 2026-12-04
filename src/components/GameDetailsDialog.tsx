import { useEffect, useRef } from 'react'
import type { AvatarRef, GameError, GameErrorKind, GameRecord } from '../data/types'
import { formatDate, formatScore, scoreColor } from '../data/format'
import './GameDetailsDialog.css'

const KIND_INFO: Record<GameErrorKind, { label: string; emoji: string }> = {
  missed: { label: 'Turno dimenticato', emoji: '🙈' },
  'wrong-content': { label: 'Contenuto impreciso', emoji: '✏️' },
  'wrong-avatar': { label: 'Avatar sbagliato', emoji: '🎭' },
  'wrong-order': { label: 'Ordine sbagliato', emoji: '🔀' },
  invented: { label: 'Turno inventato', emoji: '🦄' },
}

function Avatar({ avatar }: { avatar: AvatarRef }) {
  return (
    <span className="err__avatar">
      <i style={{ background: avatar.color }} />
      {avatar.name}
    </span>
  )
}

function ErrorItem({ error }: { error: GameError }) {
  const info = KIND_INFO[error.kind]
  return (
    <li className={`err err--${error.kind}`}>
      <div className="err__head">
        <span className="err__kind">
          {info.emoji} {info.label}
        </span>
        {error.turn !== undefined && <span className="err__turn">turno {error.turn}</span>}
      </div>

      {error.kind === 'wrong-avatar' && error.avatar && (
        <p className="err__line">
          L'ha detto <Avatar avatar={error.avatar} />
          {error.givenAvatar ? (
            <>
              , non <Avatar avatar={error.givenAvatar} />
            </>
          ) : (
            ', ma non hai indicato chi'
          )}
        </p>
      )}
      {error.kind === 'wrong-order' && error.writtenPosition !== undefined && (
        <p className="err__line">
          Era il {error.turn}° turno, ma l'hai messo al {error.writtenPosition}° posto
        </p>
      )}
      {error.kind === 'invented' && error.givenAvatar && (
        <p className="err__line">
          Secondo te l'ha detto <Avatar avatar={error.givenAvatar} />
        </p>
      )}

      {error.said && (
        <blockquote className="err__quote">
          {error.avatar && error.kind !== 'wrong-avatar' && <Avatar avatar={error.avatar} />}
          <span>«{error.said}»</span>
        </blockquote>
      )}
      {error.written && (
        <p className="err__written">
          <strong>Hai scritto:</strong> «{error.written}»
        </p>
      )}
      {error.kind === 'invented' && <p className="err__line">…ma nessuno l'ha mai detto 🤭</p>}
    </li>
  )
}

type Props = {
  game: GameRecord | null
  gameNumber: number
  onClose: () => void
}

export default function GameDetailsDialog({ game, gameNumber, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (game && !dialog.open) dialog.showModal()
    if (!game && dialog.open) dialog.close()
  }, [game])

  return (
    <dialog
      ref={ref}
      className="details"
      onClose={onClose}
      onClick={(e) => {
        // tocco sullo sfondo scuro = chiudi
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {game && (
        <div className="details__body">
          <header className="details__header">
            <div className="details__score" style={{ background: scoreColor(game.score) }}>
              {formatScore(game.score)}
            </div>
            <div>
              <h2>Partita {gameNumber}</h2>
              <p>{formatDate(game.playedAt)}</p>
            </div>
            <button type="button" className="details__close" onClick={onClose} aria-label="Chiudi">
              ✕
            </button>
          </header>

          <ul className="details__facts">
            <li>⏱️ {game.durationMin} min</li>
            <li>👥 {game.avatarCount} avatar</li>
            <li>💬 {game.turnsTotal} turni</li>
          </ul>

          <h3>
            {game.errors.length === 0
              ? 'Nessun errore!'
              : `${game.errors.length} ${game.errors.length === 1 ? 'errore' : 'errori'}`}
          </h3>

          {game.errors.length === 0 ? (
            <p className="details__perfect">Memoria d'elefante 🐘✨</p>
          ) : (
            <ul className="details__errors">
              {game.errors.map((err, i) => (
                <ErrorItem key={i} error={err} />
              ))}
            </ul>
          )}

          {game.transcript && (
            <details className="details__transcript">
              <summary>💬 Rivedi la conversazione</summary>
              <ol>
                {game.transcript.map((t, i) => (
                  <li key={i}>
                    <Avatar avatar={t.avatar} />
                    <span>{t.text}</span>
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>
      )}
    </dialog>
  )
}
