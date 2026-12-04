import type { AvatarRef, GameError, GameRecord } from './types'

// Dati finti usati solo in sviluppo, finché non esistono partite vere
const A: Record<string, AvatarRef> = {
  luna: { name: 'Luna', color: '#ff8a65' },
  bruno: { name: 'Bruno', color: '#4db6ac' },
  viola: { name: 'Viola', color: '#9575cd' },
  teo: { name: 'Teo', color: '#ffd54f' },
  marta: { name: 'Marta', color: '#64b5f6' },
}

const ERROR_POOL: GameError[] = [
  { kind: 'missed', turn: 3, avatar: A.luna, said: 'Ieri sera non riuscivo a dormire, continuavo a pensare al lavoro.' },
  {
    kind: 'wrong-avatar',
    turn: 5,
    avatar: A.bruno,
    givenAvatar: A.viola,
    said: 'Anche a me capita di sentirmi solo la domenica.',
    written: 'Si sente solo la domenica.',
  },
  {
    kind: 'wrong-content',
    turn: 2,
    avatar: A.viola,
    said: 'Mia sorella mi ha chiamato dopo tre mesi di silenzio.',
    written: 'Sua sorella la chiama spesso.',
  },
  { kind: 'wrong-order', turn: 4, avatar: A.teo, said: 'Io invece ho ricominciato a correre al parco.', writtenPosition: 7 },
  { kind: 'invented', written: 'Qualcuno ha parlato del suo cane.', writtenPosition: 6 },
  { kind: 'missed', turn: 8, avatar: A.marta, said: 'Non so se tornerò la prossima settimana.' },
  {
    kind: 'wrong-avatar',
    turn: 9,
    avatar: A.teo,
    givenAvatar: A.luna,
    said: 'Il medico mi ha cambiato la terapia.',
    written: 'Le hanno cambiato la terapia.',
  },
  {
    kind: 'wrong-content',
    turn: 11,
    avatar: A.bruno,
    said: 'Ho litigato con il mio capo per un turno di notte.',
    written: 'Ha litigato con un collega.',
  },
]

const SCORES = [3.4, 4.5, 4, 5.6, 5.1, 6.3, 7, 6.4, 7.8, 8.5, 7.6, 9, 10]

export const DEMO_GAMES: GameRecord[] = SCORES.map((score, i) => {
  const errorCount = Math.max(0, Math.round((10 - score) * 1.2))
  const date = new Date(2026, 9, 6 + i * 2, 18 + (i % 3), (i * 17) % 60)
  return {
    id: `demo-${i + 1}`,
    playedAt: date.toISOString(),
    durationMin: ([5, 10, 15] as const)[i % 3],
    avatarCount: 3 + (i % 3),
    turnsTotal: 10 + i,
    score,
    errors: Array.from({ length: errorCount }, (_, k) => ERROR_POOL[(i + k) % ERROR_POOL.length]),
  }
})
