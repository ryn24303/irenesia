import type { Avatar, Template } from './avatars'
import { keywordStems } from './text'

export type Concept = {
  label: string
  stems: string[]
}

export type Turn = {
  avatar: Avatar
  sentences: string[]
  concepts: Concept[]
}

// Aperture usate quando un avatar risponde a chi ha parlato prima: allenano anche il "chi l'ha detto"
const REPLY_OPENERS = [
  'Mi collego a quello che diceva {prev}.',
  'Io, a differenza di {prev}, la vedo diversamente.',
  'Ascoltando {prev} mi è venuta in mente una cosa.',
  'Volevo rispondere a {prev}.',
]

type Rand = () => number

const pick = <T,>(items: T[], rand: Rand) => items[Math.floor(rand() * items.length)]

function shuffle<T>(items: T[], rand: Rand): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function fillTemplate(template: Template, rand: Rand) {
  const concepts: Concept[] = []
  const addConcept = (label: string) => concepts.push({ label, stems: keywordStems(label) })

  const text = template.text
    .replace(/\{(\w+)\}/g, (_, slot: string) => {
      const value = pick(template.slots?.[slot] ?? [''], rand)
      addConcept(value)
      return value
    })
    .replace(/\*([^*]+)\*/g, (_, word: string) => {
      addConcept(word)
      return word
    })

  return { text, concepts }
}

/** Crea una conversazione "infinita": ogni chiamata a next() produce il turno successivo. */
export function createConversation(avatars: Avatar[], rand: Rand = Math.random) {
  const remaining = new Map<string, Template[]>()
  let previous: Avatar | null = null

  function nextTemplate(avatar: Avatar) {
    let pool = remaining.get(avatar.id)
    if (!pool?.length) {
      pool = shuffle(avatar.templates, rand)
      remaining.set(avatar.id, pool)
    }
    return pool.pop()!
  }

  function next(): Turn {
    // mai lo stesso avatar due volte di fila; qualcuno potrebbe anche non parlare mai
    const candidates = avatars.filter((a) => a !== previous)
    const avatar = pick(candidates.length ? candidates : avatars, rand)

    const r = rand()
    const count = r < 0.3 ? 1 : r < 0.75 ? 2 : 3
    const sentences: string[] = []
    const concepts: Concept[] = []
    for (let i = 0; i < count; i++) {
      const filled = fillTemplate(nextTemplate(avatar), rand)
      sentences.push(filled.text)
      concepts.push(...filled.concepts)
    }

    if (previous && rand() < 0.35) {
      sentences[0] = `${pick(REPLY_OPENERS, rand).replace('{prev}', previous.name)} ${sentences[0]}`
    }

    previous = avatar
    return { avatar, sentences, concepts }
  }

  return { next }
}
