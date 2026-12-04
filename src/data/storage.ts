import type { GameRecord } from './types'

const STORAGE_KEY = 'irenesia.games.v1'

/** Partite salvate sul dispositivo, dalla più vecchia alla più recente. */
export function loadGames(): GameRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const games = raw ? (JSON.parse(raw) as GameRecord[]) : []
    return games.sort((a, b) => a.playedAt.localeCompare(b.playedAt))
  } catch {
    return []
  }
}

export function saveGame(game: GameRecord) {
  const games = loadGames().filter((g) => g.id !== game.id)
  games.push(game)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(games))
}
