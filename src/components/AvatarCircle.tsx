import { useEffect, useState } from 'react'
import AvatarFace from './AvatarFace'
import './AvatarCircle.css'

const COLORS = ['#ff8a65', '#4db6ac', '#9575cd', '#ffd54f', '#64b5f6', '#f06292']
const MUMBLES = ['bla bla…', 'e poi…', 'secondo me…', 'io invece…', 'ma dai!', 'comunque…']

function pickNext(current: number, total: number) {
  let next = current
  while (next === current) next = Math.floor(Math.random() * total)
  return next
}

/** Gruppo di avatar seduti in cerchio che parlano a turno, come in una seduta di gruppo. */
export default function AvatarCircle() {
  const [speaker, setSpeaker] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => setSpeaker((s) => pickNext(s, COLORS.length)), 1800)
    return () => window.clearInterval(id)
  }, [])

  return (
    <div className="avatar-circle" aria-hidden="true">
      <div className="avatar-circle__center">?</div>
      {COLORS.map((color, i) => {
        const angle = (360 / COLORS.length) * i - 90
        const speaking = i === speaker
        return (
          <div
            key={color}
            className="avatar-circle__seat"
            style={{ transform: `rotate(${angle}deg) translate(var(--radius)) rotate(${-angle}deg)` }}
          >
            <AvatarFace color={color} speaking={speaking} bubble={MUMBLES[i]} />
          </div>
        )
      })}
    </div>
  )
}
