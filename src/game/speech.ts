import type { Avatar } from './avatars'

const synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null

export const speechSupported = synth !== null

export type VoiceProfile = {
  voice: SpeechSynthesisVoice | null
  pitch: number
  rate: number
}

let voicesPromise: Promise<SpeechSynthesisVoice[]> | null = null

/** Voci italiane disponibili sul dispositivo (su iOS e Chrome arrivano in modo asincrono). */
export function loadItalianVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!synth) return Promise.resolve([])
  voicesPromise ??= new Promise((resolve) => {
    const italian = () => synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith('it'))
    if (italian().length) return resolve(italian())
    const done = () => resolve(italian())
    synth.addEventListener('voiceschanged', done, { once: true })
    setTimeout(done, 2000)
  })
  return voicesPromise
}

const MALE = /luca|cosimo|diego|giorgio|benigno|giuseppe|gianni|marcello|rinaldo|roberto|male|uomo/i
const FEMALE = /alice|federica|paola|elsa|isabella|emma|carla|bianca|fiamma|irma|palmira|pierina|female|donna|google/i

/** Assegna a ogni avatar una voce (possibilmente diversa e del genere giusto) più tono e velocità propri. */
export function assignVoices(avatars: Avatar[], voices: SpeechSynthesisVoice[]): Map<string, VoiceProfile> {
  const males = voices.filter((v) => MALE.test(v.name))
  const females = voices.filter((v) => FEMALE.test(v.name) && !MALE.test(v.name))
  const unknown = voices.filter((v) => !males.includes(v) && !females.includes(v))
  const pools = {
    m: males.length + unknown.length ? [...males, ...unknown] : voices,
    f: females.length + unknown.length ? [...females, ...unknown] : voices,
  }
  const used = { m: 0, f: 0 }

  return new Map(
    avatars.map((a) => {
      const pool = pools[a.gender]
      const voice = pool.length ? pool[used[a.gender]++ % pool.length] : null
      return [a.id, { voice, pitch: a.pitch, rate: a.rate }]
    }),
  )
}

// Riferimenti alle frasi in corso: senza, Chrome a volte le "dimentica" e non chiama mai onend
const active = new Set<SpeechSynthesisUtterance>()

const estimateMs = (text: string, rate: number) => ((text.length / 14) * 1000) / rate

export function sleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    const t = setTimeout(resolve, ms)
    signal.addEventListener('abort', () => {
      clearTimeout(t)
      resolve()
    }, { once: true })
  })
}

/** Pronuncia una frase; si risolve quando ha finito (o dopo un tempo stimato se la voce non è disponibile). */
export function speak(text: string, profile: VoiceProfile, signal: AbortSignal): Promise<void> {
  const estimate = estimateMs(text, profile.rate)
  if (!synth) return sleep(estimate, signal)

  return new Promise((resolve) => {
    const started = Date.now()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'it-IT'
    utterance.voice = profile.voice
    utterance.pitch = profile.pitch
    utterance.rate = profile.rate

    let settled = false
    const finish = () => {
      if (settled) return
      settled = true
      clearTimeout(guard)
      active.delete(utterance)
      resolve()
    }
    // rete di sicurezza: se il motore vocale non risponde, andiamo avanti comunque
    const guard = setTimeout(finish, estimate * 2.5 + 3000)
    utterance.onend = finish
    // se la voce fallisce, aspettiamo comunque il tempo che ci avrebbe messo a parlare
    utterance.onerror = () => sleep(Math.max(0, estimate - (Date.now() - started)), signal).then(finish)
    signal.addEventListener('abort', () => {
      synth.cancel()
      finish()
    }, { once: true })

    active.add(utterance)
    synth.speak(utterance)
  })
}

/** Da chiamare dentro un tocco dell'utente: iOS attiva l'audio solo dopo un gesto. */
export function unlockSpeech() {
  if (!synth) return
  synth.cancel()
  const u = new SpeechSynthesisUtterance(' ')
  u.volume = 0
  synth.speak(u)
}
