import { useState } from 'react'
import ConfirmDialog from '../../components/ConfirmDialog'
import type { Avatar } from '../../game/avatars'
import type { RecallEntry } from '../../game/scoring'

type Entry = RecallEntry & { key: number }

type Props = {
  avatars: Avatar[]
  onSubmit: (entries: RecallEntry[]) => void
  onQuit: () => void
}

let nextKey = 1
const emptyEntry = (): Entry => ({ key: nextKey++, avatarId: null, text: '' })

export default function Recall({ avatars, onSubmit, onQuit }: Props) {
  const [entries, setEntries] = useState<Entry[]>(() => [emptyEntry()])
  const [confirming, setConfirming] = useState(false)
  const [quitting, setQuitting] = useState(false)

  const update = (key: number, patch: Partial<RecallEntry>) =>
    setEntries((list) => list.map((e) => (e.key === key ? { ...e, ...patch } : e)))

  const move = (index: number, delta: number) =>
    setEntries((list) => {
      const copy = [...list]
      ;[copy[index], copy[index + delta]] = [copy[index + delta], copy[index]]
      return copy
    })

  const remove = (key: number) => setEntries((list) => (list.length > 1 ? list.filter((e) => e.key !== key) : [emptyEntry()]))

  const filled = entries.filter((e) => e.text.trim() || e.avatarId).length

  return (
    <main className="screen ng ng-recall">
      <header className="page-header">
        <button type="button" className="back-btn" aria-label="Esci" onClick={() => setQuitting(true)}>
          ‹
        </button>
        <h1>Chi ha detto cosa?</h1>
      </header>
      <p className="ng-recall__intro">
        Ricostruisci la seduta <b>in ordine</b>: per ogni intervento scegli chi parlava e scrivi cosa ha detto, con parole tue.
      </p>

      <ol className="ng-recall__list">
        {entries.map((entry, i) => (
          <li key={entry.key} className="ng-entry">
            <div className="ng-entry__head">
              <span className="ng-entry__num">{i + 1}</span>
              <div className="ng-entry__tools">
                <button type="button" aria-label="Sposta su" disabled={i === 0} onClick={() => move(i, -1)}>
                  ↑
                </button>
                <button type="button" aria-label="Sposta giù" disabled={i === entries.length - 1} onClick={() => move(i, 1)}>
                  ↓
                </button>
                <button type="button" aria-label="Elimina" onClick={() => remove(entry.key)}>
                  🗑️
                </button>
              </div>
            </div>

            <div className="ng-entry__avatars" role="radiogroup" aria-label="Chi parlava">
              {avatars.map((a) => {
                const on = entry.avatarId === a.id
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    className={`ng-chip ${on ? 'ng-chip--on' : ''}`}
                    style={{ '--chip': a.color } as React.CSSProperties}
                    onClick={() => update(entry.key, { avatarId: on ? null : a.id })}
                  >
                    <i />
                    {a.name}
                  </button>
                )
              })}
            </div>

            <textarea
              className="ng-entry__text"
              placeholder="Cosa ha detto?"
              rows={2}
              value={entry.text}
              onChange={(e) => update(entry.key, { text: e.target.value })}
            />
          </li>
        ))}
      </ol>

      <button type="button" className="ng-recall__add" onClick={() => setEntries((list) => [...list, emptyEntry()])}>
        + Aggiungi intervento
      </button>

      <div className="ng-recall__footer">
        <button type="button" className="btn btn-primary" disabled={filled === 0} onClick={() => setConfirming(true)}>
          Conferma risposte
        </button>
      </div>

      <ConfirmDialog
        open={confirming}
        title="Confermi le risposte?"
        message={`Hai ricostruito ${filled} ${filled === 1 ? 'intervento' : 'interventi'}. Dopo non potrai più modificarli.`}
        confirmLabel="Conferma"
        cancelLabel="Ricontrollo"
        onConfirm={() => onSubmit(entries.map(({ avatarId, text }) => ({ avatarId, text })))}
        onCancel={() => setConfirming(false)}
      />
      <ConfirmDialog
        open={quitting}
        title="Vuoi uscire?"
        message="La partita non verrà salvata."
        confirmLabel="Esci"
        cancelLabel="Resto"
        onConfirm={onQuit}
        onCancel={() => setQuitting(false)}
      />
    </main>
  )
}
