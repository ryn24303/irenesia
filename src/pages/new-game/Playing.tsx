import { useEffect, useState } from 'react'
import ConfirmDialog from '../../components/ConfirmDialog'
import GroupCircle from '../../components/GroupCircle'
import type { Avatar } from '../../game/avatars'
import { createConversation, type Turn } from '../../game/conversation'
import { assignVoices, loadItalianVoices, sleep, speak } from '../../game/speech'

type Props = {
  avatars: Avatar[]
  durationMin: number
  onFinish: (turns: Turn[]) => void
  onQuit: () => void
}

const COUNTDOWN = 3

const formatClock = (ms: number) => {
  const s = Math.ceil(Math.max(0, ms) / 1000)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function Playing({ avatars, durationMin, onFinish, onQuit }: Props) {
  const [countdown, setCountdown] = useState(COUNTDOWN)
  const [endAt, setEndAt] = useState<number | null>(null)
  const [now, setNow] = useState(() => Date.now())
  const [speakingId, setSpeakingId] = useState<string | null>(null)
  const [quitting, setQuitting] = useState(false)

  // Il cuore della partita: conto alla rovescia, poi turni di parola finché non scade il tempo
  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    let wakeLock: WakeLockSentinel | null = null

    ;(async () => {
      // lo schermo non deve spegnersi mentre Irene ascolta
      wakeLock = await navigator.wakeLock?.request('screen').catch(() => null)

      const voices = assignVoices(avatars, await loadItalianVoices())
      for (let n = COUNTDOWN; n > 0; n--) {
        if (signal.aborted) return
        setCountdown(n)
        await sleep(1000, signal)
      }
      if (signal.aborted) return
      setCountdown(0)

      const end = Date.now() + durationMin * 60_000
      setEndAt(end)
      const conversation = createConversation(avatars)
      const turns: Turn[] = []

      // il turno in corso finisce sempre, anche se il tempo scade a metà
      while (!signal.aborted && Date.now() < end) {
        const turn = conversation.next()
        setSpeakingId(turn.avatar.id)
        for (const sentence of turn.sentences) {
          await speak(sentence, voices.get(turn.avatar.id)!, signal)
          if (signal.aborted) return
          await sleep(350, signal)
        }
        turns.push(turn)
        setSpeakingId(null)
        await sleep(1500 + Math.random() * 2500, signal)
      }
      if (!signal.aborted) onFinish(turns)
    })()

    return () => {
      controller.abort()
      wakeLock?.release().catch(() => {})
    }
    // la partita parte una volta sola, all'apertura della schermata
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(id)
  }, [])

  const remaining = endAt === null ? durationMin * 60_000 : endAt - now
  const overtime = endAt !== null && remaining <= 0
  const progress = endAt === null ? 0 : 1 - Math.max(0, remaining) / (durationMin * 60_000)

  return (
    <main className="screen ng ng-playing">
      <header className="ng-playing__top">
        <button type="button" className="ng-playing__quit" onClick={() => setQuitting(true)}>
          ✕ Esci
        </button>
        <span className="ng-playing__label">🤫 Ascolta e ricorda</span>
      </header>

      <div className="ng-playing__stage">
        <GroupCircle
          avatars={avatars}
          speakingId={speakingId}
          center={
            countdown > 0 ? (
              <span className="ng-playing__countdown" key={countdown}>
                {countdown}
              </span>
            ) : (
              <span className={`ng-playing__clock ${overtime ? 'ng-playing__clock--over' : ''}`}>
                {overtime ? '⏰' : formatClock(remaining)}
              </span>
            )
          }
        />

        <div className="ng-playing__bar" aria-hidden="true">
          <i style={{ width: `${progress * 100}%` }} />
        </div>

        <p className="ng-playing__status">
          {countdown > 0
            ? 'Si comincia tra poco…'
            : overtime
              ? 'Tempo scaduto! Lasciamo finire chi sta parlando…'
              : speakingId
                ? `Sta parlando ${avatars.find((a) => a.id === speakingId)?.name}`
                : '…'}
        </p>
      </div>

      <ConfirmDialog
        open={quitting}
        title="Vuoi uscire?"
        message="La partita verrà interrotta e non sarà salvata."
        confirmLabel="Esci"
        cancelLabel="Continua"
        onConfirm={onQuit}
        onCancel={() => setQuitting(false)}
      />
    </main>
  )
}
