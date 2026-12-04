import type { ReactNode } from 'react'
import type { Avatar } from '../game/avatars'
import AvatarFace from './AvatarFace'
import './GroupCircle.css'

type Props = {
  avatars: Avatar[]
  speakingId: string | null
  center: ReactNode
}

/** I partecipanti della seduta seduti in cerchio, con il nome sotto e chi parla ingrandito. */
export default function GroupCircle({ avatars, speakingId, center }: Props) {
  return (
    <div className="group-circle">
      <div className="group-circle__center">{center}</div>
      {avatars.map((a, i) => {
        const angle = (360 / avatars.length) * i - 90
        const speaking = a.id === speakingId
        return (
          <div
            key={a.id}
            className="group-circle__seat"
            style={{ transform: `rotate(${angle}deg) translate(var(--radius)) rotate(${-angle}deg)` }}
          >
            <AvatarFace
              color={a.color}
              speaking={speaking}
              bubble={
                <span className="group-circle__dots">
                  <i />
                  <i />
                  <i />
                </span>
              }
            />
            <span className={`group-circle__name ${speaking ? 'group-circle__name--on' : ''}`}>{a.name}</span>
          </div>
        )
      })}
    </div>
  )
}
