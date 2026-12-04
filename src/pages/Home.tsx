import { Link } from 'react-router-dom'
import AvatarCircle from '../components/AvatarCircle'
import './Home.css'

export default function Home() {
  return (
    <main className="screen home">
      <header className="home__header">
        <p className="home__hello">Ciao Irene 👋</p>
        <p className="home__hello">Benvenuta su ⬇️</p>
        <h1 className="home__title">
          Ire<span>nesia</span>
        </h1>
        <p className="home__tagline">
          Ascolta il gruppo, poi racconta tutto.
          <br />
          <em>Sì, proprio tutto. Anche chi l'ha detto.</em>
        </p>
      </header>

      <AvatarCircle />

      <nav className="home__actions">
        <Link className="btn btn-primary" to="/nuova-partita">
          Nuova Partita
        </Link>
        <Link className="btn btn-secondary" to="/storico">
          Storico Partite
        </Link>
      </nav>

      <footer className="home__footer">
        Fatto con <span>♥</span> per la smemorata più bella
      </footer>
    </main>
  )
}
