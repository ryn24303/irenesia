import './AvatarFace.css'

type Props = {
  color: string
  speaking?: boolean
  /** Testo del fumetto mostrato mentre parla */
  bubble?: React.ReactNode
}

/** Faccina tonda di un avatar: bocca sorridente o che parla. */
export default function AvatarFace({ color, speaking = false, bubble }: Props) {
  return (
    <div className={`avatar ${speaking ? 'avatar--speaking' : ''}`} style={{ background: color }}>
      <svg viewBox="0 0 40 40">
        <circle cx="14" cy="17" r="2.4" />
        <circle cx="26" cy="17" r="2.4" />
        {speaking ? <ellipse className="avatar__mouth--open" cx="20" cy="27" rx="4" ry="3.2" /> : <path d="M14 25 q6 5 12 0" />}
      </svg>
      {speaking && bubble && <span className="avatar__bubble">{bubble}</span>}
    </div>
  )
}
