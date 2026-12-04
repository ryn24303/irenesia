export type AvatarRef = {
  name: string
  color: string
}

export type GameErrorKind = 'missed' | 'wrong-content' | 'wrong-avatar' | 'wrong-order' | 'invented'

export type GameError = {
  kind: GameErrorKind
  /** Posizione (1-based) del turno reale nella conversazione, se l'errore riguarda un turno esistente */
  turn?: number
  /** Chi ha parlato davvero */
  avatar?: AvatarRef
  /** Avatar indicato da Irene, se diverso */
  givenAvatar?: AvatarRef
  /** Cosa è stato detto davvero */
  said?: string
  /** Cosa ha scritto Irene */
  written?: string
  /** Posizione (1-based) in cui Irene ha messo il turno */
  writtenPosition?: number
}

export type GameRecord = {
  id: string
  /** Data e ora ISO di fine partita */
  playedAt: string
  durationMin: number
  avatarCount: number
  turnsTotal: number
  /** Punteggio finale da 1 a 10 (può avere un decimale) */
  score: number
  errors: GameError[]
  /** Conversazione completa della partita */
  transcript?: { avatar: AvatarRef; text: string }[]
}
