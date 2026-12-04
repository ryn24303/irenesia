import type { GameError } from '../data/types'
import { toRef, type Avatar } from './avatars'
import type { Turn } from './conversation'
import { stemsMatch, textStems } from './text'

/** Una riga della ricostruzione di Irene. */
export type RecallEntry = {
  avatarId: string | null
  text: string
}

const WEIGHT_CONTENT = 0.6
const WEIGHT_AVATAR = 0.25
const WEIGHT_ORDER = 0.15
/** Quanto pesa ogni turno inventato rispetto a un turno vero */
const INVENTED_PENALTY = 0.5
/** Sotto questa quota di concetti ricordati il contenuto è "impreciso" */
const CONTENT_OK = 0.75

/** Quota (0–1) dei concetti del turno presenti nel testo scritto. */
export function contentScore(turn: Turn, writtenStems: string[]): number {
  if (!turn.concepts.length) return 0
  const hits = turn.concepts.filter((c) => {
    const found = c.stems.filter((s) => writtenStems.some((w) => stemsMatch(s, w))).length
    return found >= Math.ceil(c.stems.length / 2)
  }).length
  return hits / turn.concepts.length
}

/** Indici (nella sequenza) che formano la sottosequenza crescente più lunga: sono i turni "in ordine". */
function longestIncreasing(seq: number[]): Set<number> {
  const len = seq.map(() => 1)
  const prev = seq.map(() => -1)
  for (let i = 0; i < seq.length; i++) {
    for (let j = 0; j < i; j++) {
      if (seq[j] < seq[i] && len[j] + 1 > len[i]) {
        len[i] = len[j] + 1
        prev[i] = j
      }
    }
  }
  const result = new Set<number>()
  let k = len.indexOf(Math.max(0, ...len))
  while (k >= 0) {
    result.add(k)
    k = prev[k]
  }
  return result
}

type Match = { turn: number; entry: number; content: number; sameAvatar: boolean; key: number }

export function evaluate(turns: Turn[], rawEntries: RecallEntry[], avatars: Avatar[]) {
  const entries = rawEntries.filter((e) => e.text.trim() || e.avatarId)
  const byId = new Map(avatars.map((a) => [a.id, a]))
  const stems = entries.map((e) => textStems(e.text))
  const n = turns.length
  const m = entries.length

  // 1. Possibili abbinamenti turno vero ↔ riga scritta (almeno un concetto in comune)
  const candidates: Match[] = []
  turns.forEach((turn, i) => {
    entries.forEach((entry, j) => {
      const content = contentScore(turn, stems[j])
      if (content === 0) return
      const sameAvatar = entry.avatarId === turn.avatar.id
      const posGap = Math.abs((i + 0.5) / n - (j + 0.5) / m)
      candidates.push({ turn: i, entry: j, content, sameAvatar, key: content + (sameAvatar ? 0.3 : 0) - 0.3 * posGap })
    })
  })

  // 2. Abbinamento "goloso": prima le coppie più somiglianti
  candidates.sort((a, b) => b.key - a.key)
  const byTurn = new Map<number, Match>()
  const usedEntries = new Set<number>()
  for (const c of candidates) {
    if (byTurn.has(c.turn) || usedEntries.has(c.entry)) continue
    byTurn.set(c.turn, c)
    usedEntries.add(c.entry)
  }

  // 3. Ordine: i turni abbinati che non stanno nella sequenza crescente più lunga sono fuori posto
  const matched = [...byTurn.values()].sort((a, b) => a.turn - b.turn)
  const inOrderIdx = longestIncreasing(matched.map((c) => c.entry))
  const inOrder = new Set(matched.filter((_, k) => inOrderIdx.has(k)))

  // 4. Punteggio ed errori
  const errors: GameError[] = []
  let total = 0
  turns.forEach((turn, i) => {
    const said = turn.sentences.join(' ')
    const avatar = toRef(turn.avatar)
    const match = byTurn.get(i)
    if (!match) {
      errors.push({ kind: 'missed', turn: i + 1, avatar, said })
      return
    }
    const entry = entries[match.entry]
    const written = entry.text.trim()
    const orderOk = inOrder.has(match)
    total += WEIGHT_CONTENT * match.content + (match.sameAvatar ? WEIGHT_AVATAR : 0) + (orderOk ? WEIGHT_ORDER : 0)

    if (!match.sameAvatar) {
      const given = entry.avatarId ? byId.get(entry.avatarId) : undefined
      errors.push({ kind: 'wrong-avatar', turn: i + 1, avatar, givenAvatar: given && toRef(given), said, written })
    }
    if (match.content < CONTENT_OK) errors.push({ kind: 'wrong-content', turn: i + 1, avatar, said, written })
    if (!orderOk) errors.push({ kind: 'wrong-order', turn: i + 1, avatar, said, writtenPosition: match.entry + 1 })
  })

  entries.forEach((entry, j) => {
    if (usedEntries.has(j)) return
    const given = entry.avatarId ? byId.get(entry.avatarId) : undefined
    errors.push({
      kind: 'invented',
      givenAvatar: given && toRef(given),
      written: entry.text.trim() || '(nessun testo)',
      writtenPosition: j + 1,
    })
  })

  const invented = m - usedEntries.size
  const raw = n ? Math.max(0, total / n - (INVENTED_PENALTY * invented) / n) : 0
  const score = Math.round((1 + 9 * Math.min(1, raw)) * 10) / 10

  return { score, errors }
}
