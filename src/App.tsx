import { Navigate, Route, Routes } from 'react-router-dom'
import DinoBackground from './components/DinoBackground'
import Home from './pages/Home'
import History from './pages/History'
import NewGame from './pages/new-game/NewGame'

export default function App() {
  return (
    <>
      <DinoBackground />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/nuova-partita" element={<NewGame />} />
        <Route path="/storico" element={<History />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
