import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

// chiede al telefono di non cancellare mai lo storico delle partite per liberare spazio
navigator.storage?.persist?.().catch(() => {})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* HashRouter: funziona anche quando l'app gira dentro Capacitor (file://) */}
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
