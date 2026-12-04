import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AVATARS, toRef, type Avatar } from '../../game/avatars'
import type { Turn } from '../../game/conversation'
import { evaluate, type RecallEntry } from '../../game/scoring'
import { unlockSpeech } from '../../game/speech'
import { loadGames, saveGame } from '../../data/storage'
import type { GameRecord } from '../../data/types'
import Setup, { type GameSettings } from './Setup'
import Playing from './Playing'
import Recall from './Recall'
import Result from './Result'
import './NewGame.css'

type Phase =
  | { name: 'setup' }
  | { name: 'playing'; avatars: Avatar[]; durationMin: number }
  | { name: 'recall'; avatars: Avatar[]; durationMin: number; turns: Turn[] }
  | { name: 'result'; game: GameRecord; gameNumber: number }

function pickParticipants(count: number): Avatar[] {
  const pool = [...AVATARS]
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, count)
}

export default function NewGame() {
  const navigate = useNavigate()
  const [phase, setPhaseState] = useState<Phase>({ name: 'setup' })
  const quit = () => navigate('/')

  const setPhase = (next: Phase) => {
    setPhaseState(next)
    window.scrollTo(0, 0)
  }

  const start = ({ avatarCount, durationMin }: GameSettings) => {
    unlockSpeech()
    setPhase({ name: 'playing', avatars: pickParticipants(avatarCount), durationMin })
  }

  switch (phase.name) {
    case 'setup':
      return <Setup onStart={start} />

    case 'playing':
      return (
        <Playing
          avatars={phase.avatars}
          durationMin={phase.durationMin}
          onFinish={(turns) => setPhase({ ...phase, name: 'recall', turns })}
          onQuit={quit}
        />
      )

    case 'recall': {
      const submit = (entries: RecallEntry[]) => {
        const { score, errors } = evaluate(phase.turns, entries, phase.avatars)
        const game: GameRecord = {
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          playedAt: new Date().toISOString(),
          durationMin: phase.durationMin,
          avatarCount: phase.avatars.length,
          turnsTotal: phase.turns.length,
          score,
          errors,
          transcript: phase.turns.map((t) => ({ avatar: toRef(t.avatar), text: t.sentences.join(' ') })),
        }
        saveGame(game)
        setPhase({ name: 'result', game, gameNumber: loadGames().length })
      }
      return <Recall avatars={phase.avatars} onSubmit={submit} onQuit={quit} />
    }

    case 'result':
      return <Result game={phase.game} gameNumber={phase.gameNumber} onReplay={() => setPhase({ name: 'setup' })} />
  }
}
